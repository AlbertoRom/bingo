import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getJoke, isValidPick, pickJokes } from '../js/core/jokes.js';

const balls = Array.from({ length: 90 }, (_, i) => i + 1);
const options = [0, 1, 2, 3, 4];

test('cada bola tiene 5 chascarrillos y ninguno se repite', () => {
  const jokes = balls.flatMap((ball) => options.map((option) => getJoke(ball, option)));
  assert.ok(jokes.every((joke) => typeof joke === 'string' && joke.trim().length > 0));
  assert.equal(new Set(jokes).size, 450);
  assert.ok(balls.every((ball) => getJoke(ball, 5) === undefined));
});

test('cada partida sortea 60 bolas y uno de sus 5 chascarrillos', () => {
  const picks = Array.from({ length: 200 }, pickJokes);
  assert.ok(picks.every((pick) => Object.keys(pick).length === 60 && isValidPick(pick)));
  assert.deepEqual([...new Set(picks.flatMap(Object.values))].sort(), options);
  assert.equal(new Set(picks.flatMap(Object.keys)).size, 90);
});

test('se descartan los sorteos de versiones anteriores', () => {
  for (const pick of [undefined, null, [1, 2, 3], {}, { 1: 9 }]) assert.equal(isValidPick(pick), false);
});
