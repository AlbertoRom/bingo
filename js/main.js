/** Punto de entrada: arranca las secciones y la partida compartida. */

import { startSync } from './services/sync.js';
import { startCartonesView } from './views/cartones.js';
import { renderSyncMessage, startPartidaView } from './views/partida.js';
import { startRouter } from './views/router.js';

startRouter();
startPartidaView();
startCartonesView();
startSync(renderSyncMessage);
