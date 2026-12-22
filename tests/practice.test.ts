import assert from 'node:assert/strict';
import test from 'node:test';
import { practiceFor } from '../src/lib/practica';
import { originalPhoto, publicPhoto } from '../src/lib/seo-images';

test('solo presenta una guía publicada y su foto pública', () => {
  const id = 'tipos-y-tamanos-de-globos';
  assert.equal(practiceFor(id, new Set()), undefined);
  const note = practiceFor(id, new Set(['calibrador-de-globos']));
  assert.ok(note?.photo);
  const alias = publicPhoto(note.photo.src);
  assert.match(alias, /^\/fotos\/calibrador-de-globos\./);
  assert.equal(originalPhoto(alias), note.photo.src);
  assert.equal(publicPhoto('https://otro.example' + note.photo.src), 'https://otro.example' + note.photo.src);
  assert.equal(originalPhoto('/fotos/otro.jpg'), undefined);
  assert.equal(originalPhoto('/fotos/../config'), undefined);
});
