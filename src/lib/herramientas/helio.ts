import { arriba, num } from './numero';

/** Día en que se abrieron y leyeron las fuentes de abajo. */
export const FUENTES_CONSULTADAS = '22 de diciembre de 2026';

export const FUENTES = {
  qualatex: { nombre: 'Tabla de helio de Qualatex, edición 2009', url: 'https://cdn.shopify.com/s/files/1/2705/4268/files/Qualatex-Helium-Chart_5.pdf' },
  sempertex: { nombre: 'Tabla de helio de Sempertex', url: 'https://int.sempertex.com/en/pages/helio' },
  balloonTimeMini: { nombre: 'Balloon Time, tanque mini', url: 'https://www.balloontime.com/products/mini-helium-tank' },
  balloonTimeFicha: { nombre: 'Balloon Time, ficha 2026 de los tanques mediano y jumbo', url: 'https://www.balloontime.com/cdn/shop/files/BT-Sell-Sheet_Medium-Jumbo_2026.pdf' },
  balloonTimeUso: { nombre: 'Balloon Time, instrucciones de uso', url: 'https://www.balloontime.com/pages/how-to-use' },
  airLiquide: { nombre: 'Air Liquide Argentina, catálogo de marzo de 2025', url: 'https://ar.airliquide.com/sites/al_ar/files/2025-03/catalogo-de-materiales-equipos-argentina.pdf' },
  linde: { nombre: 'Linde Colombia, ficha técnica del helio FGEC-007', url: 'https://assets.linde.com/-/media/global/north-latam/colombia/hojas-de-datos-de-seguridad/hds_linde-colombia/fgec-007-ficha-tcnica-helio.pdf' },
  eiga: { nombre: 'EIGA, documento PP-24 sobre abuso de gases', url: 'https://dk.airliquide.com/statics/2021-06/PP-24_19_Abuse_of_Gases-EIGA.pdf' },
  cfr: { nombre: 'Norma 16 CFR 1500.19 de Estados Unidos', url: 'https://www.ecfr.gov/current/title-16/section-1500.19' },
} as const;
export type Fuente = keyof typeof FUENTES;

export const LITROS_POR_PIE3 = 28.316846592;
/**
 * Estimación nuestra, no un dato del fabricante. Un tanque desechable no rinde sus pies³ completos:
 * con 0,85 la cuenta da los 50 globos de 9" o 25 de 12" que Balloon Time promete para el jumbo.
 */
export const FACTOR_DESECHABLE = 0.85;

export interface Globo {
  id: string;
  nombre: string;
  medida: string;
  material: 'látex' | 'metálico' | 'burbuja';
  pies3: number;
  /** Flotación con helio de cilindro, según la tabla del fabricante. */
  cilindro: string;
  /** Flotación con la mezcla de un tanque desechable, según Balloon Time. */
  desechable: string;
  fuente: Fuente;
  grande?: boolean;
}

const LATEX_TANQUE = '5 a 7 horas';
const SIN_DATO = 'sin dato';

export const GLOBOS: readonly Globo[] = [
  { id: 'l9', nombre: 'Látex 9"', medida: '23 cm', material: 'látex', pies3: 0.25, cilindro: '12 a 16 horas', desechable: LATEX_TANQUE, fuente: 'qualatex' },
  { id: 'l10', nombre: 'Látex 10"', medida: '25 cm', material: 'látex', pies3: 0.28, cilindro: '12 a 16 horas', desechable: LATEX_TANQUE, fuente: 'sempertex' },
  { id: 'l11', nombre: 'Látex 11" o 12"', medida: '28 a 30 cm', material: 'látex', pies3: 0.5, cilindro: '18 a 24 horas', desechable: LATEX_TANQUE, fuente: 'qualatex' },
  { id: 'm18', nombre: 'Metálico 18"', medida: 'redondo o corazón', material: 'metálico', pies3: 0.5, cilindro: '3 a 5 días', desechable: '1 a 2 días', fuente: 'qualatex' },
  { id: 'b22', nombre: 'Burbuja 22"', medida: '56 cm', material: 'burbuja', pies3: 242 / 250, cilindro: SIN_DATO, desechable: SIN_DATO, fuente: 'qualatex' },
  { id: 'l16', nombre: 'Látex 16"', medida: '41 cm', material: 'látex', pies3: 1.5, cilindro: 'más de 30 horas', desechable: SIN_DATO, fuente: 'qualatex', grande: true },
  { id: 'l18', nombre: 'Látex 18"', medida: '46 cm', material: 'látex', pies3: 2, cilindro: 'más de 36 horas', desechable: SIN_DATO, fuente: 'qualatex', grande: true },
  { id: 'l24', nombre: 'Látex 24"', medida: '61 cm', material: 'látex', pies3: 5, cilindro: '2 a 4 días', desechable: SIN_DATO, fuente: 'qualatex', grande: true },
  { id: 'l36', nombre: 'Látex 36"', medida: 'inflado a 76 cm', material: 'látex', pies3: 8, cilindro: '3 a 5 días', desechable: SIN_DATO, fuente: 'qualatex', grande: true },
  { id: 'm36', nombre: 'Metálico 36"', medida: 'redondo', material: 'metálico', pies3: 4.4, cilindro: '3 a 5 días', desechable: '1 a 2 días', fuente: 'qualatex', grande: true },
];

