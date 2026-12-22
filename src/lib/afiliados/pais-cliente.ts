/**
 * País del lector en el navegador (las páginas del blog se cachean: no se puede usar
 * cf-ipcountry en el servidor). Mismo criterio que GeoToast: la elección guardada
 * (`cdgo-country`), luego Cloudflare (/cdn-cgi/trace → loc=XX) y, sin Cloudflare, la zona horaria.
 * Nunca el idioma del navegador («es-ES» es común en Latinoamérica).
 */
const ZONAS: Array<[RegExp, string]> = [
  [/^America\/Bogota$/, 'co'],
  [/^America\/(Mexico_City|Monterrey|Merida|Cancun|Chihuahua|Hermosillo|Mazatlan|Tijuana|Matamoros|Ojinaga|Bahia_Banderas)$/, 'mx'],
  [/^America\/Lima$/, 'pe'],
  [/^(America\/Guayaquil|Pacific\/Galapagos)$/, 'ec'],
  [/^(America\/Santiago|America\/Punta_Arenas|Pacific\/Easter)$/, 'cl'],
  [/^America\/Argentina\//, 'ar'],
  [/^(Europe\/Madrid|Africa\/Ceuta|Atlantic\/Canary)$/, 'es'],
  [/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana\/.+|Kentucky\/.+|Boise)$|^Pacific\/Honolulu$/, 'us'],
];

export function paisPorZona(zona: string): string {
  return ZONAS.find(([re]) => re.test(zona))?.[1] ?? '';
}

let cache: Promise<string> | null = null;

export function paisDelLector(): Promise<string> {
  cache ??= (async () => {
    try {
      const guardado = localStorage.getItem('cdgo-country');
      if (guardado) return guardado;
    } catch {
      /* almacenamiento bloqueado */
    }
    try {
      const res = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
      const loc = (await res.text()).match(/^loc=([A-Z]{2})$/m)?.[1]?.toLowerCase();
      if (loc) return loc;
    } catch {
      /* sin Cloudflare (dev/preview) */
    }
    return paisPorZona(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
  })();
  return cache;
}
