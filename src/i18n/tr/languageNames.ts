import type { LangCode } from '../../lang/types';

// Language names in Turkish, in the forms the interface needs. Turkish
// suffixes follow vowel harmony, so each form is written out instead of
// being built from the name ("İngilizcesi", "İspanyolcası", "Çincesi").
export type LanguageName = {
  name: string; // İspanyolca
  possessive: string; // İspanyolcası (hangisi?)
  possessiveAccusative: string; // İspanyolcasını (göster)
  spelledWith: string; // note when an answer was typed without the language's marks
};

export const languageNames: Record<LangCode, LanguageName> = {
  tr: { name: 'Türkçe', possessive: 'Türkçesi', possessiveAccusative: 'Türkçesini', spelledWith: 'Türkçe harflerle' },
  en: { name: 'İngilizce', possessive: 'İngilizcesi', possessiveAccusative: 'İngilizcesini', spelledWith: 'Doğru yazılışı' },
  es: { name: 'İspanyolca', possessive: 'İspanyolcası', possessiveAccusative: 'İspanyolcasını', spelledWith: 'Aksanlı yazılışı' },
};
