import { en } from './en';
import { es } from './es';
import { tr } from './tr';
import { LANG_CODES, type LangCode, type LangModule, type LangPair, type LangRole } from './types';

export { LANG_CODES, type LangCode, type LangModule, type LangPair, type LangRole };

const MODULES: Record<LangCode, LangModule> = { en, es, tr };

export function langModule(code: LangCode): LangModule {
  const module = MODULES[code];
  if (!module) throw new Error(`No language module for "${code}"`);
  return module;
}

export const isLangCode = (value: string): value is LangCode => (LANG_CODES as readonly string[]).includes(value);
