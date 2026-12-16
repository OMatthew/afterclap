/** Push-bar art and motion proof. Node canvas draws Afterclap's ink paths directly.
 * Requires @napi-rs/canvas 0.1.96 on NODE_PATH, repo's IM Fell English, and ffmpeg.
 * No external images. Regenerate traces with modern.py, history.py and patent.py. */
const fs = require('fs'), path = require('path'), assert = require('assert');
const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const Ink=require('../../engine/ink.js'), Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{hash}=require('../../engine/plan.cjs');
const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f)));
const W=1080,H=1920,fps=30, words=read('words.json'), dur=read('voice.json').duration_sec;
const tokens=fs.readFileSync(path.join(__dirname,'narration.txt'),'utf8').trim().split(/\s+/);
const norm=s=>s.toLowerCase().replace(/[^a-z0-9']/g,'');
assert.deepStrictEqual(words.map(w=>norm(w.w)),tokens.map(norm));
const t=n=>words[n-1].s, end=n=>words[n-1].e;
const tr=Object.fromEntries('locked opened prizes stairs gap patent letter rod released'.split(' ').map(i=>[i,read('art/traced/'+i+'.json')]));
const fontPath=path.join(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2');
assert(GlobalFonts.register(fs.readFileSync(fontPath),'Fell'));
const {lerp,clamp,eio,prog}=Paint;
const ease=(v,a,b)=>eio(clamp((v-a)/(b-a),0,1));
const calm={nSat:0,nSpk:0,drip:0};
const frames=Math.ceil((dur+0.45)*fps), duration=frames/fps;
const specs=[
 // first token, art, center height, scale, word anchor and landing coordinates
 [1,'locked',850,1.036,[[1,223,353,22],[4,477,393,34]]],
 [13,'prizes',764,1.02,[[20,400,340,44]]],
 [27,'stairs',768,1.01,[]],
 [35,'gap',782,1.037,[]],
 [61,'patent',756,1.03,[[72,516,380,24]]],
 [76,'letter',790,1.01,[[82,416,549,32]]],
 [88,'rod',769,1.016,[[95,304,415,30]]],
 [108,'locked',850,1.036,[[115,223,353,22],[124,414,395,23]]]
];
const scenes=specs.map(([first,id,y,scale,marks],i)=>{
 const last=(specs[i+1]?.[0]||tokens.length+1)-1;
 return {id,first,last,line:tokens.slice(first-1,last).join(' '),start:i?t(first):0,end:specs[i+1]?t(last+1):duration,
  y,scale,paint:marks.map(([n,x,y,r])=>({word:tokens[n-1],at:t(n),x,y,r}))};
});
// Preserve phrase breaks and the complete printed sentence across timed groups.
const breaks=[4,7,9,12,14,17,23,26,31,34,37,42,47,51,55,57,60,63,66,68,72,75,79,83,87,90,95,98,102,107,110,115,116,123,125,128,132,136];
const caps=breaks.map((b,i)=>{
 const a=(breaks[i-1]||0)+1;
 return {t0:Math.max(0,t(a)-.06),t1:Math.min(end(b)+.46,b===tokens.length?duration:t(b+1)-.06),text:tokens.slice(a-1,b).join(' ')};
});
assert.strictEqual(caps.map(c=>c.text).join(' '),tokens.join(' '));
function pose(sc,q,cover){
 const id=sc.id, base=tr[id];
 if(id!=='locked' && id!=='rod')return base;
 const door=id==='locked', goal=door?tr.opened:tr.released;
 const at=sc.first===1?1.21:t(132)-.04;
 const a=cover?0:door?ease(q,at,at+.52):ease(q,t(99)-.10,t(102)-.02);
 const sleeve=59/87*ease(q,at-.48,at)+(28/87)*a;
 const attempt=cover?0:Math.sin(Math.PI*ease(q,sc.first===1?.09:t(113),sc.first===1?.65:end(115)))*.065;
 const strokes=base.strokes.map((s,i)=>{
   const u=door && i>=43 && i<56?sleeve:a;
   const g=goal.strokes[i];
   assert(s.pts.length===g.pts.length);
   const pts=s.pts.map(([x,y],j)=>{
     const X=lerp(x,g.pts[j][0],u),Y=lerp(y,g.pts[j][1],u);
     if(door && i>=25 && i<28)return [X+attempt*(Y-395),Y-attempt*(X-135)];
     return [X,Y];
   });
   // Let the advancing sleeve compress the bar only after contact.
   return {...s,pts,len:lerp(s.len,g.len,u)};
 });
 const fills=(base.fills||[]).map((f,i)=>({...f,cx:lerp(f.cx,goal.fills[i].cx,a),cy:lerp(f.cy,goal.fills[i].cy,a)}));
 return {...base,strokes:door?strokes:strokes.slice(0,q<t(92)?65:q<t(99)?67:71),fills};
}
function dot(g,x,y,r,age,k=1,seed=42){
 if(k<.02)return;
 const s=Paint.splatFor(seed,r,calm),gobs=[];
 Paint.splatEls(s,0,0,Math.max(0,age),0,0,0,gobs,[]);
 const d=gobs[0]?.match(/ d="([^"]+)"/)?.[1];
 if(!d)return;
 g.save();g.translate(x,y);g.scale(k,k);
 const p=new Path2D(d);
 const wash=g.createRadialGradient(-r*.24,-r*.27,3,0,0,r*1.12);
 wash.addColorStop(0,'#e55328');wash.addColorStop(.74,'#D9431E');wash.addColorStop(1,'#b63516');
 g.fillStyle=wash;g.fill(p);g.restore();
}
function pigment(g,sc,q,cover){
 const [m,n]=sc.paint;
 if(!m)return;
 if(cover)return dot(g,477,393,35,1);
 const appear=m.at-.42;
 if(q<appear)return;
 const focus=ease(q,appear,m.at);
 const lift=sc.last===tokens.length?1:1-ease(q,sc.end-.8,sc.end-.4);
 let x=m.x,y=m.y-(1-focus)*215,r=m.r;
 if(n){
   const u=ease(q,n.at-.47,n.at+.025);
   x=lerp(x,n.x,u);y=lerp(y,n.y,u)-Math.sin(Math.PI*u)*76;r=lerp(r,n.r,u);
 }
 // Follow the active strip, staying clear of the fixed ends and the approaching sleeve.
 if(sc.first===108 && q>=t(125)){
   x+=146*ease(q,t(125),t(128)+.16); x-=72*ease(q,t(129),t(132)+.35);
 }
 if(sc.id==='rod'){const u=ease(q,t(99)-.1,t(102)-.02);x+=52*u;y-=38*u}
 dot(g,x,y,r,q-(n&&q>n.at?n.at:m.at)+.04,lift*(.68+.32*focus),sc.first);
}
function text(g,str,x,y,size,maxW,weight=1){
 g.fillStyle=Paper.INK;g.strokeStyle=Paper.INK;g.textBaseline='middle';g.textAlign='center';
 g.font=size+'px Fell';
 size=Math.floor(size*Math.min(1,maxW/g.measureText(str).width));
 g.font=size+'px Fell';g.lineWidth=weight;
 if(y===1415){
   g.save();g.strokeStyle=Paper.PAPER;g.lineJoin='round';g.lineWidth=15;g.strokeText(str,x,y);g.restore();
 }
 g.strokeText(str,x,y);g.fillText(str,x,y);
 return size;
}
const cache=new Map();
function ink(g,sc,q,cover=false){
 const gap=sc.id==='gap';
 // During the loss, stop on the empty doorway. No paint or figures.
 const zoom=gap?ease(q,t(43)-.6,t(52)-.25):0;
 const scale=sc.scale*(1+zoom*.29);
 g.save();g.translate(540-zoom*100,sc.y+zoom*8);g.scale(scale,scale);g.translate(-480,-380);
 const reveal=cover||sc.first===1?1:ease(q,sc.start-.23,sc.start+(sc.id==='stairs'?.53:.70));
 const key=sc.first+'-'+Math.floor(q*4);
 let paths=cache.get(key);
 if(!paths){
   const items=Ink.buildDrawing(pose(sc,q,cover),{x:0,y:0,scale:1},{w:6.55,inner:.69,minLen:5,seed:hash(sc.id)%9973+1});
   paths=Ink.drawingPaths(items,reveal,Math.floor(q*4),.32).filter(Boolean).map(d=>new Path2D(d));
   if(reveal===1&&!['locked','rod'].includes(sc.id))cache.set(key,paths);
 }
 g.fillStyle=Paper.INK;for(const p of paths)g.fill(p);
 pigment(g,sc,q,cover);g.restore();
}
async function painter(){
 // Generate the same paper tile as engine/page.html, once per reel.
 let tile;
 global.document={createElement:()=>tile=createCanvas(512,512)};
 Paper.grainURL();
 const paper=createCanvas(W,H),bg=paper.getContext('2d');
 bg.fillStyle=Paper.PAPER;bg.fillRect(0,0,W,H);
 bg.fillStyle=bg.createPattern(tile,'repeat');bg.fillRect(0,0,W,H);
 const canvas=createCanvas(W,H),g=canvas.getContext('2d');
 function frame(q,cover=false){
  g.drawImage(paper,0,0);
  if(cover){
   ink(g,{...scenes[0],y:1110,scale:1.02},0,true);
   text(g,'A locked',480,367,167,835,1.3);text(g,'exit?',480,544,167,835,1.3);
   dot(g,104,176,24,1);return canvas;
  }
  for(const s of scenes){
    if(q<s.start-.36||q>=s.end+.36)continue;
    const into=s.first===1?1:ease(q,s.start-.35,s.start+.35);
    const out=s.last===tokens.length?0:ease(q,s.end-.35,s.end+.35);
    g.save();g.translate(0,1920*(1-into-out));ink(g,s,q);g.restore();
  }
  if(q<4.6){g.save();g.globalAlpha=1-ease(q,4.05,4.6);text(g,'A locked exit?',520,298,143,865,1.2);g.restore()}
  const c=caps.find(c=>c.t0<=q&&q<c.t1);
  if(c)text(g,c.text,491,1415,80,867,1.0);
  return canvas;
 }
 return frame;
}
async function proof(dir){
 fs.mkdirSync(dir,{recursive:true});
 const frame=await painter();
 for(const q of ['cover',0,.6,1.15,1.82,3.55,6.6,9.24,12.75,15.48,19.8,22.3,27.99,31.5,35.8,36.9,38.1,38.84,39.9,41.3,42.3,43.6,44.6,45.32,45.96,46.8,47.4,48.4]){
   const f=frame(q==='cover'?0:q,q==='cover');
   fs.writeFileSync(path.join(dir,q+'.jpg'),f.toBuffer('image/jpeg',92));
 }
 // Compact phone-scale views at 0.25 s steps including scrolls and paint flights.
 for(let i=0;i<frames;i+=30*10){
  const sheet=createCanvas(1600,284*4),g=sheet.getContext('2d');
  for(let j=0;j<40;j++){
    const q=i/fps+j/4;if(q>=duration)break;
    g.drawImage(frame(q),j%10*160,Math.floor(j/10)*284,160,284);
  }
  fs.writeFileSync(path.join(dir,'proof-'+i/fps+'.jpg'),sheet.toBuffer('image/jpeg',91));
 }
}
module.exports={painter,scenes,fps,frames,duration,caps};
if(require.main===module)proof(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
