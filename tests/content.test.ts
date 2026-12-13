import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { knownDatasetsFrom, loadCourseFilesFromDisk } from '../scripts/contentFiles';
import { COURSE_ID, LANG_PAIR } from '../src/config/langPair';
import { validateCourse } from '../src/core/content/validate';

// Guards the real content in content/ (CI runs this on every push).
describe(`content/${COURSE_ID}`, () => {
  const root = join(__dirname, '..');
  const files = loadCourseFilesFromDisk(join(root, 'content', COURSE_ID));
  const knownDatasets = knownDatasetsFrom(readFileSync(join(root, 'docs', 'CONTENT_SOURCES.md'), 'utf8'));

  it('passes every validation rule', () => {
    expect(validateCourse(files, { knownDatasets, pair: LANG_PAIR }).errors).toEqual([]);
  });
});
