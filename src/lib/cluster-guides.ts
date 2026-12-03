/**
 * Índices de guías al final de los artículos que hacen de guía madre.
 *
 * - Pilar de clúster (`isPillar`): todas las guías publicadas de su clúster.
 * - Guía madre de un tema (`TEMAS`): sus satélites publicados. Sirve para temas que viven
 *   dentro de un clúster grande (cumpleaños, grados y bebé están en «ideas por ocasión»).
 *
 * Solo recibe lo publicado (getPublishedPostCards): un artículo programado aparece aquí
 * el día que sale, así que la guía madre nunca enlaza a un 404.
 * Sin dependencias de Workers para poder probarlo en Node.
 */
export interface GuideCard {
  id: string;
  data: { cluster?: string | null; title: string; isPillar?: boolean };
}

export interface Tema {
  /** Slug de la guía madre. */
  hub: string;
  /** Cómo se nombra el tema en «Todas las guías de …». */
  nombre: string;
  miembros: string[];
}

export const TEMAS: Tema[] = [
  {
    hub: 'decoracion-de-cumpleanos',
    nombre: 'cumpleaños',
    miembros: [
      'decoracion-con-globos-para-hombre',
      'decoracion-con-globos-para-mujer',
      'decoracion-con-globos-rosa-y-dorado',
      'tematicas-para-fiestas-con-globos',
      'mesa-de-dulces-con-globos',
      'decoracion-de-cumpleanos-en-la-oficina',
      'decoracion-de-unicornio-con-globos',
      'decoracion-de-dinosaurios-con-globos',
      'decoracion-de-safari-con-globos',
      'fiesta-de-los-80-con-globos',
      'decoracion-de-xv-anos-con-globos',
      'caja-sorpresa-con-globos',
      'toppers-para-torta',
      'letrero-de-feliz-cumpleanos',
      'fiesta-neon',
      'decoracion-vaquera-con-globos',
    ],
  },
  {
    hub: 'decoracion-con-globos-para-graduacion',
    nombre: 'graduación y grados',
    miembros: ['arreglos-de-graduacion-con-globos', 'decoracion-de-graduacion-preescolar'],
  },
  {
    hub: 'decoracion-con-globos-para-baby-shower',
    nombre: 'baby shower, revelación y bautizo',
    miembros: [
      'decoracion-revelacion-de-genero-con-globos',
      'decoracion-con-globos-para-bautizo',
      'centros-de-mesa-para-bautizo',
      'decoracion-de-bienvenida-con-globos',
    ],
  },
];

/** Guía madre del tema al que pertenece un artículo, si tiene. */
export function hubDe(slug: string): string | undefined {
  return TEMAS.find((t) => t.miembros.includes(slug))?.hub;
}

const byTitle = <T extends GuideCard>(a: T, b: T) => a.data.title.localeCompare(b.data.title, 'es');

export function clusterGuides<T extends GuideCard>(post: T, all: T[]): T[] {
  if (!post.data.cluster) return [];
  return all.filter((p) => p.id !== post.id && p.data.cluster === post.data.cluster).sort(byTitle);
}

/** Índice que cierra una guía madre o un pilar; `null` si el artículo no es ninguno de los dos. */
export function guidesIndex<T extends GuideCard>(
  post: T,
  all: T[],
  clusterName: string,
): { heading: string; items: T[] } | null {
  const tema = TEMAS.find((t) => t.hub === post.id);
  if (tema) {
    const items = all.filter((p) => tema.miembros.includes(p.id)).sort(byTitle);
    return items.length ? { heading: `Todas las guías de ${tema.nombre}`, items } : null;
  }
  if (post.data.isPillar) {
    const items = clusterGuides(post, all);
    return items.length ? { heading: `Todas las guías de ${clusterName.toLowerCase()}`, items } : null;
  }
  return null;
}
