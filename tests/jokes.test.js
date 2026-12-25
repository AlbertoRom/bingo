import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getJoke, pickJokeNumbers } from '../js/core/jokes.js';

test('hay un chascarrillo distinto para cada bola', () => {
  const jokes = Array.from({ length: 90 }, (_, i) => getJoke(i + 1));
  assert.ok(jokes.every((joke) => typeof joke === 'string' && joke.length > 0));
  assert.equal(new Set(jokes).size, 90);
  assert.equal(getJoke(91), undefined);
});

test('cada partida elige 45 bolas distintas', () => {
  const picks = Array.from({ length: 50 }, pickJokeNumbers);
  for (const numbers of picks) {
    assert.equal(new Set(numbers).size, 45);
    assert.ok(numbers.every((n) => n >= 1 && n <= 90));
  }
  assert.equal(new Set(picks.map((numbers) => numbers.sort((a, b) => a - b).join())).size, 50);
});
