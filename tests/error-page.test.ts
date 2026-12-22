import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {buildOrLast} from '../src/lib/cms/fallback';
import {publicCacheEligible} from '../src/lib/public-cache';

test('hay página 500 propia y no depende del CMS',async()=>{
 // Sin ella «/500» encaja en /[country]/ y un fallo de base sale como 404 en todo el sitio.
 const page=await readFile('src/pages/500.astro','utf8');
 assert.match(page,/Astro\.response\.status = 500/);
 assert.doesNotMatch(page,/^import /m);
 const worker=await readFile('src/worker-production.ts','utf8');
 assert.match(worker,/status:503/);assert.match(worker,/Retry-After/);
});
test('el 404 de un recurso compilado nunca entra en la caché compartida',()=>{
 assert.equal(publicCacheEligible(new Request('https://cursodeglobosonline.com/_astro/viejo.css')),false);
 assert.equal(publicCacheEligible(new Request('https://cursodeglobosonline.com/co/')),true);
});
test('si la base falla se sirve la última copia buena; sin copia, el error sale',async()=>{
 const down=async():Promise<string>=>{throw Error('D1 overloaded');};let stale=0;
 assert.equal(await buildOrLast(async()=>'nuevo',async()=>'copia',()=>stale++),'nuevo');
 assert.equal(stale,0);
 assert.equal(await buildOrLast(down,async()=>'copia',()=>stale++),'copia');
 assert.equal(stale,1);
 await assert.rejects(buildOrLast(down,async()=>null,()=>stale++),/D1 overloaded/);
 await assert.rejects(buildOrLast(down,async()=>{throw Error('KV');},()=>stale++),/D1 overloaded/);
});
