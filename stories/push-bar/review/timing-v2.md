# Push Bar v2 · B1 word timing

Compared the unedited recording with `narration-v2.txt`. I checked 20 ms waveform windows for energy and zero crossings, measured pauses with FFmpeg at −43 dB for at least 120 ms, and replayed short passages split at candidate word boundaries. Times are estimates in seconds from the start of decoded audio. Closely joined sounds have no exact separation.

Both long pauses are present in the recording. The gap after “elbow” runs from 4.05 to 5.57 and the gap after “crush” from 22.48 to 23.98.

## Changes

Token numbers start at 1. The first column lists every changed entry in `words.json`. The second gives selected timing evidence for each passage.

| Changed tokens | Listening and waveform evidence |
| --- | --- |
| 1–5, 11–12 | “locked” begins at 0.90. “So” begins with the /s/ at 2.09 and ends at 2.28. |
| 13–23, 25–26 | Replayed “children rushed downstairs” and “prizes at a show.” The final consonants of “Sunderland” run to 10.73. |
| 35, 38–40, 42 | “but” begins at 14.14 after the breath. Split “bolted it in” at 15.20 and 15.31. |
| 43, 45–46, 48–51 | The /t/ of “time” begins around 18.30, well before the original 18.54. |
| 52–60 | “A” was 19.66–19.66. The vowel at 19.50–19.58 precedes the /h/ of “hundred.” “crush” trails off at 22.48. |
| 61, 63–66, 68–71, 74–75 | Separated “patented a new” at 27.40 and 27.47. The /z/ of “doors” continues to 29.17. |
| 76–77, 81–84, 87 | “His” starts at 29.74 after the pause. “gave” follows the final syllable of “disaster” at about 32.24. |
| 88–95, 98 | “On” was 34.28–34.28. It starts at 34.11 and ends at 34.28. Kept the last syllable of “Briggs’s” through 34.66. “rod” starts at 36.43. |
| 99–100, 102–106 | “drew” starts at 37.77 after the short pause. Replayed “bolts at the top” to separate consonants. |
| 108–109, 111–113, 116–121 | “lets” starts at 41.72. The second “theatre” was 42.32–42.32. Its leading fricative follows “a” at about 41.94 and “lock” begins at 42.32. “out” ends at 43.32 before “without” at 43.58. |

## Validation

Only `s` and `e` changed across 86 entries. All 121 words match the original B1 list and the narration in order, ignoring sentence punctuation. Every interval has positive length, is free of overlap and falls within the 45.244 s recording. The final “in” ends at 45.10.

The original timestamps remain in `afterclap-misc/voice/short-26-push-bar/gate-B1/words.json`. The MP3 SHA-256 still matches the B1 listening review (`2d8d57dbf228067e1b96542c98f82f4ad507ea0eb2d5a19ab732b96de93661bf`).
