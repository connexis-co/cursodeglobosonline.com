/**
 * Dos cambios del 22-12-2026 en el CMS:
 *
 *   titulos  Prueba en 12 artículos: título, H1 y descripción nuevos. Otras 13 guías quedan sin
 *            tocar como control (lista abajo). Se compara a los 28 días. Google mostraba el H1 y no
 *            el título SEO en 24 de 40 páginas, por eso cambian los dos con el mismo texto.
 *   precios  `usd_rate` y `price_round` de cada país con el total que cobra Hotmart de verdad.
 *            La web decía $460 en México y el checkout cobraba $610.
 *
 * Uso: node --import tsx scripts/cms/release-2026-12-22-titulos-y-precios.ts
 *        --environment=local|development|production [--solo=titulos|precios] [--publish]
 * Sin --publish solo informa. Respaldo de cada entrada en .data/release-2026-12-22/<entorno>/.
 */
import {writeFile,mkdir} from 'node:fs/promises';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';

const environment=environmentFromArgs();
const publish=process.argv.includes('--publish');
const only=process.argv.find(a=>a.startsWith('--solo='))?.split('=')[1];
const {origin,api,json}=await adminApi(environment);
const dir=`.data/release-2026-12-22/${environment}`;await mkdir(dir,{recursive:true});

const TITLES:Record<string,[string,string]>={
  "como-inflar-un-globo-burbuja": ["Cómo inflar un globo burbuja con o sin inflador y sellarlo", "Infla un globo burbuja con bomba manual o eléctrica, mete globos o confeti dentro y ciérralo con un nudo de cincha. Con aire no flota; con helio, sí."],
  "arco-de-globos": ["Cuántos globos lleva un arco: calculadora y paso a paso", "Un arco clásico lleva de 19 a 25 globos por metro. Pon los metros del tuyo en la calculadora, suma el repuesto y ármalo con o sin estructura, paso a paso."],
  "como-inflar-globos": ["Cómo inflar globos metálicos, de número, con helio o a mano", "Infla un globo metálico o de número con pajita, popote o bomba manual, sin estirar las costuras. También globos de látex con la boca y con helio en casa."],
  "como-inflar-globos-largos": ["Cómo inflar globos largos sin que revienten: inflador o boca", "Infla un globo largo 260 con inflador manual, eléctrico o con la boca. Cuánta cola dejar según la figura y cómo hacer el nudo para que no se reviente."],
  "globoflexia": ["Globoflexia: qué es, qué globos se usan y primeras figuras", "La globoflexia es el arte de hacer figuras con globos largos. Conoce el globo 260, el inflador que necesitas, tres torsiones básicas y qué figura hacer."],
  "cuanto-dura-un-globo-con-helio": ["Cuánto dura un globo con helio: tabla por tamaño y material", "El látex de 11 pulgadas flota de 18 a 24 horas y el metálico, al menos de 3 a 5 días. Mira la tabla por tamaño y qué pasa si los inflas un día antes."],
  "columnas-de-globos": ["Columnas de globos paso a paso: en espiral, con o sin base", "Una columna de 1,5 m lleva unos 30 globos. Aprende a hacerla en espiral o lisa, con base o sin base, y a transportarla para que no se incline al montarla."],
  "calibrador-de-globos": ["Calibrador de globos casero: medidas en cm y cómo hacerlo", "Haz un medidor de globos con cartón, regla y compás. Tabla de diámetros en centímetros y pulgadas, y cómo usarlo para que todos los globos salgan parejos."],
  "decoracion-revelacion-de-genero-con-globos": ["Cómo hacer una revelación de género con globos y confeti", "Prepara un globo gigante de 36 pulgadas con confeti rosa o azul, o una caja con globos: cuánto confeti lleva, cómo esconder el color y cómo reventarlo."],
  "decoracion-con-globos-para-bautizo": ["Decoración sencilla con globos para bautizo, paso a paso", "Guirnalda blanca, nombre del bebé y centros bajos: unos 120 globos para un almuerzo de ocho mesas, casi todos con aire. Cómo hacer cada pieza y cuándo."],
  "tanque-de-helio-para-globos": ["Cuántos globos infla un tanque de helio: tabla por tamaño", "Un tanque de helio desechable de 8,9 pies cúbicos infla unos 30 globos de 9 pulgadas. Compara tanques, calcula el de tu fiesta y mira qué regulador usar."],
  "decoracion-con-cortinas-y-globos": ["Decoración con cortinas metalizadas y globos, paso a paso", "Cómo colgar una cortina metalizada sin dañar la pared, sumarle una guirnalda o un arco de globos y calcular cuánto comprar según el ancho de tu fondo."],
};
/** Control: no tocar título ni descripción hasta el 19-01-2027. */
export const CONTROL=["tipos-y-tamanos-de-globos", "decoracion-con-globos-para-graduacion", "cuanto-cobrar-por-decoracion-con-globos", "bouquet-de-globos", "decoracion-con-globos-rosa-y-dorado", "globos-burbuja", "centros-de-mesa-con-globos", "perrito-con-globo", "globos-con-confeti", "como-decorar-con-globos-en-la-pared", "decoracion-con-globos-para-hombre", "globos-metalicos", "inflador-de-globos"];

/** [total en moneda local por cada USD, redondeo]. Medido en los 5 cursos con el cupón 031016. */
const RATES:Record<string,[number,number]>={co:[3633.66,1],mx:[24.408,1],pe:[3.676,1],ec:[1,1],cl:[1260.7,1],ar:[1926.99,1],es:[1.206,1],us:[1,1]};

async function patch(collection:string,slug:string,changes:Record<string,unknown>):Promise<void>{
 const current=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`).catch((e:Error)=>{if(/HTTP 404/.test(e.message))return null;throw e;});
 if(!current){console.log(`! ${collection}/${slug}: no existe en ${environment}`);return;}
 const d=current.item.data;
 // Un borrador o refuerzo pendiente lleva su propia copia de los datos: publicar encima lo perdería.
 if(current.item.draftRevisionId&&current.item.draftRevisionId!==current.item.liveRevisionId){console.log(`! ${collection}/${slug}: tiene una revisión pendiente; no se toca`);return;}
 const diff=Object.entries(changes).filter(([k,v])=>d[k]!==v);
 if(!diff.length){console.log(`= ${collection}/${slug}`);return;}
 for(const [k,v] of diff)console.log(`~ ${collection}/${slug} · ${k}\n    antes: ${d[k]??'—'}\n    ahora: ${v}`);
 if(!publish)return;
 await writeFile(`${dir}/${collection}-${slug}-antes-titulos-precios.json`,JSON.stringify(current,null,2),{mode:0o600,flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});
 await api(`/_emdash/api/content/${collection}/${current.item.id}?locale=es`,json('PUT',{_rev:current._rev,data:{...d,...Object.fromEntries(diff)}}));
 const fresh=await api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
 await api(`/_emdash/api/content/${collection}/${fresh.item.id}/publish?locale=es`,json('POST',{_rev:fresh._rev}));
}
if(only!=='precios')for(const [slug,[title,description]] of Object.entries(TITLES))await patch('blog',slug,{title,seo_title:title,description});
if(only!=='titulos')for(const [cc,[usd_rate,price_round]] of Object.entries(RATES))await patch('countries',cc,{usd_rate,price_round});
console.log(publish?`Aplicado en ${environment} (${origin}).`:`Simulación en ${environment}: nada se modificó.`);
