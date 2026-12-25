/** Canta los números con la voz del navegador. */

export const isVoiceSupported = () => 'speechSynthesis' in window;

/** «45. 4, 5. Chascarrillo.»: el número, sus cifras y, si le toca, la gracia. */
function phraseFor(number, joke) {
  const parts = [number];
  if (number > 10) parts.push(String(number).split('').join(', '));
  if (joke) parts.push(joke);
  return `${parts.join('. ')}.`;
}

function findSpanishVoice() {
  const voices = speechSynthesis.getVoices().filter((voice) => /^es/i.test(voice.lang));
  return voices.find((voice) => /es.ES/i.test(voice.lang)) ?? voices[0] ?? null;
}

export const isSpeaking = () => isVoiceSupported() && speechSynthesis.speaking;

function say(text) {
  if (!isVoiceSupported()) return;
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.voice = findSpanishVoice();
    speechSynthesis.speak(utterance);
  } catch {
    // Sin voz, todo sigue en pantalla
  }
}

export const sayNumber = (number, joke) => say(phraseFor(number, joke));
export const sayMessage = (text) => say(text);

export function stopVoice() {
  if (isVoiceSupported()) speechSynthesis.cancel();
}
