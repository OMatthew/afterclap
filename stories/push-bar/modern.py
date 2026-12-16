#!/usr/bin/env python3
"""Door in section. Run this file to rebuild both ink centreline drawings.
Coordinates are on a 960 by 760 sheet. Each anchor follows the same part
through the movement. Stroke and point indexes pair across the two poses.
The edge takes paint at (223,353) when closed. The pressure plate takes it
at (477,393) in either position.
"""
from math import ceil, dist, sin, pi, hypot
import json
from pathlib import Path

DEST = Path(__file__).parent / 'art' / 'traced'
poses = [dict(id=name, src='modern.py', crop=[0,0,960,760], size=[960,760],
              lw_src=6.0, strokes=[], fills=[]) for name in ('locked','opened')]


def line(*points, fine=False, loop=False, shift=0, force=False):
    """One pen lift. A point can be x,y or x,y,dx,dy; shift in x by default."""
    pair = [[], []]
    for p in points:
        x, y = p[:2]
        dx = p[2] if len(p) > 2 else shift
        dy = p[3] if len(p) > 3 else 0
        pair[0].append((x, y))
        pair[1].append((x+dx, y+dy))
    if loop:
        for path in pair:
            path.append(path[0])
    # Divide by the longer pose's distance, and give both the same pen drift.
    spans = [ceil(max(dist(p[i], p[i+1]) for p in pair) / 14)
             for i in range(len(pair[0])-1)]
    index = len(poses[0]['strokes'])
    for pose, path in zip(poses, pair):
        pts = [list(path[0])]
        for j, (a, b, n) in enumerate(zip(path, path[1:], spans)):
            x, y = a
            vx, vy = b[0]-x, b[1]-y
            length = hypot(vx, vy) or 1
            bow = min(1.7, length*.014)*sin(5*index+13*j+.5)
            for k in range(1, n+1):
                t = k/n
                ofs = bow*sin(t*pi)/length
                pts.append([round(x + vx*t - vy*ofs,1), round(y + vy*t + vx*ofs,1)])
        stroke = dict(pts=pts, closed=loop,
                      len=round(sum(map(dist,pts,pts[1:])),1), outer=not fine)
        if force:
            stroke['fix'] = True
        pose['strokes'].append(stroke)


def spot(x, y, rx, ry, shift=0):
    for i, pose in enumerate(poses):
        pose['fills'].append(dict(cx=x+i*shift, cy=y, rx=rx, ry=ry))


# Fixed jamb, interrupted where we have cut through to see the outside lever.
line((134,42),(168,30),(176,31),(175,154),(174,257))
line((175,502),(176,613),(174,721),(139,713))
line((149,74),(150,176),(149,245), fine=True)
line((152,535),(150,652),(151,697), fine=True)

# Slab. Its leading edge recedes and the far stile stays in place.
line((189,43,75,13),(187,273,75,2),(188,480,75,-3),(187,710,75,-16))
line((187,42,75,13),(249,28,63,16),(385,52,38,10),(607,86))
line((249,28,63,16),(250,266,63,4),(248,514,63,-7),(249,725,63,-16))
line((188,710,75,-16),(249,725,63,-16),(424,691,31,-9),(607,660))
line((606,86),(609,237),(607,320))
line((608,442),(606,572),(607,659))
line((205,67,72,13),(206,189,72,5),(205,247,72,2), fine=True)
line((205,578,72,-8),(205,686,72,-15), fine=True)

# A slim glazed light over the rail, a pair of reflections in the glass.
line((333,114,49,11),(340,108,48,12),(535,132,13,6),(540,137,12,5),
     (541,258,12,2),(537,263,12,2),(337,254,48,4),(333,249,49,4),loop=True)
line((351,112,45,11),(350,234,45,4),(355,238,44,4),(536,247,12,2),fine=True)
line((351,238,45,4),(333,253,49,4),fine=True)
line((404,209,35,4),(450,157,27,9),fine=True)
line((434,208,29,5),(457,183,25,7),fine=True)

# Outside. Projecting plate and cylinder with dark keyway.
def outside(*p, **kwargs):
    line(*p, shift=75, **kwargs)


outside((187,269),(142,267),(129,270),(119,282),(117,295),(117,371))
outside((117,433),(117,472),(121,485),(129,490),(187,489))
outside((167,269),(174,283),(174,382),fine=True)
outside((174,419),(175,476),(170,489),fine=True)
outside((144,290),(157,295),(164,309),(162,327),(154,337),(144,340),
        (132,334),(126,319),(128,302),(134,294),loop=True,fine=True)
outside((146,313),(145,325),force=True)
spot(145,310,6,7,75)
outside((115,366),(130,360),(148,364),(159,378),(163,395),(161,411),
        (152,426),(140,434),(120,435),(108,427),(105,418))
