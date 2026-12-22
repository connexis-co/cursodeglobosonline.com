import { test } from 'node:test';
import assert from 'node:assert/strict';
import { archEstimate } from '../src/lib/arch-estimate';
import { calcularGuirnalda, conReserva, largoSemielipse } from '../src/lib/herramientas/arco';

test('presupuesto de racimos completos con margen', () => {
  assert.deepEqual(archEstimate(3,5,15), { clusters:15, base:60, spare:9, total:69, perColour:69 });
  assert.deepEqual(archEstimate(3.1,6,10), { clusters:19, base:76, spare:8, total:84, perColour:84 });
  assert.equal(archEstimate(.5,5,0)?.total,12);
  assert.equal(archEstimate(30,6,20)?.total,864);
  for (const m of [NaN,Infinity,0.4,30.01]) assert.equal(archEstimate(m,5,15),null);
  assert.equal(archEstimate(2,4,10),null);
  assert.equal(archEstimate(2,6,-10),null);
});

test('reparto por color: la reserva se redondea en cada color', () => {
  assert.deepEqual(archEstimate(3,5,15,2), { clusters:15, base:60, spare:10, total:70, perColour:35 });
  assert.equal(archEstimate(3,5,15,3)?.perColour,23);
  for (const n of [0,7,1.5,NaN]) assert.equal(archEstimate(3,5,15,n),null);
});

test('la reserva no suma un globo de más por el redondeo binario', () => {
  assert.equal(conReserva(100,10),110);
  assert.equal(conReserva(20,15),23);
  for (let n=1;n<=1000;n++) for (const r of [0,10,15,20]) {
    const entero=Math.floor((n*(100+r)+99)/100);
    assert.equal(conReserva(n,r),entero);
  }
});

test('ancho y alto se miden como semielipse', () => {
  assert.equal(largoSemielipse(2.5,2)!.toFixed(2),'5.17');
  assert.equal(largoSemielipse(1.5,2.2)!.toFixed(2),'4.92');
  // Con el alto igual a medio ancho es media circunferencia.
  assert.ok(Math.abs(largoSemielipse(4,2)!-2*Math.PI)<1e-9);
  assert.equal(archEstimate(largoSemielipse(2.5,2)!,5,15)?.total,120);
  assert.equal(archEstimate(largoSemielipse(1.5,2.2)!,5,15)?.total,115);
  for (const [w,h] of [[0,2],[2,0],[NaN,2],[21,2],[2,11]] as const) assert.equal(largoSemielipse(w,h),null);
});

test('guirnalda por densidad, con rango y tamaños que suman el total', () => {
  const g=calcularGuirnalda(2.5,'tupida',15,2)!;
  assert.deepEqual([g.min,g.max,g.cadaColor],[75,115,58]);
  assert.equal(g.tamanos.once+g.tamanos.cinco+g.tamanos.dieciseis,g.max);
  assert.deepEqual([calcularGuirnalda(3,'estandar',0)!.min,calcularGuirnalda(3,'estandar',0)!.max],[60,78]);
  assert.deepEqual([calcularGuirnalda(2,'ligera',15)!.min,calcularGuirnalda(2,'ligera',15)!.max],[30,46]);
  assert.equal(calcularGuirnalda(0.4,'ligera',15),null);
  assert.equal(calcularGuirnalda(3,'ligera',12),null);
});
