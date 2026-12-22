import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {planInArticle,splitBlocks,canSplitBefore,type PtBlock} from '../src/lib/ads/placement.ts';
import {IN_ARTICLE_RULES} from '../src/lib/ads/config.ts';

const p=(words=60):PtBlock=>({_type:'block',style:'normal',children:[{_type:'span',text:'palabra '.repeat(words)}]});
const h=(level=2):PtBlock=>({_type:'block',style:`h${level}`,children:[{_type:'span',text:'Título'}]});
const li=(kind='bullet'):PtBlock=>({_type:'block',style:'normal',listItem:kind,children:[{_type:'span',text:'punto de la lista'}]});

test('artículo corto: sin anuncios dentro del texto',()=>{
 const plan=planInArticle([p(30),p(30),h(),p(30)],IN_ARTICLE_RULES);
 assert.equal(plan.top,null);assert.deepEqual(plan.mids,[]);
});

test('articulo-arriba va después de la introducción, antes del primer H2',()=>{
 const blocks=[p(),p(),h(),p(),p(),p(),p(),h(),p(),p(),p(),p(),h(),p(),p()];
 const plan=planInArticle(blocks,IN_ARTICLE_RULES);
 assert.equal(plan.top,2);
});

test('nunca entre un título y su texto, ni partiendo o antecediendo una lista',()=>{
 const blocks=[p(),h(),p(),li(),li(),p()];
 assert.equal(canSplitBefore(blocks,2),false); // justo después del H2
 assert.equal(canSplitBefore(blocks,3),false); // antes de la lista
 assert.equal(canSplitBefore(blocks,4),false); // dentro de la lista
 assert.equal(canSplitBefore(blocks,5),true); // tras la lista, antes de un párrafo
});

test('articulo-medio: tope según el largo, separación mínima y último tramo libre',()=>{
 const blocks:PtBlock[]=[p(),p()];
 for(let s=0;s<10;s++)blocks.push(h(),p(),p(),p(),p(),p());
 const plan=planInArticle(blocks,IN_ARTICLE_RULES);
 assert.ok(plan.top!==null);
 assert.ok(plan.mids.length<=IN_ARTICLE_RULES.maxMid);
 assert.ok(plan.mids.length<=Math.floor(plan.words/IN_ARTICLE_RULES.wordsPerMid));
 for(const m of plan.mids){assert.equal(blocks[m]!.style,'h2');assert.ok(canSplitBefore(blocks,m));}
 const cuts=[plan.top!,...plan.mids];
 for(let i=1;i<cuts.length;i++)assert.ok(cuts[i]!-cuts[i-1]!>=IN_ARTICLE_RULES.gap,'separación');
 assert.ok(blocks.length-cuts.at(-1)!>=IN_ARTICLE_RULES.gap,'el final queda libre');
});

test('splitBlocks conserva todos los bloques y en orden',()=>{
 const blocks=[1,2,3,4,5,6,7];
 const parts=splitBlocks(blocks,[5,2,2,0,99]);
 assert.deepEqual(parts,[[1,2],[3,4,5],[6,7]]);
});

test('páginas de venta, contacto y legales no cargan anuncios',()=>{
 const optIn=['src/pages/blog/[slug]/index.astro','src/pages/blog/index.astro','src/pages/blog/autor/[slug]/index.astro'];
 for(const f of optIn)assert.match(readFileSync(f,'utf8'),/\n\s+ads\n/,f);
 const noAds=['src/pages/index.astro','src/pages/contacto/index.astro','src/pages/404.astro','src/pages/[country]/index.astro',
  'src/pages/[country]/cursos/index.astro','src/themes/globos-classic/components/CourseLanding.astro',
  'src/themes/globos-classic/components/EditorialPage.astro','src/themes/globos-classic/layouts/LandingLayout.astro',
  'src/themes/globos-classic/components/AdsLanding.astro','src/themes/globos-classic/components/CityLanding.astro'];
 for(const f of noAds){const s=readFileSync(f,'utf8');assert.doesNotMatch(s,/AdSlot|\bads\b\s*(?:=|\n)/,f);}
});

test('tarjeta del curso: tras la segunda sección y a dos párrafos o más de cualquier anuncio',async()=>{
 const {planCourseCard}=await import('../src/lib/ads/placement.ts');
 const blocks:PtBlock[]=[p(),p()];
 for(let s=0;s<6;s++)blocks.push(h(),p(),p(),p(),p());
 const plan=planInArticle(blocks,IN_ARTICLE_RULES),cuts=[...(plan.top===null?[]:[plan.top]),...plan.mids];
 const card=planCourseCard(blocks,cuts);
 assert.ok(card!==null);assert.ok(canSplitBefore(blocks,card));assert.ok(!cuts.includes(card));
 for(const cut of cuts){const from=Math.min(cut,card),to=Math.max(cut,card);assert.ok(blocks.slice(from,to).filter(x=>x.style==='normal').length>=2,'lejos del anuncio');}
 assert.ok(card>blocks.map((b,i)=>b.style==='h2'?i:-1).filter(i=>i>=0)[1]!,'después del segundo H2');
 assert.equal(planCourseCard([p(),h(),p(),h(),p()],[]),null); // texto corto
 assert.equal(planCourseCard(blocks,blocks.map((_,i)=>i)),null); // sin hueco limpio, sin tarjeta
});

test('recuadros: las viñetas escritas pasan a lista y las citas normales no cambian',async()=>{
 const {boxQuotes}=await import('../src/lib/ads/placement.ts');
 const q=(text:string):PtBlock=>({_type:'block',_key:text.slice(0,3),style:'blockquote',children:[{_type:'span',text}]});
 const out=boxQuotes([p(),q('En resumen'),q(''),q('- Uno'),q('- Dos'),p(),q('Una cita')]);
 assert.deepEqual(out.map(b=>b._type+(b.style??'')),['blocknormal','recuadro','blocknormal','blockblockquote']);
 const inner=out[1]!.blocks as PtBlock[];
 assert.deepEqual(inner.map(b=>[b.listItem??'',(b.children as {text:string}[])[0]!.text]),[['','En resumen'],['bullet','Uno'],['bullet','Dos']]);
});
