// Afterclap • landscape picture for voice-08. All distances in logical 1920 × 1080.
// Transport a point of red from a pylon to a map, along a yardstick, then onto a clock.
const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert');
const {createCanvas,loadImage,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const Ink=require('../../engine/ink.js'),Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{hash}=require('../../engine/plan.cjs');
const {lettersTrace}=require('../../engine/letters.cjs');
const base=path.join(os.homedir(),'Movies/Afterclap/work/lf01-minefields');
const voice=path.join(base,'voice-08'), marks=require(path.join(voice,'words.json'));
const S=word=>word.toLowerCase().replace(/[^a-z0-9]/g,'');
function on(word,near){
 const t=marks.filter(w=>S(word)===S(w.w)).sort((a,b)=>Math.abs(a.s-near)-Math.abs(b.s-near))[0]?.s;
 assert(Math.abs(t-near)<1,word+' '+near);return t;
}
const story=[
 [0,'storm'],[on('blew',7.3),'blast'],[8.84,'earth'],[on('British',10.5),'tunnel'],[on('The',15),'choice'],
 [17.64,'tease'],[24.42,'exits'],[30.48,'steel'],[on('Including',37.5),'clear'],[40.96,'time'],[49.94,'ukraine'],
 [55.84,'measure'],[76.91,'watch'],[84.04,'queue'],[91.10,'walk'],[98.16,'foot'],[102.14,'guess'],
 [107.92,'village'],[113.1,'belt'],[120.08,'photo'],[129.46,'school'],[167.26,'campaign'],[172.92,'september'],
 [177.946,'clinton'],[183.796,'korea'],[191.896,'target'],[197.276,'enough'],[205.136,'return'],
 [242.620,'alternative'],[251.936,'compare'],[261.296,'promise'],[271.976,'rewind'],[276.087,'ottawa'],
 [285.507,'five'],[292.267,'baltic'],[296.987,'dates'],[304.5,'colour'],[311.107,'order'],
 [318.587,'estonia'],[330.707,'edge'],[339.307,'help'],[349.567,'home'],[357.427,'farmer'],
 [406.787,'world'],[416.027,'people'],[421.047,'field'],[426.747,'earlier'],[433.027,'ridge'],
 [on('tunnels',438),'galleries'],[444.787,'battle'],[on('fired',449),'fire'],[453.827,'four'],
 [on('One',457),'birdcage'],[462.327,'other'],[466.327,'sand'],[476.847,'lost'],[482.167,'yard']
];
const fps=24,frames=Math.ceil((require(path.join(voice,'timeline.json')).at(-1).end+1.1)*fps);
const cuts=story.map(([a,id],i)=>({a,id,b:story[i+1]?.[0]??frames/fps}));
const {lerp,clamp,eio}=Paint, ease=(v,a,b)=>eio(clamp((v-a)/(b-a),0,1));
const calm={nSat:0,nSpk:0,drip:0};
const cache=new Map(),black=Paper.INK,white=Paper.PAPER,tau=2*Math.PI,rust='#d9431e';
assert(GlobalFonts.register(fs.readFileSync(path.join(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2')),'Fell'));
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
const sprites={}, glyphs=new Map();
const standAlone=new Set(['clinton','dates','colour','order','september','korea','return','school','farmer','tease','world','fire','blast','yard','five']);
async function setup(scale=1){
 let tile;
 global.document={createElement:()=>tile=createCanvas(512,512)};
 Paper.grainURL();
 const paper=createCanvas(1920,1080),bg=paper.getContext('2d');
 bg.fillStyle=white;bg.fillRect(0,0,1920,1080);
 bg.fillStyle=bg.createPattern(tile,'repeat');bg.fillRect(0,0,1920,1080);
 const names='storm-field field-blast crater tunnel-under plunger-vs-mine europe-map stopped-vehicle defence-belt deminer-lane three-views army-records treaty-page drones db-blocks bunker-crates ft-wire world-map ridge-long-v2 ridge-tunnels-v2 ridge-blast-v2 lost-mines farm-over-charge gs-walker gs-walker2 gs-walker3'.split(' ');
 for(const name of names){
  const src=fs.readFileSync(path.join(__dirname,'art/traced',name+'.svg'),'utf8').replace(/(width|height)="(\d+)"/g,(_,key,n)=>key+'="'+2*n+'"');
  sprites[name]=await loadImage(Buffer.from(src));
 }
 for(const n of ['clinton','finland','both'])sprites[n]=await loadImage(path.join(base,'inserts-08',n+'.png'));
 const canvas=createCanvas(1920*scale,1080*scale),g=canvas.getContext('2d');
 g.scale(scale,scale);
 function frame(q,cover){
  g.drawImage(paper,0,0);
  if(cover){
   g.save();
   require('./stockpile-v8.cjs')(g,cover==='A'?-1:0,'cover');
   g.restore();dot(g,85,995,33,1);
   return canvas;
  }
  const i=cuts.findIndex(s=>s.b>q); assert(i>=0);
  const slide=j=>j>0&&j<cuts.length&&!standAlone.has(cuts[j].id)&&!standAlone.has(cuts[j-1].id);
  for(let j=Math.max(0,i-1);j<=Math.min(i+1,cuts.length-1);j++){
   const x=cuts[j],a=x.a,b=x.b;
   const come=slide(j)?ease(q,a-.18,a+.18):+(q>=a),gone=slide(j+1)?ease(q,b-.18,b+.18):+(q>=b);
   if(!come||gone===1)continue;
   g.save();
   g.translate(0,1080*(1-come-gone));
   g.beginPath();g.rect(0,0,1920,1080);g.clip();
   draw(g,x,Math.max(a,Math.min(b-.001,q)));
   g.restore();
  }
  return canvas;
 }
 return frame;
}
function draw(g,{id,a,b},q){
 const local=q-a, A=(s,e)=>ease(q,s,e),B=(s,e)=>ease(local,s,e),u=(q-a)/(b-a);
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
 const blip=(x,y,r=27,k=1)=>dot(g,x,y,r,local,k,62);
 function img(n,x=960,y=427,w=1590,h=720,crop){
  const im=sprites[n], [l,t,r,d]=crop||[0,0,1,1], sw=(r-l)*im.width,sh=(d-t)*im.height;
  const k=Math.min(w/sw,h/sh)*(1+.028*u);
  g.drawImage(im,l*im.width,t*im.height,sw,sh,x-sw*k/2,y-sh*k/2,sw*k,sh*k);
 }
 function note(s,x,y,z=82,m=1560){
  g.save();g.textAlign='center';g.textBaseline='middle';g.font=z+'px Fell';g.fillStyle=black;g.strokeStyle=black;g.lineWidth=1.5;g.fillText(s,x,y,m);g.strokeText(s,x,y,m);g.restore();
 }
 function write(s,x,y,h=87,r=1){
  if(r<=0)return;
  const key=s+h;
  if(!glyphs.has(key))glyphs.set(key,lettersTrace(s,h,17));
  const o=glyphs.get(key);assert(!o.missing.length,o.missing.join());
  at(x-o.w/2,y-o.h/2,0,1,()=>o.trace.strokes.forEach((p,i)=>line(p.pts.flat(),h*.077,null,clamp(o.trace.strokes.length*r-i,0,1))));
 }
 function clock(x,y,k,angle,empty=false){
  at(x,y,-.06,k,()=>{
   oval(0,0,190,190,10);oval(0,0,165,165,4);
   for(let n=0;n<12;n++)at(0,0,n*tau/12,1,()=>line([0,-156,0,-133],7));
   if(empty)write('?',0,0,160);else{
    at(0,0,angle/12+.96,1,()=>line([0,12,0,-98],13));
    at(0,0,angle,1,()=>line([0,28,0,-130],8));
   }
   if(!empty)blip(0,0,21);
  });
 }
 function arrow(x,y,w,k=1){
  at(x,y,0,1,()=>{
   line([0,0,w*.52,-5,w,0],7,null,k);
   if(k>.92)line([w-31,-23,w,0,w-33,21],7)
  });
 }
 function year(left,mid,right){
  line([416,657,927,662,1506,654],6);
  for(let i=0;i<3;i++){
   const s=[left,mid,right][i];if(!s)continue;
   const x=[416,960,1506][i];line([x,635,x,681]);write(s,x,754,80)
  }
 }
 function ledger(){
  at(960,421,-.02,1,()=>{
   line([-584,-294,-564,-345,578,-341,586,316,553,350,-578,339,-584,-294],6,'#fffaf0');
   line([-584,-205,581,-205],4);
   for(let i=0;i<7;i++)at(-475+i*158,-345,0,1,()=>oval(0,0,13,35,7))
  });
 }
 function map(){
  // Keyed to the five outlines in the channel's existing hand sketch.
  const near=id==='baltic'||id==='colour'||id==='estonia';
  const points=[[546,170],[567,251],[551,285],[538,318],[478,373]];
  g.save();g.beginPath();g.rect(30,24,1840,796);g.clip();
  const k=near?1.72:1.38;
  g.translate(596,416);g.scale(k,k);g.translate(-508,-252);
  g.drawImage(sprites['europe-map'],0,0,924,698);
  const names=['Finland','Estonia','Latvia','Lithuania','Poland'];
  const indices=id==='estonia'?[1]:id==='baltic'?[1,2,3]:[0,1,2,3,4];
  const erase=id==='colour'?A(308.55,310.42):0;
  for(const [j,i] of indices.entries()){
   const [x,y]=points[i],p=(id==='colour'||id==='five')?1:B(.2+j*.57,.45+j*.57);
   if(id==='colour'){
    g.save();g.fillStyle=rust;g.globalAlpha=.4*(1-erase);
    g.beginPath();g.arc(x,y,16,0,tau);g.fill();g.restore()
   }
   if(p&&erase<1)blip(x,y,8.2,p*(1-erase));
  }
  g.restore();
  if(id==='baltic'){write('27',1285,163,98);note('December 2025',1470,270,75,665)}
  if(id==='estonia'){note('Estonia',1445,185,106);note('March 2025',1445,309,79);img('treaty-page',1420,598,575,380)}
  if(id==='colour')write('?',1460,420,245);
  if(!near){
   for(const [j,i] of indices.entries()){
    if(local>j*.57+.17)note(names[i],1464,164+j*131,87,588);
   }
  }
 }
 function track(k=1){
  line([-145,-40,-114,-85,107,-80,145,-41,122,7,-116,7,-145,-40],8,white);
  for(let j=0;j<5;j++)oval(-95+47*j,-30,20,20,5);
  line([-67,-83,-38,-132,62,-130,88,-81],8,white);line([66,-106,186,-114],12);
 }
 function vehicle(x,y,k){
  img('stopped-vehicle',x,y,850*k,340*k,[0,.20,.55,.88]);
 }
 function prints(x,y,count,level){
  for(let j=0;j<count;j++)if(j<level)at(x+99*j,y+(j%2?31:-30),-.17+.22*(j%2),.76,()=>{
   ink(-18,0,14,20);ink(21,0,22,24);hatch(9,-13,3,8,0,0,24,2)
  })
 }
 const cropL=[.086,0,.5,1];
 function disc(x,y,k){
  at(x,y,-.05,k,()=>{
   line([-277,92,-191,85,72,92,284,78],6);hatch(-191,105,11,35,0,-24,23,4);
   line([-183,-21,-183,47,180,48,181,-18],8,white);
   arc(0,44,182,49,0,Math.PI,8,white);
   oval(0,-20,182,53,8);oval(0,-29,132,38,5);oval(0,-48,104,31,6);
   hatch(-149,7,6,17,5,-15,39,4);
  })
 }
 switch(id){
 case 'tease':case 'return':case 'order':return require('./stockpile-v8.cjs')(g,q,id);
 case 'school':case 'farmer':return require('./people-v8.cjs')(g,q,id);
 case 'storm':
   img('storm-field',960,475,1330,640);
   write('1955',323,120,94);
   blip(1116,340,29,A(3.1,3.37));
   for(let i=0;i<17;i++){
    const h=local*280+i*67;
    at(417+i*64,365+h%218,-.04,1,()=>line([0,0,-11,24],3,null,B(.3,1.8)))
   }
   break;
 case 'blast':
   at(960,420,0,1+.1*(1-B(0,.4)),()=>img('field-blast',0,0,1400,740));break;
 case 'earth':img('crater',960,399,1450,718);blip(991,503);break;
 case 'tunnel':
   img('tunnel-under',960,291,1620,432);
   year('1916','1917','1955');blip(722+220*B(.15,1.86),440,27);break;
 case 'choice':
   img('plunger-vs-mine',965,406,986,585,cropL);blip(1100,530,22,B(.2,.6));break;
 case 'exits':case 'five':case 'baltic':case 'colour':case 'estonia':map();break;
 case 'steel':
   at(492+u*160,330,0,1.32,track);at(1122+u*123,330,0,1.32,track);
   prints(343,593,14,(q-34.66)*6);
   line([176,456,730,450,1171,458,1744,449],4,null,B(.1,.85));blip(176+1568*u,454,19);break;
 case 'clear':img('deminer-lane');break;
 case 'time':case 'help':
   img(id==='time'?'defence-belt':'bunker-crates',627,440,1060,624);
   clock(1490,426,1.35,local*.74,q>47&&id==='time');break;
 case 'ukraine':case 'village':
   note('Ukraine',483,174,114);write('2023',490,321,96);img('stopped-vehicle',1127,522,1240,485);
   blip(489,421,26,B(.25,.61));break;
 case 'measure':case 'compare':{
   const repeat=id==='compare',l=370,h=1180;
   const p=repeat?1:A(66.1,67.22),s=repeat?1:A(71.6,72.97);
   vehicle(418,272,.78);line([l,465,l+10,707],6,null,B(0,.55));
   for(let i=1;i<=25;i++)at(l+h*i/25,601,0,1,()=>line([0,-5,0,i%5?16:35],5,null,B(.35+i*.048,.62+i*.048)));
   line([l,600,l+h,601],6,null,B(.26,1.57));
   if(p){line([l,490,l+h*.24,491],8,null,p);write('120 m',l+h*.24,714,78,p)}
   else if(q>60)write('?',l+h,415,112);
   if(s){
    line([l+h*.24,491,l+h,489],8,null,s);write('500 m',l+h,714,78,s);
    note('Aim',l+h,376,85);
   }
   const x=l+h*(.24*p+.76*(s-(repeat?0:A(73.65,74.17)-A(75.23,75.79))));
   blip(x,490,26,B(0,.45));if(repeat)clock(1100,246,.86,0,true);
   break}
 case 'watch':case 'alternative':
   img('drones',829+120*Math.sin(local*.82),236+12*Math.sin(3*local),473,286,[.51,0,1,1]);
   if(id==='watch')vehicle(655+u*340,610,1.05);
   else img('defence-belt',960,609,1420,331);
   blip(841+120*Math.sin(local*.82),396+12*Math.sin(3*local),19);break;
 case 'queue':
   for(let j=0;j<3;j++)at(292+369*j+90*B(.2+j,.95+j),450,0,.94,track);
   line([1218,226,1430,269,1750,270],6,null,B(0,.85));
   line([1224,566,1435,511,1750,516],6,null,B(0,.85));
   blip(1233+364*B(.2,2.8),390);break;
 case 'walk':case 'foot':
   if(id==='walk')at(956,307,0,1.37,track);
   else disc(970,260,1.3);
   prints(357,567,13,(id==='walk'?q-93.25:q-98)*3.1);break;
 case 'guess':clock(560,388,1.38,local*1.7);disc(1350,437,1);write('?',1357,193,138);break;
 case 'belt':img('defence-belt',960,395,1570,583);blip(422+1064*B(.23,4.8),660);break;
 case 'photo':
   at(635,423,-.055,1,()=>{line([-537,-298,534,-291,538,290,-542,294,-537,-298],7,'#fffaf1');img('stopped-vehicle',0,0,905,440)});
   clock(1500,427,1.12,0,true);break;
 case 'campaign':case 'promise':case 'enough':
   img('treaty-page',686,421,959,672);
   if(id==='campaign')disc(1441,401,.9);
   else clock(1427,410,1.05,local*.82,id==='promise'&&local>3);
   if(id==='campaign'||(id==='promise'&&local>3))blip(796,582,24);
   break;
 case 'september':case 'rewind':
   ledger();note('September',960,330,100);write('1997',960,512,177);blip(386+1150*B(.09,1.86),203,23);break;
 case 'clinton':g.drawImage(sprites.clinton,0,0,1920,1080);break;
 case 'korea':case 'target':
   ledger();note('South Korea',960,320,104);
   if(id==='korea')clock(960,554,.76,local*1.02);
   else {note('Target for alternatives',960,451,71);write('2006',960,613,117,A(195.4,196.46));blip(444+1027*B(.17,1.41),210,23)}
   break;
 case 'ottawa':
   img('treaty-page',625,421,893,661);
   note('Ottawa',1412,204,109);note('December 1997',1413,332,75);
   write('122',1410,558,168,A(277.5,278.6));if(q>=278.6)note('countries signed',1413,726,69);blip(738,582);break;
 case 'dates':g.drawImage(q<298.807?sprites.finland:sprites.both,0,0,1920,1080);break;
 case 'edge':
   img('bunker-crates',1055,340,1290,473);
   line([169,669,687,635,1015,692,1716,610],7,null,B(.17,3.6));
   blip(174+1531*B(.17,3.6),(v=>v<.335?669-34*v/.335:v<.55?635+57*(v-.335)/.215:692-82*(v-.55)/.45)(B(.17,3.6)),26);break;
 case 'home':
   img('crater',686,422,1046,531);clock(1484,422,1.1,0,true);
   line([925,710,1396,697,1546,675],6,null,B(2.6,5.8));blip(920+646*B(2.6,5.8),710-36*B(2.6,5.8));break;
 case 'world':
   img('world-map',590,418,915,576);write('2025',1441,273,91);
   write('6,929',1440,517,147,A(410.23,411.46));note('at least',1447,395,62);note('killed or injured',1447,680,72);
   break;
 case 'people':
   // Civilian share applies only to those with known status.
   note('Where status was known',960,123,72);
   for(let i=0;i<25;i++)at(299+55*i,371,0,1,()=>{
    g.globalAlpha=i<21?1:.2;line([-11,-142,-9,142],19,null,B(i*.045,.2+i*.045))
   });if(local>2.32)note('civilians',964,773,70);
   write('84%',962,657,122,B(1.67,2.32));break;
 case 'field':case 'earlier':case 'birdcage':
   img(id==='birdcage'?'field-blast':'storm-field',940,310,1188,487);
   year('1916',id==='field'?null:'1917','1955');
   blip(id==='earlier'?960:1506,655);break;
 case 'ridge':case 'galleries':case 'battle':case 'fire':
   img(id==='ridge'?'ridge-long-v2':id==='fire'?'ridge-blast-v2':'ridge-tunnels-v2',960,440,1610,565);
   if(id==='battle'){note('7 June 1917',960,125,97);blip(1449,124,24)}
   else if(id==='fire')write('19',960,119,128,B(.02,.72));
   else blip(353+831*B(.1,3.5),616,22);
   break;
 case 'four':
   for(let j=0;j<4;j++)at(403+j*373,385,0,1,()=>{
    line([-136,0,137,0],6);oval(0,167,48,39,7);line([-133,110,-82,142,-44,165],6);
    if(!j)blip(0,167,21)
   });write('4',960,204,122);break;
 case 'other':case 'sand':
   if(id==='other'){
    note('Peckham Farm',960,158,106);img('army-records',961,494,1100,525);
   }else{
    img('lost-mines',970,396,1530,606,[0,0,.66,1]);
    blip(497+839*A(472.1,472.94),713,24);
   }break;
 case 'lost':{
   line([213,219,674,235,978,200,1711,233],9);
   line([725,232,887,434,976,507],7);
   hatch(982,483,6,13,10,-46,45,5);
   for(let j=0;j<6;j++)at(1080+j*65,574+j*14,0,1,()=>line([0,0,27,6],6,null,B(.48+j*.12,.8+j*.12)));
   oval(1523,671,73,54,6);blip(1516,670,26,B(1.09,1.47));break}
 case 'yard':{
   // The farm moved east. The remaining branch's location is uncertain.
   const move=A(483.5,485.96),reveal=A(490.66,494.02),k=1+.064*A(494.06,497.2);
   at(960,440,0,k,()=>{
    g.save();g.translate(-960,-440);
    line([181,320,709,318,1331,323,1740,319],6);
    for(let i=0;i<3;i++)at(192,391+i*39,.003*i,1,()=>line([0,0,345,-4,941,7,1537,1],3));
    at(915+364*move,313,0,1,()=>{
     line([-140,0,-141,-100,-77,-173,114,-170,172,-101,167,1,-140,0],7,white);
     line([-76,-171,-13,-99,-13,0],6);line([-15,-97,168,-101],6);
     line([-110,0,-112,-69,-66,-68,-66,0],5);
     for(let i=0;i<2;i++)at(23+74*i,-73,0,1,()=>line([0,0,36,1,37,34,0,33,0,0],5));
     line([207,4,209,-113,225,-135,243,-116,243,4],6);
    });
    for(let i=0;i<9;i++)at(226+76*i,320,0,1,()=>line([0,-47,1,0],4));
    line([221,295,516,296,837,288],4);
    for(let i=0;i<9;i++)at(936,344+43*i,0,1,()=>line([0,0,0,21],5,null,clamp(reveal*9-i,0,1)));
    if(reveal>.8){write('?',937,745,97);blip(1034,741,19)}
    if(reveal>.7)write('60 ft',1179,584,86,A(493.31,494.25));
    g.restore()
   });break}
 default:throw Error(id);
 }
}
module.exports={setup,cuts,base,voice,fps,frames};
