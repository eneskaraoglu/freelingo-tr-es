// Expo app config. Every value that differs between language pairs comes
// from lang-pair.config.json; do not hard-code names, IDs or colors here.
const pair = require('./lang-pair.config.json');

module.exports = () => ({
  expo: {
    name: pair.appName,
    slug: pair.slug,
    version: pair.version,
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    ios: {
      supportsTablet: true,
      bundleIdentifier: pair.packageName,
    },
    android: {
      package: pair.packageName,
      versionCode: pair.versionCode,
      adaptiveIcon: {
        backgroundColor: pair.brandColor,
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
      predictiveBackGestureEnabled: false,
      blockedPermissions: [
        'android.permission.SYSTEM_ALERT_WINDOW',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
      ],
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins: [
      'expo-sqlite',
      'expo-asset',
      [
        'expo-splash-screen',
        {
          image: './assets/splash-icon.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: pair.brandColor,
        },
      ],
      './plugins/withReleaseSigning',
      './plugins/withLongPathCmake',
      [
        'expo-audio',
        {
          microphonePermission: false,
          recordAudioAndroid: false,
          enableBackgroundPlayback: false,
        },
      ],
    ],
  },
});
