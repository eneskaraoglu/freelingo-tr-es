# PROGRESS – Freelingo `tr -> es`

The project's memory. One unchecked task per session (CLAUDE.md).
Built from the architecture of the reference app (Freelingo `tr -> en`,
`com.freelingo.app`); its content and history are not part of this repo.

## Current phase
Phase 1 – language-pair abstraction.

## Owner decisions (2026-12-13)
- Pair `tr -> es`, package `com.freelingo.tr.es`, TTS locale `es-ES`, first scope Basic + A1.
- Variant: European Spanish (España); `vosotros` is taught; Latin American forms only as notes.
- App name "Freelingo" (was "Freelingo ES"; owner, 2026-12-19: one launcher name for every Freelingo app); Play title "Freelingo: İspanyolca Öğren".
- Icon (owner, 2026-12-19): the mark shared by every Freelingo app on blue `#1A6FD8`, with the Turkish flag (small, behind) and the Spanish flag (large, in front) at the bubble's bottom right.
- Licenses: code Apache-2.0, content CC BY-SA 4.0, brand excluded (TRADEMARKS.md).
- No Firebase, ads or in-app purchases.
- Accent grading, option B: a missing accent counts as correct with a
  "spelled with accents" note; for meaning-changing minimal pairs (tú/tu,
  él/el, sí/si, más/mas, qué/que…, año/ano) it counts as `correctWithTypo`
  (SRS "hard") with an explanation. ¿ and ¡ are never required.
- Open: GitHub repo name and privacy page location, icon approach, Tatoeba
  as a helper source, native reviewer, iOS (bundle ID already set in config).

## Phase 0 – Bootstrap
- [x] Copy the reference's tracked files (no `.git`, no build outputs, no secrets); drop its English course, history docs and release fixtures
- [x] `lang-pair.config.json` + `app.config.js` + `src/config/langPair.ts`; package name, app name, DB name, privacy URL from config
- [x] Release signing from a gitignored `keystore.properties` (template committed), never from global Gradle properties
- [x] `.gitignore`, `check:secrets`, commit-msg hook, `.claude/settings.json` (no attribution, push asks)
- [x] Licenses (Apache-2.0, CC BY-SA 4.0), NOTICE, TRADEMARKS.md, CLAUDE.md, README.md
- [x] Seed course `content/tr-es` (unit 1 "¡Hola!", one lesson) so the app and checks run

## Phase 1 – Language-pair abstraction (no behavior change)
- [x] `src/lang/types.ts` + registry; move English and Turkish rules to `src/lang/en`, `src/lang/tr`
- [x] Generic schema names: `direction: toSource|toTarget`, `{target, source}` in pairs, sheet examples and mistakes; migrate seed content and fixtures
- [x] `speakTarget` with the locale from config
- [x] UI strings to `src/i18n/tr/` with `languageNames` (no language name in code)
- [x] Generate `bundledContent` from course.json (`scripts/gen-bundled-content.ts`), check it in CI
- [x] `tests/no-hardcoded-lang.test.ts`
- [x] SPEC.md made language-neutral, with a Spanish appendix

## Phase 2 – Spanish language module
- [x] Normalization (¿ ¡, `es` locale), diacritic folding, `diacriticFallback` feedback
- [x] Minimal pairs (accent option B) and strict typo rules (articles, al/del, gender/number/person endings)
- [x] Special-character bar (á é í ó ú ñ ü ¿ ¡) for typed answers
- [x] `grammar` schema (noun/adjective/verb) + validators (regular conjugation, plural, agreement)
- [x] Targeted `feedback` on typeAnswer/wordBank/fillBlank

## Phase 3 – Speech
- [x] Voice choice chain es-ES local → es-ES → other es-* → none; `ttsStatus`
- [x] Missing-voice notice with a button to the Android TTS settings; listening exercises can be skipped
- [ ] Device spike `docs/spikes/tts-es.md` (written; phone results pending)

