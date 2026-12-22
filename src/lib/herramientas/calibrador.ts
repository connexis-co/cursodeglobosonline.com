import { num } from './numero';

export const CM_POR_PULGADA = 2.54;
/** Diámetro que admite la plantilla: 36 cm es lo que cabe en cuatro hojas A4 o carta. */
export const DIAMETRO_CM = { min: 8, max: 36 } as const;
/** Rango del conversor, en pulgadas de diámetro. */
export const CONVERSOR_IN = { min: 2, max: 40 } as const;

export interface Medida {
  pulgadas: number;
  /** Tamaño de la bolsa con la que se llega a ese diámetro sin pasarse de aire. */
  globo: string;
  uso: string;
}

export const MEDIDAS: readonly Medida[] = [
  { pulgadas: 5, globo: '5"', uso: 'Tapar huecos en arcos y guirnaldas' },
  { pulgadas: 6, globo: '9", 11" o 12" a medio inflar', uso: 'La pieza chica de una guirnalda orgánica' },
  { pulgadas: 7, globo: '7" o 9"', uso: 'Guirnaldas pequeñas y rellenos' },
  { pulgadas: 8, globo: '9", 11" o 12"', uso: 'La pieza mediana de una guirnalda orgánica' },
  { pulgadas: 9, globo: '9", 11" o 12"', uso: 'Guirnaldas y centros de mesa' },
  { pulgadas: 10, globo: '11" o 12"', uso: 'Arco clásico y columnas en racimos de cuatro' },
  { pulgadas: 11, globo: '11" o 12"', uso: 'Bouquets, techos y columnas gruesas' },
  { pulgadas: 12, globo: '12"', uso: 'Bouquets y techos' },
  { pulgadas: 14, globo: '16"', uso: 'La pieza grande que destaca en una guirnalda' },
];

export const aCm = (inches: number): number => inches * CM_POR_PULGADA;
export const aPulgadas = (cm: number): number => cm / CM_POR_PULGADA;
/** Contorno de un globo de sección redonda, medido por la parte más ancha. */
export const contorno = (diameter: number): number => Math.PI * diameter;

/** Uso de una medida libre en cm: el de la medida de la tabla que le queda más cerca. */
export function medidaCercana(cm: number): Medida {
  return MEDIDAS.reduce((a, b) => (Math.abs(aCm(b.pulgadas) - cm) < Math.abs(aCm(a.pulgadas) - cm) ? b : a));
}

export type Origen = 'pulgadas' | 'cm' | 'contorno';

/** Conversor: de cualquiera de las tres medidas a las otras dos. null si está fuera de rango. */
export function convertir(value: number, from: Origen): Record<Origen, number> | null {
  if (!Number.isFinite(value)) return null;
  const cm = from === 'pulgadas' ? aCm(value) : from === 'cm' ? value : value / Math.PI;
  const pulgadas = aPulgadas(cm);
  if (pulgadas < CONVERSOR_IN.min - 1e-9 || pulgadas > CONVERSOR_IN.max + 1e-9) return null;
  return { pulgadas, cm, contorno: contorno(cm) };
}

// ── Plantilla imprimible ───────────────────────────────────────────────────────────────────────

export type Papel = 'a4' | 'carta';

/**
 * `ancho` y `alto` son la hoja dibujada, en mm. Queda 1 mm por debajo de lo que dejan libre los
 * márgenes de 10 mm: si el dibujo tocara el límite, el navegador lo reduciría o sacaría hojas vacías.
 */
export const PAPELES: Record<Papel, { nombre: string; pagina: string; ancho: number; alto: number }> = {
  a4: { nombre: 'A4', pagina: '210mm 297mm', ancho: 189, alto: 275 },
  carta: { nombre: 'Carta', pagina: '215.9mm 279.4mm', ancho: 194, alto: 258 },
};
export const MARGEN_MM = 10;
/** Pestaña para pegar una hoja con la siguiente. */
const PESTANA = 8;
/** En una hoja entera, el círculo comparte sitio con las reglas y los datos de abajo. */
const MAX_ENTERO = 180;

export interface Hoja {
  diametro: number;
  columnas: 1 | 2;
  filas: 1 | 2;
  columna: 0 | 1;
  fila: 0 | 1;
  /** Centro del círculo dentro de la hoja, en mm. */
  cx: number;
  cy: number;
  numero: number;
  total: number;
  lugar: string;
  papel: Papel;
}

