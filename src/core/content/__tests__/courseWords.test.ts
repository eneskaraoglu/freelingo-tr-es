import type { LangPair } from '../../../lang/types';
import { wordsOfItems } from '../courseWords';
import type { ContentItem } from '../schema';

const languages: LangPair = { source: 'tr', target: 'es' };
const items: ContentItem[] = [
  {
    id: 'item.hablar',
    text: 'hablar',
    translations: ['konuşmak'],
    pos: 'verb',
    cefr: 'A1',
    grammar: { lang: 'es', kind: 'verb', conj: 'ar', irregular: false },
  },
  { id: 'item.casa', text: 'la casa', translations: ['ev'], pos: 'noun', cefr: 'preA1', grammar: { lang: 'es', kind: 'noun', gender: 'f', plural: 'las casas' } },
];

describe('wordsOfItems (SPEC §6.4)', () => {
  it('counts the forms of a word as course words, so a form is never a "typo" of another', () => {
    const { target, source } = wordsOfItems(items, languages);
    expect([...target]).toEqual(expect.arrayContaining(['hablar', 'hablo', 'habla', 'hablan', 'habláis', 'la', 'casa', 'casas']));
    expect([...source]).toEqual(expect.arrayContaining(['konuşmak', 'ev']));
  });
});
