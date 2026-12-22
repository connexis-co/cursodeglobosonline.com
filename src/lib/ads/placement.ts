/**
 * Dónde van los anuncios dentro del cuerpo (Portable Text) de un artículo.
 * Devuelve índices de bloque: el anuncio se pinta ANTES del bloque con ese índice.
 *
 * Reglas:
 * - Nunca entre un título y su texto, ni partiendo una lista, ni justo antes de una lista
 *   (la frase que la presenta quedaría separada de ella).
 * - `top` (articulo-arriba): después de la introducción, antes del primer H2. Si no hay H2
 *   temprano, tras los tres primeros párrafos.
 * - `mids` (articulo-medio): cada ~`gap` párrafos, prefiriendo justo antes de un H2; tope
 *   según el largo y nunca en el último tramo del texto (ahí va articulo-final).
 */
export interface PtBlock {
  _type?: string;
  style?: string;
  listItem?: string;
  children?: unknown;
  [key: string]: unknown;
}

export interface InArticlePlan {
  top: number | null;
  mids: number[];
  words: number;
}

export interface PlacementRules {
  wordsPerMid: number;
  maxMid: number;
  gap: number;
  minWordsTop: number;
}

const textOf = (v: unknown): string => {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map(textOf).join(' ');
  if (v && typeof v === 'object') {
    const r = v as Record<string, unknown>;
    return typeof r.text === 'string' ? r.text : textOf(r.children ?? r.blocks ?? []);
  }
  return '';
};

const isBlock = (b: PtBlock | undefined): boolean => b?._type === 'block';
const isHeading = (b: PtBlock | undefined): boolean => isBlock(b) && /^h[1-6]$/.test(String(b?.style));
const isH2 = (b: PtBlock | undefined): boolean => isBlock(b) && b?.style === 'h2';
const isPara = (b: PtBlock | undefined): boolean =>
  isBlock(b) && (b?.style ?? 'normal') === 'normal' && !b?.listItem;

/** Peso de un bloque como «párrafo leído». */
function weight(b: PtBlock): number {
  if (isHeading(b)) return 0;
  if (isBlock(b) && b.listItem) return 0.5;
  if (b._type === 'table') return 2;
  return 1;
}

export function wordCount(blocks: PtBlock[]): number {
  return blocks.reduce((n, b) => n + textOf(b.children ?? b).split(/\s+/).filter(Boolean).length, 0);
}

/** ¿Se puede poner un anuncio antes del bloque i? */
export function canSplitBefore(blocks: PtBlock[], i: number): boolean {
  if (i <= 0 || i >= blocks.length) return false;
  const prev = blocks[i - 1]!;
  const cur = blocks[i]!;
  if (isHeading(prev)) return false; // nunca entre un título y su texto
  if (!(isH2(cur) || isPara(cur))) return false; // ni antes de listas, tablas, citas o H3
  return true;
}

export function planInArticle(blocks: PtBlock[], rules: PlacementRules): InArticlePlan {
  const words = wordCount(blocks);
  const plan: InArticlePlan = { top: null, mids: [], words };
  const n = blocks.length;
  if (n < 4 || words < rules.minWordsTop) return plan;

  // Unidades de lectura que quedan desde el bloque i hasta el final.
  const tail: number[] = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) tail[i] = tail[i + 1]! + weight(blocks[i]!);

  // articulo-arriba
  const firstH2 = blocks.findIndex(isH2);
  if (firstH2 >= 2 && firstH2 <= 8 && canSplitBefore(blocks, firstH2)) plan.top = firstH2;
  else {
    let units = 0;
    for (let i = 1; i < n; i++) {
      units += weight(blocks[i - 1]!);
      if (units >= 3 && isPara(blocks[i - 1]) && canSplitBefore(blocks, i)) {
        plan.top = i;
        break;
      }
    }
  }
  if (plan.top !== null && tail[plan.top]! < 4) plan.top = null; // texto demasiado corto debajo

  // articulo-medio
  const maxMid = Math.min(rules.maxMid, Math.floor(words / rules.wordsPerMid));
  const start = (plan.top ?? 0) + 1;
  // Repartidos a lo largo del texto, no amontonados al principio.
  const spacing = Math.max(rules.gap, tail[start]! / (maxMid + 1));
  let units = 0;
  for (let i = start; i < n && plan.mids.length < maxMid; i++) {
    units += weight(blocks[i - 1]!);
    if (tail[i]! < rules.gap) break; // el último tramo queda libre
    if (!canSplitBefore(blocks, i)) continue;
    const beforeH2 = isH2(blocks[i]) && units >= Math.max(rules.gap, spacing * 0.75);
    const longStretch =
      units >= Math.max(rules.gap + 2, spacing * 1.25) && isPara(blocks[i - 1]) && isPara(blocks[i]);
    if (beforeH2 || longStretch) {
      plan.mids.push(i);
      units = 0;
    }
  }
  return plan;
}

