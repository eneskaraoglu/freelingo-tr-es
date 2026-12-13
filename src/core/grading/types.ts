import type { LangCode } from '../../lang/types';
import type { GradeResult } from '../srs/ratings';

// What grading one answer produces (SPEC §6.1). `itemResults` is set by
// exercises that grade each item separately, like matchPairs (§6.2).
export type GradeOutcome = {
  result: GradeResult;
  usedHint: boolean;
  correctAnswer?: string;
  fixedAnswer?: string; // correctWithTypo: the answer with the typo corrected
  itemResults?: Record<string, GradeResult>;
  message?: string; // short extra result, e.g. "3/4" pairs right first try
  questionsRight?: string; // reading: "2/3" questions right
  typoWords?: string[]; // correctWithTypo: the corrected words (§6.5)
  // Typed without the marked letters of this language, e.g. Turkish ş or
  // Spanish á (§6.4); the feedback shows the correct spelling.
  diacriticFallback?: LangCode;
  // correctWithTypo because a missing or extra mark made another word
  // (Spanish tú/tu): the marked word of each pair, explained by the
  // interface (SPEC Appendix B).
  minimalPairs?: { lang: LangCode; words: string[] };
  // wrong: the note the content wrote for this known wrong answer.
  feedbackNote?: string;
  // The learner's own rating of a speaking exercise (§6.9). Practice only:
  // no memory rating, no accuracy or XP effect, never repeated.
  selfCheck?: 'good' | 'retry';
};
