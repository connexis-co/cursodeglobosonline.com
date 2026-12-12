/** Lista lo programado y lo último publicado del blog en un entorno, con la hora en UTC y en Bogotá.
 * Uso: node scripts/cms/programados.mjs --environment=production|development|local [--coleccion=blog]
 * Solo lee. Sirve para revisar el calendario editorial y comprobar que el cron publicó a su hora. */
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
const environment=environmentFromArgs();
const collection=process.argv.find(x=>x.startsWith('--coleccion='))?.split('=')[1]??'blog';
const {api,origin}=await adminApi(environment);
const items=[];let cursor;
do{const page=await api(`/_emdash/api/content/${collection}?locale=es&limit=100${cursor?`&cursor=${encodeURIComponent(cursor)}`:''}`);items.push(...page.items);cursor=page.nextCursor;}while(cursor);
const bog=d=>new Date(d).toLocaleString('es-CO',{timeZone:'America/Bogota',dateStyle:'medium',timeStyle:'short'});
const scheduled=items.filter(i=>i.scheduledAt).sort((a,b)=>Date.parse(a.scheduledAt)-Date.parse(b.scheduledAt));
console.log(`${origin} · ${collection}: ${items.length} entradas, ${scheduled.length} programadas`);
for(const i of scheduled)console.log(`  ${i.scheduledAt}  (${bog(i.scheduledAt)} Bogotá)  ${i.status.padEnd(9)} ${i.slug}`);
const recent=items.filter(i=>i.status==='published'&&i.publishedAt).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)).slice(0,5);
console.log('Últimos publicados:');for(const i of recent)console.log(`  ${i.publishedAt}  ${i.slug}`);
