import { twoLetterCode } from '../lang';
import type { SpeechRate } from './types';

// Voice and speed choices for on-device speech (docs/spikes/tts.md).

type Voice = { identifier: string; language: string };

// Android reports "es-ES", "es_ES" or the three-letter "spa-ESP".
function parts(tag: string): { language: string; region: string } {
  const [language = '', region = ''] = tag.replace('_', '-').toLowerCase().split('-');
  const region2 = region.length === 3 ? region.slice(0, 2) : region;
  return { language: twoLetterCode(language), region: region2 };
}
const sameLocale = (a: string, b: string) => {
  const x = parts(a);
  const y = parts(b);
  return x.language === y.language && x.region === y.region;
};
const sameLanguage = (a: string, b: string) => parts(a).language === parts(b).language;
const offlineFirst = (voices: Voice[]) => voices.find((v) => v.identifier.endsWith('-local')) ?? voices[0];

// The voice for `locale`: an offline voice (identifier ending in "-local")
// of the exact locale, then any voice of it, then another region of the
// same language (offline first). Undefined = let the platform choose.
export function pickVoice(voices: readonly Voice[], locale: string): string | undefined {
  const exact = voices.filter((v) => sameLocale(v.language, locale));
  const related = voices.filter((v) => sameLanguage(v.language, locale));
  return (offlineFirst(exact) ?? offlineFirst(related))?.identifier;
}

// Whether the phone can read the taught language (Phase 3): `otherAccent`
// means only another region is installed (es-MX for es-ES).
export type TtsStatus = 'ok' | 'otherAccent' | 'missing';
export function ttsStatus(voices: readonly Voice[], locale: string): TtsStatus {
  if (voices.some((v) => sameLocale(v.language, locale))) return 'ok';
  return voices.some((v) => sameLanguage(v.language, locale)) ? 'otherAccent' : 'missing';
}

// Normal 1.0, "slow" setting 0.7 (SPEC §8.8); the slow-play button is
// slower than either (SPEC §8.4).
export function speechRate(setting: SpeechRate, slowButton: boolean): number {
  if (slowButton) return 0.6;
  return setting === 'slow' ? 0.7 : 1;
}
