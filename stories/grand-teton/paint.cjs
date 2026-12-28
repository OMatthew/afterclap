// Grand Teton • run with NODE_PATH=../signalfoundry/node_modules and a new proof folder
const fs = require('fs'), path = require('path'), assert = require('assert');
const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const Ink=require('../../engine/ink.js'), Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{hash}=require('../../engine/plan.cjs');
const pronghorn=require('./pronghorn.cjs');
const {lettersTrace}=require('../../engine/letters.cjs');
const voiceDir=process.env.TETON_VOICE||path.resolve(__dirname,'../../../afterclap-misc/voice/short-31-grand-teton/v4-B/approved');
const read=f=>JSON.parse(fs.readFileSync(path.join(voiceDir,f)));
const W=1080,H=1920,fps=30, words=read('words.json'), dur=read('voice.json').duration_sec;
const tokens=fs.readFileSync(path.join(__dirname,'narration.txt'),'utf8').trim().split(/\s+/);
const norm=s=>s.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9']/g,'');
assert.deepStrictEqual(words.map(w=>norm(w.w)),tokens.map(norm));
const t=n=>words[n-1].s, end=n=>words[n-1].e;
const fontPath=path.join(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2');
assert(GlobalFonts.register(fs.readFileSync(fontPath),'Fell'));
const {lerp,clamp,eio}=Paint;
const ease=(v,a,b)=>eio(clamp((v-a)/(b-a),0,1));
const calm={nSat:0,nSpk:0,drip:0};
const frames=Math.ceil((dur+0.45)*fps), duration=frames/fps;
const specs=[[1,'park'],[23,'school'],[36,'auction'],[56,'trail'],[79,'fence'],[103,'price'],[141,'gift']];
const scenes=specs.map(([first,id],i)=>{
 const last=(specs[i+1]?.[0]||tokens.length+1)-1;
 return {id,first,last,line:tokens.slice(first-1,last).join(' '),start:i?t(first):0,end:specs[i+1]?t(last+1):duration};
});
const breaks=[3,5,8,9,12,14,16,18,20,22,24,26,30,32,35,38,41,45,48,51,53,55,59,62,66,68,71,74,78,82,84,87,91,94,98,102,104,107,110,113,116,117,119,122,125,128,131,134,137,140,144,147];
const caps=breaks.map((b,i)=>{
 const a=(breaks[i-1]||0)+1;
 return {t0:Math.max(0,t(a)-.06),t1:b===tokens.length?duration:Math.min(end(b)+(.46),t(b+1)-.06),text:tokens.slice(a-1,b).join(' ')};
});
assert.strictEqual(caps.map(c=>c.text).join(' '),tokens.join(' '));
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
   draw(g,scenes[0],0,true);
   text(g,'INSIDE',500,310,146,837,1.5);text(g,'GRAND TETON',500,465,145,868,1.5);
   dot(g,104,176,24,1);return canvas;
  }
  g.save();g.beginPath();g.rect(0,0,W,1310);g.clip();
  for(const s of scenes){
    if(q<s.start-.31||q>=s.end+.31)continue;
    const into=s.first===1?1:ease(q,s.start-.31,s.start+.31);
    const out=s.last===tokens.length?0:ease(q,s.end-.31,s.end+.31);
    g.save();g.translate(0,1920*(1-into-out));draw(g,s,q,false);g.restore();
  }
  g.restore();
  if(q<4.6){g.save();g.globalAlpha=1-ease(q,4.05,4.6);text(g,'$100 million?',505,228,141,877,1.2);g.restore()}
  const c=caps.find(c=>c.t0<=q&&q<c.t1);
  if(q>=t(126)-.06&&q<t(132)-.06){
    text(g,tokens.slice(125,128).join(' '),489,1371,76,842,1);
    if(q>=t(129)-.06)text(g,tokens.slice(128,131).join(' '),489,1464,74,830,1);
  }else if(c)text(g,c.text,491,1415,80,867,1.0);
  return canvas;
 }
 return frame;
}
async function proof(dir){
 fs.mkdirSync(dir,{recursive:true});
 const frame=await painter();
 for(const q of ['cover',0,2.5,5,7.75,9.8,11.9,14.3,17.9,20.6,23.4,25,26.8,28,28.6,29.4,30.4,31.5,34,36,38.7,41.6,44.95,47.7]){
   const f=frame(q==='cover'?0:q,q==='cover');
   fs.writeFileSync(path.join(dir,q+'.jpg'),f.toBuffer('image/jpeg',92));
 }
 // Compact phone-scale views at 0.25 s steps including scrolls and paint flights.
 for(let i=0;i<frames;i+=30*10){
  const sheet=createCanvas(1600,284*Math.ceil(Math.min(40,(duration-i/fps)*4)/10)),g=sheet.getContext('2d');
  g.fillStyle=Paper.PAPER;g.fillRect(0,0,sheet.width,sheet.height);
  for(let j=0;j<40;j++){
    const q=i/fps+j/4;if(q>=duration)break;
    g.drawImage(frame(q),j%10*160,Math.floor(j/10)*284,160,284);
  }
  fs.writeFileSync(path.join(dir,'proof-'+i/fps+'.jpg'),sheet.toBuffer('image/jpeg',91));
 }
}