/** Corta el cuerpo en tramos según el plan (los anuncios van entre tramos). */
export function splitBlocks<T>(blocks: T[], cuts: number[]): T[][] {
  const sorted = [...new Set(cuts)].filter((c) => c > 0 && c < blocks.length).sort((a, b) => a - b);
  const out: T[][] = [];
  let start = 0;
  for (const c of sorted) {
    out.push(blocks.slice(start, c));
    start = c;
  }
  out.push(blocks.slice(start));
  return out;
}

/**
 * Dónde va la tarjeta del curso dentro del artículo: cerca del final de la segunda sección, que es
 * donde el lector ya obtuvo su respuesta. Nunca junto a un anuncio: Google pide separar los botones
 * de los anuncios, y a dos párrafos de distancia quedan más de 100 px también en el celular.
 */
export function planCourseCard(blocks: PtBlock[], adCuts: number[], minDistance = 2): number | null {
  const h2 = blocks.flatMap((b, i) => (isH2(b) ? [i] : []));
  if (h2.length < 3) return null; // texto corto: basta con la caja del final
  const target = h2[2]!;
  const away = (i: number) =>
    adCuts.every((cut) => {
      const [from, to] = cut < i ? [cut, i] : [i, cut];
      return cut !== i && blocks.slice(from, to).reduce((n, b) => n + weight(b), 0) >= minDistance;
    });
  const options = blocks
    .map((_, i) => i)
    .filter((i) => i > h2[1]! && i <= (h2[4] ?? blocks.length - 1) && canSplitBefore(blocks, i) && away(i));
  if (!options.length) return null;
  return options.sort((a, b) => Math.abs(a - target) - Math.abs(b - target) || a - b)[0]!;
}

/**
 * Los recuadros («En resumen») llegaron del Markdown como citas con sus viñetas escritas: «- Un
 * arco…». Cada racha de citas que trae viñetas pasa a ser un bloque `recuadro`, que se pinta como
 * una caja con lista de verdad. Las citas sin viñetas quedan como estaban.
 */
export function boxQuotes(blocks: PtBlock[]): PtBlock[] {
  const isQuote = (b: PtBlock | undefined) => isBlock(b) && b?.style === 'blockquote';
  const lead = (b: PtBlock) => (Array.isArray(b.children) ? String((b.children[0] as { text?: unknown })?.text ?? '') : '');
  const DASH = /^\s*[-–]\s+/;
  const out: PtBlock[] = [];
  for (let i = 0; i < blocks.length; ) {
    let end = i;
    while (isQuote(blocks[end])) end++;
    const run = blocks.slice(i, end);
    if (!run.some((b) => DASH.test(lead(b)))) {
      out.push(...(run.length ? run : [blocks[i]!]));
      i = Math.max(end, i + 1);
      continue;
    }
    const inner = run
      .filter((b) => textOf(b.children).trim())
      .map((b) => {
        if (!DASH.test(lead(b))) return { ...b, style: 'normal' };
        const children = (b.children as Record<string, unknown>[]).map((c, k) =>
          k === 0 ? { ...c, text: String(c.text).replace(DASH, '') } : c,
        );
        return { ...b, style: 'normal', listItem: 'bullet', level: 1, children };
      });
    out.push({ _type: 'recuadro', _key: String(run[0]!._key ?? `recuadro-${i}`), blocks: inner }); // sin `children`: con ellos el motor lo pinta como texto suelto
    i = end;
  }
  return out;
}
