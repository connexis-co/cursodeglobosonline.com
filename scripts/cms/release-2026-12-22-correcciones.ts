/**
 * Correcciones editoriales (22-12-2026).
 *
 * Sale de la lectura de los artículos del blog: tiempos de helio según el tanque, avisos de asfixia y de
 * inhalación, cifras mal citadas, recorrido del arco de mesa, asteriscos visibles, el curso que recomienda
 * «cuánto cobrar», el titular de la portada y el párrafo de anuncios de la política de privacidad.
 *
 * Fuentes comprobadas el 22-12-2026:
 *  - Balloon Time (ficha en Target): 5 a 7 horas en látex estándar; inflar una o dos horas antes.
 *  - Qualatex, tabla de helio: 11" 18-24 h y 10 g; 18" 51 g; 3 pies 0,226 m³ a 76 cm y 0,425 m³ a 91 cm.
 *  - CPSC 5087 (asfixia) y Compressed Gas Association (inhalar helio).
 *  - Balloon HQ, exteriores: el límite de 15 millas por hora es «he oído que», de un solo comentario.
 *  - AdSense: ayuda 1348695 (contenido obligatorio) y 10502938 (políticas del programa, privacidad).
 *
 * Uso: node --import tsx scripts/cms/release-2026-12-22-correcciones.ts --environment=local|development|production
 *      [--publish] [--solo=slug,slug] [--informe=/ruta/antes-despues.md]
 * Sin --publish solo muestra el antes y el después. Idempotente: lo ya corregido se salta. Cada sustitución espera
 * un texto exacto; si no lo encuentra, esa entrada no se toca, se avisa y el proceso termina con código 1.
 * Una entrada con fecha programada (nueva o refuerzo) se corrige en su borrador: no se publica ni cambia de fecha.
 * No toca `source_body` (copia auditable del origen).
 */
import {createHash} from 'node:crypto';
import {writeFile,mkdir} from 'node:fs/promises';
import {isDeepStrictEqual} from 'node:util';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

type Nodo=Record<string,any>;
type Datos=Record<string,any>;
interface Segmento{text:string;marks:string[];href?:string}
/** Aplica un cambio sobre `datos`. Devuelve false si ya estaba hecho; lanza un error si falta el texto esperado. */
type Cambio=(datos:Datos)=>boolean;
export interface Entrada{collection:'blog'|'pages';slug:string;cambios:Cambio[];
 /** Corrección de fondo: actualiza la fecha «Actualizado». */
 fondo?:boolean;
 curso?:{de:string;a:string}}

// ── Markdown mínimo: **negrita**, *cursiva* y [enlace](url) ────────────────────────────────────────────────
export function segmentos(md:string):Segmento[]{
 const out:Segmento[]=[];let i=0;
 for(const m of md.matchAll(/\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g)){
  if(m.index>i)out.push({text:md.slice(i,m.index),marks:[]});
  if(m[1]!==undefined)out.push({text:m[1],marks:['strong']});
  else if(m[2]!==undefined)out.push({text:m[2],marks:['em']});
  else out.push({text:m[3]!,marks:[],href:m[4]!});
  i=m.index+m[0].length;
 }
 if(i<md.length)out.push({text:md.slice(i),marks:[]});
 return out;
}
const plano=(md:string)=>segmentos(md).map(s=>s.text).join('');
const clave=(semilla:string,n:number)=>`c1222${createHash('sha256').update(semilla).digest('hex').slice(0,8)}_${n}`;
const textoDe=(hijos:Nodo[]|undefined)=>(hijos??[]).map(c=>String(c.text??'')).join('');

function construir(md:string,base:string[]=[],semilla=md){
 const markDefs:Nodo[]=[];
 const children=segmentos(md).map((s,n)=>{
  const marks=[...base,...s.marks];
  if(s.href){const _key=clave(semilla+'#enlace',n);markDefs.push({_key,_type:'link',href:s.href});marks.push(_key);}
  return {_type:'span',_key:clave(semilla,n),text:s.text,marks};
 });
 return {children,markDefs};
}

/** Listas de tramos del cuerpo: los `children` de cada bloque y el `content` de cada celda. */
interface Zona{dueno:Nodo;campo:'children'|'content'}
function listas(cuerpo:Nodo[]):Zona[]{
 return cuerpo.flatMap((b):Zona[]=>b._type==='table'
  ?(b.rows as Nodo[]).flatMap(r=>(r.cells as Nodo[]).map(dueno=>({dueno,campo:'content' as const})))
  :Array.isArray(b.children)?[{dueno:b,campo:'children' as const}]:[]);
}
const corto=(s:string)=>s.length>90?`${s.slice(0,90)}…`:s;
const veces=(s:string,x:string)=>s.split(x).length-1;

