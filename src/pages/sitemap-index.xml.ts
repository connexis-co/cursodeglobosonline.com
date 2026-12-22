import type { APIRoute } from 'astro';
import { categoriasUrls, sitemapNames } from '@/lib/sitemap';
import { SITE } from '@/lib/site';

export const GET: APIRoute = async () => {
  // Una categoría única comparte intención con el catálogo y está excluida.
  // Volver a anunciar su sitemap cuando contenga páginas canónicas.
  const [names, categories] = await Promise.all([sitemapNames(), categoriasUrls()]);
  const body = names.filter(name => name !== 'categorias' || categories.length > 0).map(
    (name) => `<sitemap><loc>${SITE.url}/sitemaps/sitemap-${name}.xml</loc></sitemap>`,
  ).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
