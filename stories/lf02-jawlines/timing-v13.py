"""Write listening captions and scene cue points beside a v13 raw take."""
from pathlib import Path
import json,sys
from functools import lru_cache
base=Path.home()/'Movies/Afterclap/work/lf02-jawlines'/sys.argv[1]
script=(Path(__file__).parent/'review/script-v13.txt').read_text().split('\n\n',1)[1]
words=json.loads((base/'words.json').read_text())
duration=json.loads((base/'record.json').read_text())['seconds']
def stamp(t):
 n=round(t*1000)
 return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
# Keep names, quantities and short verb phrases together at both kinds of break.
protected = set("Sam Parr|Shaan Puri|My First|First Million.|Johann Caspar|Caspar Lavater|Alexander Todorov|Jenny Porter|Blake Anderson|Pocket Lavater.|eighteen seventeen|skin care|three dollars|ninety-nine cents|ten seconds|ten percent.|forty-nine percent|skin score|fourteen points|fourteen points.|twenty dollars|a hundred|fifty the|one way|business podcast,|general election".split('|'))
weak = set("a an the to of or and for by can could would their his its your our about at from with under in on that had have it's you're they'd you he we they when".split())
def penalty(a,b):
 if a+' '+b in protected: return 200
 if a.endswith(('.', '?','!')): return -6
 if a.endswith(','): return -3
 if a.lower() in weak: return 9
 return 0

def split(a):
 @lru_cache(None)
 def best(i):
  if i==len(a): return 0,[]
  opts=[]
  for j in range(i+1,len(a)+1):
   text=' '.join(w['w'] for w in a[i:j])
   d=a[j-1]['e']-a[i]['s']
   if len(text)>83 or d>5.3: break
   if d<=0: continue
   if len(text)<=41:
    layout=0,text
   else:
    options=[]
    for k in range(i+1,j):
     left=' '.join(w['w'] for w in a[i:k])
     right=' '.join(w['w'] for w in a[k:j])
     if max(len(left),len(right))<=41:
      cost=abs(len(left)-len(right))*.23+penalty(a[k-1]['w'],a[k]['w'])
      options.append((cost,left+'\n'+right))
    if not options: continue
    layout=min(options)
   cost=10+0.8*max(0,len(text)/(d+.12)-21)**2+layout[0]*.52+(d-3.1)**2+60*max(0,1.45-d)**2
   # Reward complete thoughts. Keep short sentences on separate lines when possible.
   cost+=sum(12 for k in range(i,j-1) if a[k]['w'].endswith(('.', '?','!')))
   if j<len(a): cost+=penalty(a[j-1]['w'],a[j]['w'])
   if j<len(a): cost-=min(3,7*(a[j]['s']-a[j-1]['e']))
   tail,groups=best(j)
   opts.append((cost+tail,[(a[i]['s'],a[j-1]['e'],layout[1])]+groups))
  return min(opts)
 return best(0)[1]
subs=[];i=0;timings=[]
for scene,p in enumerate(script.strip().split('\n\n')):
 a=words[i:i+len(p.split())]
 assert ' '.join(w['w'] for w in a)==' '.join(p.split())
 timings.append([a[0]['s'],scene,p])
 subs.extend(split(a))
 i+=len(a)
assert i==len(words)
# Use short pauses for reading time. Allow at most 180 ms of offset at a
# shared subtitle boundary.
for j,(s,e,label) in enumerate(subs):
 stop=subs[j+1][0] if j+1<len(subs) else duration
 need=len(label)/21-min(stop-s,e+.34-s)
 if need<=0: continue
 if j:
  ps,pe,pl=subs[j-1]
  earlier=max(ps+len(pl)/21,s-min(.18,need),pe-.18)
  if earlier<s:
   subs[j-1]=(ps,min(pe,earlier),pl)
   need-=s-earlier
   s=earlier
   subs[j]=(s,e,label)
 if need>0 and j+1<len(subs):
  ns,ne,nl=subs[j+1]
  later=min(stop+.18,e+.34,s+len(label)/21,ne-len(nl)/21)
  if later>stop:
   subs[j+1]=(later,ne,nl)
with (base/'Jawlines-v13.srt').open('x') as f:
 for j,(s,e,label) in enumerate(subs):
  stop=subs[j+1][0] if j+1<len(subs) else duration
  end=min(e+.34,stop,max(e+.16,s+len(label)/19))
  if label.replace('\n',' ')=='If it went fifty one way and fifty the other,':
   label='If it went fifty\none way and fifty the other,'
  assert end>s and e<=stop+.001
  f.write(f'{j+1}\n{stamp(s)} --> {stamp(end)}\n{label}\n\n')
with (base/'cue-sheet.tsv').open('x') as f:
 for t,scene,p in timings:f.write(f'{stamp(t)}\t{scene}\t{p}\n')
print(len(subs),len(timings),min(e-s for s,e,t in subs))
