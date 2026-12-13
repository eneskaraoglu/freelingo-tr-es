// Expo config plugin: signs Android release builds with this app's upload key.
//
// The key and its passwords live outside git, in `keystore.properties` at the
// repo root (gitignored; copy `keystore.properties.example`). Each language
// pair has its own upload key, so the plugin deliberately reads only this
// file and never global Gradle properties: a shared name in
// ~/.gradle/gradle.properties could sign this app with another app's key.
//
// Without the file (e.g. on a contributor's machine) the release build is
// left unsigned (app-release-unsigned.apk), which Google Play rejects; debug
// builds are unaffected. The release signing config is only used when the
// file exists: AGP fails the build on an empty one.
const { withAppBuildGradle } = require('expo/config-plugins');

const MARKER = '// freelingo: release signing from keystore.properties';

const LOAD_PROPERTIES = `
${MARKER}
def releaseKeystoreFile = rootProject.file('../keystore.properties')
def releaseKeystore = new Properties()
if (releaseKeystoreFile.exists()) {
    releaseKeystoreFile.withInputStream { releaseKeystore.load(it) }
}
`;

const SIGNING = `
        release {
            if (releaseKeystoreFile.exists()) {
                storeFile file(releaseKeystore['storeFile'])
                storePassword releaseKeystore['storePassword']
                keyAlias releaseKeystore['keyAlias']
                keyPassword releaseKeystore['keyPassword']
            }
        }`;

function addReleaseSigning(gradle) {
  if (gradle.includes(MARKER)) return gradle;
  // Load the properties before the android { } block ...
  let out = gradle.replace(/^android\s*\{/m, (m) => `${LOAD_PROPERTIES}\n${m}`);
  // ... add a release signing config next to the template's debug one ...
  out = out.replace(/signingConfigs\s*\{/, (m) => `${m}${SIGNING}`);
  // ... and use it for release builds instead of the debug key, or none.
  out = out.replace(
    /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/,
    '$1signingConfig releaseKeystoreFile.exists() ? signingConfigs.release : null',
  );
  return out;
}

module.exports = function withReleaseSigning(config) {
  return withAppBuildGradle(config, (cfg) => {
    cfg.modResults.contents = addReleaseSigning(cfg.modResults.contents);
    return cfg;
  });
};
module.exports.addReleaseSigning = addReleaseSigning;
