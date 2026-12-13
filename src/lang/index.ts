import { en } from './en';
import { es } from './es';
import { tr } from './tr';
import { LANG_CODES, type LangCode, type LangModule, type LangPair, type LangRole, type MinimalPair } from './types';

export { LANG_CODES, type LangCode, type LangModule, type LangPair, type LangRole, type MinimalPair };

const MODULES: Record<LangCode, LangModule> = { en, es, tr };

export function langModule(code: LangCode): LangModule {
  const module = MODULES[code];
  if (!module) throw new Error(`No language module for "${code}"`);
  return module;
}

// The marked word naming the pair `a`/`b` belong to, or null when they are
// not a minimal pair of the language (either one may be the marked one).
export function minimalPairOf(module: LangModule, a: string, b: string): string | null {
  const pair = module.minimalPairs?.find(([marked, plain]) => (a === marked && b === plain) || (a === plain && b === marked));
  return pair ? pair[0] : null;
}

// The two-letter code for a three-letter one of a known language
// ("spa" → "es"); other codes unchanged.
export function twoLetterCode(code: string): string {
  return Object.values(MODULES).find((m) => m.iso3 === code)?.code ?? code;
}

export const isLangCode = (value: string): value is LangCode => (LANG_CODES as readonly string[]).includes(value);
