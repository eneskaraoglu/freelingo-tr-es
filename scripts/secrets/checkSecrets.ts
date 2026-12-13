// Guards the public repo: no tracked file may be a secret or contain one
// (docs/BUILD.md, CLAUDE.md "Git rules"). Only `*.example` templates of
// secret files are allowed. Pure, so it is unit tested; the CLI in
// scripts/check-secrets.ts feeds it the output of `git ls-files`.

export type TrackedFile = { path: string; content: string | null }; // null = binary / unreadable
export type SecretProblem = { path: string; reason: string };

const FORBIDDEN_NAMES: { test: (base: string, path: string) => boolean; reason: string }[] = [
  { test: (b) => b === 'google-services.json' || b === 'GoogleService-Info.plist', reason: 'Firebase config file' },
  { test: (b) => b === 'keystore.properties' || b === 'key.properties', reason: 'signing properties' },
  { test: (b) => b === 'local.properties', reason: 'machine-local Android properties' },
  { test: (b) => b === '.env' || (b.startsWith('.env.') && b !== '.env.example'), reason: 'environment file' },
  { test: (b) => /\.(jks|keystore|p8|p12|pem|key|mobileprovision)$/i.test(b), reason: 'key or certificate file' },
  { test: (b) => /\.(aab|apk|ipa)$/i.test(b), reason: 'build output' },
  { test: (b) => /^play-service-account.*\.json$/i.test(b), reason: 'Play service account' },
  { test: (_b, p) => p.split('/').includes('credentials'), reason: 'credentials folder' },
];

// Written so that this file's own source text never matches them.
const FORBIDDEN_CONTENT: { pattern: RegExp; reason: string }[] = [
  { pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, reason: 'private key' },
  { pattern: /"private_key"\s*:/, reason: 'service-account private key' },
  { pattern: /AIza[0-9A-Za-z_-]{35}/, reason: 'Google API key' },
  { pattern: /ca-app-pub-\d{16}[~/]\d{10}/, reason: 'AdMob ID' },
  { pattern: /^\s*(storePassword|keyPassword)\s*=\s*\S/m, reason: 'signing password' },
];

const baseName = (path: string) => path.split('/').pop() ?? path;
const isTemplate = (path: string) => path.endsWith('.example');

export function findSecretProblems(files: readonly TrackedFile[]): SecretProblem[] {
  const problems: SecretProblem[] = [];
  for (const { path, content } of files) {
    const normalized = path.replace(/\\/g, '/');
    if (isTemplate(normalized)) continue;
    const name = FORBIDDEN_NAMES.find((rule) => rule.test(baseName(normalized), normalized));
    if (name) {
      problems.push({ path: normalized, reason: name.reason });
      continue;
    }
    if (content === null) continue;
    for (const { pattern, reason } of FORBIDDEN_CONTENT) {
      if (pattern.test(content)) problems.push({ path: normalized, reason });
    }
  }
  return problems;
}
