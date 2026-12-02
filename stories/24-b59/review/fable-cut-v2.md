# Gate 6, round 2: Short 24 (commit 916c9d6)

Reviewer: Fable (fresh). 2026-12-02. Cut: `out/b59-rough.mp4` (58.90 s, 1767 frames).

How I checked: all 1767 frames extracted from this cut and from the 9c27d3c cut and compared frame by frame; a per-frame red-pixel scan (drop position) across 9.0-12.0, 32.8-39.3 and 44.4-46.2; every frame of the paint moves and both caption changes looked at; stills every 0.5 s looked at; diffs against 9c27d3c; audio compared with `voice.mp3`.

## Blocking

None.

## Round-1 items

- **Blocking 1 (hatch hop): fixed.** The drop enters from the left, lands on the deck at 33.33 (296,1055), rises straight up at x 297-342 from 37.43 and lands on the lamp's outer edge at 37.93. Nearest approach to the sailor's face is about 300 px. Exit left at 38.8-39.07 is clean.
- **Blocking 2 (captions): fixed.** "and had the nuclear" appears at 27.27 (voice 27.34); "But to dive," at 29.77 (voice 29.83). Both under 0.1 s ahead; "dive" and "ready" finish under their own cards.
- **Blocking 3 (tower sailors): fixed.** In from the left, splat on the tower's left half (473,798), out up and left. Nearest drop position to the left sailor is about 85 px; the splat edge about 40 px. Nothing crosses them.
- **Should fix 1 (blinking): fixed.** Paint sits on the little destroyer (847,641), in and out on the right, about 290 px from Arkhipov.
- **Blood read:** none. Red is on the tower wall, the deck line, the lamp edge and the ship.
- **Landings after scroll and pen:** surfaced 6.90/7.45/9.53; hatch 30.16/30.71/33.33; blinking unchanged at 44.97.

## Diffs against 9c27d3c

- `words.json`: exactly the five restamps.
- `cues.json`: scene 5 gather/lift and scene 6 scroll/pen +0.08 s; the hop's gather/lift +0.06 s (37.08/37.40; the new hop is a different length, and it still lands at 37.94). Nothing else.
- `landings.json`: only the surfaced, hatch and blinking positions; all times unchanged.
- SRT: only the card 21/22 and 23/24 boundaries (27.26, 29.74); text and breaks unchanged.
- Frames: the only frames that differ from the old cut are 9.07-11.77, 26.83-27.33, 28.87-30.53, 32.9-37.87 and 44.53-46.07. The 0.5 s pass agrees: nothing else moved.

## Audio

`voice.mp3` is byte-identical to 9c27d3c. The cut's audio is sample-identical to the previous cut's (lag 0, correlation 0.99984 against `voice.mp3`).

## Description

All three wording points match the research file: two days of being hunted by ships and aircraft; the 2012 Ketov interview, the order never reaching the torpedo officer, and "controversial" attached to Orlov's pre-surfacing account; "directed him to signal an apology"; the searchlight credited to Plokhy. Ends with the sources, the check line and the AI line.

## Not blocking

- The research fact table still has no row for "two days" (EBB 75), and note 7 there still lists "Ketov commanded B-4" as unverified, though round 1 re-read it on the NSA 2022 page. Tidy the file.
- Round-1 Should fix 3-7 stand as logged later polish.

VERDICT: SHIP
