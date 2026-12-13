// npm run gen:content – writes src/data/bundledContent.generated.ts from the
// configured course's course.json (scripts/content/bundledSource.ts).
// With --check (npm run check, CI) it only fails if the file is out of date.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { COURSE_ID } from '../src/config/langPair';
import { bundledSource } from './content/bundledSource';

const root = join(__dirname, '..');
const out = join(root, 'src', 'data', 'bundledContent.generated.ts');
const course = JSON.parse(readFileSync(join(root, 'content', COURSE_ID, 'course.json'), 'utf8'));
const source = bundledSource(course, COURSE_ID);
const current = existsSync(out) ? readFileSync(out, 'utf8').replace(/\r\n/g, '\n') : null;

if (process.argv.includes('--check')) {
  if (current !== source) {
    console.error('src/data/bundledContent.generated.ts is out of date: run `npm run gen:content`.');
    process.exit(1);
  }
  console.log('bundledContent.generated.ts is up to date.');
} else if (current !== source) {
  writeFileSync(out, source);
  console.log(`Wrote ${out}`);
} else {
  console.log('bundledContent.generated.ts is already up to date.');
}