// ── Cambios ────────────────────────────────────────────────────────────────────────────────────────────────
/** Sustituye un texto que está entero dentro de un solo tramo. Conserva las marcas del tramo. */
export const tramo=(viejo:string,md:string):Cambio=>datos=>{
 const zonas=listas(datos.body),nuevo=plano(md);
 if(zonas.some(z=>textoDe(z.dueno[z.campo]).includes(nuevo)))return false;
 const hits=zonas.flatMap(z=>(z.dueno[z.campo] as Nodo[]).map((c,i)=>({z,c,i,n:veces(String(c.text??''),viejo)})).filter(h=>h.n));
 const total=hits.reduce((n,h)=>n+h.n,0);
 if(total!==1)throw Error(`«${corto(viejo)}»: ${total} coincidencias (se esperaba 1)`);
 const {z,c,i}=hits[0]!;const partes=segmentos(md);
 if(partes.every(p=>!p.marks.length&&!p.href)){c.text=c.text.replace(viejo,()=>nuevo);return true;}
 if(z.campo!=='children')throw Error(`«${corto(viejo)}»: no se ponen enlaces ni marcas dentro de una tabla`);
 const [antes,despues]=c.text.split(viejo) as [string,string];
 const {children,markDefs}=construir(md,c.marks??[]);
 z.dueno.markDefs=[...(z.dueno.markDefs??[]),...markDefs];
 z.dueno.children.splice(i,1,...(antes?[{...c,text:antes}]:[]),...children,...(despues?[{...c,_key:clave(md,99),text:despues}]:[]));
 return true;
};
/** Reescribe un bloque completo (párrafo, viñeta o cita) a partir de su texto exacto. */
export const bloque=(viejo:string,md:string):Cambio=>datos=>{
 const bloques=(datos.body as Nodo[]).filter(b=>b._type==='block');
 if(bloques.some(b=>textoDe(b.children)===plano(md)))return false;
 const hits=bloques.filter(b=>textoDe(b.children)===viejo);
 if(hits.length!==1)throw Error(`bloque «${corto(viejo)}»: ${hits.length} coincidencias (se esperaba 1)`);
 Object.assign(hits[0]!,construir(md));return true;
};
/** Cambia una fila de tabla a partir de sus textos exactos. Si `nuevas` trae más celdas, las agrega al final. */
export const fila=(viejas:string[],nuevas:string[]):Cambio=>datos=>{
 const filas=(datos.body as Nodo[]).filter(b=>b._type==='table').flatMap(t=>t.rows as Nodo[]);
 const textos=(r:Nodo)=>(r.cells as Nodo[]).map(c=>textoDe(c.content).trim());
 if(filas.some(r=>isDeepStrictEqual(textos(r),nuevas)))return false;
 const hits=filas.filter(r=>isDeepStrictEqual(textos(r),viejas));
 if(hits.length!==1)throw Error(`fila «${corto(viejas.join(' | '))}»: ${hits.length} coincidencias (se esperaba 1)`);
 const cells=hits[0]!.cells as Nodo[];
 nuevas.forEach((text,n)=>{
  const celda=cells[n];
  if(!celda){const s=nuevas.join('|');cells.push({_key:clave(s+'#celda',n),_type:'tableCell',isHeader:cells[0]!.isHeader??false,content:[{_key:clave(s,n),_type:'span',text}]});return;}
  if(textoDe(celda.content).trim()===text)return;
  if(celda.content.length!==1)throw Error(`celda «${corto(textoDe(celda.content))}»: tiene varios tramos`);
  celda.content[0].text=text;
 });
 return true;
};
/** Inserta un recuadro (citas seguidas: título, línea vacía y texto) antes de un H2, o al final si `h2` es null. */
export const recuadro=(h2:string|null,titulo:string,md:string):Cambio=>datos=>{
 const cuerpo=datos.body as Nodo[];
 if(cuerpo.some(b=>b._type==='block'&&textoDe(b.children)===plano(md)))return false;
 const hits=cuerpo.map((b,i)=>b.style==='h2'&&textoDe(b.children).trim()===h2?i:-1).filter(i=>i>=0);
 if(h2!==null&&hits.length!==1)throw Error(`título «${h2}»: ${hits.length} coincidencias (se esperaba 1)`);
 const cita=(texto:string,n:number)=>({_type:'block',_key:clave(`${titulo}${md}#cita`,n),style:'blockquote',...construir(texto,[],`${md}#${n}`)});
 cuerpo.splice(h2===null?cuerpo.length:hits[0]!,0,cita(`**${titulo}**`,0),
  {...cita('',1),children:[{_type:'span',_key:clave(`${md}#vacia`,0),text:'',marks:[]}]},cita(md,2));
 return true;
};
/** Agrega párrafos normales justo después del bloque que tiene ese texto exacto. */
export const parrafosTras=(previo:string,mds:string[]):Cambio=>datos=>{
 const cuerpo=datos.body as Nodo[],textos=cuerpo.map(b=>textoDe(b.children));
 if(mds.every(md=>textos.includes(plano(md))))return false;
 if(mds.some(md=>textos.includes(plano(md))))throw Error('los párrafos nuevos están a medias: revísalo a mano');
 const hits=textos.flatMap((t,i)=>t===previo?[i]:[]);
 if(hits.length!==1)throw Error(`párrafo «${corto(previo)}»: ${hits.length} coincidencias (se esperaba 1)`);
 cuerpo.splice(hits[0]!+1,0,...mds.map(md=>({_type:'block',_key:clave(`${md}#p`,0),style:'normal',...construir(md)})));
 return true;
};
/** Convierte en cursiva de verdad los *términos* que se ven con asteriscos. */
export const cursivas:Cambio=datos=>{
 let cambios=0;
 for(const {dueno,campo} of listas(datos.body)){
  if(!(dueno[campo] as Nodo[]).some(c=>/\*[^*\s][^*]*\*/.test(String(c.text??''))))continue;
  if(campo!=='children')throw Error('hay asteriscos dentro de una tabla: revísalo a mano');
  dueno.children=(dueno.children as Nodo[]).flatMap((c,i)=>{
   const partes=String(c.text??'').split(/\*([^*\s][^*]*)\*/);
   if(partes.length===1)return [c];
   cambios++;
   return partes.map((text,n)=>({...c,_key:n?clave(`${dueno._key}#${i}`,n):c._key,text,marks:n%2?[...(c.marks??[]),'em']:c.marks??[]})).filter(p=>p.text);
  });
 }
 return cambios>0;
};
/** Sustitución exacta dentro de la respuesta de una pregunta frecuente. */
export const faq=(pregunta:string,viejo:string,nuevo:string):Cambio=>datos=>{
 const item=(datos.faqs as {q:string;a:string}[]).find(f=>f.q===pregunta);
 if(!item)throw Error(`pregunta «${pregunta}»: no existe`);
 if(item.a.includes(nuevo))return false;
 if(veces(item.a,viejo)!==1)throw Error(`respuesta de «${pregunta}»: ${veces(item.a,viejo)} coincidencias de «${corto(viejo)}»`);
 item.a=item.a.replace(viejo,()=>nuevo);return true;
};
export const campo=(nombre:string,viejo:string,nuevo:string):Cambio=>datos=>{
 if(datos[nombre]===nuevo)return false;
 if(datos[nombre]!==viejo)throw Error(`campo ${nombre}: se esperaba «${corto(viejo)}» y tiene «${corto(String(datos[nombre]))}»`);
 datos[nombre]=nuevo;return true;
};

