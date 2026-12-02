#!/usr/bin/env python3
"""Short 24 layout: writes layout.json from shots.json, the traced crops and paint targets
picked on the source PNGs (pixel coordinates in the 1024px drawings).

Usage: python3 stories/24-b59/layout.py   (after shots.py and the trace step)
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
shots = json.load(open(os.path.join(HERE, 'shots.json')))
words = json.load(open(os.path.join(HERE, 'words.json')))
crop = {}
def C(aid):
    if aid not in crop:
        crop[aid] = json.load(open(os.path.join(HERE, 'art', 'traced', aid + '.json')))['crop']
    return crop[aid]
def frac(aid, x, y):
    x0, y0, w, h = C(aid)
    return [round((x - x0) / w, 4), round((y - y0) / h, 4)]
def word_n(w, n, after):
    hits = [x['s'] for x in words if x['w'].lower().strip(".,?:'\"") == w.lower() and x['s'] >= after - 1e-6]
    return hits[n - 1]

def word_t(w, after):
    return next(x['s'] for x in words if x['w'].lower().strip(".,?") == w and x['s'] >= after)

# where each drawing sits in its scene: scene id -> [(art id, x, y, w)], scene-local 1080x1920 px
def fit(aid, wmax=960, x=540, top=200, bottom=1330):
    """Largest placement of a drawing inside the box above the caption band (captions at y ~1434)."""
    _, _, cw, ch = C(aid)
    w = min(wmax, (bottom - top) * cw / ch)
    return (aid, x, round((top + bottom) / 2), round(w))

ART = {
    1: [fit('torpedo-tubes', 1000, top=640)],    # below the on-screen question (style.introTitle)
    2: [fit('sub-surface', 1040)],
    3: [fit('plane-flares', 1040)],
    4: [fit('hunted', 1040)],
    5: [fit('torpedo-tubes', 1040)],
    6: [fit('hatch', 1040)],
    7: [fit('arkhipov-bridge', 1040)],
    8: [fit('signal-lamp', 1040)],
    9: [fit('doors-closed', 1040)],
    10: [fit('old-reader', 960, top=160)],
}
T = {}
CALM = {'nSpk': 0, 'nSat': 0, 'drip': 0}
def ex(swell=None, calm=True, exit=None, enter=None):
    e = {}
    if exit: e['exit'] = exit
    if enter: e['enter'] = enter
    if swell: e['swell'] = swell
    if calm: e['splat'] = CALM
    return e
# Red lead throughout; no colour is called out. Paint goes on the machines (tube doors, tower, flares, splashes,
# hatch ladder, searchlight edge, lamps, the model ship), never on a person. Faces (1024 px source coords):
# hatch sailor (617,554), signal-lamp sailor (651,686), Arkhipov (527,758 body), old reader (482,656).
PAINT = {
    (1, 'Soviet'): ('torpedo-tubes', [452, 780], 40, ex(enter='right', calm=False)),   # lands at 0.14 s: motion in frame 1
    (1, 'torpedo'): ('torpedo-tubes', [572, 780], 34, ex(exit='up')),
    (2, 'surfaced'): ('sub-surface', [497, 737], 30, ex(enter='top', exit='right')),     # the tower, below the two tiny sailors' heads? (they sit at y~640)
    (3, 'flares'): ('plane-flares', [527, 753], 30, ex(enter='right', exit='left')),
    (4, 'hunted'): ('hunted', [557, 903], 28, ex(enter='left')),
    (4, 'attack'): ('hunted', [677, 888], 32, ex(exit='up')),
    (5, 'aimed'): ('torpedo-tubes', [452, 888], 36, ex(enter='top')),
    (5, 'nuclear'): ('torpedo-tubes', [572, 888], 40, ex(exit='right')),
    (6, 'hatch'): ('hatch', [828, 880], 28, ex(enter='right')),                          # the tower's outer wall, right side (a pool at the ladder foot under his legs could read as blood)
    (6, 'searchlight'): ('hatch', [331, 602], 28, ex(exit='left')),                      # the lamp's outer (left) edge, ~290 px from his face; leaves left
    (7, 'blinking'): ('arkhipov-bridge', [737, 716], 26, ex(enter='right', exit='right')), # the distant ship's lamp, right of Arkhipov
    (8, 'apology'): ('signal-lamp', [430, 677], 30, ex(enter='left', exit='left')),       # the lamp's front; the sailor stands to its right
    (9, 'closed'): ('doors-closed', [452, 776], 40, ex(enter='top', exit='up')),
    (10, 'forty'): ('old-reader', [692, 430], 30, ex(enter='top')),                       # the model ship on the shelf, above-right of his head
}

scenes = []
for sc in shots['scenes']:
    art = [{'id': a, 'x': x, 'y': y, 'w': w} for a, x, y, w in ART[sc['id']]]
    paint, seen = [], {}
    for p in sc['paint']:
        seen[p['word']] = seen.get(p['word'], 0) + 1
        key = (sc['id'], p['word'], seen[p['word']])
        aid, tgt, R, ex = PAINT[key] if key in PAINT else PAINT[key[:2]]
        if isinstance(tgt, str):
            tgt = T[aid][tgt]
        e = {'word': p['word'], 't': p['t'], 'art': aid, 'at': frac(aid, *tgt), 'R': R}
        x0, y0, cw, ch = C(aid)
        if 'drain' in ex and 'drain' not in p:
            p = dict(p, drain=[round(word_n(w, n, sc['start']) + o, 2) for w, n, o in ex['drain']])
        if 'poly' in ex:
            e['fill'] = {'poly': [frac(aid, *q) for q in ex['poly']], 'drain': p['drain'], 'dripX': round(ex.get('dripX', 0) / cw, 4)}
        if 'ellipse' in ex:   # (cx, cy, a, b[, rotation in degrees])
            cx, cy, a, b, *rot = ex['ellipse']
            r = math.radians(rot[0] if rot else 0)
            pts = [(cx + a * math.cos(u) * math.cos(r) - b * math.sin(u) * math.sin(r),
                    cy + a * math.cos(u) * math.sin(r) + b * math.sin(u) * math.cos(r))
                   for u in (2 * math.pi * k / 48 for k in range(48))]
            e['fill'] = {'poly': [frac(aid, *q) for q in pts], 'drain': p['drain'], 'dripX': round(ex.get('dripX', 0) / cw, 4)}
        if 'slide_to' in ex:
            e['slide'] = {'at': p['slide_at'], 'dur': 0.55, 'hold': 0.3, 'to': frac(aid, *ex['slide_to'])}
        if 'soak' in p:
            e['soak'] = p['soak']
        if 'tint' in ex:   # the paint takes this colour where it stands for it: (colour, None = on landing | 'soak')
            def when_t(when):
                if when is None: return p['t']
                if isinstance(when, (int, float)): return round(p['t'] + when, 2)   # seconds from the landing (negative: in flight, before it touches)
                if isinstance(when, tuple): return word_n(when[0], when[1], p['t'])
                return p[when]
            e['tint'] = [dict({'at': when_t(tw[1]), 'color': tw[0]}, **({'dur': tw[2]} if len(tw) > 2 else {})) for tw in ex['tint']]
        if 'swell' in ex:   # (word, occurrence after the landing, size factor)
            e['swell'] = {'at': word_n(ex['swell'][0], ex['swell'][1], p['t']), 'k': ex['swell'][2]}
        if 'soak_word' in ex:
            e['soak'] = word_t(ex['soak_word'], p['t'])
        if 'tint_back' in ex:   # (word, occurrence after the landing, offset s): when the paint turns back to red (engine tintBack)
            w_, n_, o_ = ex['tint_back']
            e['tintBack'] = round(word_n(w_, n_, p['t']) + o_, 2)
        for k in ('exit', 'enter'):
            if k in ex: e[k] = ex[k]
        if 'splat' in ex:   # calmer splat on danger beats: no specks, no drip (2026-10-19)
            e['splat'] = ex['splat']
        paint.append(e)
    scenes.append({'id': sc['id'], 'art': art, 'paint': paint})

layout = {
    'style': {'ink': 6.4, 'inner': 0.68, 'minLen': 5, 'boil': 0.35, 'boilFps': 4, 'reel': {'on': False}, 'loop': True, 'loopFade': [0.75, 0.1], 'introTitle': {'words': ['Why did a flash photo', 'almost start', 'a nuclear war?'], 'until': 2.6, 'fade': 0.4, 'size': 96, 'top': 150}, 'cap': {'size': 80, 'stroke': 1.1, 'maxW': 900}, 'capChars': 26, 'hangIntro': True},
    'cover': {'words': ['Stuck.', 'Luckily.'], 'art': 'hatch', 'at': frac('hatch', 331, 602), 'x': 540, 'y': 1180, 'w': 700, 'R': 50, 'splat': {'nSpk': 0, 'nSat': 0, 'drip': 0}},
    'scenes': scenes,
}
with open(os.path.join(HERE, 'layout.json'), 'w') as fh:
    json.dump(layout, fh, indent=1)
print('wrote layout.json:', len(scenes), 'scenes,', sum(len(s['paint']) for s in scenes), 'landings')
