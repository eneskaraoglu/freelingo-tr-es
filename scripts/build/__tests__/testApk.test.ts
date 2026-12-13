import { newestBuildTools, testApkName } from '../testApk';

describe('test APK helpers', () => {
  it('names the APK after the app, version and version code', () => {
    expect(testApkName({ slug: 'freelingo-tr-es', version: '1.0.0', versionCode: 1 })).toBe('freelingo-tr-es-1.0.0-1-test.apk');
  });

  it('picks the newest build-tools version', () => {
    expect(newestBuildTools(['34.0.0', '35.0.0', '35.0.0-rc1', '9.0.0', 'notes'])).toBe('35.0.0');
    expect(newestBuildTools([])).toBeUndefined();
  });
});
