import { LANG_PAIR } from '../config/langPair';
import { buildCourse, type Course } from '../core/content/buildCourse';
import type { CourseFiles } from '../core/content/schema';
import { validateCourse } from '../core/content/validate';
import { bundledFiles } from './bundledContent.generated';

// Content ships inside the app (SPEC §9.1). The imports are generated from
// course.json (`npm run gen:content`); validation also checks that the
// course is written for this app's language pair (lang-pair.config.json).
export { bundledSheets, bundledUnits } from './bundledContent.generated';

let cached: Course | null = null;

export function loadBundledCourse(): Course {
  if (cached) return cached;
  const { errors } = validateCourse(bundledFiles, { pair: LANG_PAIR });
  if (errors.length > 0) {
    const first = errors[0]!;
    throw new Error(`Invalid bundled content (${errors.length} errors), first: ${first.file} ${first.id ?? ''} ${first.message}`);
  }
  cached = buildCourse(bundledFiles as CourseFiles);
  return cached;
}
