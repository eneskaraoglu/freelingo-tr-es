import * as Speech from 'expo-speech';
import { Linking, Platform } from 'react-native';

import { TTS_LOCALE } from '../../config/langPair';
import { pickVoice, ttsStatus, type TtsStatus } from '../../core/voice';

// On-device speech in the target language (docs/spikes/tts-es.md); the
// locale is `ttsLocale` in lang-pair.config.json. The voice list is read
// once and cached (reset when the app comes back from the settings); if it
// cannot be read, the platform picks a voice by language.
type VoiceList = { identifier: string; language: string }[];
let voicesPromise: Promise<VoiceList | null> | null = null;

function voices(): Promise<VoiceList | null> {
  voicesPromise ??= Speech.getAvailableVoicesAsync()
    .then((list) => (Array.isArray(list) ? list : null))
    .catch(() => null);
  return voicesPromise;
}

export function resetVoiceCache(): void {
  voicesPromise = null;
}

// Null when the voice list cannot be read: then nothing is said about it.
export async function voiceStatus(): Promise<TtsStatus | null> {
  const list = await voices();
  return list ? ttsStatus(list, TTS_LOCALE) : null;
}

export async function speakTarget(text: string, rate: number): Promise<void> {
  const list = await voices();
  const voice = list ? pickVoice(list, TTS_LOCALE) : undefined;
  await Speech.stop();
  Speech.speak(text, { language: TTS_LOCALE, rate, ...(voice ? { voice } : {}) });
}

// Android's text-to-speech settings, where a voice pack can be downloaded;
// the app's own settings page when that screen cannot be opened.
export async function openTtsSettings(): Promise<void> {
  try {
    if (Platform.OS !== 'android') throw new Error('not android');
    await Linking.sendIntent('com.android.settings.TTS_SETTINGS');
  } catch {
    await Linking.openSettings();
  }
}