export interface Envase {
  id: string;
  nombre: string;
  corto: string;
  tipo: 'desechable' | 'cilindro';
  pies3: number;
  fuente: Fuente;
}

const PIES3_POR_M3 = 1000 / LITROS_POR_PIE3;
export const ENVASES: readonly Envase[] = [
  { id: 'mini', nombre: 'Desechable mini, 5,8 pies³', corto: 'Mini', tipo: 'desechable', pies3: 5.8, fuente: 'balloonTimeMini' },
  { id: 'mediano', nombre: 'Desechable mediano, 8,9 pies³', corto: 'Mediano', tipo: 'desechable', pies3: 8.9, fuente: 'balloonTimeFicha' },
  { id: 'jumbo', nombre: 'Desechable jumbo, 14,9 pies³', corto: 'Jumbo', tipo: 'desechable', pies3: 14.9, fuente: 'balloonTimeFicha' },
  { id: 'c09', nombre: 'Cilindro de 0,9 m³', corto: '0,9 m³', tipo: 'cilindro', pies3: 0.9 * PIES3_POR_M3, fuente: 'airLiquide' },
  { id: 'c2', nombre: 'Cilindro de 2 m³', corto: '2 m³', tipo: 'cilindro', pies3: 2 * PIES3_POR_M3, fuente: 'airLiquide' },
  { id: 'c6', nombre: 'Cilindro K de 6 m³', corto: 'K, 6 m³', tipo: 'cilindro', pies3: 6 * PIES3_POR_M3, fuente: 'linde' },
  { id: 'c7', nombre: 'Cilindro T de 7 m³', corto: 'T, 7 m³', tipo: 'cilindro', pies3: 7 * PIES3_POR_M3, fuente: 'linde' },
];

export const RESERVAS = [0, 10, 15, 20] as const;
export const MAX_CANTIDAD = 2000;

/** Pedido que ya aparece escrito al abrir la página. */
export const EJEMPLO: Readonly<Record<string, number>> = { l11: 25, m18: 4, b22: 1 };

/** Cilindro con otra capacidad, en m³. null si no es una capacidad razonable. */
export function otroCilindro(m3: number): Envase | null {
  if (!Number.isFinite(m3) || m3 < 0.05 || m3 > 20) return null;
  const nombre = `Cilindro de ${num(m3, 2)} m³`;
  return { id: 'otro', nombre, corto: nombre, tipo: 'cilindro', pies3: m3 * PIES3_POR_M3, fuente: 'linde' };
}

/** Gas que de verdad cuenta para inflar. */
export const rinde = (e: Envase): number => e.pies3 * (e.tipo === 'desechable' ? FACTOR_DESECHABLE : 1);

/** Globos iguales que salen de un envase lleno, sin reserva. */
export const globosPorEnvase = (e: Envase, g: Globo): number => Math.floor(rinde(e) / g.pies3 + 1e-9);

export interface ResultadoHelio {
  globos: number;
  pies3: number;
  litros: number;
  m3: number;
  envases: number;
  /** Parte del total comprado que se usa, de 0 a 1. */
  uso: number;
}

export function calcularHelio(cantidades: Readonly<Record<string, number>>, reserva: number, envase: Envase): ResultadoHelio | null {
  if (!(RESERVAS as readonly number[]).includes(reserva)) return null;
  let globos = 0;
  let gas = 0;
  for (const [id, cantidad] of Object.entries(cantidades)) {
    const globo = GLOBOS.find((g) => g.id === id);
    if (!globo || !Number.isInteger(cantidad) || cantidad < 0 || cantidad > MAX_CANTIDAD) return null;
    globos += cantidad;
    gas += cantidad * globo.pies3;
  }
  if (!globos) return null;
  const pies3 = (gas * (100 + reserva)) / 100;
  const litros = pies3 * LITROS_POR_PIE3;
  const envases = arriba(pies3 / rinde(envase));
  return { globos, pies3, litros, m3: litros / 1000, envases, uso: pies3 / (envases * rinde(envase)) };
}

/** «2 tanques desechables jumbo» y qué tanto se gastan, en palabras. */
export function fraseEnvases(r: ResultadoHelio, e: Envase): { titulo: string; detalle: string } {
  const porcentaje = Math.max(1, Math.round(r.uso * 100));
  if (e.tipo === 'desechable') {
    const titulo = r.envases === 1 ? `1 tanque desechable ${e.corto.toLowerCase()}` : `${num(r.envases, 0)} tanques desechables ${e.corto.toLowerCase()}`;
    return { titulo, detalle: r.envases === 1 ? `Gastas cerca del ${porcentaje} % del tanque.` : `Entre todos gastas cerca del ${porcentaje} % del gas.` };
  }
  const titulo = r.envases === 1 ? `1 ${e.nombre.charAt(0).toLowerCase()}${e.nombre.slice(1)}` : `${num(r.envases, 0)} cilindros${e.nombre.slice(8)}`;
  return { titulo, detalle: r.envases === 1 ? `Gastas cerca del ${porcentaje} % del cilindro.` : `Entre todos gastas cerca del ${porcentaje} % del gas.` };
}
