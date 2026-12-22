#!/usr/bin/env node
/**
 * Mide el precio real de los 5 cursos en la página de pago de Hotmart para los 8 países
 * (40 casos) y lo compara con el `usdRate` con el que el sitio calcula el precio local.
 *
 * Solo lee: elige el país en el selector y copia lo que se ve. No escribe datos, no pulsa
 * «Comprar ahora» y abre la página de pago sin `ref`, para no sumar clics de afiliado.
 *
 * CÓMO EJECUTARLO (Playwright NO es dependencia del proyecto, no lo añadas a package.json):
 *
 *   npx -y -p playwright@1.66.0 node scripts/medir-precios-hotmart.mjs
 *
 * Si ya tienes Playwright en otra carpeta:
 *
 *   PLAYWRIGHT_DIR="/ruta/a/node_modules/playwright" node scripts/medir-precios-hotmart.mjs
 *
 * Usa el Google Chrome instalado; si no está, el Chromium de Playwright
 * (`npx playwright@1.66.0 install chromium`).
 *
 * Opciones: --json <archivo>  guarda el detalle · --umbral 3  aviso en % · --visible  abre la ventana
 * Salida:   0 = todo dentro del umbral · 2 = hay que revisar tasas o precios · 1 = faltan medidas
 *
 * REFERENCIA: el CMS no se puede leer sin credenciales, así que su `usdRate` se deduce de los
 * precios «≈» que publica /{país}/cursos/ (columna «CMS (web)», con el margen del redondeo). También
 * se compara src/lib/countries.ts, que es el respaldo del sitio. Avisa si cualquiera se desvía.
 *
 * Al cambiar un curso, su precio o el cupón, actualiza CURSOS y CUPON.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const CUPON = '031016';
const CURSOS = [
  { curso: 'decoracion', producto: 'J42873379B', usd: 30 },
  { curso: 'globoflexia', producto: 'M47265375C', usd: 25 },
  { curso: 'bouquets', producto: 'G56852236M', usd: 25 },
  { curso: 'flores', producto: 'U68605508W', usd: 40 },
  { curso: 'burbuja', producto: 'F62444331S', usd: 25 },
];
const PAISES = ['co', 'mx', 'pe', 'ec', 'cl', 'ar', 'es', 'us'];
const SITIO = 'https://cursodeglobosonline.com';
const MAX_PAGINAS = 3;

const { values: opciones } = parseArgs({
  options: {
    json: { type: 'string' },
    umbral: { type: 'string', default: '3' },
    visible: { type: 'boolean', default: false },
  },
});
const umbral = Number(opciones.umbral);
if (!Number.isFinite(umbral) || umbral < 0) throw new Error('--umbral debe ser un número positivo');

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bandera = (iso) => String.fromCodePoint(...[...iso.toUpperCase()].map((c) => 0x1f1a5 + c.charCodeAt(0)));
/** "48.173,50 ARS" → 48173.5 (Hotmart en español: punto de miles y coma decimal). */
/** «90.839», «610.16», «1,220.16» y «30,25»: el último separador es decimal solo si deja dos cifras. */
const numero = (texto) => Number(texto.replace(/[^\d.,]/g, '').replace(/[.,](?=\d{3}(?!\d))/g, '').replace(',', '.'));
const redondear = (valor, decimales = 4) => Number(valor.toFixed(decimales)) + 0;

async function cargarPlaywright() {
  const candidatos = [
    process.env.PLAYWRIGHT_DIR,
    // `npx -p playwright` solo toca el PATH: de ahí se deduce su node_modules.
    ...(process.env.PATH ?? '')
      .split(delimiter)
      .filter((ruta) => /node_modules[\\/]\.bin$/.test(ruta))
      .map((ruta) => join(ruta, '..', 'playwright')),
  ].filter(Boolean);
  for (const carpeta of candidatos) {
    const entrada = join(carpeta, 'index.mjs');
    if (existsSync(entrada)) return import(pathToFileURL(entrada).href);
  }
  throw new Error('No encuentro Playwright. Usa: npx -y -p playwright@1.66.0 node scripts/medir-precios-hotmart.mjs');
}

