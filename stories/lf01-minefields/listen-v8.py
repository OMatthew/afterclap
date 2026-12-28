"""Rebuild the pilot listening print locally. No changes to the original Darren takes."""
from pathlib import Path
import hashlib,json,re,sys,subprocess as sp,wave
story=Path(__file__).resolve().parent
base=Path.home()/'Movies/Afterclap/work/lf01-minefields'
src=story.parents[2]/'afterclap-misc/voice/long-01-minefields/v7'
out=base/sys.argv[1]
assert out.parent==base and not out.exists()
out.mkdir()
recording=base/'source-media/PP_ROTP_Landmines_17Sep1997.mp3'
rate=44100
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def pcm(p,*args):
 return sp.check_output(['ffmpeg','-v','error','-i',str(p),*args,'-ac','1','-ar',str(rate),'-f','s16le','-'])
def save(f,data):(out/f).write_text(json.dumps(data,indent=1,ensure_ascii=False)+'\n')
def norm(s):return re.sub("[^a-z0-9']",'',s.lower())
def words(name):
 d=src/name
 a=json.loads((d/'spoken/words.json').read_text())
 if name=='opening/A':
  # Restore timing of a repeated number phrase lost by Whisper, using
  # the three audible phrases and their measured waveform boundaries.
  assert a[227]['w']=="Here's" and a[231]['w']=='There'
  a[227:231]=[]
  spans=[("Here's a hundred and twenty",[73.71,73.97,74.04,74.35,74.45,74.79]),
         ("Here's five hundred",[75.27,75.60,76.02,76.46]),
         ("All that time you're out in the open",[76.91,77.16,77.34,77.75,77.97,78.24,78.39,78.46,78.86])]
  restore=[dict(w=w,s=b[j],e=b[j+1]) for line,b in spans for j,w in enumerate(line.split())]
  a[227:227]=restore
 # Only adjust word cue boundaries. Zero-width tokens borrow a small
 # preceding pause or share a neighbouring ASR interval.
 for i,v in enumerate(a):
  if v['e']>v['s']:continue
  prev=a[i-1]
  t=v['s']
  if t-prev['e']>=.09:v['s']=max(prev['e'],t-min(.33,len(v['w'])*.052+.04))
  else:
   dt=(t-prev['s'])*len(v['w'])/(len(prev['w'])+len(v['w']))
   v['s']=prev['e']=t-dt
 raw=(d/'narration.txt').read_text().split()
 assert [norm(x) for x in raw]==[norm(w['w']) for w in a]
 for u,w in zip(raw,a):w['w']=u
 return a
assert sha(recording)=='a779d9c88f3ee72a56a09cb602e3bffa02beb44602f7a752b1b0e4864c22d8e2'
parts=[]; cues=[]; speech=[]; mix=bytearray()
def add(pcmbytes,id,digest,sub):
 start=len(mix)/(rate*2)
 mix.extend(pcmbytes)
 end=len(mix)/(rate*2)
 parts.append(dict(id=id,start=start,end=end,sha256=digest))
 for v in sub:cues.append(dict(w=v['w'],s=round(v['s']+start,3),e=round(v['e']+start,3),source=id))
def take(name,expected):
 p=src/name/'voice.mp3'
 assert sha(p)==expected
 b=pcm(p)
 a=words(name)
 speech.extend(w['w'] for w in a)
 add(b,name,expected,a)
take('opening/A','79f60c239bf01a95c5b421f84c674216cbf67a99181c07792005c529e38d3ef5')
arch=pcm(recording,'-af','atrim=start=160.400:end=166.250,asetpts=PTS-STARTPTS,volume=3dB')
assert abs(len(arch)/(rate*2)-5.85)<.001
add(arch,'WHCA',sha(recording),[])
take('bridge/A','3b1a040492260c9a390585811b05a0befb4ae20048cd3e6c58da40b4b87c423b')
take('part2/B','7feedb20c705fa024f68ef6c83952caab4567e2f6fa9f9782071a7f77c3f0466')
s=(story/'review/script-v8.txt').read_text().split('\n\n',1)[1]
s=re.sub(r'\[\[.*?\]\]\n\n','',s)
assert s.split()==speech
assert all(w['s']<w['e'] for w in cues)
assert all(a['e']<=b['s'] for a,b in zip(cues,cues[1:]))
assert 480<=len(mix)/(2*rate)<=660
(out/'narration.txt').write_text(s)
save('words.json',cues);save('timeline.json',parts)
with wave.open(str(out/'Minefields-v8.wav'),'wb') as f:
 f.setparams((1,2,rate,0,'NONE','not compressed'))
 f.writeframes(mix)
assert pcm(out/'Minefields-v8.wav')==mix
print(len(cues),len(mix)/(rate*2),sha(out/'Minefields-v8.wav'))
for p in parts: print(p['id'],round(p['start'],3),round(p['end'],3))
