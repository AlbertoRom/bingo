/** Reglas y acciones de la partida: sacar bolas, parar, continuar, terminar y reiniciar. */

import { STATUS, TOTAL_BALLS } from '../config.js';
import { getState, isHost, subscribe, update } from './state.js';
import { randomInt } from './utils.js';

let timer = null;
let wakeLock = null;

function clearTimer() {
  clearTimeout(timer);
  timer = null;
}

function scheduleNextBall() {
  clearTimer();
  timer = setTimeout(() => {
    if (isHost() && getState().status === STATUS.RUNNING) drawBall(STATUS.RUNNING);
  }, getState().seconds * 1000);
}

/** Evita que la pantalla se apague durante la partida, si el navegador lo permite. */
async function keepScreenOn(enabled) {
  try {
    if (enabled) {
      wakeLock ??= await navigator.wakeLock.request('screen');
    } else {
      await wakeLock?.release();
      wakeLock = null;
    }
  } catch {
    // No disponible en este navegador
  }
}

function drawBall(status) {
  const { drawn } = getState();
  const remaining = Array.from({ length: TOTAL_BALLS }, (_, i) => i + 1)
    .filter((number) => !drawn.includes(number));
  if (!remaining.length) return;

  const isLast = remaining.length === 1;
  update({
    drawn: [...drawn, remaining[randomInt(remaining.length)]],
    status: isLast ? STATUS.PAUSED : status,
  });
  if (!isLast && status === STATUS.RUNNING) scheduleNextBall();
}

export function start() {
  keepScreenOn(true);
  drawBall(STATUS.RUNNING);
}

export function pause() {
  update({ status: STATUS.PAUSED });
}

export function resume() {
  if (getState().drawn.length >= TOTAL_BALLS) return;
  keepScreenOn(true);
  update({ status: STATUS.RUNNING });
  scheduleNextBall();
}

export function drawManually() {
  drawBall(STATUS.PAUSED);
}

export function finish() {
  update({ status: STATUS.FINISHED });
}

export function reset() {
  update({ drawn: [], status: STATUS.IDLE });
}

/** Pasa a llevar la partida desde este dispositivo. */
export function takeControl() {
  const { status } = getState();
  update({ status: status === STATUS.RUNNING ? STATUS.PAUSED : status });
}

// El temporizador solo vive mientras la partida está en marcha en este dispositivo
subscribe(() => {
  if (isHost() && getState().status === STATUS.RUNNING) return;
  clearTimer();
  keepScreenOn(false);
});