/** Reparte un círculo en 1, 2 o 4 hojas verticales. null si el diámetro (mm) no cabe. */
export function hojas(diametro: number, papel: Papel): Hoja[] | null {
  if (!Number.isFinite(diametro) || diametro < DIAMETRO_CM.min * 10 - 1e-6 || diametro > DIAMETRO_CM.max * 10 + 1e-6) return null;
  const { ancho, alto } = PAPELES[papel];
  const columnas = diametro <= MAX_ENTERO ? 1 : 2;
  const filas = columnas === 2 && diametro > alto - 2 ? 2 : 1;
  const total = columnas * filas;
  const lista: Hoja[] = [];
  for (let fila = 0; fila < filas; fila++) {
    for (let columna = 0; columna < columnas; columna++) {
      const lado = columna ? 'derecha' : 'izquierda';
      lista.push({
        diametro, papel, total,
        columnas: columnas as 1 | 2,
        filas: filas as 1 | 2,
        columna: columna as 0 | 1,
        fila: fila as 0 | 1,
        cx: columnas === 1 ? ancho / 2 : columna ? 0.5 : ancho - PESTANA,
        cy: columnas === 1 ? diametro / 2 + 1 : filas === 1 ? alto / 2 : fila ? 0.5 : alto - PESTANA,
        numero: lista.length + 1,
        lugar: columnas === 1 ? 'círculo entero' : filas === 1 ? `mitad ${lado}` : `${fila ? 'abajo' : 'arriba'} ${lado}`,
      });
    }
  }
  return lista;
}

export const cuantasHojas = (diametro: number, papel: Papel): number => hojas(diametro, papel)?.length ?? 0;

const mm = (value: number): string => String(Math.round(value * 1000) / 1000);
const linea = (x1: number, y1: number, x2: number, y2: number, extra = ''): string =>
  `<path d="M${mm(x1)} ${mm(y1)}L${mm(x2)} ${mm(y2)}" ${extra}/>`;
const texto = (x: number, y: number, size: number, value: string, extra = ''): string =>
  `<text x="${mm(x)}" y="${mm(y)}" font-size="${size}" fill="#000" stroke="none" ${extra}>${value}</text>`;

/** Regla de `largo` mm. Las divisiones salen hacia dentro: a la derecha o hacia arriba. */
function regla(x: number, y: number, largo: number, vertical: boolean): string {
  let marcas = vertical ? linea(x, y, x, y + largo) : linea(x, y, x + largo, y);
  for (let i = 0; i <= largo; i += 10) {
    const t = i === 0 || i === largo ? 5 : 3;
    marcas += vertical ? linea(x, y + i, x + t, y + i) : linea(x + i, y, x + i, y - t);
  }
  return marcas;
}

/** Arco del círculo que le toca a la hoja. */
export function trazo(h: Hoja): string {
  const r = h.diametro / 2;
  const { cx, cy } = h;
  const arco = (x1: number, y1: number, sentido: 0 | 1, x2: number, y2: number) =>
    `M${mm(x1)} ${mm(y1)}A${mm(r)} ${mm(r)} 0 0 ${sentido} ${mm(x2)} ${mm(y2)}`;
  if (h.columnas === 1) return `${arco(cx - r, cy, 1, cx + r, cy)}A${mm(r)} ${mm(r)} 0 0 1 ${mm(cx - r)} ${mm(cy)}Z`;
  if (h.filas === 1) return arco(cx, cy - r, h.columna, cx, cy + r);
  if (!h.fila) return h.columna ? arco(cx, cy - r, 1, cx + r, cy) : arco(cx - r, cy, 1, cx, cy - r);
  return h.columna ? arco(cx + r, cy, 1, cx, cy + r) : arco(cx, cy + r, 1, cx - r, cy);
}

/** Esquina superior izquierda del bloque de 50 × 100 mm con reglas y datos (hojas partidas). */
export function bloque(h: Hoja): { x: number; y: number } {
  return {
    x: h.columna ? h.cx + 14 : h.cx - 64,
    y: h.filas === 1 ? h.cy - 50 : h.fila ? h.cy + 10 : h.cy - 110,
  };
}

