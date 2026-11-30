#!/usr/bin/env python3
"""Short 22 shot list: writes shots.json with every time taken from words.json.

Scene starts and paint times are keyed by word (and which occurrence of it), never typed by hand.
Opens on the strangest fact (lightning, then the field blows up) under the on-screen question.
Drawings are lf01's, cropped by prep22.py. Ends on the rebuilt farm over its charge.
Usage: python3 stories/22-lightning-mine/shots.py
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
words = json.load(open(os.path.join(HERE, 'words.json')))
norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())


def at(word, n=1, after=0.0):
    """Start time of the nth occurrence of `word` at or after `after` seconds."""
    hits = [w for w in words if norm(w['w']) == norm(word) and w['s'] >= after - 1e-6]
    if len(hits) < n:
        raise SystemExit(f'"{word}" #{n} after {after}: not in words.json')
    return hits[n - 1]['s']


A = {
    'storm-field': 'A storm over a flat field: lightning at a power pylon, two cows grazing',
    'field-blast': 'The field erupts in a tall blast beside the tipping pylon; two cows run',
    'crater': 'A farmer looks into a huge crater in the field; a farmhouse behind',
    'soil-section': 'Cross-section: five charges deep under a field, with a pylon and a farm on top',
    'tunnel-listeners': 'A WWI miner kneels listening in a timbered tunnel; crates stacked behind',
    'plunger': 'A plunger detonator box with its wire',
    'lost-mines': 'Underground: a flooded tunnel, a collapsed tunnel, and one round charge on a wire',
    'farm-end': 'A rebuilt farmhouse on the surface; deep below it, a charge at the end of its shaft',
}
art = lambda *ids: [{'id': i, 'desc': A[i]} for i in ids]

S = []
S.append(('In', 1, 'In 1955, lightning hit a farm field in Belgium.', art('storm-field'), [('the bolt', '1955', 1)]))
S.append(('And', 1, 'And the field blew up.', art('field-blast'), [('the blast', 'blew', 1)]))
S.append(('A', 1, 'A cow was killed. Where the grass had been, there was a crater big enough to swallow a house. So who buries a bomb under a field?', art('crater'), [('the far rim', 'crater', 1), ('the farmhouse roof', 'buries', 1)]))
S.append(('British', 1, "The British army. On purpose. Nearly forty years earlier. And that bomb wasn't the only one.", art('soil-section'), [('a charge', 'only', 1)]))
S.append(('In', 1, 'In the First World War, German troops held the high ground here. So British miners dug tunnels under them, and packed the tunnels with explosives.', art('tunnel-listeners'), [('the tunnel roof', 'tunnels', 1), ('the crates', 'explosives', 1)]))
S.append(('Then', 1, 'Then the British set off nineteen of those mines, within seconds of each other, and took the high ground that same day.', art('plunger'), [('the plunger box', 'nineteen', 1)]))
S.append(('But', 1, 'But not every mine was used. A few were left in the ground.', art('lost-mines'), [('the charge', 'left', 1)]))
S.append(('lightning', 1, 'The lightning found one of them.', art('field-blast'), [('the blast', 'them', 1)]))
S.append(('The', 1, 'The rest are thought to still be down there. Nobody has dug them up.', art('soil-section'), [('a charge', 'still', 1)]))
S.append(('And', 1, 'And after the war, someone rebuilt a farm right on top of one.', art('farm-end'), [('the charge', 'top', 1)]))

scenes, cursor = [], 0.0
for k, (w0, n0, line, arts, paints) in enumerate(S):
    t0 = 0.0 if k == 0 else at(w0, n0, after=cursor + 0.05)
    start = 0.0 if k == 0 else round(t0 - 0.12, 2)
    if k == 1:   # the blast arrives in the pause after 'Belgium', not after 'And' (cut review 1)
        start = round(at('Belgium') + 0.35, 2)
    cursor = t0
    sc = {'id': k + 1, 'start': start, 'line': line, 'art': arts, 'paint': []}
    for on, word, n in paints:
        sc['paint'].append({'on': on, 'word': word, 't': at(word, n, after=t0)})
    scenes.append(sc)
dur = json.load(open(os.path.join(HERE, 'voice.json')))['duration_sec']
dur = round(dur + 0.5, 3)   # hold the clean last drawing ~0.5 s after the last word
for a, b in zip(scenes, scenes[1:] + [None]):
    a['end'] = b['start'] if b else dur
    for p in a['paint']:
        assert a['start'] <= p['t'] < a['end'], (a['id'], p)

out = {
    'story': '22-lightning-mine',
    'question': "Why did a field in Belgium blow up?",
    'audio': 'voice.mp3', 'words': 'words.json', 'duration': dur,
    'notes': 'Narration v3 (Fable v3 PASS; panel v1 PASS, v2 re-panel). Times from words.json via shots.py. Each scene is one stop on the vertical paper strip.',
    'scenes': [{k: s[k] for k in ('id', 'start', 'end', 'line', 'art', 'paint') if k in s} for s in scenes],
}
with open(os.path.join(HERE, 'shots.json'), 'w') as fh:
    json.dump(out, fh, indent=2)
for s in scenes:
    print(f"{s['id']:>2} {s['start']:6.2f}-{s['end']:6.2f}  " + ', '.join(f"{p['word']}@{p['t']}" for p in s['paint']))
