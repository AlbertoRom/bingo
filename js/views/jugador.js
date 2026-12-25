/**
 * Cartón en el móvil. Cada persona tacha tocando los números.
 * A propósito, no marca nada solo, no muestra las bolas y no avisa de línea ni de bingo.
 */

import { STORAGE_KEYS } from '../config.js';
import { getCards } from '../core/cards.js';
import { read, write } from '../core/storage.js';
import { byId, createElement } from '../core/utils.js';
import { keepScreenOn } from '../services/screen.js';

const grid = byId('player-grid');
const clearDialog = byId('clear-dialog');

let storageKey = '';
let marked = new Set();

function toggle(button) {
  const number = Number(button.textContent);
  const isMarked = !marked.has(number);
  if (isMarked) marked.add(number);
  else marked.delete(number);
  button.setAttribute('aria-pressed', String(isMarked));
  write(storageKey, [...marked]);
}

function createCell(number) {
  if (!number) return createElement('i', 'player-card__cell player-card__cell--empty');
  const button = createElement('button', 'player-card__cell', number);
  button.type = 'button';
  button.setAttribute('aria-pressed', String(marked.has(number)));
  return button;
}

function render({ seed, index }) {
  storageKey = `${STORAGE_KEYS.MARKS}-${seed}-${index}`;
  const saved = read(storageKey);
  marked = new Set(Array.isArray(saved) ? saved : []);
  const card = getCards(seed, index + 1)[index];
  grid.replaceChildren(...card.flat().map(createCell));
}

function clearMarks() {
  marked.clear();
  write(storageKey, []);
  grid.querySelectorAll('button').forEach((button) => button.setAttribute('aria-pressed', 'false'));
}

export function startPlayerView(card) {
  document.body.classList.add('is-player');
  byId('view-partida').hidden = true;
  byId('view-jugador').hidden = false;
  render(card);

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    toggle(button);
    keepScreenOn(true);
  });
  byId('clear-marks').addEventListener('click', () => {
    clearDialog.returnValue = '';
    clearDialog.showModal();
  });
  clearDialog.addEventListener('close', () => {
    if (clearDialog.returnValue === 'confirm') clearMarks();
  });
}
