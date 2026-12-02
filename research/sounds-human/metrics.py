#!/usr/bin/env python3
"""Sounds-human metrics. Usage: python3 metrics.py DIR_A DIR_B  (each a folder of .txt scripts)
Prints per-file rows and pooled set numbers. Heuristics are crude; read flagged lines by eye."""
import re, sys, glob, os, statistics as st

VERBS = set("""is are was were be been being am 's 're isn't aren't wasn't weren't has have had do does did don't doesn't didn't
can could will would should may might must can't won't wouldn't couldn't said says say made make makes picked let lets got get gets
came come went go goes took take put ran run saw see knew know found find asked ask told tell called call kept keep used use
means meant need needs needed stayed stay moved move won lost split fell hit blew burned drifted chased tore wrapped grabbed
spun joined fought warned dropped lasted wrote stopped started read turned sold raised threw tipped sent pounced feared
explained admitted helped joked followed set held dug packed rebuilt floated radioed phoned brought woke slept prayed began
debate became settled depended built copied flip change changed starts start""".split())
HEDGES = ["probably","maybe","might","perhaps","likely","kind of","sort of","basically","arguably","usually","mostly","nearly",
          "about","roughly","or so","some say","thought to","may ","pretty ","fairly","often","at least","in some","almost","around "]
FILLERS = ["well,","now,","actually","of course","you see","by the way","i mean","hey,","yes,","ok,","like,","just ","really",
           "guess what","after all","in fact","in other words","or whatever","shall we","on the other hand","anyway"]
ANNOUNCERS = ["here's what","here is what","this is where","think about","picture what","now look","what we do know","it's the same story",
              "wasn't the only","here's the thing","the truth is","it turns out","but here's","here's why","the real reason","that's not all",
              "what you might not know","guess what","stop there","keep that","hold on to","sit with","do you see","here's another"]
NUMWORDS = set("""one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen
twenty thirty forty fifty sixty seventy eighty ninety hundred hundredth thousand thousands million billion first second third fourth half twice dozen""".split())

def sentences(t):
    t = re.sub(r'\s+', ' ', t.replace('…','...').replace('’',"'")).strip()
    parts = re.split(r'(?<=[.!?])["\')]*\s+(?=["\'(]?[A-Z0-9])', t)
    return [p.strip() for p in parts if re.search(r'[A-Za-z]', p)]
def words(s): return re.findall(r"[A-Za-z0-9][A-Za-z0-9'%,-]*", s)
def has_verb(s):
    ws = [w.lower().strip(",") for w in words(s)]
    return any(w in VERBS or w.endswith(("ed","n't","'s","'re","'ve","'d","'ll")) for w in ws)

