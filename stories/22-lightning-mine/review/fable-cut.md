# Gate 6: full-cut review, Short 22 "Why did a field in Belgium blow up?"

Reviewer: Fable (fresh, cold). 2026-11-30.
Cut: `out/lightning-mine-rough.mp4` (53.6 s, 1080x1920, 30 fps, 1608 frames, H.264 yuv420p, AAC mono 48 kHz). Cover: `out/lightning-mine-cover.jpg`.

How I checked: stills every 0.25 s across the whole cut (215 frames, all looked at), every second frame at 30 fps across each of the 20 paint moves (289 frames), full-resolution stills of every scene and of the risky frames, a per-frame scan for red pixels and for an empty caption band, the captions against `narration.txt` and `words.json`, `words.json` against the level envelope of `voice.mp3`, the cut's audio subtracted from `voice.mp3`, ebur128 on both, and the description against `research/22-lightning-mine.md`, the three script reviews and Simon Jones's page (opened today). I did not re-open the Guardian, firstworldwar.com or the two Anzac pages.

## Blocking

1. **30.9-37.4 s (scene 6, "Then the British set off nineteen of those mines..."): the ridge drawing is a scribble.** The re-ink of `ridge-blast` lost the ridge line, the ruined village and the shape of every blast. What is on screen for 6.5 s, on the line the whole story turns on, is a tangle of open spikes, a short "C" (the moon) and some dashes. At phone size it reads as cactuses or fingers, not as explosions, and nothing says "nineteen" or "high ground". The source (`stories/lf01-minefields/art/ridge-blast.png`) is clear: closed blast plumes with debris dots, a skyline of roofs and a spire, a hill. The non-calm splat on top (spatter in a 250 px ring, 31.97-36.9) then reads as red spatter on nothing. Fix: re-trace from the source with the Gemini-line prep (`stories/lf01-minefields/prep.py`) or a tighter crop of the centre three plumes and the village at about 1.4x, check with `lookcheck.cjs` that the plumes close and the skyline survives, and make this splat calm. If it will not trace, re-ink by hand or use a different drawing; do not ship this one.

2. **0.0-4.3 s: the opening does not do what the 11-30 analytics note asked for ("open on its strangest image with motion in frame 1").** For the first 4.3 s the picture is a calm, fully drawn rainy field: a pylon, two cows about 110 px wide, no person and no face (the 18-22 test asks for a face in scene 1). Nothing moves except the line boil and one small drop that hangs at the top edge for 1.1 s, falls at 1.2-1.55 s and lands as a 52 px dot (R 26) on the bolt at 1.57 s. The voice gives a date, then 0.3 s of silence (1.3-1.6 s). The blast, which is the strangest image and the best drawing in the film, is first readable at about 4.3 s and gone by 5.5 s (1.2 s on screen). The last two Shorts lost viewers in exactly this window with the same pattern (a date, a quiet picture). The big question type is good and is the only hook working here. Fix, without touching the audio:
   - Preferred: cold-open on `field-blast`. 0.0 to about 1.5 s: the blast under the question, its column drawn on during the first 0.4 s (pen at t = 0, not pre-drawn) and the paint already landing on the column by 0.3 s at R 60 or more. Then the strip moves to `storm-field` for "lightning hit a farm field in Belgium" (1.6-3.7 s) and returns to the blast for "And the field blew up" as now. `field-blast` is already used twice, so a third stop costs nothing.
   - Minimum, if the lead keeps the order: draw the bolt on in frames 0-12, land the paint on it by about 0.3 s at R 60 or more (not 1.57 s at R 26), and hold the blast longer by moving the scene 2/3 cut to about 5.9 s.
   Either way, re-check that the first frame still reads as a thumbnail.

3. **9.57-15.3 s (scene 3): a red pool at the bottom of the crater, 2.6 s after "A cow was killed."** The R 64 blob lands on the crater floor at 9.57 and sits there until 11.95, with the farmer standing at the edge looking down at it; a pink stain then stays on the floor until the scene leaves at 15.3. The splat is calm and it is nowhere near the farmer, but in this context (an animal just died here, a hole, a man staring in) it is the frame most likely to draw "is that the cow?". This is the 2026-10-19 rule's case: on an injury beat, do not put red where something could have bled. Fix: drop the floor landing and land once on the far rim on "crater" (the current "buries" target at about x 893, y 810), or land on the farmhouse on "swallow a house"; no residue stain in this scene.