async function abrirNavegador(chromium) {
  const headless = !opciones.visible;
  try {
    return await chromium.launch({ channel: 'chrome', headless });
  } catch {
    return chromium.launch({ headless });
  }
}

function leerTasas() {
  const codigo = readFileSync(join(raiz, 'src/lib/countries.ts'), 'utf8');
  const tasas = {};
  for (const pais of PAISES) {
    const bloque = codigo.split(`code: '${pais}'`)[1]?.split('cities:')[0];
    const campo = (nombre) => bloque?.match(new RegExp(`${nombre}:\\s*'?([\\w.]+)`))?.[1];
    if (!campo('usdRate')) throw new Error(`countries.ts no tiene usdRate para ${pais}`);
    tasas[pais] = { usdRate: Number(campo('usdRate')), redondeo: Number(campo('priceRound')), moneda: campo('currency') };
  }
  return tasas;
}

/** Precios locales publicados en el catálogo del país; null si no aplica (USD) o no se pudo leer. */
async function preciosPublicados(pais, { moneda }) {
  if (moneda === 'USD') return null;
  try {
    const respuesta = await fetch(`${SITIO}/${pais}/cursos/`, { signal: AbortSignal.timeout(20_000) });
    if (!respuesta.ok) return null;
    const texto = (await respuesta.text()).replace(/<[^>]+>/g, ' ');
    const publicados = new Set([...texto.matchAll(/≈\s*(\S+)/g)].map((m) => numero(m[1])));
    return publicados.size ? publicados : null;
  } catch {
    return null;
  }
}

/** Tasa que se ve en la web: lo publicado para cada curso entre su precio en dólares. */
function deducirTasa(publicados, _respaldo, medida) {
  if (!publicados) return null;
  const tasas = CURSOS.map(({ usd }) => [...publicados].map((total) => total / usd)
    .sort((a, b) => Math.abs(a - medida) - Math.abs(b - medida))[0]);
  return redondear(tasas.reduce((suma, tasa) => suma + tasa, 0) / tasas.length, 3);
}

/** Se ejecuta dentro de la página. */
function leerPagina() {
  const texto = document.querySelector('main')?.innerText ?? '';
  const detalle = texto.slice(texto.indexOf('Detalles de la compra'));
  return {
    texto,
    total: detalle.match(/Total de ([^\n]+)/)?.[1]?.trim() ?? null,
    ivaDesglosado: detalle.match(/\n\s*(?:IVA|VAT|Impuestos?)\s*\n\s*\+?\s*([^\n]+)/i)?.[1]?.trim() ?? null,
    aviso: texto.match(/[^\n]*(?:IVA incluido|tarifas correspondientes|impuesto sobre las ventas)[^\n]*/i)?.[0]?.trim() ?? null,
    cupon: texto.includes('Se ha aplicado el cupón'),
    metodos: [...document.querySelectorAll('[role=radio]')]
      .map((opcion) => opcion.getAttribute('aria-label')?.match(/^Seleccionar (.+) como método de pago$/)?.[1])
      .filter(Boolean),
  };
}

const NOMBRES = {
  'payment_methods.paypal.venmo.name': 'Venmo',
  'payment_methods.paypal.credit.name': 'PayPal Credit',
  YAPE: 'Yape',
  Tarjeta: 'Débito / Crédito',
};

async function elegirPais(pagina, pais) {
  const actual = await pagina.evaluate(() => document.querySelector('main').innerText.trim());
  if (!actual.startsWith(bandera(pais))) {
    await pagina.getByRole('button', { name: 'Cambiar país' }).click();
    await pagina.locator(`button[iso-code="${pais.toUpperCase()}"]`).first().click();
  }
  await pagina.waitForFunction(
    (inicio) => {
      const texto = document.querySelector('main')?.innerText.trim() ?? '';
      return texto.startsWith(inicio) && /Total de [^\n]*\d/.test(texto) && document.querySelector('[role=radio]');
    },
    bandera(pais),
    { timeout: 20_000 },
  );
}