// ── Textos y enlaces que se repiten ────────────────────────────────────────────────────────────────────────
const BALLOON_TIME='[Balloon Time](https://www.target.com/p/12-34-jumbo-helium-balloon-tank-kit/-/A-18808942)';
const CGA='[Compressed Gas Association](https://www.cganet.com/inhaling-helium-party-fun-or-deadly-menace/)';
const CPSC='[CPSC de Estados Unidos](https://www.cpsc.gov/s3fs-public/5087.pdf)';
const HICO='[HICO](https://hicomemphis.com/academy/balloon-garland-balloons-per-foot/)';
const QUALATEX='[tabla de helio de Qualatex](https://www.balloons.com/docs/Qualatex-Helium-Chart.pdf)';
const CURSO='/co/curso-de-decoracion-con-globos/';

const RIESGO=`puede dejarte inconsciente sin aviso y, directo del tanque, la presión puede romper los pulmones y matar, según la ${CGA}`;
const HELIO=`El helio no se inhala, ni del globo ni del tanque: ${RIESGO}.`;
const ASFIXIA=`Un niño puede asfixiarse con un globo sin inflar o con un pedazo de globo roto. La ${CPSC} pide que los menores de 8 años no jueguen con globos sin inflar sin un adulto al lado y que los pedazos se recojan apenas reviente uno.`;
const LATEX='Pregunta también si alguien es alérgico al látex.';
const TITULO='Seguridad con niños y globos';
/** La frase que rebajaba el riesgo, repetida tal cual en varios artículos. */
const inhalar=tramo('El helio no se inhala: desplaza el oxígeno y puede causar mareo o desmayo.',HELIO);