def measure(texts):
    S = [s for t in texts for s in sentences(t)]
    W = [w for t in texts for w in words(t)]
    n = len(W); per = lambda k: round(100*k/n, 2)
    L = [len(words(s)) for s in S]
    low = ' '.join(texts).lower().replace('’',"'")
    starts = lambda *ws: sum(1 for s in S if re.match(r'^["\'(]?(' + '|'.join(ws) + r")\b", s, re.I))
    q = [s.rstrip('"\')').endswith('?') for s in S]
    b2b = 0
    for t in texts:
        ss = [x.rstrip('"\')').endswith('?') for x in sentences(t)]
        b2b += sum(1 for a,b in zip(ss, ss[1:]) if a and b)
    frags = [s for s in S if not has_verb(s)]
    cnt = lambda lst: sum(low.count(x) for x in lst)
    wl = [w.lower() for w in W]
    return {
      "words": n, "sentences": len(S),
      "sent_len_mean": round(st.mean(L),1), "sent_len_median": st.median(L), "sent_len_std": round(st.pstdev(L),1),
      "sent_len_min": min(L), "sent_len_max": max(L),
      "share_under_6": round(100*sum(l<6 for l in L)/len(L)), "share_over_20": round(100*sum(l>20 for l in L)/len(L)),
      "share_over_30": round(100*sum(l>30 for l in L)/len(L)),
      "verbless_frag_per100w": per(len(frags)), "_frags": frags,
      "questions_per100w": per(sum(q)), "back_to_back_q": b2b,
      "start_But%": round(100*starts("But")/len(S)), "start_So%": round(100*starts("So")/len(S)),
      "start_And%": round(100*starts("And")/len(S)), "start_Then%": round(100*starts("Then")/len(S)),
      "start_Because/Which%": round(100*starts("Because","Which")/len(S)),
      "start_In-year/time%": round(100*sum(1 for s in S if re.match(r'^(In (the )?\d{4}|By |Back then|Today|This year|Centuries|After |Once|That year|Night after|Within)', s))/len(S)),
      "start_conj_total%": round(100*starts("But","So","And","Then","Because","Which","Or","Yet")/len(S)),
      "and_then": low.count("and then"),
      "I_per100w": per(sum(w in ("i","i'm","i'd","i've","my","me") for w in wl)),
      "we_per100w": per(sum(w in ("we","we'd","we're","we've","our","us","let's") for w in wl)),
      "you_per100w": per(sum(w in ("you","you're","you'd","you've","your","you'll") for w in wl)),
      "contractions_per100w": per(sum(1 for w in wl if re.search(r"(n't|'re|'ve|'ll|'d|'m)$", w) or w in ("it's","that's","there's","here's","what's","let's","he's","she's","who's"))),
      "hedges_per100w": per(cnt(HEDGES)), "fillers_asides_per100w": per(cnt(FILLERS)),
      "dashes_parens_per100w": per(len(re.findall(r'\s(--|–|—|-)\s|––|\(', ' '.join(texts)))),
      "numbers_per100w": per(sum(1 for w in wl if re.search(r'\d', w) or w in NUMWORDS)),
      "announcers": cnt(ANNOUNCERS), "x_not_y": len(re.findall(r'(, not |\bnot [^.?!]{1,30}, but\b|^Not )', ' '.join(texts))),
      "subordinators_per100w": per(sum(w in ("which","who","because","while","when","if","that","where","since","until","though","unless","whose") for w in wl)),
      "commas_per_sentence": round(' '.join(texts).count(',')/len(S),2),
      "quoted_phrases": len(re.findall(r'"[^"]+"', ' '.join(texts))),
    }

if __name__ == "__main__":
    res = {}
    for d in sys.argv[1:]:
        files = sorted(glob.glob(os.path.join(d, "*.txt")))
        texts = [open(f, encoding="utf-8").read() for f in files]
        res[d] = measure(texts)
        print("\n#####", d)
        for f, t in zip(files, texts):
            m = measure([t])
            print(f"{os.path.basename(f):30s} w={m['words']:4d} s={m['sentences']:3d} mean={m['sent_len_mean']:5.1f} sd={m['sent_len_std']:5.1f} "
                  f"min={m['sent_len_min']:2d} max={m['sent_len_max']:3d} <6={m['share_under_6']:3d}% >20={m['share_over_20']:3d}% "
                  f"q={m['questions_per100w']:.1f} I={m['I_per100w']:.1f} we={m['we_per100w']:.1f} you={m['you_per100w']:.1f} "
                  f"contr={m['contractions_per100w']:.1f} hedge={m['hedges_per100w']:.1f} fill={m['fillers_asides_per100w']:.1f} "
                  f"dash={m['dashes_parens_per100w']:.1f} num={m['numbers_per100w']:.1f} sub={m['subordinators_per100w']:.1f} conj%={m['start_conj_total%']}")
        print("FRAGMENTS (heuristic):", res[d].pop("_frags"))
    keys = [k for k in res[sys.argv[1]]]
    print("\n%-28s" % "POOLED", *[os.path.basename(d.rstrip('/')).rjust(10) for d in sys.argv[1:]])
    for k in keys: print("%-28s" % k, *[str(res[d][k]).rjust(10) for d in sys.argv[1:]])
