# Sounds human? Our last 10 scripts against 10 human-written explainers (2026-12-02)

Matthew: we must not sound like AI. This compares our last 10 narration scripts with the openings of 10 human-written explainers, and turns the gaps into checks and a blind test for gate 3.

Short version: the tells from the Lewisville study no longer separate us from humans. Our last 10 scripts have no announcers, and humans use fragments, paired questions and callback endings as much as we do. What separates us now is rhythm and presence. Our sentences are short and capped, they sit side by side without cause words, one in five opens on a date, and the narrator never says "you", "we" or what he thinks.

## Sources

Human set: first 200-240 words of each video, cut at a sentence end. All ten have captions uploaded by the creator, so the punctuation is theirs. None needed punctuating by us.

| # | Channel | Title | URL | Uploaded | Words |
|---|---|---|---|---|---|
| 1 | Tom Scott | How Many Colours Are In A Rainbow? | https://www.youtube.com/watch?v=09mpgUzVc5g | 2015-01-26 | 211 |
| 2 | Tom Scott | Crosswalks Don't Always Make You Safer | https://www.youtube.com/watch?v=Ki8BLLnWyJY | 2016-01-11 | 213 |
| 3 | Vox | Why we say "OK" | https://www.youtube.com/watch?v=1UnIDL-eHOs | 2018-09-12 | 224 |
| 4 | Half as Interesting | Why Nobody Knows Who Owns 15% of England | https://www.youtube.com/watch?v=6c4PjyM0O9E | 2021-10-07 | 208 |
| 5 | Half as Interesting | Why Guinness Stopped Giving These World Records | https://www.youtube.com/watch?v=e39KicvfNoI | 2021-11-09 | 202 |
| 6 | SciShow | Why are we Ticklish? | https://www.youtube.com/watch?v=Sjyl-ti3xAY | 2015-01-06 | 225 |
| 7 | SciShow | Does Alcohol Really Keep You Warm? | https://www.youtube.com/watch?v=qBlERzJGdrs | 2014-03-25 | 215 |
| 8 | MinuteEarth | Why The Shortest Day Of The Year Isn't The Coldest | https://www.youtube.com/watch?v=Vr2KarUh19E | 2021-11-19 | 216 |
| 9 | Map Men (Jay Foreman) | India/Bangladesh - The world's worst border | https://www.youtube.com/watch?v=r-aIzkvPwFo | 2016-07-08 | 238 |
| 10 | CGP Grey | Why Some Animals Can't Be Domesticated | https://www.youtube.com/watch?v=wOmjnioNulo | 2016-02-29 | 222 |

Ours: `stories/{13,14,16,17,18,19,20,21,22,23}-*/narration.txt`, pause marks removed. 122-184 words each, 1,516 in all. The human set is 2,159 words.

Cleaning: the Vox clip montage ("OK. Okay. OK...") and the Map Men jingle and sketch shouts were removed. Curly quotes were straightened. Nothing else was changed.

Files: excerpts on the Mac in `~/Movies/Afterclap/work/reference/human-study/txt/` (the first 200-240 words of each, cut at a sentence end) (third-party text, kept out of the repo), scripts in `research/sounds-human/metrics.py` and `ranges.py`. Run `python3 research/sounds-human/metrics.py <human dir> <our dir>`. Full transcripts and caption files are on the Mac in `~/Movies/Afterclap/work/reference/human-study/` (`subs/`, `txt/`).

## Limits

- 10 against 10, about 2,000 words a side. A difference of one or two events (a question, a fragment) is noise.
- The human texts are openings of 2-6 minute videos, not whole 50-second stories. Openings carry more set-up and chat, and fewer facts. No pre-2023 Shorts with creator captions turned up in a quick search.
- Three are hosts talking to camera (Tom Scott, SciShow). That favors "you" and asides.
- Five human excerpts are science and five are history or civics. All ten of ours are history. Date counts lean on that.
- Mental Floss "Big Questions" is the closest format to ours, but it has auto-captions only and the audio download was refused (HTTP 403), so whisper could not run. It is left out.
- Our short sentences are partly on purpose (one listen, an accent, a TTS voice). The checks below ask for a little more range, not long sentences everywhere.
- Fragments, analogies and endings were counted by hand. The fragment counter in the script is rough.

## The numbers

Pooled over each set. "Per 100" means per 100 words. The last column says how many of our 10 scripts fall inside the range of the 10 human excerpts.

