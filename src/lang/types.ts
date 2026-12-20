import type { GrammarIssue, GrammarItem } from './grammar';

// A language module holds everything the app needs to know about one
// language, as a source (interface/explanations) or as a target (taught).
// Core code never writes a language code itself: it asks the course which
// languages it uses (`Course.languages`) and looks the modules up here.

export const LANG_CODES = ['tr', 'en', 'es'] as const;
export type LangCode = (typeof LANG_CODES)[number];

// The two roles of a language pair.
export type LangRole = 'source' | 'target';
export type LangPair = Readonly<Record<LangRole, LangCode>>;

export type MinimalPair = readonly [marked: string, plain: string];

export type LangModule = {
  code: LangCode;
  // ISO 639-2 code, as some Android voices report it ("spa-ESP").
  iso3: string;
  // Locale for lower-casing typed answers (Turkish I/ı, İ/i).
  locale: string;
  // Punctuation of this language removed by normalization in addition to the
  // shared set, e.g. Spanish ¿ ¡ (SPEC §6.3).
  extraPunctuation?: RegExp;
  // Whole-word rewrites applied after lower-casing, e.g. English "don't" →
  // "do not", so both spellings are accepted (SPEC §6.3 step 5).
  expand?: (lowered: string) => string;
  // Letters a learner may type without their marks (Turkish ş → s): accepted
  // with a "spelled with" note (SPEC §6.4).
  fold?: { letters: RegExp; map: Readonly<Record<string, string>> };
  // Characters a learner's keyboard may lack, offered as keys above typed
  // answers in this language (SPEC Appendix B).
  specialChars?: readonly string[];
  // Words that differ only in their marks but mean something else
  // (Spanish tú/tu, año/ano): typing one for the other is graded
  // `correctWithTypo` with an explanation, not `correct` (SPEC Appendix B).
  // Each pair is [marked, plain]; the marked word names the pair, and the
  // interface language explains it (src/i18n/<source>/minimalPairs.ts).
  minimalPairs?: readonly MinimalPair[];
  // True when the difference between a typed and an expected word is a
  // learning target, so it is never forgiven as a typo (SPEC §6.4).
  isLearningTarget?: (typed: string, expected: string) => boolean;
  // Checks an item of a course that teaches this language, including its
  // `grammar` (SPEC §9.4 rule `grammar`).
  validateItem?: (item: GrammarItem) => GrammarIssue[];
  // Every written form of an item of a course that teaches this language
  // (Spanish: the noun without its article, the plural, verb and adjective
  // forms), so each counts as a course word and gets a hint (SPEC §6.4, §6.6).
  wordForms?: (item: GrammarItem) => string[];
  // Words take suffixes (Turkish "iyiyim" = iyi + -yim): word hints may match
  // a stem at the start of a word (SPEC §6.6).
  suffixing?: boolean;
};
