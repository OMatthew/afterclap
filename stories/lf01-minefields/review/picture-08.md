# Minefields v8 • 28 December 2026

**Why Do Countries Want Landmines Back?** • Cover A, WHAT CHANGED?

## Editorial and release record

- [Gate 3 and Gate 4](voice-v8.md) established the exact words, three natural takes and the 1997 recording. [Today's factual refresh](refresh-v8.md) cleared artwork and identified what expires. The new 57-scene picture replaces the old storyboard for production. The opening sets the Belgian dates on one line, then turns to Finland at 17.64 s. An army gets the argument for delay. The walk to school and first day on a farm test how long the other side of that bargain lasts.
- **Gate 5 PASS.** A separate visual reviewer inspected the 57 scene proofs, both full covers and 37 additional views at 390 px. The raised boot reads with title A. The alternative could suggest casualties. The reviewer found no paint touching faces or hands. A proof-only comparison image showed B twice, so the reviewer examined the individual files. The proof code now reopens saved images. I verified the corrected pair in ink-10. No change to the film or thumbnail.
- **Gate 6 SHIP on the media.** [Independent review with exact hashes and scope](cut-08-independent.md). The reviewer heard the complete audio and visually sampled each second plus every cut. Slightly quiet sound, two brisk cues and a fleck like debris near 7:30. The map is schematic. The approved description now explains Kaliningrad. No new recording, retiming, gain change or added soundtrack. Keep all prior exports separate.
- [Source status and rights](source-rights-2026-12-15.md), [original page captures](pages-2026-12-27.md), [audio selection](archive-audio-2026-12-15.md), [description, credits and chapters](../description-v8.txt). Only WHCA audio at 2:57.946–3:03.796, Finnish §1 from 4:56.987 and Polish final line from 4:58.807, both through 5:04.500. Original date strips. The 2015 and proposed purchase calendar drawings are illustrations. No borrowed images of the teacher, farmer, news, battle or reconstruction. No new sources awaiting clearance in the export.
- **Release not submitted.** The physical phone check from the [scene plan](scene-plan-v8.md) is still open. No accessible handset on the Mac during the review. Check the two inserts with subtitles on, including the full draft qualification and whether both different dates and legal labels can be read before the map. Record the device and result. Recheck the [listed claims](refresh-v8.md) on submission day and the latest Studio stop conditions. Only the independent release helper handles Studio. Keep the trial Shorts slots intact. Use the regular master plus SRT below. Confirm the correct channel, saved English captions, actual cover, description footer, disclosure for realistic synthetic narration, restrictions and time zone. Check #22's related video once public. Measure independently at day 28.

## Reproduction and checks

Media root on the Mac is ~/Movies/Afterclap/work/lf01-minefields. In cut-08 use Minefields-v8.mp4 (1920 × 1080, H.264, 24 fps, 11,973 frames, 498.875 s), Minefields-v8-cover.jpg and Minefields-v8.srt. The 44.1 kHz AAC spans 497.736 s and the yard stays visible for a final beat. Manifest holds hashes of sources, three deliverables and 57 scene times. The extra Minefields-v8-review.mp4 is a device review copy with selectable English subtitles. The video and audio packet hashes match the upload master and extracting the SRT returns a zero diff. Never upload both.

From the story directory with FFmpeg and FFprobe on PATH, make @napi-rs/canvas 0.1.96 available in NODE_PATH. Local font from project dependencies. Use existing voice-08, inserts-08 and traced drawings. Use fresh folder names for each run. These programs refuse to overwrite folders.

```sh
node proof-v8.cjs fresh-proofs
node --expose-gc render-v8.cjs fresh-cut
node check-v8.cjs fresh-cut fresh-checks
```

For cut-08, decoded-08 has the compressed picture checks. 1,996 quarter-second samples, 1,704 with red detected. Reviewed the contact sheet across all transitions, the simulated caption samples and the source placements at 390 × 220. Red stays off faces and the screen text sits above the captions. All 165 non-overlapping cues match all 1,551 words with the archive inserted. At most two lines, 41 characters per line. Overlays are a simulation of the player. I did not test physical playback or YouTube's transcode. X264 and AAC finished without decode errors. Integrated audio −24.0 LUFS, true peak −1.9 dBFS.
