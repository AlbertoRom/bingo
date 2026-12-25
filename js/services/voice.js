/** Canta los números con la voz del navegador. */

import { NICKNAMES } from '../config.js';

export const isVoiceSupported = () => 'speechSynthesis' in window;

/** «45. 4, 5.»: el número y después sus cifras, como en un bingo. */
function phraseFor(number) {
  if (number <= 10) return String(number);
  const digits = String(number).split('').join(', ');
  return `${number}. ${digits}. ${NICKNAMES[number] ?? ''}`.trim();
}

function findSpanishVoice() {
  const voices = speechSynthesis.getVoices().filter((voice) => /^es/i.test(voice.lang));
  return voices.find((voice) => /es.ES/i.test(voice.lang)) ?? voices[0] ?? null;
}

export function sayNumber(number) {
  if (!isVoiceSupported()) return;
  try {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phraseFor(number));
    utterance.lang = 'es-ES';
    utterance.voice = findSpanishVoice();
    speechSynthesis.speak(utterance);
  } catch {
    // Sin voz, el número sigue en pantalla
  }
}

export function stopVoice() {
  if (isVoiceSupported()) speechSynthesis.cancel();
}
