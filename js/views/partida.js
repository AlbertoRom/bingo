/** Sección «Partida»: pinta el estado y conecta los botones con las acciones. */

import { DEFAULT_TITLE, NICKNAMES, STATUS, TOTAL_BALLS } from '../config.js';
import * as game from '../core/game.js';
import {
  getPreferences, getState, isFollowing, isHost, setPreference, subscribe, update,
} from '../core/state.js';
import { byId, createElement } from '../core/utils.js';
import { getSyncStatus } from '../services/sync.js';
import { isVoiceSupported, sayNumber, stopVoice } from '../services/voice.js';

const elements = {
  title: byId('page-title'),
  winner: byId('winner'),
  ball: byId('ball'),
  number: byId('ball-number'),
  status: byId('draw-status'),
  progress: byId('progress'),
  progressFill: byId('progress-fill'),
  actions: byId('game-actions'),
  recent: byId('recent'),
  board: byId('board'),
  secondsField: byId('seconds-field'),
  seconds: byId('seconds'),
  voiceField: byId('voice-field'),
  voice: byId('voice'),
  syncMessage: byId('sync-message'),
  winnerDialog: byId('winner-dialog'),
  newGameDialog: byId('new-game-dialog'),
};

const actions = {
  start: game.start,
  pause: game.pause,
  resume: game.resume,
  draw: game.drawManually,
  takeControl: game.takeControl,
  giveWinner: () => openDialog(elements.winnerDialog),
  newGame: () => (getState().status === STATUS.FINISHED ? game.reset() : openDialog(elements.newGameDialog)),
  fullscreen: toggleFullscreen,
};

let ballsShown = getState().drawn.length;
let currentButtons = '';
let currentProgress = '';

function openDialog(dialog) {
  dialog.returnValue = '';
  dialog.showModal();
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    // El navegador no lo permite
  }
}

/** Botones de cada momento de la partida: [acción, texto, principal]. */
function getButtons() {
  if (isFollowing()) return [];
  if (!isHost()) return [['takeControl', 'Llevar la partida desde aquí']];

  const { status, drawn } = getState();
  const hasBalls = drawn.length < TOTAL_BALLS;
  switch (status) {
    case STATUS.RUNNING:
      return [['pause', 'Parar', true]];
    case STATUS.PAUSED:
      return hasBalls
        ? [['resume', 'Continuar', true], ['giveWinner', 'Dar ganador'], ['draw', 'Sacar una bola'], ['newGame', 'Nueva partida']]
        : [['giveWinner', 'Dar ganador', true], ['newGame', 'Nueva partida']];
    case STATUS.FINISHED:
      return [['newGame', 'Nueva partida', true]];
    default:
      return [['start', 'Empezar', true], ['draw', 'Sacar bola a mano']];
  }
}

function renderButtons() {
  const buttons = getButtons();
  const key = JSON.stringify(buttons);
  if (key === currentButtons) return;
  currentButtons = key;

  const hadFocus = elements.actions.contains(document.activeElement);
  elements.actions.replaceChildren(...buttons.map(([action, text, isPrimary]) => {
    const button = createElement('button', isPrimary ? 'button button--primary' : 'button', text);
    button.type = 'button';
    button.dataset.action = action;
    return button;
  }));
  if (hadFocus) elements.actions.querySelector('button')?.focus();
}

function getStatusText({ drawn, status }) {
  if (!drawn.length) return isHost() ? 'Las 90 bolas están en el bombo' : 'Esperando la primera bola';

  const nickname = NICKNAMES[drawn.at(-1)];
  let text = `Bola ${drawn.length} de ${TOTAL_BALLS}`;
  if (nickname) text += `: ${nickname}`;
  if (status === STATUS.PAUSED) text += drawn.length === TOTAL_BALLS ? '. No quedan más' : '. Partida parada';
  return text;
}

function renderBall({ drawn }) {
  const last = drawn.at(-1);
  elements.number.textContent = last ?? '?';

  if (drawn.length === ballsShown + 1) {
    elements.ball.classList.remove('ball--new');
    void elements.ball.offsetWidth; // reinicia la animación
    elements.ball.classList.add('ball--new');
    if (elements.voice.checked) sayNumber(last);
  }
  ballsShown = drawn.length;
}

function renderBoard({ drawn }) {
  const last = drawn.at(-1);
  [...elements.board.children].forEach((cell, index) => {
    cell.classList.toggle('board__number--drawn', drawn.includes(index + 1));
    cell.classList.toggle('board__number--last', index + 1 === last);
  });
  elements.recent.hidden = !drawn.length;
  elements.recent.replaceChildren(
    ...drawn.slice(-6, -1).reverse().map((number) => createElement('i', 'recent__ball', number)),
  );
}

function renderProgress({ drawn, status, seconds }) {
  elements.progress.hidden = !drawn.length;
  const key = status === STATUS.RUNNING ? String(drawn.length) : '';
  if (key === currentProgress) return;
  currentProgress = key;

  elements.progressFill.style.animation = 'none';
  void elements.progressFill.offsetWidth; // reinicia la animación
  if (key) elements.progressFill.style.animation = `progress-fill ${seconds}s linear forwards`;
}

function renderOptions({ seconds }) {
  elements.secondsField.hidden = !isHost();
  elements.seconds.value = seconds;
  elements.voiceField.hidden = !isVoiceSupported();
  elements.voice.checked = getPreferences().voice ?? isHost();
}

function getSyncText() {
  const { isConnected, hasError } = getSyncStatus();
  if (!isConnected) return '';
  if (hasError) return 'No se ha podido enviar la última bola a quienes siguen la partida. Se reintenta con la siguiente.';
  return isHost() ? '' : 'Estás siguiendo la partida en directo.';
}

export function renderSyncMessage() {
  const text = getSyncText();
  elements.syncMessage.textContent = text;
  elements.syncMessage.hidden = !text;
}

function render() {
  const state = getState();
  elements.title.textContent = state.title || DEFAULT_TITLE;
  elements.status.textContent = getStatusText(state);
  elements.winner.hidden = state.status !== STATUS.FINISHED;
  renderOptions(state);
  renderBall(state);
  renderBoard(state);
  renderProgress(state);
  renderButtons();
  renderSyncMessage();
}

/** Barra espaciadora: empezar, parar o continuar. */
function handleSpace(event) {
  const isBusy = event.target.closest?.('button, a, input, select, dialog');
  if (event.code !== 'Space' || isBusy || byId('view-partida').hidden || !isHost()) return;
  const action = {
    [STATUS.IDLE]: game.start,
    [STATUS.RUNNING]: game.pause,
    [STATUS.PAUSED]: game.resume,
  }[getState().status];
  event.preventDefault();
  action?.();
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (button) actions[button.dataset.action]();
  });
  document.addEventListener('keydown', handleSpace);

  elements.seconds.addEventListener('change', () => update({ seconds: Number(elements.seconds.value) }));
  elements.voice.addEventListener('change', () => {
    setPreference('voice', elements.voice.checked);
    if (!elements.voice.checked) stopVoice();
  });

  elements.winnerDialog.addEventListener('close', () => {
    if (elements.winnerDialog.returnValue !== 'confirm') return;
    game.finish();
    window.scrollTo({ top: 0 });
  });
  elements.newGameDialog.addEventListener('close', () => {
    if (elements.newGameDialog.returnValue === 'confirm') game.reset();
  });
}

export function startPartidaView() {
  elements.board.append(
    ...Array.from({ length: TOTAL_BALLS }, (_, i) => createElement('i', 'board__number', i + 1)),
  );
  bindEvents();
  subscribe(render);
  render();
}
