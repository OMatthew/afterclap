# Gate 6, round 3: full-cut review of the v4 re-voice, Short 22 "Why did a field in Belgium blow up?"

Reviewer: Fable (fresh, cold). 2026-12-01.
Cut: `out/lightning-mine-rough.mp4` at commit 3a5832a (51.60 s, 1080x1920, 30 fps, 1548 frames, H.264 yuv420p, AAC mono). Captions `out/lightning-mine.srt` (39 cards). Cover `out/lightning-mine-cover.jpg` (byte-identical to the round-2 cover). Working tree clean against the commit.

How I checked: stills every 0.25 s across the whole cut (207 frames, all looked at); every frame at 30 fps across every paint move (0.00-0.37, 3.07-4.70, 5.10-5.87, 9.30-9.73, 12.03-12.93, 14.90-15.60, 16.13-16.77, 18.50-19.30, 24.50-24.90, 26.13-27.03, 27.40-28.00, 29.10-29.73, 34.27-35.03, 37.67-38.20, 39.33-40.10, 40.83-41.27, 41.63-42.40, 42.83-43.23, 45.63-46.43, 49.83-50.30, 50.87-51.33; about 430 frames); a per-frame scan of all 1548 frames for red and pale-red pixels, with the distance from any paint to the cows, the farmer and the miner measured at full resolution; an empty-caption-band scan; the SRT against `narration.txt` and `words.json`; every stamp that follows a pause against the audio (10 ms energy envelope, and spectrograms of the doubtful spots); the cut's audio against `voice.mp3`; `cues.json` (scroll end, pen end, landing) for all 12 landings; the diff 9b74677..3a5832a for layout.py and shots.py. Not re-opened: web sources and the description (unchanged since round 2; the script's facts were re-checked in `fable-script-v4.md`).

## Blocking

1. **Three caption cards run ahead of the voice by 0.3-0.45 s, because `within` and two `and`s are stamped at the start of the pause before them.** These sit in the long cached chunk, so they were in the v3 cut too and rounds 1 and 2 missed them; the re-voice did not cause them. They are the same slip round 1 blocked on (`And` at 3.48, `So` at 25.26), and they are over the 0.2 s limit.
   - **30.92 s:** "within seconds" replaces "nineteen of those mines," at 30.92 (half up at 31.00, full by 31.07). In the audio "mines" runs 30.72 to about 31.25 (voiced to 31.10, then the s), a 0.12 s pause follows, and "within" starts at 31.37. So the card for "mines" leaves 0.3 s before the word ends and "within seconds" is up 0.45 s before it is said. This is the worst of the three, because the wrong words are on screen while a different word is being spoken.
   - **32.48 s:** "and took the high" appears at 32.48. "other" ends about 32.58, there is silence to 32.93, and "and" starts at 32.93. Lead 0.45 s.
   - **25.60 s:** "and packed the tunnels" appears at 25.60. "them" ends about 25.75, silence to 25.91, "and" starts at 25.91. Lead 0.31 s, and "tunnels under them," leaves 0.15 s before "them" ends.
   - **Fix (caption data only, the audio is not touched):** in `words.json` set `mines` e 31.24 and `within` s 31.36; `other` e 32.58 and the following `and` s 32.92; `them` (25.48) e 25.76 and the following `and` s 25.90. Re-run shots.py and layout.py and re-render. None of these words keys a scene start or a paint time, so `cues.json` and `landings.json` should come out unchanged (diff them); then re-check only the caption band at 25.4-26.1 and 30.7-33.1 and that the SRT text and card breaks are the same.

## Should fix (none blocks)

1. **15.02 s: "The British army put" leads the voice by 0.26 s** (`The` stamped 15.10; the voice starts at 15.28, after silence from 14.62). It falls in a pause, so nothing wrong is read over a word. Restamp `The` s 15.28 in the same pass; scene 4 is keyed to `British`, so the picture does not move.
2. **42.00 s: "The rest are thought" leads the voice by 0.23 s** (`The` stamped 42.08; the voice starts at 42.23). Leave this one unless scene 9's start is pinned: scene 9 is keyed to this `The`, and moving it 0.14 s later would put the end of the pen (43.19) after the landing on "still" (43.17).
3. **Three landings come 0.12 s after their drawing finishes** (scene 4: pen done 16.55, landing 16.67; scene 8: 41.05 and 41.17; scene 9: 43.05 and 43.17). All three are clean in this cut, but any restamp near them needs those frames checked again.
4. **26.93-27.43 s: the crate splat is at full strength for about 0.5 s** (it was about 0.8 s in v3; the pause after "explosives" is shorter in this take). It still lands on the word and reads. If the file is opened, let it hold through the scroll at 27.73.
5. **40.2-42.0 s: the second blast is complete at 41.05, as "one of them" is ending, with paint at full strength 41.27-41.67.** The line "The lightning set off one of them" starts at 39.66 over the lost-mines drawing and the scroll. Starting scene 8 about 0.3 s earlier (in the pause at 39.1-39.6) would put the blast under "set off".
6. **Carried from round 2, unchanged:** the first blast is readable for about 1.2 s (4.3-5.5); the last landing is at full strength for about 0.8 s (50.27-51.03) and starts to fade as "one" ends; frame 0 has the drop on the "p" of "up?"; the tunnel drawing's stray ticks (x about 15 and 1040) and eyeless miner, with nothing moving from 20.4 to 24.5; a smear at the left edge at caption height during two scrolls (5.87 and 42.40, one to three frames each); scene 1 has no face.
7. **Voice pace, for the lead's log (not this gate):** `voice.json` shows chunk 1 ("And the field blew up.") at 222 wpm unstretched and chunk 6 ("The rest are thought... dug them up.") at 196 wpm after the 10% stretch, both over the 185 wpm the log cites. Both are clear on a listen of the waveform timing; noted only because the log says "at the cap".

