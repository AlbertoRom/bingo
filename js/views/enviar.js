/** Diálogo para mandar cartones al móvil, uno por persona. */

import { getState, update } from '../core/state.js';
import { byId } from '../core/utils.js';
import { isInClaude } from '../services/platform.js';
import { createQrCode, getCardUrl, getWhatsAppUrl, isOnlyLocal } from '../services/share.js';

const elements = {
  dialog: byId('send-dialog'),
  title: byId('send-dialog-title'),
  remaining: byId('send-remaining'),
  qr: byId('send-qr'),
  whatsapp: byId('send-whatsapp'),
  copy: byId('send-copy'),
  link: byId('send-link'),
  message: byId('send-message'),
  previous: byId('send-previous'),
  next: byId('send-next'),
};

let index = 0;

function getHint() {
  if (isOnlyLocal()) return 'Estás en local: el enlace solo funcionará en otros móviles cuando subas la web a un hosting.';
  if (isInClaude()) return 'Para que se abra, comparte antes esta página con quien tenga el enlace, desde el menú Compartir.';
  return '';
}

function getRemainingText(remaining) {
  if (remaining === 0) return 'Es el último';
  return remaining === 1 ? 'Queda 1' : `Quedan ${remaining}`;
}

function render() {
  const { seed, count } = getState();
  const url = getCardUrl(seed, index);
  const qr = createQrCode(url);

  elements.title.textContent = `Cartón ${index + 1} de ${count}`;
  elements.remaining.textContent = getRemainingText(count - index - 1);
  elements.qr.replaceChildren(...(qr ? [qr] : []));
  elements.qr.hidden = !qr;
  elements.whatsapp.href = getWhatsAppUrl(url);
  elements.link.value = url;
  elements.message.textContent = getHint();
  elements.previous.disabled = index === 0;
  elements.next.textContent = index + 1 < count ? 'Siguiente persona' : 'Terminar';
}

/** Los cartones se entregan en orden, así que basta con guardar cuántos van. */
function markAsSent() {
  if (getState().sent <= index) update({ sent: index + 1 });
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(elements.link.value);
    elements.message.textContent = 'Enlace copiado.';
  } catch {
    elements.link.select();
    elements.message.textContent = 'Copia el enlace seleccionado.';
  }
  markAsSent();
}

function goNext() {
  markAsSent();
  if (index + 1 >= getState().count) {
    elements.dialog.close();
    return;
  }
  index++;
  render();
}

export function openSendDialog() {
  const { sent, count } = getState();
  index = Math.min(sent, count - 1);
  render();
  elements.dialog.showModal();
}

export function startSendDialog() {
  elements.whatsapp.addEventListener('click', markAsSent);
  elements.copy.addEventListener('click', copyLink);
  elements.next.addEventListener('click', goNext);
  elements.previous.addEventListener('click', () => {
    index--;
    render();
  });
}
