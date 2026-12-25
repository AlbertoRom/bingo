/** Lectura y escritura en el navegador. Si está bloqueado, la aplicación sigue sin guardar. */

export function read(key, area = 'localStorage') {
  try {
    return JSON.parse(window[area].getItem(key));
  } catch {
    return null;
  }
}

export function write(key, value, area = 'localStorage') {
  try {
    window[area].setItem(key, JSON.stringify(value));
  } catch {
    // Sin almacenamiento disponible
  }
}
