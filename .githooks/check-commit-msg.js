// Commit message rules (CLAUDE.md "Git rules"): Conventional Commits, and no
// AI attribution. Plain CommonJS so git can run it without a build step.
const TYPES = ['feat', 'fix', 'content', 'docs', 'test', 'refactor', 'perf', 'style', 'chore', 'build', 'ci', 'release', 'revert'];
const HEADER = new RegExp(`^(${TYPES.join('|')})(\\([a-z0-9 ,._/-]+\\))?!?: \\S.*$`);
const EXEMPT = /^(Merge |Revert "|fixup! |squash! |amend! )/;
const ATTRIBUTION = [
  /co-authored-by:.*(claude|anthropic)/i,
  /generated (with|by) \[?claude/i,
  /noreply@anthropic\.com/i,
  /🤖/u,
];
const MAX_HEADER = 100;

function checkCommitMessage(raw) {
  const lines = raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((line) => !line.startsWith('#')); // git's comment lines
  const header = (lines.find((line) => line.trim() !== '') ?? '').trim();
  const errors = [];
  if (!EXEMPT.test(header)) {
    if (!HEADER.test(header)) {
      errors.push(`header must follow Conventional Commits: "type(scope): summary" with type in ${TYPES.join('|')}`);
    }
    if (header.length > MAX_HEADER) errors.push(`header is longer than ${MAX_HEADER} characters`);
  }
  for (const line of lines) {
    if (ATTRIBUTION.some((pattern) => pattern.test(line))) errors.push(`AI attribution is not allowed: "${line.trim()}"`);
  }
  return errors;
}

module.exports = { checkCommitMessage };

if (require.main === module) {
  const file = process.argv[2];
  const errors = checkCommitMessage(require('node:fs').readFileSync(file, 'utf8'));
  if (errors.length) {
    console.error('Commit message rejected:');
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }
}
