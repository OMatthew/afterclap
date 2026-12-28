# Jawlines · Darren v4

The initial [v9](script-v9.txt) recording used 7,734 credits. After revision and independent clearance, the [v13](script-v13.txt) request used 9,472. The connector reported 50% off speech with the discount included. No added billing. Estimated-price nodes in the same workspace are not recordings. Keep raw takes, metadata and the connector workspace outside Git.

| Take | Seconds | Raw detector alerts in seconds |
|---|---:|---|
| A | 501.44 | 139.70–139.75, 300.59–300.69, 339.86–340.09 |
| B | 498.24 | 3.40–3.45, 139.52–139.56, 410.66–410.66 (2 ms) |

Take B SHA-256 137ed8e5b572c9c5d45d8e403b65a0e4b099286801df960314111a55eb4ad56c. No retiming or audio edits. This is the v13/B folder under the Mac’s afterclap-misc/voice/long-02-jawlines. Local Whisper base.en using the same unprompted spoken-number pass as Minefields scored 0.978. All 1,785 tokens received times. Names, contractions, separated digits and “a man squinting” checked by listening. The detector output and alignment are preserved beside the original takes. A stays unapproved.

Run prepare-v13.py B with a new local folder name to reproduce the caption pass in Movies/Afterclap/work/lf02-jawlines/voice-13b. Keep the original MP3 intact. The 175 captions match all words, at most two lines of 41 characters with no overlaps. Last cue ends 498.120. SHA-256 bc019db32e47bf2c5e7e030b0bd84c6a507da6d08817671c5be3ae48b4add8c7. The cue sheet identifies each paragraph. Chapter times in the description refer to this reading.

## Listening reports

East heard all 498.24 seconds, checked joins between review excerpts and replayed each flagged interval. PASS. The three pauses follow “face,” “determination” and “moisturizer.” No clicks, foreign sounds or missing words. The low-frequency energy was reported near −49 dBFS RMS and fell below −77 dBFS above 200 Hz. The pace sounds brisk and intelligible. The even split is briefly ambiguous by ear. Show it with the vote and the caption break.

West heard all 498.24 seconds independently and replayed the boundaries and three flags. PASS. Clean pauses after “face,” “determination” and “moisturizer,” with low-frequency peaks at −44.8, −43.4 and −44.7 dBFS respectively. No click, dropout or interruption. All figures, names and the split vote intelligible.

Both listeners independently cleared all three alerts on the exact same complete take. Gate 4 PASS. Use B only.
