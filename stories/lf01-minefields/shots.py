#!/usr/bin/env python3
"""lf01-minefields shot list (first long video, 16:9): writes shots.json with every time taken from words.json.

Follows narration.txt (script v5, the current voice). Scene starts and paint times are keyed by word and the
approximate time it is spoken (the nearest occurrence wins), never typed as bare times.
Usage: python3 stories/lf01-minefields/shots.py
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
words = json.load(open(os.path.join(HERE, 'words.json')))
norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())


def at(word, approx):
    """Start time of the occurrence of `word` nearest `approx` seconds (must be within 2 s)."""
    hits = [w['s'] for w in words if norm(w['w']) == norm(word)]
    best = min(hits, key=lambda s: abs(s - approx)) if hits else None
    if best is None or abs(best - approx) > 2:
        raise SystemExit(f'"{word}" near {approx}: not in words.json')
    return best


A = {
    'storm-field': 'A thunderstorm over flat Belgian farmland: a power pylon, cows, rain, lightning',
    'field-blast': 'The field blows up under the pylon; the pylon tips; cows run; a farmhouse far off',
    'crater': 'A wide crater in a field, a farmer for scale, a farmhouse behind',
    'soil-section': 'Cross-section: farmland, a pylon and a farmhouse on top; five charges deep in the clay below',
    'europe-map': 'Ink map of Europe',
    'defence-belt': 'Cross-section of a defence belt: a minefield, a tank ditch, concrete pyramids, a trench',
    'ukraine-map': 'Ink map of Ukraine with the southern front line',
    'farm-over-charge': 'A farmhouse and pylon on the surface; a thin line drops through the soil layers to one charge far below',
    'trench-1914': 'A 1914 trench: duckboards, sandbags, a machine gun on the parapet, barbed wire',
    'ft-machine-gun': 'A water-cooled machine gun on a tripod',
    'ft-wire': 'Barbed wire coils between two posts',
    'ft-train': 'A steam train with carriages',
    'tunnel-under': "Cross-section: two trench lines, no-man's-land above, a tunnel dug underneath toward the enemy",
    'tunnel-listeners': 'A tunneller listening in a timbered tunnel; crates of explosive; another tunnel coming from the right',
    'ridge-long': 'A long low ridge with a ruined village on top; trench lines below',
    'ridge-tunnels': 'The ridge in cross-section: long tunnels running in under it, each ending in a charge',
    'ridge-blast': 'The ridge erupting at night: tall plumes of earth along its length',
    'seismograph': 'A man at a drum seismograph by a window on the Isle of Wight; the needle line jumps',
    'army-records': 'Hands turning the pages of an old army record book; a tunnel map and a magnifying glass',
    'lost-mines': 'Three lost charges: a flooded tunnel, a tunnel caved in by a blast, a charge left outside the attack',
    'plough-shells': 'A farmer on a tractor ploughing; old shells turned up in the furrow',
    'shell-pile': 'A pile of old shells and grenades by a field gate',
    'building-site': 'A quiet building site: half-built wall, mixer, an old shell taped off by the fence',
    'plunger-vs-mine': 'Split: a 1917 plunger box on a wire / a small mine hidden in grass by a footpath',
    'stopped-vehicle': 'A mine-clearing vehicle with rollers at the edge of a field of mines; a drone above',
    'world-map': 'Ink map of the world',
    'ten-figures': 'Ten small figures in a row: men, women, children, one soldier',
    'walk-lane': 'A walker in body armour and a face shield, seen from behind, on a cleared lane between stakes; a warning sign',
    'treaty-page': 'A treaty page with a wax seal and a fountain pen',
    'drones': 'Two drones: one carries a hanging disc-shaped payload, one a camera',
    'deminer-lane': 'A deminer kneeling with a prodder in a marked lane; a warning sign',
    'db-blocks': 'Close-up: concrete anti-tank pyramids',
    'bunker-crates': 'A concrete bunker by a pine wood; a shed of stacked crates; wire',
    'three-views': 'Three small panels: a drone over a field / small groups slipping between trees / a book and notes',
}
USE_V2 = True   # flipped 2026-12-07: v2 art traced (2x upscale)
V2 = {'ridge-long': 'ridge-long-v2', 'ridge-tunnels': 'ridge-tunnels-v2', 'ridge-blast': 'ridge-blast-v2', 'soil-section': 'soil-section-v2'}
has = lambda i: os.path.exists(os.path.join(HERE, 'art', 'traced', i + '.json'))
pick = lambda i: V2[i] if USE_V2 and i in V2 and has(V2[i]) else i
for i, j in V2.items(): A[j] = A[i] + ' (bold redraw)'
A['gap-soldiers'] = 'Two drones with view cones over a field edge (walkers erased; added as gs-walker)'
A['gs-walker'] = A['gs-walker2'] = A['gs-walker3'] = 'One small walking soldier with a pack, hand-stroked (walker.py)'
art = lambda *ids: [{'id': pick(i), 'desc': A[i]} for i in ids]
# B3: until gap-soldiers exists, the last 11 s of the 'is defense winning' beat sit on the stopped vehicle among mines
GAP = 'gap-soldiers' if USE_V2 and has('gap-soldiers') else 'stopped-vehicle'
GAP_PAINT = [('a view cone', 'changed', 474.4), ('the other view cone', 'gaps', 481.6)] if GAP == 'gap-soldiers' else \
    [('a mine', 'columns', 476.1), ('another mine', 'groups', 478.3), ('the drone', 'drones', 482.6)]

# (start word, ~time, art, [(paint on, word, ~time)], chapter or None, narration summary)
S = [
    ('A', 0.0, art('storm-field'), [('the pylon top', 'pylon', 7.0)], 'The field that blew up', 'Storm over Belgian farmland, 1955; lightning hits a pylon'),
    ('And', 10.0, art('field-blast'), [('the plume of earth', 'blew', 10.7), ("the farmhouse's windows", 'windows', 15.8)], None, 'And the field blew up. Nobody hurt; a cow; windows.'),
    ('and', 17.2, art('crater'), [('the middle of the crater', 'crater', 19.5)], None, 'A crater about forty metres wide'),
    ('The', 22.1, art('soil-section'), [('the charge under the pylon', 'explosive', 22.4), ('the charge under the farmhouse', 'charges', 30.0)], None, '39 years in the ground; British; five more still down there'),
    ('Now', 33.1, art('europe-map'), [("Russia's border", 'border', 34.8), ('Poland', 'Poland', 38.7), ('Estonia', 'Estonia', 39.8), ('Lithuania', 'Lithuania', 41.4), ('Finland', 'Finland', 48.5)], None, 'Five countries left the treaty; Finland wants a million'),
    ('Anti-tank', 50.5, art('defence-belt'), [('a big anti-tank mine', 'Anti-tank', 50.5), ('a small mine', 'other', 53.2)], None, 'Anti-tank mines never banned; these stop soldiers on foot'),
    ("They've", 56.4, art('ukraine-map'), [('the southern front line', 'minefields', 59.9)], None, 'Ukraine 2023: minefields half a kilometre deep stopped the counteroffensive'),
    ('So', 67.1, art('soil-section'), [('the charge under the farmhouse (zoomed)', 'back', 69.1)], None, 'Why want them back? As old as the war that buried those charges'),
    # Why armies went underground
    ('In', 75.3, art('trench-1914'), [('a sandbag on the parapet', 'problem', 80.2), ('the wire', 'easier', 84.4)], 'Why armies went underground', '1914: defending easier than attacking'),
    ('Machine', 86.8, art('ft-machine-gun', 'ft-wire'), [('the machine gun barrel', 'guns', 86.9), ('the wire coil', 'wire', 87.9)], None, 'Machine guns and barbed wire'),
    ('and', 92.3, art('ft-train'), [('the locomotive', 'trains', 92.4)], None, 'Trains rushed fresh troops'),
    ('So', 96.6, art('europe-map'), [('the North Sea coast', 'trenches', 100.8)], None, 'Trenches from the North Sea to Switzerland'),
    ('With', 104.1, art('tunnel-under'), [('the tunnel end', 'it', 107.4)], None, 'The armies went under it'),
    ('Both', 108.2, art('tunnel-listeners'), [('the crates of explosive', 'explosives', 114.0)], None, 'Miners, tunnels, listening, fights underground'),
    # Messines
    ('South', 124.2, art('ridge-long'), [('the ridge crest', 'ridge', 127.2), ('the British trench line', 'lines', 129.1)], 'Messines', 'The ridge south of Ypres, two years in German hands'),
    ('So', 134.1, art('ridge-tunnels'), [('charge one', 'morning', 137.7), ('charge two', 'June', 139.1), ('charge three', 'nineteen', 141.7)], None, 'The British dug underneath; 3:10, 7 June 1917, nineteen mines'),
    ("That's", 144.5, art('ridge-blast'), [('the middle plume', 'explosives', 146.4)], None, 'A million pounds within thirty seconds'),
    ('Instruments', 150.9, art('seismograph'), [("the drum's wheel, far side from the man", 'Wight', 151.9)], None, 'Picked up on the Isle of Wight'),
    ('The', 155.9, art('ridge-long'), [('the ridge crest', 'hands', 157.2)], None, 'The ridge in British hands by the end of the day'),
    ('But', 159.3, art('army-records'), [('a junction on the tunnel map', 'historian', 162.1), ('another junction', 'records', 165.2), ('the magnifying glass', 'six', 166.5)], None, "Simon Jones and the army's records: six charges left"),
    ('Four', 170.1, art('lost-mines'), [('the charge left outside the attack', 'outside', 170.4), ('the caved-in tunnel', 'blast', 173.6), ('the flooded tunnel', 'flooded', 176.5)], None, 'Four outside the attack, one cut off, one flooded'),
    ('Lightning', 177.6, art('soil-section'), [('the pylon', 'Lightning', 177.6), ('charge 1', 'five', 181.5), ('charge 2', 'seventy', 183.4), ('charge 3', 'believed', 186.1), ('charge 4', 'fields', 187.7), ('charge 5, under the farmhouse', 'Messines', 189.1)], None, 'Lightning set one off in 1955; five left, seventy tons'),
    ('After', 194.5, art('soil-section'), [('the charge under the farmhouse (zoomed)', 'rebuilt', 196.3)], None, 'One farm rebuilt right on top of one'),
    # The iron harvest
    ('Farmers', 199.6, art('plough-shells'), [('a shell in the furrow', 'shells', 202.3), ('the far shell', 'harvest', 207.6)], 'The iron harvest', 'Farmers plough up shells every year: the iron harvest'),
    ("Belgium's", 209.1, art('shell-pile'), [('the shell pile', 'collects', 211.0)], None, 'The bomb squad collects 200 tons a year'),
    ("It's", 214.4, art('building-site'), [('the taped-off shell', 'shell', 222.7)], None, 'Ypres 2014: a shell on a building site'),
    # Mines that wait
    ('But', 226.1, art('plunger-vs-mine'), [('the plunger box', 'fired', 227.4), ('the mine in the grass', 'steps', 233.5)], 'Mines that wait', 'Fired by men vs. set off by whoever steps on them'),
    ('An', 236.1, art('stopped-vehicle'), [('a big anti-tank mine', 'anti-tank', 236.3), ('a small mine', 'anti-personnel', 240.2), ('another small mine', 'long', 247.3)], None, 'Anti-tank vs anti-personnel; stays live'),
    ("They're", 249.6, art('world-map'), [('Cambodia', 'Cambodia', 255.2), ('Angola', 'Angola', 256.3), ('Bosnia', 'Bosnia', 257.3), ('Afghanistan', 'Afghanistan', 257.9)], None, 'Laid by the millions'),
    ('Landmines', 260.9, art('ten-figures'), [], None, 'Nearly 7,000 killed or injured in 2025; eight in ten civilians'),
    # Diana
    ('Princess', 272.1, art('walk-lane'), [('the warning sign', 'minefield', 275.4)], 'Diana', 'Diana in Angola, January 1997'),
    ('In', 283.7, art('treaty-page'), [('the wax seal', 'signed', 287.0), ('the pen nib', 'joined', 292.9), ('the wax seal', 'twenty-five', 296.1)], None, 'Ottawa: 122 countries; US, Russia, China never joined'),
    # Ukraine
    ('Then', 300.3, art('ukraine-map'), [("Ukraine's eastern border", 'invasion', 302.6), ('the south', 'south', 310.2)], 'Ukraine', 'Full-scale invasion 2022; counteroffensive 2023'),
    ('It', 314.1, art('defence-belt'), [('a mine', 'minefields', 315.1), ('a mine further in', 'four', 318.3), ('a mine at the back', 'football', 322.3), ('the trench', 'trenches', 325.5), ('the tank ditch', 'ditches', 326.7), ('the concrete pyramids', 'blocks', 327.9)], None, 'Minefields 500 m deep; behind them trenches, ditches, blocks'),
    ('above', 329.0, art('drones'), [("the camera drone's lens", 'watched', 330.3)], None, 'Drones watched'),
    ('If', 333.3, art('stopped-vehicle'), [("the vehicle's roller", 'vehicle', 334.4), ('the drone', 'drone', 336.5)], None, 'Mine-clearing vehicle, drone, artillery'),
    ('If', 339.8, art('deminer-lane'), [('the warning sign', 'mines', 341.4)], None, 'Clearing by hand among anti-personnel mines'),
    ('Ukraine', 347.5, art('stopped-vehicle'), [('a mine ahead of the stopped vehicle', 'fields', 351.5)], None, 'Tanks lost in fields like these'),
    ('Its', 354.9, art('ukraine-map'), [('Robotyne on the front line', 'Robotyne', 357.0)], None, 'As far as Robotyne, no breakthrough'),
    ('Drones', 364.2, art('drones'), [("the camera drone's lens", 'spot', 367.5), ('the hanging payload', 'drop', 369.7)], None, 'Drones spot mines and drop new ones'),
    ('Ukraine', 371.4, art('ukraine-map'), [('the contaminated east and south', 'area', 372.3)], None, 'An area the size of Greece; nearly $28 billion'),
    # Europe gets ready
    ("That's", 384.6, art('europe-map'), [("Russia's border countries", 'border', 386.1)], 'Europe gets ready', 'What the border countries have been watching'),
    ('Anti-tank', 388.2, art('defence-belt'), [('a big mine', 'Anti-tank', 388.2), ('between the mines', 'between', 394.8), ('a small mine', 'Anti-personnel', 396.1)], None, 'Anti-tank allowed; anti-personnel make it slow and deadly'),
    ('The', 400.2, art('world-map'), [('the United States', 'States', 400.6)], None, 'The US sent Ukraine anti-personnel mines in 2024'),
    ('So', 408.2, art('europe-map'), [('Poland', 'Poland', 410.3), ('Latvia', 'Baltic', 410.9), ('Finland', 'Finland', 413.6)], None, 'Poland, the Baltic states, then Finland leave'),
    ('The', 419.1, art('treaty-page'), [('the wax seal', 'warned', 421.5)], None, 'Red Cross and UN warn; all five out by February 2026'),
    ('Finland', 429.3, art('bunker-crates'), [('the crates', 'mines', 430.1), ('the bunker', 'bunkers', 438.5), ('the crates', 'mines', 442.1)], None, 'Finland makes mines from 2028; Estonia 600 bunkers; none in the ground, stored'),
    # Is defense winning again?
    ('So', 453.9, art('trench-1914'), [('the machine gun', 'winning', 455.0)], 'Is defense winning again?', 'Is defense winning again, as in 1915?'),
    ('Jack', 458.6, art('army-records'), [('the tunnel map', 'argues', 462.3)], None, 'Watling (RUSI): defense is winning, for now'),
    ('Drones', 465.0, art('drones'), [("the camera drone's lens (close)", 'everything', 465.9)], None, 'Drones that watch everything'),
    ('Others', 472.4, art(GAP, 'gs-walker', 'gs-walker2', 'gs-walker3') if GAP == 'gap-soldiers' else art(GAP), GAP_PAINT, None, 'Attackers changed: small groups slipping between the drones'),
    # Ending
    ('Near', 483.8, art('soil-section'), [('charge 1', 'five', 484.9), ('charge 3', 'century', 487.9), ('charge 5, under the farmhouse', 'one', 490.0)], 'Still in the ground', 'Five charges still under Messines, one under a farmhouse'),
    ('And', 492.2, art('bunker-crates'), [('the crates', 'mines', 496.9)], None, 'Five countries getting ready to stock new mines'),
]

KEYS = list(range(1, 35)) + list(range(36, 50)) + ['50a', '50b', '50c', 51, 52]
assert len(KEYS) == len(S), (len(KEYS), len(S))
# zoomed drawings spill past their panel: leave an empty panel beside them so neighbours never show the spill
GAP_BEFORE = {8, 12, 23, '50b'}
GAP_AFTER = {12}
scenes = []
panel = -1
for k, (w0, a0, arts, paints, chap, line) in enumerate(S):
    panel += 1 + (KEYS[k] in GAP_BEFORE) + (k > 0 and KEYS[k - 1] in GAP_AFTER)
    t0 = 0.0 if k == 0 else at(w0, a0)
    start = 0.0 if k == 0 else round(t0 - 0.12, 2)
    sc = {'id': k + 1, 'key': KEYS[k], 'panel': panel, 'start': start, 'line': line, 'art': arts, 'paint': []}
    if chap: sc['chapter'] = chap
    for on, word, ap in paints:
        sc['paint'].append({'on': on, 'word': word, 't': at(word, ap)})
    scenes.append(sc)
dur = round(json.load(open(os.path.join(HERE, 'voice.json')))['duration_sec'] + 0.5, 3)
for a, b in zip(scenes, scenes[1:] + [None]):
    a['end'] = b['start'] if b else dur
    for p in a['paint']:
        assert a['start'] <= p['t'] < a['end'], (a['id'], p)

out = {
    'story': 'lf01-minefields',
    'question': 'Why does Finland want a million landmines?',
    'audio': 'voice.mp3', 'words': 'words.json', 'duration': dur,
    'notes': 'Long-form 16:9. Narration v5. Times from words.json via shots.py.',
    'scenes': [{k: s[k] for k in ('id', 'key', 'panel', 'start', 'end', 'line', 'art', 'paint', 'chapter') if k in s} for s in scenes],
}
with open(os.path.join(HERE, 'shots.json'), 'w') as fh:
    json.dump(out, fh, indent=2)
for s in scenes:
    print(f"{s['id']:>2} {s['start']:6.2f}-{s['end']:6.2f} {s['art'][0]['id']:<17}" + ', '.join(f"{p['word']}@{p['t']}" for p in s['paint']))
