// Original illustrations for the Australian cash Short. No banknote art.
// From repository root, NODE_PATH=../signalfoundry/node_modules node stories/australian-cash/paint.cjs <proof directory>
const fs = require('fs'), path = require('path'), assert = require('assert');
const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const Ink=require('../../engine/ink.js'), Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{hash}=require('../../engine/plan.cjs');
const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f)));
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
const specs=[
 [1,'drum'],[12,'coins'],[22,'gift'],[42,'petition'],[55,'pocket'],
 [65,'profiles'],[89,'wash'],[99,'gauge'],[106,'results'],[117,'edge']
];
const scenes=specs.map(([first,id],i)=>{
 const last=(specs[i+1]?.[0]||tokens.length+1)-1;
 return {id,first,last,line:tokens.slice(first-1,last).join(' '),start:i?t(first):0,end:specs[i+1]?t(last+1):duration};
});
const breaks=[3,5,7,11,13,15,19,21,23,25,27,30,33,36,38,41,45,48,51,54,57,61,64,67,69,72,75,78,83,88,93,95,98,100,105,108,111,112,115,116,119,121,124,126,129,133,137,140];
const caps=breaks.map((b,i)=>{
 const a=(breaks[i-1]||0)+1;
 return {t0:Math.max(0,t(a)-.06),t1:b===tokens.length?duration:Math.min(end(b)+(b===137?.11:.46),t(b+1)-.06),text:tokens.slice(a-1,b).join(' ')};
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
   text(g,'Spin cycle?',493,423,183,857,1.3);
   dot(g,104,176,24,1);return canvas;
  }
  for(const s of scenes){
    if(q<s.start-.31||q>=s.end+.31)continue;
    const into=s.first===1?1:ease(q,s.start-.31,s.start+.31);
    const out=s.last===tokens.length?0:ease(q,s.end-.31,s.end+.31);
    g.save();g.translate(0,1920*(1-into-out));draw(g,s,q,false);g.restore();
  }
  if(q<4.6){g.save();g.globalAlpha=1-ease(q,4.05,4.6);text(g,'Wash banknotes?',510,285,133,868,1.2);g.restore()}
  const c=caps.find(c=>c.t0<=q&&q<c.t1);
  if(c)text(g,c.text,491,1415,80,867,1.0);
  return canvas;
 }
 return frame;
}
async function proof(dir){
 fs.mkdirSync(dir,{recursive:true});
 const frame=await painter();
 for(const q of ['cover',0,1.2,2.95,4.6,6.5,8.5,9.5,10.7,12,13.8,15.9,17.7,19.5,21.7,23.4,25.7,27.4,27.8,28.6,30.34,31.6,33.6,35.8,36.8,38.9,39.78,41.6,43.6,46.3,47.7,49.3,50.6,51.8]){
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
 function slip(){
  line([-165,-79,-94,-78,27,-88,89,-87,161,-72,171,-4,171,69,108,53,53,54,-80,72,-155,72,-165,-79],8,white);
  line([-155,72,-146,79,-66,77,61,60,116,60,171,69],4);
  hatch(-142,52,6,9,0,-7,10,2.4);line([125,-58,148,-53,151,-30],3);
 }
 function drum(tiny=false){
  const turn=cover?0:local*(tiny?.8:id==='wash'?3.2:1.9);
  oval(0,0,307,307,10);arc(0,0,296,296,.5,2.75,5);arc(0,0,295,295,3.4,4.96,3);
  oval(0,0,268,268,8,black);oval(0,0,242,242,4);
  at(0,0,turn,1,()=>{
   for(let i=0;i<3;i++)at(0,0,i*tau/3,1,()=>{
    arc(0,0,224,224,0,1.06,6);arc(0,0,207,207,.08,.62,3);
    for(let j=0;j<7;j++)ink(221*Math.cos(1.3+j*.105),221*Math.sin(1.3+j*.105),5);
    line([227,-75,232,-43,219,-32,186,-25,174,-36,176,-53,203,-69,227,-75],4,white);
    line([205,-58,186,-48],3);
   });
  });
  at(0,18*Math.sin(turn*2.1),-.09*Math.sin(turn),1,()=>{
   line([-198,108,-181,95,-166,96,-156,104,-148,82,-131,76,-116,82,-109,97,-80,94,-48,106,-12,124,28,131,58,121,82,106,95,109,102,84,116,76,129,79,141,90,153,74,174,70,188,79,196,98,209,100],6,white);
   line([-83,142,-49,146,-6,163,32,164,51,158],4);
   oval(95,151,13,13,4);oval(117,122,7,7,3);oval(-122,125,10,10,3);
   oval(-135,-108,18,18,4);arc(-135,-108,10,10,3.3,4.9,3);
   oval(-94,-141,9,9,4);oval(140,16,22,22,4);
  });
  at(21*Math.sin(turn),-27-40*Math.sin(turn*1.6),-.45+turn-.45*Math.sin(turn*1.35),1,()=>{
   slip();
   if(!tiny)red(4,-8,42,start,1,65);
  });
  arc(0,0,234,234,3.25,4.2,4);arc(0,0,218,218,3.47,3.91,6);
  line([267,-80,307,-84,320,-62,321,51,311,79,267,73,284,0,267,-80],6,white);
  hatch(303,28,4,0,9,-10,3);
 }
 function machine(){
  const a=cover?0:Math.sin(local*21)*(id==='wash'?1:.5);
  at(a*4,0,.006*a,1,()=>{
   hatch(180,864,28,21,0,-53,19,4);
   line([142,810,149,863,217,862,222,808],7,black);line([718,811,717,858,793,854,793,813],7,black);
   line([99,69,191,26,854,30,872,39,868,775,813,831,107,833,92,822,90,84,99,69],8,white);
   line([110,68,779,64,807,69,817,93,813,831],7);line([812,73,865,38],5);
   line([92,200,815,198,867,165],7);hatch(839,788,24,0,-22,-15,9,3);
   line([128,95,361,93,365,164,130,166,128,95],5);
   line([182,116,316,114,300,130,202,131,182,116],4,black);
   oval(490,131,45,45,5,black);oval(484,125,40,40);
   at(484,125,.6+.28*B(1,3),1,()=>line([0,-34,0,-13],8));
   line([595,97,772,96,771,153,595,156,595,97],5,black);
   g.fillStyle=white;g.beginPath();g.moveTo(614,139);g.lineTo(640,105);g.lineTo(651,105);g.lineTo(625,139);g.fill();
   for(let i=0;i<3;i++)ink(695+i*30,177,7);
   at(448,510,0,.965,()=>drum());
   hatch(119,776,7,12,0,-14,32);
   for(let i=0;i<4;i++)line([686,728+i*18,777,727+i*18],5);
   if(cover||local>.32){
    line([49,254,38,284,42,343],5);line([26,278,20,316],4);
    line([897,490,905,539,899,581],6);line([923,512,925,558],4);
   }
  });
 }
 function littleDrum(){
  // The washer stays separate from the gift, even as the hand lifts the slips.
  at(104,id==='gift'?-19:77,-.04,.28,()=>{
   line([-364,-452,357,-451,361,346,-361,350,-364,-452],13,white);
   line([-359,-345,358,-345],13);oval(74,-396,31,31,10);
   line([-272,-395,-80,-394],16);line([178,-396,294,-395],27);
   drum(true);
  })
 }


 // The same fingertip feels a coin rim, then the enlarged pressed edge.
 function finger(){
  line([368,-166,300,-173,249,-168,193,-166,126,-178,50,-188,-7,-180,-52,-161,-81,-132,-95,-94,-89,-49,-65,-20,-28,-5,15,0,62,-6,120,-23,188,-29,245,-22,298,-23,356,-34],7,white);
  line([-88,-118,-66,-128,-1,-119,38,-116,59,-126,55,-146,28,-166,-7,-177],4);
  line([-50,-139,-7,-133,14,-135],3);
  line([162,-167,170,-149,169,-128],4);line([177,-161,182,-145],3);
  line([185,-30,173,-46,174,-73],5);line([195,-32,187,-59],3);
  hatch(-35,-27,7,10,1,9,15,2.5);
  line([236,-148,293,-150],3);
 }
 function coin(x,y,r,facets){
  at(x,y,-.26,r/100,()=>{
   function rim(v,offset){
    if(!facets)return oval(0,offset,v,v*.88,5);
    let p=[];for(let i=0;i<=12;i++)p.push(v*Math.cos(i*tau/12),offset+v*.88*Math.sin(i*tau/12));
    line(p,6,white);
   }
   rim(100,19);
   for(let i=-88;i<=88;i+=10){
    const y=88*Math.sqrt(1-(i/100)**2);line([i,y-6,i,y+17],3.5);
   }
   rim(100,0);rim(84,0);
   arc(0,0,74,60,3.45,4.5,3);hatch(50,-31,4,-13,0,-17,15,3);
   if(facets)red(-14,10,34,6.65,1,46);
  });
 }
 function palm(){
  line([125,782,199,715,212,671,210,615,220,537,224,453,196,391,182,333,189,304,211,293,235,301,259,328,280,379,299,420,345,456,446,418,561,339,643,313,681,316,701,336,699,359,680,384,740,359,775,355,797,370,800,397,782,422,748,443,802,425,837,430,852,448,848,474,825,500,765,538,797,531,824,541,832,563,814,588,723,648,624,706,555,741,457,765,396,779,355,813,315,863],7,white);
  line([680,384,588,430,538,470],5);line([748,443,675,469,590,523],5);
  line([765,538,681,577,623,595],5);line([344,456,382,501,383,569,364,624],5);
  line([310,535,300,584,313,621,338,645],4);line([454,693,522,676,554,647],4);
  line([184,321,202,321,222,355,216,377,198,381],4);
  hatch(623,683,9,18,-10,6,-18);
  line([40,757,151,678,237,745,349,836,310,920,266,956],7,white);
  line([56,782,146,718,305,848,274,911],5);
  hatch(87,766,11,16,13,18,-16,4);
 }
 function coins(){
  littleDrum();palm();coin(429,556,109,true);coin(621,517,77,false);
  const u=B(.67,2.05), v=B(2.55,3.56);
  at(484+155*u-104*v,375+57*u-53*v,-.68,.96,()=>finger());
  at(580,446,-1.10,.76,()=>ticks(0,0,B(2.18,2.48)*(1-B(2.68,3))));
 }
 function holly(){
  for(const a of [-.92,.45,1.78])at(0,0,a,1,()=>{
   line([0,0,-39,-29,-61,-29,-49,-52,-56,-83,-30,-83,-12,-127,12,-90,38,-87,38,-57,55,-45,25,-33,0,0],5,white);
   line([0,0,-10,-99],4);line([-4,-41,-27,-58],3);line([-5,-58,17,-79],3);
  });
  oval(-24,9,23);oval(18,13,23);oval(2,-18,24);
  red(2,-18,19,11.64,1,105);
 }
 function gift(){
  littleDrum();
  const remove=A(11,12.58), offer=A(12.53,13.54), ask=Math.sin(A(13.65,14.74)*Math.PI);
  at(429,622,-.18,1,()=>{
   line([-277,-52,-50,-242,-20,-254,8,-248,258,-59,257,250,-277,250,-277,-52],7,white);
   line([-255,-53,242,-53],4);
   at(30+offer*97,-21-remove*233-offer*47-ask*32,.08+offer*.21,1.28,()=>{
    at(-20,-25,-.13,1,slip);at(0,0,.06,1,slip);
   });
   line([-277,-52,-16,98,258,-59,257,250,-277,250,-277,-52],7,white);
   line([-277,250,-73,67],5);line([257,250,44,65],5);
   at(-119,144,-.36,1.23,holly);
  });
  // A second, larger hand reaches to the other corner of the slips.
  at(1215-461*offer,272-42*offer-ask*31,-.20,1,()=>{
   line([160,-165,86,-164,29,-148,-44,-125,-86,-95,-144,-35,-150,-11,-142,7,-120,11,-98,0,-48,-34,-3,-37,-51,-11,-96,17,-115,47,-108,68,-82,75,-44,65,17,44,74,43,145,15,202,-3],7,white);
   line([-108,61,-82,46,-58,45,-49,61],4);line([9,-38,47,-27,77,-26],4);
   line([115,-183,186,-196,246,10,163,32,115,-183],6,white);
   hatch(139,-151,8,6,20,28,-10,4);
  });
 }
 function petition(){
  littleDrum();
  at(439,508,-.16,1,()=>{
   line([-287,-278,199,-278,284,-194,286,333,-291,330,-287,-278],8,white);
   line([199,-278,197,-193,284,-194],6);
   for(let j=0;j<4;j++){
    const y=-96+j*112;
    line([-222,y+32,217,y+30],3);
    at(-197+j*6,y,[.014,-.036,.02,0][j],[1.22,.76,1.35,1][j],()=>{
     const signatures=[
      [0,0,19,-48,34,-55,42,-27,27,11,55,-14,71,-23,65,7,87,-8,104,-3,139,-30,123,12,174,-4,202,-6,228,-12],
      [0,-11,51,-53,96,-57,35,5,18,-19,70,-9,88,-3,104,-21,108,-1,131,-15,150,-9,157,-44,138,15,177,-25,208,7,252,-16],
      [0,7,20,-23,36,-11,39,5,21,0,34,-16,71,-60,67,-39,50,-4,82,-21,73,4,99,-19,112,-3,136,-9,159,-21,167,0,191,-5],
      [0,0,24,-44,16,-13,14,9,34,-7,71,-42,70,-22,55,5,93,-9,110,-20,100,3,132,-19,154,-3,178,-15,200,-11]
     ];
     line(signatures[j],4,null,B(.19+j*.62,.79+j*.62));
    });
   }
  });
  const p=B(2.05,2.65);
  at(294+196*p,760-34*p-15*Math.sin(p*7*Math.PI),-.83,1,()=>{
   line([0,0,56,-26,510,-27,540,-19,545,8,527,24,54,27,0,0],7,white);
   line([57,-22,57,24],5);line([414,-24,414,25],6);
   line([485,-27,478,-46,346,-47,326,-37,453,-37],5);
   line([96,13,398,14],5);hatch(76,-20,6,8,0,-7,22);
   red(459,0,21,17.65,1,91);
  });
 }
 function pocket(){
  at(466,444,.12,1,()=>{
   line([-399,-298,-25,-284,379,-322],7);
   line([-394,-220,10,-209,378,-243],6);
   line([-272,-362,-234,-363,-217,-167,-270,-160,-272,-362],6,white);
   hatch(-266,-344,8,1,22,22,-5);
   at(0,-191+B(.31,2.51)*184,-.19+B(.4,2.4)*.23,1.62,()=>{
    slip();red(51,-23,23,21.47,1,53);
   });
   line([-317,-77,-127,-49,96,-46,309,-77,276,282,14,419,-268,317,-317,-77],8,white);
   line([-312,-19,-120,4,91,6,305,-23],5);
   line([-270,119,-158,125,-2,210,140,119,269,91],5);
   line([-264,141,-163,149,-2,239,147,143,264,115],4);
   for(let i=0;i<15;i++){
    line([-287+i*3,-9+i*21,-285+i*3,2+i*21],3);
    line([279-i*2,-12+i*18,278-i*2,-4+i*18],3);
   }
   oval(-278,-42,14);oval(273,-44,14);
   hatch(205,267,6,11,-5,-16,-23);
  });
 }


 function section(xs,rise,width=362){
  const side=y=>{
   const p=[-width,y];
   for(const x of xs)for(let j=-8;j<=8;j++)p.push(x+j*11,y-rise*(1+Math.cos(j*Math.PI/8))/2);
   p.push(width,y);return p;
  };
  line(side(0),8);line(side(39),7);
  line([-width,0,-width,39],6);line([width,0,width,39],6);
  hatch(-width+28,9,7,19,0,-14,20);hatch(width-97,8,5,19,0,-13,20);
 }
 function profiles(results){
  const reveal=results?1:B(1.42,2.34);
  const top=results?1:A(27.27,27.43),bottom=results?1:A(29.7,30.45);
  [0,1].forEach(j=>{
   const u=j?bottom:top;
   at(462,295+j*381,0,1.06,()=>{
    if(reveal<1)at(0,-29+reveal*47,(j?.13:-.08)*(1-reveal),1.88+.30*reveal,()=>{
     g.scale(1,1-reveal*.88);slip();
    });
    if(reveal===1){
     if(!results&&j&&q<31.38){
      const y=40-75*u+A(30.53,31.28)*191;
      g.save();g.globalAlpha=A(28.81,29.32)*(1-A(30.77,31.29));
      at(0,y,0,1,()=>{
       line([-81,168,-81,84,-56,57,-32,18,-16,4,0,0,16,4,32,18,56,57,81,84,81,168],6,white);
       line([-98,169,99,169],8);hatch(45,92,5,0,14,24,-10,3);
       line([0,138,0,74],6);line([-17,93,0,73,17,93],5);
      });g.restore();
     }
     section(j?[0]:[],75*u);
     if(!j&&u>.01){
      at(0,0,0,1,()=>{
       g.scale(1,u);line([-82,0,-74,-32,-51,-57,-32,-69,-2,-76,27,-72,55,-54,73,-33,83,0,-82,0],6,black);
       g.fillStyle=white;g.beginPath();g.ellipse(-30,-52,18,5,-.52,0,tau);g.fill();
      });
     }
     if(!results&&q>26.82&&q<27.98&&!j){
      const y=-193+193*A(26.82,27.26)-193*A(27.45,27.96);
      g.save();g.globalAlpha=A(26.82,27.1)*(1-A(27.57,27.96));
      at(0,y,0,1,()=>{
       line([-164,0,-164,-93,164,-93,164,0,81,0,61,-43,33,-69,0,-76,-32,-69,-61,-43,-81,0,-164,0],6,white);
       hatch(-150,-73,6,14,0,-9,38,3);
      });g.restore();
     }
     if(results){
      at(217,-114,0,1,()=>{
       if(j)line([-65,-2,-10,48,81,-73],16,null,A(40.89,41.27));
       else {line([-49,-50,51,47],15,null,A(39.25,39.5));line([57,-57,-51,47],15,null,A(39.49,39.72))}
      });
     }
    }
   });
  });
  if(reveal===1){
   const jump=results?A(39.85,40.38):A(28.79,29.34);
   red(-95*Math.sin(Math.PI*jump)+288,315+381*jump-58*Math.sin(Math.PI*jump),17,results?38.06:26.82,1,104);
  }
 }
 function gauge(){
  const contact=A(35.67,36.56), height=206*contact;
  at(446,763,0,1,()=>{
   line([-327,67,-280,-82,346,-83,376,61,373,121,-332,126,-327,67],8,white);
   line([-327,67,376,61],6);hatch(264,82,7,15,0,-12,30);
   line([243,-667,302,-666,302,-83,285,-75,243,-82,243,-667],7,white);
   line([284,-661,284,-78],4);
   line([55,-541,233,-547,231,-575,317,-575,316,-434,231,-434,230,-459,58,-452],7,white);
   oval(279,-506,28);line([271,-487,288,-526],5);
   at(-7,-6,0,1.62,()=>{g.scale(1,.48);slip()});
   // Only the footprint is visible from above. The gauge display is unmarked.
   oval(0,-22,39,16,5);
   at(0,height,0,1,()=>{
    line([-23,-686,22,-686,21,-261,10,-233,0,-228,-11,-233,-22,-261,-23,-686],6,white);
    line([6,-375,6,-267],5);hatch(-14,-293,4,0,10,13,-4);
   });
   line([-69,-378,67,-378,65,-327,-65,-327,-69,-378],7,white);
   line([-179,-616,-154,-638,143,-639,177,-612,177,-402,149,-374,-147,-375,-179,-399,-179,-616],9,white);
   line([-140,-597,138,-597,137,-474,-140,-473,-140,-597],6,black);
   g.save();g.fillStyle=white;
   for(let i=0;i<2;i++){
    g.beginPath();g.moveTo(-122+i*39,-497);g.lineTo(-66+i*39,-576);g.lineTo(-53+i*39,-576);g.lineTo(-109+i*39,-497);g.fill();
   }
   g.restore();
   oval(100,-425,23);oval(20,-425,23);oval(-62,-425,23);
   red(-165,-4,31,35.78,1,105);
   at(-57,-20,-1.46,.75,()=>ticks(0,0,A(36.5,36.76)));
  });
 }
 function edge(){
  // Each drawing is one enlarged long edge. Change paper between denominations.
  const swap=A(50.08,50.42);
  function strip(n,shift){
   const xs=n===1?[0]:[-111,111];
   const x=n===1?-283+135*A(43.15,45.46)+148*A(45.76,46.58)+204*A(46.81,47.99)-204*A(48.08,48.78)
    :-112+223*A(50.53,51.04)+94*A(51.21,51.76);
   // Fit the pad to the actual profile at each x. The finger is tilted, so its
   // lowest contact point shifts as it moves up and down a shoulder.
   let h=0;
   const pad=[[-95,-94],[-89,-49],[-65,-20],[-28,-5],[15,0],[62,-6],[120,-23]];
   for(let i=1;i<pad.length;i++)for(let j=0;j<8;j++){
    const a=lerp(pad[i-1][0],pad[i][0],j/8), b=lerp(pad[i-1][1],pad[i][1],j/8);
    const px=x+57+.97*(a*Math.cos(.83)+b*Math.sin(.83));
    const py=.97*(-a*Math.sin(.83)+b*Math.cos(.83));
    for(const v of xs)h=Math.max(h,py+(Math.abs(px-v)<88?34.5*(1+Math.cos((px-v)/88*Math.PI)):0));
   }
   at(453,581+shift,-.045,1,()=>{
    section(xs,69,401);
    for(const v of xs){
     // Flecks underneath the lip keep pigment off the approaching hand.
     red(v,-48,13,n===1?43.01:50.38,1);
    }
    at(x+57,-h-3-(n===1?110*(1-A(42.67,43.49)):0),-.83,.97,()=>finger());
    for(const v of xs){
     const u=Math.max(0,1-Math.abs(v-x)/94);
     if(u>.1)at(v,45,Math.PI,.92,()=>ticks(0,0,u));
    }
   });
  }
  if(swap<1)strip(1,-1420*swap);
  if(swap>0)strip(2,1420*(1-swap));
 }
 at(42,cover?622:id==='drum'?391:315,0,cover?1.01:.99,()=>{
  if(id==='drum'||id==='wash')machine();
  if(id==='coins')coins();
  if(id==='gift')gift();
  if(id==='petition')petition();
  if(id==='pocket')pocket();
  if(id==='profiles'||id==='results')profiles(id==='results');
  if(id==='gauge')gauge();
  if(id==='edge')edge();
 });
}


module.exports={painter,scenes,fps,frames,duration,caps};
if(require.main===module)proof(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1});
