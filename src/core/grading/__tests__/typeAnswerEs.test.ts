import type { Exercise } from '../../content/schema';
import { gradeTypeAnswer } from '../typeAnswer';

// Spanish answers (SPEC Appendix B, owner decision of 2026-12-13, option B).
type TypeAnswer = Extract<Exercise, { type: 'typeAnswer' }>;

const languages = { source: 'tr', target: 'es' } as const;
const toSpanish = (answers: string[]): TypeAnswer => ({
  id: 'x',
  type: 'typeAnswer',
  itemIds: ['item.x'],
  targetItemIds: ['item.x'],
  direction: 'toTarget',
  prompt: '…',
  answers,
});
const courseWords = {
  target: new Set(['está', 'esta', 'bonito', 'bonita', 'chico', 'chicos', 'hablan', 'habla', 'casa', 'perro', 'pero', 'español', 'española']),
  source: new Set<string>(),
};
const grade = (answers: string[], typed: string) => gradeTypeAnswer(toSpanish(answers), typed, { courseWords, usedHint: false, languages });

describe('Spanish typed answers: ¿ ¡ and accents (option B)', () => {
  it('never requires ¿ or ¡', () => {
    expect(grade(['¿Cómo estás?'], 'Cómo estás')).toMatchObject({ result: 'correct' });
    expect(grade(['¡Hola!'], 'hola')).toMatchObject({ result: 'correct' });
    expect(grade(['¡Hola!'], 'hola').diacriticFallback).toBeUndefined();
  });

  it('accepts a missing accent or ñ as correct, with the accented spelling shown', () => {
    expect(grade(['Vivo en Málaga.'], 'vivo en malaga')).toMatchObject({ result: 'correct', diacriticFallback: 'es' });
    expect(grade(['Soy de España.'], 'Soy de Espana')).toMatchObject({ result: 'correct', diacriticFallback: 'es' });
    expect(grade(['el pingüino'], 'el pinguino')).toMatchObject({ result: 'correct', diacriticFallback: 'es' });
  });

  it('counts a missing accent that changes the meaning as correct with a typo, naming the pair', () => {
    const outcome = grade(['Sí, gracias.'], 'si gracias');
    expect(outcome).toMatchObject({ result: 'correctWithTypo', fixedAnswer: 'Sí, gracias.', typoWords: ['sí'] });
    expect(outcome.minimalPairs).toEqual({ lang: 'es', words: ['sí'] });
  });

  it('names every meaning-changing word of the answer', () => {
    expect(grade(['¿Cómo estás?'], 'como estas')).toMatchObject({
      result: 'correctWithTypo',
      typoWords: ['cómo', 'estás'],
      minimalPairs: { lang: 'es', words: ['cómo', 'estás'] },
    });
  });

  it('also catches an accent added where the meaning does not have one', () => {
    const outcome = grade(['Tu casa es bonita.'], 'Tú casa es bonita');
    expect(outcome).toMatchObject({ result: 'correctWithTypo', typoWords: ['tu'] });
    expect(outcome.minimalPairs).toEqual({ lang: 'es', words: ['tú'] });
  });

  it('treats ñ pairs like año/ano as meaning-changing', () => {
    expect(grade(['Tengo veinte años.'], 'tengo veinte anos')).toMatchObject({
      result: 'correctWithTypo',
      minimalPairs: { lang: 'es', words: ['años'] },
    });
  });

  it('prefers an accepted answer without a meaning change when there is one', () => {
    expect(grade(['¿Qué tal?', 'Que tal'], 'que tal')).toMatchObject({ result: 'correct' });
  });

  it('combines a meaning-changing accent with an ordinary typo', () => {
    const outcome = grade(['Él trabaja mucho.'], 'el trabja mucho');
    expect(outcome).toMatchObject({ result: 'correctWithTypo', typoWords: ['él', 'trabaja'] });
    expect(outcome.minimalPairs).toEqual({ lang: 'es', words: ['él'] });
  });
});

describe('Spanish typed answers: learning targets are never typos', () => {
  it('rejects a changed final vowel (gender, person)', () => {
    expect(grade(['La casa es bonita.'], 'La casa es bonito')).toMatchObject({ result: 'wrong' });
    expect(grade(['Hablo español.'], 'Habla español')).toMatchObject({ result: 'wrong' });
  });

  it('rejects an added or missing final -s or -n (number, person)', () => {
    expect(grade(['Los chicos comen.'], 'Los chico comen')).toMatchObject({ result: 'wrong' });
    expect(grade(['Ellos hablan.'], 'Ellos habla')).toMatchObject({ result: 'wrong' });
    expect(grade(['Mi amiga trabaja.'], 'Mi amiga trabajan')).toMatchObject({ result: 'wrong' });
  });

  it('rejects a different article', () => {
    expect(grade(['el libro'], 'la libro')).toMatchObject({ result: 'wrong' });
    expect(grade(['unas mesas'], 'unos mesas')).toMatchObject({ result: 'wrong' });
  });

  it('still forgives a real typo in a longer word', () => {
    expect(grade(['Trabajo en Madrid.'], 'Trabjo en Madrid')).toMatchObject({ result: 'correctWithTypo', typoWords: ['trabajo'] });
  });
});

describe('Spanish typed answers: course words with marks', () => {
  it('never takes a course word written without its marks for a typo of another (española for español)', () => {
    expect(grade(['No soy español.'], 'No soy española')).toMatchObject({ result: 'wrong' });
    expect(grade(['No soy español.'], 'No soy espanola')).toMatchObject({ result: 'wrong' });
  });
});
