import { pickVoice, speechRate, ttsStatus } from '../voice';

const voice = (identifier: string, language: string) => ({ identifier, language });

describe('pickVoice (docs/spikes/tts.md)', () => {
  it('prefers an offline ("-local") voice for the language', () => {
    expect(
      pickVoice(
        [voice('en-us-x-sfg-network', 'en-US'), voice('en-us-x-tpf-local', 'en-US'), voice('tr-tr-x-tmc-local', 'tr-TR')],
        'en-US',
      ),
    ).toBe('en-us-x-tpf-local');
  });

  it('falls back to any voice of the language', () => {
    expect(pickVoice([voice('en-us-x-sfg-network', 'en-US')], 'en-US')).toBe('en-us-x-sfg-network');
  });

  it('matches the language code case-insensitively and with _ or -', () => {
    expect(pickVoice([voice('v1', 'en_us')], 'en-US')).toBe('v1');
  });

  it('returns undefined when there is no voice for the language', () => {
    expect(pickVoice([voice('tr-tr-x-tmc-local', 'tr-TR')], 'en-US')).toBeUndefined();
  });
});

describe('pickVoice fallback chain (Phase 3)', () => {
  const voices = [
    voice('es-us-x-esd-network', 'es-US'),
    voice('es-mx-x-local', 'es-MX'),
    voice('es-es-x-eed-network', 'es-ES'),
    voice('es-es-x-eea-local', 'es-ES'),
  ];

  it('prefers the exact locale, offline first', () => {
    expect(pickVoice(voices, 'es-ES')).toBe('es-es-x-eea-local');
    expect(pickVoice(voices.slice(0, 3), 'es-ES')).toBe('es-es-x-eed-network');
  });

  it('falls back to another region of the same language, offline first', () => {
    expect(pickVoice(voices.slice(0, 2), 'es-ES')).toBe('es-mx-x-local');
    expect(pickVoice(voices.slice(0, 1), 'es-ES')).toBe('es-us-x-esd-network');
  });

  it('accepts three-letter Android codes for the same language', () => {
    expect(pickVoice([voice('v', 'spa-ESP')], 'es-ES')).toBe('v');
  });
});

describe('ttsStatus', () => {
  it('is ok with a voice for the exact locale', () => {
    expect(ttsStatus([voice('a', 'es_ES')], 'es-ES')).toBe('ok');
  });

  it('is otherAccent with only another region of the language', () => {
    expect(ttsStatus([voice('a', 'es-MX'), voice('b', 'tr-TR')], 'es-ES')).toBe('otherAccent');
  });

  it('is missing without any voice of the language', () => {
    expect(ttsStatus([voice('b', 'tr-TR'), voice('c', 'en-US')], 'es-ES')).toBe('missing');
    expect(ttsStatus([], 'es-ES')).toBe('missing');
  });
});

describe('speechRate (SPEC §8.4, §8.8)', () => {
  it('uses 1.0 normally and 0.7 for the slow setting; the slow button is slower still', () => {
    expect(speechRate('normal', false)).toBe(1);
    expect(speechRate('slow', false)).toBe(0.7);
    expect(speechRate('normal', true)).toBe(0.6);
    expect(speechRate('slow', true)).toBe(0.6);
  });
});
