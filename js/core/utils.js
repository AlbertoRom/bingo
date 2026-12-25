/** Funciones pequeñas sin relación con el bingo. */

const CODE_ALPHABET = 'ABCDEFGHJKMNPQRTUVWXYZ2346789';

export const byId = (id) => document.getElementById(id);

/** Redondea y limita un valor entre un mínimo y un máximo. */
export function clamp(value, min, max) {
  const number = Math.round(Number(value)) || min;
  return Math.min(max, Math.max(min, number));
}

/** Entero aleatorio uniforme entre 0 y max - 1. */
export function randomInt(max) {
  const range = 2 ** 32;
  const limit = range - (range % max);
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer); while (buffer[0] >= limit);
  return buffer[0] % max;
}

export function randomCode(length = 5) {
  return Array.from({ length }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('');
}

/** Crea un elemento con su clase y su texto. */
export function createElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

export const pluralCards = (count) => `${count} ${count === 1 ? 'cartón' : 'cartones'}`;
