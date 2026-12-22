import type { CollectionEntry } from '@/lib/emdash-content';

type CourseData = CollectionEntry<'courses'>['data'];

export interface CoursePricing {
  /** Hay precio público verificado en el checkout de Hotmart. */
  hasPrice: boolean;
  /** Hay precio de lista tachado real (descuento aplicado por el enlace). */
  hasDiscount: boolean;
  discountPct?: number;
}

/** Única fuente de verdad para precio/descuento de un curso (evita lógicas divergentes). */
export function coursePricing(d: CourseData): CoursePricing {
  const hasPrice = d.priceUSD !== undefined;
  const hasDiscount = hasPrice && d.originalPriceUSD !== undefined && d.originalPriceUSD > d.priceUSD!;
  const discountPct =
    d.discountPct ?? (hasDiscount ? Math.round((1 - d.priceUSD! / d.originalPriceUSD!) * 100) : undefined);
  return { hasPrice, hasDiscount, discountPct };
}

/**
 * Desde cuántas valoraciones en Hotmart se enseña su cifra. Con menos no informa (una sola opinión
 * da «5,0») y contradecía a los votos del sitio en la misma página. Es solo presentación: el
 * `aggregateRating` sigue saliendo únicamente de los votos propios.
 */
export const MIN_HOTMART_RATINGS = 10;

/** "US$25" · "US$49,99" (coma decimal, como lo muestra Hotmart en español). */
export function usd(value: number): string {
  return Number.isInteger(value) ? `US$${value}` : `US$${value.toFixed(2).replace('.', ',')}`;
}
