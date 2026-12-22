/**
 * ad-manager — lado cliente de los bloques manuales de AdSense (patrón de senasofiapluss).
 *
 * - UN solo loader por documento (adsbygoogle.js?client=…), inyectado cuando el navegador queda
 *   libre después del `load` o con la primera interacción: no compite con el LCP ni con el INP.
 * - Bloques perezosos: push({element}) solo cuando el bloque está a ~1,25 pantallas.
 * - Sin doble push (WeakSet + data-adsbygoogle-status). La clase `adsbygoogle` se añade justo
 *   antes del push para que ningún push({}) suelto «robe» un bloque diferido.
 * - Salvaguarda: un bloque que quede pegado a un botón de compra, enlace de curso, WhatsApp o
 *   formulario no se pide.
 * - Un bloque sin anuncio se retira cuando no está a la vista (sin saltos visibles); si está a
 *   la vista conserva su hueco discreto hasta que el lector se aleja.
 * - Solo pide anuncios en el dominio de producción y nunca para navegadores automatizados
 *   (tráfico inválido). `?ads_debug` lo fuerza en dev para revisar.
 */
type AdsPush = { element?: HTMLElement } & Record<string, unknown>;
interface AdsQueue {
  push: (p: AdsPush) => unknown;
}
declare global {
  interface Window {
    adsbygoogle?: AdsQueue | AdsPush[];
  }
}

const LOADER = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
/** Elementos a los que un anuncio no puede quedar pegado. */
const PROTECTED =
  '[data-ad-guard], [data-cta], [data-afiliados], a[data-track^="click_"], a[href*="hotm.art"], a[href*="hotmart.com"], a[href*="wa.me"], a[href*="whatsapp"], form';
const MIN_GAP_STACKED = 100; // px, cuando están uno encima del otro
const MIN_GAP_SIDE = 24; // px, cuando están en columnas distintas

const pushed = new WeakSet<HTMLElement>();
let libPromise: Promise<void> | null = null;

const dl = (ev: Record<string, unknown>): void => {
  (window.dataLayer ??= []).push(ev);
};

