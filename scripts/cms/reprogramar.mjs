/** Cambia la fecha de salida de una entrada programada (o programa un borrador).
 * También mueve `original_published_at` (la fecha que se ve en el artículo y en el schema),
 * para que nunca quede una fecha distinta de la real de salida.
 * Uso: node scripts/cms/reprogramar.mjs --environment=production --slug=<slug> --at=2026-12-05T11:00:00Z [--coleccion=blog] */
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
const environment=environmentFromArgs();
const arg=k=>process.argv.find(x=>x.startsWith(`--${k}=`))?.split('=').slice(1).join('=');
const slug=arg('slug'),at=arg('at'),collection=arg('coleccion')??'blog';
if(!slug||!at||Number.isNaN(Date.parse(at)))throw Error('Indica --slug y --at con una fecha ISO');
const when=new Date(at).toISOString();
const {api,json}=await adminApi(environment);
let current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
if(current.item.status==='published')throw Error(`${slug} ya está publicado`);
if('original_published_at' in (current.item.data??{})&&current.item.data.original_published_at!==when){
 await api(`/_emdash/api/content/${collection}/${current.item.id}?locale=es`,json('PUT',{_rev:current._rev,data:{...current.item.data,original_published_at:when}}));
 current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
}
await api(`/_emdash/api/content/${collection}/${current.item.id}/schedule?locale=es`,json('POST',{_rev:current._rev,scheduledAt:when}));
const after=(await api(`/_emdash/api/content/${collection}/${slug}?locale=es`)).item;
console.log(`${slug}: → ${after.status} ${after.scheduledAt} (fecha visible ${after.data.original_published_at})`);
