import type { GrammarItem } from '../../grammar';
import { esWordForms } from '../wordForms';

// Every written form of a Spanish item, so a form counts as a course word
// and gets a hint (docs/curriculum-tr-es-a1.md §8.1).
describe('esWordForms', () => {
  it('gives a noun without its article, and its plural without the article', () => {
    const casa: GrammarItem = { text: 'la casa', pos: 'noun', grammar: { lang: 'es', kind: 'noun', gender: 'f', plural: 'las casas' } };
    expect(esWordForms(casa)).toEqual(['casa', 'casas']);
  });

  it('drops the article of a noun without grammar', () => {
    expect(esWordForms({ text: 'el libro', pos: 'noun' })).toEqual(['libro']);
  });

  it('keeps a noun written without an article (señor)', () => {
    const senyor: GrammarItem = { text: 'señor', pos: 'noun', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'señores' } };
    expect(esWordForms(senyor)).toEqual(['señor', 'señores']);
  });

  it('gives the feminine of a noun and its plural', () => {
    const medico: GrammarItem = {
      text: 'el médico',
      pos: 'noun',
      grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los médicos', feminine: 'la médica' },
    };
    expect(esWordForms(medico)).toEqual(['médico', 'médicos', 'médica', 'médicas']);
  });

  it('gives the present forms of a verb, vosotros included', () => {
    const ser: GrammarItem = {
      text: 'ser',
      pos: 'verb',
      grammar: { lang: 'es', kind: 'verb', conj: 'er', irregular: true, present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'] },
    };
    expect(esWordForms(ser)).toEqual(['ser', 'soy', 'eres', 'es', 'somos', 'sois', 'son']);
  });

  it('works out the forms of a regular verb that lists none', () => {
    const hablar: GrammarItem = { text: 'hablar', pos: 'verb', grammar: { lang: 'es', kind: 'verb', conj: 'ar', irregular: false } };
    expect(esWordForms(hablar)).toEqual(['hablar', 'hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
  });

  it('gives a reflexive verb its forms without the pronouns', () => {
    const levantarse: GrammarItem = { text: 'levantarse', pos: 'verb', grammar: { lang: 'es', kind: 'verb', conj: 'ar', irregular: false, reflexive: true } };
    expect(esWordForms(levantarse)).toEqual(['levantarse', 'levanto', 'levantas', 'levanta', 'levantamos', 'levantáis', 'levantan']);
  });

  it('gives the four forms of an adjective and its short form', () => {
    const bueno: GrammarItem = {
      text: 'bueno',
      pos: 'adj',
      grammar: { lang: 'es', kind: 'adj', forms: { ms: 'bueno', fs: 'buena', mp: 'buenos', fp: 'buenas' }, apocope: 'buen' },
    };
    expect(esWordForms(bueno)).toEqual(['bueno', 'buena', 'buenos', 'buenas', 'buen']);
    const azul: GrammarItem = { text: 'azul', pos: 'adj', grammar: { lang: 'es', kind: 'adj', forms: { ms: 'azul', fs: 'azul', mp: 'azules', fp: 'azules' } } };
    expect(esWordForms(azul)).toEqual(['azul', 'azules']);
  });

  it('gives a phrase as it is', () => {
    expect(esWordForms({ text: 'buenos días', pos: 'phrase' })).toEqual(['buenos días']);
    expect(esWordForms({ text: 'y', grammar: { lang: 'es', kind: 'other' } })).toEqual(['y']);
  });
});
