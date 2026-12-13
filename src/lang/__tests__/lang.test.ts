import { normalizeAnswer } from '../../core/grading/normalize';
import { isLangCode, LANG_CODES, langModule } from '..';

describe('language registry', () => {
  it('has a module for every language code', () => {
    for (const code of LANG_CODES) expect(langModule(code).code).toBe(code);
  });

  it('knows which strings are language codes', () => {
    expect(isLangCode('es')).toBe(true);
    expect(isLangCode('xx')).toBe(false);
  });
});

describe('Spanish normalization (owner decision: ¿ and ¡ are never required)', () => {
  it.each([
    ['¿Cómo estás?', 'cómo estás'],
    ['¡Hola!', 'hola'],
    ['Hola', 'hola'],
    ['  ¿QUÉ   tal?  ', 'qué tal'],
  ])('%s → %s', (typed, normalized) => {
    expect(normalizeAnswer(typed, 'es')).toBe(normalized);
  });

  it('keeps accents and ñ (accent handling is decided in grading, PROGRESS.md Phase 2)', () => {
    expect(normalizeAnswer('Año', 'es')).toBe('año');
    expect(normalizeAnswer('Sí', 'es')).toBe('sí');
  });
});

describe('Turkish and English normalization', () => {
  it('lower-cases Turkish with Turkish rules', () => {
    expect(normalizeAnswer('IŞIK İYİ', 'tr')).toBe('ışık iyi');
  });

  it('expands English contractions', () => {
    expect(normalizeAnswer("I don't know.", 'en')).toBe('i do not know');
  });
});

describe('special characters for typed answers', () => {
  it('offers the Spanish letters and marks a keyboard may lack', () => {
    expect(langModule('es').specialChars).toEqual(['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡']);
  });

  it('offers none where the course languages do not need them', () => {
    expect(langModule('en').specialChars).toBeUndefined();
  });
});
