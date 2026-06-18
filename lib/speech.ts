// Small wrapper around the browser's Web Speech API for reading our prose.
// No deps, no API cost. Voice quality varies by device; some platforms
// (notably desktop browsers for Hindi) ship no local voice, so callers can
// surface a graceful "playing in English" fallback notice using the
// `usedFallback` flag returned by speak().

import type { Language } from '../types';

const VOICE_LANG_PREFIX: Record<Language, string[]> = {
  en: ['en-US', 'en-GB', 'en'],
  ro: ['ro-RO', 'ro'],
  de: ['de-DE', 'de-AT', 'de-CH', 'de'],
  hi: ['hi-IN', 'hi'],
};

function findVoice(language: Language): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  for (const prefix of VOICE_LANG_PREFIX[language]) {
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(prefix.toLowerCase()));
    if (match) return match;
  }
  return null;
}

export const speech = {
  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  /** Some engines load voices async; wait briefly so first speak() picks the right one. */
  ensureVoicesLoaded(): Promise<void> {
    return new Promise((resolve) => {
      if (!this.isSupported()) return resolve();
      const synth = window.speechSynthesis;
      if (synth.getVoices().length) return resolve();
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        synth.removeEventListener('voiceschanged', onChanged);
        resolve();
      };
      const onChanged = () => synth.getVoices().length && finish();
      synth.addEventListener('voiceschanged', onChanged);
      window.setTimeout(finish, 1200); // safety
    });
  },

  /**
   * Speak `text` in the user's language. Returns whether a local voice for
   * that language was found; if false, an English voice was used as fallback.
   */
  async speak(
    text: string,
    language: Language,
    onEnd?: () => void,
  ): Promise<{ usedFallback: boolean }> {
    if (!this.isSupported()) return { usedFallback: false };
    const synth = window.speechSynthesis;
    synth.cancel();
    await this.ensureVoicesLoaded();
    const utt = new SpeechSynthesisUtterance(text);
    const localVoice = findVoice(language);
    let usedFallback = false;
    if (localVoice) {
      utt.voice = localVoice;
      utt.lang = localVoice.lang;
    } else {
      const fallback = findVoice('en');
      if (fallback) {
        utt.voice = fallback;
        utt.lang = fallback.lang;
      } else {
        utt.lang = language;
      }
      usedFallback = language !== 'en';
    }
    utt.rate = 1.0;
    utt.pitch = 1.0;
    if (onEnd) utt.onend = () => onEnd();
    utt.onerror = () => { if (onEnd) onEnd(); };
    synth.speak(utt);
    return { usedFallback };
  },

  stop(): void {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
  },
};
