#!/usr/bin/env python3
"""lf01-minefields layout (16:9 long video): writes layout.json from shots.json, the traced crops and paint
targets picked on the source PNGs (pixel coordinates in the 1024-px drawings).

Usage: python3 stories/lf01-minefields/layout.py   (after shots.py)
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
def box(aid, x0, y0, x1, y1):
    return frac(aid, x0, y0) + frac(aid, x1, y1)
def wt(word, approx):
    hits = [w['s'] for w in words if w['w'].lower().strip(".,?:'\"") == word.lower()]
    best = min(hits, key=lambda s: abs(s - approx))
    assert abs(best - approx) < 2, (word, approx)
    return best

# placement: scene-local px in the 1920x1080 frame (captions are off; an SRT goes up separately)
def fit(aid, wmax=1700, hmax=860, x=960, y=540):
    _, _, cw, ch = C(aid)
    w = min(wmax, hmax * cw / ch)
    return (aid, x, y, round(w))

ART = {sc.get('key', sc['id']): [fit(sc['art'][0]['id'])] for sc in shots['scenes']}
ART[1] = [fit('storm-field', 1360, 800, x=780)]
ART[5] = [fit('europe-map', x=1150)]
ART[7] = [fit('ukraine-map', x=1110)]
ART[9] = [fit('trench-1914', 1580, x=960, y=590)]
ART[10] = [('ft-machine-gun', 520, 560, 820), ('ft-wire', 1420, 560, 780)]
ART[12] = [('europe-map', 1332, 398, 2000)]   # zoomed on the Western Front (empty panels on both sides take the spill)
ART[8] = ART[23] = [('soil-section', 243, 419, 2034)]   # zoomed onto the farmhouse and its charge (empty panel to the left)
ART['50b'] = [('drones', 563, 498, 1640)]   # close on the camera drone (empty panel to the left)
ART[20] = [fit('army-records', x=880)]
ART[30] = [fit('ten-figures', x=960, y=640)]
ART[31] = [fit('walk-lane', 1500, x=790)]
ART[32] = [fit('treaty-page', x=1100)]
ART[33] = [fit('ukraine-map', x=1110)]
ART[34] = [fit('defence-belt', 1840)]
ART[40] = [fit('ukraine-map', x=960)]
ART[42] = [fit('ukraine-map', x=1110)]
ART[43] = [fit('europe-map', x=960)]
ART[45] = [fit('world-map', 1560, x=960, y=560)]
ART[46] = [fit('europe-map', x=1150)]
ART[47] = [fit('treaty-page', x=1100)]
ART[48] = [fit('bunker-crates', x=860)]
ART[49] = [fit('trench-1914', 1580, x=960, y=590)]
ART[52] = [fit('bunker-crates', 1500, 800, x=960, y=560)]

V2_AT = {}   # (scene key, word) -> [u, v] paint spot on a redrawn drawing, as fractions of its traced crop
CALM = {'nSpk': 0, 'nSat': 0, 'drip': 0}
def ex(**k):
    k.setdefault('splat', CALM)
    return k

# Red lead throughout: the narration calls out no colour ("Red Cross" is a name). Paint goes on things only:
# charges, mines, maps, crates, machines, the treaty seal, signs, never on a person.
# Faces (1024-px source coords) and the side the paint enters/leaves from:
#   crater farmer (140,340): paint in the crater centre (600,520), in and out on the right
#   seismograph man (420,285): paint on the drum's far wheel (165,395), in and out on the left
#   tunneller (378,347): paint on the crates (95,405), in and out on the left
#   plough farmer (345,245): shells at the right (640-780,430), in and out on the right
#   walk-lane walker, from behind (500,180): the warning sign (265,295), in and out on the left
#   deminer (520,215): the warning sign (835,392), in and out on the right
#   ten-figures: no paint at all; three-views: tiny figures (440-570,380-420), paint on trees 150+ px above
PAINT = {
    (1, 'pylon'): ('storm-field', [615, 268], 28, ex()),
    (2, 'blew'): ('field-blast', [505, 300], 40, ex()),
    (2, 'windows'): ('field-blast', [836, 492], 20, ex(exit='right')),
    (3, 'crater'): ('crater', [600, 515], 46, ex(enter='right', exit='right', swell=('wide', 1, 1.35))),
    (4, 'explosive'): ('soil-section', [680, 522], 30, ex(enter='right')),
    (4, 'charges'): ('soil-section', [855, 522], 30, ex(swell=('there', 1, 1.25))),
    (5, 'Poland'): ('europe-map', [540, 362], 30, ex()),
    (5, 'border'): ('europe-map', [655, 262], 24, ex()),
    (5, 'Estonia'): ('europe-map', [626, 240], 28, ex()),
    (5, 'Lithuania'): ('europe-map', [600, 308], 22, ex(swell=('first', 1, 1.3))),
    (5, 'Finland'): ('europe-map', [622, 150], 30, ex(swell=('million', 1, 1.35))),
    (6, 'Anti-tank'): ('defence-belt', [135, 141], 30, ex()),
    (6, 'other'): ('defence-belt', [140, 98], 22, ex(swell=('foot', 1, 1.3))),
    (7, 'minefields'): ('ukraine-map', [690, 392], 32, ex(swell=('stop', 1, 1.35))),
    (8, 'back'): ('soil-section', [855, 522], 34, ex(swell=('buried', 1, 1.4))),
    (9, 'problem'): ('trench-1914', [575, 430], 30, ex()),
    (9, 'easier'): ('trench-1914', [850, 380], 26, ex()),
    (10, 'guns'): ('ft-machine-gun', [690, 210], 34, ex()),
    (10, 'wire'): ('ft-wire', [500, 450], 34, ex(swell=('slaughter', 1, 1.3))),
    (11, 'trains'): ('ft-train', [400, 330], 34, ex(swell=('troops', 1, 1.3))),
    (12, 'trenches'): ('europe-map', [322, 370], 26, ex(slide=(('North', 1), [372, 452], 1.3))),
    (13, 'it'): ('tunnel-under', [538, 428], 26, ex()),
    (14, 'explosives'): ('tunnel-listeners', [95, 408], 28, ex(enter='left', exit='left')),
    (15, 'ridge'): ('ridge-long', [470, 318], 28, ex()),
    (15, 'lines'): ('ridge-long', [545, 425], 26, ex()),
    (16, 'morning'): ('ridge-tunnels', [585, 345], 24, ex()),
    (16, 'June'): ('ridge-tunnels', [655, 368], 24, ex()),
    (16, 'nineteen'): ('ridge-tunnels', [712, 396], 26, ex(swell=('ridge', 1, 1.4))),
    (17, 'explosives'): ('ridge-blast', [550, 210], 44, ex(swell=('thirty', 1, 1.3), exit='left')),
    (18, 'Wight'): ('seismograph', [165, 395], 24, ex(enter='left', exit='left')),
    (19, 'hands'): ('ridge-long', [470, 318], 28, ex()),
    (20, 'historian'): ('army-records', [682, 262], 22, ex()),
    (20, 'records'): ('army-records', [757, 362], 22, ex()),
    (20, 'six'): ('army-records', [855, 395], 30, ex()),
    (21, 'outside'): ('lost-mines', [829, 390], 30, ex()),
    (21, 'blast'): ('lost-mines', [520, 345], 30, ex()),
    (21, 'flooded'): ('lost-mines', [205, 380], 30, ex()),
    (22, 'Lightning'): ('soil-section', [620, 100], 24, ex()),
    (22, 'five'): ('soil-section', [135, 522], 26, ex()),
    (22, 'seventy'): ('soil-section', [305, 522], 26, ex()),
    (22, 'believed'): ('soil-section', [495, 522], 26, ex()),
    (22, 'fields'): ('soil-section', [680, 522], 26, ex()),
    (22, 'Messines'): ('soil-section', [855, 522], 30, ex(swell=('state', 1, 1.3))),
    (23, 'rebuilt'): ('soil-section', [855, 522], 34, ex(swell=('top', 1, 1.35), exit='right')),
    (24, 'shells'): ('plough-shells', [642, 430], 24, ex(enter='right')),
    (24, 'harvest'): ('plough-shells', [778, 432], 24, ex(exit='right')),
    (25, 'collects'): ('shell-pile', [528, 470], 30, ex(swell=('tons', 1, 1.3))),
    (26, 'shell'): ('building-site', [785, 385], 24, ex()),
    (27, 'fired'): ('plunger-vs-mine', [305, 372], 30, ex()),
    (27, 'steps'): ('plunger-vs-mine', [675, 352], 30, ex()),
    (28, 'anti-tank'): ('stopped-vehicle', [695, 448], 26, ex()),
    (28, 'anti-personnel'): ('stopped-vehicle', [781, 482], 22, ex(swell=('stays', 1, 1.4))),
    (28, 'long'): ('stopped-vehicle', [910, 465], 22, ex()),
    (29, 'Cambodia'): ('world-map', [760, 376], 32, ex()),
    (29, 'Angola'): ('world-map', [512, 452], 32, ex()),
    (29, 'Bosnia'): ('world-map', [535, 262], 28, ex()),
    (29, 'Afghanistan'): ('world-map', [664, 300], 32, ex(exit='up')),
    (31, 'minefield'): ('walk-lane', [265, 295], 26, ex(enter='left', exit='left')),
    (32, 'signed'): ('treaty-page', [615, 435], 34, ex()),
    (32, 'joined'): ('treaty-page', [690, 285], 20, ex()),
    (32, 'twenty-five'): ('treaty-page', [615, 435], 34, ex()),
    (33, 'invasion'): ('ukraine-map', [880, 290], 30, ex()),
    (33, 'south'): ('ukraine-map', [640, 410], 30, ex()),
    (34, 'minefields'): ('defence-belt', [35, 143], 28, ex()),
    (34, 'four'): ('defence-belt', [185, 116], 28, ex()),
    (34, 'football'): ('defence-belt', [280, 109], 28, ex()),
    (34, 'trenches'): ('defence-belt', [890, 195], 30, ex()),
    (34, 'ditches'): ('defence-belt', [380, 205], 30, ex()),
    (34, 'blocks'): ('defence-belt', [645, 112], 30, ex()),
    (36, 'watched'): ('drones', [757, 552], 34, ex()),
    (37, 'vehicle'): ('stopped-vehicle', [455, 385], 30, ex()),
    (37, 'drone'): ('stopped-vehicle', [410, 180], 22, ex(exit='right')),
    (38, 'mines'): ('deminer-lane', [835, 395], 26, ex(enter='right', exit='right', swell=('exactly', 1, 1.3))),
    (39, 'fields'): ('stopped-vehicle', [910, 465], 30, ex()),   # a mine ahead of the stopped vehicle, not the vehicle
    (40, 'Robotyne'): ('ukraine-map', [700, 402], 30, ex(swell=('major', 1, 1.35))),
    (41, 'spot'): ('drones', [757, 552], 34, ex()),
    (41, 'drop'): ('drones', [252, 560], 40, ex()),
    (42, 'area'): ('ukraine-map', [740, 370], 40, ex(ellipse=(740, 370, 175, 105, -12), drain=(('twenty-eight', 381.4, 1.2), ('dollars', 382.6, 1.0)))),   # about a fifth of Ukraine: the size of Greece
    (43, 'border'): ('europe-map', [628, 262], 28, ex()),
    (44, 'Anti-tank'): ('defence-belt', [35, 143], 30, ex()),
    (44, 'between'): ('defence-belt', [85, 135], 22, ex()),
    (44, 'Anti-personnel'): ('defence-belt', [225, 97], 24, ex(swell=('deadly', 1, 1.35))),
    (45, 'States'): ('world-map', [232, 282], 26, ex(slide=(('Ukraine', 1), [580, 232], 0.8))),
    (46, 'Poland'): ('europe-map', [540, 362], 28, ex()),
    (46, 'Baltic'): ('europe-map', [620, 273], 22, ex()),
    (46, 'Finland'): ('europe-map', [622, 150], 30, ex(swell=('five', 1, 1.3))),
    (47, 'warned'): ('treaty-page', [615, 435], 34, ex()),
    (48, 'mines'): [('bunker-crates', [690, 350], 30, ex()), ('bunker-crates', [690, 350], 30, ex(swell=('stored', 1, 1.35)))],
    (48, 'bunkers'): ('bunker-crates', [462, 336], 26, ex()),
    (49, 'winning'): ('trench-1914', [430, 268], 28, ex()),
    (50, 'argues'): ('three-views', [850, 335], 30, ex()),
    (50, 'watch'): ('three-views', [172, 182], 26, ex()),
    (50, 'changed'): ('three-views', [405, 232], 24, ex()),
    (50, 'gaps'): ('three-views', [600, 228], 24, ex()),
    (51, 'five'): ('soil-section', [135, 522], 28, ex()),
    (51, 'century'): ('soil-section', [495, 522], 28, ex()),
    (51, 'one'): ('soil-section', [855, 522], 32, ex()),
    ('50a', 'argues'): ('army-records', [682, 262], 26, ex(swell=('now', 1, 1.3))),
    ('50b', 'everything'): ('drones', [757, 552], 40, ex(swell=('seen', 1, 1.3))),
    ('50c', 'columns'): ('stopped-vehicle', [695, 448], 28, ex()),
    ('50c', 'groups'): ('stopped-vehicle', [910, 465], 26, ex()),
    ('50c', 'drones'): ('stopped-vehicle', [410, 180], 24, ex()),
    # gap-soldiers (new drawing): placeholder spots on the two view cones; set them from the traced PNG
    ('50c', 'changed'): ('gap-soldiers', [330, 300], 30, ex()),
    ('50c', 'gaps'): ('gap-soldiers', [700, 300], 30, ex()),
    (52, 'mines'): ('bunker-crates', [690, 350], 32, ex(swell=('storage', 1, 1.3))),
}

# v2 art (2026-12-07): bold redraws traced at 2x, so these spots are in 2048-px source coords.
# soil-section-v2: crater (the 1955 charge) at the left, five chambers c1-c5; the farmhouse sits over c3.
SS, RT, RL, RB = 'soil-section-v2', 'ridge-tunnels-v2', 'ridge-long-v2', 'ridge-blast-v2'
C1, C2, C3, C4, C5 = [695, 700], [960, 700], [1215, 700], [1480, 700], [1740, 700]
PAINT.update({
    (4, 'explosive'): (SS, [400, 545], 30, ex(enter='right')),
    (4, 'charges'): (SS, C3, 30, ex(swell=('there', 1, 1.25))),
    (8, 'back'): (SS, C3, 34, ex(swell=('buried', 1, 1.4))),
    (15, 'ridge'): (RL, [1180, 420], 28, ex()),
    (15, 'lines'): (RL, [790, 560], 26, ex()),
    (16, 'morning'): (RT, [1150, 568], 24, ex()),
    (16, 'June'): (RT, [1340, 605], 24, ex()),
    (16, 'nineteen'): (RT, [1500, 630], 26, ex(swell=('ridge', 1, 1.4))),
    (17, 'explosives'): (RB, [1000, 260], 44, ex(swell=('thirty', 1, 1.3), exit='left')),
    (19, 'hands'): (RL, [1180, 420], 28, ex()),
    (22, 'Lightning'): (SS, [400, 545], 28, ex()),   # the 1955 crater (opus-cut-v2 note 1)
    (22, 'five'): (SS, C1, 26, ex()),
    (22, 'seventy'): (SS, C2, 26, ex()),
    (22, 'believed'): (SS, C4, 26, ex()),
    (22, 'fields'): (SS, C5, 26, ex()),
    (22, 'Messines'): (SS, C3, 30, ex(swell=('state', 1, 1.3))),
    (23, 'rebuilt'): (SS, C3, 34, ex(swell=('top', 1, 1.35), exit='right')),
    (51, 'five'): (SS, C1, 28, ex()),
    (51, 'century'): (SS, C4, 28, ex()),
    (51, 'one'): (SS, C3, 32, ex()),
    # gap-soldiers: paint on the two view cones, never on the walkers
    ('50c', 'changed'): ('gap-soldiers', [420, 600], 30, ex()),
    ('50c', 'gaps'): ('gap-soldiers', [1640, 600], 30, ex()),
})
ART[8] = ART[23] = [(SS, 745, 570, 3300)]   # zoomed onto the farmhouse and its charge (c3)
# walkers in the gap between the cones (frame px; drawing at default fit, scale 0.944)
ART['50c'] = [fit('gap-soldiers'), ('gs-walker', 890, 765, 74), ('gs-walker2', 1005, 795, 78), ('gs-walker3', 1115, 770, 74)]

# hand-written numbers (scene.letters): (text, word, ~time, x, y, size), scene px
LET = {
    1: [('1955', '1955', 4.1, 1700, 480, 150)],
    3: [('40 m', 'forty', 20.1, 470, 120, 120)],
    4: [('39', 'thirty-nine', 24.2, 380, 150, 140)],
    5: [('1,000,000', 'million', 49.5, 300, 860, 110)],
    7: [('2023', '2023', 58.3, 260, 240, 140)],
    9: [('1914', '1914', 76.1, 1640, 110, 120)],
    16: [('3:10', '3:10', 136.8, 330, 220, 150), ('1917', '1917', 139.7, 1560, 220, 150)],
    17: [('1,000,000 lb', 'million', 145.2, 960, 975, 100)],
    20: [('6', 'six', 166.5, 1760, 330, 170)],
    22: [('70 t', 'seventy', 183.4, 1650, 140, 130)],
    25: [('200 t', 'two', 212.0, 1640, 180, 130)],
    26: [('2014', '2014', 220.4, 1620, 180, 130)],
    30: [('8 in 10', 'eight', 269.5, 960, 260, 140)],
    31: [('1997', '1997', 277.3, 1740, 300, 120)],
    32: [('122', 'twenty-two', 286.0, 220, 950, 130)],
    33: [('2022', '2022', 304.5, 260, 240, 140), ('2023', '2023', 312.1, 260, 860, 140)],
    34: [('500 m', 'five', 316.1, 1500, 170, 130)],
    42: [('$28 billion', 'twenty-eight', 381.4, 380, 920, 100)],
    45: [('2024', '2024', 403.3, 250, 900, 120)],
    46: [('2025', '2025', 408.8, 300, 240, 140)],
    47: [('2026', '2026', 427.1, 220, 950, 130)],
    48: [('2028', '2028', 432.9, 1700, 200, 130), ('600', 'six', 438.0, 1700, 420, 130)],
    49: [('1915', 'again', 455.4, 1640, 110, 120)],
}

# late: strokes inside a box (source px) wait and draw on at a word
LATE = {
    1: [('storm-field', (598, 95, 690, 262), 'lightning', 5.8)],
    14: [('tunnel-listeners', (25, 325, 165, 452), 'packed', 112.8), ('tunnel-listeners', (755, 195, 995, 470), 'Sometimes', 118.9)],
    16: [('ridge-tunnels-v2', (180, 425, 1530, 760), 'dug', 135.1)],
    26: [('building-site', (622, 318, 940, 505), 'still', 216.2)],
    30: [('ten-figures', (492, 220, 960, 470), 'people', 265.4)],
}

scenes = []
for sc in shots['scenes']:
    sid = sc.get('key', sc['id'])
    ids = [a['id'] for a in sc['art']]
    # a redrawn (-v2) or new drawing replaces the planned one: default placement, paint spots from V2_AT (centre until set)
    spec_art = ART[sid] if all(a in ids for a, *_ in ART[sid]) else [fit(i) for i in ids]
    art = [{'id': a, 'x': x, 'y': y, 'w': w} for a, x, y, w in spec_art]
    if sid == '50c':   # the walkers slip slowly right, through the gap between the cones
        for a in art:
            if a['id'].startswith('gs-walker'): a['nudge'] = [{'at': wt('changed', 474.4), 'dur': 9.0, 'dx': 70, 'stay': True}]
    for aid, bx, wd, ap in LATE.get(sid, []):
        A_ = next(a for a in art if a['id'] == aid)
        A_.setdefault('late', []).append({'at': wt(wd, ap), 'box': box(aid, *bx)})
    paint, seen = [], {}
    for p in sc['paint']:
        seen[p['word']] = seen.get(p['word'], 0) + 1
        spec = PAINT[(sid, p['word'])]
        if isinstance(spec, list): spec = spec[seen[p['word']] - 1]
        aid, tgt, R, e = spec
        if aid not in ids:   # v2 art in place of v1: spot from V2_AT (fractions of the new drawing), centre by default
            aid = ids[0]
            L = {'word': p['word'], 't': p['t'], 'art': aid, 'at': V2_AT.get((sid, p['word']), [0.5, 0.5]), 'R': R}
        else:
            L = {'word': p['word'], 't': p['t'], 'art': aid, 'at': frac(aid, *tgt), 'R': R}
        if 'ellipse' in e and aid == spec[0]:
            cx, cy, a_, b_, rot = e['ellipse']
            r = math.radians(rot)
            pts = [(cx + a_ * math.cos(u) * math.cos(r) - b_ * math.sin(u) * math.sin(r), cy + a_ * math.cos(u) * math.sin(r) + b_ * math.sin(u) * math.cos(r))
                   for u in (2 * math.pi * k / 40 for k in range(40))]
            L['fill'] = {'poly': [frac(aid, *q) for q in pts], 'drain': [round(wt(w_, a_w) + o_, 2) for w_, a_w, o_ in e['drain']], 'dripX': 0}
        if 'swell' in e:
            w_, n_, k_ = e['swell']
            hits = [x['s'] for x in words if x['w'].lower().strip(".,?:'\"") == w_.lower() and x['s'] > p['t']]
            L['swell'] = {'at': hits[n_ - 1], 'k': k_}
            assert L['swell']['at'] < sc['end'], (sid, w_)
        if 'slide' in e:
            (w_, n_), to, dur = e['slide']
            hits = [x['s'] for x in words if x['w'].lower().strip(".,?:'\"") == w_.lower() and x['s'] > p['t']]
            L['slide'] = {'at': round(hits[n_ - 1] - 0.3, 2), 'dur': dur, 'hold': 0.9, 'to': frac(aid, *to)}
        for k in ('exit', 'enter', 'splat'):
            if k in e: L[k] = e[k]
        paint.append(L)
    lets = [{'text': t, 'at': wt(w, a), 'x': x, 'y': y, 'size': s} for t, w, a, x, y, s in LET.get(sid, [])]
    out = {'id': sc['id'], 'art': art, 'paint': paint}
    if lets: out['letters'] = lets
    if sc.get('chapter'): out['chapter'] = sc['chapter']
    scenes.append(out)

layout = {
    'style': {'frame': 'landscape', 'captions': False, 'loop': False,
              'ink': 6.4, 'inner': 0.68, 'minLen': 5, 'boil': 0.35, 'boilFps': 4,
              'reel': {'on': True, 'start': {'on': False}, 'brand': {'x': 960, 'y': 520, 'height': 440},
                       'end': {'mode': 'fade', 'hold': 1.6, 'fade': 1.0, 'brandDelay': 0}, 'sound': {'end': None}}},
    'cover': False,
    'scenes': scenes,
}
with open(os.path.join(HERE, 'layout.json'), 'w') as fh:
    json.dump(layout, fh, indent=1)
print('wrote layout.json:', len(scenes), 'scenes,', sum(len(s['paint']) for s in scenes), 'landings,',
      sum(len(s.get('letters', [])) for s in scenes), 'letters')