## Phase 4 – Curriculum (original, Basic + A1)
- [x] `docs/curriculum-tr-es-a1.md`: units, lessons, word plan, Turkish-speaker pitfalls (owner, 2026-12-20: proceed as Claude sees fit; §10 settled with defaults)
- [x] Section 1 Başlangıç: units 1–4 and the section review
- [x] Unit 5 Los plurales (opens section 2, Temel 1)
- [x] Unit 6 Adjetivos y colores
- [x] Unit 7 Ser: ¿Quién eres?
- [x] Unit 8 Estar; ¿ser o estar?
- [x] Unit 9 La familia: tener, mi, tu, su (with the numbers 11–16, 20, 30)
- [x] Unit 10 Verbos en -ar and the section 2 review
- [ ] Section 3 Temel 2: units 11–18, one unit per session
- [x] Before unit 2: verb, plural and adjective forms count as course words and hints (curriculum §8.1)
- [x] `draft-lessons` for Spanish nouns (§8.3): not needed, units are written fully by hand (2026-12-22)
- [x] Before unit 7: `grammar.feminine` for nouns (§8.2)
- [x] Reference sheet: pronunciation and stress
- [x] Reference sheet: articles and gender (after unit 5)
- [x] Reference sheet: ser or estar (after unit 8)
- [ ] Reference sheet: regular verbs (after unit 11)
- [ ] Reference sheet: irregular verbs (after unit 18)
- [ ] Content review checklist for European Spanish

## Phase 5 – Brand and release
- [x] Icon, splash and feature graphic (two-flag icon shared by every Freelingo app, `store/brand.json`, `npm run store:graphics`)
- [x] Store listing (tr-TR, en-US) for "Freelingo: İspanyolca Öğren" (only what the app has today; screenshots open)
- [x] Privacy policy page; link in config
- [ ] New upload key; prebuild check of `com.freelingo.tr.es`; Maestro smoke; AAB 1.0.0 (versionCode 1) (key, prebuild and AAB done 2026-12-19; Maestro smoke on the phone open)
- [ ] Publish the GitHub repo (owner approval), enable secret scanning and push protection

## Phase 6 – Hearing the target language (owner request 2026-12-19, same change as the `tr -> en` app)
- [x] A1 Word audio in every exercise: 🔊 next to target-language prompts, target-language choices / pair words / tiles spoken on tap, 🔊 next to the target-language answer in the feedback panel (SPEC §8.4)
- [ ] A2 Autoplay: speak a target-language prompt once when it appears; Settings switch (profile schema change), default on, follows "can't listen now" (owner agreed to it as a second step)

