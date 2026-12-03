/**
 * Guías publicadas del mismo cluster, para el índice que cierra cada artículo pilar.
 * Recibe solo lo publicado (getPublishedPostCards): un artículo programado aparece aquí
 * el día que sale, así que el pilar nunca enlaza a un 404.
 * Sin dependencias de Workers para poder probarlo en Node.
 */
export interface GuideCard {
  id: string;
  data: { cluster?: string | null; title: string };
}

export function clusterGuides<T extends GuideCard>(post: T, all: T[]): T[] {
  if (!post.data.cluster) return [];
  return all
    .filter((p) => p.id !== post.id && p.data.cluster === post.data.cluster)
    .sort((a, b) => a.data.title.localeCompare(b.data.title, 'es'));
}
