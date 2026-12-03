import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {PUBLIC_CONTENT_TAGS} from '../src/lib/public-cache.ts';
import {migrateBody} from '../scripts/portable-migration.ts';
import {publicationWindow,indexNowPayload,notifyRecentPublications,INDEXNOW_KEY} from '../src/lib/indexnow.ts';
import {checkMeta,publishableBody,imageMarkers,imageBlock,type Meta} from '../scripts/cms/lote-editorial.ts';

/**
 * Publicación programada (docs/PUBLICACION-PROGRAMADA.md): EmDash guarda `scheduled_at`, el Cron Trigger
 * llama a `createScheduledHandler`, que publica lo vencido y purga las etiquetas `[colección, id]`.
 * Estas pruebas fijan el contrato del que depende que el artículo aparezca solo en el índice y el sitemap.
 */
const jsonc=(file:string)=>JSON.parse(readFileSync(file,'utf8').replace(/^\s*\/\/.*$/gm,''));

test('los dos Workers tienen un Cron Trigger cada minuto',()=>{
 for(const file of ['wrangler.production.jsonc','wrangler.jsonc']){
  assert.deepEqual(jsonc(file).triggers?.crons,['* * * * *'],`${file}: sin el cron, nada programado se publica`);
 }
});

test('los dos Workers delegan la publicación en el manejador programado de EmDash',()=>{
 for(const file of ['src/worker-production.ts','src/worker.ts']){
  const src=readFileSync(file,'utf8');
  assert.match(src,/import handler,\{createScheduledHandler[^}]*\} from '@emdash-cms\/cloudflare\/worker'/,file);
 }
 assert.match(readFileSync('src/worker.ts','utf8'),/scheduled:createScheduledHandler\(\)/);
 const prod=readFileSync('src/worker-production.ts','utf8');
 assert.match(prod,/const emdashScheduled=createScheduledHandler\(\);/);
 assert.match(prod,/scheduled\(controller,env,ctx\)\{\s*emdashScheduled\(controller,env,ctx\);/,'EmDash publica primero; IndexNow va aparte');
 assert.match(prod,/ctx\.waitUntil\(notifyRecentPublications\([^)]*\)\.catch\(/,'un fallo de IndexNow no puede romper el cron');
});

test('IndexNow avisa una sola vez de cada artículo, un minuto después de publicarse',()=>{
 const t=Date.parse('2026-12-05T11:02:17Z');
 assert.deepEqual(publicationWindow(t),{from:'2026-12-05T11:00:00.000Z',to:'2026-12-05T11:01:00.000Z'});
 // Ventanas de minutos consecutivos: contiguas y sin solaparse.
 const a=publicationWindow(t),b=publicationWindow(t+60000);
 assert.equal(a.to,b.from);
 const payload=indexNowPayload('cursodeglobosonline.com',['tanque-de-helio-para-globos']);
 assert.equal(payload.keyLocation,`https://cursodeglobosonline.com/${INDEXNOW_KEY}.txt`);
 assert.deepEqual(payload.urlList,['https://cursodeglobosonline.com/blog/tanque-de-helio-para-globos/','https://cursodeglobosonline.com/blog/','https://cursodeglobosonline.com/sitemaps/sitemap-blog.xml']);
 assert.ok(existsSync(`public/${INDEXNOW_KEY}.txt`),'la clave debe servirse en la raíz');
});

test('IndexNow consulta solo lo publicado en la ventana y no llama si no hay nada',async()=>{
 const calls:unknown[][]=[];let sent=0;
 const db=(slugs:string[])=>({prepare:(sql:string)=>({bind:(...v:unknown[])=>{calls.push([sql,...v]);return {all:async()=>({results:slugs.map(slug=>({slug}))})};}})});
 const fetcher=(async()=>{sent++;return new Response(null,{status:202});}) as unknown as typeof fetch;
 assert.deepEqual(await notifyRecentPublications(db([]),'cursodeglobosonline.com',Date.parse('2026-12-05T11:02:00Z'),fetcher),[]);
 assert.equal(sent,0);
 assert.deepEqual(await notifyRecentPublications(db(['globos-metalicos','../malo']),'cursodeglobosonline.com',Date.parse('2026-12-05T11:02:00Z'),fetcher),['globos-metalicos']);
 assert.equal(sent,1);
 assert.match(String(calls[0]![0]),/status='published'.*published_at>=\?1 AND published_at<\?2/s);
 assert.match(String(calls[0]![0]),/editorial_updated_at>=\?1 AND editorial_updated_at<\?2/,'los refuerzos programados también avisan');
 assert.deepEqual(calls[0]!.slice(1),['2026-12-05T11:00:00.000Z','2026-12-05T11:01:00.000Z']);
});

test('publicar en el blog purga el índice, los artículos y los sitemaps',()=>{
 // El barrido invalida las etiquetas [colección, id]: 'blog' debe ir en todo HTML/XML compartido.
 assert.ok(PUBLIC_CONTENT_TAGS.includes('blog'));
 const middleware=readFileSync('src/middleware.ts','utf8');
 assert.match(middleware,/context\.cache\.set\(\{\.\.\.policy,tags:PUBLIC_CONTENT_TAGS\}\)/);
 assert.match(middleware,/application\\\/\(\?:rss\\\+\)\?xml\|text\\\/xml/,'los sitemaps comparten la caché etiquetada');
});

test('el snapshot de contenido cambia de firma con las programaciones',()=>{
 const snapshot=readFileSync('src/lib/cms/snapshot.ts','utf8');
 assert.match(snapshot,/scheduled_at/,'la firma del snapshot debe leer scheduled_at para no servir un índice viejo');
});

const meta=(over:Partial<Meta>={}):Meta=>({slug:'prueba-de-lote',title:'Título de prueba con globos',seoTitle:'Prueba de globos',discoverTitle:'Prueba de globos para Discover',
 description:'Descripción de prueba con la búsqueda principal y lo que aprende el lector, con largo suficiente para pasar el control de la meta descripción.',
 primary:'prueba de globos',keywords:['prueba de globos','globos de prueba','prueba'],pillar:'decoracion-con-globos',course:'curso-de-decoracion-con-globos',
 related:['arco-de-globos'],faqs:[{q:'¿Pregunta?',a:'Respuesta.'}],publishAt:'2026-12-05T11:00:00Z',heroAlt:'Arco de globos crema y verde sobre una pared clara',
 images:[{id:'hero',alt:'Arco de globos crema y verde sobre una pared clara'},{id:'1',alt:'Materiales sobre la mesa'}],...over});
const cuerpo=['Respuesta directa.','','## Uno','Texto.','','<!--IMG:1-->','','## Dos','Texto.','## Tres','Texto.','## Cuatro','Texto.','','## Preguntas frecuentes','','### ¿Algo?','Sí.'].join('\n');

test('el lote valida los campos SEO antes de tocar el CMS',()=>{
 assert.deepEqual(checkMeta(meta(),cuerpo),[]);
 assert.ok(checkMeta(meta({seoTitle:'x'.repeat(70)}),cuerpo).some(e=>e.includes('seoTitle')));
 assert.ok(checkMeta(meta({primary:'curso de globos'}),cuerpo).some(e=>e.includes('curso')));
 assert.ok(checkMeta(meta({images:[{id:'hero',alt:'Arco de globos crema y verde sobre una pared clara'}]}),cuerpo).some(e=>e.includes('IMG:1')));
 assert.ok(checkMeta(meta(),'# H1\n'+cuerpo).some(e=>e.includes('H1')));
});

test('las preguntas frecuentes no se publican dos veces',()=>{
 const body=publishableBody(cuerpo);
 assert.ok(!body.includes('Preguntas frecuentes'));
 assert.ok(body.includes('## Cuatro'));
});

test('las imágenes internas salen como bloque de imagen de EmDash con su referencia local',()=>{
 const media={id:'01MEDIA',storageKey:'01KEY.webp',width:1800,height:1200,blurhash:'LKO2?U%2Tw=w',dominantColor:'rgb(1,2,3)'};
 const block=imageBlock(media,{id:'1',alt:'Materiales sobre la mesa',caption:'Todo lo que lleva'},'img1');
 const blocks=migrateBody(imageMarkers(publishableBody(cuerpo),{'1':block})) as Record<string,any>[];
 const image=blocks.find(b=>b._type==='image');
 assert.ok(image,'el marcador se convierte en bloque');
 assert.equal(image.asset._ref,'01MEDIA');
 assert.equal(image.asset.url,'/_emdash/api/media/file/01KEY.webp');
 assert.equal(image.alt,'Materiales sobre la mesa');
 assert.equal(image.width,1800);
 assert.ok(!JSON.stringify(blocks).includes('IMG:1'));
 assert.throws(()=>imageMarkers('<!--IMG:2-->',{'1':block}),/Falta la imagen 2/);
});

test('las imágenes del cuerpo usan las variantes /cdn-cgi/image del sitio, no el servicio de Astro',()=>{
 const body=readFileSync('src/themes/globos-classic/components/RichBody.astro','utf8');
 assert.match(body,/type:\{image:RichImage\}/);
 const image=readFileSync('src/themes/globos-classic/components/RichImage.astro','utf8');
 assert.match(image,/import ResponsiveImage from '\.\/ResponsiveImage\.astro'/);
 assert.match(image,/\/_emdash\/api\/media\/file\//);
});

test('la caché compartida no cruza la próxima publicación programada (la purga del cron no llega a la zona)',async()=>{
 const {publicCachePolicy,STUCK_SCHEDULE_MS}=await import('../src/lib/public-cache.ts');
 const now=Date.parse('2026-12-05T10:58:00Z');
 assert.deepEqual(publicCachePolicy([],200,now,now+120_000),{maxAge:120,swr:0},'el índice caduca a la hora de salida');
 assert.deepEqual(publicCachePolicy([],404,now,now+300_000),{maxAge:300,swr:0},'el 404 de la URL nueva también');
 assert.deepEqual(publicCachePolicy([],200,now,now+30*60_000),{maxAge:1800,swr:0});
 assert.deepEqual(publicCachePolicy([],200,now,now+2*86400_000),{maxAge:3600,swr:86400},'lejos de una salida, la política normal');
 assert.deepEqual(publicCachePolicy([],200,now,now-5_000),{maxAge:30,swr:0},'vencida y sin publicar aún: copias de 30 s');
 assert.deepEqual(publicCachePolicy([],200,now,null),{maxAge:3600,swr:86400});
 assert.equal(STUCK_SCHEDULE_MS,600_000);
 const middleware=readFileSync('src/middleware.ts','utf8');
 assert.match(middleware,/nextScheduledPublication\(STUCK_SCHEDULE_MS\)/);
 assert.match(middleware,/publicCachePolicy\(promotions\.map\(rowData\),response\.status,Date\.now\(\),next\)/);
 const snapshot=readFileSync('src/lib/cms/snapshot.ts','utf8');
 assert.match(snapshot,/scheduled_at IS NOT NULL AND deleted_at IS NULL AND scheduled_at>\?1/,'una programación atascada no apaga la caché');
});

test('pilares y guías madre listan solo sus guías publicadas (enlazado interno sin 404)',async()=>{
 const {guidesIndex,hubDe,TEMAS}=await import('../src/lib/cluster-guides.ts');
 const mk=(id:string,cluster:string,title=id,isPillar=false)=>({id,data:{cluster,title,isPillar}}) as any;
 const pilar=mk('arco-de-globos','arcos-y-guirnaldas','Arco',true);
 const hub=mk('decoracion-de-cumpleanos','ideas-por-ocasion','Cumpleaños');
 const all=[pilar,hub,mk('guirnalda-de-globos','arcos-y-guirnaldas','Guirnalda'),mk('estructura-para-arco-de-globos','arcos-y-guirnaldas','Estructura'),mk('globoflexia','globoflexia'),mk('decoracion-con-globos-para-hombre','ideas-por-ocasion','Hombre'),mk('decoracion-navidena-con-globos','ideas-por-ocasion','Navidad')];
 const p=guidesIndex(pilar,all,'Arcos y guirnaldas')!;
 assert.equal(p.heading,'Todas las guías de arcos y guirnaldas');
 assert.deepEqual(p.items.map((x:any)=>x.id),['estructura-para-arco-de-globos','guirnalda-de-globos']);
 const h=guidesIndex(hub,all,'Ideas por ocasión')!;
 assert.equal(h.heading,'Todas las guías de cumpleaños');
 assert.deepEqual(h.items.map((x:any)=>x.id),['decoracion-con-globos-para-hombre'],'solo miembros del tema y solo los publicados');
 assert.equal(guidesIndex(mk('globoflexia-x','globoflexia'),all,'Globoflexia'),null);
 assert.equal(hubDe('toppers-para-torta'),'decoracion-de-cumpleanos');
 const miembros=TEMAS.flatMap((t:any)=>t.miembros);
 assert.equal(new Set(miembros).size,miembros.length,'cada artículo en un solo tema');
 const page=readFileSync('src/pages/blog/[slug]/index.astro','utf8');
 assert.match(page,/const guides = guidesIndex\(post, all, cluster\.name\);/,'all = getPublishedPostCards: solo lo publicado');
 assert.match(readFileSync('src/lib/blog.ts','utf8'),/const hub = hubDe\(post\.id\);/,'los satélites enlazan su guía madre en «Sigue leyendo»');
});

test('refuerzo: inserta secciones por ancla sin tocar lo demás y con claves nuevas',async()=>{
 const {parseInserciones,applyRefuerzo}=await import('../scripts/cms/refuerzo.ts');
 const blk=(style:string,text:string,key:string)=>({_type:'block',_key:key,style,markDefs:[],children:[{_type:'span',_key:key+'s',text,marks:[]}]});
 const body=[blk('normal','Intro','g0'),blk('h2','Materiales','g1'),blk('normal','Lista vieja','g2'),blk('h3','Detalle','g3'),blk('normal','x','g4'),blk('h2','Cierre','g5'),blk('normal','fin','g6')];
 const md='<!-- al final de: ## Materiales -->\n## Cuánto cuesta\n\nRango con [fuente](https://example.com).\n\n<!-- antes de: ## Cierre -->\nPárrafo nuevo.\n';
 const out=applyRefuerzo(body as any,parseInserciones(md),[['Lista vieja','Lista nueva']],'rT_');
 const texts=out.map((b:any)=>b.children.map((c:any)=>c.text).join(''));
 assert.deepEqual(texts,['Intro','Materiales','Lista nueva','Detalle','x','Cuánto cuesta','Rango con fuente.','Párrafo nuevo.','Cierre','fin']);
 const keys=out.flatMap((b:any)=>[b._key,...b.children.map((c:any)=>c._key)]);
 assert.equal(new Set(keys).size,keys.length,'sin claves repetidas');
 assert.equal(body[2]!.children[0]!.text,'Lista vieja','no muta el cuerpo original');
 assert.throws(()=>applyRefuerzo(body as any,parseInserciones('<!-- antes de: ## No existe -->\nx\n'),[],'r_'),/0 coincidencias/);
});

test('refuerzo --rehacer arma desde la versión publicada respaldada, no desde el borrador',()=>{
 const src=readFileSync('scripts/cms/refuerzo.ts','utf8');
 assert.match(src,/const body=applyRefuerzo\(antes\.item\.data\.body,/);
 assert.match(src,/antes\.item\.liveRevisionId!==cur\.item\.liveRevisionId/,'si la versión publicada cambió, no rehace');
});
