/**
 * Estado de la partida.
 *
 * Todo cambio pasa por `update` (hecho aquí) o `adoptRemote` (llega de otro dispositivo).
 * Ambos guardan y avisan a quien se haya suscrito con `subscribe`.
 */

import {
  CALL, JOKES_PER_GAME, MAX_CARDS, MAX_SECONDS, MIN_SECONDS, STATUS, STORAGE_KEYS, TITLE_LENGTH, TOTAL_BALLS,
} from '../config.js';
import { pickJokeNumbers } from './jokes.js';
import { read, write } from './storage.js';
import { clamp, randomCode } from './utils.js';

const listeners = new Set();

const deviceId = read(STORAGE_KEYS.DEVICE, 'sessionStorage') || randomCode(10);
write(STORAGE_KEYS.DEVICE, deviceId, 'sessionStorage');

let isViewer = false;
let state = pauseIfOwn(normalize(read(STORAGE_KEYS.STATE) ?? {}));

const preferences = {
  perPage: '3',
  color: '207,32,56',
  voice: null, // null: activada solo en quien lleva la partida
  ...read(STORAGE_KEYS.PREFERENCES),
};

/** Números del 1 al 90, sin repetir. */
function toBalls(value) {
  const numbers = Array.isArray(value) ? value.map(Number) : [];
  return [...new Set(numbers)].filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_BALLS);
}

/** Valida datos guardados o recibidos. También entiende los nombres de la primera versión. */
function normalize(raw) {
  const status = raw.status ?? raw.st;
  const jokes = toBalls(raw.jokes);
  const count = clamp(raw.count ?? 20, 1, MAX_CARDS);
  return {
    updatedAt: Number(raw.updatedAt ?? raw.t) || 0,
    host: String(raw.host ?? deviceId),
    seed: String(raw.seed ?? raw.serie ?? randomCode()).slice(0, 10),
    count,
    sent: clamp(raw.sent ?? 0, 0, count), // cartones ya enviados al móvil, por orden
    title: String(raw.title ?? 'Bingo').slice(0, TITLE_LENGTH),
    seconds: clamp(raw.seconds ?? raw.sec ?? 5, MIN_SECONDS, MAX_SECONDS),
    drawn: toBalls(raw.drawn),
    jokes: jokes.length === JOKES_PER_GAME ? jokes : pickJokeNumbers(), // bolas con chascarrillo
    call: Object.values(CALL).includes(raw.call) ? raw.call : null, // lo último que han cantado
    status: Object.values(STATUS).includes(status) ? status : STATUS.IDLE,
  };
}

/** Al recargar se pierde el temporizador, así que una partida propia en marcha queda parada. */
function pauseIfOwn(next) {
  const interrupted = next.host === deviceId && next.status === STATUS.RUNNING;
  return interrupted ? { ...next, status: STATUS.PAUSED } : next;
}

function publish(isLocal) {
  write(STORAGE_KEYS.STATE, state);
  listeners.forEach((listener) => listener({ isLocal }));
}

export const getState = () => state;
export const getPreferences = () => preferences;
export const isFollowing = () => isViewer;

/** Indica si las bolas se sacan desde este dispositivo. */
export const isHost = () => !isViewer && state.host === deviceId;

export function subscribe(listener) {
  listeners.add(listener);
}

export function update(changes) {
  state = {
    ...state,
    ...changes,
    host: deviceId,
    updatedAt: Math.max(Date.now(), state.updatedAt + 1),
  };
  publish(true);
}

/** Acepta el estado de otro dispositivo solo si es más reciente. */
export function adoptRemote(raw) {
  const remote = normalize(raw);
  if (remote.updatedAt <= state.updatedAt) return;
  state = pauseIfOwn(remote);
  publish(false);
}

/** Pasa a solo ver: descarta la partida local y espera la compartida. */
export function becomeViewer() {
  isViewer = true;
  state = normalize({ seed: state.seed, host: '' });
  listeners.forEach((listener) => listener({ isLocal: false }));
}

export function setPreference(name, value) {
  preferences[name] = value;
  write(STORAGE_KEYS.PREFERENCES, preferences);
}
