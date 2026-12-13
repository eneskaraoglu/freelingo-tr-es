import type { LangModule } from '../types';

// Turkish rules. Typed answers without Turkish letters are accepted with a
// note (SPEC §6.4); hints match word stems because Turkish adds suffixes.
export const tr: LangModule = {
  code: 'tr',
  iso3: 'tur',
  locale: 'tr',
  fold: { letters: /[ışğçöü]/g, map: { ı: 'i', ş: 's', ğ: 'g', ç: 'c', ö: 'o', ü: 'u' } },
  suffixing: true,
};
