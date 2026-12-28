"""Stage an intact take with the corresponding spoken-word alignment. No audio processing."""
import hashlib, json, shutil, sys, re, subprocess
from pathlib import Path
story=Path(__file__).resolve().parent
source=story.parents[2]/'afterclap-misc/voice/long-02-jawlines/v13'/sys.argv[1]
root=Path.home()/'Movies/Afterclap/work/lf02-jawlines'
out=root/sys.argv[2]
assert out.parent==root and not out.exists()
script=(story/'review/script-v13.txt').read_text()
assert hashlib.sha256(script.encode()).hexdigest()=='08302210401684981fe5d34cd9ccd4cdd4b5eafd4e7e5642f64c54a6a83f650a'
script=script.split('\n\n',1)[1].split()
record=json.loads((source/'record.json').read_text())
assert hashlib.sha256((source/'raw.mp3').read_bytes()).hexdigest()==record['sha256']
assert 480<=record['seconds']<=660
assert float((source/'align.log').read_text().split()[3])>=.95
words=json.loads((source/'words.json').read_text())
def norm(s):return re.sub("[^a-z0-9']","",s.lower())
assert [norm(w['w']) for w in words]==list(map(norm,script))
for i,(w,exact) in enumerate(zip(words,script)):
 w['w']=exact
 if w['s']==w['e']:
  prev=words[i-1]
  if w['s']-prev['e']>.12:w['s']=max(prev['e'],w['s']-.24)
  else:w['s']=prev['e']=round((prev['s']+w['s'])/2,3)
assert all(w['e']>w['s'] and (i==0 or words[i-1]['e']<=w['s']) for i,w in enumerate(words))
out.mkdir()
shutil.copy2(source/'raw.mp3',out/'Jawlines-v13.mp3')
shutil.copy2(source/'record.json',out/'record.json')
(out/'words.json').write_text(json.dumps(words,indent=1))
subprocess.run([sys.executable,story/'timing-v13.py',out.name],check=True)
