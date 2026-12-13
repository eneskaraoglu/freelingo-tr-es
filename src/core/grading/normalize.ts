import { langModule, type LangCode } from '../../lang';

// SPEC §6.3: typed answers are compared after normalization. Language
// specifics (locale, contractions, extra punctuation) come from src/lang.

const PUNCTUATION = /[.,!?;:"()\-–—]/g;

export function normalizeAnswer(text: string, code: LangCode): string {
  const lang = langModule(code);
  let s = text
    .normalize('NFC')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .toLocaleLowerCase(lang.locale);

  if (lang.expand) s = lang.expand(s);
  if (lang.extraPunctuation) s = s.replace(lang.extraPunctuation, ' ');

  return s
    .replace(PUNCTUATION, ' ')
    .replace(/(^|\s)'+|'+(?=\s|$)/g, '$1') // apostrophes only survive inside words
    .replace(/\s+/g, ' ')
    .trim();
}

// A normalized answer without the language's marked letters (Turkish ş → s,
// Spanish á → a), for comparisons that forgive a missing mark (SPEC §6.4).
export function foldAnswer(normalized: string, code: LangCode): string {
  const fold = langModule(code).fold;
  return fold ? normalized.replace(fold.letters, (c) => fold.map[c] ?? c) : normalized;
}

export const wordsOf = (text: string, code: LangCode): string[] =>
  normalizeAnswer(text, code).split(' ').filter(Boolean);