/** Espera a que dos lecturas seguidas coincidan: el total y los métodos llegan en momentos distintos. */
async function lecturaEstable(pagina) {
  let anterior = '';
  for (let intento = 0; intento < 14; intento++) {
    // Hay dos desplegables: el de cuotas («Mostrar más opciones de pago») y el de métodos («Mostrar más»).
    // Se buscan por texto porque el segundo no lleva ese nombre accesible.
    const plegados = pagina.locator('button:visible').filter({ hasText: /^\s*Mostrar más/ });
    for (let resto = await plegados.count(); resto > 0; resto--) await plegados.first().click({ timeout: 2_000 }).catch(() => {});
    await pagina.waitForTimeout(700);
    const lectura = await pagina.evaluate(leerPagina);
    if (await plegados.count()) continue;
    const huella = JSON.stringify([lectura.total, lectura.ivaDesglosado, lectura.aviso, lectura.metodos]);
    if (lectura.total && lectura.metodos.length && huella === anterior) return lectura;
    anterior = huella;
  }
  throw new Error('la página no terminó de actualizarse');
}

async function medirCurso(contexto, { curso, producto, usd }, resultados) {
  const pagina = await contexto.newPage();
  const url = `https://pay.hotmart.com/${producto}?offDiscount=${CUPON}`;
  const abrir = async () => {
    await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await pagina.getByRole('button', { name: 'Cambiar país' }).waitFor({ timeout: 25_000 });
  };
  try {
    let abierta = false;
    for (const pais of PAISES) {
      let error;
      for (let intento = 0; intento < 2; intento++) {
        try {
          if (!abierta) await abrir();
          abierta = true;
          await elegirPais(pagina, pais);
          const { texto, total, metodos, ...resto } = await lecturaEstable(pagina);
          if (!texto.trim().startsWith(bandera(pais))) throw new Error('el país mostrado no es el pedido');
          const importe = numero(total);
          resultados.push({
            curso, producto, pais, usd, total: importe, total_mostrado: total,
            moneda: total.replace(/[\d.,\s]/g, '').replace('US$', 'USD').replace('€', 'EUR'),
            tasa: redondear(importe / usd), cupon_aplicado: resto.cupon,
            iva_desglosado: resto.ivaDesglosado, aviso_impuesto: resto.aviso,
            metodos: [...new Set(metodos.map((m) => NOMBRES[m] ?? m))], medido: new Date().toISOString(),
          });
          error = undefined;
          break;
        } catch (fallo) {
          error = fallo;
          abierta = false;
        }
      }
      if (error) resultados.push({ curso, producto, pais, usd, error: error.message.split('\n')[0] });
      process.stderr.write(error ? 'x' : '.');
    }
  } finally {
    await pagina.close();
  }
}

const inicio = Date.now();
const { chromium } = await cargarPlaywright();
const tasas = leerTasas();
const navegador = await abrirNavegador(chromium);
const resultados = [];
let publicadas;
try {
  const contexto = await navegador.newContext({ locale: 'es-CO', viewport: { width: 1280, height: 900 } });
  const cola = [...CURSOS];
  const trabajador = async () => {
    for (let siguiente = cola.shift(); siguiente; siguiente = cola.shift()) await medirCurso(contexto, siguiente, resultados);
  };
  const web = Promise.all(PAISES.map(async (pais) => [pais, await preciosPublicados(pais, tasas[pais])]));
  await Promise.all(Array.from({ length: MAX_PAGINAS }, trabajador));
  publicadas = Object.fromEntries(await web);
} finally {
  await navegador.close();
}
process.stderr.write('\n');

const orden = (r) => PAISES.indexOf(r.pais) * 10 + CURSOS.findIndex((c) => c.curso === r.curso);
resultados.sort((a, b) => orden(a) - orden(b));

