// npm run check:secrets – fails if a tracked (or staged) file is a secret or
// contains one (scripts/secrets/checkSecrets.ts). Runs in `npm run check` and CI.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { findSecretProblems, type TrackedFile } from './secrets/checkSecrets';

const root = join(__dirname, '..');
const BINARY = /\.(png|jpe?g|gif|webp|ico|wav|mp3|ttf|otf|zip)$/i;

const listed = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

const files: TrackedFile[] = listed.map((path) => {
  const full = join(root, path);
  const content = BINARY.test(path) || !existsSync(full) ? null : readFileSync(full, 'utf8');
  return { path, content };
});

const problems = findSecretProblems(files);
if (problems.length) {
  console.error('Secret check failed: these files must not be committed:');
  problems.forEach((p) => console.error(`  ${p.path} – ${p.reason}`));
  process.exit(1);
}
console.log(`Secret check passed (${files.length} files).`);
