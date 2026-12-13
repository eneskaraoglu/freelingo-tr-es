import { z } from 'zod';

import { EsGrammarSchema } from './es/grammarSchema';

// An item's grammar, written for the course's target language (`lang`).
// Each language adds its schema here; the validator checks that `lang` is
// the course's `toLang` and lets the language module check the rest.
export const GrammarSchema = z.union([EsGrammarSchema]);
export type Grammar = z.infer<typeof GrammarSchema>;

export type GrammarIssue = { severity: 'error' | 'warning'; message: string };
export type GrammarItem = { text: string; pos?: string; grammar?: Grammar };
