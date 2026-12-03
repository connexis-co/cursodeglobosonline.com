/**
 * IndexNow tras cada publicación del blog (programada por el cron o manual desde el panel).
 *
 * Corre en el `scheduled()` del Worker de producción, **aparte** del manejador de EmDash: no toca el
 * camino que publica ni la purga de caché. En cada minuto T avisa de los artículos con
 * `published_at` en [T−2 min, T−1 min), o con `editorial_updated_at` en esa ventana (un refuerzo
 * programado: la fila solo trae la fecha nueva cuando la revisión ya salió). Así cada URL se envía una sola vez, un minuto después de
 * que el barrido la publicó, y nunca antes de que exista. Si el cron se salta un minuto, ese aviso se
 * pierde; el sitemap sigue siendo la fuente de verdad. Bing (que alimenta la búsqueda de ChatGPT y
 * Copilot), Yandex, Seznam, Naver y Yep comparten los envíos. Google no usa IndexNow.
 */
export const INDEXNOW_KEY='8346371b10415402b56afe1d0b187b2b'; // pública por diseño: public/<clave>.txt
// api.indexnow.org respondió 429 el 3-dic-2026; Bing acepta y reparte el aviso al resto de buscadores IndexNow.
export const INDEXNOW_ENDPOINT='https://www.bing.com/indexnow';

export interface PublicationWindow{from:string;to:string}

/** Ventana de un minuto que termina un minuto antes del tick (en ISO, como guarda EmDash `published_at`). */
export function publicationWindow(scheduledTime:number):PublicationWindow{
 const tick=Math.floor(scheduledTime/60000)*60000;
 return {from:new Date(tick-120000).toISOString(),to:new Date(tick-60000).toISOString()};
}

interface Db{prepare(sql:string):{bind(...values:unknown[]):{all():Promise<{results:Record<string,unknown>[]}>}}}

export async function recentlyPublishedPosts(db:Db,window:PublicationWindow):Promise<string[]>{
 const {results}=await db.prepare(
  "SELECT slug FROM ec_blog WHERE status='published' AND deleted_at IS NULL AND locale='es' AND ((published_at>=?1 AND published_at<?2) OR (editorial_updated_at>=?1 AND editorial_updated_at<?2)) ORDER BY published_at"
 ).bind(window.from,window.to).all();
 return results.map(r=>String(r.slug)).filter(s=>/^[a-z0-9-]+$/.test(s));
}

export function indexNowPayload(host:string,slugs:string[],key=INDEXNOW_KEY){
 return {host,key,keyLocation:`https://${host}/${key}.txt`,
  urlList:[...slugs.map(s=>`https://${host}/blog/${s}/`),`https://${host}/blog/`,`https://${host}/sitemaps/sitemap-blog.xml`]};
}

/** Avisa de lo publicado en la ventana; no lanza: un fallo de IndexNow no debe afectar al cron. */
export async function notifyRecentPublications(db:Db,host:string,scheduledTime:number,fetcher:typeof fetch=fetch):Promise<string[]>{
 const slugs=await recentlyPublishedPosts(db,publicationWindow(scheduledTime));
 if(!slugs.length)return [];
 const response=await fetcher(INDEXNOW_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},
  body:JSON.stringify(indexNowPayload(host,slugs)),signal:AbortSignal.timeout(15000)});
 console.log(`[indexnow] ${response.status} ${slugs.join(', ')}`);
 return slugs;
}
