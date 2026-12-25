/** Valores fijos de la aplicación. */

export const TOTAL_BALLS = 90;
export const MAX_CARDS = 500;
export const MIN_SECONDS = 3;
export const MAX_SECONDS = 15;
export const TITLE_LENGTH = 32;
export const DEFAULT_TITLE = 'Bingo';

/** Dirección de esta página en Claude, para los enlaces de los cartones. */
export const CLAUDE_URL = 'https://claude.ai/artifact/CY9RPZS5Hp4D7J7ZPw84hF';

/** Cartones que se muestran al principio y los que añade «Ver más». */
export const PREVIEW_CARDS = 12;
export const PREVIEW_STEP = 24;

/** Estados posibles de una partida. */
export const STATUS = Object.freeze({
  IDLE: 'idle',
  RUNNING: 'run',
  PAUSED: 'pause',
  FINISHED: 'end',
});

/** Lo que puede cantar un jugador. Las dos cosas paran la partida. */
export const CALL = Object.freeze({
  LINE: 'linea',
  BINGO: 'bingo',
});

/** Bolas con chascarrillo en cada partida, y espera máxima a que la voz termine. */
export const JOKES_PER_GAME = 60;
export const MAX_VOICE_WAIT = 6000;

export const STORAGE_KEYS = Object.freeze({
  DEVICE: 'bingo-dev',
  STATE: 'bingo-state',
  PREFERENCES: 'bingo-prefs',
  MARKS: 'bingo-marks',
});