// ── Correcciones por entrada ───────────────────────────────────────────────────────────────────────────────
export const ENTRADAS:Entrada[]=[
 {collection:'blog',slug:'decoracion-para-ano-nuevo-con-globos',fondo:true,cambios:[
  tramo(' lo que va con aire, la víspera y bajo techo; el látex con helio, la tarde del 31; lo de afuera, al anochecer.',
   ' lo que va con aire, la víspera y bajo techo; el látex con helio de cilindro, la tarde del 31, y con tanque desechable, desde las 8 de la noche; lo de afuera, al anochecer.'),
  tramo('La versión para todos son los ','Otra versión, solo entre adultos, son los '),
  tramo('Se revienta uno por campanada, mientras se comen las uvas.',
   'Un adulto revienta uno por campanada, lejos de la mesa: el látex roto y el confeti no deben caer cerca de la comida ni de las copas. Si en tu casa se comen las doce uvas, termina primero con ellas y revienta los globos después.'),
  tramo('Son tiempos de globos Qualatex; con otras marcas, deja más margen.',
   `Son tiempos de globos Qualatex con helio de cilindro; con otras marcas, deja más margen. Los tanques desechables traen una mezcla de helio y aire, y ${BALLOON_TIME} calcula para ellos de 5 a 7 horas en látex estándar. Con uno de esos, infla el látex desde las 8 de la noche para que siga arriba a la 1:00.`),
  fila(['Globo con helio','Flota, según Qualatex','Ínflalo desde'],['Globo con helio','Flota con helio de cilindro, según Qualatex','Con cilindro, ínflalo desde','Con tanque desechable, ínflalo desde']),
  fila(['Látex de 9 pulgadas (el «número 9» en México)','12 a 16 horas','la 1 de la tarde del 31'],['Látex de 9 pulgadas (el «número 9» en México)','12 a 16 horas','la 1 de la tarde del 31','las 8 de la noche del 31']),
  fila(['Látex de 11 pulgadas, color estándar','18 a 24 horas','las 7 de la mañana del 31'],['Látex de 11 pulgadas, color estándar','18 a 24 horas','las 7 de la mañana del 31','las 8 de la noche del 31']),
  fila(['Látex de 11 pulgadas, metalizado o perlado','16 a 18 horas','las 9 de la mañana del 31'],['Látex de 11 pulgadas, metalizado o perlado','16 a 18 horas','las 9 de la mañana del 31','después de las 8 de la noche del 31, lo más tarde que puedas: flota menos que el estándar']),
  fila(['Látex de 16 pulgadas','más de 30 horas','las 7 de la noche del 30'],['Látex de 16 pulgadas','más de 30 horas','las 7 de la noche del 30','las 8 de la noche del 31: el fabricante no da un tiempo para este tamaño']),
  fila(['Metalizado (números, estrellas, redondos)','al menos 3 a 5 días','el 29'],['Metalizado (números, estrellas, redondos)','al menos 3 a 5 días','el 29','el 30, y revísalo la tarde del 31']),
  tramo('La cuenta usa el tiempo más corto de cada rango y es para globos sin tratar.','La cuenta usa el tiempo más corto de cada rango (18 horas con cilindro, 5 con tanque desechable) y es para globos sin tratar.'),
  fila(['31, en la tarde','Látex con helio y globo gigante de confeti'],['31, en la tarde','Látex con helio de cilindro y globo gigante de confeti']),
  fila(['31, al anochecer','Lo de la terraza o el patio'],['31, al anochecer','Lo de la terraza o el patio; desde las 8 de la noche, el látex con helio de tanque desechable']),
  bloque('Afuera, solo esa noche. Según Balloon HQ, sitio de consulta para decoradores, los globos no aguantan una noche entera a la intemperie: el frío los encoge, el rocío los pega entre sí y al calentarse revientan. Monta la terraza al anochecer y entra los globos al terminar. En Bogotá o Ciudad de México, los de helio bajan con el frío de la madrugada y se recuperan en un lugar templado.',
   '**Afuera, solo esa noche.** Un decorador que escribe en [Balloon HQ](https://balloonhq.com/faq/deco_outdoors/) asegura que los globos nunca aguantan la noche entera a la intemperie: el frío los encoge, el rocío los pega entre sí y al calentarse revientan. En la misma página, otros cuentan que les han durado días. Como depende del clima, monta la terraza al anochecer y entra los globos al terminar. En Bogotá o Ciudad de México, los de helio bajan con el frío de la madrugada y se recuperan en un lugar templado.'),
  inhalar,
  faq('¿A qué hora inflo los globos con helio para que duren hasta la medianoche?',
   'Los de látex de 11 pulgadas, desde la mañana del 31: según Qualatex, sin tratamiento flotan de 18 a 24 horas. Los de 9 pulgadas, después de la 1 de la tarde. Los metalizados',
   'Depende del tanque. Con helio de cilindro, los de látex de 11 pulgadas se inflan desde la mañana del 31: según Qualatex, sin tratamiento flotan de 18 a 24 horas. Los de 9 pulgadas, después de la 1 de la tarde. Con un tanque desechable, que trae helio mezclado con aire, Balloon Time calcula de 5 a 7 horas: infla el látex desde las 8 de la noche para que llegue a la 1:00. Los metalizados'),
 ]},
 {collection:'blog',slug:'decoracion-con-globos-para-baby-shower',fondo:true,cambios:[
  recuadro('Qué separa una decoración casera de una que se cobra',TITULO,`${ASFIXIA} ${LATEX} ${HELIO}`),
  faq('¿Qué juegos con globos se pueden hacer sin dañar la decoración?',
   'Dos que funcionan: reventar globos que traen dentro un papel con un consejo para la mamá, y la carrera de inflar un globo y amarrarlo con una sola mano. Recoge los pedazos de látex al terminar cada juego.',
   'Dos que funcionan entre adultos: reventar globos que traen dentro un papel con un consejo para la mamá, y la carrera de inflar un globo y amarrarlo con una sola mano. Si hay niños, que un adulto infle y reviente: los menores de 8 años pueden asfixiarse con globos sin inflar o con los pedazos. Recoge el látex roto apenas reviente cada globo.'),
 ]},
 {collection:'blog',slug:'estructura-para-arco-de-globos',fondo:true,cambios:[
  tramo('; la guirnalda orgánica, de ','; la guirnalda orgánica de globos de 11 pulgadas, de '),
  tramo('Para la guirnalda orgánica, el distribuidor ','Para una guirnalda orgánica de globos de 11 pulgadas, el distribuidor '),
  tramo(' da de 6 a 10 globos por pie (de 20 a 33 por metro).',
   ' da de 6 a 10 globos por pie (de 20 a 33 por metro); si mezclas tamaños y rellenas con globos de 5, de 8 a 14 por pie (de 26 a 46 por metro). Las fórmulas del largo son aproximadas: antes de comprar, mide la curva con una cuerda.'),
  fila(['Estructura (alto × ancho)','Fórmula','Largo del arco','Arco clásico','Guirnalda orgánica'],['Estructura (alto × ancho)','Fórmula','Largo del arco','Arco clásico','Guirnalda de globos de 11 pulgadas']),
  recuadro('Qué separa un arco casero de uno que se cobra',TITULO,`${ASFIXIA} ${LATEX}`),
 ]},
 {collection:'blog',slug:'tipos-y-tamanos-de-globos',fondo:true,cambios:[
  tramo('Ten en cuenta el gas: según Sempertex, un R-36 lleva 0,226 m³ de helio frente a 0,015 m³ de un R-12, unas quince veces más.',
   `Ten en cuenta el gas: en la ${QUALATEX}, un globo de 3 pies (36 pulgadas) lleva 0,226 m³ de helio inflado a 76 cm y 0,425 m³ inflado a 91 cm. Uno de 11 pulgadas lleva 0,015 m³, así que el gigante gasta entre 15 y 28 veces más.`),
  tramo('El helio no se inhala, y ningún globo se suelta al aire: termina como basura. Y no sueltes los globos al aire cuando termine la fiesta: los restos caen al campo y al mar y matan fauna.',
   'El helio no se inhala, y ningún globo se suelta al aire al terminar la fiesta: los restos caen al campo y al mar y matan fauna.'),
 ]},
 {collection:'blog',slug:'decoracion-con-globos-halloween',fondo:true,cambios:[
  tramo('Faltan pocas semanas para el 31 de octubre y quieres que la sala, la puerta o la mesa de dulces se vean de Halloween sin comprar el mismo kit de todo el vecindario.',
   'Quieres que el 31 de octubre la sala, la puerta o la mesa de dulces se vean de Halloween sin comprar el mismo kit de todo el vecindario.'),
  tramo(': con helio, un látex de 11 pulgadas flota entre 18 y 24 horas.',': un látex de 11 pulgadas flota entre 18 y 24 horas con helio de cilindro y de 5 a 7 con un tanque desechable.'),
  tramo('Además pesa, así que un ojo con helio no sube bien; déjalo en la pared o en el piso.',
   'Con helio, el ojo de 18 pulgadas sube: según la tabla de Qualatex, ese globo levanta unos 51 gramos. El de 11 levanta unos 10, así que pesa antes el vinilo recortado en una báscula de cocina o deja ese ojo en la pared.'),
  tramo('Con helio, no le agregues nada más: según la tabla de Qualatex, un globo de 11 pulgadas levanta apenas unos 10 gramos.',
   'Con helio, pesa antes la gasa y el hilo en una báscula de cocina: según la tabla de Qualatex, un globo de 11 pulgadas levanta apenas unos 10 gramos, y la falda puede pesar casi eso. Si se pasa, recórtala o usa el globo de 18, que levanta unos 51.'),
  inhalar,
  faq('¿Con cuánta anticipación puedo inflar los globos de Halloween?',
   'según la tabla de Qualatex, un látex de 11 pulgadas flota entre 18 y 24 horas, así que ínflalos el mismo día.',
   'según la tabla de Qualatex, un látex de 11 pulgadas flota entre 18 y 24 horas con helio de cilindro, así que ínflalos el mismo día. Con un tanque desechable, Balloon Time calcula de 5 a 7 horas: ínflalos una o dos horas antes de la fiesta.'),
 ]},
 {collection:'blog',slug:'arco-de-globos',fondo:true,cambios:[
  bloque('- El largo se calcula así: alto + ancho si el arco es más ancho que alto, y 2 × alto + ancho si es más alto que ancho. Compra un 15 % de globos extra.',
   '- El largo es el recorrido de la curva, medido con una cuerda: un arco de 2,5 m de ancho por 2 m de alto mide **5,17 m** y pide unos **120 globos**, con un 15 % de repuesto incluido.'),
  cursivas,
  tramo('de 2,5 m de ancho por 2 m de alto (unos 4,5 m de arco):','de 2,5 m de ancho por 2 m de alto (5,17 m de recorrido siguiendo la curva):'),
  tramo('Globos de látex de 11 o 12 pulgadas: de 100 a 130.','Globos de látex de 11 o 12 pulgadas: unos 120.'),
  tramo(' Son los 86 a 113 que pide el cálculo más un 15 % de repuesto por los que revientan.',' Son 26 racimos de cuatro (104 globos) más un 15 % de repuesto por los que revientan.'),
  tramo('un rollo de cinta para arco de 5 m o sedal','dos rollos de cinta para arco de 5 m, porque uno se queda corto, o sedal'),
  tramo('Tubo flexible casero de ½ pulgada (manguera de PVC o poliducto)','Tubo flexible casero de ¾ de pulgada (PVC o poliducto); el de ½ alcanza para un arco pequeño'),
  bloque('Paso 1: mide el largo del arco. La guía de cálculo de arcos de Mayflower Distributing, un distribuidor de globos de Estados Unidos, usa tres fórmulas según la forma:',
   '**Paso 1: mide el recorrido.** Tiende una cuerda por donde irán los globos, de una base a la otra siguiendo la curva, y mídela. En un arco de media elipse de 2,5 m de ancho por 2 m de alto da 5,17 m. Si todavía no tienes dónde medir, la guía de cálculo de arcos de [Mayflower Distributing](https://www.mayflowerdistributing.com/education-training/mayflower-blog-how-to-enjoy-the-party/balloon-arch-guide), un distribuidor de globos de Estados Unidos, da tres fórmulas rápidas según la forma:'),
  bloque('Si el arco va a seguir una forma rara, tiende una cuerda por donde irán los globos y mídela. Es más exacto que cualquier fórmula.',
   'Usa la fórmula solo para una primera idea. En el arco de 2,5 × 2 m da 4,5 m, 67 cm menos que la curva, y te faltarían globos. Para comprar, vale la medida de la cuerda.'),
  fila(['4,5 m','Arco de mesa de postres de 2,5 × 2 m','86 a 113 (22 a 28 racimos)','99 a 130'],['5,17 m','Arco de mesa de postres de 2,5 × 2 m','98 a 129 (25 a 32 racimos)','113 a 149']),
  fila(['6 m','Arco de entrada de 2,2 m de alto × 1,5 m de ancho','114 a 150 (29 a 38 racimos)','131 a 173'],['6 m','Arco con un kit de 3 m de ancho × 2,2 m de alto','114 a 150 (29 a 38 racimos)','131 a 173']),
  bloque('Un dato que se busca mucho: con 100 globos alcanzas unos 4 a 5 metros de arco clásico, justo lo que pide un arco de mesa de postres.',
   'Un dato que se busca mucho: **con 100 globos comprados alcanzas de 3,4 a 4,5 metros de arco clásico**, porque unos 15 quedan de repuesto. Para el arco de mesa de postres de 2,5 × 2 m, con cinco racimos por metro, compra 120.'),
  tramo(' (unos 5,5 m de arco) y ',' (unos 5,3 m de curva) y '),
  tramo(' (unos 5,2 m). Para una puerta',' (unos 5,9 m). Para una puerta'),
  tramo('(unos 4,5 m de arco): de 99 a 130 globos de 11 o 12 pulgadas, es decir, tres bolsas de 50,','(5,17 m de recorrido): unos 120 globos de 11 o 12 pulgadas, es decir, tres bolsas de 50,'),
  fila(['Material','Para el arco de 4,5 m','Colombia (Falabella, Olímpica, Carulla)','Chile (Falabella)','Perú (Falabella)'],['Material','Para el arco de 5,17 m','Colombia (Falabella, Olímpica, Carulla)','Chile (Falabella)','Perú (Falabella)']),
  fila(['Cinta para arco','1 rollo de 5 m','sin dato','CLP 3.990 a 5.490 (3 publicaciones, 2 vendedores)','sin dato'],['Cinta para arco','2 rollos de 5 m','sin dato','CLP 3.990 a 5.490 el rollo (3 publicaciones, 2 vendedores)','sin dato']),
  tramo('Así queda la cuenta del arco de 4,5 m solo en globos','Así queda la cuenta del arco de 5,17 m solo en globos'),
  tramo('Con 25 a 50 globos por metro, un kit de 100 globos da para 2 a 4 m según lo tupido.',`Con 26 a 46 globos por metro, el rango de ${HICO} para tamaños mezclados, un kit de 100 globos da para unos 2 a 4 m según lo tupido.`),
  fila(['Collar de perlas con helio','Unas horas antes','Un látex de 11" de color estándar flota de 18 a 24 h según Qualatex'],['Collar de perlas con helio','Unas horas antes','Un látex de 11" de color estándar flota de 18 a 24 h con helio de cilindro, según Qualatex; con tanque desechable, de 5 a 7 h, según Balloon Time']),
  tramo(' resume lo esencial: bajo sol fuerte el látex dura un día, los colores oscuros absorben calor y revientan antes, y con viento de más de unos 24 km/h (15 mph) no conviene montar.',
   ' reúne comentarios de decoradores: bajo sol fuerte el látex dura un día, y los colores oscuros absorben calor y revientan antes. Sobre el viento, uno dice que ha oído que no se deben usar globos con más de 15 millas por hora (unos 24 km/h). Es una referencia de oídas, no una norma medida.'),
  tramo('bótalos a la basura en lugar de soltarlos. Y no sueltes los globos al aire cuando termine la fiesta: los restos caen','bótalos a la basura en lugar de soltarlos: los restos caen'),
  tramo('empieza por el espacio: aplica la fórmula del largo, compra los globos','empieza por el espacio: mide la curva con una cuerda, compra los globos'),
  faq('¿Cuánto cuesta hacer un arco de globos?','Un arco de mesa de postres de unos 4,5 m lleva','Un arco de mesa de postres de 2,5 × 2 m (5,17 m de recorrido) lleva'),
  faq('¿Para cuántos metros alcanza un kit de arco de globos?','que lleva de 25 a 50 globos por metro: un kit con 100 globos da para 2 a 4 m.','que lleva de 26 a 46 globos por metro: un kit con 100 globos da para unos 2 a 4 m.'),
  faq('¿Cuánto dura un arco de globos?','Con helio, un látex de 11 pulgadas de color estándar flota de 18 a 24 horas, así que','Con helio de cilindro, un látex de 11 pulgadas de color estándar flota de 18 a 24 horas, y con un tanque desechable, de 5 a 7, así que'),
 ]},
 {collection:'blog',slug:'columnas-de-globos',fondo:true,cambios:[
  tramo('recoge lo que repiten los decoradores: no montar con viento de más de 15 millas por hora (unos 24 km/h), preferir colores claros, inflar','reúne comentarios de decoradores: preferir colores claros, inflar'),
  tramo('vender las columnas de exterior «para un solo día».','vender las columnas de exterior «para un solo día». Uno de ellos dice que ha oído que no se deben usar globos con viento de más de 15 millas por hora (unos 24 km/h). Es una referencia de oídas, no una norma medida.'),
  faq('¿Se puede hacer una columna de globos con helio?','levanta unos 10 gramos y flota de 18 a 24 horas; una columna','levanta unos 10 gramos y flota de 18 a 24 horas con helio de cilindro; con un tanque desechable, Balloon Time calcula de 5 a 7. Una columna'),
 ]},
 {collection:'blog',slug:'calibrador-de-globos',fondo:true,cambios:[
  tramo('Si una columna se inclina o un lado de la guirnalda queda más grueso, prueba a medir cuatro globos antes de cambiar el diseño de la decoración.',
   'Si una columna sale gorda y flaca por tramos, o un lado de la guirnalda queda más grueso, mide cuatro globos antes de cambiar el diseño de la decoración.'),
  recuadro(null,TITULO,`${ASFIXIA} ${LATEX}`),
 ]},
 {collection:'blog',slug:'globos-de-numeros',fondo:true,cambios:[recuadro(null,'Seguridad con globos y helio',`${ASFIXIA} ${HELIO}`)]},
 {collection:'blog',slug:'arcoiris-de-globos',cambios:[recuadro(null,TITULO,`${ASFIXIA} ${LATEX}`)]},
 {collection:'blog',slug:'nube-de-globos',cambios:[recuadro(null,TITULO,`${ASFIXIA} ${LATEX}`)]},
 {collection:'blog',slug:'corazon-de-globos',cambios:[recuadro(null,TITULO,`${ASFIXIA} ${LATEX}`)]},
 {collection:'blog',slug:'como-inflar-globos',fondo:true,cambios:[
  tramo(', no helio puro, como indica Balloon Time en la ficha de sus tanques.',
   `, no helio puro, como indica ${BALLOON_TIME} en la ficha de sus tanques. Por eso el globo flota menos: la marca calcula de 5 a 7 horas para un látex estándar, frente a las 18 a 24 que da Qualatex para uno de 11 pulgadas con helio de cilindro.`),
  tramo(' del tanque ni del globo: desplaza el oxígeno y puede causar mareo o desmayo.',` del tanque ni del globo: ${RIESGO}.`),
 ]},
 {collection:'blog',slug:'cuanto-dura-un-globo-con-helio',fondo:true,cambios:[
  tramo(' bajo techo, y uno de ',' bajo techo con helio de cilindro, y uno de '),
  tramo('Qualatex aclara que el tiempo real cambia con la temperatura y el ambiente.',
   `Qualatex aclara que el tiempo real cambia con la temperatura y el ambiente. Valen para helio de cilindro: los tanques desechables traen una mezcla de helio y aire, y ${BALLOON_TIME} calcula para ellos de 5 a 7 horas en látex estándar.`),
  tramo(' de ese tiempo.',' de ese tiempo. Con un tanque desechable, el mínimo que da el fabricante es de 5 horas.'),
  tramo('vale para un salón fresco y látex estándar de 11 pulgadas; en exterior','vale para un salón fresco y látex estándar de 11 pulgadas con helio de cilindro; en exterior'),
  tramo(' para cambiar la voz: desplaza el oxígeno y puede causar desmayo o asfixia.',` para cambiar la voz: ${RIESGO}.`),
  faq('¿Cuánto dura el efecto del helio?','flota de 18 a 24 horas y un metalizado, al menos de 3 a 5 días.','flota de 18 a 24 horas con helio de cilindro y un metalizado, al menos de 3 a 5 días. Con un tanque desechable, el látex se queda en 5 a 7 horas, según Balloon Time.'),
  faq('¿Cuánto dura el efecto del helio?','inhalar helio desplaza el oxígeno y puede causar mareo, desmayo o asfixia.','inhalar helio puede dejarte inconsciente sin aviso y, directo del tanque, la presión puede romper los pulmones y matar, según la Compressed Gas Association.'),
 ]},
 {collection:'blog',slug:'bouquet-de-globos',fondo:true,cambios:[
  tramo('- Según la tabla de helio de Qualatex, el látex de 11 pulgadas flota en promedio ','- Con helio de cilindro, según la tabla de Qualatex, el látex de 11 pulgadas flota en promedio '),
  tramo(' y el metalizado ',' (con un tanque desechable, de 5 a 7) y el metalizado '),
  tramo('Con helio, un látex de 11 pulgadas flota en promedio de 18 a 24 horas según la tabla de helio de Qualatex (los perlados y metálicos, de 16 a 18), y un metalizado bien inflado, al menos de 3 a 5 días.',
   `Con helio de cilindro, un látex de 11 pulgadas flota en promedio de 18 a 24 horas según la tabla de helio de Qualatex (los perlados y metálicos, de 16 a 18), y un metalizado bien inflado, al menos de 3 a 5 días. Con la mezcla de un tanque desechable, ${BALLOON_TIME} calcula de 5 a 7 horas para un látex estándar.`),
  tramo(' Desplaza el oxígeno de los pulmones y puede causar mareo o desmayo; directo de un tanque es mucho más peligroso.',` Ni del globo ni del tanque: ${RIESGO}.`),
 ]},
 {collection:'blog',slug:'decoracion-de-cumpleanos',fondo:true,cambios:[
  tramo(' en promedio, según Qualatex.',' en promedio si el tanque es de cilindro, según Qualatex, y de 5 a 7 si es desechable.'),
  tramo('Infla esos globos el mismo día.',`Son tiempos con helio de cilindro; con la mezcla de un tanque desechable, ${BALLOON_TIME} calcula de 5 a 7 horas para un látex estándar. Infla esos globos el mismo día y, si usas tanque desechable, una o dos horas antes de la fiesta.`),
 ]},
 {collection:'blog',slug:'decoracion-con-globos-para-mujer',fondo:true,cambios:[
  tramo('Si la sorpresa es al despertar, infla entre las nueve y las once de la noche y deja la habitación',
   `Son tiempos con helio de cilindro; con la mezcla de un tanque desechable, ${BALLOON_TIME} calcula de 5 a 7 horas para un látex estándar. Si la sorpresa es al despertar, infla entre las nueve y las once de la noche con helio de cilindro, o de madrugada si usas tanque desechable, y deja la habitación`),
  cursivas,
 ]},
 {collection:'blog',slug:'decoracion-con-globos-para-graduacion',fondo:true,cambios:[
  tramo('Y el helio no se inhala: desplaza el oxígeno y puede causar desmayos, así que deja el tanque fuera del alcance de los invitados.',`${HELIO} Deja el tanque fuera del alcance de los invitados.`),
 ]},
 {collection:'blog',slug:'decoracion-con-globos-virgen-de-guadalupe',fondo:true,cambios:[inhalar]},
 {collection:'blog',slug:'globos-burbuja-decorados',fondo:true,cambios:[inhalar]},
 {collection:'blog',slug:'decoracion-con-globos-rosa-y-dorado',fondo:true,cambios:[inhalar]},
 {collection:'blog',slug:'decoracion-con-cortinas-y-globos',fondo:true,cambios:[inhalar]},
 {collection:'blog',slug:'globoflexia',fondo:true,cambios:[inhalar,cursivas]},
 {collection:'blog',slug:'decoracion-con-globos',cambios:[cursivas]},
 {collection:'blog',slug:'como-decorar-con-globos-en-la-pared',cambios:[cursivas]},
 {collection:'blog',slug:'decoracion-navidena-con-globos',cambios:[cursivas]},
 {collection:'blog',slug:'espada-de-globo',cambios:[cursivas]},
 {collection:'blog',slug:'cuanto-cobrar-por-decoracion-con-globos',curso:{de:'curso-de-bouquets-de-globos',a:'curso-de-decoracion-con-globos'},cambios:[
  campo('money_anchor','Ver cómo se arma y se cotiza un bouquet de globos paso a paso','Decoración con Globos: formulario de costos y modelo de contrato para cotizar'),
  bloque('Para aprender el oficio con un producto que puedes hacer y entregar desde casa, el curso de bouquets de globos enseña materiales, inflado y calibrado y la elaboración paso a paso, e incluye una lección de presupuesto.',
   `Si quieres cotizar con los formatos ya hechos, el [curso de decoración con globos](${CURSO}) tiene un módulo de negocio y marketing: cómo fijar precios a partir de los costos y los gastos directos, un formulario de costos y un modelo de contrato de servicios en PDF. También enseña arcos y guirnaldas con las fórmulas para calcular sus materiales.`),
  bloque('17 videos para armar bouquets de globos estables, con una lección de presupuesto para ponerles precio.',
   `[Arcos, guirnaldas y precios en 9 videos, con formulario de costos y modelo de contrato para cotizar tus montajes.](${CURSO})`),
 ]},
 {collection:'pages',slug:'inicio',cambios:[
  campo('heading','Cursos de globos online para','Cursos de globos online'),
  // Ya está así: solo comprueba que el titular completo se lea «Cursos de globos online para decorar fiestas y eventos».
  campo('highlight','para decorar fiestas y eventos','para decorar fiestas y eventos'),
 ]},
 {collection:'pages',slug:'privacidad',cambios:[
  tramo('4. Analítica y cookies','4. Analítica, publicidad y cookies'),
  parrafosTras('Usamos Google Tag Manager y Google Analytics 4 para medir de forma agregada cómo se usa el sitio (páginas vistas, clics de inscripción) y mejorar la experiencia. Puedes limitar las cookies desde la configuración de tu navegador.',[
   'El blog muestra anuncios de Google AdSense. Al mostrarlos, terceros como Google pueden guardar y leer cookies en tu navegador, o usar balizas web y direcciones IP para recoger información. Google y sus socios usan las cookies de publicidad para mostrarte anuncios según tus visitas a este y a otros sitios web.',
   'Puedes desactivar la publicidad personalizada en la [configuración de anuncios de Google](https://www.google.com/settings/ads). Para las cookies de otros proveedores de publicidad, usa [aboutads.info](https://www.aboutads.info/choices/). Google explica qué hace con esos datos en [cómo utiliza Google la información de los sitios que usan sus servicios](https://policies.google.com/technologies/partner-sites).',
  ]),
  campo('updated_label','Última actualización: septiembre de 2026','Última actualización: diciembre de 2026'),
 ]},
];

