/** Evita que la pantalla se apague, si el navegador lo permite. */

let wakeLock = null;

export async function keepScreenOn(enabled) {
  try {
    if (enabled) {
      if (!wakeLock || wakeLock.released) wakeLock = await navigator.wakeLock.request('screen');
    } else {
      await wakeLock?.release();
      wakeLock = null;
    }
  } catch {
    // No disponible en este navegador
  }
}
