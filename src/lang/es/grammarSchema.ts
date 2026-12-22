import { z } from 'zod';

// Spanish grammar of an item (`items.json` → `grammar`, SPEC Appendix B).
// Checked by validateEsItem; the app can use it for tables and feedback.
const Word = z.string().min(1);
const Regional = z.strictObject({ latam: z.string().optional() }).optional();

export const EsGrammarSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    lang: z.literal('es'),
    kind: z.literal('noun'),
    gender: z.enum(['m', 'f', 'mf']),
    // With its article, like `text` ("las casas"); omitted when uncountable.
    plural: Word.optional(),
    // The plural does not follow pluralCandidates (joven → jóvenes): a person checked it.
    irregularPlural: z.literal(true).optional(),
    // Gender against the ending: el día, la mano, el problema.
    genderException: z.literal(true).optional(),
    // Feminine of a masculine noun for a person, with its article: la médica.
    feminine: Word.optional(),
    // The feminine does not follow feminineCandidates (actor → actriz): a person checked it.
    irregularFeminine: z.literal(true).optional(),
    regional: Regional,
  }),
  z.strictObject({
    lang: z.literal('es'),
    kind: z.literal('adj'),
    forms: z.strictObject({ ms: Word, fs: Word, mp: Word, fp: Word }),
    // Forms that do not follow adjectiveForms: a person checked them.
    irregularForms: z.literal(true).optional(),
    // Short form before a masculine singular noun: buen, gran.
    apocope: Word.optional(),
    regional: Regional,
  }),
  z.strictObject({
    lang: z.literal('es'),
    kind: z.literal('verb'),
    conj: z.enum(['ar', 'er', 'ir']),
    irregular: z.boolean(),
    stemChange: z.enum(['e>ie', 'o>ue', 'e>i', 'u>ue']).optional(),
    reflexive: z.boolean().optional(),
    // yo, tú, él/ella/usted, nosotros, vosotros, ellos/ustedes.
    present: z.tuple([Word, Word, Word, Word, Word, Word]).optional(),
    regional: Regional,
  }),
  z.strictObject({ lang: z.literal('es'), kind: z.literal('other'), regional: Regional }),
]);

export type EsGrammar = z.infer<typeof EsGrammarSchema>;
