/** Punto de entrada: abre el cartón de un jugador o el bingo completo, según la dirección. */

import { parseCardHash } from './core/card-link.js';
import { startSync } from './services/sync.js';
import { startCartonesView } from './views/cartones.js';
import { startPlayerView } from './views/jugador.js';
import { renderSyncMessage, startPartidaView } from './views/partida.js';
import { startRouter } from './views/router.js';

const openedHash = location.hash;
const playerCard = parseCardHash(openedHash);

if (playerCard) {
  startPlayerView(playerCard);
} else {
  startRouter();
  startPartidaView();
  startCartonesView();
  startSync(renderSyncMessage);
}

// Al entrar o salir de un cartón se carga la página de nuevo
window.addEventListener('hashchange', () => {
  const changesMode = playerCard || parseCardHash(location.hash);
  if (changesMode && location.hash !== openedHash) location.reload();
});
