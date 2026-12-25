import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCards } from '../js/core/cards.js';

const cards = getCards('PRUEBA', 500);

test('cada fila tiene 5 números', () => {
  for (const card of cards) {
    for (const row of card) assert.equal(row.filter(Boolean).length, 5);
  }
});

test('cada columna tiene de 1 a 3 números, ordenados y de su decena', () => {
  for (const card of cards) {
    for (let column = 0; column < 9; column++) {
      const numbers = card.map((row) => row[column]).filter(Boolean);
      assert.ok(numbers.length >= 1);
      assert.deepEqual(numbers, [...new Set(numbers)].sort((a, b) => a - b));
      for (const n of numbers) assert.equal(n === 90 ? 8 : Math.floor(n / 10), column);
    }
  }
});

test('no hay cartones repetidos', () => {
  assert.equal(new Set(cards.map((card) => card.flat().join())).size, cards.length);
});

test('la misma semilla mantiene los cartones al pedir más', () => {
  assert.deepEqual(getCards('OTRA', 30).slice(0, 5), getCards('OTRA', 5));
});
