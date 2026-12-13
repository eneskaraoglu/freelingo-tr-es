# Freelingo ES – Spanish for Turkish speakers (`tr -> es`)

A free, offline-first mobile app that teaches **European Spanish** (CEFR
Basic + A1) to Turkish speakers with short lessons, spaced repetition (FSRS)
and on-device speech. No account, no ads, no tracking.

Built with Expo + React Native + TypeScript.

> Status: early development. See [`PROGRESS.md`](PROGRESS.md) for the roadmap.

## Language-pair architecture

Each language pair is a separate app and repository built on the same code
base. Everything that differs between pairs is in one place:

| What | Where |
|---|---|
| Source/target language, TTS locale, package name, app name, colors, privacy URL | [`lang-pair.config.json`](lang-pair.config.json) |
| Interface text (Turkish) | `src/i18n/<source>/` |
| Language rules (normalization, accent handling, grammar schema) | `src/lang/<code>/` |
| The course (JSON, validated by a zod schema) | `content/<source>-<target>/` |

The interface language (SOURCE) and the taught language (TARGET) are kept
apart: interface text depends only on the source language, lesson content
only on the pair.

## Getting started

Requirements: Node.js >= 22.13. For release builds also JDK 17 and the
Android SDK.

```bash
npm install          # also enables the git hooks in .githooks/
npx expo start       # open in Expo Go
npm run check        # type check, lint, content validation, secret check, tests
```

No secrets are needed for development.

### Release signing (maintainers)

1. Create a new upload key **outside the repo**:
   `keytool -genkeypair -v -keystore <path>/upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`
2. Copy `keystore.properties.example` to `keystore.properties` (gitignored)
   and fill in your values.
3. Build the Android App Bundle as described in [`docs/BUILD.md`](docs/BUILD.md).

Never commit `keystore.properties`, keystores, `.env` files or Firebase
config files; `npm run check:secrets` fails if one is tracked.

## Creating a new language pair (e.g. `en -> es`, `tr -> zh`)

1. Start a new repository from this code **without its git history** and
   pick a new package name.
2. Edit `lang-pair.config.json`: `sourceLang`, `targetLang`, `ttsLocale`,
   `packageName`, `courseId`, `appName`, `slug`, `brandColor`,
   `privacyPolicyUrl`, `databaseName`; reset `version` to `1.0.0` and
   `versionCode` to `1`.
3. Make sure `src/lang/<source>/` and `src/lang/<target>/` exist. A new
   language needs a module with its normalization, special characters,
   strict typo rules and grammar schema.
4. Make sure `src/i18n/<source>/` exists and has the target language's name
   forms.
5. Write a **new** course in `content/<source>-<target>/` from the target
   language's own grammar. Never translate another course.
   Run `npm run gen:content` and `npm run validate:content`.
6. Replace icons and store graphics, write the store listing and privacy
   page, create a new upload key.

## Contributing

- Commit messages: English, [Conventional Commits](https://www.conventionalcommits.org/).
- Course content must be original and follow European Spanish norms; see
  [`docs/content-review-checklist.md`](docs/content-review-checklist.md).

## License

- Code: [Apache-2.0](LICENSE)
- Course content (`content/`): [CC BY-SA 4.0](content/NOTICE.md)
- The "Freelingo" name, logo and store graphics are **not** covered by these
  licenses; see [`TRADEMARKS.md`](TRADEMARKS.md).