## Log
- 2026-12-13 – Phase 0 bootstrap – reference architecture copied without history or content; identity from `lang-pair.config.json`; signing, secret check, commit hook, licenses and docs added; seed unit 1 written in Spanish.
- 2026-12-13 – Phase 1 language-pair abstraction – `src/lang` modules (tr, en, es), languages taken from course.json and checked against the config, generic `toSource/toTarget` and `{target, source}`, `speakTarget`, i18n strings, generated bundled imports, no-hard-coded-language test, language-neutral SPEC.
- 2026-12-13 – Phase 2 accents and typos – Spanish folding (missing accent = correct with note), 29 meaning-changing pairs graded as typos with Turkish notes, strict article/ending rules.
- 2026-12-13 – Phase 2 special characters – keys for á é í ó ú ñ ü ¿ ¡ above typed Spanish answers and blanks, inserted at the cursor.
- 2026-12-13 – Phase 2 grammar data – `grammar` on items (noun/adj/verb/other) checked against regular present tense, plural and agreement rules (rule `grammar`).
- 2026-12-13 – Phase 2 targeted feedback – notes for known wrong answers on typeAnswer/wordBank/fillBlank, checked reachable (rule `feedback`); seed unit 1 answers "Ola".
- 2026-12-13 – Phase 3 speech – es-ES voice chain and `ttsStatus`; missing-voice notice with a button to the TTS settings in listening exercises and Settings; spike checklist for the phone.
- 2026-12-13 – Test APK – release left unsigned without keystore.properties (plugin fix), `npm run apk:test` signs it with the debug key; 1.0.0 (1) installed and launched on the LG V30.
- 2026-12-19 – Two-flag icon – owner standardised the icon of all five Freelingo apps: same mark, blue `#1A6FD8` (`brandColor` was red `#C8102E`, which only showed on the splash), launcher name "Freelingo" (was "Freelingo ES"), and the Turkish flag (small, behind) and Spanish flag (large, in front; civil flag, no coat of arms) at the bubble's bottom right. Shared files `store/graphics/{flags,build}.ts`, `store/render-graphics.ts` and `store/__tests__/graphics.test.ts` (same as `tr -> de`) build the sources from `store/brand.json`; the feature graphic said "İngilizce" and now says "Kısa derslerle İspanyolca öğren". 14 tests.
- 2026-12-19 – First upload prepared – owner asked to prepare the first Google Play upload with an AAB although the course is still small (it freezes today's lesson and item IDs). Upload key `freelingo-tr-es-upload` (PKCS12, RSA 2048, CN=Freelingo tr-es, SHA-256 03:FD:47:…:43:C9) created in D:/CODE-BASE/MOBIL/freelingo-signing next to the other Freelingo keys, random password never printed, README without the password there; its path and password are in the gitignored `keystore.properties` (this app never reads global Gradle properties). Privacy policy page published on the site repo (eneskaraoglu.github.io/freelingo-tr-es/privacy/). `content:release` recorded 1.0.0 (1), then prebuild and `bundleRelease assembleRelease` signed with the new key (checked); `release/freelingo-tr-es-1.0.0-1.aab` and `.apk`. Still open: phone screenshots and smoke test (phone not connected), creating the app in Play Console and the upload (owner; no browser or Play API access here).
- 2026-12-19 – Play Console – app "Freelingo: İspanyolca Öğren" (com.freelingo.tr.es, tr-TR, free) created; 1.0.0 (1) published on internal testing ("Tanıdık Test Listesi"); store listing draft (tr-TR texts, icon, feature graphic; screenshots and the en-US translation missing). App content (privacy URL, no ads, no sign-in, no advertising ID (APK has no AD_ID permission), not government/financial/health, target ages 13-15/16-17/18+, data safety: nothing collected or shared) and the IARC content rating (All Other App Types, educational, no other content: ClassInd L, ESRB Everyone) were completed in Play Console through Claude in Chrome at the owner's request.
- 2026-12-19 – Folder move – the Freelingo checkouts and the signing folder now live under `D:\CODE-BASE\MOBIL\freelingo\` (`freelingo-tr-en` is the `codeek-lang` checkout, renamed locally; the GitHub repo keeps its name); the upload key paths in `~/.gradle/gradle.properties` and tr-es `keystore.properties` point to `freelingo\freelingo-signing`.
- 2026-12-19 – A1 Word audio – owner asked to hear the taught words, not only read them (ported from the `tr -> en` app): `useSpeakTarget` (Settings speed), 🔊 on target-language prompts in selectMeaning / wordBank / typeAnswer, target-language choices, matchPairs target words, wordBank tiles and fillBlank choices spoken on tap, 🔊 next to the target-language answer in FeedbackPanel (`targetAnswer` in src/core/lesson/spokenAnswer.ts; also on the "spelled with" line, which can hold a Spanish answer here); AudioButton now follows the speed setting; 16 new tests, `npm run check` green.
- 2026-12-19 – Release 1.0.1 (versionCode 2) – owner asked to ship the word-audio change (A1) to Google Play: version raised, prebuild and `bundleRelease assembleRelease` signed with the upload key (certificate checked against the previous AAB), `release/freelingo-tr-es-1.0.1-2.aab` and `.apk`, `content:release` recorded, `npm run check` green. Target track: internal testing. Not smoke-tested on a phone.
- 2026-12-19 – Play Console – 1.0.1 (2) published on internal testing (AAB dropped in by the owner, the rest through Claude in Chrome).
- 2026-12-20 – Store listing – owner asked why the app has no icon on Play: an app shows its name and icon only after Google reviews it, and internal releases are never reviewed. 8 phone screenshots of lesson 1 taken on the emulator (1.0.1 release APK, status bar demo mode) and saved as 1080x1920 (9:16, white side margins, Play now requires 16:9 or 9:16) in `store/screenshots/phone/`; in Play Console: category Education, contact email, screenshots, AI asset declaration "do not label", 1.0.1 (2) promoted to Closed testing - Alpha (all countries, tester list "Tanıdık Test Listesi"), all changes sent for Google review.
- 2026-12-20 – Unit 1 complete – owner asked for a plan for new lessons, then left the open curriculum questions to Claude: release per section, original sentences only (no Tatoeba), draft-content note until a native reviewer, cerveza/vino kept. `u01` "¡Hola!" now has l02 (greetings by time of day, hasta luego/mañana, de nada, perdón), l03 (¿qué tal?, bien/mal/muy/regular, ¿y tú?, también), l04 (me llamo, ¿cómo te llamas?, encantado/-a, mucho gusto, ¿y usted?, señor/señora) and the unit review l05; 22 new items (28 in all), guidebook extended (time-of-day greetings, tú/usted, ñ ll qu ch, buenos/buenas); targeted feedback for buenas días, buenos noches, encantado/encantada, ¿y tú?/¿y usted?; contentVersion 2. Section 1 review comes with unit 4. PROGRESS unit numbering aligned with the curriculum (5–10, 11–18); the three code prerequisites listed as tasks.
- 2026-12-20 – Word forms – `LangModule.wordForms` (Spanish `esWordForms`: noun without article, plural, present forms with reflexive pronouns dropped, regular verbs worked out when not listed, adjective forms and apocope); `courseWords` counts every form (habla is never a typo of hablo) and prompt hints match any form (soy, casas, casa in la casa); SPEC §6.4 and §6.6 updated; 11 new tests.
- 2026-12-20 – Unit 2 – owner asked to keep going and commit until the app is ready for a Play upload. `u02` "Yo, tú, él": subject pronouns (vosotros/vosotras and ustedes with Spain/Latin America notes), `ser` with all persons, de + country, nationality adjectives with gender (turco/turca, español/española, inglés/inglesa, alemán/alemana), negation; 27 new items with grammar, fillBlank for ser forms, targeted feedback (Soy de turco, ellos es, usted eres, nosotros for a group of women, turco/turca). The validator found a grading bug on the way: the typo guard compared a typed word without marks against course words with marks, so "española" passed as a typo of "español"; course words are now folded too (test in typeAnswerEs).
- 2026-12-20 – Unit 3 – `u03` "Sonidos y números": 0–10 (digits as second translations), phone numbers, and words chosen for Spanish sounds (ñ, ll/y, ch, qu/gu, j, silent h, r/rr, /θ/ for c/z); guidebook on reading rules, stress and the written accent; 28 new items; feedback for pero/perro, llave/yave, keso, dies, bare nouns without article. Typed answers for nouns accept el/un forms only.
- 2026-12-20 – Unit 4 and section 1 review – `u04` "El y la": el/la/un/una, gender clues (-o/-a, -ción/-sión/-dad, -or), exceptions (el día, el problema, el mapa, el idioma; la mano, la foto, la moto, la radio), Spain-only words with Latin American notes (ordenador, móvil, coche), esto/eso, aquí/allí; fillBlank un/una/uno, feedback for wrong articles, bare nouns and la computadora / un carro. `l06` is the Section 1 review over units 1–4. Section 1 is complete: 4 units, 21 lessons, 116 items (as planned in the curriculum).
- 2026-12-20 – Release 1.1.0 (versionCode 3) – Section 1 (units 1–4, 21 lessons, 116 items) for Google Play: store listing "Şu an uygulamada / In the app today" and a fill-in-the-blank bullet updated (`check-listing` ok); prebuild and `bundleRelease assembleRelease` (Gradle needed Node on the PowerShell PATH for autolinking); AAB and APK signed with the upload key (SHA-256 03:FD:…:43:C9, same as 1.0.1); `release/freelingo-tr-es-1.1.0-3.aab` and `.apk`; `content:release` recorded. Upgrade test on the emulator: 1.0.1 installed, onboarding and lesson 1 played, 1.1.0 installed over it with `adb install -r`: lesson 1 still completed, 6/28 words kept, lesson 2 current and playable. Not yet uploaded (owner). Not tested on the LG V30 (it may hold the Play build, signed by Google, so the upload-key APK would need an uninstall).
- 2026-12-20 – Play Console – owner uploaded the 1.1.0 (3) AAB to Closed testing - Alpha and sent it; through Claude in Chrome: tr-TR release notes added (the review kept running), tr-TR full description "Şu an uygulamada" updated from `store/listing.md` and saved but not sent, because sending it would restart the 1.1.0 review. To do after the review: Publishing overview → "Submit 1 change for review". The listing has no en-US translation yet.
- 2026-12-22 – Section 2 planned – owner approved units 5–10 with the section 2 review, three reference sheets and release 1.2.0; the numbers 11–16, 20 and 30 move from unit 12 to unit 9 so that ages can be said there (curriculum §10.5).
- 2026-12-22 – Reference sheet "Telaffuz ve vurgu" – the first sheet of the course (`sheets/pronunciation.json`): letters read differently from Turkish, c/z, j, r/rr, stress and the written accent, 32 rows with a meaning drill; the example word is the first column because the 🔊 button reads that one.
- 2026-12-22 – Unit 5 and section 2 – `u05` "Los plurales" opens section 2 "Temel 1" (A1): plurals of nouns and articles (-s, -es, z → c, accents that drop), unos/unas, mucho/poco, ¿cuántos?, nouns for both genders (el/la estudiante, turista) and la gente as a singular; 28 new items; feedback for a singular noun after a number (dos libro), muy before a noun and "la gente son".
- 2026-12-22 – Reference sheet "Artikeller ve cinsiyet" – `sheets/articles-gender.json`: gender rules, endings, exceptions, nouns for both genders and plurals, 33 rows; the drill blanks the article and accepts both the definite and the indefinite one, so no choice is ambiguous.
- 2026-12-22 – Unit 6 – `u06` "Adjetivos y colores": adjectives after the noun and their agreement, colours, buen/mal/gran before a noun, bueno vs bien, alto/largo and bajo/corto; 31 new items; feedback for "una grande casa" order mistakes, missing agreement and "Es muy bien".
- 2026-12-22 – Feminine of nouns – `grammar.feminine` / `irregularFeminine` for nouns that name a person (el médico → la médica): checked by `validateEsItem`, counted by `esWordForms` with its plural, so médica gets the hint "doktor" and is never a typo of médico; `item.hijo` has la hija; 8 new tests.
- 2026-12-22 – Unit 7 – `u07` "Ser: ¿Quién eres?": professions with their feminine, character adjectives, en + place, ¿a qué te dedicas?, people around you; no article with a profession; 30 new items and the first two `dialogue` exercises of the course; feedback for "Soy un profesor" and masculine forms for a woman.
- 2026-12-22 – Unit 8 – `u08` "Estar; ¿ser o estar?": estar for place and present state, rooms, feelings, abierto/cerrado and other states, listo and aburrido with both verbs, lejos/cerca de, ¿cómo estás?; 28 new items, one dialogue on the phone; feedback for "Soy en Madrid", "Soy cansado" and estar with a profession.
- 2026-12-22 – Reference sheet "Ser mi estar mı?" – `sheets/ser-estar.json`: 20 sentences in pairs (profession/place, origin/place, character/mood, quality/state, listo and aburrido with both verbs); the drill blanks the verb with the other verb of the pair among the choices, and builds 14 example sentences.
- 2026-12-22 – Unit 9 – `u09` "La familia: tener, mi, tu, su": family, possessives (mi/mis … nuestro/vuestro), tener for having and for age, marital status, mayor/menor, and the numbers 11–16, 20 and 30 moved from unit 12; 37 new items, one dialogue over a family photo; feedback for "Soy veinte años", tú for tu, an article before a possessive and a singular possessive with a plural.
- 2026-12-22 – Unit 10 and section 2 review – `u10` "Verbos en -ar": the regular -ar present with all six persons, siempre/a veces/nunca and double negation, a before a person, 16 everyday verbs; 27 new items, two dialogues; `l06` is the section 2 review over units 5–10. Section 2 is complete: 6 units, 32 lessons, 181 items (course: 297).
- 2026-12-22 – Words with the same meaning – section 2 gave iyi, kötü, çok and nasılsın? a second Spanish word (bien/bueno, mal/malo, muy/mucho, ¿qué tal?/¿cómo estás?); generated review, practice and jump-test questions now accept every word with the meaning asked for and never show two right choices or pairs (`reviewExercises.ts`). Found in the emulator test of 1.2.0.
- 2026-12-22 – Release 1.2.0 (versionCode 4) – Section 2 (units 5–10, 32 lessons, 181 items; course 53 lessons, 297 items) and three reference sheets: `store/listing.md` updated (`check-listing` ok), signed AAB and APK built locally (upload key SHA-256 03:FD:47:…:43:C9), content recorded in `released.json`. Emulator: installed over 1.1.0 with progress kept, jump test failed at 73% (path unchanged) and passed at 100% (section 2 opened), units 5 and 6 and unit 7 up to the first dialogue played without a rejected answer, "Ser mi estar mı?" sheet and drill; listening and speaking exercises were skipped (no Spanish voice check). Upload is the owner's, after the 1.1.0 review.
- 2026-12-22 – Play Console – 1.1.0 (3) had passed review; owner uploaded the 1.2.0 (4) AAB to Closed testing - Alpha; through Claude in Chrome: tr-TR release notes and the tr-TR full description from `store/listing.md`, both sent for review. The Console has only the tr-TR listing; en-US is still in `store/listing.md` only.