| Measure | Human | Ours | Ours inside human range |
|---|---|---|---|
| Sentence length, mean (words) | 17.3 | 10.1 | 1 of 10 |
| Sentence length, standard deviation | 11.0 | 4.7 | 0 of 10 |
| Shortest / longest sentence | 1 / 69 | 2 / 24 | longest: 0 of 10 |
| Sentences under 6 words | 10% | 20% | |
| Sentences over 20 words | 27% | 3% | 3 of 10 |
| Sentences of 6-14 words (median per script) | 36% | 62% | 4 of 10 |
| Spread relative to the mean (sd / mean, median) | 0.51 | 0.48 | 8 of 10 |
| Joining words inside sentences (which, who, because, when, if, while, that...) per 100 | 4.5 | 1.5 | 2 of 10 |
| Commas per sentence | 1.0 | 0.6 | 7 of 10 |
| Sentences that start But / So / And / Then | 10% / 3% / 9% / 0% | 5% / 7% / 3% / 4% | |
| Sentences that start with a conjunction, all kinds | 25% | 21% | |
| "and then" | 0 | 0 | |
| Sentences that start with a date or time marker ("In 1915,", "Back then,", "Today,"); per-script range 0-6% human, 7-33% ours | 1% | 16% | 0 of 10 |
| "I" / "we" / "you" per 100 | 0.4 / 1.2 / 2.6 | 0 / 0.1 / 0.2 | 4 of 10 |
| Contractions per 100 | 2.1 | 0.7 | 4 of 10 |
| Asides and spoken fillers (of course, by the way, actually, well, dashes) per 100 | 3.0 | 0.4 | 3 of 10 |
| Hedges per 100 | 1.8 | 0.9 | |
| Numbers per 100 (digits and number words) | 2.1 | 4.3 | |
| Years per 100 (median per script) | 0.0 | 1.0 | 9 of 10 |
| Questions per 100 | 0.46 | 0.86 | 8 of 10 |
| Back-to-back question pairs | 3 | 1 | |
| Verbless fragments per 100 (hand count: 10 and 5) | 0.46 | 0.33 | |
| Announcers (CHANNEL_RULES list plus near matches) | 4 | 0 | |
| "X, not Y" reframes | 2 | 0 | |
| Colons per 100 (median) | 0.5 | 0.65 | 10 of 10 |
| Everyday comparisons and joke images (hand count) | 8 | 1 | |
| Things given intentions | 1 ("their day job is murder") | 0 | |

Endings, by hand. Human, for the 8 whose content ending the captions show (two run straight into a sponsor read): 3 wry callbacks ("Not bad for a corny joke from the 1830s."; "'Cos at Abbey Road? They mostly aren't."), 3 jokes or advice aimed at the viewer, 2 plain summaries. Ours: 4 callbacks or kickers (14, 17, 20, 23), 2 closing quotes or late facts (19, 22), 4 plain (13, 16, 18, 21). Three of ours close on a present-day line (13, 18, 23).

Openings, by hand. Human: ten different moves (three speak to the viewer, two set a scene, one anecdote, the rest a claim or a joke). Ours: four open on the title question (13, 14, 16, 17), four open "In [year], ..." (19, 20, 22, 23), two open on an incident (18, 21).

## Clear differences

1. **Sentences are short and capped.** Our longest sentence in any script is 24 words. Every human excerpt has one of 27 or more. Seven of our ten scripts have no sentence over 20 words. The relative spread is the same (0.48 against 0.51), so our rhythm is not flatter in proportion. It has a low ceiling. The human long sentences are one thought with its cause attached, not dense ones.
2. **We set facts side by side. Humans join them.** Joining words run at a third of the human rate. Script 23 has none. Ours read as a list of findings; theirs read as someone reasoning.
3. **Date-first sentences.** 16% of our sentences open on a date or time marker, and every script is above the human range. "Back then" is in 13, 17, 20 and 23. Topic explains part of it: the three human history excerpts open about one sentence in ten that way, still under ours.
4. **No narrator.** Humans say "you" or "we" about four times per 100 words. Six of our ten scripts never do. Humans also react ("weird", "ludicrous", "and I love that word", "The answer, by the way, is nobody cares"). Ours report.
5. **House templates.** Eight of ten scripts open one of two ways. Seven have a mid-script question answered by the next sentence ("So why does everyone point to the 1930s? Because the pranks were real."). No single script is at fault; the run of ten is.

## Noise, or not what we thought

