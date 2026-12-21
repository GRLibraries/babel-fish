# babel-fish-app

The React + Vite source for Babel Fish. See the [main README](../README.md) for what it does, how to run it and how to publish it.

## Generating phrase audio with ElevenLabs

`scripts/generate-audio.mjs` makes one MP3 per phrase and language in `public/audio/`, named `{phraseId}_{langCode}.mp3`, which is the name the app looks for. It needs Node 18 or later and no npm packages.

1. In ElevenLabs, create an API key and pick a native-accent voice for each language from the Voice Library. Paste each voice ID into `scripts/audio-config.json`.
2. Check the cost with no key: `node scripts/generate-audio.mjs --dry-run`
3. Confirm the model lists each language: `ELEVENLABS_API_KEY=your-key node scripts/generate-audio.mjs --check`
4. Pilot a few phrases and listen: `ELEVENLABS_API_KEY=your-key node scripts/generate-audio.mjs --lang zh-HK --ids staff_general_1,staff_general_5,staff_transactional_2`
5. Run a language in full: `ELEVENLABS_API_KEY=your-key node scripts/generate-audio.mjs --lang zh-HK`

Existing clips are skipped unless you pass `--force`. Only generate audio from translations a native speaker has checked, because a clip repeats any mistake in the text. Keep the key out of the repo: set it in the terminal as shown, never in a committed file.

To regenerate the 34 Mandarin clips whose wording changed on 22 December 2026:

```
ELEVENLABS_API_KEY=your-key node scripts/generate-audio.mjs --lang zh-CN --force --ids staff_general_2,staff_transactional_1,staff_transactional_2,staff_transactional_3,staff_transactional_4,staff_transactional_5,staff_transactional_6,staff_transactional_7,staff_transactional_8,staff_digital_1,staff_digital_2,staff_digital_4,staff_digital_5,customer_general_1,customer_transactional_2,customer_transactional_3,customer_general_2,customer_general_3,customer_general_4,customer_general_5,customer_general_6,customer_general_7,customer_general_8,customer_layout_6,customer_digital_2,customer_digital_3,customer_digital_4,customer_digital_5,customer_digital_6,customer_digital_7,customer_digital_8,customer_digital_9,customer_language_1,customer_language_2
```

Use the same Mandarin voice as the existing clips so the set sounds consistent.
