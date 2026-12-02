#!/usr/bin/env python3
"""Short 24 shot list: writes shots.json with every time taken from words.json.

Scene starts and paint times are keyed by word (and which occurrence of it), never typed by hand.
Opens on the torpedo doors under the on-screen question; ends on the old signals officer reading, years later.
Usage: python3 stories/24-b59/shots.py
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
    'torpedo-tubes': 'A submarine head-on at sea level, four torpedo tube doors open in its bow',
    'sub-surface': 'A 1960s diesel submarine on the surface at night, two small sailors on the tower, a destroyer far off',
    'plane-flares': 'A twin-prop patrol plane drops three flares at night; a submarine far below',
    'hunted': 'Cut-away: a submarine underwater, destroyers on the surface above, small splashes between',
    'hatch': "Cut-away of the conning tower: a sailor with a big searchlight stuck in the narrow hatch, a ladder below",
    'arkhipov-bridge': 'An officer seen from behind on the sub tower at night, a distant warship with a blinking lamp',
    'signal-lamp': "A destroyer's bridge: a sailor works a big signal lamp, light blinking out to sea",
    'doors-closed': 'The submarine head-on again, its four torpedo doors shut',
    'old-reader': 'An old man reads a thick book in an armchair; a model warship on the shelf behind him',
}
art = lambda *ids: [{'id': i, 'desc': A[i]} for i in ids]

S = []
S.append(('A', 1, 'A Soviet captain once turned a nuclear torpedo toward an American ship after a US plane took his picture.', art('torpedo-tubes'), [('a tube door', 'Soviet', 1), ('a tube door', 'torpedo', 1)]))
S.append(('It', 1, 'It was the Cuban Missile Crisis, and his submarine had surfaced among American destroyers', art('sub-surface'), [('the conning tower', 'surfaced', 1)]))
S.append(('when', 1, 'when the plane dropped flares so its cameras could see in the dark.', art('plane-flares'), [('a flare', 'flares', 1)]))
S.append(("If", 1, "If you'd been hunted underwater for two days, you'd take those flashes for an attack.", art('hunted'), [('a splash', 'hunted', 1), ('a splash', 'attack', 1)]))
S.append(('So', 1, 'So the captain aimed his torpedo tubes at the nearest destroyer. By one officer\'s account, he ordered a dive and had the nuclear torpedo made ready.', art('torpedo-tubes'), [('a tube door', 'aimed', 1), ('a tube door', 'nuclear', 1)]))
S.append(('But', 1, 'But to dive, everyone on deck had to climb down one narrow hatch, and Soviet officers later said a signals officer got stuck in it with his searchlight.', art('hatch'), [('the ladder foot', 'hatch', 1), ('the searchlight, outer edge', 'searchlight', 1)]))
S.append(('Another', 1, 'Another officer, Vasily Arkhipov, who was still up on the bridge, could see the destroyer\'s signal lamp blinking.', art('arkhipov-bridge'), [("the destroyer's lamp", 'blinking', 1)]))
S.append(('It', 1, 'It was flashing an apology for the plane.', art('signal-lamp'), [('the signal lamp', 'apology', 1)]))
S.append(('Arkhipov', 1, 'Arkhipov called the captain back, and the torpedo doors closed.', art('doors-closed'), [('a shut door', 'closed', 1)]))
S.append(('Americans', 1, "The Americans who'd flashed that apology didn't learn the torpedo was nuclear for forty years.", art('old-reader'), [('the model ship', 'forty', 1)]))

scenes, cursor = [], 0.0
for k, (w0, n0, line, arts, paints) in enumerate(S):
    t0 = 0.0 if k == 0 else at(w0, n0, after=cursor + 0.05)
    start = 0.0 if k == 0 else round(t0 - (0.4 if w0 == 'Americans' else 0.12), 2)
    cursor = t0
    sc = {'id': k + 1, 'start': start, 'line': line, 'art': arts, 'paint': []}
    for on, word, n in paints:
        sc['paint'].append({'on': on, 'word': word, 't': at(word, n, after=t0)})
    scenes.append(sc)
dur = json.load(open(os.path.join(HERE, 'voice.json')))['duration_sec']
dur = round(dur + 0.5, 3)
for a, b in zip(scenes, scenes[1:] + [None]):
    a['end'] = b['start'] if b else dur
    for p in a['paint']:
        assert a['start'] <= p['t'] < a['end'], (a['id'], p)

out = {
    'story': '24-b59',
    'question': "Why did a flash photo almost start a nuclear war?",
    'audio': 'voice.mp3', 'words': 'words.json', 'duration': dur,
    'notes': 'Narration v4 (gate 3 PASS). Times from words.json via shots.py.',
    'scenes': [{k: s[k] for k in ('id', 'start', 'end', 'line', 'art', 'paint') if k in s} for s in scenes],
}
with open(os.path.join(HERE, 'shots.json'), 'w') as fh:
    json.dump(out, fh, indent=2)
for s in scenes:
    print(f"{s['id']:>2} {s['start']:6.2f}-{s['end']:6.2f}  " + ', '.join(f"{p['word']}@{p['t']}" for p in s['paint']))
