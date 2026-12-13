import type { LangCode } from '../../lang/types';
import { foldAnswer, normalizeAnswer } from './normalize';

export type FeedbackEntry = { answer: string; note: string };

// The note written for a known wrong answer (SPEC §6.5, Appendix B), matched
// after normalization and without marks, so "me gusto el cafe" finds
// "Me gusto el café.".
export function feedbackFor(entries: readonly FeedbackEntry[] | undefined, given: string, code: LangCode): string | undefined {
  if (!entries?.length) return undefined;
  const key = (text: string) => foldAnswer(normalizeAnswer(text, code), code);
  const typed = key(given);
  return entries.find((e) => key(e.answer) === typed)?.note;
}
