// eslint-disable-next-line @typescript-eslint/no-require-imports
const { checkCommitMessage } = require('../.githooks/check-commit-msg.js') as {
  checkCommitMessage: (raw: string) => string[];
};

const AI_TRAILER = ['Co-Authored-By: Claude', 'Fable <noreply@', 'anthropic.com>'].join(' ').replace('@ ', '@');

describe('commit-msg hook', () => {
  it.each([
    'feat(grading): accept answers without ¿ and ¡',
    'fix: keep the streak after midnight',
    'content(u01): ¡Hola! unit',
    'chore!: drop Node 20',
    'Merge branch main',
  ])('accepts "%s"', (message) => {
    expect(checkCommitMessage(`${message}\n`)).toEqual([]);
  });

  it.each(['Added stuff', 'feature: x', 'feat:no space', 'Feat(x): capital type'])('rejects the header "%s"', (message) => {
    expect(checkCommitMessage(message).length).toBeGreaterThan(0);
  });

  it('rejects AI attribution trailers and footers', () => {
    expect(checkCommitMessage(`feat: x\n\n${AI_TRAILER}\n`)).toHaveLength(1);
    expect(checkCommitMessage('feat: x\n\nGenerated with [Claude Code](https://claude.com/claude-code)\n')).toHaveLength(1);
  });

  it('ignores git comment lines and Windows line endings', () => {
    expect(checkCommitMessage('# Please enter the commit message\r\nfix: y\r\n# On branch main\r\n')).toEqual([]);
  });
});
