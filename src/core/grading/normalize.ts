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

export const wordsOf = (text: string, code: LangCode): string[] =>
  normalizeAnswer(text, code).split(' ').filter(Boolean);