- **Announcers.** Humans used four in 2,159 words ("But what you might not know is...", "But guess what: we can't.", "And here's another reason...", "But when you think about it..."). We used none. The rule is Matthew's and stays. It guards against the Lewisville kind of script; it does not make us sound human.
- **Back-to-back questions.** Humans 3 pairs, ours 1. This sample does not support it as a bot tell. The question answered at once is the pattern that repeats in ours.
- **Fragments.** Same rate. Eight of the ten human ones are in Map Men and CGP Grey. The stack in 22 is already gone from the current file.
- **Callback endings.** Humans use them too. Sameness from script to script is the risk.
- **"X, not Y", colons, hedges, starting with But or And.** Counts too small or ranges overlap.
- **Numbers.** We carry twice as many. A Short is all facts and an opening is not. No check proposed.
- **Contractions.** Lower in ours, but we almost never write the uncontracted form either (one case in ten scripts: "he would have pardoned"). We avoid the sentences that take them. It is a symptom of point 4.

## Checklist for the script reviewer

Run after the existing pre-send list. Every item is a count. "Clear beats clever" still wins any clash.

1. **One or two long sentences.** Count words per sentence. Fail if no sentence has more than 20 words, or if more than 60% have 6 to 14. Fails: 16-red-blue (15 sentences, all 6 to 17 words). Fix: join two neighbours that are one thought. "Other networks picked their own colors. Flip channels on election night, and the same state could change color." becomes "Other networks picked their own colors, so if you flipped channels on election night you could watch the same state change color." Keep it to two per script, under 30 words, one clause each.
2. **Join by cause.** Count which, who, because, when, if, while, until, so that. Fail under 4 in a script. Fails: 23-blue-hippo (none), 18, 19 and 20 (one each); only 13 and 14 pass. Fix in 17: "Store owners were worried. Back then, most people waited until after Thanksgiving to start their Christmas shopping." becomes "Store owners were worried, because most people waited until after Thanksgiving to start their Christmas shopping."
3. **Dates inside the sentence.** Count sentences that start with a year, "Back then", "Then came", "Today", "This year", "By...", "After...". Fail over 2, or two in a row. "Back then" at most once in three Shorts. Fails: 16 ("In 1976,", "Then came the 2000 election", "Night after night,", "That year,", "Within a few years,"). Fix: put who did it first. "NBC built a giant lit-up map in 1976." Drop the year if the drawing shows it.
4. **Someone is talking to someone.** Count "you", "your", "we", "our" outside the title question. Fail at zero. Fails: 14, 17, 19, 20, 21, 22. Fix in 20: "Many Europeans once slept twice a night" becomes "If you lived in Europe back then, you probably slept twice a night". The "you" has to carry a fact. "You won't believe" is an announcer.
5. **One reaction, after the fact.** Find one phrase only a person with an opinion would say: a judgement or a short aside. Fail at none. It comes after the fact it reacts to, never before. Before is an announcer. Fails: 13. 'One lawmaker who helped write it called the exact day "of no importance."' could go on: "Which is an odd thing to say about a day we've kept for about 180 years." At most one, and it must pass the pre-send test for clever lines (is it true, is it funny, would he say it aloud).
6. **Spoken forms.** Count contractions. Fail under 2, or at any "did not", "it is", "would have". Fails: 14, 16, 18, 19, 22 (none). 21 has "he would have pardoned"; write "he'd have pardoned". Weaker signal than 1 to 4. Use it as a prompt to add one present-tense line in the narrator's voice.
7. **One everyday comparison.** Where the script has a bare number or an abstract thing, is there one picture from daily life ("like a TicTac inside a Polo")? Fail at none. Fails: 18 ("won you a hundred dollars" is bare). Fix: add what it bought, or today's value, once research has the figure. Passes: 22 ("a crater big enough to swallow a house"). Small hand count; treat as advice.
8. **Not the same shape as the last three.** Label the opening (title question / "In [year]" / incident / speaking to the viewer / other), the mid-script turn (question then answer / plain turn), and the ending (callback / present-day line / quote / plain). Fail if any label matches two of the last three published Shorts. Fails: 23 (opens "In 1931," after 20 and 22 opened on a year). Fix: open on the action. "Macy's once radioed ocean liners to ask if anyone had seen its hippo."

## Blind cold-reader test for gate 3

The reader gets four unlabelled scripts and has to pick out any written by a machine. One is ours.

**The human bank.** Start from the ten excerpts on the Mac (`~/Movies/Afterclap/work/reference/human-study/txt/` (the first 200-240 words of each, cut at a sentence end); kept out of the repo because they are third-party text) and grow it to about 20, from at least 10 channels, all uploaded before 2023, with creator captions. Prefer voice-over channels and history topics, which are closest to us. Retire an excerpt after five uses.

