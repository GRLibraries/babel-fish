# Draft translations (not reviewed)

Drafts made on 22 December 2026, one file per language. Court approved them for the app on 22 December; their text is now in `src/utils/initialPhrases.js` and `src/utils/uiTranslations.js`.

Each file lists every phrase with its `text` and an optional `notes` field that flags wording a native speaker should check. The same content is in the review spreadsheet "Babel Fish translation review.xlsx", one tab per language.

Rules before anything here goes live:

1. A native speaker checks the language and approves it.
2. Approved text replaces the draft, then moves into `src/utils/initialPhrases.js`.
3. Audio is generated only from approved text (`scripts/generate-audio.mjs`).

Mandarin (`zh-CN`) includes suggested corrections to the live text, each explained in `notes`.

Non-Chinese languages leave out the four Mandarin/Cantonese-only phrases (staff_general_2 to 4 and customer_language_4) and use localised English for customer_layout_2 and customer_language_1 to 3, for example "Where is the Greek section?".
