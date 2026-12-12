/**
 * Lote editorial del 03-12-2026: 32 artículos nuevos del blog, cada uno con su fecha de salida.
 *
 * Fuentes en `docs/editorial/2026-12-03/`:
 *   <slug>.md              cuerpo en Markdown; `## Preguntas frecuentes` y lo que sigue no se publica en el cuerpo
 *                          (las FAQ salen del JSON y la plantilla genera su JSON-LD).
 *   meta/<slug>.json       campos SEO, FAQ, relacionados, fecha (`publishAt`) e imágenes con su texto alternativo.
 *   fotos/<slug>-hero.webp foto principal; fotos/<slug>-1.webp, -2.webp: imágenes internas que sustituyen a
 *                          `<!--IMG:1-->` y `<!--IMG:2-->` en el cuerpo.
 *   verificacion/<slug>.md dictamen del verificador; sin «PUBLICAR» el artículo no se carga.
 *
 * Publicación programada: EmDash guarda `scheduled_at` y el Cron Trigger del Worker (`* * * * *`,
 * `createScheduledHandler` en `src/worker-production.ts`) publica lo vencido y purga por etiqueta
 * la caché del HTML (índice del blog, sitemaps, artículo). Detalle en `docs/PUBLICACION-PROGRAMADA.md`.
 *
 * Uso:
 *   node --import tsx scripts/cms/release-2026-12-03-contenido.ts --environment=local|development|production
 *        [--publish] [--solo=slug1,slug2] [--at=2026-12-03T10:40:00Z] [--actualizar]
 * Sin --publish solo informa. `--at` sustituye la fecha de los artículos de `--solo` (demostraciones).
 * `--actualizar` reescribe un artículo que existe y aún no se ha publicado, y conserva su programación.
 * Idempotente: lo publicado no se toca. Respalda cada entrada antes de escribirla.
 */
import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {mediaItemToValue} from 'emdash/media';
import {migrateBody} from '../portable-migration';
import {adminApi,environmentFromArgs} from './_admin-api.mjs';
import {checkMeta,publishableBody,imageMarkers,imageBlock,type Meta} from './lote-editorial';

const environment=environmentFromArgs();
const publish=process.argv.includes('--publish');
const actualizar=process.argv.includes('--actualizar');
const only=process.argv.find(x=>x.startsWith('--solo='))?.split('=')[1]?.split(',').filter(Boolean);
const at=process.argv.find(x=>x.startsWith('--at='))?.split('=')[1];
if(at)assert.ok(only?.length&&!Number.isNaN(Date.parse(at)),'--at necesita --solo y una fecha ISO válida');
const {origin,api,json}=await adminApi(environment);
const DIR='docs/editorial/2026-12-03';
const backupDir=`.data/release-2026-12-03-contenido/${environment}`;await mkdir(backupDir,{recursive:true});
const exists=(path:string)=>access(path).then(()=>true,()=>false);
const entry=(collection:string,slug:string)=>api(`/_emdash/api/content/${collection}/${slug}?locale=es`);
async function backup(name:string,value:unknown){await writeFile(`${backupDir}/${name}.json`,JSON.stringify(value,null,2),{mode:0o600,flag:'wx'}).catch(e=>{if(e.code!=='EEXIST')throw e;});}
const log:string[]=[];
const texts=(list:string[])=>list.map(text=>({text}));

const mime=(file:string)=>file.endsWith('.webp')?'image/webp':file.endsWith('.png')?'image/png':'image/jpeg';
async function upload(file:string,name:string,alt:string){
 const form=new FormData();form.set('file',new Blob([await readFile(file)],{type:mime(file)}),name);form.set('deduplicate','true');
 const media=(await api('/_emdash/api/media',{method:'POST',body:form})).item;
 await api('/_emdash/api/media/'+media.id,json('PUT',{alt,caption:'Curso de Globos Online'}));
 return {media,value:{...mediaItemToValue('local',{...media,meta:{storageKey:media.storageKey}}),alt}};
}

