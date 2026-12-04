#!/usr/bin/env python3
"""Re-break the engine's SRT for upload: writes out/captions.srt from out/lf01-minefields.srt.
Merges one-word cues into a neighbour and keeps names/phrases together ("First World War", "like it").
Usage: python3 stories/lf01-minefields/srt.py   (after a render has written the engine SRT)"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
words = json.load(open(os.path.join(HERE, 'words.json')))
norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())
def ts(s):
    h, m, r = s.split(':'); sec, ms = r.split(',')
    return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000
def st(t):
    ms = round(max(0, t) * 1000)
    return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)
cues = []
for blk in open(os.path.join(HERE, 'out', 'lf01-minefields.srt')).read().strip().split('\n\n'):
    L = blk.split('\n'); a, b = L[1].split(' --> ')
    cues.append([ts(a), ts(b), ' '.join(L[2:]).split()])
def wstart(tok, t0, t1):
    c = [w['s'] for w in words if norm(w['w']) == norm(tok) and t0 - 0.2 <= w['s'] <= t1 + 0.2]
    return c[0] if c else None
# move trailing words that belong with the next line
TAIL = [['First', 'World'], ['like']]
for i in range(len(cues) - 1):
    for tail in TAIL:
        if [norm(x) for x in cues[i][2][-len(tail):]] == [norm(x) for x in tail] and len(cues[i][2]) > len(tail):
            t = wstart(cues[i][2][-len(tail)], cues[i][0], cues[i][1])
            if t is not None:
                cues[i + 1][2] = cues[i][2][-len(tail):] + cues[i + 1][2]
                cues[i][2] = cues[i][2][:-len(tail)]
                cues[i][1] = cues[i + 1][0] = t - 0.08
# merge one-word cues forward (or back, for the last)
out = []
i = 0
while i < len(cues):
    c = cues[i]
    while len(c[2]) == 1 and i + 1 < len(cues) and len(' '.join(c[2] + cues[i + 1][2])) <= 60:
        n = cues[i + 1]; c = [c[0], n[1], c[2] + n[2]]; i += 1
    out.append(c); i += 1
def lines(ws):   # two balanced lines when long
    s = ' '.join(ws)
    if len(s) <= 42: return s
    best = min(range(1, len(ws)), key=lambda k: abs(len(' '.join(ws[:k])) - len(' '.join(ws[k:]))))
    return ' '.join(ws[:best]) + '\n' + ' '.join(ws[best:])
with open(os.path.join(HERE, 'out', 'captions.srt'), 'w') as fh:
    fh.write('\n'.join('%d\n%s --> %s\n%s\n' % (k + 1, st(a), st(b), lines(ws)) for k, (a, b, ws) in enumerate(out)))
print(len(cues), '->', len(out), 'cues; one-word cues left:', sum(len(c[2]) == 1 for c in out))
