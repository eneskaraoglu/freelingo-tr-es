# Spike: Spanish (es-ES) speech on Android phones

Phase 3 of `PROGRESS.md`. Question: does on-device text-to-speech read
European Spanish offline, and what does the app see when the voice is
missing?

## What the app does (2026-12-13)

- `src/core/voice.ts` `pickVoice`: offline (`-local`) es-ES voice → any
  es-ES voice → another Spanish region (offline first) → none (the platform
  picks by language). Android codes `es-ES`, `es_ES` and `spa-ESP` all match.
- `ttsStatus`: `ok` (es-ES installed), `otherAccent` (only es-MX, es-US …),
  `missing` (no Spanish voice), or unknown when the voice list cannot be
  read (then nothing is said).
- `VoiceNotice` (listening exercises and Settings → Ses): says what is
  missing and opens Android's text-to-speech settings
  (`com.android.settings.TTS_SETTINGS`, falling back to the app settings);
  re-checks when the app comes back to the front. In listening exercises it
  points at "Şimdi dinleyemiyorum", so a lesson never gets stuck.

## Test phone

| Phone | Android | Engine |
|---|---|---|
| LG V30 (LG-H930) | 9 | Google Speech Services (`com.google.android.tts`) |

## Checks (fill in after the phone test)

| # | Check | Result |
|---|---|---|
| 1 | With the es-ES voice installed: lesson audio is Spanish (Spain), /θ/ in "gracias", offline (flight mode) | |
| 2 | Settings → Ses shows no notice | |
| 3 | Remove the Spanish voice data (Google TTS → Settings → Install voice data → Spanish (Spain) → delete): the notice appears in a listening exercise and in Settings | |
| 4 | "Ses ayarlarını aç" opens the text-to-speech settings | |
| 5 | Download the voice, return to the app: the notice disappears without a restart | |
| 6 | Does `getAvailableVoicesAsync` list voices that are not downloaded? (If so, `missing` is never shown and the check must change) | |
