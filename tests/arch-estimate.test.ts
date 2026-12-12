import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archEstimate } from '../src/lib/arch-estimate';
test('presupuesto de racimos completos con margen', () => {
  assert.deepEqual(archEstimate(3,5,15), { clusters:15, base:60, spare:9, total:69 });
  assert.deepEqual(archEstimate(3.1,6,10), { clusters:19, base:76, spare:8, total:84 });
  assert.equal(archEstimate(.5,5,0)?.total,12);
  assert.equal(archEstimate(30,6,20)?.total,864);
  for (const m of [NaN,Infinity,0.4,30.01]) assert.equal(archEstimate(m,5,15),null);
  assert.equal(archEstimate(2,4,10),null);
  assert.equal(archEstimate(2,6,-10),null);
});
