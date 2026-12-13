import type { LangModule } from '../types';

// Spanish (European) rules. Phase 1: normalization only; accent folding,
// minimal pairs and strict typo rules follow in Phase 2 (PROGRESS.md).
export const es: LangModule = {
  code: 'es',
  locale: 'es',
  // Inverted question and exclamation marks are never required (owner decision).
  extraPunctuation: /[¿¡]/g,
};
