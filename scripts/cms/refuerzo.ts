/**
 * Refuerzo programado de un artículo ya publicado (lote del 03-12-2026, fase 2).
 *
 * Lee `docs/editorial/2026-12-03/refuerzos/<slug>.md` (secciones nuevas con su ancla) y
 * `refuerzos/<slug>.json` (fecha, palabras clave nuevas, FAQ, reemplazos puntuales), aplica
 * los cambios sobre el cuerpo EN VIVO (sin reconvertir lo que ya está: conserva imágenes y
 * tablas), guarda un borrador y lo programa: la versión publicada no cambia hasta la fecha,
 * y entonces el cron la publica con `editorial_updated_at` = esa fecha (dateModified real).
 * La fecha de publicación original no se toca.
 *
 * Anclas del .md (cada una en su propia línea, seguida del Markdown a insertar):
 *   <!-- al final de: ## Título exacto -->   inserta antes del siguiente H2 (o del final)
 *   <!-- antes de: ## Título exacto -->      inserta justo antes de ese título
 *   (con ### para un H3: «al final de» un H3 inserta antes del siguiente H2 o H3)
 *
 * Uso: node --import tsx scripts/cms/refuerzo.ts --environment=production --slug=<slug> [--publish] [--rehacer]
 * --rehacer vuelve a armar un refuerzo ya programado (desde el respaldo de la versión publicada) y lo reprograma.
 * Sin --publish solo valida y muestra el resumen.
 */
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {migrateBody} from '../portable-migration';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

type Block=Record<string,any>;
export interface Refuerzo{
 slug:string;at:string;motivo:string;
 keywordsAdd?:string[];faqs?:{q:string;a:string}[];description?:string;
 reemplazos?:[string,string][];
}
export interface Insercion{modo:'al final de'|'antes de';nivel:2|3;titulo:string;md:string}

