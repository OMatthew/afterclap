# Gate 6, round 2: full-cut review, Short 22 "Why did a field in Belgium blow up?"

Reviewer: Fable (fresh, cold). 2026-11-30.
Cut: `out/lightning-mine-rough.mp4` at commit 4f2b7da (53.61 s, 1080x1920, 30 fps, 1608 frames, H.264 yuv420p, AAC). Cover: `out/lightning-mine-cover.jpg`. Working tree clean against the commit.

How I checked: stills every 0.25 s across the whole cut (215 frames, all looked at); every frame at 30 fps across 0.0-4.63 s and across every paint move and scroll (5.4-5.9, 9.2-9.67, 11.9-12.9, 15.0-15.5, 20.2-20.8, 21.5-22.0, 26.9-27.27, 28.9-29.47, 30.13-30.5, 31.47-32.03, 36.9-37.4, 40.07-40.53, 42.1-42.6, 43.13-43.53, 44.2-45.33, 48.1-48.6, 51.8-52.27; about 440 frames); full-resolution stills of frame 0, the plunger, the crater with each landing, and the tunnel; a per-frame scan of all 1608 frames for red pixels (position and extent) and for an empty caption band; the SRT against `narration.txt` and `words.json`; `words.json` against the silence gaps in `voice.mp3`; the cut's audio against `voice.mp3`; the diff 3175358..4f2b7da for words.json, description, layout.py, shots.py, prep22.py. I did not re-open the web sources (description changed only in one source title) and did not re-measure loudness (audio is unchanged, see Fine).

## Blocking

None.

## Round-1 blocking items

1. **Ridge scribble (30.9-37.4): fixed.** Scene 6 is now a plunger detonator box with its wire, drawn on 30.61-31.47, about 560 x 560 px, closed shapes, reads at once at phone size as "the thing that sets off a mine". The landing (31.97, R 60, calm, no spatter, no drip) sits on the box corner where the wire enters and holds to 36.6; exit to the right at 36.97-37.33, clean. No people in the scene. It no longer shows "nineteen" or "high ground", but it is a clear picture for "set off", which the scribble was not.
2. **Opening (0.0-4.3): fixed to the lead's own target ("paint moving in frame 1 and the blast by ~4 s"), not to round 1's preferred cold open.** Frame 0 has the drop already falling (x 841, y 342); it lands on the bolt at 0.17 s and is a full R 44 splat with spatter by 0.30 s, under the question in big type (full strength to about 2.2 s, gone by 2.6 s). That meets the 18-22 test line ("question on screen for the first ~1.5 s, with the paint already landing"). Scroll to the blast starts 3.48 in the pause after "Belgium"; the blast is drawn 3.93-4.51 and readable from about 4.27. What was not done: the blast still leaves at 5.43 (see Should fix 1), and the bolt is pre-drawn rather than drawn on. Neither fails a rule.
3. **Red pool in the crater (9.57-15.3): fixed.** No red on the crater floor at any frame. The drop enters from the top at x about 910 (9.27), passes the farmhouse gable at 9.50, and lands on the far right rim at 9.57 (x 914, y 800, R 34, calm). It hops to the farmhouse front wall at 12.30-12.73 (x 792, y 597; the log calls it the roof, it is the wall and left window) and exits up-right at 15.1-15.4. The farmer stands at x 80-140; nearest red at any frame is more than 600 px from him. A pale stain stays on the rim (12.3-15.4) and on the wall (15.1-15.4); on a rim edge and a wall it reads as dried paint, not as a pool. A rim blob 2.6 s after "A cow was killed" is still the frame in this film closest to the blood rule, but it is small, on the lip, on the side away from the man, and it is what round 1 asked for. Passes.
4. **Caption stamps: fixed.** `words.json` differs from round 1 in exactly two entries: `And` 3.48 -> 4.02 and `So` 25.26 -> 25.76. Voice silence runs 3.70-4.04 and 25.3-25.7; "field in Belgium." now stays up to 3.93 (the word ends about 3.68) and "And the field blew up." appears at 3.94 (voice 4.02); "So British miners dug" appears at 25.68 (voice 25.76). `voice.mp3` is untouched (last changed in 3175358).

## Should fix (none blocks; do them if the file is opened again, and re-check only the frames named)

