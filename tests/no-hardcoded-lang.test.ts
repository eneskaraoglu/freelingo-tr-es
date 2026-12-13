import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// CLAUDE.md "Language-pair terminology": app code never names a language.
// Codes, locales and names live in src/lang (rules), src/i18n (interface
// text) and src/config (lang-pair.config.json); everything else asks those.
// Tests are exempt: their fixtures are a small `tr -> en` course on purpose.

const root = join(__dirname, '..');
const ALLOWED = [/^src\/lang\//, /^src\/i18n\//, /^src\/config\//, /\/__tests__\//, /^src\/data\/bundledContent\.generated\.ts$/];

const FORBIDDEN: { pattern: RegExp; what: string }[] = [
  { pattern: /(['"`])(en|tr|es|zh)\1/, what: 'a quoted language code' },
  { pattern: /\b[a-z]{2}[-_][A-Z]{2}\b/, what: 'a locale' },
  { pattern: /(['"`])[a-z]{2}-[a-z]{2}(\.|\1)/, what: 'a language-pair ID' },
  { pattern: /İngilizce|İspanyolca|Türkçe|Çince|English|Spanish|Turkish|Chinese/, what: 'a language name' },
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

// Comments may explain things in any language's terms; only code counts.
const withoutComments = (text: string) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => line.replace(/(^|[^:'"`])\/\/.*$/, '$1'));

describe('no hard-coded language in app code', () => {
  const files = sourceFiles(join(root, 'src'))
    .map((full) => ({ full, path: relative(root, full).replace(/\\/g, '/') }))
    .filter(({ path }) => !ALLOWED.some((allowed) => allowed.test(path)));

  it('checks a meaningful number of files', () => {
    expect(files.length).toBeGreaterThan(50);
  });

  it('finds no language codes, locales, pair IDs or language names outside src/lang, src/i18n and src/config', () => {
    const problems: string[] = [];
    for (const { full, path } of files) {
      withoutComments(readFileSync(full, 'utf8')).forEach((line, i) => {
        for (const { pattern, what } of FORBIDDEN) {
          if (pattern.test(line)) problems.push(`${path}:${i + 1} has ${what}: ${line.trim()}`);
        }
      });
    }
    expect(problems).toEqual([]);
  });

  it('would catch a hard-coded locale or name (self-check)', () => {
    const lines = withoutComments("const LANGUAGE = 'en-US';\nconst label = 'İngilizcesi';\nconst ok = 1; // English comment");
    const hits = lines.filter((line) => FORBIDDEN.some(({ pattern }) => pattern.test(line)));
    expect(hits).toHaveLength(2);
  });
});
