/** Reglas y acciones de la partida: sacar bolas, parar, continuar, terminar y reiniciar. */

import { MAX_VOICE_WAIT, STATUS, TOTAL_BALLS } from '../config.js';
import { keepScreenOn } from '../services/screen.js';
import { isSpeaking } from '../services/voice.js';
import { pickJokeNumbers } from './jokes.js';
import { getState, isHost, subscribe, update } from './state.js';
import { randomInt } from './utils.js';

let timer = null;

function clearTimer() {
  clearTimeout(timer);
  timer = null;
}

function scheduleNextBall() {
  clearTimer();
  const dueAt = Date.now() + getState().seconds * 1000;
  const drawWhenReady = () => {
    // Deja terminar el chascarrillo antes de sacar otra bola
    if (isSpeaking() && Date.now() < dueAt + MAX_VOICE_WAIT) {
      timer = setTimeout(drawWhenReady, 150);
      return;
    }
    if (isHost() && getState().status === STATUS.RUNNING) drawBall(STATUS.RUNNING);
  };
  timer = setTimeout(drawWhenReady, getState().seconds * 1000);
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
    call: null,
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
  update({ status: STATUS.RUNNING, call: null });
  scheduleNextBall();
}

export function drawManually() {
  drawBall(STATUS.PAUSED);
}

/** Alguien canta línea o bingo: para la partida, sin comprobar nada. */
export function callOut(call) {
  update({ status: STATUS.PAUSED, call });
}

export function finish() {
  update({ status: STATUS.FINISHED, call: null });
}

export function reset() {
  update({ drawn: [], status: STATUS.IDLE, call: null, jokes: pickJokeNumbers() });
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
