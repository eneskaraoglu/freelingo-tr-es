// npm run apk:test – signs the release APK built by
// `gradlew assembleRelease` (left unsigned without keystore.properties) with
// the standard Android debug key, for installing on a test phone:
// release/<slug>-<version>-<versionCode>-test.apk. Not for Google Play.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

import config from '../lang-pair.config.json';
import { DEBUG_KEY, newestBuildTools, testApkName, unsignedApkPath } from './build/testApk';

const root = join(__dirname, '..');
const sdk = process.env.ANDROID_HOME ?? join(process.env.LOCALAPPDATA ?? homedir(), 'Android', 'Sdk');
const tools = newestBuildTools(existsSync(join(sdk, 'build-tools')) ? readdirSync(join(sdk, 'build-tools')) : []);
const unsigned = unsignedApkPath(root);
const keystore = join(homedir(), '.android', 'debug.keystore');

for (const [ok, message] of [
  [tools, `No Android build-tools in ${sdk} (set ANDROID_HOME).`],
  [existsSync(unsigned), `No unsigned release APK: run "gradlew assembleRelease" in android/ first (${unsigned}).`],
  [existsSync(keystore), `No debug key at ${keystore}: build any debug app once, or see docs/BUILD.md.`],
] as const) {
  if (!ok) {
    console.error(message);
    process.exit(1);
  }
}

const bin = (name: string) => join(sdk, 'build-tools', tools!, process.platform === 'win32' ? `${name}.bat` : name);
mkdirSync(join(root, 'release'), { recursive: true });
const out = join(root, 'release', testApkName(config));
copyFileSync(unsigned, out);
const run = (file: string, args: string[]) => execFileSync(file, args, { stdio: 'inherit', shell: process.platform === 'win32' });
run(bin('apksigner'), ['sign', '--ks', keystore, '--ks-key-alias', DEBUG_KEY.alias, '--ks-pass', `pass:${DEBUG_KEY.password}`, out]);
run(bin('apksigner'), ['verify', out]);
console.log(`Signed test APK: ${out}\nInstall: adb install -r "${out}"`);
