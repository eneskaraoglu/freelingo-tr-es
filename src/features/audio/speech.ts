import * as Speech from 'expo-speech';

import { TTS_LOCALE } from '../../config/langPair';
import { pickVoice } from '../../core/voice';

// On-device speech in the target language (docs/spikes/tts.md); the locale
// is `ttsLocale` in lang-pair.config.json. The voice list is read once and
// cached; if it cannot be read, the platform picks a voice by language.
let voicePromise: Promise<string | undefined> | null = null;

function targetVoice(): Promise<string | undefined> {
  voicePromise ??= Speech.getAvailableVoicesAsync()
    .then((voices) => pickVoice(voices, TTS_LOCALE))
    .catch(() => undefined);
  return voicePromise;
}

export async function speakTarget(text: string, rate: number): Promise<void> {
  const voice = await targetVoice();
  await Speech.stop();
  Speech.speak(text, { language: TTS_LOCALE, rate, ...(voice ? { voice } : {}) });
}
