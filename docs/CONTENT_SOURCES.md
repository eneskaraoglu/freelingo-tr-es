# Content sources

Every external dataset used in `content/` must be listed in the table
below with its license (CLAUDE.md). The content validator (rule 8, SPEC §9.4)
rejects any `source.dataset` that is not in this table.

## Datasets

| Dataset | License | Link | Used for | Added |
|---|---|---|---|---|

No external dataset is used yet. Whether Tatoeba (CC BY 2.0 FR) Spanish–Turkish
pairs may be used as a helper source is an open owner decision (PROGRESS.md).
`npm run tatoeba` still targets the reference pair and must be parameterized
before any use.

## References (consulted, not copied)

These guide *what* the course teaches; no text from them is copied into
`content/`.

| Reference | Used for |
|---|---|
| Council of Europe, *Common European Framework of Reference for Languages* (CEFR) descriptors | Level targets (Basic/Pre-A1, A1) |
| Instituto Cervantes, *Plan Curricular del Instituto Cervantes* (PCIC), A1–A2 inventories | Topic and grammar coverage for European Spanish |
| Real Academia Española / ASALE, *Ortografía de la lengua española* (2010) | Accent (tilde) and punctuation rules (¿ ¡, diacritic tilde) |

## Original content

All text in `content/tr-es/` is written by the project from Spanish grammar
and usage (never translated from another course) and is released under
CC BY-SA 4.0 (`content/NOTICE.md`). Review process:
`docs/content-review-checklist.md`.

| File | Status |
|---|---|
| `content/tr-es/course.json` | Draft – sections 1 and 2 complete (units 1–10) |
| `content/tr-es/items.json` | Draft – words of all units below, pending native-speaker review |
| `content/tr-es/units/u01.json` | Draft – "¡Hola!", 4 learn lessons + unit review (2026-12-20); pending native-speaker review |
| `content/tr-es/units/u02.json` | Draft – "Yo, tú, él", 4 learn lessons + unit review (2026-12-20); pending native-speaker review |
| `content/tr-es/units/u03.json` | Draft – "Sonidos y números", 4 learn lessons + unit review (2026-12-20); pending native-speaker review |
| `content/tr-es/units/u04.json` | Draft – "El y la", 4 learn lessons + unit review + section 1 review (2026-12-20); pending native-speaker review |
| `content/tr-es/units/u05.json` | Draft – "Los plurales", 4 learn lessons + unit review (2026-12-22); pending native-speaker review |
| `content/tr-es/units/u06.json` | Draft – "Adjetivos y colores", 4 learn lessons + unit review (2026-12-22); pending native-speaker review |
| `content/tr-es/units/u07.json` | Draft – "Ser: ¿Quién eres?", 4 learn lessons + unit review (2026-12-22); pending native-speaker review |
| `content/tr-es/units/u08.json` | Draft – "Estar; ¿ser o estar?", 4 learn lessons + unit review (2026-12-22); pending native-speaker review |
| `content/tr-es/units/u09.json` | Draft – "La familia: tener, mi, tu, su", 5 learn lessons + unit review (2026-12-22); pending native-speaker review |
| `content/tr-es/units/u10.json` | Draft – "Verbos en -ar", 4 learn lessons + unit review + section 2 review (2026-12-22); pending native-speaker review |
| `content/tr-es/sheets/pronunciation.json` | Draft – reference sheet "Telaffuz ve vurgu" (2026-12-22); pending native-speaker review |
| `content/tr-es/sheets/articles-gender.json` | Draft – reference sheet "Artikeller ve cinsiyet" (2026-12-22); pending native-speaker review |
| `content/tr-es/sheets/ser-estar.json` | Draft – reference sheet "Ser mi estar mı?" (2026-12-22); pending native-speaker review |
