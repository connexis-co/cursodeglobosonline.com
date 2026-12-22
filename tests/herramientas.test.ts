import { test } from 'node:test';
import assert from 'node:assert/strict';
import { leerNumero, num } from '../src/lib/herramientas/numero';
import { MEDIDAS, PAPELES, aCm, bloque, contorno, convertir, cuantasHojas, hojaSvg, hojas, medidaCercana, trazo, type Papel } from '../src/lib/herramientas/calibrador';
import { EJEMPLO, ENVASES, FUENTES, GLOBOS, calcularHelio, fraseEnvases, globosPorEnvase, otroCilindro } from '../src/lib/herramientas/helio';

const envase = (id: string) => ENVASES.find((e) => e.id === id)!;
const globo = (id: string) => GLOBOS.find((g) => g.id === id)!;

test('lee números con coma o punto y rechaza el resto', () => {
  assert.equal(leerNumero(' 25,4 '), 25.4);
  assert.equal(leerNumero('10.5'), 10.5);
  for (const t of ['', '-3', '1e3', '1,2,3', 'diez', '1.000,5']) assert.ok(Number.isNaN(leerNumero(t)), t);
  assert.equal(num(25.4), '25,4');
  assert.equal(num(20), '20');
});

test('conversor: pulgadas, centímetros y contorno', () => {
  assert.equal(aCm(10).toFixed(1), '25.4');
  assert.equal(contorno(aCm(10)).toFixed(1), '79.8');
  assert.equal(contorno(aCm(12)).toFixed(1), '95.8');
  const c = convertir(80, 'contorno')!;
  assert.deepEqual([c.cm.toFixed(1), c.pulgadas.toFixed(1)], ['25.5', '10.0']);
  assert.equal(convertir(88, 'contorno')!.pulgadas.toFixed(1), '11.0');
  for (const v of [1.9, 40.1, NaN]) assert.equal(convertir(v, 'pulgadas'), null);
  assert.equal(medidaCercana(25).pulgadas, 10);
});

test('la plantilla mide lo que dice y cabe en la hoja', () => {
  const diametros = [...MEDIDAS.map((m) => aCm(m.pulgadas) * 10)];
  for (let d = 80; d <= 360; d++) diametros.push(d);
  for (const papel of Object.keys(PAPELES) as Papel[]) {
    const { ancho, alto } = PAPELES[papel];
    const [w, h] = PAPELES[papel].pagina.split(' ').map(parseFloat) as [number, number];
    assert.ok(ancho < w - 20 && alto < h - 20);
    for (const d of diametros) {
      const lista = hojas(d, papel)!;
      const r = d / 2;
      assert.ok([1, 2, 4].includes(lista.length), String(d));
      for (const hoja of lista) {
        // Todos los extremos del trazo quedan dentro del papel y a un radio del centro.
        const izq = hoja.columnas === 1 || !hoja.columna ? hoja.cx - r : hoja.cx;
        const der = hoja.columnas === 1 || hoja.columna ? hoja.cx + r : hoja.cx;
        const arr = hoja.filas === 1 || !hoja.fila ? hoja.cy - r : hoja.cy;
        const aba = hoja.filas === 1 || hoja.fila ? hoja.cy + r : hoja.cy;
        assert.ok(izq >= 0 && der <= ancho && arr >= 0 && aba <= alto, `${papel} ${d} hoja ${hoja.numero}`);
        if (hoja.columnas === 1) assert.ok(aba <= alto - 62, `${papel} ${d}: el círculo pisa las reglas`);
        else {
          const b = bloque(hoja);
          for (const [x, y] of [[b.x, b.y], [b.x + 50, b.y], [b.x, b.y + 100], [b.x + 50, b.y + 100]] as const) {
            assert.ok(Math.hypot(x - hoja.cx, y - hoja.cy) < r, `${papel} ${d}: el bloque sale del círculo`);
          }
        }
      }
    }
  }
  assert.equal(hojas(79, 'a4'), null);
  assert.equal(hojas(361, 'a4'), null);
});

