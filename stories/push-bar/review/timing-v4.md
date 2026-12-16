# Push Bar v4 · take A · word timing

Use `words-checked.json` with the unedited 48.400 s MP3. All times are seconds from the first decoded sample, including the quiet lead-in. The last word ends at 48.21.

I replayed the recording in sections, split it at candidate boundaries and listened at reduced speed. I checked the waveform in 20 ms windows using RMS level and zero crossings on 16 kHz mono PCM. FFmpeg silence detection at −38 dB for 90 ms or more provided pause markers. Quiet consonants can extend beyond those markers. Boundaries in joined speech are estimates.

## Changes

Token numbers start at 1. Only `s` and `e` changed across 134 entries. Tokens 114 (“is”) and 126 (“along”) retained both original times. The table covers all changed ranges with selected audible cues.

| Tokens | Timing evidence |
| --- | --- |
| 1–12 | “How” starts with the breath at 0.16. “lock” starts at 0.77, “a” at 1.20 and “theatre” at 1.26. “door” ends around 2.32. “without” begins after the pause at 2.64. “inside” ends at 4.55. |
| 13–26 | “In” was 5.76–5.76. It occupies 5.63–5.77, then “1883” runs to 6.87. The first consonant of “children” is at 7.16. “show” starts at 9.62 and “Sunderland” runs to 10.83, before “England” at 10.98. |
| 27–42 | “The” starts at 11.94, “but” at 14.10 and “bolted” at 14.83. The splits before “it” and “in” fall at 15.16 and 15.31. “position” trails to 16.07. |
| 43–51 | “There” starts at 16.61. The consonant of “time” begins near 18.27, earlier than 18.52. |
| 52–60 | The first four words were compressed into 19.98–20.08. “A” starts at 19.29, “hundred” at 19.36, “and” at 19.73 and “eighty-three” at 19.92. “children” begins at 20.54, “died” at 21.12. The final sound in “crush” runs to 22.15. |
| 61–75 | The pause lasts until “Nine” at 24.04. “an” starts at 25.23. “Briggs” lasts from 26.49 to 26.88. “patented” starts at 26.97, “a” at 27.40 and “new” at 27.47. The final consonant of “doors” runs to 29.01. |
| 76–87 | “His” moves from 28.90 to 29.47 after the pause, with “daughter” at 29.63. “disaster” ends near 31.96 as “gave” starts. “idea” ends at 32.86. |
| 88–107 | “On” was 33.62–33.62. It occupies 33.47–33.64. The last syllable of “Briggs’s” runs through 34.04. “one” starts at 34.64, “push” at 34.94 and “drew” at 36.74. “bottom” ends at 38.76. |
| 108–113, 115–125 | “From” begins at 39.26, “this” at 40.26. “locked” ends at 41.62. “Inside” runs from 42.08 to 42.70 before “you” at 42.91. “Press” spans 44.49–44.74. “anywhere” starts at 44.82. |
| 127–136 | “bar” ends around 45.90, “even” starts at 46.09 and “elbow” ends at 47.04. “and” begins at 47.26, “the” at 47.35 and “door” at 47.47. “opens” starts at 47.67 and its final /s/ extends to 48.21, beyond the old end at 48.02. |

## Validation and source files

All 136 words match the original list exactly and match the narration after removing sentence punctuation. The staged script is byte-identical to `stories/push-bar/narration-v4.txt`. Every interval is within the decoded recording. The shortest is 0.05 s. No intervals overlap.

Files are in `afterclap-misc/voice/short-26-push-bar/v4-A/`. The three original files retain their initial hashes.

| File | SHA-256 |
| --- | --- |
| `voice.mp3` | `d55a58a2c443f5bbc68884d22e89a3b02146e38a208c7b8013034e07d0186a86` |
| `narration.txt` | `fea46e58edd3331c6a16b8057c0f3badc37c69a8f1421dfb52c0d0370df1cccd` |
| `words.json` | `8643982ff4f2774b23ce4bf7c5836c2c1cc11d70c6ac60d84d2a4d696b034940` |
| `words-checked.json` | `8afd6ddce155bc2eefd302247c67981a233b05326c06662f31670a647a139521` |
