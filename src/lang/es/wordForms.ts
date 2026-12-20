import type { GrammarItem } from '../grammar';
import { dropPluralArticle, presentOf, REFLEXIVE, splitArticle } from './morphology';

const REFLEXIVE_PRONOUNS: ReadonlySet<string> = new Set(REFLEXIVE);

// "me levanto" → "levanto": the pronoun is a word of its own.
const withoutPronoun = (form: string) => {
  const [first, ...rest] = form.split(' ');
  return first && REFLEXIVE_PRONOUNS.has(first) && rest.length > 0 ? rest.join(' ') : form;
};

// Every written form of a Spanish item a learner meets in sentences: the
// text without its article, the plural, the present forms of a verb, the
// forms of an adjective (docs/curriculum-tr-es-a1.md §8.1). Articles and
// reflexive pronouns are left out; they are words of their own.
export function esWordForms(item: GrammarItem): string[] {
  const g = item.grammar;
  const base = splitArticle(item.text).word;
  if (!g || g.lang !== 'es') return [base];
  switch (g.kind) {
    case 'noun':
      return unique([base, ...(g.plural ? [dropPluralArticle(g.plural)] : [])]);
    case 'verb': {
      const present = g.present ?? (g.irregular ? [] : presentOf(item.text, g.stemChange));
      return unique([item.text, ...present.map(withoutPronoun)]);
    }
    case 'adj':
      return unique([g.forms.ms, g.forms.fs, g.forms.mp, g.forms.fp, ...(g.apocope ? [g.apocope] : [])]);
    case 'other':
      return [base];
  }
}

const unique = (forms: string[]) => [...new Set(forms)];