1. **5.43 s: the blast is still on screen for only about 1.2 s (readable 4.27-5.5).** It is the strangest image and the best drawing, and the crater scene that follows has no paint until 9.27, so there is room. Move the scene 2/3 scroll from 5.43 to about 5.9 (the caption "A cow was killed." at 5.68 would then sit under the blast for 0.2 s, with the cows running at the left; if that reads badly, 5.6 is the limit). Re-check 5.4-6.9 only.
2. **0.00 s: in frame 0 the drop sits on the "p" of "up?".** One frame (by 0.03 it is below the type), listed in the log as left alone. It is not a rule failure, but frame 0 is the frame a feed can show before playback. Starting the drop 60 px lower clears it.
3. **52.17-53.4: the last landing is still short** (round 1 item 11, not in the log). Full strength for about 0.85 s, fading from 53.0. Land on "right" (51.54) and keep the fade.
4. **Tunnel scene (22.2-30.6), round 1 item 7, unchanged:** two stray ticks at about x 15 and x 1030, y 885, visible the whole scene; the miner has no eyes; the drawing is about 700 x 240 px and holds 4.7 s (22.2-26.9) with nothing moving while the line is "German troops held the high ground here".
5. **Strokes beside the caption during two scrolls** (round 1 item 9): a smear at the left edge at caption height at 5.87-5.93 and again at 44.70-44.77. Two to three frames each.
6. **Long holds with nothing moving:** plunger 32.3-36.6 (4.3 s), soil section 16.6-20.2, crater 6.9-9.3. House style per the log; noted for the retention numbers, not for this cut.
7. **Scene 1 has no face** (two cows about 110 px wide). The 18-22 test says "aim for"; noted.

## The lead's "not changed" list

- **Bolt drawn at the pylon:** agree. The narration does not claim it and popular accounts say it. No rule fails.
- **Drawings stay small on the strip:** house style; every drawing in this cut reads at phone size (weakest: the tunnel, Should fix 4). No rule fails.
- **Drop across "up?" at frame 1:** one frame; Should fix 2. Does not block.

## Fine

- **Captions vs narration:** 41 cards, 150 words, identical to `narration.txt` word for word and in order; `words.json` words match. Every card leads its first stamped word by 0.08 s (card 1 by 0.00). Against the audio, the only stamp inside a silence is `In` (21.78, voice at about 21.90, 0.12 s early). On-screen cards match the SRT at every 0.25 s still. No empty caption band longer than 3 frames (cross-fades only; the longest is 19.43-19.53).
- **Audio:** the cut's audio is `voice.mp3` at zero lag, correlation 0.99987. Voice ends 53.07; tail to 53.61 is quiet picture.
- **Landings and scrolls:** all 12 landings come after their scroll has settled and their drawing is complete, and all are on a drawn thing. Tightest: scene 2, scroll ends 4.38, pen done 4.51, landing 4.63; scene 9, pen done 45.18, landing 45.30. The free drop "riding" across blank paper at 44.57-44.83 is in flight, not a landing.
- **Paint and the cows:** scene 1, all red (splat, spatter, drip, lift) stays inside x 682-1078, y 256-916; the cows are at x 240-550, y 1130-1200. The splat here is not calm (spatter out to about 140 px and a short drip toward the pylon top); on a lightning bolt in the sky it reads as a flash, and nothing comes within 200 px of a cow. Scenes 2 and 8: the drop comes in from the right (4.13-4.6) or the top (43.17-43.47), lands on the blast column (x 586, y 758, calm), leaves upward (5.5-5.83) or down-right (44.3-44.6); the running cows are at x 80-390, y 920-980. No red is on screen from 5.87 to 9.27, so "A cow was killed." (5.68-7.6) plays over black line only.
- **Paint and the miner:** roof-timber landing at 27.17 (x 244, y 646), about 250 px left of his head; hop up and left to the crates (28.93-29.37); crate splat is now calm (no spatter, no drip); exit left at 30.2-30.43. Nothing crosses him.
- **Charges:** 20.73 on the first charge; 40.50 fills the round charge (centre x 872); 45.30 on the middle charge (x 537); 52.17 fills the chamber under the farm. Round 1 item 5 fixed.
- **Blood read:** none. Red is on a bolt, a blast column, a crater lip, a wall, charges, a timber, crates and a detonator; never on an animal or a person, and never pooled.
- **Colour:** no colour is called out; red throughout is right.
- **Look:** hand-inked, wobbly, no vector feel; no text besides the question and the captions; no AI mention on screen.
- **Ending:** ends on the farm over its charge, the drop falling through the farm door and down the shaft, paint fading out; no reel, no sting.
- **Cover and title:** "Still / down there." over the farm and its red-filled chamber, brand dot red top left, calm splat; title 35 characters, no numbers, does not answer. Unchanged in substance from round 1; passes.
- **Description:** only change is the first source's title, now "Myths of Messines: The 'Lost Mines'" (round 1 item 13 fixed). Footer line present.
- **Length:** 53.6 s, inside 45-55 s.

VERDICT: SHIP
