import { join } from 'node:path';

// Phone test builds without the upload key (docs/BUILD.md "Test APK"):
// the unsigned release APK is signed with the standard Android debug key,
// whose well-known defaults are below. Never for Google Play.
export const DEBUG_KEY = { alias: 'androiddebugkey', password: 'android' } as const;

export function testApkName(config: { slug: string; version: string; versionCode: number }): string {
  return `${config.slug}-${config.version}-${config.versionCode}-test.apk`;
}

// The newest build-tools folder ("35.0.0" over "34.0.0").
export function newestBuildTools(versions: string[]): string | undefined {
  const parse = (v: string) => v.split(/[.-]/).map((p) => Number.parseInt(p, 10) || 0);
  return [...versions]
    .filter((v) => /^\d+\.\d+\.\d+/.test(v))
    .sort((a, b) => {
      const [x, y] = [parse(a), parse(b)];
      for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (y[i] ?? 0) - (x[i] ?? 0);
      return 0;
    })[0];
}

export const unsignedApkPath = (root: string) => join(root, 'android', 'app', 'build', 'outputs', 'apk', 'release', 'app-release-unsigned.apk');
