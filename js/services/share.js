/** Enlaces y códigos QR para mandar cartones al móvil. */

import { CLAUDE_URL } from '../config.js';
import { createCardHash } from '../core/card-link.js';
import { isInClaude } from './platform.js';

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]', ''];

/** En local, el enlace solo se abre en este ordenador. */
export const isOnlyLocal = () => !isInClaude() && LOCAL_HOSTS.includes(location.hostname);

export function getCardUrl(seed, index) {
  const page = isInClaude() ? CLAUDE_URL : location.origin + location.pathname;
  return page + createCardHash(seed, index);
}

export function getWhatsAppUrl(cardUrl) {
  return `https://wa.me/?text=${encodeURIComponent(`Este es tu cartón para el bingo: ${cardUrl}`)}`;
}

/** Devuelve el QR como SVG, o null si la librería no se ha cargado. */
export function createQrCode(text) {
  if (typeof window.qrcode !== 'function') return null;
  const code = window.qrcode(0, 'M');
  code.addData(text);
  code.make();

  const size = code.getModuleCount();
  let path = '';
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (code.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`;
    }
  }
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('viewBox', `-4 -4 ${size + 8} ${size + 8}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Código QR del cartón');
  const shape = document.createElementNS(namespace, 'path');
  shape.setAttribute('d', path);
  svg.append(shape);
  return svg;
}
