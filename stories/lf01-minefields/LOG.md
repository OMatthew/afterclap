# lf01-minefields: log

## Before 2026-11-27
Script draft 4 after panel-v1, panel-v2 and the Fable review (review-script-fable.md); voiced 8:23 (voice.json); storyboard draft 1 (STORYBOARD.md).

## 2026-11-27 (scheduled lead run)
- **Art (gate 5): 28 of 31 usable, 3 to redo.** Prompt: PROMPT_art.md (31 wide 3:2 drawings). ChatGPT made items 1-6 and 8, then went silent on image requests (no error) in two chats; Gemini made 7 and 9-31 (25 in a row) before its daily cap. Originals: ~/Movies/Afterclap/work/lf01-art/; 1024-wide copies in art-src/.
  - The Gemini drawings are thin grey lines on a soft gradient, and the tracer (threshold 150) dropped most of them at 1024 px. prep.py flattens the paper, stretches the ink to black and thickens lines; run it before trace.py for those ids (now applied to ridge-blast, ridge-long, walk-lane, defence-belt, four-things, farm-over-charge, ukraine-map). Bold drawings (drones v2) are traced as they are.
  - drones redrawn bold in ChatGPT (the hanging mine had to be worded as "a disc-shaped payload").
  - Still weak after prep: four-things (tripod with no gun; small objects collapse), defence-belt (the mines and blocks vanish), walk-lane (the walker breaks up). ChatGPT refused all three redraws (weapons/minefield guardrails); the helper did not work around the refusals. Redo in Gemini with "bold thick line, draw it big", or rethink the shots (e.g. beat 7 from separate items; beat 25 on the treaty page and the deminer lane).
  - Faces: only small figures (crater farmer, seismograph man, deminer, ten-figures); no red near any of them.

