/** Partida compartida: envía los cambios de quien la lleva y recibe los de otros dispositivos. */

import { adoptRemote, becomeViewer, getState, isFollowing, subscribe } from '../core/state.js';
import { useCapability } from './platform.js';

const DOCUMENT_PATH = 'bingo/live';

let remote = null;
let hasError = false;
let isSending = false;
let hasPending = false;
let notify = () => {};

export const getSyncStatus = () => ({ isConnected: Boolean(remote), hasError });

function setError(value) {
  hasError = value;
  notify();
}

/** Envía de uno en uno. Si hay cambios mientras envía, manda después el último estado. */
async function send() {
  if (!remote || isFollowing()) return;
  if (isSending) {
    hasPending = true;
    return;
  }
  isSending = true;
  try {
    do {
      hasPending = false;
      await remote.set(structuredClone(getState()));
    } while (hasPending);
    setError(false);
  } catch {
    setError(true);
  } finally {
    isSending = false;
  }
}

async function canEdit() {
  const user = await useCapability('user');
  try {
    return user ? (await user.canEdit()) !== false : true;
  } catch {
    return true;
  }
}

export async function startSync(onStatusChange) {
  notify = onStatusChange;
  const [db, editable] = await Promise.all([useCapability('db'), canEdit()]);
  if (!db) return;

  remote = db.doc(DOCUMENT_PATH);
  if (!editable) becomeViewer();
  subscribe(({ isLocal }) => isLocal && send());
  notify();

  let isFirst = true;
  remote.onSnapshot(
    (snapshot) => {
      const data = snapshot.exists ? snapshot.data() : null;
      if (data) adoptRemote(data);
      if (!isFirst || snapshot.metadata?.fromCache) return;

      // Lo hecho antes de conectar se envía si es más reciente que lo guardado
      isFirst = false;
      const remoteTime = data ? data.updatedAt ?? data.t ?? 0 : 0;
      if (getState().updatedAt > remoteTime) send();
    },
    () => setError(!isFollowing()),
  );
}
