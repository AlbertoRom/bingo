import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCardHash, parseCardHash } from '../js/core/card-link.js';

test('el enlace de un cartón lleva a ese mismo cartón', () => {
  assert.deepEqual(parseCardHash(createCardHash('ABC23', 6)), { seed: 'ABC23', index: 6 });
});

test('se descartan las direcciones que no son de un cartón', () => {
  for (const hash of ['', '#partida', '#carton-ABC23', '#carton-ABC23-0', '#carton-ABC23-501', '#carton-<b>-1']) {
    assert.equal(parseCardHash(hash), null);
  }
});
