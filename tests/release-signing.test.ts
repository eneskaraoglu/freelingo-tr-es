// eslint-disable-next-line @typescript-eslint/no-require-imports
const { addReleaseSigning } = require('../plugins/withReleaseSigning.js') as {
  addReleaseSigning: (gradle: string) => string;
};

// Shape of the build.gradle that `expo prebuild` writes (trimmed).
const TEMPLATE = `apply plugin: "com.android.application"

android {
    namespace 'com.example.app'
    signingConfigs {
        debug {
            storeFile file('debug.keystore')
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
            minifyEnabled false
        }
    }
}
`;

describe('withReleaseSigning', () => {
  const out = addReleaseSigning(TEMPLATE);

  it('reads the key only from keystore.properties at the repo root', () => {
    expect(out).toContain("rootProject.file('../keystore.properties')");
    expect(out).not.toMatch(/FREELINGO_UPLOAD|project\.hasProperty/);
  });

  it('signs release builds with the release config and keeps debug on the debug key', () => {
    expect(out).toMatch(/release\s*\{\s*signingConfig releaseKeystoreFile\.exists\(\) \? signingConfigs\.release : null/);
    expect(out).toMatch(/debug\s*\{\s*signingConfig signingConfigs\.debug/);
    expect(out).toMatch(/signingConfigs\s*\{\s*release\s*\{/);
  });

  it('leaves the release unsigned without keystore.properties (an empty signing config fails the build)', () => {
    expect(out).toContain('signingConfig releaseKeystoreFile.exists() ? signingConfigs.release : null');
    expect(out).not.toMatch(/release\s*\{\s*signingConfig signingConfigs\.debug/);
  });

  it('is idempotent across repeated prebuilds', () => {
    expect(addReleaseSigning(out)).toBe(out);
  });
});
