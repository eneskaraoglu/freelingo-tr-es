import { SOURCE_LANG } from '../config/langPair';
import { t as tr } from './tr/strings';

// Interface text in the source language (lang-pair.config.json). A new
// source language adds src/i18n/<code>/ with the same shape as tr.
const STRINGS = { tr } as const;

if (!(SOURCE_LANG in STRINGS)) throw new Error(`No interface strings for source language "${SOURCE_LANG}" in src/i18n`);

export const t: typeof tr = STRINGS[SOURCE_LANG as keyof typeof STRINGS];