outside((134,376),(143,381),(148,394),(146,412),(138,419),fine=True)
# Lever [25,28) pivots at (135,395).
outside((135,381),(101,387),(42,391),(29,395),(24,404),(25,414),
        (34,421),(51,421),(94,416),(135,412),(141,405),(141,392),loop=True)
outside((43,401),(79,398),(107,395),fine=True)
outside((46,419),(51,409),(50,398),(45,392),fine=True)


# Closed lock pictogram floats beside the cylinder. It doesn't unlock.
line((27,175),(32,171),(103,170),(110,175),(110,229),(104,234),
     (33,234),(27,229),loop=True)
line((42,169),(42,148),(44,137),(52,127),(64,123),(77,124),(88,132),
     (94,145),(95,170))
line((57,170),(57,148),(60,140),(67,137),(75,139),(80,146),(80,170),fine=True)
line((68,198),(68,214),force=True)
spot(68,196,8,8)
line((82,245),(87,267,14),(97,283,40),(107,291,74),fine=True)

# Inside. A deep cast end block and a broad, folding pressure plate.
line((270,306,59,4),(287,304,56,4),(603,318),(610,323),(612,352,-10,-11))
line((270,306,59,4),(269,454,59,-5),(277,461,58,-4),(308,468,47,-11))
line((270,306,59,4),(306,329,49,-8),(313,337,47,-8),(313,464,47,-15),
     (307,467,48,-11))
line((312,336,47,-8),(325,341,44,-8),fine=True,force=True)
line((308,468,47,-11),(358,467,37,-14),(605,444,-4,-1),(609,442,-4),(609,432,-4,-2))
spot(292,345,4,5,52)
spot(292,428,4,5,52)

# The contact edge ends at (636,391) and comes in to (608,391).
line((326,341,44,-8),(579,339,1,-8),(593,340,-5,-8),(630,356,-25,-13),
     (635,364,-27,-14),(636,414,-28,6),(633,426,-27,1),(627,429,-25,0),
     (369,453,19,-13),(361,452,21,-12),(328,441,43,-4),(325,434,44,-2),
     (325,347,44,-8),loop=True)
line((326,342,44,-8),(360,357,22,-14),(367,364,19,-15),(368,451,19,-13))
line((364,360,20,-15),(502,359,-3,-14),(630,358,-25,-13))
line((394,435,15,-12),(486,427,0,-7),(567,420,-13,-6),fine=True)
line((345,368,33,-10),(345,402,33,-41),fine=True)

# Foreground sleeve. Outer crease, folded elbow, inner bend, turned shirt cuff.
# Approach with sleeve [43,56) alone to t=59/87, then push in sync.


def sleeve(*p, **kwargs):
    # Most movement at the elbow. The shoulder travels only partway.
    line(*[(x,y,round(-87+(x-695)*.23)) for x,y in p], **kwargs)


sleeve((900,86),(872,95),(844,109),(825,127),(808,151),(789,186),(770,219),
       (758,248),(746,265),(745,274),(730,296),(730,309),(716,326),
       (702,356),(696,376),(695,392),(697,407),(705,423),(719,438),
       (749,457),(789,479),(829,498),(876,514),(882,514))
sleeve((944,154),(938,189),(917,238),(912,267),(898,291),(900,302),
       (891,318),(883,334),(870,343),(867,352),(894,364),(911,372),
       (921,378))
sleeve((868,352),(851,345),(839,346),(811,360),(795,366),fine=True)
sleeve((877,331),(853,327),(813,336),(775,350),fine=True)
sleeve((896,302),(865,310),(837,310),fine=True)
sleeve((723,434),(737,429),(749,421),(797,386),(824,373),fine=True)
sleeve((749,422),(780,430),(814,445),(880,472),(894,477),fine=True)
sleeve((736,317),(773,259),(805,197),(834,168),fine=True)
sleeve((921,378),(919,392),(903,450),(888,502),(882,515))
sleeve((920,393),(935,400),(923,449),(898,511),(886,507),fine=True)
for x,y in ((817,461),(842,472),(866,482)):
    sleeve((x,y-8),(x+7,y-4),(x+7,y+4),(x,y+8),(x-8,y+3),(x-7,y-5),loop=True,fine=True)


# Put the rays underneath the jamb in the closed drawing, extending them
# out from the bright strip when the door opens.
for x,y,u,v in [(195,165,228,82),(202,187,248,132),(208,208,241,190),
                (204,548,246,573),(201,571,247,642),(195,596,208,666)]:
    line((175,y,x-175),(175,y+2,u-175,v-y-2),fine=True)

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    for pose in poses:
        (DEST / (pose['id'] + '.json')).write_text(json.dumps(pose, separators=(',',':'))+'\n')
