import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('llms-full quita las etiquetas aunque al borrar una aparezca otra',()=>{
 // llms.ts lee el CMS al importarse; se prueba la función tal como está escrita.
 const source=readFileSync('src/lib/llms.ts','utf8');
 const body=/export function stripTags\(text: string\): string \{\n([\s\S]*?)\n\}/.exec(source)?.[1];
 assert.ok(body);
 const stripTags=new Function('text',body.replace('let previous: string;','let previous;')) as (text:string)=>string;
 assert.equal(stripTags('Infla <b>dos</b> globos'),'Infla dos globos');
 assert.doesNotMatch(stripTags('<scr<b>ipt>alert(1)</scr</b>ipt>'),/<\/?script/i);
 assert.equal(stripTags('Arcos de menos de 3 m: a < b'),'Arcos de menos de 3 m: a < b');
});
