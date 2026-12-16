# lf01-minefields: full-cut review, round 2 (independent, Opus, 2026-12-15)

Reviewed: out/lf01-minefields-rough.mp4 (503.8 s, 1920x1080, 294 kbps review copy dated 2026-12-15 19:44; compression smear ignored). Method: a frame every 2 s for the whole film, 0.25 s frames across every paint move near a figure and across the pylon/crater beats, full-size stills of the ridge and map scenes; narration.txt, words.json and both SRTs diffed by script; chapters checked against words.json; landings.json read.

## VERDICT: SHIP

Every round-1 blocking item is fixed. The Messines section now reads with the sound off, the charge count is consistent, the trench line is drawn, and the three-views and pyramid scenes are gone. Paint safety is clean throughout, and words, numbers and chapters all match. What is left is polish (below), none of which would mislead a viewer or embarrass the channel.

## BLOCKING

None.

(B7 still applies as a process step: upload the CRF-17 master rendered from **this** cut, not the review copy and not the 2026-12-04 v2 master that LOG.md mentions. That master predates the v3 ridge, soil-section and gap-soldiers art.)

## Round-1 items

- **B1 ridge: fixed.** 2:04-2:14 ridge-long-v2: a low hill seen from the side, with the trench crack and a ruin on top. It reads as a hill held by someone. 2:14-2:24 ridge-tunnels-v2: fat tunnels run in from the left and end in round chambers under the ruin, and the paint steps across them on "morning / June / nineteen". 2:24-2:30 ridge-blast-v2: tall plumes along the ridge, with paint on a plume on "explosives". All three are bold and simple, and paint lands on real shapes, not line ends.
- **B2 farm-over-charge: fixed.** 3:09-3:16 zooms into the cross-section at the farmhouse. The paint drips down the shaft into the chamber under the house, which is a lovely touch.
- **B3 three-views: fixed.** 7:38-7:45 shows the book and map with the paint on the map; 7:46-7:53 the bold drones with the paint on the camera; 7:54-8:03 the gap-soldiers drawing, where three hand-stroked walkers slowly cross the gap between two view cones and the paint visits only the cones. It is readable and it moves.
- **B4 trench line: fixed.** 1:40-1:46: the paint lands on the Belgian coast and draws a trail down to the Swiss border on "North Sea to Switzerland".
- **B5 count of charges: fixed.** soil-section-v2 shows the crater (the 1955 charge; the paint lands in it on "explosive" at 0:22) and five intact chambers, with the farmhouse over the middle one. "Five more" (0:30), "that leaves five" (3:01-3:10) and the ending (8:04-8:12) now count five intact chambers, and the crater is never among them.
- **B6 db-blocks: fixed.** 5:24-5:29 stays on the defence belt (mines, then the ditch on "ditches", then the block on "blocks"). 5:47-5:54 shows the mine-clearing vehicle stopped among the mines, with the paint on a mine ahead of it, not on the vehicle.

## Passed

- **Paint near people: clean**, checked at 0.25 s through every landing and flight. Crater farmer (0:15-0:21): the paint enters from the right and lands in the crater, well clear of him. Cows in the blast: no paint on them. Miner (1:50-2:04): on the charge box at the far left, never near his head. Seismograph man (2:30-2:35): on the drum's end, away from his face. Hands (2:40-2:50, 7:38-7:45): on the map and the magnifier only. Tractor driver (3:16-3:22): in the furrow behind the plough. Ten figures: no paint. Diana (4:32-4:43): on the warning sign to her left, entering and leaving at the top left. Deminer (5:39-5:47): on the warning sign at the far right. Walkers (7:54-8:04): on the cones only, at least about 300 px from them. Nothing reads as blood.
- **Drawings with the sound off:** all scenes read. The weakest is the miner tunnel at 1:46-2:04 (sparse, but you can make out a man kneeling under timbers next to a box).
- **Words:** narration.txt (control tags aside), words.json and out/lf01-minefields.srt match word for word (1,283 words, no differences). No cue is longer than 84 characters.
- **Hand-written numbers:** 1955, 40 m, 39, 2023, 1914, 3:10, 1917, 1,000,000 lb, 6, 70 t, 200 t, 2014, 8 in 10, 1997, 122, 2022, 2023, 500 m, $28 billion, 2024, 2025, 2028, 600, 1915. Each matches the voice and appears as it is spoken. "1915" is now on screen before the scroll.
- **Chapters:** all ten times match the first word of each section (1:15.26 "In the autumn", 2:04.20, 3:19.56, 3:46.12, 4:32.12, 5:00.30, 6:24.58, 7:33.86, 8:03.78). Titles are now viewer words ("The field that blew up", "Still in the ground").
- **Round-1 optional notes done:** the Greece patch now covers a believable share of Ukraine (6:12-6:24); the ending paint reaches the farmhouse charge in time; "1915" starts early.
- **Groove check:** the drip down the farmhouse shaft, the walkers slipping between cones and the paint trail for the front line are not what a generic explainer would do. The one generic beat left is the 7:10-7:33 bunker hold (see Optional 3).

## Optional (in order of value)

1. **2:57-3:00, "Lightning set off one of them in 1955".** The paint sits for about 3 s on the top of the pylon. In this cross-section the pylon stands intact at the far right with no charge under it, while the 1955 crater is at the far left. The cold open showed this pylon toppling into the blast. A careful viewer sees the lightning "hit" a pylon that has nothing under it. Fix: move the "Lightning" landing to the crater (the same spot as "explosive" at 0:22, about x 406, y 486), or erase the pylon from soil-section-v2. It is a one-line layout change; do it if a re-render is happening anyway.
2. **Captions file.** out/lf01-minefields.srt (19:48, the newest) still has the old breaks ("Five more charges like / it are still down there", "when a First World / War shell", "in fields like / these"). out/captions.srt has the re-broken version. Upload the re-broken one, or re-run srt.py after the render finishes. One-word cues remain ("Now,", "Poland,", "Finland,", "Estonia,", "So,"); that is fine for a list.
3. **Static stretches.** 7:10-7:33 is 23 s on the bunker with the paint hopping between the door and the box (it moves, but nothing new is drawn; let the crates draw on at "none of the mines are in the ground"). 1:54-2:04: the paint holds on the miner's box for about 10 s.
4. **4:32-4:43, Diana's ponytail** is still there; she had short hair. Erase those strokes.
5. **0:15.8, "windows".** The paint lands on a hedge bump in the blast scene, and no window is drawn. Drop the landing, or let it hit the farmhouse window in the next scene.
6. **World map marks (4:14-4:19)** still fade to pale pink at once and are small. The Cambodia mark sits on a loosely drawn Indochina; it reads as "south-east Asia", which is enough.
7. **1:40-1:46, the front-line trail** is pale pink during the scroll. A shade stronger would read better on phones.

## Facts on screen

Nothing on screen contradicts the narration apart from Optional 1 (the pylon has no charge under it). On upload day, re-check Poland's production status and the five withdrawals, and make sure the description says "stock", not "buy".
