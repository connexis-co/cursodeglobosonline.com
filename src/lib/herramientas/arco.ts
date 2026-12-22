import { arriba } from './numero';

export const RECORRIDO_M = { min: 0.5, max: 30 } as const;
export const ANCHO_M = { min: 0.3, max: 20 } as const;
export const ALTO_M = { min: 0.2, max: 10 } as const;
export const COLORES_MAX = 6;

/**
 * Largo de media elipse apoyada en el piso, con la aproximación de Ramanujan. Es la curva de un
 * arco que se abre desde la base; si sube recto y solo dobla arriba, el recorrido real es mayor.
 */
export function largoSemielipse(ancho: number, alto: number): number | null {
  if (!(ancho >= ANCHO_M.min && ancho <= ANCHO_M.max && alto >= ALTO_M.min && alto <= ALTO_M.max)) return null;
  const a = ancho / 2;
  const b = alto;
  const h = ((a - b) / (a + b)) ** 2;
  return (Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)))) / 2;
}

/** Globos por metro de guirnalda: tabla por pie de HICO pasada a metros, la misma de la guía. */
export const DENSIDADES = {
  ligera: { nombre: 'Ligera', min: 13, max: 20 },
  estandar: { nombre: 'Estándar', min: 20, max: 26 },
  tupida: { nombre: 'Tupida', min: 26, max: 40 },
} as const;
export type Densidad = keyof typeof DENSIDADES;
export const esDensidad = (value: string): value is Densidad => Object.hasOwn(DENSIDADES, value);

const recorridoValido = (m: number): boolean => m >= RECORRIDO_M.min && m <= RECORRIDO_M.max;
export const coloresValidos = (n: number): boolean => Number.isInteger(n) && n >= 1 && n <= COLORES_MAX;
/** Suma la reserva a una cantidad entera y redondea hacia arriba. */
export const conReserva = (n: number, reserva: number): number => arriba((n * (100 + reserva)) / 100);

/** Compra por color: se reparte primero y la reserva se redondea en cada color. */
export const porColor = (base: number, colores: number, reserva: number): number => conReserva(arriba(base / colores), reserva);

export interface Guirnalda {
  min: number;
  max: number;
  /** Compra de cada color para el máximo del rango. */
  cadaColor: number;
  /** Reparto del máximo: 60 % de 11", 30 % de 5" y 10 % de 16", el punto de partida de HICO. */
  tamanos: { once: number; cinco: number; dieciseis: number };
}

export function calcularGuirnalda(metros: number, densidad: Densidad, reserva: number, colores = 1): Guirnalda | null {
  if (!recorridoValido(metros) || ![0, 10, 15, 20].includes(reserva) || !coloresValidos(colores)) return null;
  const { min, max } = DENSIDADES[densidad];
  const base = arriba(metros * max);
  const total = conReserva(base, reserva);
  const cinco = Math.round(total * 0.3);
  const dieciseis = Math.round(total * 0.1);
  return {
    min: conReserva(arriba(metros * min), reserva),
    max: total,
    cadaColor: porColor(base, colores, reserva),
    tamanos: { once: total - cinco - dieciseis, cinco, dieciseis },
  };
}
