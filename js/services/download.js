/** Guarda un archivo, dentro de Claude (con su permiso) o en cualquier navegador. */

import { isInClaude, useCapability } from './platform.js';

// Se pide al cargar para que esté lista cuando se pulse el botón
const claudeDownloads = isInClaude() ? useCapability('downloads') : null;

function saveInBrowser(filename, blob) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

/** Devuelve 'saved', 'declined' o 'unavailable'. Lanza un error si falla. */
export async function saveFile(filename, blob) {
  if (!claudeDownloads) {
    saveInBrowser(filename, blob);
    return 'saved';
  }
  const downloads = await claudeDownloads;
  if (!downloads) return 'unavailable';
  try {
    await downloads.save({ filename, data: blob });
    return 'saved';
  } catch (error) {
    if (error?.code === 'declined') return 'declined';
    throw error;
  }
}
