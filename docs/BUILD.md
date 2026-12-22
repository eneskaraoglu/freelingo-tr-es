# Builds

Owner decision 2026-10-18: release builds are made **locally on the
developer PC** with Gradle (no Expo account). `eas.json` stays for a
possible switch to EAS later.

## Android package and version

All identity values come from `lang-pair.config.json` (read by
`app.config.js`): `packageName` (`com.freelingo.tr.es`), `version` (shown to
users) and `versionCode` (a whole number Google Play requires to grow with
every upload, starting at 1). The package name cannot change after the first
upload to Google Play.

## Upload key (signing)

- Every language-pair app has its **own** upload key. Create it outside the
  repo, e.g. `keytool -genkeypair -v -keystore <keys-folder>/freelingo-tr-es-upload.jks -alias freelingo-tr-es-upload -keyalg RSA -keysize 2048 -validity 10000`,
  and keep the keystore and its passwords in a backed-up place (USB stick or
  password manager). Google Play App Signing holds the real app signing key;
  a lost upload key can be reset in Play Console → Setup → App signing.
- Copy `keystore.properties.example` to `keystore.properties` in the repo
  root (gitignored) and fill in `storeFile` (absolute path, forward slashes),
  `keyAlias`, and both passwords. Never commit it; `npm run check:secrets`
  fails if it is tracked.
- `plugins/withReleaseSigning.js` (an Expo config plugin) makes release
  builds read **only** that file. It deliberately ignores global Gradle
  properties in `%USERPROFILE%\.gradle\gradle.properties`, so another app's
  key there can never sign this app. Without the file the release is left
  unsigned, which Google Play rejects; debug builds are unaffected.

## Building the AAB for Google Play

Needs JDK 17 and the Android SDK. `ANDROID_HOME` must be set in the shell
that runs prebuild (e.g. PowerShell: `$env:ANDROID_HOME =
"$env:LOCALAPPDATA\Android\Sdk"`); without it prebuild does not write
`android/local.properties` and the long-path CMake below is not used.

1. Raise `versionCode` in `lang-pair.config.json` (every upload; 1 for the first).
2. `npx expo prebuild --platform android --clean --no-install`
   (regenerates the gitignored `android/` folder from `app.config.js`).
   Check that `android/app/build.gradle` has `namespace` and `applicationId`
   `com.freelingo.tr.es` and that `MainActivity.kt` is under
   `android/app/src/main/java/com/freelingo/tr/es/`.
   Prebuild rewrites the `android` / `ios` scripts in `package.json`;
   undo that with `git checkout package.json` (commit your own
   `package.json` changes first, or they are lost too).
   After changing a config plugin, prebuild with `--clean`: the plugins
   skip a `build.gradle` they have already changed.
3. `cd android` then `gradlew.bat bundleRelease` (first build 10–20
   minutes, later ones faster).

   If Gradle stops at `settings.gradle` with "Process 'command 'cmd''
   finished with non-zero exit value 1", `cmd` cannot find Node because the
   `PATH` is too long. Set a short one for that shell only:
   `$env:Path = "C:\Program Files\nodejs;$env:JAVA_HOME\bin;C:\Windows\System32;C:\Windows;C:\Windows\System32\WindowsPowerShell\v1.0;C:\Program Files\Git\cmd"`.

   **Windows long paths:** the native (C++) build creates file paths
   longer than 260 characters. It needs (a) Windows long paths on
   (`HKLM\SYSTEM\CurrentControlSet\Control\FileSystem\LongPathsEnabled` = 1,
   already set on the developer PC) and (b) CMake 3.31.6 from the SDK
   manager, whose ninja 1.12 supports long paths (the default CMake 3.22.1
   has ninja 1.10 and fails with "Filename longer than 260 characters").
   `plugins/withLongPathCmake.js` writes `cmake.dir` into
   `android/local.properties` on every prebuild when CMake 3.31.6 is
   installed (`sdkmanager "cmake;3.31.6"`) and `ANDROID_HOME` is set. A
   `subst` drive letter does not help (Gradle resolves the real path).
   After a failed build delete `android\app\.cxx` once.

   Permissions the app does not need (draw over other apps, external
   storage) are removed with `android.blockedPermissions` in `app.config.js`.

   Backup: `android:allowBackup="true"` (Expo default) lets Android Auto
   Backup copy the learner database to the user's Google backup (25 MB
   limit, roughly nightly, Wi-Fi, idle) and restore it on reinstall or a
   new phone – helpful, not guaranteed. The database uses SQLite's rollback
   journal (`PRAGMA journal_mode = DELETE` in `src/data/expoDb.ts`), so a
   backup never misses writes waiting in a `-wal` file.
4. The file to upload: `android/app/build/outputs/bundle/release/app-release.aab`.
   Copy it to `release/freelingo-tr-es-<version>-<versionCode>.aab` (gitignored).
   Confirm the signer with `keytool -printcert -jarfile <aab>`: the SHA-256
   must be this app's upload key.

## Test APK without the upload key

Until this app has its own upload key (`keystore.properties`), phone tests
use the release build signed with the standard Android debug key
(`%USERPROFILE%\.android\debug.keystore`, well-known password). Such an APK
must never go to Google Play.

1. Prebuild as above (step 2), then `cd android` and `gradlew.bat assembleRelease`.
   Without `keystore.properties` this leaves
   `android/app/build/outputs/apk/release/app-release-unsigned.apk`.
2. `npm run apk:test` signs a copy as
   `release/freelingo-tr-es-<version>-<versionCode>-test.apk` (gitignored).
3. `adb install -r release/freelingo-tr-es-<version>-<versionCode>-test.apk`.

A phone with this test build cannot install the Play build over it
(different signature): uninstall first, which deletes the learner's
progress on that phone.

## Testing a release build on a phone

The AAB cannot be installed directly. For a phone test build a release APK
with the same key: `cd android` then `gradlew.bat assembleRelease`, and
install `android/app/build/outputs/apk/release/app-release.apk` with
`adb install -r`. `release-tests/phone-smoke.yaml` (Maestro, run with
`-e APP_ID=com.freelingo.tr.es`) plays onboarding, lesson 1 and turns reminders on.
Check:

- Reminders: turn them on in Settings; a notification arrives at the set
  time (not testable in Expo Go).
- Finish a lesson; XP, streak and review schedule survive a restart.
- Install the next build over this one (`adb install -r`): progress stays.