4. **3.33-4.02 s: the caption runs 0.6 s ahead of the voice, because "And" is mis-stamped in `words.json`.** `And` is stamped 3.48-4.14; in the audio "Belgium" ends at about 3.68, then there is digital silence to 4.02, and "And" starts at 4.02. So "field in Belgium." fades out at 3.33-3.47 while the word is still being spoken, and "And the field blew up." is fully up at 3.5, half a second before he says it. Fix: stamp `Belgium` to end about 3.66 and `And` 4.02-4.14, re-run shots.py and layout.py. Scene 2's start comes from the same stamps: pin it at 3.4 or earlier so the blast does not arrive later than it does now. Caption data only; the audio is not touched. The same slip, milder, is at 25.18: `So` is stamped 25.26-26.04 but is spoken 25.76-26.10, so "So British miners dug" appears 0.55 s early, in a pause; correct it in the same pass.

## Should fix

5. **Paint misses its charge twice.**
   - 45.3-48.1 s ("still"): the blob sits between the second and third charges, centre about x 466, y 978; the middle charge is centred about x 538. It touches only that charge's left edge, on the line "still be down there". Move the target about 70 px right.
   - 40.5-41.8 s ("left"): the blob is centred about x 919, y 833; the round charge is centred about x 873. Half the paint is on blank paper. Move it about 46 px left.
   (20.7 s "only" is about 30 px left of the first charge but covers it; nudge it if the file is open.)

6. **29.37-30.2 s: a non-calm splat (spatter out to about 150 px, and a drip running down from the crates) in a tunnel with a soldier in it.** Nothing touches the miner (nearest speck is about 300 px from his head, and he faces away), but red spatter and a drip beside a kneeling WWI soldier is a blood read the rules ask us to avoid on danger beats. Use the calm splat here, as everywhere else.

7. **Scene 5 (22.2-30.6 s): the tunnel drawing is small, the miner has no face, and there are two stray ticks.** The drawing is about 700 x 240 px in a 1080 x 1920 frame, pushed left, and holds for 4.7 s (22.2-26.9) with no paint and no motion. The re-ink dropped the miner's eyes and listening stick (he is the only face-on person in the film) and the crates' boards (they read as a box with a handle). Two loose strokes sit at about x 1031, y 885 and x 15, y 885. Restore the eyes with the face-box blob detector from `stories/20-first-sleep/fixes.py`, delete the ticks, and crop to the miner and crates at about 1.5x so they fill the width. Also: the line here is "German troops held the high ground" and the picture is a British miner; landing the first paint earlier (on "miners", 26.46) would cover the wait.

8. **Scenes are wide drawings in a tall frame, so most of the frame is blank most of the time.** Scenes 3 to 9 each fill 13-25% of the frame height (crater about 360 px tall, soil section about 420, tunnel 240, lost mines 250). The 18-22 test asks for bigger paint that fills shapes; here the blobs are 52-128 px. Longest holds with nothing moving: 15.9-20.2 (soil section, no paint, 4.3 s), 22.2-26.9 (tunnel, 4.7 s), 32.2-36.6 (ridge, 4.4 s), 5.9-9.3 (crater, 3.4 s). Tighter crops would help; on the soil section, one drop visiting each of the five charges in turn during "Nearly forty years earlier. And that bomb wasn't the only one." would use the 4.3 s.

9. **Incoming drawings cross the caption while the strip scrolls.** 30.60-30.70 s: four strokes of the ridge over "Then the British set off". 44.63-44.73 s: a blurred stroke and the tree loops over "The rest are thought". 5.77-5.93 s: a smear beside "A cow was killed." A few frames each, but they read as dirt on the type. Start those pens after the scroll has carried the drawing above the caption band (about +0.25 s).

10. **1.33-1.43 s: the falling drop passes through the "p" of "up?" in the question.** Three frames. Start the drop further right (x about 950) or let it form below the type.

11. **The last landing is short.** The paint reaches the charge at 52.17, starts fading at 53.0 and is gone by 53.4: about 0.85 s at full strength on the image the whole film ends on. Land on "right" (51.54) instead of "top", and keep the fade where it is.

12. **Scene 1 shows the bolt striking the pylon**, with the paint on it. The research note says not to claim the pylon was hit (Jones only lists the pylon among the casualties). The narration is clean; the picture says it anyway. Low risk, since popular accounts do say it; move the bolt off the pylon top if the drawing is re-inked for item 2.

13. **Description, source title.** The first source is listed as "Lost mines of Messines" (2017). The page's title is "Myths of Messines: The 'Lost Mines'" (opened today; the URL is right). Use the real title.

## Fine

