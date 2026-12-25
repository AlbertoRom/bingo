/** Dirección de un cartón para el móvil: #carton-SEMILLA-POSICIÓN */

import { MAX_CARDS } from '../config.js';

const PATTERN = /^#carton-([A-Za-z0-9]{5,10})-(\d{1,3})$/;

export const createCardHash = (seed, index) => `#carton-${seed}-${index + 1}`;

/** Devuelve { seed, index } o null si la dirección no es la de un cartón. */
export function parseCardHash(hash) {
  const match = PATTERN.exec(hash);
  if (!match) return null;
  const position = Number(match[2]);
  return position >= 1 && position <= MAX_CARDS ? { seed: match[1], index: position - 1 } : null;
}