/** Aplica todos los cambios de una entrada sobre una copia. O salen todos, o la entrada queda como estaba. */
export function corregir(entrada:Entrada,datos:Datos):{datos:Datos;aplicados:number;errores:string[]}{
 const copia=structuredClone(datos);let aplicados=0;const errores:string[]=[];
 for(const cambio of entrada.cambios)try{if(cambio(copia))aplicados++;}catch(error){errores.push((error as Error).message);}
 return errores.length?{datos,aplicados:0,errores}:{datos:copia,aplicados,errores};
}

// ── Antes y después legible ────────────────────────────────────────────────────────────────────────────────
function legible(b:Nodo|undefined):string[]{
 if(!b)return [];
 if(b._type==='table')return (b.rows as Nodo[]).map(r=>(r.cells as Nodo[]).map(c=>textoDe(c.content).trim()).join(' | '));
 const enlaces=new Map((b.markDefs??[]).map((m:Nodo)=>[m._key,m.href]));
 return [((b.children??[]) as Nodo[]).map(c=>(c.marks??[]).reduce((t:string,m:string)=>m==='strong'?`**${t}**`:m==='em'?`_${t}_`:enlaces.has(m)?`[${t}](${enlaces.get(m)})`:t,String(c.text??''))).join('')];
}
export function diferencias(antes:Datos,despues:Datos):string[]{
 const out:string[]=[];
 const par=(zona:string,a:string[],b:string[])=>{
  const quitadas=a.filter(x=>!b.includes(x)),nuevas=b.filter(x=>!a.includes(x)&&x);
  if(quitadas.length||nuevas.length)out.push(`[${zona}]`,...quitadas.map(x=>`- ${x}`),...nuevas.map(x=>`+ ${x}`));
 };
 for(const k of new Set([...Object.keys(antes),...Object.keys(despues)])){
  if(isDeepStrictEqual(antes[k],despues[k]))continue;
  if(k==='body'){
   const previos=new Map((antes.body as Nodo[]).map(b=>[b._key,b]));
   for(const b of despues.body as Nodo[])if(!isDeepStrictEqual(previos.get(b._key),b))par('cuerpo',legible(previos.get(b._key)),legible(b));
  }else if(k==='faqs')(despues.faqs as Nodo[]).forEach((f,i)=>par(`pregunta: ${f.q}`,[antes.faqs[i].a],[f.a]));
  else par(k,[String(antes[k]??'(vacío)')],[String(despues[k])]);
 }
 return out;
}

