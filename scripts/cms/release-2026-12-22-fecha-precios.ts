/**
 * Fecha en que se comprobaron los precios: 22-12-2026, los cinco cursos en los ocho países
 * (`scripts/medir-precios-hotmart.mjs`). La caja de compra la enseña junto al total local.
 *
 * Uso: node --import tsx scripts/cms/release-2026-12-22-fecha-precios.ts --environment=… [--publish]
 */
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
const environment=environmentFromArgs(),publish=process.argv.includes('--publish');
const {api,json}=await adminApi(environment);
const CHECKED='2026-12-22T12:00:00.000Z';
const {items}=await api('/_emdash/api/content/courses?locale=es&limit=100');
for(const {slug,status} of items){
 if(status!=='published')continue;
 const path=`/_emdash/api/content/courses/${slug}?locale=es`,current=await api(path);
 if(current.item.data.price_checked_at===CHECKED||current.item.data.price_usd===undefined){console.log('=',slug);continue;}
 if(current.item.draftRevisionId&&current.item.draftRevisionId!==current.item.liveRevisionId){console.log(`! ${slug}: revisión pendiente; no se toca`);continue;}
 console.log('~',slug,current.item.data.price_checked_at,'→',CHECKED);if(!publish)continue;
 const base=`/_emdash/api/content/courses/${current.item.id}`;
 await api(`${base}?locale=es`,json('PUT',{_rev:current._rev,data:{...current.item.data,price_checked_at:CHECKED}}));
 const fresh=await api(path);
 await api(`${base}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
}
console.log(publish?`Hecho en ${environment}.`:`Simulación en ${environment}.`);
