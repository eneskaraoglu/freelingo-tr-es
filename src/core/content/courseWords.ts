import { wordsOf } from '../grading/normalize';
import type { CourseWords } from '../grading/typeAnswer';
import type { LangPair } from '../../lang/types';
import type { Course } from './buildCourse';
import type { ContentItem } from './schema';
import { formsOf } from './wordForms';

// Every word the course teaches, per language role, normalized, with every
// form of a target-language word (hablo, casas). Used to refuse a "typo"
// that is really a different word (SPEC §6.4).
export const courseWords = (course: Course): CourseWords => wordsOfItems(course.items.values(), course.languages);

// The same from items alone (the validator has no built course).
export function wordsOfItems(items: Iterable<ContentItem>, languages: LangPair): CourseWords {
  const { source: sourceLang, target: targetLang } = languages;
  const target = new Set<string>();
  const source = new Set<string>();
  for (const item of items) {
    formsOf(item, targetLang).forEach((form) => wordsOf(form, targetLang).forEach((w) => target.add(w)));
    item.translations.forEach((t) => wordsOf(t, sourceLang).forEach((w) => source.add(w)));
  }
  return { source, target };
}
