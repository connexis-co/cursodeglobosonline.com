/**
 * Fotos del 22-12-2026: principales y portadas que enseñaban mal la técnica, y seis fotos de
 * proceso donde el artículo solo la contaba con texto. Generadas con Nano Banana Pro y 2 (pedido
 * de JP) y aprobadas por un juez aparte; encargo, modelo y alt en docs/editorial/2026-12-22/fotos.json.
 *
 *   --paso=subir    Sube los archivos y escribe sus claves en .data/release-2026-12-22/<entorno>/fotos.json.
 *                   Con esas claves se dan de alta los nombres públicos en src/lib/seo-images.ts.
 *   --paso=colocar  Pone cada foto en su entrada y publica. Requiere el código ya desplegado.
 *
 * Uso: node --import tsx scripts/cms/release-2026-12-22-fotos.ts --environment=… --paso=subir|colocar [--publish]
 */
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {mediaItemToValue} from 'emdash/media';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

const environment=environmentFromArgs(),publish=process.argv.includes('--publish');
const step=process.argv.find(a=>a.startsWith('--paso='))?.split('=')[1];
if(!['subir','colocar'].includes(step??''))throw Error('Indica --paso=subir o --paso=colocar');
const {origin,api,json}=await adminApi(environment);
const dir=`.data/release-2026-12-22/${environment}`;await mkdir(dir,{recursive:true});
interface Photo{id:string;archivo:string;url:string;tipo:string;ancho:number;alto:number;alt:string}
const photos=(JSON.parse(await readFile('docs/editorial/2026-12-22/fotos.json','utf8')) as Photo[]).filter(p=>p.id!=='og-general');
/** `globoflexia` tiene un refuerzo programado para el 28-12: su foto se coloca después. */
const WAIT=new Set(['torsiones-paso']);

if(step==='subir'){
 const keys:Record<string,unknown>={};
 for(const p of photos){
  if(!publish){console.log('+',p.archivo);continue;}
  const form=new FormData();form.set('file',new Blob([await readFile(`docs/editorial/2026-12-22/fotos/${p.archivo}`)],{type:'image/jpeg'}),p.archivo);form.set('deduplicate','true');
  const media=(await api('/_emdash/api/media',{method:'POST',body:form})).item;
  await api('/_emdash/api/media/'+media.id,json('PUT',{alt:p.alt}));
  keys[p.id]={...mediaItemToValue('local',{...media,meta:{storageKey:media.storageKey}}),alt:p.alt,width:p.ancho,height:p.alto};
  console.log('↑',p.archivo,media.storageKey);
 }
 if(publish)await writeFile(`${dir}/fotos.json`,JSON.stringify(keys,null,1));
}else{
 const media=JSON.parse(await readFile(`${dir}/fotos.json`,'utf8')) as Record<string,any>;
 /** Dónde va cada foto de proceso: tras el bloque que contiene ese texto. */
 const AFTER:Record<string,[string,string]>={
  'calibrar-paso':['Para leerlo, pasa el globo inflado','El globo debe rozar el borde del agujero sin que tengas que empujarlo.'],
  'racimo-paso':['Así se arma un arco de globos con el método de pares','Paso 5: dos pares cruzados, listos para girarlos por el centro.'],
  'arco-encaje':['Revisa cada metro desde lejos.','Paso 7: el racimo baja por el tubo hasta quedar en los huecos del anterior.'],
  'nudo-paso':['Saca los dedos y aprieta','El cuello rodea dos dedos y la punta pasa por el aro.'],
  'burbuja-nudo':['Voltea la burbuja, tira de las puntas','La cinta se ciñe sobre el cuello fruncido, lo más cerca posible de la esfera.'],
  'largos-cola':['La cola es el tramo de la punta','Cola corta, media y larga: cuantas más torsiones lleve la figura, más cola.'],
 };
 const text=(b:any)=>(b.children??[]).map((c:any)=>c.text??'').join('');
 const byEntry=new Map<string,Photo[]>();
 for(const p of photos){if(WAIT.has(p.id)){console.log(`! ${p.id}: espera al refuerzo programado`);continue;}const k=(p.url.includes('/blog/')?'blog/':'courses/')+p.url.split('/').filter(Boolean).at(-1);byEntry.set(k,[...(byEntry.get(k)??[]),p]);}
 for(const [key,list] of byEntry){
  const [collection,slug]=key.split('/') as [string,string];
  const current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`).catch(()=>null);
  if(!current){console.log(`! ${key}: no existe en ${environment}`);continue;}
  if(current.item.draftRevisionId&&current.item.draftRevisionId!==current.item.liveRevisionId){console.log(`! ${key}: revisión pendiente; no se toca`);continue;}
  const data={...current.item.data},done:string[]=[];
  for(const p of list){
   const m=media[p.id];if(!m){console.log(`! ${p.id}: falta subirla`);continue;}
   if(p.tipo==='reemplazar'){
    const field=collection==='courses'?'cover':'hero';if(data[field]?.meta?.storageKey===m.meta.storageKey)continue;
    data[field]=m;if(field==='hero')data.hero_alt=p.alt;done.push(field);
   }else{
    const body=[...data.body];if(body.some((b:any)=>b._type==='image'&&b.asset?._ref===m.id))continue;
    const at=body.findIndex((b:any)=>text(b).startsWith(AFTER[p.id]![0]));
    if(at<0){console.log(`! ${key}: no encuentro «${AFTER[p.id]![0]}»`);continue;}
    body.splice(at+1,0,{_type:'image',_key:`f1222${p.id.replace(/\W/g,'')}`,asset:{_type:'reference',_ref:m.id,url:`/_emdash/api/media/file/${m.meta.storageKey}`},alt:p.alt,caption:AFTER[p.id]![1],width:p.ancho,height:p.alto});
    data.body=body;done.push(`${p.id} tras el bloque ${at}`);
   }
  }
  if(!done.length){console.log('=',key);continue;}
  console.log('~',key,done.join(', '));if(!publish)continue;
  await writeFile(`${dir}/${collection}-${slug}-antes-fotos.json`,JSON.stringify(current,null,2),{mode:0o600,flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});
  await api(`/_emdash/api/content/${collection}/${current.item.id}?locale=es`,json('PUT',{_rev:current._rev,data}));
  const fresh=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
  await api(`/_emdash/api/content/${collection}/${fresh.item.id}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
 }
}
console.log(publish?`Hecho en ${environment} (${origin}).`:`Simulación en ${environment}.`);