// Coordinates are in a 960-square illustration, above the fixed caption baseline.
// Keep each pen line in object space. Prepare its outline once per boil phase.
const cache=new Map(), black=Paper.INK, white=Paper.PAPER, tau=2*Math.PI;
function draw(g,scene,q,cover){
 const {id,start, end:until}=scene, local=q-start;
 const A=(s,e)=>ease(q,s,e), B=(s,e)=>ease(local,s,e);
 function at(x,y,a,k,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);fn();g.restore()}
 function line(p,w=6,fill=null,u=1){
  if(u<=0)return;
  let key=w+' '+p, entry=cache.get(key);
  if(!entry){
   const pts=[];
   for(let i=0;i<p.length;i+=2){
    let x=p[i],y=p[i+1];
    if(i){
     const n=Math.ceil(Math.hypot(x-p[i-2],y-p[i-1])/23);
     for(let j=1;j<n;j++)pts.push([lerp(p[i-2],x,j/n),lerp(p[i-1],y,j/n)]);
    }
    pts.push([x,y]);
   }
   entry={st:Ink.prepare(pts,{w,seed:hash(key)%99991,closed:p[0]===p.at(-2)&&p[1]===p.at(-1)}),paths:[]};
   if(cache.size>2200)cache.clear();
   cache.set(key,entry);
  }
  if(fill){
   g.fillStyle=fill;g.beginPath();for(const [x,y] of entry.st.D)g.lineTo(x,y);g.fill();
  }
  const phase=Math.floor(q*4)%4;
  const path=u<1?new Path2D(Ink.outline(entry.st,u,phase,.27)):
    entry.paths[phase]??=new Path2D(Ink.outline(entry.st,1,phase,.27));
  g.fillStyle=black;g.fill(path);
 }
 function arc(x,y,r,h=r,a=0,b=tau,w=5,fill=null){
  const n=Math.max(5,Math.ceil((b-a)*Math.sqrt(r)*.85)), p=[];
  for(let i=0;i<=n;i++){
   const z=a+(b-a)*i/n;p.push(x+r*Math.cos(z),y+h*Math.sin(z));
  }
  line(p,w,fill);
 }
 const oval=(x,y,r,h=r,w=5,fill=white)=>arc(x,y,r,h,0,tau,w,fill);
 const ink=(x,y,r,h=r)=>{g.fillStyle=black;g.fill(new Path2D(Ink.blob(x,y,r,h,53)))};
 const hatch=(x,y,n,dx,dy,l,h,w=3)=>{
  for(let i=0;i<n;i++){const a=x+i*dx,b=y+i*dy;line([a,b,a+l+(i%3)*2,b+h],w)}
 };
 const ticks=(x,y,u=1)=>{for(let i=0;i<3;i++)at(x,y,(i-1)*.63,1,()=>line([0,-20,1,-56-(i%2)*19],5,null,u))};
 function red(x,y,r,s,k=1,hop=0){
  const lift=scene.last===tokens.length?0:A(until-.74,until-.36);
  const drop=A(s-.35,s);
  dot(g,x,y-hop*(1-drop+lift),r,q-s+.06,k*(1-lift)*(s===0?1:A(s-.35,s-.13)),scene.first);
 }
 // A tiny perspective model of the valley. The two lines at the southeast
 // corner stay fixed, even when the square passes from state to park.
 function pine(x,y,k=1){
  at(x,y,0,k,()=>{
   line([0,0,1,-100],6);
   for(let i=0;i<5;i++){
    let y=-102+15*i,b=11+5*i;
    line([-b,y+28,-b*.7,y+24,1,y,b*.57,y+19,b,y+26],5);
    line([-b+5,y+28,-3,y+14,1,y+12,6,y+20],3);
   }
  });
 }
 function grass(x,y,k=1){
  at(x,y,0,k,()=>{
   line([-30,2,5,0,23,2],3.7);line([-4,0,-13,-17,-22,-22],3.8);
   line([0,0,-1,-23,5,-35],3.2);line([8,1,13,-12,23,-17],4);
  })
 }
 function range(x,y,k=1){
  at(x,y,0,k,()=>{
   line([-402,-15,-319,-85,-295,-76,-201,-174,-171,-144,-115,-185,-101,-178,-46,-251,-19,-319,0,-291,27,-235,48,-230,83,-163,113,-185,159,-137,182,-156,226,-102,250,-124,288,-65,311,-82,398,-7],7);
   line([-19,-316,-28,-228,-41,-200,-40,-185,-98,-114,-123,-96],5);
   line([-18,-316,-10,-223,15,-211,18,-177,56,-113,120,-63],5);
   line([-46,-249,-48,-220,-79,-211,-95,-185,-116,-185],3);
   line([1,-280,15,-215,36,-208,85,-139,116,-118],4);
   for(let i=0;i<10;i++)line([-17+2*i,-254+11*i,1+i*3,-212+11*i,14+i*5,-200+11*i],3.3);
   line([-200,-171,-211,-125,-237,-106,-243,-80,-286,-58],5);
   line([-195,-168,-185,-120,-159,-98,-150,-88],5);
   hatch(-191,-147,7,4,9,18,18,3);
   line([113,-182,121,-144,152,-118,161,-99],4);
   line([185,-150,182,-120,218,-72,283,-50],4);
   hatch(180,-125,5,6,10,20,20);
   line([-404,-3,-316,-32,-239,-43,-163,-74,-98,-58,-61,-81,-18,-104,15,-86,58,-76,129,-40,178,-65,255,-39,346,-25,400,-3],5);
   line([-354,7,-242,4,-139,-23,-109,-16,10,-34,115,-8,202,-22,332,6],3);
  });
 }
 function tag(x,y,k,u,str,r=-.11){
  at(x,y,r,k,()=>{
   line([-235,-3,-167,-90,210,-93,216,87,-164,90,-235,-3],7,white);oval(-172,0,15,16,4);
   const tr=lettersTrace(str,98,12);
   assert(!tr.missing.length);
   const zoom=Math.min(1,320/tr.w);
   at(24-tr.w*zoom/2,-tr.h*zoom/2,0,zoom,()=>{
    tr.trace.strokes.forEach(({pts},i,l)=>line(pts.flat(),8,null,clamp(u*l.length-i,0,1)));
   })
  })
 }
 function park(){
  const z=cover?0:A(3.3,7.85);
  at(460,497+36*z,0,1-.105*z,()=>{
   range(-15,-113,1);
   line([-419,-70,-6,-132,420,-67,65,222,-419,-70],7,white);
   line([-419,-70,-418,-31,69,273,420,-27,420,-67],7);line([66,223,69,272],7);
   hatch(83,223,18,18,-14,0,28,4);
   line([-315,-32,-191,-49,-130,-41,-67,-11,-89,8,-166,26,-169,40,-127,71],4);
   line([-280,-25,-194,-39,-165,-36,-92,-11,-97,0,-180,19,-181,39,-140,69],3);
   for(const p of [[-286,-72,.8],[-224,-87,1.1],[-139,-65,.68],[130,-82,.84],[190,-65,.63],[264,-63,.81],[-27,80,.63]])pine(...p);
   grass(-32,-54,.6);grass(166,-26,.7);
   line([69,-18,249,72,118,180,-77,77,69,-18],8);
   for(let i=0;i<10;i++)line([-57+i*17,76+i*9,72+i*16,-9+i*8],2.4);
   red(86,78,48,0,1,105);
   line([86,78,85,226,32,285,-155,300,-163,353],5);
   tag(48,360,1,1,'$100m');
  });
 }
 function school(){
  const open=B(1.1,2.6);
  at(455,630,0,.93,()=>{
   line([-350,5,329,5],6);
   line([-199,-1,-199,-252,0,-405,210,-252,207,4,-199,2],7,white);
   for(let i=0;i<10;i++)line([-193,-232+i*24,201,-232+i*24],2.5);
   line([-62,-353,-61,-533,0,-603,61,-534,60,-354],7,white);
   line([-88,-518,-2,-617,91,-515,73,-511,0,-589,-76,-507,-88,-518],6,black);
   at(0,-492,.24*Math.sin(q*7)*open,1,()=>{
    line([-32,70,-21,58,-19,19,-10,6,5,3,20,17,25,56,34,68,-32,70],5,black);ink(0,75,9)
   });
   line([-254,-239,1,-423,257,-233,241,-217,0,-389,-241,-221,-254,-239],8,white);
   for(let x of [-135,133]){
    line([x-39,-196,x+39,-196,x+40,-81,x-39,-82,x-39,-196],6,white);line([x,-195,x,-80],4);line([x-39,-140,x+39,-139],4);
   }
   oval(0,-293,41);line([1,-318,1,-293,23,-283],5);
   line([-54,2,-52,-177,52,-175,55,1,-54,2],7,white);
   line([-51,-169,-51+95*open,-142,-51+95*open,-1,-51,-1],3,black);
   line([-87,3,93,3,104,30,-104,30,-87,3],6,white);
   pine(-297,0,1.89);pine(287,0,1.6);
   line([0,-610,1,-728],5);line([2,-723,111,-693,2,-652,2,-723],5,white);
   red(32,-694,21,start+.42,1,62);
  });
  at(455,799,0,1,()=>{
   line([-198,30,-191,-93,-63,-74,0,-42,82,-75,194,-95,203,32,93,49,2,87,-66,55,-198,30],7,white);
   line([0,-39,1,84],6);
   for(let i=0;i<4;i++)for(let s of [-1,1])line([s*22,-23+20*i,s*77,-46+20*i,s*159,-62+20*i],3,null,B(1.65+i*.18,2+i*.18));
  });
 }
 function home(x,y,k){
  at(x,y,0,k,()=>{
   line([-93,0,-93,-135,-1,-220,103,-138,101,1,-93,0],7,white);
   line([48,-167,49,-225,77,-225,77,-137],5,white);
   line([-126,-117,-3,-236,126,-111,112,-103,-3,-204,-113,-103,-126,-117],6,black);
   line([-65,0,-65,-85,-13,-85,-13,0],5);ink(-26,-38,5);
   line([17,-91,74,-91,74,-39,17,-39,17,-91],6);line([45,-92,45,-37],4);line([18,-65,73,-65],4)
  })
 }
 function auction(){
  const fade=A(15.2,16.7);
  at(440,406-183*fade,-.68+.63*B(.5,1)-.12*B(1,1.2),1-.43*fade,()=>{
   line([-302,-81,104,-73,107,-19,-302,-15,-323,-38,-323,-62,-302,-81],7,white);
   line([-290,-61,-28,-51],4);
   line([13,-202,225,-202,222,93,13,93,13,-202],8,white);
   hatch(26,22,12,15,0,21,-25,3);
   for(let y of [-183,54])line([-14,y,249,y,249,y+41,-14,y+41,-14,y],7,white);
   red(112,-41,39,start+.42,1,65);
  });
  at(496,555-248*fade,0,1-.46*fade,()=>{
   oval(0,58,246,45);line([-246,58,-245,8,246,5,246,56],6,white);oval(0,5,244,46,7);
  });
  if(fade>0){g.save();g.globalAlpha=.69*fade;
   for(const [i,x] of [194,469,741].entries())home(x,733-(i%2)*42,1.03);
   line([43,756,859,757],4);
   g.restore();
   const f=A(17.37,18.33);
   at(0,760,0,1,()=>{
    for(let i=0;i<9;i++){let x=83+i*94;
     if(f>i/11)line([x-20,102,x-20,-38,x,-66,x+19,-39,x+19,104,x-20,102],5,white)
    }
    for(let y of [8,71])line([44,y,882,y+2],6,null,f);
   });
  }
 }

 function trail(){
  const run=A(23.13,23.86), drift=-270*A(23.73,25.88);
  range(469+drift*.22,349,.91);
  for(let i=0;i<7;i++)pine(90+132*i+drift*.17,425+Math.sin(i)*10,.48+i%3*.12);
  line([44,466,214,452,380,466,505,453,702,445,859,468],5);
  line([33,806,182,803,414,810,661,803,866,806],6);
  for(let i=0;i<6;i++){
   let x=65+((i*144+865-(Math.max(0,q-23.73)*819)%865)%865);
   grass(x,834+Math.sin(i*2)*29,.42+(i%3)*.21);
  }
  // The marker starts on the land. It travels ahead of the feet.
  const x=354+39*A(23.73,25.88);
  red(783,773,26,start+.46,1,44);
  at(x,799,0,1.12,()=>pronghorn(g,{pose:q<23.73?'stand':'run',cycle:((q-23.73)*1.68)%1}));
  if(run>0)for(let j=0;j<3;j++)line([182-j*20,540+j*52,43+j*21,543+j*52],5,null,run);
  if(q<23.7)for(let i=0;i<7;i++)at(128+94*i,904+13*Math.cos(i*1.8),.43,.8,()=>{
   if(B(.4+i*.41,.8+i*.41)>.6){ink(-6,0,5,14);ink(6,-1,5,14)}
  });
 }
 function fence(){
  // The virtual camera tracks right with the animal. Show one post in
  // the foreground and one set back. Do not place a rail across the face.
  const down=A(26.58,27.74),up=A(29.5,30.7),through=A(27.59,29.63);
  const fx=715-588*through-300*A(29.61,30.95),base=794;
  range(501-77*through,341,.87);
  line([34,799,169,792,317,800,613,791,867,796],6);
  grass(71,827);grass(808,845,.72);
  function post(x,y){
   at(x,y,-.03,1,()=>{
    line([-21,0,-17,-419,10,-428,24,-415,22,0,-21,0],6,white);
    line([10,-426,9,-34],3.7);hatch(-15,-159,7,0,12,10,-6,2);
    for(let i=0;i<3;i++)ink(-3,-202-84*i,5)
   })
  }
  post(fx+72,base-58);
  at(323+172*through,base,0,1.065,()=>pronghorn(g,{pose:'duck',duck:down-up,cycle:(through*1.5)%1}));
  if(q<31.1){
   // Oblique view down the fence, keeping the path under the bottom wire clear.
   const postX=fx-51;
   for(let i=0;i<3;i++)line([fx+72,base-260-84*i,fx+7,base-221-84*i,postX,base-185-84*i],5);
   post(postX,base+17);
   red(postX+1,base-364,20,start+.34,1,61);
  }
  if(up>0)ticks(810,466,up);
 }
 function price(){
  range(447,363,.84);
  at(483,453,0,1,()=>{
   line([-353,0,0,-64,341,4,1,137,-353,0],7,white);
   line([-353,0,-353,23,0,161,340,26,341,4],6);
   line([32,5,195,62,83,105,-83,48,32,5],5);
   at(-160,49,0,.47,()=>pronghorn(g,{pose:'stand'}));
   red(62,54,23,start+.46,1-A(36.85,37.33),55);
  });
  const k=A(38.4,40.68),r=A(43.7,45.14);
  // The two shaded regions of one ticket show how a single price was funded.
  at(465,747,-.055,1,()=>{
   line([-378,-80,-325,-140,351,-139,351,122,-325,121,-383,72,-378,-80],7,white);
   oval(-327,-8,16,16,5);
   let part=.62425*k+.37575*r;
   g.save();g.fillStyle='rgba(28,24,21,.13)';g.fillRect(-271,-123,600*part,223);g.restore();
   for(let i=0;i<49*part;i++)line([-265+12*i,87,-256+12*i,64],3);
   if(k>.99)line([102,-121,101,-92,101,-88],4,null,k);
   if(k>.99)line([102,64,101,92],4,null,k);
   const appraisal=q>=39.60&&q<42.44;
   const amount=lettersTrace(appraisal?'$62m':'$100,000,000',70,19);
   at((appraisal?-78:30)-amount.w/2,-45,0,1,()=>{
    amount.trace.strokes.forEach(({pts},i,l)=>line(pts.flat(),6,null,clamp(A(32.9,35.83)*l.length-i,0,1)));
   });
   if(q>37.4){
    const xx=-264+part*586;
    line([-271,95,xx,95],5);red(xx,96,15,37.85,1,23);
   }
  });
  line([137,755,79,790,55,735,98,655,279,568],4);
 }
 function gift(){
  range(440,360,.81);
  at(423,681,0,.88,()=>pronghorn(g,{pose:'stand'}));
  line([64,688,341,681,488,688,829,681],6);grass(159,685);grass(726,686,.77);
  const u=A(46.5,47.3);
  at(441,835,-.06,1,()=>{
   line([-282,-90,285,-90,285,98,-283,98,-282,-90],7,white);
   line([-282,-88,-3,53,284,-90],6);line([-281,98,-65,22],4);line([282,98,71,22],4);
   red(0,45,27,start+.34,1,30);
   at(0,45,0,1,()=>{for(let i=0;i<5;i++)at(0,0,.48+i*.55,1,()=>line([0,-43,0,-67],5,null,u))});
  });
 }
 at(48,cover?571:301,0,.997,()=>{
   if(id==='park')park();
   if(id==='school')school();
   if(id==='auction')auction();
   if(id==='trail')trail();
   if(id==='fence')fence();
   if(id==='price')price();
   if(id==='gift')gift();
 });
}
module.exports={painter,scenes,fps,frames,duration,caps,voiceDir};
if(require.main===module)proof(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
