import { langModule, minimalPairOf, type LangCode, type LangModule, type LangPair, type LangRole } from '../../lang';
import type { Exercise } from '../content/schema';
import { editDistance } from './editDistance';
import { feedbackFor } from './feedback';
import { foldAnswer, normalizeAnswer } from './normalize';
import type { GradeOutcome } from './types';

type TypeAnswer = Extract<Exercise, { type: 'typeAnswer' }>;
// Every word the course teaches, per role, normalized (core/content/courseWords.ts).
export type CourseWords = Readonly<Record<LangRole, ReadonlySet<string>>>;

// SPEC §6.4 constants.
const MIN_TYPO_WORD_LENGTH = 5;
const MAX_TYPO_WORDS = 2;

// The language a typed answer is in: toTarget asks for the taught language.
export const answerRole = (direction: TypeAnswer['direction']): LangRole => (direction === 'toTarget' ? 'target' : 'source');

const markedLetters = (lang: LangModule, s: string) => (lang.fold ? (s.match(lang.fold.letters)?.length ?? 0) : 0);

// Course words without their marks: typed words are compared folded, so a
// course word with marks (española) must be found as "espanola" too.
const foldedWords = new WeakMap<ReadonlySet<string>, Map<LangCode, ReadonlySet<string>>>();
function foldedCourseWords(words: ReadonlySet<string>, code: LangCode): ReadonlySet<string> {
  const byLang = foldedWords.get(words) ?? new Map<LangCode, ReadonlySet<string>>();
  foldedWords.set(words, byLang);
  let folded = byLang.get(code);
  if (!folded) {
    folded = new Set([...words].map((w) => foldAnswer(w, code)));
    byLang.set(code, folded);
  }
  return folded;
}

// Is `typed` an acceptable typo of `expected`? Learning targets of the
// answer's language are always strict (§6.4, §2.7).
function isTypo(typed: string, expected: string, lang: LangModule, words: ReadonlySet<string>): boolean {
  if (lang.isLearningTarget?.(typed, expected)) return false;
  if ([...expected].length < MIN_TYPO_WORD_LENGTH) return false;
  if (words.has(typed)) return false; // another real word, e.g. horse/house (both folded)
  return editDistance(typed, expected) <= 1;
}

export function gradeTypeAnswer(
  exercise: TypeAnswer,
  typedText: string,
  options: { courseWords: CourseWords; usedHint: boolean; languages: LangPair },
): GradeOutcome {
  const role = answerRole(exercise.direction);
  const code = options.languages[role];
  const lang = langModule(code);
  const base = { usedHint: options.usedHint, correctAnswer: exercise.answers[0] };
  const typed = normalizeAnswer(typedText, code);
  if (!typed) return { ...base, result: 'wrong' };

  const accepted = exercise.answers.map((original) => ({ original, norm: normalizeAnswer(original, code) }));
  const comparable = (s: string) => foldAnswer(s, code);
  const unmarked = (norm: string) => markedLetters(lang, norm) > markedLetters(lang, typed);
  const typedRaw = typed.split(' ');
  const typedWords = comparable(typed).split(' ');

  // Words typed with the right letters but wrong marks where that makes
  // another word (tú/tu): correct with a typo, explained (Appendix B).
  const pairHits = (expectedWords: string[]) =>
    expectedWords.flatMap((expected, i) => {
      const t = typedRaw[i]!;
      const pair = t !== expected && comparable(t) === comparable(expected) ? minimalPairOf(lang, t, expected) : null;
      return pair ? [{ expected, pair }] : [];
    });
  const withPairs = (hits: { expected: string; pair: string }[]) =>
    hits.length > 0 ? { minimalPairs: { lang: code, words: hits.map((h) => h.pair) } } : {};

  // 1. Exact match.
  if (accepted.some((a) => a.norm === typed)) return { ...base, result: 'correct' };

  // 2. Typed without (or with other) marks of the language (§6.4). An answer
  //    whose marks only change the spelling wins over one where they change
  //    the meaning.
  const folded = accepted
    .filter((a) => comparable(a.norm) === typedWords.join(' '))
    .map((a) => ({ ...a, hits: pairHits(a.norm.split(' ')) }))
    .sort((a, b) => a.hits.length - b.hits.length)[0];
  if (folded && folded.hits.length === 0) return { ...base, result: 'correct', diacriticFallback: code };
  if (folded) {
    return {
      ...base,
      result: 'correctWithTypo',
      fixedAnswer: folded.original,
      typoWords: folded.hits.map((h) => h.expected),
      diacriticFallback: code,
      ...withPairs(folded.hits),
    };
  }

  // 3. Typos: same number of words, compared word by word; fewest typos wins.
  let best: { original: string; norm: string; typoWords: string[]; hits: { expected: string; pair: string }[] } | null = null;
  for (const a of accepted) {
    const expectedWords = a.norm.split(' ');
    if (expectedWords.length !== typedWords.length) continue;
    const hits = pairHits(expectedWords);
    const typoWords: string[] = [];
    let ok = true;
    expectedWords.forEach((expected, i) => {
      const t = typedWords[i]!;
      if (t === comparable(expected)) {
        if (hits.some((h) => h.expected === expected && typedRaw[i] !== expected)) typoWords.push(expected);
        return;
      }
      if (isTypo(t, comparable(expected), lang, foldedCourseWords(options.courseWords[role], code))) typoWords.push(expected);
      else ok = false;
    });
    if (ok && typoWords.length <= MAX_TYPO_WORDS && (!best || typoWords.length < best.typoWords.length)) {
      best = { ...a, typoWords, hits };
    }
  }
  if (best) {
    return {
      ...base,
      result: 'correctWithTypo',
      fixedAnswer: best.original,
      typoWords: best.typoWords,
      ...(unmarked(best.norm) ? { diacriticFallback: code } : {}),
      ...withPairs(best.hits),
    };
  }
  const feedbackNote = feedbackFor(exercise.feedback, typedText, code);
  return { ...base, result: 'wrong', ...(feedbackNote ? { feedbackNote } : {}) };
}
