/**
 * Enlaces de afiliado de cursodeglobosonline.com — ÚNICA configuración.
 *
 * - Cada programa queda APAGADO mientras su `id` esté vacío. Sin ningún programa encendido, el
 *   bloque «Lo que necesitas para este montaje» no se renderiza: producción queda igual que hoy.
 * - El enlace se elige en el navegador según el país del lector (las páginas se cachean, así que
 *   no se puede decidir en el servidor). Ver `ruta()` y `PREFERENCIAS`.
 * - Amazon admite enlaces de búsqueda con la etiqueta (`tag=`). Mercado Libre no publica un
 *   formato de búsqueda con atribución: sus enlaces se generan producto por producto en el panel
 *   de «Afiliados y Creadores» y se pegan en `ENLACES_ML` (src/lib/afiliados/productos.ts).
 * - Informe y decisión: connexis.co/docs/informes/2026-12-03-adsense/globos-tienda-propuesta.md §7.
 */

export type Programa = 'ml-co' | 'ml-mx' | 'ml-ar' | 'ml-cl' | 'amazon-us' | 'amazon-mx' | 'amazon-es';

export interface ConfigPrograma {
  /** Nombre visible en el botón («Ver en …»). */
  tienda: string;
  /**
   * Amazon: etiqueta de Associates (p. ej. `globos-20`). Mercado Libre: cualquier valor no vacío
   * enciende el programa; los enlaces con atribución vienen pegados por producto.
   */
  id: string;
  /** Dominio de la tienda, para construir búsquedas (solo Amazon). */
  dominio?: string;
}

export const PROGRAMAS: Record<Programa, ConfigPrograma> = {
  'ml-co': { tienda: 'Mercado Libre', id: '' },
  'ml-mx': { tienda: 'Mercado Libre', id: '' },
  'ml-ar': { tienda: 'Mercado Libre', id: '' },
  'ml-cl': { tienda: 'Mercado Libre', id: '' },
  'amazon-us': { tienda: 'Amazon', id: '', dominio: 'www.amazon.com' },
  'amazon-mx': { tienda: 'Amazon México', id: '', dominio: 'www.amazon.com.mx' },
  'amazon-es': { tienda: 'Amazon España', id: '', dominio: 'www.amazon.es' },
};

/**
 * País del lector (ISO-2 en minúsculas) → programas en orden de preferencia. Gana el primero que
 * tenga enlace para el producto. `*` es para cualquier otro país.
 */
export const PREFERENCIAS: Record<string, Programa[]> = {
  co: ['ml-co', 'amazon-us'],
  mx: ['ml-mx', 'amazon-mx', 'amazon-us'],
  es: ['amazon-es'],
  us: ['amazon-us'],
  ar: ['ml-ar', 'amazon-us'],
  cl: ['ml-cl', 'amazon-us'],
  '*': ['amazon-us'],
};

export const programaActivo = (p: Programa): boolean => PROGRAMAS[p].id.trim() !== '';

export const AFILIADOS_ACTIVOS = (Object.keys(PROGRAMAS) as Programa[]).some(programaActivo);

/** Programas a probar para un país, en orden. */
export function ruta(pais: string): Programa[] {
  return PREFERENCIAS[pais.toLowerCase()] ?? PREFERENCIAS['*'];
}

/** Primer enlace disponible para el país del lector, o null. */
export function elegirEnlace(
  enlaces: Partial<Record<Programa, string>>,
  pais: string,
): { programa: Programa; url: string } | null {
  for (const programa of ruta(pais)) {
    const url = enlaces[programa];
    if (url) return { programa, url };
  }
  return null;
}

/** Búsqueda de Amazon con la etiqueta de Associates. */
export function busquedaAmazon(programa: Programa, consulta: string): string | null {
  const cfg = PROGRAMAS[programa];
  if (!cfg.dominio || !programaActivo(programa)) return null;
  const u = new URL(`https://${cfg.dominio}/s`);
  u.searchParams.set('k', consulta);
  u.searchParams.set('tag', cfg.id.trim());
  return u.toString();
}
