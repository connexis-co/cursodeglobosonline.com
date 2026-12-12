import test from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAMAS, AFILIADOS_ACTIVOS, programaActivo, ruta, elegirEnlace, busquedaAmazon, type Programa } from '../src/lib/afiliados/config.ts';
import { ARTICULOS, PRODUCTOS, itemsDelArticulo } from '../src/lib/afiliados/productos.ts';
import { paisPorZona } from '../src/lib/afiliados/pais-cliente.ts';

/** Corre `fn` con los IDs indicados y deja la configuración real como estaba. */
function conIds(ids: Partial<Record<Programa, string>>, fn: () => void) {
  const antes = Object.fromEntries(Object.entries(PROGRAMAS).map(([k, v]) => [k, v.id]));
  for (const k of Object.keys(PROGRAMAS) as Programa[]) PROGRAMAS[k].id = ids[k] ?? '';
  try {
    fn();
  } finally {
    for (const k of Object.keys(PROGRAMAS) as Programa[]) PROGRAMAS[k].id = antes[k];
  }
}

test('el interruptor general sigue a los IDs, y sin IDs no hay nada que mostrar', () => {
  assert.equal(AFILIADOS_ACTIVOS, (Object.keys(PROGRAMAS) as Programa[]).some(programaActivo));
  conIds({}, () => assert.deepEqual(itemsDelArticulo('arco-de-globos'), []));
});

test('ruta por país: Colombia prefiere Mercado Libre y cae a Amazon; país sin regla va a Amazon.com', () => {
  assert.deepEqual(ruta('CO'), ['ml-co', 'amazon-us']);
  assert.deepEqual(ruta('es'), ['amazon-es']);
  assert.deepEqual(ruta('pe'), ['amazon-us']);
  assert.deepEqual(ruta(''), ['amazon-us']);
});

test('elegirEnlace toma el primer programa con enlace para el país', () => {
  const enlaces = { 'amazon-us': 'https://a', 'ml-co': 'https://m' };
  assert.deepEqual(elegirEnlace(enlaces, 'co'), { programa: 'ml-co', url: 'https://m' });
  assert.deepEqual(elegirEnlace({ 'amazon-us': 'https://a' }, 'co'), { programa: 'amazon-us', url: 'https://a' });
  assert.equal(elegirEnlace({ 'amazon-us': 'https://a' }, 'es'), null);
});

test('búsqueda de Amazon lleva la etiqueta y solo existe con el programa encendido', () => {
  conIds({}, () => assert.equal(busquedaAmazon('amazon-us', 'balloon pump'), null));
  conIds({ 'amazon-us': 'prueba-20' }, () => {
    const url = new URL(busquedaAmazon('amazon-us', 'electric balloon pump')!);
    assert.equal(url.hostname, 'www.amazon.com');
    assert.equal(url.searchParams.get('tag'), 'prueba-20');
    assert.equal(url.searchParams.get('k'), 'electric balloon pump');
    const items = itemsDelArticulo('arco-de-globos');
    assert.equal(items.length, ARTICULOS['arco-de-globos'].length);
    assert.ok(items.every((it) => it.enlaces['amazon-us'] && !it.enlaces['ml-co']));
  });
});

test('Mercado Libre sin ID no publica enlaces aunque haya enlaces pegados', () => {
  conIds({}, () => assert.deepEqual(itemsDelArticulo('globoflexia'), []));
});

test('cada artículo tiene 2–5 productos existentes y sin repetir', () => {
  for (const [slug, ids] of Object.entries(ARTICULOS)) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(ids.length >= 2 && ids.length <= 5, slug);
    assert.equal(new Set(ids).size, ids.length, slug);
    for (const id of ids) assert.ok(id in PRODUCTOS, `${slug}: ${id}`);
  }
});

test('país por zona horaria, sin usar el idioma', () => {
  assert.equal(paisPorZona('America/Bogota'), 'co');
  assert.equal(paisPorZona('Europe/Madrid'), 'es');
  assert.equal(paisPorZona('America/Argentina/Cordoba'), 'ar');
  assert.equal(paisPorZona('Asia/Tokyo'), '');
});
