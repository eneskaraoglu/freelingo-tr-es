import { findSecretProblems } from '../checkSecrets';

// Secret-looking strings are built from parts so this test file itself
// never trips the checker.
const BEGIN_KEY = ['-----BEGIN', 'RSA PRIVATE KEY-----'].join(' ');
const ADMOB = ['ca-app-pub', '1234567890123456~1234567890'].join('-');
const API_KEY = 'AIza' + 'x'.repeat(35);
const PASSWORD_LINE = ['storePassword', 'hunter2'].join('=');

const file = (path: string, content: string | null = 'ok') => ({ path, content });

describe('findSecretProblems', () => {
  it.each([
    'android/app/google-services.json',
    'GoogleService-Info.plist',
    'keystore.properties',
    'android/local.properties',
    '.env',
    '.env.production',
    'upload.jks',
    'debug.keystore',
    'release/app-release.aab',
    'play-service-account-123.json',
    'credentials/notes.txt',
  ])('rejects the secret file %s', (path) => {
    expect(findSecretProblems([file(path)])).toHaveLength(1);
  });

  it.each(['keystore.properties.example', '.env.example', 'google-services.json.example'])(
    'allows the template %s',
    (path) => {
      expect(findSecretProblems([file(path, PASSWORD_LINE)])).toEqual([]);
    },
  );

  it.each([
    ['a private key', BEGIN_KEY],
    ['an AdMob ID', `const id = "${ADMOB}";`],
    ['a Google API key', `key: ${API_KEY}`],
    ['a signing password', `keyAlias=upload\n${PASSWORD_LINE}\n`],
  ])('rejects a file containing %s', (_label, content) => {
    expect(findSecretProblems([file('src/x.ts', content)])).toHaveLength(1);
  });

  it('accepts ordinary files and skips binary ones', () => {
    expect(findSecretProblems([file('src/app.ts', 'export const a = 1;'), file('assets/icon.png', null)])).toEqual([]);
  });

  it('normalizes Windows paths', () => {
    expect(findSecretProblems([file('android\\app\\google-services.json')])[0]?.path).toBe('android/app/google-services.json');
  });
});
