/** Muestra la sección que indica la dirección: #partida o #cartones. */

import { byId } from '../core/utils.js';

const VIEWS = ['partida', 'cartones'];

function showCurrentView() {
  const requested = location.hash.slice(1);
  const current = VIEWS.includes(requested) ? requested : VIEWS[0];

  VIEWS.forEach((name) => { byId(`view-${name}`).hidden = name !== current; });
  document.querySelectorAll('.tab').forEach((tab) => {
    if (tab.hash === `#${current}`) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });
}

export function startRouter() {
  window.addEventListener('hashchange', showCurrentView);
  showCurrentView();
}
