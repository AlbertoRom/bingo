/** Acceso a las funciones de Claude. Fuera de Claude devuelve null. */

export const isInClaude = () => typeof window.claude?.use === 'function';

export async function useCapability(name) {
  try {
    return (await window.claude?.use(name)) ?? null;
  } catch {
    return null;
  }
}
