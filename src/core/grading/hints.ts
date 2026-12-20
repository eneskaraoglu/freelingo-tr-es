import { langModule, type LangPair } from '../../lang';
import type { ContentItem, Exercise } from '../content/schema';
import { formsOf } from '../content/wordForms';
import { normalizeAnswer } from './normalize';

// Free word hints (SPEC §6.6): tap a word of the prompt to see its
// translation from the exercise's own items.

export const promptWords = (prompt: string): string[] => prompt.split(/\s+/).filter(Boolean);

type Direction = Extract<Exercise, { type: 'typeAnswer' }>['direction'];

const MIN_STEM = 3;

export function hintFor(word: string, direction: Direction, items: readonly ContentItem[], languages: LangPair): string | null {
  if (direction === 'toSource') {
    // Target-language prompt: the item whose text or one of its forms
    // (hablo, casas, la casa → casa) is the word.
    const target = languages.target;
    const w = normalizeAnswer(word, target);
    return items.find((i) => formsOf(i, target).some((f) => normalizeAnswer(f, target) === w))?.translations[0] ?? null;
  }
  // Source-language prompt: exact translation first; for a suffixing
  // language also a translation the word starts with ("iyiyim" = iyi + -yim).
  const source = languages.source;
  const w = normalizeAnswer(word, source);
  const exact = items.find((i) => i.translations.some((t) => normalizeAnswer(t, source) === w));
  if (exact) return exact.text;
  if (!langModule(source).suffixing) return null;
  const stem = items.find((i) =>
    i.translations.some((tr) => {
      const t = normalizeAnswer(tr, source);
      return t.length >= MIN_STEM && !t.includes(' ') && w.startsWith(t);
    }),
  );
  return stem?.text ?? null;
}
