// Regular Spanish forms, used to check the forms written in items.json
// (SPEC Appendix B). Anything a rule here cannot produce must be marked as
// irregular in the content, so a person has looked at it.

export const ARTICLE_GENDER: Record<string, 'm' | 'f'> = { el: 'm', un: 'm', la: 'f', una: 'f' };
const PLURAL_ARTICLES = new Set(['los', 'las', 'unos', 'unas']);

// "la casa" → { article: "la", word: "casa" }; text without a singular
// article stays whole.
export function splitArticle(text: string): { article: string | null; word: string } {
  const [first, ...rest] = text.split(' ');
  return first && first in ARTICLE_GENDER && rest.length > 0 ? { article: first, word: rest.join(' ') } : { article: null, word: text };
}

// "las casas" → "casas".
export function dropPluralArticle(text: string): string {
  const [first, ...rest] = text.split(' ');
  return first && PLURAL_ARTICLES.has(first) && rest.length > 0 ? rest.join(' ') : text;
}

const PERSON_ENDINGS = {
  ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
  er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
  ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
} as const;
export const REFLEXIVE = ['me', 'te', 'se', 'nos', 'os', 'se'] as const;
export const PERSONS = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'] as const;

export type StemChange = 'e>ie' | 'o>ue' | 'e>i' | 'u>ue';

const ACCENTED: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
const VOWELS = /[aeiouáéíóú]/;

// Removes the written accent of the last syllable (canción → cancion).
export function dropLastAccent(word: string): string {
  const i = word.search(/[áéíóú][^aeiouáéíóú]*$/);
  return i < 0 ? word : word.slice(0, i) + ACCENTED[word[i]!] + word.slice(i + 1);
}

function changeStem(stem: string, change: StemChange): string {
  const [from, to] = change.split('>') as [string, string];
  const i = stem.lastIndexOf(from);
  return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + from.length);
}

// The present tense of a regular (or only stem-changing) verb; reflexive
// verbs (levantarse) get their pronouns.
export function presentOf(infinitive: string, stemChange?: StemChange): string[] {
  const reflexive = infinitive.endsWith('se');
  const verb = reflexive ? infinitive.slice(0, -2) : infinitive;
  const conj = verb.slice(-2) as keyof typeof PERSON_ENDINGS;
  const stem = verb.slice(0, -2);
  return PERSON_ENDINGS[conj].map((ending, person) => {
    const changes = stemChange && person !== 3 && person !== 4;
    const form = (changes ? changeStem(stem, stemChange) : stem) + ending;
    return reflexive ? `${REFLEXIVE[person]} ${form}` : form;
  });
}

// Plurals a regular noun or adjective can have. Words the rules cannot
// decide (joven → jóvenes, lunes → lunes) are left out on purpose.
export function pluralCandidates(word: string): string[] {
  const last = word.slice(-1);
  if (last === 'z') return [`${word.slice(0, -1)}ces`];
  if (/[aeiouáéó]/.test(last)) return [`${word}s`];
  if (/[íú]/.test(last)) return [`${word}s`, `${word}es`];
  // Consonant (s and x only when the last syllable is stressed: mes, autobús).
  if (/[sx]/.test(last) && !hasStressedLastSyllable(word)) return [];
  return [...new Set([`${word}es`, `${dropLastAccent(word)}es`])];
}

// One-syllable words and words with an accent on the last syllable.
function hasStressedLastSyllable(word: string): boolean {
  const syllables = word.match(/[aeiouáéíóú]+/g)?.length ?? 0;
  return syllables <= 1 || /[áéíóú][^aeiouáéíóú]*$/.test(word);
}

// The feminine of a masculine noun for a person: médico → médica,
// profesor → profesora, jefe → jefa. Nouns in -a (policía) keep their form.
export function feminineCandidates(word: string): string[] {
  const last = word.slice(-1);
  if (last === 'o' || last === 'e') return [`${word.slice(0, -1)}a`];
  return VOWELS.test(last) ? [] : [`${dropLastAccent(word)}a`];
}

export type AdjectiveForms = { ms: string; fs: string; mp: string; fp: string };

// Forms a regular adjective can have, from its masculine singular.
export function adjectiveForms(ms: string): AdjectiveForms[] {
  const plural = (w: string) => pluralCandidates(w);
  if (ms.endsWith('o')) {
    const stem = ms.slice(0, -1);
    return [{ ms, fs: `${stem}a`, mp: `${ms}s`, fp: `${stem}as` }];
  }
  const forms: AdjectiveForms[] = [];
  // One form for both genders: grande, optimista, azul, feliz.
  for (const mp of plural(ms)) forms.push({ ms, fs: ms, mp, fp: mp });
  // Nationalities and -or/-ón/-ín adjectives: español → española, inglés → inglesa.
  if (!VOWELS.test(ms.slice(-1))) {
    const fs = `${dropLastAccent(ms)}a`;
    for (const mp of plural(ms)) forms.push({ ms, fs, mp, fp: `${fs}s` });
  }
  return forms;
}
