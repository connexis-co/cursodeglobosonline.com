/**
 * Antes de desplegar: copia a dist/client/_astro los CSS y JS que la versión publicada todavía
 * pide y la nueva ya no trae. Sus nombres llevan una huella, así que no chocan con los nuevos.
 *
 * Por qué: el HTML vive en la caché compartida hasta una hora (y se sirve pasado hasta un día) y
 * cada despliegue borra los archivos anteriores. El 22-12-2026 varias páginas quedaron sin estilos
 * unos minutos por eso.
 */
import {mkdir,writeFile,access} from 'node:fs/promises';
const ORIGIN='https://cursodeglobosonline.com',OUT='dist/client';
const get=async(path)=>{const r=await fetch(ORIGIN+path,{headers:{'user-agent':'Mozilla/5.0 despliegue'},signal:AbortSignal.timeout(30000)});return r.ok?r:null;};
async function pool(items,n,run){const queue=[...items];await Promise.all(Array.from({length:n},async()=>{while(queue.length)await run(queue.shift()).catch(()=>{});}));}
const locs=(xml)=>[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replace(ORIGIN,''));
const pages=new Set(['/']);
for(const map of locs(await (await get('/sitemap-index.xml')).text()))for(const path of locs(await (await get(map)).text()))if(path.endsWith('/'))pages.add(path);
const wanted=new Set(),done=new Set();
await pool(pages,8,async(path)=>{const html=await (await get(path)).text();for(const m of html.matchAll(/\/_astro\/[\w.-]+\.(?:css|js)/g))wanted.add(m[0]);});
await mkdir(OUT+'/_astro',{recursive:true});
let kept=0;
while(wanted.size>done.size){
 const batch=[...wanted].filter(a=>!done.has(a));batch.forEach(a=>done.add(a));
 await pool(batch,8,async(asset)=>{
  if(await access(OUT+asset).then(()=>true,()=>false))return;
  const response=await get(asset);if(!response)return;
  const body=Buffer.from(await response.arrayBuffer());await writeFile(OUT+asset,body);kept++;
  // Un módulo puede importar otros: también hacen falta.
  if(asset.endsWith('.js'))for(const m of body.toString('utf8').matchAll(/["']\.\/([\w.-]+\.js)["']/g))wanted.add('/_astro/'+m[1]);
 });
}
console.log(`Recursos de la versión anterior conservados: ${kept} (de ${wanted.size} en uso en ${pages.size} páginas).`);
