# Releasing Freelingo (`tr -> es`) on Google Play

Owner account: personal Google Play developer account. Tasks: PROGRESS.md
Phase 5. This guide was adapted from the reference app (`tr -> en`); steps
marked by Play Console wording may have changed and are re-checked before
the first upload.

## 0. Facts

| | |
|---|---|
| App name | Freelingo (store title: "Freelingo: İspanyolca Öğren" / "Freelingo: Learn Spanish") |
| Package (application ID) | `com.freelingo.tr.es` – permanent after the first upload |
| Version | 1.0.0 (versionCode 1) for the first upload; versionCode is raised for every upload |
| Default language | Turkish (tr-TR); English (en-US) listing too |
| Category | Education |
| Price | Free; no ads; no in-app purchases |
| Target audience | 13 and older |
| Data | Stays on the phone (SQLite). No account, no analytics, no network |

## 1. Before the Play Console (developer side)

PROGRESS.md Phase 5: icon, privacy policy page, signed AAB
(`docs/BUILD.md`), release build tested on a phone, store texts and graphics
in `store/`.

## 2. Play Console steps (owner)

1. **Create app:** App name "Freelingo: İspanyolca Öğren", default language Turkish, App,
   Free. Accept the declarations.
2. **Set up your app → App content** – answers below (§3).
3. **Store presence → Main store listing:** paste the texts from
   `store/listing.md` (Turkish default, English translation); upload the
   8 phone screenshots from `store/screenshots/phone/`, the icon and the
   feature graphic.
4. **Testing → Internal testing:** create a release, upload
   the newest `release/freelingo-tr-es-<version>-<versionCode>.aab`, add yourself as tester, install from the opt-in
   link and check it works.
5. **Testing → Closed testing:** create a track, add **at least 12 testers**
   (an email list or a Google Group), upload the same AAB, send for review.
   Testers must stay opted in for **14 days in a row**; aim for 15–20
   testers as a buffer (UNVERIFIED community advice).
6. **Dashboard → Apply for production** after 14 days; answer the questions
   about the test; Google reviews in about 7 days.
7. **Production → Create release** with the AAB; roll out.

Note: device verification for new personal accounts needs an Android 10+
phone (the LG V30 runs Android 9).

## 3. App content answers

| Declaration | Answer |
|---|---|
| Privacy policy | `privacyPolicyUrl` in `lang-pair.config.json` (Phase 5 task) |
| Ads | No, the app does not contain ads |
| App access | All functionality is available without special access |
| Content rating (IARC) | Category: Education / reference. No violence, sexuality, language, controlled substances, gambling, user interaction, sharing of location or personal info, no purchases. Expected result: rated for all ages (PEGI 3 / Everyone) |
| Target audience | 13–15, 16–17, 18+ (not under 13). App is not designed for children; listing art is not childlike |
| News app | No |
| Health / COVID-19 | No |
| Data safety | **No data collected, no data shared.** Data is processed only on the device. Notifications are local. Encryption in transit: not applicable (no data sent). Users can delete data: yes, Settings → "İlerlemeyi sıfırla" or uninstalling |
| Government app | No |
| Financial features | None |

## 4. Tester guide (Turkish, for the closed test)

> **Freelingo: İspanyolca Öğren kapalı testine hoş geldin!**
> 1. Sana gönderilen bağlantıyı Android telefonunda aç ve "Test kullanıcısı
>    ol" düğmesine bas.
> 2. Google Play'den Freelingo: İspanyolca Öğren uygulamasını yükle.
> 3. **14 gün boyunca testten ayrılma** (uygulamayı silsen bile test
>    listesinde kal). Mümkünse her gün kısa bir ders yap.
> 4. Bir hata görürsen ekran görüntüsüyle bize yaz.
>
> Uygulama ücretsizdir, reklam yoktur ve verilerin yalnızca telefonunda
> kalır.

## 5. Every later update

- Raise `versionCode` (and `version` for visible changes).
- After building the AAB you upload, record its content:
  `npm run content:release -- <version> <versionCode>` (writes
  `content/<courseId>/released.json` incl. the database schema version; commit
  it with the release). If the schema version is new, add
  `src/data/__tests__/releases/<version>.sql` with sample learner data in
  that schema; a `releaseUpgrade.test.ts` (re-added with the first release,
  see the reference app) upgrades every release's data to the current
  schema and fails if anything is lost.
- Saved progress for lessons or words the app no longer has (e.g. from an
  old backup) is ignored (`knownMemories`, `knownLessonProgress`).
- Never remove or rename a released lesson or item ID, and never change a
  released word's target-language text (add a new item instead). `npm run check`
  fails if you do (`src/core/content/released.ts`). Exercise IDs may change.
- New database changes only as new migrations.
- Test the update installed over the previous build on a phone with
  progress before uploading.

## 6. Review history

| Date | What | Result |
|---|---|---|
| 2026-12-20 | 1.1.0 (3) built: Section 1 (units 1–4); listing updated | Ready for upload (owner) |
| 2026-12-20 | 1.1.0 (3) on Closed testing - Alpha (AAB uploaded by the owner), tr-TR release notes added | In review |
| 2026-12-20 | tr-TR full description "Şu an uygulamada" updated | Saved, not yet sent: sending it while 1.1.0 is in review would restart that review |
| 2026-12-22 | 1.2.0 (4) built: section 2 (units 5–10), three reference sheets; `store/listing.md` updated | Uploaded the same day |
| 2026-12-22 | 1.1.0 (3) and the 2026-12-20 full description | Approved: available to the Alpha testers since 2026-12-20, last change published 2026-12-21 |
| 2026-12-22 | 1.2.0 (4) on Closed testing - Alpha (AAB uploaded by the owner, tr-TR release notes, 100% rollout) and the tr-TR full description, sent together; AI asset declaration: "Don't label assets" (owner's choice) | In review |

Rules learned from the reference app's reviews (kept in `store/listing.md`,
the app name is checked by `npx tsx store/check-listing.ts`):

- No price or promotion words (free / ücretsiz / bedava, sale, discount) in
  the **title, icon, developer name or graphics**. The short and full
  descriptions may say that the app is free.

Resubmitting after a rejection:

1. Fix the texts in `store/listing.md` and the graphics in `store/graphics/`
   (`npx tsx store/render-graphics.ts`), then paste / upload them in
   **Store presence → Main store listing** – the default language and every
   translation under "Manage translations".
2. If the notice asks for a new release, build one with a higher
   `versionCode` (§5, `docs/BUILD.md`) and upload it to the same track.
3. **Publishing overview → Send changes for review.** Listing changes are
   not live until that review passes.

Sending a change while another is in review cancels and restarts that
review (Play asks "Do you want to restart your review?"); send listing
changes after the release review has finished, or together with it.
