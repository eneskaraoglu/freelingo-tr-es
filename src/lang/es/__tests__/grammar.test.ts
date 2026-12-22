import { adjectiveForms, feminineCandidates, pluralCandidates, presentOf } from '../morphology';
import { validateEsItem } from '../validateItem';

describe('presentOf: regular present tense, vosotros included', () => {
  it('conjugates -ar, -er and -ir verbs', () => {
    expect(presentOf('hablar')).toEqual(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
    expect(presentOf('comer')).toEqual(['como', 'comes', 'come', 'comemos', 'coméis', 'comen']);
    expect(presentOf('vivir')).toEqual(['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven']);
  });

  it('applies a stem change outside nosotros and vosotros', () => {
    expect(presentOf('querer', 'e>ie')).toEqual(['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren']);
    expect(presentOf('poder', 'o>ue')).toEqual(['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden']);
    expect(presentOf('pedir', 'e>i')).toEqual(['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden']);
    expect(presentOf('jugar', 'u>ue')).toEqual(['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan']);
    expect(presentOf('empezar', 'e>ie')[0]).toBe('empiezo');
  });

  it('adds the reflexive pronouns', () => {
    expect(presentOf('levantarse')).toEqual([
      'me levanto',
      'te levantas',
      'se levanta',
      'nos levantamos',
      'os levantáis',
      'se levantan',
    ]);
  });
});

describe('pluralCandidates', () => {
  it.each([
    ['casa', 'casas'],
    ['café', 'cafés'],
    ['ciudad', 'ciudades'],
    ['lápiz', 'lápices'],
    ['canción', 'canciones'],
    ['autobús', 'autobuses'],
    ['mes', 'meses'],
    ['rey', 'reyes'],
  ])('%s → %s', (noun, plural) => {
    expect(pluralCandidates(noun)).toContain(plural);
  });

  it('does not guess plurals that need a person to check them', () => {
    expect(pluralCandidates('joven')).not.toContain('jóvenes');
    expect(pluralCandidates('lunes')).not.toContain('lunes');
  });
});

describe('feminineCandidates: the feminine of a noun for a person', () => {
  it.each([
    ['médico', 'médica'],
    ['profesor', 'profesora'],
    ['jefe', 'jefa'],
    ['alemán', 'alemana'],
  ])('%s → %s', (masculine, feminine) => {
    expect(feminineCandidates(masculine)).toEqual([feminine]);
  });

  it('does not guess for nouns in -a (el policía / la policía is gender mf)', () => {
    expect(feminineCandidates('policía')).toEqual([]);
  });
});

describe('adjectiveForms', () => {
  it('builds the four forms of -o adjectives', () => {
    expect(adjectiveForms('bonito')).toContainEqual({ ms: 'bonito', fs: 'bonita', mp: 'bonitos', fp: 'bonitas' });
  });

  it('keeps one form for both genders in -e, -ista and most consonant endings', () => {
    expect(adjectiveForms('grande')).toContainEqual({ ms: 'grande', fs: 'grande', mp: 'grandes', fp: 'grandes' });
    expect(adjectiveForms('optimista')).toContainEqual({ ms: 'optimista', fs: 'optimista', mp: 'optimistas', fp: 'optimistas' });
    expect(adjectiveForms('feliz')).toContainEqual({ ms: 'feliz', fs: 'feliz', mp: 'felices', fp: 'felices' });
  });

  it('allows the -a feminine of nationalities and -or adjectives, dropping the accent', () => {
    expect(adjectiveForms('español')).toContainEqual({ ms: 'español', fs: 'española', mp: 'españoles', fp: 'españolas' });
    expect(adjectiveForms('inglés')).toContainEqual({ ms: 'inglés', fs: 'inglesa', mp: 'ingleses', fp: 'inglesas' });
  });
});

describe('validateEsItem', () => {
  const errors = (item: Parameters<typeof validateEsItem>[0]) =>
    validateEsItem(item).filter((i) => i.severity === 'error').map((i) => i.message);
  const warnings = (item: Parameters<typeof validateEsItem>[0]) =>
    validateEsItem(item).filter((i) => i.severity === 'warning').map((i) => i.message);

  it('accepts a regular verb whose given present matches the rule', () => {
    expect(
      validateEsItem({
        text: 'hablar',
        grammar: { lang: 'es', kind: 'verb', conj: 'ar', irregular: false, present: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'] },
      }),
    ).toEqual([]);
  });

  it('rejects a regular present that does not match the rule, naming the person', () => {
    const found = errors({
      text: 'comer',
      grammar: { lang: 'es', kind: 'verb', conj: 'er', irregular: false, present: ['como', 'comes', 'come', 'comemos', 'comeis', 'comen'] },
    });
    expect(found).toEqual([expect.stringContaining('vosotros: "comeis", expected "coméis"')]);
  });

  it('requires the present of irregular and stem-changing verbs, and checks the conjugation class', () => {
    expect(errors({ text: 'tener', grammar: { lang: 'es', kind: 'verb', conj: 'er', irregular: true } })).toEqual([
      expect.stringContaining('present'),
    ]);
    expect(errors({ text: 'comer', grammar: { lang: 'es', kind: 'verb', conj: 'ar', irregular: false } })).toEqual([
      expect.stringContaining('-ar'),
    ]);
  });

  it('checks a stem-changing verb against its stem change', () => {
    expect(
      errors({
        text: 'querer',
        grammar: { lang: 'es', kind: 'verb', conj: 'er', irregular: false, stemChange: 'e>ie', present: ['quiero', 'quieres', 'quiere', 'quieremos', 'queréis', 'quieren'] },
      }),
    ).toEqual([expect.stringContaining('nosotros')]);
  });

  it('checks a noun: article, plural and gender exceptions', () => {
    expect(validateEsItem({ text: 'la casa', grammar: { lang: 'es', kind: 'noun', gender: 'f', plural: 'las casas' } })).toEqual([]);
    expect(errors({ text: 'la libro', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los libros' } })).toEqual([
      expect.stringContaining('article'),
    ]);
    expect(errors({ text: 'el joven', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los jóvenes' } })).toEqual([
      expect.stringContaining('irregularPlural'),
    ]);
    expect(validateEsItem({ text: 'el joven', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los jóvenes', irregularPlural: true } })).toEqual([]);
    expect(warnings({ text: 'el día', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los días' } })).toEqual([
      expect.stringContaining('genderException'),
    ]);
    expect(validateEsItem({ text: 'el día', grammar: { lang: 'es', kind: 'noun', gender: 'm', plural: 'los días', genderException: true } })).toEqual([]);
    // Feminine nouns with a stressed a- take "el".
    expect(validateEsItem({ text: 'el agua', grammar: { lang: 'es', kind: 'noun', gender: 'f', plural: 'las aguas' } })).toEqual([]);
  });

  it('checks the feminine of a noun: article, form and gender', () => {
    const noun = (text: string, feminine: string, extra = {}) =>
      ({ text, grammar: { lang: 'es', kind: 'noun', gender: 'm', feminine, ...extra } }) as Parameters<typeof validateEsItem>[0];
    expect(validateEsItem(noun('el médico', 'la médica'))).toEqual([]);
    expect(validateEsItem(noun('el profesor', 'la profesora'))).toEqual([]);
    expect(errors(noun('el médico', 'el médica'))).toEqual([expect.stringContaining('feminine "el médica"')]);
    expect(errors(noun('el médico', 'médica'))).toEqual([expect.stringContaining('la médica')]);
    expect(errors(noun('el actor', 'la actriz'))).toEqual([expect.stringContaining('irregularFeminine')]);
    expect(validateEsItem(noun('el actor', 'la actriz', { irregularFeminine: true }))).toEqual([]);
    expect(errors(noun('la casa', 'la casa', { gender: 'f' }))).toEqual([expect.stringContaining('masculine')]);
  });

  it('checks the four forms of an adjective', () => {
    expect(validateEsItem({ text: 'rojo', grammar: { lang: 'es', kind: 'adj', forms: { ms: 'rojo', fs: 'roja', mp: 'rojos', fp: 'rojas' } } })).toEqual([]);
    expect(errors({ text: 'rojo', grammar: { lang: 'es', kind: 'adj', forms: { ms: 'rojo', fs: 'roja', mp: 'rojos', fp: 'rojos' } } })).toEqual([
      expect.stringContaining('forms'),
    ]);
  });

  it('warns about a noun without grammar', () => {
    expect(warnings({ text: 'el coche', pos: 'noun' })).toEqual([expect.stringContaining('gender')]);
    expect(validateEsItem({ text: 'hola', pos: 'interjection' })).toEqual([]);
  });
});