/** Triángulo y letra sobre la línea de unión: la misma letra en las dos hojas que se tocan. */
function marca(x: number, y: number, dx: number, dy: number, letra: string): string {
  const base = 3;
  const punta = `M${mm(x)} ${mm(y)}L${mm(x + dx * 6 + dy * base)} ${mm(y + dy * 6 + dx * base)}L${mm(x + dx * 6 - dy * base)} ${mm(y + dy * 6 - dx * base)}Z`;
  return `<path d="${punta}" fill="#000" stroke="none"/>` + texto(x + dx * 9.5, y + dy * 9.5 + 1.8, 5, letra, 'font-weight="700" text-anchor="middle"');
}

/** SVG de una hoja a escala real: 1 unidad del dibujo = 1 mm. Solo recibe números propios. */
export function hojaSvg(h: Hoja): string {
  const { ancho, alto } = PAPELES[h.papel];
  const r = h.diametro / 2;
  const { cx, cy } = h;
  const pulgadas = num(aPulgadas(h.diametro / 10));
  const cm = num(h.diametro / 10, 2);
  let s = '';

  if (h.columnas === 2) {
    const signo = h.columna ? 1 : -1;
    // Unión vertical: la hoja izquierda lleva la pestaña; la derecha se corta por la línea.
    if (!h.columna) {
      s += `<rect x="${mm(cx)}" y="0" width="${PESTANA}" height="${alto}" fill="#e8e8e8" stroke="none"/>`;
      s += texto(cx + 5.2, 60, 3.4, 'pega aquí la hoja de la derecha', `transform="rotate(90 ${mm(cx + 5.2)} 60)"`);
    }
    s += linea(cx, 0, cx, alto, h.columna ? '' : 'stroke-dasharray="3 2"');
    if (h.filas === 1) s += marca(cx, cy - r * 0.6, signo, 0, 'A') + marca(cx, cy + r * 0.6, signo, 0, 'B');
    else {
      const abajo = h.fila ? 1 : -1;
      if (!h.fila) {
        s += `<rect x="0" y="${mm(cy)}" width="${ancho}" height="${PESTANA}" fill="#e8e8e8" stroke="none"/>`;
        s += texto(30, cy + 5.2, 3.4, 'pega aquí la hoja de abajo');
      }
      s += linea(0, cy, ancho, cy, h.fila ? '' : 'stroke-dasharray="3 2"');
      s += marca(cx, cy + abajo * r * 0.6, signo, 0, h.fila ? 'B' : 'A');
      s += marca(cx + signo * r * 0.6, cy, 0, abajo, h.columna ? 'D' : 'C');
    }
  }

  s += linea(cx - 5, cy, cx + 5, cy) + linea(cx, cy - 5, cx, cy + 5);
  s += `<path d="${trazo(h)}"/>`;

  if (h.columnas === 1) {
    const y = alto - 62;
    s += regla(10, y, 50, true) + regla(10, y + 50, 100, false);
    s += texto(19, y + 8, 7, `${pulgadas} pulgadas`, 'font-weight="700"');
    s += texto(19, y + 15, 4, `${cm} cm de diámetro, círculo entero`);
    s += texto(19, y + 23, 4, 'Imprime al 100 %, sin ajustar a la página.');
    s += texto(19, y + 29, 4, 'La línea vertical mide 5 cm y la horizontal, 10 cm.');
    s += texto(19, y + 35, 4, 'Si no coinciden con tu regla, no uses esta hoja.');
    s += texto(19, y + 60, 3.4, 'cursodeglobosonline.com/herramientas/calibrador-de-globos/');
  } else {
    const { x, y } = bloque(h);
    s += regla(x, y, 100, true) + regla(x, y + 100, 50, false);
    const lineas = [`${cm} cm de diámetro`, `Hoja ${h.numero} de ${h.total}:`, h.lugar, '', 'Imprime al 100 %,', 'sin ajustar a la página.', 'La línea alta mide 10 cm', 'y la de abajo, 5 cm.', 'Une las letras iguales.', '', 'cursodeglobosonline.com'];
    s += texto(x + 8, y + 9, 6, `${pulgadas} pulgadas`, 'font-weight="700"');
    lineas.forEach((l, i) => {
      if (l) s += texto(x + 8, y + 17 + i * 6, 3.4, l);
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}mm" height="${alto}mm" viewBox="0 0 ${ancho} ${alto}" fill="none" stroke="#000" stroke-width="0.3" font-family="Arial, Helvetica, sans-serif" aria-hidden="true">${s}</svg>`;
}
