// TEMPORARY (Phase 0): hand-written imports for the seed unit. Phase 1
// replaces this file with one generated from course.json.
import course from '../../content/tr-es/course.json';
import items from '../../content/tr-es/items.json';
import u01 from '../../content/tr-es/units/u01.json';
import { buildCourse, type Course } from '../core/content/buildCourse';
import type { CourseFiles } from '../core/content/schema';
import { validateCourse } from '../core/content/validate';

// Content ships inside the app (SPEC §9.1). Metro needs static imports, so
// every new unit file must be added here; validation reports a unit that
// course.json lists but this map lacks.
export const bundledUnits = { 'u01.json': u01 };
// Reference sheets (SPEC §9.5); every file listed in course.json's sheetFiles must be here.
export const bundledSheets: Record<string, unknown> = {};
const files = { course, items, units: bundledUnits, sheets: bundledSheets };

let cached: Course | null = null;

export function loadBundledCourse(): Course {
  if (cached) return cached;
  const { errors } = validateCourse(files);
  if (errors.length > 0) {
    const first = errors[0]!;
    throw new Error(`Invalid bundled content (${errors.length} errors), first: ${first.file} ${first.id ?? ''} ${first.message}`);
  }
  cached = buildCourse(files as CourseFiles);
  return cached;
}
