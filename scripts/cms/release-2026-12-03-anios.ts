/**
 * Años del blog al día para la temporada 2026-2027 (03-12-2026).
 *
 * Solo cambia los años que funcionan como etiqueta de temporada. Los datos fechados (precios
 * consultados en septiembre de 2026, el informe de Christmasworld de febrero de 2026, el color
 * Pantone 2026, los cortes de luz de marzo de 2026 en Lima, catálogos 2026) se quedan con su año
 * real. No cambia URLs ni `editorial_updated_at`: es un cambio de etiqueta, no una actualización
 * de contenido.
 *
 * Uso: node --import tsx scripts/cms/release-2026-12-03-anios.ts --environment=local|development|production [--publish]
 * Sin --publish solo informa de lo que cambiaría. Idempotente. No toca `source_body`.
 */
import {writeFile,mkdir} from 'node:fs/promises';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

const environment=environmentFromArgs();
const publish=process.argv.includes('--publish');
const {origin,api,json}=await adminApi(environment);
const backupDir=`.data/release-2026-12-03-anios/${environment}`;await mkdir(backupDir,{recursive:true});

/** slug → reemplazos exactos (texto completo del tramo, para no tocar nada más). */
export const CHANGES:Record<string,[string,string][]>={
 'decoracion-para-ano-nuevo-con-globos':[
  ['Tendencias en globos para el fin de año 2026','Tendencias en globos para despedir 2026 y recibir 2027'],
  ['Decoración para Año Nuevo con globos: ideas y paso a paso','Decoración para Año Nuevo 2027 con globos: ideas y paso a paso'],
  ['Fiesta de fin de año con globos: arco dorado, números del año y confeti para la cuenta regresiva',
   'Fiesta de fin de año con globos: arco dorado, números 2027 y confeti para la cuenta regresiva'],
 ],
 'decoracion-navidena-con-globos':[
  ['Tendencia 2026:','Tendencia 2026-2027:'],
  ['Para la Navidad de 2026 conviven dos caminos:','Para la temporada navideña 2026-2027 conviven dos caminos:'],
 ],
 'decoracion-con-globos-para-graduacion':[
  ['(nombre y "Generación 2026" o el título)','(nombre y "Generación 2027" o el título)'],
 ],
};
const SKIP=new Set(['source_body','source_path','source_sha256','original_published_at','editorial_updated_at']);
function fix(value:unknown,pairs:[string,string][],key=''):unknown{
 if(SKIP.has(key))return value;
 if(typeof value==='string'){let s=value;for(const [a,b] of pairs)s=s.split(a).join(b);return s;}
 if(Array.isArray(value))return value.map(v=>fix(v,pairs));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,fix(v,pairs,k)]));
 return value;
}
const log:string[]=[];
for(const [slug,pairs] of Object.entries(CHANGES)){
 const current=await api(`/_emdash/api/content/blog/${slug}?locale=es`);
 if(current.item.draftRevisionId){log.push(`! blog/${slug}: tiene un borrador pendiente; se revisa a mano`);continue;}
 const data=current.item.data as Record<string,unknown>;
 const next=fix(data,pairs) as Record<string,unknown>;
 const changed=Object.keys(next).filter(k=>JSON.stringify(next[k])!==JSON.stringify(data[k]));
 const before=JSON.stringify(data),missing=pairs.filter(([a,b])=>!before.includes(JSON.stringify(a).slice(1,-1))&&!before.includes(JSON.stringify(b).slice(1,-1)));
 if(missing.length)log.push(`! blog/${slug}: no encontré ${missing.map(([a])=>JSON.stringify(a)).join(', ')}`);
 if(!changed.length){log.push(`= blog/${slug} ya está al día`);continue;}
 log.push(`~ blog/${slug}: ${changed.join(', ')}`);
 if(!publish)continue;
 await writeFile(`${backupDir}/blog-${slug}.json`,JSON.stringify(current,null,2),{mode:0o600,flag:'wx'}).catch(error=>{if(error.code!=='EEXIST')throw error;});
 await api(`/_emdash/api/content/blog/${current.item.id}?locale=es`,json('PUT',{_rev:current._rev,data:next}));
 const fresh=await api(`/_emdash/api/content/blog/${slug}?locale=es`);
 await api(`/_emdash/api/content/blog/${fresh.item.id}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
}
console.log(log.join('\n'));
console.log(publish?`Aplicado en ${environment} (${origin}).`:`Simulación en ${environment}: nada se modificó. Añade --publish para aplicar.`);
