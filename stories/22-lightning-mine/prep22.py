#!/usr/bin/env python3
"""Short 22 art prep: lf01's wide drawings, cropped to the part this Short needs and scaled to 1024 px wide,
so the tracer keeps small things (cows, the miner, the farm) at Short scale. Source: stories/lf01-minefields/art/.
Usage: python3 stories/22-lightning-mine/prep22.py, then trace.py on these ids."""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'lf01-minefields', 'art')
CROPS = {  # id: (left, top, right, bottom) in the 1024-wide lf01 drawing
    'storm-field': (60, 40, 760, 640),
    'field-blast': (30, 40, 900, 640),
    'crater': (0, 160, 1024, 650),
    'tunnel-listeners': (0, 220, 820, 640),
    'plunger': (40, 140, 470, 600),        # from plunger-vs-mine: the left half, the detonator
    'lost-mines': (0, 120, 1024, 640),
    'soil-section': (0, 80, 1024, 660),
    'farm-end': (726, 150, 1024, 660),   # from soil-section: the rebuilt farm over its charge
}
for aid, box in CROPS.items():
    im = Image.open(os.path.join(SRC, {'farm-end': 'soil-section', 'plunger': 'plunger-vs-mine'}.get(aid, aid) + '.png')).convert('RGB').crop(box)
    w, h = im.size
    im = im.resize((1024, round(h * 1024 / w)), Image.LANCZOS)
    os.makedirs(os.path.join(HERE, 'art'), exist_ok=True)
    im.save(os.path.join(HERE, 'art', aid + '.png'))
    print(aid, im.size)
