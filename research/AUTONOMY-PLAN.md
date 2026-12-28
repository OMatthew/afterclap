# Afterclap production gates

Matthew approved the [trial](../pipeline/TRIAL-2026-12-15.md) on Dec 15, 2026. The gate table below governs. November decisions are historical context.

## Why now
Nothing shipped from Nov 13 to Nov 20: the planned Shorts (sliced bread, turkey pardon, Black Friday) were never made, because work only moved while a chat with Matthew was active. Autonomy means the pipeline moves on a schedule by itself, and quality is guarded by gates, not by Matthew watching.

## What we took from the reference videos (2026-11-20)
- "I Let Claude Run My YouTube Channel" (LanceypooAutomates): one Claude session, a style captured once as a reusable skill (reference analysis, then a 30 s test scene), one video a day rendered overnight, auto title/thumbnail/upload. Useful: capture the style once and reuse it; render unattended. Not useful: its QC is "trust it after the test scene", and its income claims are unverified and sell a paid community.
- The two niche videos (Learn with Lukas, Make Money Matt): little on pipelines. Useful point: YouTube's July 2026 clarification of the "inauthentic content" policy removes monetization from generic, repetitive or template-based channels, AI or not. A recognizable voice or character, a clear audience and real value are what survive.
- Notes and transcripts: ~/Movies/Afterclap/work/reference/autonomy-videos-2026-11-20.md

## The pipeline (state lives in the repo, so any session can pick it up)
`pipeline/QUEUE.md`: one row per story with its stage, owner, next action and due date. Stages and the gate each must pass:

| Stage | Who | Gate to move on |
|---|---|---|
| 1. Topic | Scout and independent selector | Verify the surprising answer, stakes today, familiar visual, sources and coverage. Pair one everyday subject with one consequential decision. |
| 2. Research | Researcher and fresh checker | Dated claim table, two independent sources for the central connection, two for each other claim or one primary/official source. Flag conflicts, missing links, rights and expiry. |
| 3. Script | Independent fact checker and separate cold listener | Require a clean factual verdict on the exact script, title, cover and implied causation. A cold listener retells the chain and flags ambiguity. For sensitive subjects, format changes and long pilots use five isolated readers, one of whom can do the cold check. Three exits at one line block. Long median END must reach 60%. Counts and AI guesses are advisory. |
| 4. Voice | Maker and fresh listener | Approve actual audio, names, pace, words.py match ≥0.95, zero unresolved blips and duration 45–60 s for Shorts or 8–11 minutes for longs. Never retime. |
| 5. Art | Artist and fresh visual reviewer | Start after voice approval. Inspect all traces, characters, hands, phone-size clarity and paint travel. No red on faces or near mouths. |
| 6. Cut | Independent full-cut reviewer | Match captions word for word, check sources, numbers, art, paint paths and first frame, watch and hear the entire exact export and record SHIP. Recheck all affected gates after a change. |
| 7. Publish | fresh low-cost helper | Account and channel checks; title and cover leave the payoff open and the film earns any bold claim; disclosure footer; time-sensitive line re-checked that day |
| 8. Learn | lead, weekly | Studio numbers into `research/ANALYTICS-*.md`; what to keep or change, decided on data from at least 5 uploads, not one |

Each reviewer must be independent of the maker. Log version, evidence and verdict. A failed gate sends the story back one stage with the reason written down. Matthew delegated editorial judgment on Dec 28, 2026. After two editorial holds or conflicting recommendations, the lead records the disagreement, checks the evidence and chooses a different treatment or parks the story. Give the revised version to fresh independent reviewers and rerun all affected gates. If a specific question remains disputed, get a fresh independent assessment of that question. An unresolved factual, clarity, rights or safety issue blocks release. Keep spending and time inside the trial. Summarize outcomes in the digest. Only interrupt Matthew for a decision requiring his authority, an account or sign-in problem, policy flag, or channel stop condition. No self-approval or automatic pass.

### Reviewing an argument (Dec 25, 2026)

Use the [channel guidance](../CHANNEL_RULES.md#long-form-essays-and-strong-opinions-matthew-dec-25-2026) within the existing gates. For long films, read the [case study](../reference/long-form.md) before selection.

1. At selection, ask what the historical evidence changes about a present-day question. A comparison can be illuminating even when neither event caused the other.
2. In the claim table, separate the sourced facts from our interpretation or forecast. Check the strongest objection. For a forecast, record the basis, the time horizon and an observable result that would count against it.
3. Ask cold readers what the title promised, which scene delivered it and where our judgment began. Ask the checker to identify any unsupported premise, misleading omission or implied certainty. Reviewers can disagree with the conclusion and still pass a well-supported argument. Distinguish that from conflicting gate verdicts, which require independent resolution under the Dec 28 rule.
4. At the learning stage, revisit dated predictions when the evidence is available. Record misses as well as hits.

### Voice detector decisions

Matthew approved this exception on Dec 15, 2026. Record the raw detector output, precise flag times and exact take. Two independent listeners who did not produce the recording must each hear the full take, replay the flagged passages and document why each is a false alarm. Collect their opinions separately. Both must agree before clearing any flag. Keep their notes and the untouched recording. A genuine or disputed noise blocks the take. A disputed take stays blocked. Use a fresh take or park the story under the Dec 28 rule. All other voice checks stay in force.

## Staying clearly "not mass-produced"
- Two fully gated Shorts in each of five weeks. Only the approved lf01 and lf02 long films. No compensating for skipped slots.
- Every story is original research with sources in the description; no story is a re-skin of another.
- Variety rule: openings, structures and paint moves rotate; an independent monthly "template audit" of the last 10 uploads asks whether a viewer could tell they came from a template, and lists fixes.
- The constant parts are the brand (paper, ink, red paint, the narrator), not the story shape.
- Disclosure stays as it is: platform AI labels and the description footer.
- Kill switch: pause publishing and tell Matthew if YouTube flags anything, or if stayed-to-watch falls under 50% on 3 uploads in a row.

## How it runs
- One scheduled task (Mon/Wed/Fri morning) starts a fresh lead session. It reads this plan, `pipeline/QUEUE.md`, CHANNEL_RULES.md and the latest handoff, does the next actions, updates the queue, and ends with a 3-line note to Matthew only if something needs him. It needs the Mac on (voice, Chrome, Studio).
- A long chat like this one is no longer the lead. Matthew can open any fresh chat to talk; it reads the same files.
- Use the agent choices in LEAD.md. Routine work defaults to High where available. The same model in an independent fresh session can review another session’s work.

## Standing decisions

Matthew approved downloading project drawings, one recurring lead, and publishing fully gated work via a fresh helper. Comments and deleting videos remain his. Matthew approved YouTube’s standard submission acknowledgment for this and all future Afterclap uploads on Dec 16, 2026. Any other acceptance of terms remains his. Park 25b. The [independent review of lf01 v8](../stories/lf01-minefields/review/cut-08-independent.md) cleared the source-media hold. Keep earlier cuts parked. Send one short Friday digest and contact him otherwise only when needed.