function loadLibrary(client: string): Promise<void> {
  if (libPromise) return libPromise;
  libPromise = new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src^="${LOADER}"]`)) return resolve();
    const s = document.createElement('script');
    s.async = true;
    s.src = `${LOADER}?client=${encodeURIComponent(client)}`;
    s.crossOrigin = 'anonymous';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('adsbygoogle-blocked'));
    document.head.appendChild(s);
  });
  return libPromise;
}

function whenIdle(run: () => void): void {
  let done = false;
  const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;
  const fire = (): void => {
    if (done) return;
    done = true;
    events.forEach((e) => removeEventListener(e, fire, true));
    run();
  };
  events.forEach((e) => addEventListener(e, fire, { once: true, passive: true, capture: true }));
  const idle = (): void => {
    const ric = (globalThis as { requestIdleCallback?: (cb: () => void, o: { timeout: number }) => number })
      .requestIdleCallback;
    if (ric) ric(fire, { timeout: 2500 });
    else setTimeout(fire, 1500);
  };
  if (document.readyState === 'complete') idle();
  else addEventListener('load', idle, { once: true });
}

function whenActivated(): Promise<void> {
  const doc = document as Document & { prerendering?: boolean };
  if (!doc.prerendering) return Promise.resolve();
  return new Promise((r) => document.addEventListener('prerenderingchange', () => r(), { once: true }));
}

const isOutOfView = (el: HTMLElement): boolean => {
  const r = el.getBoundingClientRect();
  return r.top > window.innerHeight || r.bottom < 0;
};

/** Retira los bloques vacíos en cuanto dejan de verse (el scroll anchoring evita saltos). */
const collapseWhenHidden = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) continue;
    const slot = e.target as HTMLElement;
    slot.dataset.adslotCollapsed = 'true';
    collapseWhenHidden.unobserve(slot);
  }
});

function retire(slot: HTMLElement, reason: string): void {
  slot.dataset.adslotState = reason;
  if (isOutOfView(slot)) slot.dataset.adslotCollapsed = 'true';
  else collapseWhenHidden.observe(slot);
}

/** Distancia entre dos rectángulos (0 si se tocan). */
function gap(a: DOMRect, b: DOMRect): { d: number; stacked: boolean } {
  const dx = Math.max(0, a.left - b.right, b.left - a.right);
  const dy = Math.max(0, a.top - b.bottom, b.top - a.bottom);
  return { d: Math.hypot(dx, dy), stacked: dx === 0 };
}

/** Botones flotantes (WhatsApp, barra de compra) y columnas fijas se mueven con el scroll: no cuentan. */
function isFloating(el: HTMLElement): boolean {
  for (let n: HTMLElement | null = el, i = 0; n && i < 8; n = n.parentElement, i++) {
    const pos = getComputedStyle(n).position;
    if (pos === 'fixed' || pos === 'sticky') return true;
  }
  return false;
}

function tooClose(slot: HTMLElement): boolean {
  const r = slot.getBoundingClientRect();
  return Array.from(document.querySelectorAll<HTMLElement>(PROTECTED)).some((el) => {
    if (slot.contains(el) || isFloating(el)) return false;
    const er = el.getBoundingClientRect();
    if (er.width === 0 || er.height === 0) return false;
    const g = gap(r, er);
    return g.d < (g.stacked ? MIN_GAP_STACKED : MIN_GAP_SIDE);
  });
}

const statusObserver = new MutationObserver((records) => {
  for (const rec of records) {
    const ins = rec.target as HTMLElement;
    const slot = ins.closest<HTMLElement>('[data-adslot]');
    const status = ins.getAttribute('data-ad-status');
    if (!slot || !status) continue;
    slot.dataset.adslotState = status;
    if (status === 'unfilled') retire(slot, 'unfilled');
  }
});

function activate(slot: HTMLElement): void {
  const ins = slot.querySelector<HTMLElement>('ins[data-ad-client]');
  if (!ins || pushed.has(ins) || ins.dataset.adsbygoogleStatus) return;
  if (ins.offsetWidth === 0) {
    slot.dataset.adslotState = 'no-width';
    return;
  }
  if (tooClose(slot)) return retire(slot, 'too-close');
  pushed.add(ins);
  ins.classList.add('adsbygoogle');
  statusObserver.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });
  const q = (window.adsbygoogle ??= []) as AdsQueue;
  try {
    q.push({ element: ins });
    slot.dataset.adslotState = 'requested';
  } catch (err) {
    dl({ event: 'ad_push_error', ad_slot_key: slot.dataset.adslot, error: String(err).slice(0, 120) });
  }
}

/** Solo el dominio aprobado en AdSense pide anuncios (no localhost, ni dev.*, ni previews). */
function isProductionHost(): boolean {
  return ['cursodeglobosonline.com', 'www.cursodeglobosonline.com'].includes(location.hostname);
}

async function main(): Promise<void> {
  const slots = Array.from(document.querySelectorAll<HTMLElement>('[data-adslot]'));
  const client = slots[0]?.querySelector('ins')?.getAttribute('data-ad-client');
  if (!client) return;
  const debug = new URLSearchParams(location.search).has('ads_debug');
  if ((!isProductionHost() || navigator.webdriver) && !debug) {
    slots.forEach((s) => (s.dataset.adslotState = 'skipped-dev'));
    return;
  }
  window.adsbygoogle ??= [];
  await whenActivated();
  const lazy = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        lazy.unobserve(e.target);
        activate(e.target as HTMLElement);
      }
    },
    { rootMargin: `${Math.max(800, Math.round(window.innerHeight * 1.25))}px 0px` },
  );
  whenIdle(() => {
    loadLibrary(client)
      .then(() => slots.forEach((s) => lazy.observe(s)))
      .catch(() => {
        slots.forEach((s) => retire(s, 'blocked'));
        dl({ event: 'ads_blocked' });
      });
  });
}

void main();
export {};
