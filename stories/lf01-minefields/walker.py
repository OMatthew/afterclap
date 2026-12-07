"""gs-walker (no PNG in art/ on purpose: render.cjs would retrace it): the tracer collapses the tiny Gemini walker into one loop, so its strokes are
written here by hand (same pose as the walkers in art-src/gap-soldiers.png). Run, then inksvg."""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__))
def line(*p, n=6):
    out = []
    for (x0, y0), (x1, y1) in zip(p, p[1:]):
        for k in range(n): out.append([round(x0 + (x1 - x0) * k / n, 1), round(y0 + (y1 - y0) * k / n, 1)])
    out.append(list(p[-1])); return out
def circ(cx, cy, r, n=24): return [[round(cx + r * math.cos(2 * math.pi * k / n), 1), round(cy + r * math.sin(2 * math.pi * k / n), 1)] for k in range(n)]
def L(pts): return sum(math.dist(a, b) for a, b in zip(pts, pts[1:]))
S = [(circ(172, 62, 36), True),
     (line((168, 104), (163, 200), (160, 290)), False),
     (line((158, 128), (106, 132), (96, 250), (152, 256)), False),
     (line((165, 150), (203, 206), (236, 238)), False),
     (line((160, 290), (124, 380), (86, 466), (56, 474)), False),
     (line((160, 290), (196, 378), (222, 466), (258, 462)), False)]
d = {'id': 'gs-walker', 'src': 'gs-walker.png', 'crop': [40, 16, 300, 500], 'size': [300, 500], 'lw_src': 8,
     'strokes': [{'pts': p, 'closed': c, 'len': round(L(p), 1), 'outer': i == 0} for i, (p, c) in enumerate(S)], 'fills': []}
for k in ('', '2', '3'):   # three copies: the engine keys drawings by id
    d['id'] = 'gs-walker' + k
    json.dump(d, open(os.path.join(H, 'art', 'traced', d['id'] + '.json'), 'w'))
