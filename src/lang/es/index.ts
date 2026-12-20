import type { LangModule } from '../types';
import { ES_MINIMAL_PAIRS } from './minimalPairs';
import { validateEsItem } from './validateItem';
import { esWordForms } from './wordForms';

const ARTICLES = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'lo']);
const GENDER_VOWELS = new Set(['o', 'a', 'e']);

// The endings that carry Spanish grammar are learning targets for Turkish
// speakers (Turkish has no gender and no article), so they are never
// forgiven as typos (SPEC §6.4, Appendix B). Words come in folded (no marks).
function isLearningTarget(typed: string, expected: string): boolean {
  if (ARTICLES.has(typed) && ARTICLES.has(expected)) return true;
  // Changed final vowel: bonito/bonita, hablo/habla (gender, person).
  if (typed.length === expected.length && typed.slice(0, -1) === expected.slice(0, -1)) {
    if (GENDER_VOWELS.has(typed.slice(-1)) && GENDER_VOWELS.has(expected.slice(-1))) return true;
  }
  // Added or missing final -s / -n: chico/chicos, habla/hablan (number, person).
  const [shorter, longer] = typed.length < expected.length ? [typed, expected] : [expected, typed];
  return longer.length === shorter.length + 1 && longer.startsWith(shorter) && /[sn]$/.test(longer);
}

// European Spanish (España) rules (SPEC Appendix B).
export const es: LangModule = {
  code: 'es',
  iso3: 'spa',
  locale: 'es',
  // Inverted question and exclamation marks are never required (owner decision).
  extraPunctuation: /[¿¡]/g,
  // A missing accent or ñ is accepted with an "accented spelling" note
  // (owner decision, option B), unless it makes another word (minimalPairs).
  fold: { letters: /[áéíóúüñ]/g, map: { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u', ñ: 'n' } },
  specialChars: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  minimalPairs: ES_MINIMAL_PAIRS,
  isLearningTarget,
  validateItem: validateEsItem,
  wordForms: esWordForms,
};