test('hojas por medida y dibujo en milímetros', () => {
  const cuenta = MEDIDAS.map((m) => cuantasHojas(aCm(m.pulgadas) * 10, 'carta'));
  assert.deepEqual(cuenta, [1, 1, 1, 2, 2, 2, 4, 4, 4]);
  assert.equal(cuantasHojas(279.4, 'a4'), 4);
  const [izquierda, derecha] = hojas(254, 'a4')!;
  const svg = hojaSvg(izquierda!);
  assert.match(svg, /width="189mm" height="275mm" viewBox="0 0 189 275"/);
  assert.equal(trazo(izquierda!), 'M181 10.5A127 127 0 0 0 181 264.5');
  assert.equal(trazo(derecha!), 'M0.5 10.5A127 127 0 0 1 0.5 264.5');
  assert.match(svg, />A<\/text>/);
  assert.match(hojaSvg(derecha!), />A<\/text>/);
  assert.doesNotMatch(svg, /NaN|undefined/);
});

test('helio: casos de la especificación', () => {
  const r = calcularHelio(EJEMPLO, 10, envase('jumbo'))!;
  assert.deepEqual([r.pies3.toFixed(2), Math.round(r.litros), r.envases, r.globos], ['17.01', 482, 2, 30]);
  assert.equal(calcularHelio(EJEMPLO, 10, envase('c6'))!.envases, 1);
  assert.equal(calcularHelio({ l11: 50 }, 10, envase('jumbo'))!.envases, 3);
  assert.equal(calcularHelio({ l9: 30 }, 0, envase('mediano'))!.envases, 1);
  assert.equal(calcularHelio({ l9: 30 }, 10, envase('mediano'))!.envases, 2);
  assert.equal(calcularHelio({ l11: 100, l36: 2 }, 10, envase('c6'))!.pies3.toFixed(2), '72.60');
  assert.equal(calcularHelio({ l11: 423 }, 0, envase('c6'))!.envases, 1);
  assert.equal(calcularHelio({ l11: 424 }, 0, envase('c6'))!.envases, 2);
  for (const mal of [{}, { l11: 0 }, { l11: -1 }, { l11: 1.5 }, { l11: 2001 }, { nada: 3 }, { l11: NaN }]) {
    assert.equal(calcularHelio(mal as Record<string, number>, 10, envase('jumbo')), null);
  }
  assert.equal(calcularHelio({ l11: 5 }, 12, envase('jumbo')), null);
});

test('el rendimiento reproduce lo que promete el fabricante', () => {
  assert.equal(globosPorEnvase(envase('jumbo'), globo('l9')), 50);
  assert.equal(globosPorEnvase(envase('jumbo'), globo('l11')), 25);
  assert.equal(globosPorEnvase(envase('mediano'), globo('l9')), 30);
  assert.equal(globosPorEnvase(envase('mini'), globo('l11')), 9);
  assert.equal(globosPorEnvase(envase('c7'), globo('l11')), 494);
});

test('frases del envase y cilindro libre', () => {
  const jumbo = envase('jumbo');
  assert.equal(fraseEnvases(calcularHelio(EJEMPLO, 10, jumbo)!, jumbo).titulo, '2 tanques desechables jumbo');
  const k = envase('c6');
  assert.deepEqual(fraseEnvases(calcularHelio(EJEMPLO, 10, k)!, k), { titulo: '1 cilindro K de 6 m³', detalle: 'Gastas cerca del 8 % del cilindro.' });
  assert.equal(fraseEnvases(calcularHelio({ l11: 424 }, 0, k)!, k).titulo, '2 cilindros K de 6 m³');
  assert.equal(otroCilindro(4)!.nombre, 'Cilindro de 4 m³');
  for (const m of [0, 21, NaN]) assert.equal(otroCilindro(m), null);
  for (const x of [...GLOBOS, ...ENVASES]) assert.ok(FUENTES[x.fuente].url.startsWith('https://'));
});
