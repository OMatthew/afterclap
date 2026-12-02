import glob,os,re,statistics as st,sys
sys.path.insert(0,'.')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from metrics import sentences, words, measure
def per_script(d):
    rows={}
    for f in sorted(glob.glob(d+'/*.txt')):
        t=open(f).read(); S=sentences(t); L=[len(words(s)) for s in S]; n=sum(L); m=measure([t])
        low=t.lower()
        rows[os.path.basename(f)[:-4]]=dict(
            mean=m['sent_len_mean'], sd=m['sent_len_std'], cv=round(m['sent_len_std']/m['sent_len_mean'],2), mx=max(L),
            band6_14=round(100*sum(6<=l<=14 for l in L)/len(L)), over20=m['share_over_20'],
            adjdiff=round(st.mean(abs(a-b) for a,b in zip(L,L[1:])),1),
            narrator=round(m['I_per100w']+m['we_per100w']+m['you_per100w'],1),
            contr=m['contractions_per100w'], sub=m['subordinators_per100w'], aside=round(m['fillers_asides_per100w']+m['dashes_parens_per100w'],1),
            timestart=m['start_In-year/time%'], years=round(100*len(re.findall(r'\b1[0-9]{3}s?\b|\b20[0-9]{2}\b',t))/n,1),
            colons=round(100*t.count(':')/n,1), commas=m['commas_per_sentence'], q=m['questions_per100w'],
            uncontr=len(re.findall(r"\b(did not|do not|does not|is not|are not|was not|were not|it is|that is|they are|we are|you are|would have|could not|would not|cannot|has not|have not|had not|there is|he would|they would|it was not)\b",low)))
    return rows
H=per_script(sys.argv[1]); O=per_script(sys.argv[2])
keys=list(next(iter(H.values())))
print('%-12s'%'metric','human median [min-max]'.ljust(28),'ours median [min-max]'.ljust(28),'ours inside human range')
for k in keys:
    h=[r[k] for r in H.values()]; o=[r[k] for r in O.values()]
    inside=sum(min(h)<=x<=max(h) for x in o)
    print('%-12s'%k, f"{st.median(h)} [{min(h)}-{max(h)}]".ljust(28), f"{st.median(o)} [{min(o)}-{max(o)}]".ljust(28), f"{inside}/10")
for name,R in (('human',H),('ours',O)):
    print(name)
    for s,r in R.items(): print('  %-24s'%s, r)
print([s for f in sorted(glob.glob(sys.argv[2]+'/*.txt')) for s in sentences(open(f).read()) if re.match(r'^(In (the )?\d{4}|By |Back then|Today|This year|Centuries|After |Once|That year|Night after|Within|Then|It was \d)', s)])
