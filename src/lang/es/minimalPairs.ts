import type { MinimalPair } from '../types';

// Spanish words that differ from another word only by an accent or ñ, so a
// missing (or extra) mark changes the meaning (SPEC Appendix B, option B).
// [marked, plain]. Every pair needs an explanation in each interface
// language (src/i18n/<source>/minimalPairs.ts, checked by a test).
// Plural forms are listed when learners will type them.
export const ES_MINIMAL_PAIRS: readonly MinimalPair[] = [
  // Diacritical accent (tilde diacrítica)
  ['tú', 'tu'],
  ['él', 'el'],
  ['sí', 'si'],
  ['más', 'mas'],
  ['mí', 'mi'],
  ['té', 'te'],
  ['sé', 'se'],
  ['dé', 'de'],
  ['aún', 'aun'],
  // Question and exclamation words
  ['qué', 'que'],
  ['cómo', 'como'],
  ['dónde', 'donde'],
  ['adónde', 'adonde'],
  ['cuándo', 'cuando'],
  ['quién', 'quien'],
  ['quiénes', 'quienes'],
  ['cuál', 'cual'],
  ['cuáles', 'cuales'],
  ['cuánto', 'cuanto'],
  ['cuánta', 'cuanta'],
  ['cuántos', 'cuantos'],
  ['cuántas', 'cuantas'],
  // Stress that makes another word
  ['está', 'esta'],
  ['estás', 'estas'],
  ['papá', 'papa'],
  // ñ
  ['año', 'ano'],
  ['años', 'anos'],
  ['uña', 'una'],
  ['caña', 'cana'],
];