if(import.meta.url===`file://${process.argv[1]}`){
 const environment=environmentFromArgs();
 const arg=(k:string)=>process.argv.find(x=>x.startsWith(`--${k}=`))?.split('=').slice(1).join('=');
 const publish=process.argv.includes('--publish'),solo=arg('solo')?.split(',');
 const {origin,api,json}=await adminApi(environment);
 const backupDir=`.data/release-2026-12-22/${environment}`;
 const ahora=new Date().toISOString();
 const log:string[]=[],detalle:string[]=[];let fallos=0;
 for(const entrada of ENTRADAS.filter(e=>!solo||solo.includes(e.slug))){
  const {collection,slug}=entrada,nombre=`${collection}/${slug}`,ruta=(id:string,extra='')=>`/_emdash/api/content/${collection}/${id}${extra}?locale=es`;
  try{
   const current=await api(ruta(slug));const item=current.item;
   const programada:string|null=item.scheduledAt??null,refuerzo=item.status==='published'&&programada;
   if(item.status!=='published'&&!programada){log.push(`! ${nombre}: está en «${item.status}» sin fecha; se revisa a mano`);fallos++;continue;}
   if(item.draftRevisionId&&item.draftRevisionId!==item.liveRevisionId&&!programada){log.push(`! ${nombre}: tiene un borrador pendiente sin fecha; se revisa a mano`);fallos++;continue;}
   const r=corregir(entrada,item.data);
   if(r.errores.length){log.push(`! ${nombre}: no se toca, falta el texto esperado`,...r.errores.map(e=>`    ${e}`));fallos++;continue;}
   let references:Record<string,string[]>|undefined;
   if(entrada.curso){
    const actuales=(item.references?.course_link?.children??[]) as Nodo[];
    if(!(actuales.length===1&&actuales[0]!.slug===entrada.curso.a)){
     if(!(actuales.length===1&&actuales[0]!.slug===entrada.curso.de))throw Error('el curso enlazado no es el esperado; se revisa a mano');
     const destino=(await api(`/_emdash/api/content/courses/${entrada.curso.a}?locale=es`)).item;
     references=Object.fromEntries(Object.entries(item.references as Record<string,{children:Nodo[]}>).map(([k,v])=>[k,v.children.map(c=>c.id as string)]));
     references.course_link=[destino.id];
    }
   }
   if(!r.aplicados&&!references){log.push(`= ${nombre}: ya está corregida`);continue;}
   // La fecha visible solo cambia en lo ya publicado; un refuerzo programado conserva la suya.
   const fecha=Boolean(entrada.fondo&&r.aplicados&&!programada);
   const data=fecha?{...r.datos,editorial_updated_at:ahora}:r.datos;
   const estado=refuerzo?`refuerzo programado para ${programada}: se corrige el borrador; la versión en vivo cambia ese día`
    :programada?`programada para ${programada}: se corrige el borrador y conserva la fecha`:`publicada${fecha?', con fecha «Actualizado»':', sin cambiar la fecha'}`;
   log.push(`~ ${nombre}: ${r.aplicados} cambios${references?' y el curso de destino':''} (${estado})`);
   detalle.push(`## ${nombre}`,`${estado}.`,'',...diferencias(item.data,r.datos),
    ...(references&&entrada.curso?['[curso de destino]',`- ${entrada.curso.de}`,`+ ${entrada.curso.a}`]:[]),'');
   if(!publish)continue;
   await mkdir(backupDir,{recursive:true});
   await writeFile(`${backupDir}/correcciones-${collection}-${slug}.json`,JSON.stringify(current,null,2),{mode:0o600,flag:'wx'}).catch(error=>{if(error.code!=='EEXIST')throw error;});
   await api(ruta(item.id),json('PUT',{_rev:current._rev,data,...(references?{references}:{})}));
   const fresh=await api(ruta(slug));
   if(!programada)await api(ruta(item.id,'/publish'),json('POST',{_rev:fresh._rev}));
   else if(fresh.item.scheduledAt!==programada)await api(ruta(item.id,'/schedule'),json('POST',{_rev:fresh._rev,scheduledAt:programada}));
  }catch(error){log.push(`! ${nombre}: ${(error as Error).message}`);fallos++;}
 }
 const informe=arg('informe');
 if(informe)await writeFile(informe,`${detalle.join('\n')}\n`);else console.log(detalle.join('\n'));
 console.log(log.join('\n'));
 console.log(publish?`Aplicado en ${environment} (${origin}).`:`Simulación en ${environment}: nada se modificó. Añade --publish para aplicar.`);
 if(fallos){console.log(`${fallos} entradas necesitan revisión.`);process.exitCode=1;}
}
