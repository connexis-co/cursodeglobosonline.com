import {test} from 'node:test';
import assert from 'node:assert/strict';
import {COUNTRIES,formatPrice,localPrice} from '../src/lib/countries';

const country=(code:string)=>COUNTRIES.find(c=>c.code===code)!;
const plain=(s:string)=>s.replace(/\u00a0/g,' ');

test('cada país enseña el total medido en Hotmart con su propio formato',()=>{
 assert.equal(plain(formatPrice(25,country('co'))),'$90.839 COP');
 assert.equal(plain(formatPrice(25,country('mx'))),'$610.16 MXN');
 assert.equal(plain(formatPrice(25,country('pe'))),'S/92 PEN');
 assert.equal(plain(formatPrice(30,country('cl'))),'$37.821 CLP');
 assert.equal(plain(formatPrice(25,country('es'))),'30,25 €');
 assert.equal(plain(formatPrice(25,country('ec'))),'US$25');
 assert.equal(plain(formatPrice(49.99,country('us'))),'US$49,99');
});
test('si la tasa del CMS se mueve más de un 1,5 %, manda la del CMS',()=>{
 const co={...country('co'),usdRate:4000,priceRound:100};
 assert.equal(localPrice(25,co),100000);
});
test('el precio normal local es siempre mayor que el rebajado',()=>{
 for(const c of COUNTRIES)for(const [now,list] of [[25,49.99],[30,59.99],[40,79.99]] as const){
  const ratio=localPrice(now,c)/localPrice(list,c);
  assert.ok(ratio>0.48&&ratio<0.52,`${c.code} ${now}: ${ratio}`);
 }
});
