import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import {ratingsPost, type RatingsEnv} from '../src/lib/ratings-api.ts';
import {voteApiPath, type RatingKind, RATEABLE_COURSES} from '../src/lib/ratings-config.ts';

test('el curso de decoración y las nuevas fichas usan EmDash y se conserva la identidad de Pages',()=>{
 for (const slug of RATEABLE_COURSES) assert.equal(voteApiPath('courses',slug),'/api/ratings');
 for (const slug of ['curso-de-decoracion-con-globos','curso-futuro']) assert.equal(voteApiPath('courses',slug),'/api/course-ratings');
 assert.equal(voteApiPath('blog','id'),'/api/blog-ratings');
});
test('votos en tablas aisladas, con edición, límite y control de publicación',async t=>{
 const db=new DatabaseSync(':memory:');
 t.after(()=>db.close());
 for (const file of ['0001_course_votes','0002_blog_votes']) db.exec(readFileSync('migrations/'+file+'.sql','utf8'));
 for(const tabla of ['ec_blog','ec_courses']) db.exec('CREATE TABLE '+tabla+'(id text,slug text,status text,locale text,deleted_at text)');
 const mock={prepare(sql:string){const stmt=db.prepare(sql);return {bind(...args:string[]){
  const params=Object.fromEntries(args.map((value,i)=>['?'+(i+1),value]));
  return {first:async()=>stmt.get(params),all:async()=>({results:stmt.all(params)}),run:async()=>({meta:stmt.run(params)})};
 }}}};
 const env={DB:mock,RATINGS_DB:mock,GLOBOS_ENVIRONMENT:'production',RATING_SALT:randomUUID()} as unknown as RatingsEnv;
 Object.defineProperty(globalThis,'caches',{configurable:true,value:{default:{delete:async()=>true}}});
 t.after(()=>{Reflect.deleteProperty(globalThis,'caches')});
 const post='01M3ZTNW3GZG2RA77W4QC07SNQ',course='curso-de-decoracion-con-globos';
 const origin='https://cursodeglobosonline.com';
 async function vote(kind:RatingKind,id:string,voter:string,rating:number){
  const request=new Request(origin+voteApiPath(kind,id),{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({[kind==='blog'?'post':'course']:id,rating,voter})});
  return ratingsPost({env,kind,request,waitUntil:()=>{}});
 }
 for(const [kind,id] of [['courses',course],['blog',post]] as const){
  const table='ec_'+kind;
  db.prepare('INSERT INTO '+table+' VALUES(?,?,?, ?,NULL)').run(id,id,'scheduled','es');
  const voter=randomUUID();
  assert.equal((await vote(kind,id,voter,4)).status,400);
  db.exec("UPDATE "+table+" SET status='published'");
  assert.equal((await vote(kind,id,voter,5)).status,200);
  const result=await (await vote(kind,id,voter,3)).json() as {average:number;count:number};
  assert.equal(result.count,1);assert.equal(result.average,3);
  for(const status of [200,200,429]) assert.equal((await vote(kind,id,randomUUID(),4)).status,status);
  db.exec("UPDATE "+table+" SET deleted_at='2026-12-12'");
  assert.equal((await vote(kind,id,voter,4)).status,400);
 }
 assert.deepEqual(await (await vote('courses',RATEABLE_COURSES[0],randomUUID(),5)).json(),{error:'legacy_course'});
});
