"""Original ink centrelines for the drawing board and two matched motion poses.
The mechanism is schematic. The cropped end deliberately leaves its span open.
Run python3 stories/push-bar/patent.py from the repository root.
"""
import json
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent / "art" / "traced"
OUT.mkdir(parents=True, exist_ok=True)


class Pen:
    def __init__(self, tilt=0):
        self.strokes = []
        self.tilt = tilt

    def line(self, *coords, light=False, loop=False, steps=None):
        """Follow the pen, supplying short spans so the ink model keeps corners."""
        pts = list(zip(coords[::2], coords[1::2]))
        if loop:
            pts.append(pts[0])
        fine = [pts[0]]
        for (x,y),(a,b) in zip(pts, pts[1:]):
            n = steps or math.ceil(math.hypot(a-x,b-y)/19)
            fine.extend((x+(a-x)*i/n, y+(b-y)*i/n) for i in range(1,n+1))
        fine = [[round(x+self.tilt*(y-380),2), round(y-self.tilt*(x-495),2)] for x,y in fine]
        length = sum(math.dist(a,b) for a,b in zip(fine, fine[1:]))
        self.strokes.append(dict(pts=fine, closed=loop, len=round(length,1), outer=not light, fix=True))

    def hair(self, *coords, **opts):
        self.line(*coords, light=True, **opts)

    def ring(self, x, y, rx, ry, light=False):
        points = []
        for i in range(16):
            a = i*math.pi/8
            points += [x + rx*math.cos(a), y + ry*math.sin(a)]
        self.line(*points, light=light, loop=True)

    def save(self, name):
        art = dict(id=name, src="patent.py", crop=[0,0,960,760], size=[960,760],
                   lw_src=6.4, strokes=self.strokes, fills=[])
        (OUT / (name+".json")).write_text(json.dumps(art, separators=(",",":"))+"\n")


def board():
    p = Pen(0.061)
    l, h = p.line, p.hair
    # Beveled wooden board and the overlaid drawing paper.
    l(102,67, 319,66, 652,68, 849,66, 854,69, 855,258, 854,421)
    l(854,516, 856,676,
      852,681, 599,680, 349,682, 101,680, 97,676, 98,644)
    l(99,430, 98,74, 102,67)
    l(98,674, 99,695, 106,700, 348,701, 628,699, 856,700, 863,696, 863,522)
    l(863,443, 864,170, 863,85, 854,69)
    h(854,681, 860,697)
    h(122,691, 193,692, 292,689)
    h(357,692, 423,691)
    h(717,690, 776,689, 822,691)
    l(244,102, 437,103, 666,100, 663,384, 665,616, 641,646, 391,645, 242,647,
      244,346, loop=True)
    h(641,646, 642,618, 666,616)
    h(650,618, 644,630)
    h(659,619, 644,637)
    for x,y in [(271,129),(636,127),(267,620)]:
        p.ring(x,y,11,10)
        h(x-7,y+11, x,y+14, x+7,y+11)
    # A shallow fanlight above a deeply paneled theatre door.
    l(307,596, 310,377, 309,224, 581,223, 582,390, 580,596)
    l(298,223, 295,207, 595,205, 592,223, 577,224)
    h(296,224, 314,224)
    l(325,205, 337,184, 359,164, 387,149, 423,141, 455,140, 479,143,
      513,154, 543,176, 564,206)
    h(342,206, 361,184, 390,165, 418,157, 444,155, 478,159, 507,171, 532,188, 545,206)
    h(445,156, 445,202)
    h(378,173, 416,203)
    h(508,173, 473,205)
    l(329,594, 330,432, 328,245, 558,243, 557,471, 558,594)
    h(307,225, 328,245)
    h(580,225, 558,244)
    l(296,598, 445,596, 595,598)
    for y,z in [(267,343),(416,564)]:
        for x in (353,438):
            h(x,y, x+62,y+1, x+61,z, x-1,z-1, loop=True)
            h(x+11,z-16, x+11,y+12, x+47,y+11)
    for y in (271,517):
        h(319,y, 336,y-1, 337,y+31, 319,y+32, loop=True)
    # The ink spot on the plan anticipates the larger mechanism.
    l(519,246, 520,356)
    l(520,406, 521,595)
    for y in (289,536):
        h(509,y, 531,y-1, 530,y+16, 509,y+15, loop=True)
    l(480,370, 481,357, 541,355, 541,407, 481,406, 480,393)
    l(364,370, 477,369, 505,369, 512,374, 511,386, 507,391, 365,392,
      358,388, 357,377, loop=True)
    h(370,372, 366,380, 368,390)
    # Short broken construction lines. Keep the drawing free of lettering.
    h(590,246, 631,245)
    h(600,597, 634,596)
    h(615,234, 616,353, 615,401)
    h(615,433, 614,607)
    h(603,255, 627,235)
    h(603,605, 624,586)
    # Rule resting obliquely on the left.
    l(54,627, 172,118, 176,112, 244,128, 123,646, 118,648, 56,632, loop=True)
    h(231,128, 171,385, 111,644)
    p.ring(201,149,9,9,True)
    for i in range(23):
        x,y = 162-4.6*i, 165+19.7*i
        w = [30,14,17,14,16][i%5]
        h(x,y, x+w,y+w*.235)
    # Drafting dividers, one sharp point and one clamped pencil lead.
    l(733,211, 729,168, 732,162, 751,161, 755,164, 760,210)
    h(742,168, 744,196)
    p.ring(747,237,32,31)
    p.ring(747,237,13,13,True)
    h(737,244, 756,231)
    l(723,257, 698,400, 680,519, 705,525, 727,427, 754,269)
    h(728,300, 702,457)
    l(687,522, 680,570, 677,600, 699,526)
    l(757,268, 800,370, 859,507, 886,496, 778,243)
    h(797,319, 853,456)
    h(708,346, 738,355, 775,350, 786,345)
    h(705,360, 738,368, 765,366, 792,358)
    l(847,499, 887,482, 897,506, 859,522, loop=True)
    l(863,523, 888,578, 903,592, 904,568, 881,515)
    h(889,579, 902,570)
    h(889,597, 882,602, 873,608, 868,611)
    h(697,612, 720,620)
    return p


