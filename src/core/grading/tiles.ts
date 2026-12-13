import type { LangCode } from '../../lang/types';
import { feedbackFor, type FeedbackEntry } from './feedback';
import { normalizeAnswer } from './normalize';
import type { GradeOutcome } from './types';

// Word tiles for wordBank and listenTap (SPEC §6.2). Tiles are the answer's
// words as written, without surrounding punctuation; apostrophes inside a
// word stay ("I'm").
export function tileWords(answer: string): string[] {
  return answer
    .split(/\s+/)
    .map((w) => w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, ''))
    .filter(Boolean);
}

// Correct when the built tiles read the same as the canonical answer after
// normalization (§6.3): case and punctuation do not matter, order does.
export function gradeTiles(
  answer: string,
  lang: LangCode,
  built: readonly string[],
  usedHint: boolean,
  feedback?: readonly FeedbackEntry[],
): GradeOutcome {
  const same = normalizeAnswer(built.join(' '), lang) === normalizeAnswer(answer, lang);
  if (same) return { result: 'correct', usedHint, correctAnswer: answer };
  const feedbackNote = feedbackFor(feedback, built.join(' '), lang);
  return { result: 'wrong', usedHint, correctAnswer: answer, ...(feedbackNote ? { feedbackNote } : {}) };
}