const avisos = [];
const resumen = PAISES.map((pais) => {
  const filas = resultados.filter((r) => r.pais === pais && !r.error);
  if (!filas.length) return { pais, error: 'sin medidas' };
  const valores = filas.map((r) => r.tasa);
  const [minima, maxima] = [Math.min(...valores), Math.max(...valores)];
  const tasa = redondear(filas.reduce((s, r) => s + r.total, 0) / filas.reduce((s, r) => s + r.usd, 0));
  const desvio = (referencia) => redondear((tasa / referencia - 1) * 100, 1);
  const { usdRate } = tasas[pais];
  const tasaWeb = deducirTasa(publicadas[pais], tasas[pais], tasa);
  const dispersion = redondear((maxima / minima - 1) * 100, 2);
  const nombre = pais.toUpperCase();
  for (const [origen, referencia] of [['CMS (web)', tasaWeb], ['countries.ts', usdRate]]) {
    if (referencia && Math.abs(desvio(referencia)) > umbral) avisos.push(`${nombre}: ${origen} usa ${referencia} → medido ${tasa} (${desvio(referencia) > 0 ? '+' : ''}${desvio(referencia)} %)`);
  }
  if (dispersion > 1) avisos.push(`${nombre}: el total no es proporcional al precio en USD (varía un ${dispersion} % entre cursos)`);
  if (tasas[pais].moneda !== 'USD' && !tasaWeb) avisos.push(`${nombre}: no se pudo deducir la tasa del CMS desde ${SITIO}/${pais}/cursos/`);
  const sinCupon = filas.filter((r) => !r.cupon_aplicado).map((r) => r.curso);
  if (sinCupon.length) avisos.push(`${nombre}: el cupón no se aplicó en ${sinCupon.join(', ')}`);
  return {
    pais, moneda: filas[0].moneda, usdRate_cms_deducido: tasaWeb, usdRate_countries_ts: usdRate, tasa_medida: tasa, tasa_minima: minima, tasa_maxima: maxima,
    diferencia_cms_pct: tasaWeb ? desvio(tasaWeb) : null, diferencia_countries_ts_pct: desvio(usdRate), dispersion_pct: dispersion, cursos_medidos: filas.length,
    aviso_impuesto: filas[0].aviso_impuesto,
    metodos_comunes: filas[0].metodos.filter((m) => filas.every((r) => r.metodos.includes(m))),
    metodos_solo_en_algunos: [...new Set(filas.flatMap((r) => r.metodos))].filter((m) => !filas.every((r) => r.metodos.includes(m))),
  };
});
const fallos = resultados.filter((r) => r.error);
const medidos = resultados.length - fallos.length;

console.log(`Hotmart · ${new Date().toISOString()} · ${medidos}/${CURSOS.length * PAISES.length} casos · ${Math.round((Date.now() - inicio) / 1000)} s\n`);
console.table(Object.fromEntries(PAISES.map((pais) => [
  pais.toUpperCase(),
  Object.fromEntries(CURSOS.map(({ curso, usd }) => [
    `${curso} (${usd})`, resultados.find((r) => r.pais === pais && r.curso === curso)?.total_mostrado ?? 'ERROR',
  ])),
])));
console.table(Object.fromEntries(resumen.map((r) => [r.pais.toUpperCase(), r.error ? { error: r.error } : {
  medida: r.tasa_medida, 'CMS (web)': r.usdRate_cms_deducido ?? '—', 'dif. CMS %': r.diferencia_cms_pct ?? '—',
  'countries.ts': r.usdRate_countries_ts, 'dif. ts %': r.diferencia_countries_ts_pct, 'varía %': r.dispersion_pct,
}])));
for (const r of resumen) if (!r.error) console.log(`${r.pais.toUpperCase()}: ${r.metodos_comunes.join(', ')}${r.metodos_solo_en_algunos.length ? ` · solo en algunos cursos: ${r.metodos_solo_en_algunos.join(', ')}` : ''}`);
if (avisos.length) console.log(`\nAVISOS (umbral ${umbral} %)\n- ${avisos.join('\n- ')}`);
if (fallos.length) console.log(`\nSIN MEDIR\n- ${fallos.map((r) => `${r.pais} ${r.curso}: ${r.error}`).join('\n- ')}`);

if (opciones.json) {
  const destino = resolve(opciones.json);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, `${JSON.stringify({ medido: new Date().toISOString(), cupon: CUPON, umbral_pct: umbral, resumen, avisos, casos: resultados }, null, 1)}\n`);
}
process.exitCode = fallos.length ? 1 : avisos.length ? 2 : 0;