{
 const listed:{slug:string;id:string;status:string}[]=[];let cursor:string|undefined;
 do{const page=await api(`/_emdash/api/content/blog?locale=es&limit=100${cursor?`&cursor=${encodeURIComponent(cursor)}`:''}`);listed.push(...page.items);cursor=page.nextCursor;}while(cursor);
 const idBySlug=new Map<string,string>(listed.map(x=>[x.slug,x.id]));
 const statusBySlug=new Map<string,string>(listed.map(x=>[x.slug,x.status]));
 const files=(await import('node:fs/promises')).readdir(`${DIR}/meta`);
 const slugs=(await files).filter(f=>f.endsWith('.json')).map(f=>f.replace(/\.json$/,'')).filter(s=>!only||only.includes(s)).sort();
 const metas:Meta[]=[];for(const slug of slugs)metas.push(JSON.parse(await readFile(`${DIR}/meta/${slug}.json`,'utf8')));
 metas.sort((a,b)=>Date.parse(a.publishAt)-Date.parse(b.publishAt)); // los relacionados apuntan hacia atrás
 for(const m of metas){try{
  const md=await readFile(`${DIR}/${m.slug}.md`,'utf8');
  const errors=checkMeta(m,md);if(errors.length){log.push(`! ${m.slug}: ${errors.join('; ')}`);continue;}
  const dictamen=await readFile(`${DIR}/verificacion/${m.slug}.md`,'utf8').catch(()=>'');
  const veredicto=[...dictamen.matchAll(/^\**Dictamen:?\**:?\s*\**(NO PUBLICAR|PUBLICAR)/gim)].at(-1)?.[1]?.toUpperCase();
  if(veredicto!=='PUBLICAR'){log.push(`! ${m.slug}: sin dictamen PUBLICAR del verificador (${veredicto??'no hay'}); se salta`);continue;}
  const fotos=Object.fromEntries(await Promise.all(m.images.map(async i=>{const f=`${DIR}/fotos/${m.slug}-${i.id}.webp`;return [i.id,await exists(f)?f:null] as const;})));
  const faltan=m.images.filter(i=>!fotos[i.id]&&(i.id==='hero'||md.includes(`<!--IMG:${i.id}-->`))).map(i=>i.id);
  if(faltan.length){log.push(`! ${m.slug}: faltan fotos ${faltan.join(', ')}; se salta`);continue;}
  const when=new Date(at??m.publishAt);const now=new Date();
  const existing=idBySlug.has(m.slug)?await entry('blog',m.slug):null;
  if(existing&&(existing.item.status==='published'||!actualizar)){log.push(`= blog/${m.slug} ya existe (${existing.item.status}${existing.item.scheduledAt?' para '+existing.item.scheduledAt:''})`);continue;}
  const accion=when<=now?'publicar ahora':`programar ${when.toISOString()}`;
  log.push(`${existing?'~':'+'} blog/${m.slug} → ${accion}`);
  if(!publish)continue;
  const [pillar,course]=await Promise.all([entry('blog',m.pillar),entry('courses',m.course)]);
  const related=m.related.map(s=>idBySlug.get(s));
  assert.ok(related.every(Boolean)&&statusBySlug.get(m.pillar)==='published',`${m.slug}: pilar o relacionados inexistentes`);
  const noPublicados=m.related.filter(s=>statusBySlug.get(s)!=='published');
  assert.ok(!noPublicados.length,`${m.slug}: relacionados sin publicar (globos-integrity los rechaza): ${noPublicados.join(', ')}`);
  const heroImg=m.images.find(i=>i.id==='hero')!;
  const hero=await upload(fotos.hero!,`${m.slug}.webp`,m.heroAlt||heroImg.alt);
  const blocks:Record<string,Record<string,unknown>>={};
  for(const img of m.images.filter(i=>i.id!=='hero'&&md.includes(`<!--IMG:${i.id}-->`))){
   const up=await upload(fotos[img.id]!,`${m.slug}-${img.id}.webp`,img.alt);blocks[img.id]=imageBlock(up.media,img,`img${img.id}`);
  }
  const data={title:m.title,seo_title:m.seoTitle,description:m.description,discover_title:m.discoverTitle,is_pillar:false,
   primary_keyword:m.primary,keywords:texts(m.keywords),money_anchor:'Ver el curso y su temario',hero:hero.value,hero_alt:m.heroAlt,
   original_published_at:when.toISOString(),faqs:m.faqs,body:migrateBody(imageMarkers(publishableBody(md),blocks)),template:'globos-classic',catalog_cta:false};
  const refs={cluster_link:pillar.item.references.cluster_link.children.map((x:{id:string})=>x.id),author_link:pillar.item.references.author_link.children.map((x:{id:string})=>x.id),
   course_link:[course.item.id],pillar_link:[pillar.item.id],related_links:related};
  if(existing){
   await backup(`blog-${m.slug}-antes`,existing);
   await api(`/_emdash/api/content/blog/${existing.item.id}?locale=es`,json('PUT',{_rev:existing._rev,data,references:refs}));
  }else await api('/_emdash/api/content/blog',json('POST',{slug:m.slug,locale:'es',status:'draft',data,references:refs}));
  const created=await entry('blog',m.slug);idBySlug.set(m.slug,created.item.id);await backup(`blog-${m.slug}-cargado`,created);
  if(when<=now)await api(`/_emdash/api/content/blog/${created.item.id}/publish?locale=es`,json('POST',{_rev:created._rev}));
  else await api(`/_emdash/api/content/blog/${created.item.id}/schedule?locale=es`,json('POST',{_rev:created._rev,scheduledAt:when.toISOString()}));
  const after=await entry('blog',m.slug);
  log.push(`  ✓ ${after.item.status}${after.item.scheduledAt?' para '+after.item.scheduledAt:''}`);
 }catch(error){log.push(`  ✗ ${m.slug}: ${String(error).slice(0,300)}`);}}
 console.log(log.join('\n'));
 console.log(publish?`Aplicado en ${environment} (${origin}). Respaldos en ${backupDir}.`:`Simulación en ${environment}: nada se modificó. Añade --publish para aplicar.`);
}
