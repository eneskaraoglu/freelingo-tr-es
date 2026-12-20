import { FIXTURE_LANGUAGES } from '../../content/__tests__/fixtures';
import type { ContentItem } from '../../content/schema';
import { hintFor, promptWords } from '../hints';

const items: ContentItem[] = [
  { id: 'item.yes', text: 'yes', translations: ['evet'], cefr: 'preA1' },
  { id: 'item.please', text: 'please', translations: ['lütfen'], cefr: 'preA1' },
  { id: 'item.fine', text: 'fine', translations: ['iyi'], cefr: 'preA1' },
  { id: 'item.i', text: 'I', translations: ['ben'], cefr: 'preA1' },
];

describe('promptWords', () => {
  it('splits the prompt into tappable words, keeping punctuation for display', () => {
    expect(promptWords('Evet, lütfen.')).toEqual(['Evet,', 'lütfen.']);
  });
});

describe('hintFor (SPEC §6.6)', () => {
  it('translates a Turkish prompt word into English', () => {
    expect(hintFor('lütfen.', 'toTarget', items, FIXTURE_LANGUAGES)).toBe('please');
    expect(hintFor('Evet,', 'toTarget', items, FIXTURE_LANGUAGES)).toBe('yes');
  });

  it('finds the base word inside a Turkish word with a suffix', () => {
    expect(hintFor('iyiyim.', 'toTarget', items, FIXTURE_LANGUAGES)).toBe('fine');
  });

  it('translates an English prompt word into Turkish', () => {
    expect(hintFor('I', 'toSource', items, FIXTURE_LANGUAGES)).toBe('ben');
    expect(hintFor('Please!', 'toSource', items, FIXTURE_LANGUAGES)).toBe('lütfen');
  });

  it('returns null for a word the exercise does not teach', () => {
    expect(hintFor('Ali', 'toTarget', items, FIXTURE_LANGUAGES)).toBeNull();
  });
});

describe('hintFor with word forms (curriculum §8.1)', () => {
  const languages = { source: 'tr', target: 'es' } as const;
  const es: ContentItem[] = [
    {
      id: 'item.ser',
      text: 'ser',
      translations: ['olmak'],
      pos: 'verb',
      cefr: 'preA1',
      grammar: { lang: 'es', kind: 'verb', conj: 'er', irregular: true, present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'] },
    },
    { id: 'item.casa', text: 'la casa', translations: ['ev'], pos: 'noun', cefr: 'preA1', grammar: { lang: 'es', kind: 'noun', gender: 'f', plural: 'las casas' } },
  ];

  it('translates a verb form, a noun without its article and a plural', () => {
    expect(hintFor('Sois', 'toSource', es, languages)).toBe('olmak');
    expect(hintFor('casa.', 'toSource', es, languages)).toBe('ev');
    expect(hintFor('casas', 'toSource', es, languages)).toBe('ev');
  });

  it('still translates the word as written in the item', () => {
    expect(hintFor('ser', 'toSource', es, languages)).toBe('olmak');
  });
});
