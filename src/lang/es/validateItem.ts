import type { GrammarIssue, GrammarItem } from '../grammar';
import { adjectiveForms, ARTICLE_GENDER, feminineCandidates, PERSONS, pluralCandidates, presentOf, splitArticle } from './morphology';

// The plural article follows the gender, not the singular article (el agua → las aguas).
const pluralArticle = (article: string, gender: 'm' | 'f' | 'mf') => {
  const g = gender === 'mf' ? ARTICLE_GENDER[article] : gender;
  const definite = article === 'el' || article === 'la';
  return definite ? (g === 'f' ? 'las' : 'los') : g === 'f' ? 'unas' : 'unos';
};

// Checks the Spanish grammar of one item against the regular rules (SPEC
// Appendix B). Errors stop the build; warnings point at likely gaps.
export function validateEsItem(item: GrammarItem): GrammarIssue[] {
  const issues: GrammarIssue[] = [];
  const error = (message: string) => issues.push({ severity: 'error', message });
  const warn = (message: string) => issues.push({ severity: 'warning', message });
  const g = item.grammar;

  if (!g) {
    if (item.pos === 'noun') warn('noun without grammar: add its gender and plural');
    return issues;
  }
  if (g.lang !== 'es') return issues;

  switch (g.kind) {
    case 'verb': {
      const verb = g.reflexive ? item.text.replace(/se$/, '') : item.text;
      if (!verb.endsWith(g.conj)) {
        error(`"${item.text}" is not an -${g.conj} verb`);
        break;
      }
      const ruled = !g.irregular;
      if (!g.present) {
        if (!ruled || g.stemChange) error('irregular and stem-changing verbs need their present forms');
        break;
      }
      if (!ruled) break;
      const expected = presentOf(g.reflexive ? `${verb}se` : verb, g.stemChange);
      g.present.forEach((form, person) => {
        if (form !== expected[person]) error(`present ${PERSONS[person]}: "${form}", expected "${expected[person]}" (or mark the verb irregular)`);
      });
      break;
    }
    case 'noun': {
      const { article, word } = splitArticle(item.text);
      if (article && g.gender !== 'mf') {
        const stressedA = /^h?[aá]/.test(word) && g.gender === 'f' && (article === 'el' || article === 'un');
        if (ARTICLE_GENDER[article] !== g.gender && !stressedA) error(`article "${article}" does not match gender "${g.gender}"`);
      }
      if (g.plural && !g.irregularPlural) {
        const candidates = pluralCandidates(word).map((p) => (article ? `${pluralArticle(article, g.gender)} ${p}` : p));
        if (!candidates.includes(g.plural)) {
          error(`plural "${g.plural}" does not follow the rules (${candidates.join(' / ') || 'no regular plural'}); set irregularPlural if it is right`);
        }
      }
      if (g.feminine) {
        if (g.gender !== 'm') error('only a masculine noun lists its feminine; use gender "mf" when the word does not change');
        else {
          const prefix = article ? (article === 'un' ? 'una ' : 'la ') : '';
          const candidates = feminineCandidates(word).map((f) => `${prefix}${f}`);
          const ok = g.irregularFeminine ? g.feminine.startsWith(prefix) : candidates.includes(g.feminine);
          if (!ok) error(`feminine "${g.feminine}" does not follow the rules (${candidates.join(' / ') || 'no regular feminine'}); set irregularFeminine if it is right`);
        }
      }
      const against = (g.gender === 'm' && word.endsWith('a')) || (g.gender === 'f' && word.endsWith('o'));
      if (against && !g.genderException) warn(`gender "${g.gender}" against the ending of "${word}": set genderException so it is taught`);
      break;
    }
    case 'adj': {
      if (g.forms.ms !== item.text) error(`forms.ms "${g.forms.ms}" differs from text "${item.text}"`);
      const regular = adjectiveForms(g.forms.ms).some(
        (f) => f.fs === g.forms.fs && f.mp === g.forms.mp && f.fp === g.forms.fp,
      );
      if (!regular && !g.irregularForms) error('forms do not follow the agreement rules; set irregularForms if they are right');
      break;
    }
    case 'other':
      break;
  }
  return issues;
}
