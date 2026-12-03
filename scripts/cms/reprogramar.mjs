/** Cambia la fecha de salida de una entrada programada (o programa un borrador).
 * Uso: node scripts/cms/reprogramar.mjs --environment=production --slug=<slug> --at=2026-12-05T11:00:00Z [--coleccion=blog] */
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
const environment=environmentFromArgs();
const arg=k=>process.argv.find(x=>x.startsWith(`--${k}=`))?.split('=').slice(1).join('=');
const slug=arg('slug'),at=arg('at'),collection=arg('coleccion')??'blog';
if(!slug||!at||Number.isNaN(Date.parse(at)))throw Error('Indica --slug y --at con una fecha ISO');
const {api,json}=await adminApi(environment);
const current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
if(current.item.status==='published')throw Error(`${slug} ya está publicado`);
await api(`/_emdash/api/content/${collection}/${current.item.id}/schedule?locale=es`,json('POST',{_rev:current._rev,scheduledAt:new Date(at).toISOString()}));
const after=(await api(`/_emdash/api/content/${collection}/${slug}?locale=es`)).item;
console.log(`${slug}: ${current.item.scheduledAt??current.item.status} → ${after.status} ${after.scheduledAt}`);