def mechanism(t):
    """Match by stroke and control-point index. Use one shared ink seed in motion."""
    p = Pen()
    l, h = p.line, p.hair
    # A cropped door stile with a section through the header and the sill.
    # Stop the section at the edges of the socket so air is visible on release.
    def end(bottom):
        def draw(*coords, light=False, steps=None):
            c = list(coords)
            if bottom:
                c[1::2] = [760-y for y in c[1::2]]
            p.line(*c, light=light, steps=steps)
        draw(262,77, 429,76, 544,77, 565,77, 564,22, 655,23, 656,76, 801,75)
        draw(404,46, 488,47, 521,46, light=True)
        draw(708,45, 761,44, light=True)
        for a,b in [(519,18),(536,25),(666,15),(683,21)]:
            draw(a,68, a+b,68-b*1.43, light=True)
        draw(217,97, 375,96, 554,96, light=True)
        draw(666,97, 766,97, 765,284, 766,380, light=True)
        draw(745,103, 746,238, 744,318, light=True)
        draw(393,132, 432,132, 433,269, light=True)
        draw(393,149, 415,148, 414,213, light=True)
        # The tips slide into the central box, passing behind stationary guides.
        y = 34+80*t
        draw(584,179, 584,y+9, 587,y+2, 598,y, 623,y+1, 635,y+4, 637,y+9, 637,178, steps=8)
        draw(622,y+14, 623,166, light=True, steps=8)
        draw(589,y+9, 607,y+12, 633,y+9, light=True)
        draw(584,223, 584,266 if not bottom else 283)
        draw(637,223, 637,266 if not bottom else 283)
        draw(622,228, 623,267, light=True)
        draw(539,179, 565,179, 579,174, 636,175, 652,179, 681,178,
             682,220, 655,220, 637,225, 579,224, 564,219, 539,220, 539,179)
        draw(575,183, 574,206, 579,224, light=True)
        draw(645,182, 646,205, 641,223, light=True)
        draw(550,200, 555,195, 561,198, 560,205, 553,206, 550,200, light=True)
        draw(661,197, 667,194, 673,199, 670,205, 663,205, 661,197, light=True)
    end(False)
    end(True)
    # Cast housing. The face is relieved around the moving arm.
    l(460,355-14*t, 460,300, 464,293, 473,291, 680,290, 689,294, 692,301,
      692,465, 685,476, 673,478, 468,478, 460,474, 460,430-18*t, steps=8)
    l(465,292, 495,270, 503,267, 707,266, 718,272, 720,289,
      721,441, 717,451, 685,475)
    h(690,297, 716,272)
    h(703,374, 704,436, 698,453)
    for x,y in [(663,321),(664,446),(488,455)]:
        p.ring(x,y,11,11,True)
        h(x-7,y+7, x+7,y-7)
    h(553,316, 563,327, 570,348, 570,369, 561,392, 541,408)
    # No claims about the hidden workings. Only the pressure and both outputs.
    x,y = 430+52*t,415-38*t
    l(x,y-36, 535,302, 544,302, 554,318, 558,340, 554,360, 545,375, x,y+36, steps=7)
    h(x+21,y+9, 548,338, steps=6)
    l(88+52*t,y-35, 201+52*t,y-36, 347+52*t,y-35, x,y-36, x+11,y-31,
      x+18,y-17, x+20,y, x+16,y+22, x+9,y+33, x,y+36, 246+52*t,y+35, 85+52*t,y+36)
    h(88+52*t,y-35, 77+52*t,y-19, 90+52*t,y-6, 77+52*t,y+11, 90+52*t,y+21, 85+52*t,y+36)
    h(x-26,y-34, x-17,y-21, x-13,y, x-16,y+22, x-24,y+34)
    h(x-308,y+22, x-246,y+22, x-196,y+21)
    h(x-177,y+21, x-149,y+21)
    h(x-16,y-33, x-8,y-22, x-5,y-11)
    # Last six strokes are action cues, paired for a separate reveal if desired.
    l(187,317, 218,300, 247,278, 273,252, 286,230)
    l(251,238, 285,229, 288,261)
    l(831,57, 834,84, 833,123, 828,162)
    l(803,127, 827,165, 860,135)
    l(830,704, 834,676, 832,633, 827,596)
    l(800,631, 827,595, 860,624)
    return p


if __name__ == "__main__":
    rest, pressed = mechanism(0), mechanism(1)
    assert [len(s['pts']) for s in rest.strokes] == [len(s['pts']) for s in pressed.strokes]
    board().save("patent")
    rest.save("rod")
    pressed.save("released")
