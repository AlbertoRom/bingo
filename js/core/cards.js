/**
 * Generador de cartones de bingo de 90 bolas.
 *
 * Cada cartón tiene 3 filas y 9 columnas, con 5 números por fila y de 1 a 3 por columna.
 * Un 0 es una casilla vacía. La misma semilla da siempre los mismos cartones.
 */

const ROWS = 3;
const COLUMNS = 9;
const NUMBERS_PER_ROW = 5;
const EXTRA_NUMBERS = ROWS * NUMBERS_PER_ROW - COLUMNS;

const sets = new Map();

/** Generador pseudoaleatorio (mulberry32) inicializado con un texto (FNV-1a). */
function createRandom(seed) {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

function shuffle(items, random) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/** Números que pueden salir en una columna: 1-9, 10-19… y 80-90. */
function columnNumbers(column) {
  const first = column === 0 ? 1 : column * 10;
  const last = column === COLUMNS - 1 ? 90 : column * 10 + 9;
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

/** Reparte los 15 números: uno por columna y el resto al azar, con 3 como máximo. */
function columnSizes(random) {
  const sizes = Array(COLUMNS).fill(1);
  let pending = EXTRA_NUMBERS;
  while (pending > 0) {
    const column = Math.floor(random() * COLUMNS);
    if (sizes[column] < ROWS) {
      sizes[column]++;
      pending--;
    }
  }
  return sizes;
}

function createCard(random) {
  const sizes = columnSizes(random);
  const freeInRow = Array(ROWS).fill(NUMBERS_PER_ROW);
  const card = Array.from({ length: ROWS }, () => Array(COLUMNS).fill(0));

  for (const column of shuffle([...sizes.keys()], random)) {
    // Primero las filas con más hueco, para que todas acaben con 5 números
    const rows = shuffle([...freeInRow.keys()], random)
      .sort((a, b) => freeInRow[b] - freeInRow[a])
      .slice(0, sizes[column])
      .sort();
    const numbers = shuffle(columnNumbers(column), random)
      .slice(0, sizes[column])
      .sort((a, b) => a - b);

    rows.forEach((row, i) => {
      card[row][column] = numbers[i];
      freeInRow[row]--;
    });
  }
  return card;
}

/** Devuelve los primeros `count` cartones de una semilla, todos distintos. */
export function getCards(seed, count) {
  if (!sets.has(seed)) sets.set(seed, { random: createRandom(seed), cards: [], keys: new Set() });
  const set = sets.get(seed);

  while (set.cards.length < count) {
    const card = createCard(set.random);
    const key = card.flat().join();
    if (!set.keys.has(key)) {
      set.keys.add(key);
      set.cards.push(card);
    }
  }
  return set.cards.slice(0, count);
}