## 2026-12-02 (scheduled lead run)
- **Art (gate 5): the three weak drawings redone; 31 of 31 usable.** Gemini ("Create image" mode, bold felt-tip prompt, no refusals) redrew four-things, defence-belt and walk-lane with bold lines (originals ~/Movies/Afterclap/work/lf01-art/*-v3.png; 1024-wide copies replace art-src/<id>.png).
  - Bold lines must NOT go through prep.py (its dilation turns them into scribbles); trace them as they are, like drones.
  - walk-lane: traced whole; the deminer, stakes and warning sign read.
  - four-things: too small as one row, so beat 7 now uses four separate drawings: ft-machine-gun, ft-wire, ft-field-gun, ft-train (each cropped and scaled to 1024). The first three read well; the train is simple but clear.
  - defence-belt: wide view (mines, ditch, blocks, trench; drones cropped out, the drones drawing covers them) plus db-blocks, a close-up of the concrete pyramids. The tracer merges the back pyramids; the front one reads. Judge both in the full-cut review.
  - No faces near any paint target in these (the deminer is seen from behind).
- Next: shots.py for 37 beats (beat 7 = four drawings in a row; beat 27 = defence-belt then db-blocks), layout (landscape), render, full-cut Fable review. The script also needs the "Sound like a person" counts (CHANNEL_RULES) before render, since it was written before that rule; any rewrite means a voice re-take of the changed chunks.

## 2026-12-04 (scheduled lead run)
- **Script v5 (gate 3: PASS).** "Sound like a person" pass on draft 4: announcers out ("It's the same story", "Picture what that means", "Now look at", "What we do know is this", "And it wasn't the only one"), "the lightning found one"/"They wait" rewritten, date openers 8% -> 1%, sentences over 20 words 5% -> 24%, back-to-back questions gone; one "you" passage (the mine-clearing crew), one aside (iron harvest: "It's a gentle name for something that still kills people"), football-field comparison. Fable FIX (casualties now Landmine Monitor 2026: nearly 7,000 in 2025, more than eight in ten civilians, confirmed by HRW/SANA/The National; hook "up to half a kilometer"; "none of the mines are in the ground"), FIX ("new mines are on order" unsourced -> "five countries are getting ready to stock new mines"; Fable suggested "buy", "stock" is true for makers and buyers), then PASS. review-script-fable-v5.md. Panel not re-run: a style pass on a script whose panel passed (panel-v2); no content added beyond the aside.
- Blind test (advisory): ours picked most-AI by 3 of 3 (70/60/55%, lower than 22/24's 72-85%); readers recognised most human excerpts (bank too famous). Their note: no audible speaker in the first 120 words. Logged, no further rewrite.
- **Voice v5 (gate 4: PASS):** minefields-e, 8:20 (500.2 s), whisper vs script 0.956, blips 0. Whole script re-voiced (chunk context changed everywhere).
- **Cut v1** (build agent): shots.py/layout.py, 52 scenes, 96 landings, 26 numbers; 18.5 MB review copy. **Fable cut review v1: FIX** (review/fable-cut-v1.md): B1 ridge drawings unreadable, B2 farm-over-charge, B3 three-views, B4 trench line, B5 five chambers vs the one that blew, B6 db-blocks over the tanks line, B7 upload the CRF-17 master not the 290 kbps copy. Paint safety, captions, numbers, chapters passed.
- **Cut v2:** B2, B4, B6, B3 (partly) and most optional notes fixed without new art; SRT re-broken (srt.py). Master out/lf01-minefields-master.mp4 (438 MB, gitignored: copy to the Mac for upload).
- New Gemini drawings for B1/B3/B5 (bold, 16:9, JPEG-converted; originals ~/Movies/Afterclap/work/lf01-art/): ridge-long-v2, ridge-tunnels-v2, ridge-blast-v2, soil-section-v2 (six chambers, crater over the first), gap-soldiers. Not yet traced or placed.
- Next: trace the five (no prep.py; bold), set USE_V2 = True in shots.py, set V2_AT paint spots in layout.py, re-render, cut review round 2 (fresh Fable). Optional: Diana's ponytail (walk-lane). On upload day re-check Poland's production status and the five withdrawals.

## 2026-12-07 (scheduled lead run)
- **Cut v3 (round 2 fixes, no Fable review yet).** The five bold Gemini redraws traced at 2x (Lanczos upscale of art-src; at 1x the tracer dropped the village and the walkers). Read: ridge-long-v2 (hill, trench crack, ruin as a few strokes), ridge-tunnels-v2 (fat tunnels into chambers; they draw on at "dug"), ridge-blast-v2 (plumes), soil-section-v2 (crater = the 1955 charge, five chambers, the farmhouse over the middle one: B5 fixed, "five more" now counts five intact chambers).
- gap-soldiers: the tracer turns its 35-px walkers into blobs at any scale, so they were erased from the drawing and replaced by three hand-stroked walkers (walker.py writes art/traced/gs-walker{,2,3}.json; no gs-walker PNG sits in art/, so render.cjs never retraces over them; reference crop in art-src/gs-walker-ref.png). They walk slowly right through the gap between the cones; paint lands on the cones only.
- USE_V2 = True (shots.py); v2 paint spots, the farmhouse zoom (scenes 8, 23) and the late tunnel box in layout.py. Stills checked at 23.5-489 s: paint on crater, chambers, pylon, cones; nothing near a face.
- Fable cut review round 2 **not run: Fable out of usage credits** all run. Next run: fresh Fable full-cut review of out/lf01-minefields.mp4 (round 2, with review/fable-cut-v1.md for context), then copy the master to the Mac and upload if SHIP.

## 2026-12-15 (scheduled lead run; Matthew live part of it)
- **Fable unavailable** (Matthew downgraded his Claude plan; no Fable from now on). Opus stand-in full-cut review round 2: **SHIP**, B1-B6 fixed, paint safety/captions/numbers/chapters pass (review/opus-cut-v2.md). Not a gate pass under the old rule (gate 6 named Fable).
- Optional note 1 fixed: "Lightning set off one of them in 1955" (scene 22) now lands on the 1955 crater, not the intact pylon (layout.py; stills at 176.5-179.5 s checked). layout.json keeps its cover block (layout.py writes cover: false; restored by hand). Rough mp4 not re-rendered (render stopped).
- Other open optional notes: upload out/captions.srt (re-broken), not lf01-minefields.srt, or re-run srt.py; bunker hold 7:10-7:33; Diana's ponytail; "windows" paint on a hedge; small pale world-map marks.
- **Held by Matthew** for the new rule "Source media in long videos" (CHANNEL_RULES): add short public-domain archive clips/audio on the paper before publishing. Candidates to research: 1955 Belgian press on the Ploegsteert blast; Imperial War Museum/British Pathé Messines 1917 film (rights check: IWM non-commercial licence, Pathé licensed); US DoD/DVIDS footage of mine clearing in Ukraine (public domain); Diana's 1997 Angola walk (news footage, licensed: likely skip or still photo only); Ottawa Treaty signing (UN Audiovisual Library terms). Then re-cut, render a fresh CRF-17 master (the 12-04 master is gone; renders take ~50 min on 2 CPUs), review, upload. Re-check Poland production and the five withdrawals on upload day.

## 2026-12-15 · Lead handoff

- **Stage 6 held.** The new lead listened through the 8:23.8 rough and inspected sampled frames for the [channel review](../../research/CHANNEL-REVIEW-2026-12-15.md). This is not a full-cut gate. The existing export predates the Dec 15 layout correction.
- The owner’s public-domain source requirement remains open. No clips cleared or inserted, no new render and no upload. After approval, document item-level rights, check revised claims and captions, rebuild the master and obtain a fresh independent SHIP on the actual export. Refresh time-sensitive claims on upload day.

## 2026-12-15 · Source media hold continues

Five [source leads](review/source-rights-2026-12-15.md) include two records of one event. Verified the WHCA audio provenance, public-domain collection policy and unrestricted access and use in [NARA 192123783](https://catalog.archives.gov/id/192123783). The 1,095.608-second original is at `~/Movies/Afterclap/work/lf01-minefields/source-media/PP_ROTP_Landmines_17Sep1997.mp3`. SHA-256 `a779d9c88f3ee72a56a09cb602e3bffa02beb44602f7a752b1b0e4864c22d8e2`.

A separate listener verified [02:40.400–02:46.250](review/archive-audio-2026-12-15.md), a 5.85-second statement about signing by President Clinton in 1997. Keep his qualification about the draft, date, credit and subtitles together. No insert or change to the cut yet. The source list is a shortlist only. Review the other records individually and require a fresh full-cut verdict and upload-day check.

Checked the two official date lines for the Poland and Finland passages against the original publications and reviewed the documentary exclusions in both copyright acts. See the [selection notes](review/source-rights-2026-12-15.md#follow-up-verification--dec-15). Browser exports did not yield verified local PDFs. Capture the authentic pages before any layout change. Hold remains in effect.

## Dec 27 · Official date lines ready

[Two original pages and two verified excerpts](review/pages-2026-12-27.md) saved to local source media. Poland starts at 00:38.640 in v5. The film opens in Belgium. Label Finland’s domestic repeal precisely and credit the separate treaty confirmation. No cut changed. Re-cue inserts to the spoken words on the new timeline, test with subtitles and get independent review of the whole new export. Hold continues.

## Dec 28 · Placement preview only, held for narration and source review

I checked the hashes of the [two date lines](review/pages-2026-12-27.md), the [WHCA recording](review/archive-audio-2026-12-15.md) and the legacy rough. The [local preview builder](source-preview.cjs) requires Node, sharp and ffmpeg. Run from this story directory with a fresh folder name in the film work directory. The preview is at ~/Movies/Afterclap/work/lf01-minefields/placement-04/Minefields-source-preview.mp4. SHA-256 7614938f7672112d4b27fd756fa33408ef63ac0e66e5539022637c734758607a. It joins three nonconsecutive excerpts. The full film and source audio remain unchanged.

- 00:09.30 · Finland. Let the paint visit the countries first. Distinguish domestic repeal from treaty withdrawal. Credit the separate confirmation of withdrawal.
- 00:33.60 · The September 1997 signing decision interrupts the December Ottawa sequence. Preserve the date and “before Ottawa” label. The waveform comes from the recording. In the six-second cutaway the WHCA clip starts 75 ms in and plays at natural speed, with +3 dB on the archive track only. Credit “Courtesy, William J. Clinton Presidential Library.” Keep the draft qualification and distinguish declining to sign from withdrawing.
- 00:56.30 · Poland. The February date now matches the month in the voiceover. The document supports Poland only. Reuse the credits in the page notes.

Placement 01 clipped a transition and omitted the year context. Placement 02 restored that context but picked up fragments from adjacent subtitles. In 03 I listened to the 59.8 s audio, inspected the three compressed inserts at 390 px and decoded the whole file. Audio and picture both run 59.8 s at 30 fps video, with 1,794 frames and 27 matching optional English cues. An independent listener checked the three placements and found no clipping or caption mismatch. In 04 I swapped the two dates and enlarged the recording date after that review. The audio and subtitle stream hashes match 03. We both found the updated labels clear in frames scaled to 390 px. A real phone test with subtitles remains open.

**Legacy audio issue.** The voice.mp3 hash matches minefields-e.mp3. Despite top-level tempo 1.0, voice.json lists stretch below 1 for 18 of 19 sections. The original generator used atempo and its build manifest names slowed WAVs. Only the list survives in that build folder. Preserve the December pass as historical. Use the old cut to evaluate placement only. Recover originals or make fresh natural-speed takes under current rules. Before recording, revisit the script, especially claims about remaining charges, current stockpiles and production. Recheck the spoken length, voice, timings, chapters, artwork and credits. Rebuild the master with the corrected layout. Require a fresh independent review of the full export and upload-day fact check. No release.

## Dec 28 · Script v7 passed, old edit held

[Decision, evidence and reviewer record](review/decision-2026-12-28.md). [v7](review/script-v7.txt) is the next recording script. The existing root narration and timeline still describe the legacy cut. Stage new voice separately. No new audio or release for this film.

## Dec 28 · v8 narration and the Clinton insert

[Script v8](review/script-v8.txt) passed independent facts and five isolated reads. [Natural voice and evidence](review/voice-v8.md) passed at 8:17.74 including the archive, with three complete takes and draft captions. [New scene plan](review/scene-plan-v8.md). Use the local voice-08 directory. Next rebuild and review art against these timings. No final cut or release.

## Dec 28 · v8 full picture and independent cut review

[Picture and release record](review/picture-08.md). Cut-08, 8:18.875. [Factual refresh](review/refresh-v8.md), fresh art PASS and [independent SHIP](review/cut-08-independent.md) on the exact file, English sidecar, cover A and [revised description](description-v8.txt). Three source placements verified. The captioned review copy has identical audio and video streams. Physical handset check and submission-day refresh outstanding. No upload. All earlier film versions remain held.

## Dec 28 · Mobile playback and final fact check

[Player check](review/playback-08.md) passed on the encoded review copy using a 390 × 220 simulated display with real selectable subtitles. Two readers identified the draft qualification, refusal and distinct legal events. S20 visible by USB but direct Android connection blocked. Matthew prefers simulators where a physical device adds no specific benefit. No physical viewing claimed.

A fresh checker revisited [the open claims](review/refresh-v8.md) on Dec 28. [Finnish reporting](https://yle.fi/a/74-20252040), [the Monitor](https://the-monitor.org/online-reader/landmine-monitor-2026), [December coverage](https://euobserver.com/255261/), [UN depositary](https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-5&chapter=26&clang=_en), [HALO](https://www.halotrust.org/news/generations-of-safety-huambos-legacy-of-transformation/) and [the Flemish inventory](https://inventaris.onroerenderfgoed.be/erfgoedobjecten/304293) support the existing wording. No change to the film, title, description or cover. Treat Finnish volume and production start as goals. Check again if delayed.

## Gate 7 · Scheduled Dec 29

The independent release helper checked the current channel and stop conditions, then submitted the exact [approved export, cover, caption sidecar and description](review/cut-08-independent.md) once. Studio reported no issues on copyright or Community Guidelines. The helper verified one 8:19 film, SD and HD processing complete, English manual captions published and all 165 cue texts matching, cover A, chapters and credits, audience, language, Education category, no paid promotion and AI disclosure. Kept the film out of the Shorts playlist.

Saved and reopened Tuesday, December 29, 2026 at 2:30 p.m. Chicago, UTC−06. Private until then. No other edits. Verify actual public playback and captions after release, then check the related video from #22. The private record and link stay outside Git. Measure day 28 from actual publication.

## Dec 30 · Public listing confirmed, playback open

[Why Do Countries Want Landmines Back?](https://www.youtube.com/watch?v=Yh7wiVnWSrU) appeared on @afterclapstories/videos at 8:19. The player offered manual English separately from automatic captions. Selected manual English, but playback buffered at 0:00 even after reload. Neither moving picture nor rendered cues verified here. This does not establish a defect in the upload.

[Messines](https://www.youtube.com/shorts/1Ekpquxtv38) still links to B-59. Verify playback, visible cues and the matching private record first. Reconcile the link in the correct Studio channel. Keep the approved article and timeline private until the fresh receipt and protected build pass. No deployment or IndexNow submission.

## Jan 1 · First cue visible

Matched the Videos tab, title and public ID again. The English opening cue appeared at 0:00. Playback remained at zero with a spinner after reload. No moving frames or advancing cue sequence verified. Messines still links to B-59. Keep the companion and timeline private until the Mac verification and publication checks pass.
