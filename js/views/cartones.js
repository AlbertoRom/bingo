/** Sección «Cartones»: formulario, vista previa y descarga del PDF. */

import { DEFAULT_TITLE, MAX_CARDS, PREVIEW_CARDS, PREVIEW_STEP } from '../config.js';
import { getCards } from '../core/cards.js';
import { getPreferences, getState, isHost, setPreference, subscribe, update } from '../core/state.js';
import { byId, clamp, createElement, pluralCards, randomCode } from '../core/utils.js';
import { saveFile } from '../services/download.js';
import { createCardsPdf, isPdfReady } from '../services/pdf.js';
import { openSendDialog, startSendDialog } from './enviar.js';

const FILENAME = 'cartones-bingo.pdf';

const elements = {
  form: byId('cards-form'),
  title: byId('card-title'),
  count: byId('card-count'),
  perPage: byId('cards-per-page'),
  color: byId('card-color'),
  download: byId('download-pdf'),
  message: byId('pdf-message'),
  heading: byId('cards-heading'),
  sentNote: byId('sent-note'),
  grid: byId('cards-grid'),
  newCards: byId('new-cards'),
  sendCards: byId('send-cards'),
  moreCards: byId('more-cards'),
};

let visibleCards = PREVIEW_CARDS;
let currentPreview = '';

function createCardElement(card, title, isSent) {
  const element = createElement('article', isSent ? 'card card--sent' : 'card');
  const grid = createElement('div', 'card__grid');
  grid.append(...card.flat().map((number) => (
    createElement('i', number ? 'card__cell' : 'card__cell card__cell--empty', number || '')
  )));
  element.append(createElement('p', 'card__title', title || DEFAULT_TITLE), grid);
  return element;
}

function renderForm({ title, count }) {
  // No se cambia el campo en el que se está escribiendo
  if (document.activeElement !== elements.title) elements.title.value = title;
  if (document.activeElement !== elements.count) elements.count.value = count;
  [elements.title, elements.count, elements.newCards, elements.sendCards].forEach((control) => { control.disabled = !isHost(); });
}

function getSentText({ sent, count }) {
  if (!sent) return '';
  const pending = count - sent;
  return `${pluralCards(sent)} para el móvil. ${pending ? `El PDF lleva los demás: ${pending}.` : 'No queda ninguno para imprimir.'}`;
}

function renderPreview({ seed, count, sent, title }) {
  const key = JSON.stringify([seed, count, sent, title, visibleCards]);
  if (key === currentPreview) return;
  currentPreview = key;

  const cards = getCards(seed, Math.min(visibleCards, count));
  elements.heading.textContent = pluralCards(count);
  elements.sentNote.textContent = getSentText({ sent, count });
  elements.sentNote.hidden = !sent;
  elements.grid.replaceChildren(...cards.map((card, index) => createCardElement(card, title, index < sent)));
  elements.moreCards.hidden = cards.length >= count;
}

function render() {
  renderForm(getState());
  renderPreview(getState());
}

async function downloadPdf() {
  if (!isPdfReady()) return 'No se ha cargado el generador de PDF. Recarga la página con conexión.';

  const { seed, count, sent, title } = getState();
  // Los enviados al móvil no se imprimen, para que nadie repita cartón
  const cards = getCards(seed, count).slice(sent);
  if (!cards.length) return 'Todos los cartones están enviados al móvil. Sube «Cuántos cartones» para imprimir más.';

  const { color, perPage } = getPreferences();
  try {
    const pdf = createCardsPdf(cards, {
      title,
      color: color.split(',').map(Number),
      perPage: Number(perPage),
    });
    return {
      saved: `PDF listo con ${pluralCards(cards.length)}. Imprímelo en A4 al 100 %.`,
      declined: 'Descarga cancelada.',
      unavailable: 'La descarga no está disponible en esta vista. Abre la página en claude.ai con tu sesión iniciada.',
    }[await saveFile(FILENAME, pdf)];
  } catch {
    return 'No se ha podido guardar el PDF. Vuelve a intentarlo.';
  }
}

async function handleSubmit(event) {
  event.preventDefault();
  document.activeElement?.blur(); // aplica el campo que se estaba editando
  elements.download.disabled = true;
  elements.message.textContent = 'Preparando el PDF…';
  elements.message.textContent = await downloadPdf();
  elements.download.disabled = false;
}

function bindEvents() {
  elements.form.addEventListener('submit', handleSubmit);
  elements.title.addEventListener('change', () => update({ title: elements.title.value.trim() }));
  elements.count.addEventListener('change', () => {
    const count = clamp(elements.count.value, 1, MAX_CARDS);
    elements.count.value = count;
    update({ count, sent: Math.min(getState().sent, count) });
  });
  elements.perPage.addEventListener('change', () => setPreference('perPage', elements.perPage.value));
  elements.color.addEventListener('change', () => setPreference('color', elements.color.value));
  elements.newCards.addEventListener('click', () => {
    visibleCards = PREVIEW_CARDS;
    update({ seed: randomCode(), sent: 0 });
  });
  elements.sendCards.addEventListener('click', openSendDialog);
  elements.moreCards.addEventListener('click', () => {
    visibleCards += PREVIEW_STEP;
    render();
  });
}

export function startCartonesView() {
  elements.perPage.value = getPreferences().perPage;
  elements.color.value = getPreferences().color;
  bindEvents();
  startSendDialog();
  subscribe(render);
  render();
}