export function parseInserciones(md:string):Insercion[]{
 const re=/^<!--\s*(al final de|antes de):\s*(#{2,3})\s+(.+?)\s*-->\s*$/gm;
 const marks=[...md.matchAll(re)];
 if(!marks.length)throw Error('El .md no tiene anclas <!-- al final de: ## … -->');
 if(md.slice(0,marks[0]!.index).trim())throw Error('Hay texto antes de la primera ancla');
 return marks.map((m,i)=>({modo:m[1] as Insercion['modo'],nivel:m[2]!.length as 2|3,titulo:m[3]!.trim(),
  md:md.slice(m.index!+m[0].length,i+1<marks.length?marks[i+1]!.index:md.length).trim()}));
}

const plain=(b:Block)=>(b.children??[]).map((c:any)=>c.text??'').join('').trim();
const level=(b:Block)=>b._type==='block'&&/^h[1-6]$/.test(b.style??'')?Number(b.style.slice(1)):0;

/** Índice donde va cada inserción en el cuerpo vivo. */
export function insertionIndex(body:Block[],ins:Insercion):number{
 const hits=body.map((b,i)=>level(b)===ins.nivel&&plain(b)===ins.titulo?i:-1).filter(i=>i>=0);
 if(hits.length!==1)throw Error(`Ancla «${'#'.repeat(ins.nivel)} ${ins.titulo}»: ${hits.length} coincidencias`);
 const h=hits[0]!;
 if(ins.modo==='antes de')return h;
 for(let i=h+1;i<body.length;i++){const l=level(body[i]!);if(l&&l<=ins.nivel)return i;}
 return body.length;
}

/** Bloques nuevos con claves que no chocan con las del cuerpo vivo. */
export function rekey(blocks:Block[],prefix:string):Block[]{
 const map=new Map<string,string>();let n=0;
 const visit=(v:unknown)=>{if(!v||typeof v!=='object')return;for(const [k,val] of Object.entries(v)){if(k==='_key'&&typeof val==='string'&&!map.has(val))map.set(val,`${prefix}${n++}`);else visit(val);}};
 visit(blocks);
 return JSON.parse(JSON.stringify(blocks,(k,v)=>k==='_key'?map.get(v)??v:k==='marks'&&Array.isArray(v)?v.map((m:string)=>map.get(m)??m):v));
}

export function applyRefuerzo(body:Block[],inserciones:Insercion[],reemplazos:[string,string][],prefix:string):Block[]{
 let out=structuredClone(body);
 for(const [viejo,nuevo] of reemplazos){
  let count=0;
  const walk=(v:any)=>{if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object'){if(v._type==='span'&&typeof v.text==='string'&&v.text.includes(viejo)){count+=v.text.split(viejo).length-1;v.text=v.text.split(viejo).join(nuevo);}else Object.values(v).forEach(walk);}};
  walk(out);
  if(count!==1)throw Error(`Reemplazo «${viejo.slice(0,60)}»: ${count} coincidencias (debe ser 1, dentro de un mismo tramo de texto)`);
 }
 // de atrás hacia adelante para que los índices sigan valiendo
 const placed=inserciones.map((ins,i)=>({ins,i,at:insertionIndex(out,ins)})).sort((a,b)=>b.at-a.at||b.i-a.i);
 for(const {ins,i,at} of placed)out.splice(at,0,...rekey(migrateBody(ins.md+'\n'),`${prefix}${i}_`));
 return out;
}

export function internalLinks(md:string):string[]{return [...md.matchAll(/\]\((\/blog\/[a-z0-9-]+\/)\)/g)].map(m=>m[1]!);}

if(import.meta.url===`file://${process.argv[1]}`){
 const environment=environmentFromArgs();
 const arg=(k:string)=>process.argv.find(x=>x.startsWith(`--${k}=`))?.split('=').slice(1).join('=');
 const slug=arg('slug');if(!slug)throw Error('Falta --slug');
 const publish=process.argv.includes('--publish');
 const dir='docs/editorial/2026-12-03/refuerzos';
 const cfg:Refuerzo=JSON.parse(await readFile(`${dir}/${slug}.json`,'utf8'));
 const md=await readFile(`${dir}/${slug}.md`,'utf8');
 const verif=await readFile(`docs/editorial/2026-12-03/verificacion/refuerzo-${slug}.md`,'utf8').catch(()=>'');
 if(publish&&!/^Dictamen: PUBLICAR/m.test(verif))throw Error(`${slug}: falta verificacion/refuerzo-${slug}.md con «Dictamen: PUBLICAR»`);
 const at=new Date(cfg.at);if(Number.isNaN(+at))throw Error('Fecha inválida');
 const {api,json}=await adminApi(environment);
 const rehacer=process.argv.includes('--rehacer');
 const cur=await api(`/_emdash/api/content/blog/${slug}?locale=es`);
 if(cur.item.status!=='published')throw Error(`${slug} no está publicado (${cur.item.status})`);
 // --rehacer: el refuerzo ya está programado y se vuelve a armar desde la versión publicada que se respaldó al cargarlo.
 const antes=rehacer?JSON.parse(await readFile(`.data/refuerzos/${environment}/${slug}-antes.json`,'utf8')):cur;
 if(rehacer&&!cur.item.draftRevisionId)throw Error(`${slug} no tiene un refuerzo pendiente que rehacer`);
 if(rehacer&&antes.item.liveRevisionId!==cur.item.liveRevisionId)throw Error(`${slug}: la versión publicada cambió desde la carga del refuerzo`);
 if(!rehacer&&cur.item.draftRevisionId)throw Error(`${slug} ya tiene un borrador pendiente: revísalo en el panel o usa --rehacer`);
 // enlaces internos: publicados o que salen antes de la fecha del refuerzo
 const list:any[]=[];let cursor:string|undefined;
 do{const r=await api(`/_emdash/api/content/blog?locale=es&limit=100${cursor?`&cursor=${encodeURIComponent(cursor)}`:''}`);list.push(...(r.items??r));cursor=r.nextCursor;}while(cursor);
 const when=new Map(list.map(i=>[`/blog/${i.slug}/`,i.status==='published'?0:Date.parse(i.scheduledAt??'')||Infinity]));
 const malos=internalLinks(md).filter(u=>!((when.get(u)??Infinity)<+at));
 if(malos.length)throw Error(`Enlaces que no existen o salen después del ${cfg.at}: ${malos.join(', ')}`);
 const inserciones=parseInserciones(md);
 const body=applyRefuerzo(antes.item.data.body,inserciones,cfg.reemplazos??[],`r${at.toISOString().slice(5,10).replace('-','')}_`);
 const kw=[...(antes.item.data.keywords??[])];for(const k of cfg.keywordsAdd??[])if(!kw.some((x:any)=>x.text===k))kw.push({text:k});
 const data={...antes.item.data,body,keywords:kw,editorial_updated_at:at.toISOString(),...(cfg.faqs?{faqs:cfg.faqs}:{}),...(cfg.description?{description:cfg.description}:{})};
 const palabras=(b:Block[])=>b.map(plain).join(' ').split(/\s+/).filter(Boolean).length;
 console.log(`${slug}${rehacer?' (rehecho)':''}: ${inserciones.length} secciones, ${cfg.reemplazos?.length??0} reemplazos, +${palabras(body)-palabras(antes.item.data.body)} palabras, ${kw.length-(antes.item.data.keywords?.length??0)} palabras clave nuevas, FAQ ${cfg.faqs?.length??'sin cambio'}, sale ${at.toISOString()}`);
 if(!publish)process.exit(0);
 await mkdir(`.data/refuerzos/${environment}`,{recursive:true});
 if(!rehacer)await writeFile(`.data/refuerzos/${environment}/${slug}-antes.json`,JSON.stringify(cur,null,1));
 await api(`/_emdash/api/content/blog/${cur.item.id}?locale=es`,json('PUT',{_rev:cur._rev,data}));
 const fresh=await api(`/_emdash/api/content/blog/${slug}?locale=es`);
 if(+at<=Date.now())await api(`/_emdash/api/content/blog/${cur.item.id}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
 else await api(`/_emdash/api/content/blog/${cur.item.id}/schedule?locale=es`,json('POST',{_rev:fresh._rev,scheduledAt:at.toISOString()}));
 const after=(await api(`/_emdash/api/content/blog/${slug}?locale=es`)).item;
 console.log(`  → ${after.status}, revisión programada ${after.scheduledAt??'(publicada ya)'}, borrador ${after.draftRevisionId?'sí':'no'}`);
}
