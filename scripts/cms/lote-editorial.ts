/** Funciones puras del lote editorial del 03-12-2026 (las usan el script de carga y las pruebas). */
export interface Imagen{id:string;aspect?:string;scene?:string;alt:string;caption?:string}
export interface Meta{slug:string;title:string;seoTitle:string;discoverTitle:string;description:string;primary:string;keywords:string[];
 pillar:string;course:string;related:string[];faqs:{q:string;a:string}[];publishAt:string;heroAlt:string;images:Imagen[]}

/** Reglas mínimas antes de tocar el CMS (las mismas que exige `globos-integrity` y el validador editorial). */
export function checkMeta(m:Meta,body:string):string[]{
 const errors:string[]=[];
 if(!/^[a-z0-9-]+$/.test(m.slug))errors.push('slug inválido');
 if(m.seoTitle.length>62)errors.push(`seoTitle ${m.seoTitle.length} car.`);
 if(m.description.length<120||m.description.length>165)errors.push(`description ${m.description.length} car.`);
 if(/^cursos?\b/i.test(m.primary))errors.push('la búsqueda principal no puede empezar por «curso»');
 if(!m.keywords?.length||m.keywords.length<3)errors.push('keywords: mínimo 3');
 if(!m.faqs?.length||m.faqs.some(f=>!f.q||!f.a))errors.push('faqs vacías o mal formadas');
 if(!m.heroAlt||m.heroAlt.length<20)errors.push('heroAlt corto');
 if(Number.isNaN(Date.parse(m.publishAt)))errors.push('publishAt inválido');
 if(/^# /m.test(body))errors.push('el cuerpo trae un H1');
 if((body.match(/^## /gm)??[]).length<4)errors.push('menos de 4 H2');
 for(const marker of body.matchAll(/<!--IMG:(\d+)-->/g))if(!m.images?.some(i=>i.id===marker[1]))errors.push(`marcador IMG:${marker[1]} sin imagen en meta`);
 if(/—/.test(body))errors.push('guion largo en el cuerpo');
 return errors;
}

/** Cuerpo publicable: sin la sección de preguntas frecuentes (van en `faqs`). */
export function publishableBody(md:string):string{return md.split(/\n## Preguntas frecuentes\b/)[0]!.trimEnd()+'\n';}

/** Sustituye `<!--IMG:n-->` por un bloque de imagen de EmDash (Portable Text) que la plantilla pinta responsivo. */
export function imageMarkers(md:string,blocks:Record<string,Record<string,unknown>>):string{
 return md.replace(/^<!--IMG:(\d+)-->$/gm,(_,id:string)=>{
  const block=blocks[id];if(!block)throw Error(`Falta la imagen ${id}`);
  return `<!--ec:block ${JSON.stringify(block)} -->`;
 });
}


/** Bloque de imagen de EmDash con la referencia al medio local; la plantilla genera el srcset. */
export function imageBlock(media:Record<string,any>,img:Imagen,key:string){
 return {_type:'image',_key:key,asset:{_type:'reference',_ref:media.id,url:`/_emdash/api/media/file/${media.storageKey}`},
  alt:img.alt,...(img.caption?{caption:img.caption}:{}),width:media.width,height:media.height,
  ...(media.blurhash?{blurhash:media.blurhash}:{}),...(media.dominantColor?{dominantColor:media.dominantColor}:{})};
}
