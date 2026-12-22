/**
 * Calendario del blog desde el 22-12-2026: dos artículos nuevos por semana en vez de ocho.
 *
 * Por qué: el ritmo de diciembre (8-9 por semana, misma plantilla) se parece al contenido en serie
 * que vigila Google, y hay otra actualización anunciada para enero. Lo que sale del calendario queda
 * en borrador, sin borrar nada; vuelve con `reprogramar.mjs --slug=… --at=…`.
 *
 * Uso: node --import tsx scripts/cms/calendario-2026-12-22.ts --environment=production [--publish]
 */
import {mkdir,writeFile} from 'node:fs/promises';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
const environment=environmentFromArgs(),publish=process.argv.includes('--publish');
const {api:call,json}=await adminApi(environment);
/** Un fallo suelto de D1 se reintenta dos veces, con calma. */
const api:typeof call=async(...args)=>{for(let tries=0;;tries++)try{return await call(...args);}catch(error){if(tries>1||!/HTTP 5\d\d/.test(String(error)))throw error;await new Promise(done=>setTimeout(done,10_000));}};
const MOVE:Record<string,string>={
 'caja-sorpresa-con-globos':'2027-01-08','letrero-de-feliz-cumpleanos':'2027-01-12','decoracion-dia-de-la-mujer-con-globos':'2027-01-15',
 'globos-sempertex':'2027-01-19','decoracion-de-confirmacion-con-globos':'2027-01-22','decoracion-de-inauguracion-con-globos':'2027-01-26',
 'globos-led':'2027-01-29','decoracion-de-pascua-con-globos':'2027-02-02','decoracion-dia-de-la-madre-con-globos':'2027-02-09',
 'decoracion-de-primavera-con-globos':'2027-02-16','decoracion-dia-del-padre-con-globos':'2027-04-13',
};
const DRAFT:Record<string,string>={
 'arcoiris-de-globos':'corto y sin medidas; pasar a sección de arco','nube-de-globos':'corto y sin medidas; pasar a sección de baby shower',
 'corazon-de-globos':'ampliar antes de San Valentín','arreglos-de-graduacion-con-globos':'unir a la guía de graduación',
 'decoracion-de-graduacion-preescolar':'unir a la guía de graduación','fiesta-de-los-80-con-globos':'unir a otra guía temática',
 'canon-de-confeti':'lejos del tema','decoracion-de-cumpleanos-en-la-oficina':'esperar datos','decoracion-de-bienvenida-con-globos':'esperar datos',
 'decoracion-de-safari-con-globos':'esperar datos','decoracion-de-carros-con-globos':'esperar datos','fiesta-neon':'esperar datos','decoracion-vaquera-con-globos':'esperar datos',
};
const dir=`.data/release-2026-12-22/${environment}`;await mkdir(dir,{recursive:true});
const before:Record<string,string>={};
for(const [slug,to] of [...Object.keys(DRAFT).map(s=>[s,''] as const),...Object.entries(MOVE)]){
 const path=`/_emdash/api/content/blog/${slug}?locale=es`;
 let current=await api(path).catch(()=>null);
 if(!current){console.log(`! ${slug}: no existe`);continue;}
 if(current.item.status!=='scheduled'){console.log(`= ${slug}: ${current.item.status}`);continue;}
 before[slug]=current.item.scheduledAt;
 const when=to?`${to}T11:00:00.000Z`:'';
 if(when&&Date.parse(current.item.scheduledAt)===Date.parse(when)){console.log(`= ${slug}`);continue;}
 console.log(when?`~ ${slug}: ${current.item.scheduledAt.slice(0,10)} → ${to}`:`− ${slug}: a borrador (${DRAFT[slug]})`);
 if(!publish)continue;
 const base=`/_emdash/api/content/blog/${current.item.id}`;
 if(when){
  await api(`${base}?locale=es`,json('PUT',{_rev:current._rev,data:{...current.item.data,original_published_at:when}}));
  current=await api(path);
  await api(`${base}/schedule?locale=es`,json('POST',{_rev:current._rev,scheduledAt:when}));
 }else await api(`${base}/schedule?locale=es`,{method:'DELETE'});
 // Cada cambio vacía la caché pública: sin pausa, la base se satura rehaciendo páginas (pasó el 22-12).
 await new Promise(done=>setTimeout(done,12_000));
}
if(publish&&Object.keys(before).length)await writeFile(`${dir}/calendario-antes-${Date.now()}.json`,JSON.stringify(before,null,1));