## What the timing shift could have broken, and did not

- **All 12 landings come after the scroll has settled and the drawing is complete, and each is on a drawn thing; none is on blank paper.** Scroll end / pen end / landing: bolt -/-/0.13; blast 4.38/4.51/4.63; crater rim (scene from 5.43)/6.83/9.63; farmhouse wall hop 12.83; left charge 16.24/16.55/16.67; roof timber (scene from 18.94)/20.39/24.80; crates hop 26.93; plunger box 28.53/28.99/29.63; round charge 35.63/36.17/38.13; blast 40.66/41.05/41.17; middle charge 42.77/43.05/43.17; charge under the farm 47.19/47.64/50.20. Two drops are in the air during the last frames of a scroll (4.13-4.37 and 16.17-16.23); both are in flight, far from any figure, and land after it stops.
- **The moved landing (scene 4, now on "purpose", 16.67):** enters from the right at 16.17, crosses the open soil between the shafts, lands on the left charge (x 114, y 978, R 34, calm), holds to 18.5, leaves straight up the left edge at 18.9-19.2. No figure is in the scene. It lands on the right word: the charge goes red as he says "on purpose".
- **Cows:** scene 1, nearest paint to a cow at any frame is 346 px (the bolt splat's spatter); scenes 2 and 8, 213 px (the blast column; cows at x 80-430, y 980-1060). The exit from scene 1 goes right and up, the exits from the blasts go straight up. No red from 5.87 to 9.33, so "A cow was killed." (5.84-6.9) plays over black line only.
- **Farmer:** nearest paint 585 px. The drop comes down the right side at x about 910, lands on the far rim, hops to the farmhouse wall, leaves up and right.
- **Miner:** nearest paint 98 px (the roof-timber blob, above and left of his helmet). The hop goes up and left to the crates and the exit goes left; nothing passes over or beside his face.
- **Blood read:** none. Red sits on a bolt, a blast column, a crater lip, a wall, charges, a timber, crates and a detonator box; every splat after scene 1 is calm (no spatter, no drip); the pale stains on the rim and the wall read as dried paint.
- **Picture against narration:** every scene change starts in the pause before its line or within 0.1 s of the line's first word (scrolls at 3.48, 5.43, 15.34, 18.94, 27.73, 34.70, 39.76, 41.97, 46.08; voice lines at 4.02, 5.84, 15.28, 19.50, 28.19, 35.30, 39.66, 42.23, 46.88). No stretch where the drawing has moved on while the old line is still being said, and none where a new line plays over the old drawing for more than the 0.5 s of scene 8 (Should fix 5).

## Fine

- **Captions vs narration:** 39 cards, 147 words, identical to `narration.txt` word for word, in order, punctuation included; `words.json` has the same 147 words. No zero-length or overlapping stamps (shortest 0.08 s, `But`). Every card starts 0.08 s before its first stamp. Against the audio, every other stamp after a pause is within 0.2 s (`And` 3.94 against 4.04; `Where` 7.80; `So` 12.38; `In` 19.48; `So` 23.42; `Then` 28.10 against 28.19; `But` 35.30; `A` 37.54; `The` 39.58 against 39.66; `Nobody` 44.94 against about 44.85; `And` 46.86; `someone` 48.16). On-screen cards match the SRT at every 0.25 s still. No empty caption band longer than 5 frames except the designed gap at 7.57-7.77.
- **Audio:** the cut's audio is `voice.mp3` at zero lag, correlation 0.99984. Voice ends about 51.04; the cut holds the clean last drawing to 51.60. Integrated loudness -16.2 LUFS, true peak -1.5 dBTP.
- **Opening:** the drop is falling in frame 0, lands on the bolt at 0.13-0.17 and is a full splat by 0.27, under the question (up to about 2.3 s, gone by 2.7 s). Scroll to the blast at 3.48, in the pause after "Belgium".
- **Colour:** no colour is called out; red throughout. Brand dot red on the cover.
- **Look:** hand-inked and wobbly, warm paper, no text besides the question and the captions, no AI mention.
- **"Say it; don't announce it":** nothing on screen or in the captions announces; the three v4 script changes are the ones in the captions.
- **Ending:** the farm over its charge, the drop falling through the door and down the shaft, paint fading out, no reel or sting.
- **Cover and title:** unchanged from round 2 ("Still / down there." over the farm and its red chamber; title does not answer).
- **Length:** 51.6 s, inside 45-55 s.

## Round-2 SHIP state

Everything round 2 passed still passes in this cut: the plunger scene, the opening, no red on the crater floor, the `And` (now 3.94) and `So` (now 23.42) stamps, the charge landings, calm splats by the miner. The one thing that stops this cut is the caption timing in Blocking 1, which round 2 did not catch.

VERDICT: FIX
