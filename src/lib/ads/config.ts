/**
 * AdSense de cursodeglobosonline.com — ÚNICA configuración de anuncios del sitio.
 *
 * - Para activar o cambiar un bloque basta con pegar aquí su `slot` y sus atributos tal como
 *   vienen en connexis.co/docs/informes/2026-12-03-adsense/bloques-adsense.json.
 * - Un espacio sin `slot` no se renderiza (ni caja ni hueco). Sin ningún slot, la página no
 *   carga el script de AdSense.
 * - Los anuncios solo salen en páginas editoriales (blog, autores, videos, recursos, nosotros).
 *   Fichas y landings de los cursos, catálogo, portada, países, contacto, legales y 404 no
 *   cargan ni el script: la venta del curso sigue siendo lo principal.
 * - Auto ads está desactivado en AdSense para este dominio: solo se ven estos bloques.
 */
export const ADS_ENABLED = true;
export const ADS_CLIENT = 'ca-pub-6213862553989716';

export type AdSpace =
  | 'articulo-arriba'
  | 'articulo-medio'
  | 'articulo-final'
  | 'multiplex-final'
  | 'listado'
  | 'footer';

export interface AdUnit {
  /** data-ad-slot del bloque creado en AdSense. */
  slot: string;
  /** Atributos data-* del código del bloque (data-ad-format, data-ad-layout, …). */
  attrs: Record<string, string>;
}

// Display: el código de AdSense trae data-ad-format="auto"; aquí se limita a rectángulo u horizontal
// para que en móvil no salgan anuncios verticales de una pantalla entera (se vio uno de 812 px en
// /blog/ el 3-dic). Sigue siendo adaptable y a todo el ancho.
const DISPLAY = { 'data-ad-format': 'rectangle, horizontal', 'data-full-width-responsive': 'true' };
const IN_ARTICLE = { 'data-ad-layout': 'in-article', 'data-ad-format': 'fluid' };
const MULTIPLEX = { 'data-ad-format': 'autorelaxed' };

/** Espacio → bloque. Deja `slot: ''` para apagar un espacio. */
export const AD_UNITS: Record<AdSpace, AdUnit> = {
  'articulo-arriba': { slot: '7802926132', attrs: DISPLAY },
  'articulo-medio': { slot: '8924436112', attrs: IN_ARTICLE },
  'articulo-final': { slot: '8402139047', attrs: DISPLAY },
  'multiplex-final': { slot: '1521210938', attrs: MULTIPLEX },
  listado: { slot: '3863681128', attrs: DISPLAY },
  footer: { slot: '3879158843', attrs: DISPLAY },
};

/**
 * Alto reservado (px) por espacio, en móvil y escritorio, para que el contenido no se mueva
 * (CLS) mientras llega el anuncio. Es un mínimo: un anuncio más alto crece hacia abajo.
 * En móvil, el display a todo el ancho llega casi cuadrado (375×375 en un teléfono de 375 px).
 */
export const AD_RESERVE: Record<AdSpace, { mobile: number; desktop: number }> = {
  'articulo-arriba': { mobile: 360, desktop: 280 },
  'articulo-medio': { mobile: 280, desktop: 300 },
  'articulo-final': { mobile: 360, desktop: 280 },
  'multiplex-final': { mobile: 620, desktop: 420 },
  listado: { mobile: 360, desktop: 250 },
  footer: { mobile: 360, desktop: 250 },
};

/** Densidad media en artículos: bloques intermedios según el largo. */
export const IN_ARTICLE_RULES = {
  /** Palabras por cada bloque intermedio permitido. */
  wordsPerMid: 500,
  /** Tope absoluto de bloques intermedios por artículo. */
  maxMid: 3,
  /** Párrafos mínimos entre dos anuncios dentro del texto. */
  gap: 4,
  /** Sin anuncio arriba en artículos más cortos que esto. */
  minWordsTop: 250,
};

export function adUnit(space: AdSpace): AdUnit | undefined {
  if (!ADS_ENABLED) return undefined;
  const unit = AD_UNITS[space];
  return /^\d{6,}$/.test(unit.slot) ? unit : undefined;
}

export function hasAnyAdUnit(): boolean {
  return (Object.keys(AD_UNITS) as AdSpace[]).some((s) => adUnit(s) !== undefined);
}
