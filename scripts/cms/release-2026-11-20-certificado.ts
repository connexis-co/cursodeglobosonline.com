/**
 * Certificado honesto (20-11-2026).
 *
 * El sitio decía «certificado de estudios con validez internacional». Lo que entrega Hotmart al terminar es un
 * certificado de finalización de un curso libre y privado: no es un título oficial ni equivale a educación formal.
 * Este script corrige el texto guardado en el CMS (FAQ y textos de portada, Nosotros y fichas). El texto que sale de
 * las plantillas (FAQ por país, sección del certificado, schema) se corrige en el código.
 *
 * Uso: node --import tsx scripts/cms/release-2026-11-20-certificado.ts --environment=local|development|production [--publish]
 * Sin --publish solo informa de lo que cambiaría. Idempotente. No toca `source_body` (copia auditable del origen).
 */
import {writeFile,mkdir} from 'node:fs/promises';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

const environment=environmentFromArgs();
const publish=process.argv.includes('--publish');
const {origin,api,json}=await adminApi(environment);
const backupDir=`.data/release-2026-11-20/${environment}`;await mkdir(backupDir,{recursive:true});

const TARGETS:[string,string][]=[
 ['pages','inicio'],
 ['pages','nosotros'],
 ['courses','curso-de-decoracion-con-globos'],
 ['courses','curso-de-globoflexia'],
 ['courses','curso-de-bouquets-de-globos'],
 ['courses','curso-de-flores-con-globos'],
 ['courses','curso-de-globos-burbuja'],
];
// Orden: primero las frases completas, después el término suelto.
const REPLACEMENTS:[string,string][]=[
 ['¿El certificado tiene validez?','¿Qué validez tiene el certificado?'],
 ['Al completar cada curso recibes un certificado de estudios con validez internacional, con tareas calificadas durante el curso.',
  'Al completar cada curso recibes un certificado de finalización digital, emitido a través de Hotmart, con tareas calificadas durante el curso. Es de un curso libre y privado: no es un título oficial ni equivale a educación formal.'],
 ['certificado de estudios con validez internacional','certificado de finalización (curso libre, no es un título oficial)'],
 ['certificado de estudios','certificado de finalización'],
];
const SKIP=new Set(['source_body','source_path','source_sha256']);
function fix(value:unknown,key=''):unknown{
 if(SKIP.has(key))return value;
 if(typeof value==='string'){let s=value;for(const [a,b] of REPLACEMENTS)s=s.split(a).join(b);return s;}
 if(Array.isArray(value))return value.map(v=>fix(v));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,fix(v,k)]));
 return value;
}
const log:string[]=[];
for(const [collection,slug] of TARGETS){
 const current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
 if(current.item.draftRevisionId){log.push(`! ${collection}/${slug}: tiene un borrador pendiente; se revisa a mano`);continue;}
 const data=current.item.data as Record<string,unknown>;
 const next=fix(data) as Record<string,unknown>;
 const changed=Object.keys(next).filter(k=>JSON.stringify(next[k])!==JSON.stringify(data[k]));
 if(!changed.length){log.push(`= ${collection}/${slug} ya está corregido`);continue;}
 log.push(`~ ${collection}/${slug}: ${changed.join(', ')}`);
 if(!publish)continue;
 await writeFile(`${backupDir}/${collection}-${slug}.json`,JSON.stringify(current,null,2),{mode:0o600,flag:'wx'}).catch(error=>{if(error.code!=='EEXIST')throw error;});
 await api(`/_emdash/api/content/${collection}/${current.item.id}?locale=es`,json('PUT',{_rev:current._rev,data:next}));
 const fresh=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
 await api(`/_emdash/api/content/${collection}/${fresh.item.id}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
}
console.log(log.join('\n'));
console.log(publish?`Aplicado en ${environment} (${origin}).`:`Simulación en ${environment}: nada se modificó. Añade --publish para aplicar.`);
