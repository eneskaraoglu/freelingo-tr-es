import pair from '../../../lang-pair.config.json';
import pkg from '../../../package.json';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const appConfig = require('../../../app.config.js') as () => {
  expo: {
    name: string;
    slug: string;
    version: string;
    userInterfaceStyle: string;
    ios: { bundleIdentifier: string };
    android: { package: string; versionCode: number; adaptiveIcon: { backgroundColor: string } };
  };
};
const app = appConfig();

// SPEC §8.10: "Sistem" follows the phone's light/dark setting. The native
// app only reports dark mode when the UI style is automatic, and on Android
// Expo needs expo-system-ui for that (with "light" every phone looks light).
describe('app config for the theme setting', () => {
  it('lets the system appearance through', () => {
    expect(app.expo.userInterfaceStyle).toBe('automatic');
  });

  it('includes expo-system-ui, which Android needs for it', () => {
    expect(Object.keys(pkg.dependencies)).toContain('expo-system-ui');
  });
});

// Store identity comes only from lang-pair.config.json.
describe('app identity from the language-pair config', () => {
  it('uses the configured package name on Android and iOS', () => {
    expect(app.expo.android.package).toBe(pair.packageName);
    expect(app.expo.ios.bundleIdentifier).toBe(pair.packageName);
  });

  it('uses the configured name, slug, version and versionCode', () => {
    expect(app.expo).toMatchObject({ name: pair.appName, slug: pair.slug, version: pair.version });
    expect(app.expo.android.versionCode).toBe(pair.versionCode);
  });

  it('keeps package.json in step with the config', () => {
    expect(pkg.name).toBe(pair.slug);
    expect(pkg.version).toBe(pair.version);
  });
});
