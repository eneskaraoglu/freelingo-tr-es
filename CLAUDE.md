# Project: Freelingo `tr -> es`

A free, offline-first mobile app that teaches **European Spanish (España)** to
**Turkish speakers**. One app per language pair; this repo is the `tr -> es` pair.

## Language-pair terminology
- Always write pairs as `source -> target`: `tr -> es`, `en -> es`, `tr -> zh`.
- SOURCE = UI and explanation language (`tr`). TARGET = taught language (`es`).
- All pair parameters live in `lang-pair.config.json` (read through
  `src/config/langPair.ts` and `app.config.js`). Never hard-code a language
  code, locale, language name, package name or app name elsewhere.
- UI text: `src/i18n/<source>/`. Language rules: `src/lang/<code>/`.
  Course content: `content/<source>-<target>/`.
  `tests/no-hardcoded-lang.test.ts` enforces this for `src/`.
- After adding or removing a unit or sheet file in `course.json`, run
  `npm run gen:content` (`npm run check` fails while it is out of date).

## Content rules
- Never produce lesson content by translating another course (e.g. the
  English course of the reference app) or by machine translation. Write it
  from the target language's own grammar and usage (European Spanish:
  vosotros, ordenador, móvil, coche, /θ/ for c/z). Latin American forms only
  as `regional.latam` notes.
- Every content change must pass `npm run validate:content`.
- Record every external source and its license in `docs/CONTENT_SOURCES.md`.

## Git rules
- Commit messages in English, Conventional Commits:
  `type(scope): summary`, type in
  feat|fix|content|docs|test|refactor|perf|style|chore|build|ci|release|revert.
- No AI attribution anywhere: no `Co-Authored-By: Claude…`, no
  "Generated with Claude Code", in commits or PR descriptions.
  (Disabled via `attribution` in `.claude/settings.json`; the `commit-msg`
  hook in `.githooks/` rejects such lines. `npm install` enables the hook.)
- Never commit secrets: keystores, `keystore.properties`, `.env*`,
  `google-services.json`, `GoogleService-Info.plist`, service-account JSON.
  Only `*.example` templates are committed. `npm run check` runs `check:secrets`.
- Commit locally when a task is done; **never push without the owner's
  explicit approval.**

## Session rules
1. At the start of every session read `PROGRESS.md` and `docs/SPEC.md`.
2. Work on exactly one unchecked task from `PROGRESS.md`.
3. Present a short plan and wait for approval before writing code or content.
4. Code: tests first (TDD). A task is done only when `npm run check` passes.
5. When done: tick it in `PROGRESS.md`, add a one-line log entry, commit.
6. If the spec is unclear or contradictory, ask instead of guessing.

## Legal and ethical guardrails
- Never decompile or inspect other apps' binaries, private APIs or network
  traffic; never copy another app's code, lesson content, audio, images,
  names or branding.
- Lesson content must be original or come from openly licensed sources.
- The "Freelingo" name and logos are excluded from the code and content
  licenses (`TRADEMARKS.md`).

## Tech stack
- Expo SDK 58 + React Native + TypeScript (strict mode)
- Local-first: SQLite on device, no backend, no accounts, no ads
- Text-to-speech: on-device (`expo-speech`), locale from `ttsLocale` in the config
- Tests: Jest (logic), React Native Testing Library (components), Maestro (e2e)
- Node.js >= 22.13. Developer machine is Windows: prefer cross-platform npm scripts.

## Commands
- Install: `npm install` (also enables the git hooks)
- Unit tests: `npm test` · Type check: `npm run typecheck` · Lint: `npm run lint` (warnings fail)
- Content: `npm run validate:content` · Bundled imports: `npm run gen:content` · Secrets: `npm run check:secrets`
- All checks: `npm run check`
- Start app: `npx expo start` · End-to-end: `npm run e2e` (see `e2e/README.md`)

## Code style
- Small, pure functions for learning logic so they are easy to unit test.
- Keep UI and learning logic separate: `src/core/` logic, `src/features/`
  screens, `src/data/` storage.
- No hard-coded lesson content in components; content lives in `content/`
  as JSON validated by the schema.