**Making the four texts comparable.**
1. Cut our script to its first 110-130 words, at a sentence end. The human texts are openings, so ours must be an opening too. A text with an ending gives itself away.
2. Draw three human excerpts at random. Cut each to within 15 words of ours, at a sentence end.
3. Strip pause marks. Use straight quotes and one dash style. Use one spelling (US).
4. Remove give-aways that have nothing to do with the writing: channel and host names, "this video", sponsor lines, on-location pointing ("this one here"), jingles. Drop an excerpt if removing them breaks it.
5. Shuffle. Label A to D. Keep the key out of the reader's context.

**Readers.** Three fresh agents (Fable, or ChatGPT in a new chat) with no repo access and no channel context. Each gets a different draw of three human excerpts and a different order.

**Prompt, word for word:**

> Below are four openings from narrated explainer videos, labelled A to D. Each is the first 110-130 words of a script, with spelling and punctuation made uniform. Some were written by a person and some may have been written by an AI model. It could be none, one, or more than one.
>
> Read each once, the way a viewer would hear it.
>
> 1. Rank the four from most likely AI-written to least likely.
> 2. For each, give a percentage: how likely is it that an AI wrote it?
> 3. For each, quote the one or two lines that most drove your judgement, and say in one sentence what about them did it.
> 4. Say if you recognise any of the four from a video you know.
>
> Judge the writing only: rhythm, word choice, how sentences connect, whether someone seems to be speaking. Ignore the topic and how interesting it is. Do not guess from length or subject.
>
> [A] ... [B] ... [C] ... [D] ...

**Pass bar.**
- Pass: at most one of the three readers ranks ours most likely AI, and the median percentage for ours is no more than 15 points above the median for the nine human slots.
- Fail: two or three readers rank ours first. Rewrite the lines they quoted and run again with fresh readers and a fresh draw.
- If a reader recognises an excerpt, throw that reader out and redraw.
- If we were truly indistinguishable, each reader would pick ours a quarter of the time, and we would still fail about 1 run in 6 (16%). So one fail means rewrite and retest, not a crisis. Two fails in a row go to Matthew under the existing gate rule.

**Calibrate once before trusting it.** Run it with a 120-word cut of the Lewisville script in our slot; it should be ranked first by all three readers. Run it on the current cuts of 19, 20, 22 and 23 for a baseline. If readers cannot pick Lewisville, the test measures nothing and should not gate. A model's sense of "AI-written" is also not a viewer's, so log each result next to what the comments say once a Short is out.

**Logging.** One line per run in the story folder: the excerpts used, each reader's rank and percentage for ours, the lines quoted.

## Does the voice read as TTS?

Not tested. Audio downloads were refused, so there was no human audio to measure against. One link from this study: with no asides, no contractions and sentences of even length, the voice has nothing to vary on, so the cadence comes out even whatever the model. A cheap test for later: the gap after each sentence from `words.json`, compared with the same gaps from a whisper word-level transcript of two human videos.

## First runs (lead, 2026-12-02)

Six fresh Fable readers, the prompt above word for word, each with its own draw of three human excerpts and its own order. Sets are built by a seeded script (cut to 110-130 words, human cuts within 15 words).

| Run | Our slot | Ranked first? | % AI for ours | Humans' % (range) | Readers recognised |
|---|---|---|---|---|---|
| Calibration 1 | Lewisville cut (121 w) | yes | 88 | 4-9 | Tom Scott, Half as Interesting |
| Calibration 2 | Lewisville | yes | 88 | 3-12 | Vox, Map Men, SciShow (as CGP Grey) |
| Calibration 3 | Lewisville | yes | 85 | 3-12 | Vox, Half as Interesting |
| 22 run 1 | 22 lightning mine (113 w) | yes | 72 | 4-22 | Vox, Map Men, CGP Grey |
| 22 run 2 | 22 | yes | 80 | 3-12 | SciShow, Half as Interesting |
| 22 run 3 | 22 | yes | 72 | 4-20 | Tom Scott, Vox, SciShow |

- Calibration passes: Lewisville was picked 3 of 3.
- 22 (v4, already gated and scheduled for Dec 2) fails: picked 3 of 3, median 72 against a human median of about 6. All three readers quote the same things: "every sentence is a short, evenly weighted declarative", "So who buries a bomb under a field?" answered at once, no aside, no stance, nobody speaking. That is findings 1, 2 and 4 above, in the readers' words.
- Contamination: every reader recognised at least one human excerpt, so by the throw-out rule no run is clean, and an unrecognised text is pushed toward "AI" by elimination. The bank is too famous. Until it holds about 20 excerpts from smaller channels, the result is advisory: log it, rewrite the quoted lines once, and do not block on it.
- 22 went out as scheduled: it passed every gate in force when it was made, and Matthew heard v4 live on Dec 1. The finding goes into the next scripts (24 first) and Friday's digest.