- **Captions vs narration:** all 41 cards match `narration.txt` word for word and in order (150 words, curly apostrophe in "wasn't"). No missing or extra words. `words.json` has 150 words, none zero-length (shortest 0.12 s). Every card leads its first stamped word by 0.08 s; against the audio itself the only stamps off by more than about 0.12 s are `And` (3.48) and `So` (25.26), item 4. No empty caption band longer than 4 frames (the cross-fades). Shortest cards: "The lightning" 0.50 s and "of each other," 0.62 s, both two or three short words and readable.
- **Audio:** the cut's audio is `voice.mp3` at zero lag, gain 0.997, correlation 0.99987; the residual is at least 30 dB under the voice in every second (AAC coding noise; no edits, no added sound). Cut and voice both -16.1 LUFS integrated, LRA 1.9 LU, true peak -1.7 dBFS. Voice ends at 53.07; the tail to 53.6 is digital silence.
- **Paint and the cows:** never on or across a cow. Scene 1: the drop falls at x 830-870 and lands on the bolt at y 778; the cows are at x 240-550, y 1130-1200. Scenes 2 and 8: the paint comes in from the right (4.2-4.6) or the top (43.1-43.5), lands on the blast column at x 586, y 758 with a calm splat, and leaves upward (5.5-5.8) or down-right toward the pylon foot (44.3-44.6); the running cows are at x 80-390, y 920-980, more than 200 px away at every frame. No red is on screen from 5.87 to 9.27, so nothing red shares the frame with the words "A cow was killed" except the drop leaving the top edge at 5.7-5.83.
- **Paint and the farmer (scene 3):** the drop falls down the middle (x about 590), hops up over the farmhouse wall (12.3-12.65, a building, no people) to the far rim and exits right. Nearest approach to the farmer is about 430 px. (The floor landing itself is item 3.)
- **Paint and the miner (scene 5):** roof-timber landing at x 244, y 646, about 250 px left of his head; the hop goes up and left to the crates; the exit goes left. Nothing crosses him. (The spatter is item 6.)
- **Landings and scrolls:** every landing comes after its scroll has settled and its drawing is complete (tightest: scene 2, scroll ends 4.38, landing 4.63; scene 9, pen done 45.18, landing 45.30). No landing on blank paper. The 44.3-45.0 "ride" carries a free drop across blank paper during the scroll; it reads as intended.
- **Colour:** no colour is called out, so red throughout is right.
- **Drawings that read:** field-blast (the best one), crater with the farmer, storm-field, farm-end, soil-section (as a diagram; the pylon stub and the "00" trees are rough) and lost-mines (three clear icons). Hand-inked and wobbly, no vector look, no text besides the captions and the question, no photoreal faces.
- **Ending:** ends on the farm over its charge, paint fading out, no reel, no sting, 0.5 s of quiet picture after the last word. The right image to end on.
- **Opening question:** "Why did a field / in Belgium blow up?" at full strength 0.0 to about 2.2 s, gone by 2.6 s; big, two lines, readable.
- **Cover and title:** title 35 characters, no numbers, does not give the answer. Cover "Still / down there." over a farmhouse with a red-filled chamber below it hints that something is buried but not what, who or why; with the title it adds a second puzzle rather than settling the first. Three words, brand dot red at top left, calm splat, no shock words, no AI mention, nothing that reads as blood. Passes.
- **Victims and tone:** the cow's death is said once and not drawn; the 1917 dead are not shown or joked about.
- **Description:** consistent with the fact table, the script reviews and Jones's page: 1955 with both disputed days, Le Pèlerin by Ploegsteert, laid 1916, cows, pylon and roadway the only casualties, about 40 m, 3:10 am 7 June 1917, nineteen mines, about a million pounds, about half a minute, six unfired (four Birdcage, La Petite Douve, Peckham), five remaining at about 70 tons (Jones: six "totalling over 80 tons", less the 26,000 lb one), the "exactly over" quotation, and the caveat that the count is a reconstruction. Five sources. Footer "Made with the help of AI tools." present once, before the hashtags. 2,035 characters.
- **Length:** 53.6 s, inside the 45-55 s test range.

## Timing table (for the fixer)

| Time (s) | What |
|---|---|
| 0.00-2.6 | opening question; calm field under it (item 2) |
| 1.33-1.43 | drop through "up?" (item 10) |
| 1.57 | landing 1, bolt, R 26 |
| 3.33-4.02 | caption ahead of the voice (item 4) |
| 4.3-5.5 | blast readable; landing 2 at 4.63 |
| 5.77-5.93 | smear by the caption (item 9) |
| 9.57-15.3 | red on the crater floor, then a stain (item 3); landing 4, rim, 12.73 |
| 15.9-20.2 | soil section, no paint (item 8); landing 5 at 20.73 |
| 22.2-26.9 | tunnel, small, no paint (item 7); landing 6 at 27.17 |
| 25.18-25.76 | "So British miners dug" early (item 4) |
| 29.37-30.2 | spatter and drip at the crates (item 6) |
| 30.60-30.70 | strokes over the caption (item 9) |
| 30.9-37.4 | ridge scribble (item 1); landing 8 at 31.97 |
| 40.5-41.8 | paint half off the round charge (item 5) |
| 43.47 | landing 10, blast |
| 44.63-44.73 | strokes over the caption (item 9) |
| 45.3-48.1 | paint between two charges (item 5) |
| 52.17-53.4 | last landing and fade (item 11) |

VERDICT: FIX
