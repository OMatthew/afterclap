// Original Samoa pen drawings and continuous matched-object motion.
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
const fontPath=path.join(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2');
assert(GlobalFonts.register(fs.readFileSync(fontPath),'Fell'));
const {lerp,clamp,eio,prog}=Paint;
const ease=(v,a,b)=>eio(clamp((v-a)/(b-a),0,1));
const calm={nSat:0,nSpk:0,drip:0};
const frames=Math.ceil((dur+0.45)*fps), duration=frames/fps;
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
const specs=[[1,'shift'],[11,'midnight'],[29,'wages'],[47,'interest'],[64,'offices'],[102,'loan'],[116,'accounts']];
const scenes=specs.map(([first,id],i)=>{
 const last=(specs[i+1]?.[0]||tokens.length+1)-1;
 return {id,first,last,line:tokens.slice(first-1,last).join(' '),start:i?t(first):0,end:specs[i+1]?t(last+1):duration};
});
const breaks=[3,5,10,13,15,18,22,24,28,31,35,38,40,43,46,50,54,58,60,63,66,69,73,75,79,81,84,88,93,98,101,104,107,110,112,115,119,121,124,127,130];
const caps=breaks.map((b,i)=>{
 const a=(breaks[i-1]||0)+1;
 return {t0:Math.max(0,t(a)-.06),t1:Math.min(end(b)+(b===10?1.16:.55),b===tokens.length?duration:t(b+1)-.06),text:tokens.slice(a-1,b).join(' ')};
});
assert.strictEqual(caps.map(c=>c.text).join(' '),tokens.join(' '));
const pi=Math.PI, tau=2*pi,cos=Math.cos,sin=Math.sin;
const cache=new Map(),shape=new Map();
const mix=(a,b,u)=>a+(b-a)*u;
function draw(g,sc,q,cover){
 const u=(a,b)=>ease(q,a,b), boil=Math.floor(q*4), ink=Paper.INK, paper=Paper.PAPER;
 let idx=0;
 const at=(x,y,s,a,f)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);f();g.restore()};
 function pen(p,w=6,f=null,progress=1){
   idx++;
   if(progress<=0)return;
   if(f){g.beginPath();g.moveTo(...p[0]);for(let j=1;j<p.length;j++)g.lineTo(...p[j]);g.closePath();g.fillStyle=f;g.fill()}
   let key=JSON.stringify([p,w]);
   let st=shape.get(key);
   if(!st){
    const pts=[p[0]];
    for(let j=1;j<p.length;j++){
     let [x,y]=p[j-1],[X,Y]=p[j],n=Math.max(1,Math.ceil(Math.hypot(x-X,y-Y)/18));
     for(let i=1;i<=n;i++)pts.push([mix(x,X,i/n),mix(y,Y,i/n)]);
    }
    st=Ink.prepare(pts,{w,seed:hash(key)%9999+1,closed:false});
    if(shape.size<2000)shape.set(key,st)
   }
   let id=key+':'+(boil%6);let path=progress===1?cache.get(id):null;
   if(!path){path=new Path2D(Ink.outline(st,progress,boil,.35));if(progress===1&&cache.size<5000)cache.set(id,path)}
   g.fillStyle=ink;g.fill(path)
 }
 const L=(...v)=>pen(Array.from({length:v.length/2},(_,i)=>v.slice(i*2,i*2+2)));
 const F=(...v)=>pen(Array.from({length:v.length/2},(_,i)=>v.slice(i*2,i*2+2)),3.1);
 const box=(x,y,w,h,f=paper,wt=5)=>pen([[x,y],[x+w,y+1],[x+w-1,y+h],[x+1,y+h-1],[x,y]],wt,f);
 const arc=(x,y,a,b,S=0,E=tau,w=5,f=null,pr=1)=>pen(Array.from({length:41},(_,i)=>[x+a*cos(mix(S,E,i/40)),y+b*sin(mix(S,E,i/40))]),w,f,pr);
 function shadow(x,y,w){for(let i=0;i<5;i++)F(x-w+i*24,y+7*i,x+w-i*23,y+7*i-2)}
 function burst(x,y,a,b,n=5){for(let i=0;i<n;i++)at(x,y,1,mix(a,b,i/(n-1)),()=>L(0,0,30+i%2*27,0))}
 function palm(x,y,s,rot){
  at(x,y,s,rot,()=>{
   pen([[0,0],[14,-46],[23,-109],[22,-178],[17,-235],[29,-238],[41,-161],[46,-82],[39,-18],[38,1]],5,paper);
   for(let i=1;i<9;i++)F(8+2*i,-25*i,38-i,-24*i-7);
   for(let i=0;i<8;i++)at(24,-228,1,-3.92+i*.69,()=>{
    let r=i%2?141:115;pen([[0,0],[22,-18],[48,-26],[81,-21],[r-12,3],[r,29],[r-35,3],[r-35,12],[r-54,-3],[r-54,7],[32,-5],[0,0]],3.6,i%3===1?ink:paper);
    F(0,0,54,-14,r-17,6)
   });
   arc(10,-213,11,15,0,tau,5,ink);arc(36,-209,13,16,0,tau,4,ink)
  })
 }
 function clock(x,y,s,ang){
  at(x,y,s,0,()=>{
   L(-142,139,-171,212,-119,174);L(142,139,171,212,119,174);
   F(-34,-201,-34,-247,33,-247,33,-201);
   for(let k of [-1,1])at(k*145,-165,1,k*.69,()=>{
    box(-10,-82,20,25,ink);arc(0,-21,86,53,pi,tau,7,paper);L(-86,-20,86,-20);F(-55,-40,-33,-55,-12,-57);
    box(-11,-18,23,57,paper)
   });
   arc(0,0,205,205,0,tau,8,paper);arc(0,0,188,189,0,tau,4);arc(0,0,178,179,0,tau,3);
   for(let i=0;i<60;i++)at(0,0,1,i*pi/30,()=>i%5?F(0,-168,0,-160):L(0,-167,0,-144));
   at(0,0,1,ang/12,()=>pen([[-6,13],[-10,-98],[0,-117],[11,-98],[5,13]],4,ink));
   at(0,0,1,ang,()=>L(0,28,0,-140));arc(0,0,12,12,0,tau,5,ink);
  });
 }
 function ticket(x,y,s,a,paint=true,pr=1){
  at(x,y,s,a,()=>{
   pen([[-125,-125],[-80,-127],[-74,-114],[-61,-126],[122,-125],[124,71],[77,124],[-124,124],[-125,-125]],6,paper);
   L(77,123,77,72,123,71);F(79,83,100,78);F(81,94,94,87);
   F(-122,-80,119,-80);
   for(let i=-3;i<=3;i++)F(i*29-6,-103,i*29+5,-103);
   pen([[-85,-28],[-69,-41],[-44,-45],[-23,-34],[-20,-12],[-31,4],[-54,13],[-30,12],[-14,24],[-12,42],[-20,60],[-44,74],[-76,70],[-87,59]],9,null,Math.min(1,pr*2));
   arc(42,14,36,59,-1.1,tau-1.1,9,null,Math.max(0,2*pr-1));
   if(paint)dot(g,91,-102,18,1)
  })
 }
 function coins(x,y,n,s=1){
  at(x,y,s,0,()=>{for(let j=0;j<n;j++)at(0,-j*23,1,.018*sin(j*14),()=>{
    pen([[-72,-19],[-72,0],[-53,11],[-14,18],[31,16],[69,3],[72,-17]],4,paper);
    for(let k=-4;k<5;k++)F(k*14,11-Math.abs(k)*2,k*14,2-Math.abs(k)*2);
    arc(0,-19,72,17,0,tau,4.6,paper);arc(0,-19,49,9,0,tau,2.6);
   })})
 }
 function bank(x,y,s){
  at(x,y,s,0,()=>{
   box(-211,152,422,26);box(-231,179,462,26);box(-252,207,504,22);
   for(let j=-3;j<=3;j+=2)at(j*57,0,1,0,()=>{
    box(-23,-75,46,209);box(-33,134,66,16);box(-31,-70,62,15);
    for(let i=-1;i<=1;i++)F(i*11,-42,i*11,123)
   });
   box(-220,-106,440,36);
   pen([[-253,-104],[0,-245],[253,-104],[-253,-104]],7,paper);
   F(-205,-115,0,-227,207,-115,-205,-115);
   arc(0,-162,37,37,0,tau,4);arc(-13,-177,5,5);arc(13,-146,5,5);L(-15,-143,15,-181);
   for(let i=-11;i<=11;i++)F(i*18,-93,i*18,-84)
  })
 }
 function slip(x,y,s,fill,move=1){
  at(x,y,s,-.072,()=>{
   box(-286,-219,573,443);box(-272,-230,557,439);
   // Wage statement, tiny clock and ruled rows. The date occupies the single missing spot.
   arc(-186,-141,48,48,0,tau,6);L(-187,-176,-187,-141,-166,-127);
   L(-98,-165,57,-165);F(-97,-135,85,-135);F(-97,-112,-14,-112);
   F(-232,-70,250,-70);
   for(let i=0;i<3;i++){let h=12+74*i;F(-232,h,234,h);F(-99,h-30,45+9*i,h-30);F(-98,h-17,9,h-17);
    if(i!==1||fill)pen([[137,h-28],[154,h-10],[206,h-51]],8,null,i===1?move:1);
   }
   for(let i=0;i<4;i++)F(-240,177+i*5,-112+i*8,177+i*5)
  })
 }
 function shop(x,y,sg,closed,tropical){
  at(x,y,sg,0,()=>{
   shadow(0,180,189);
   if(tropical)palm(-158,122,1.13,.14);
   if(!tropical){box(-165,-224,92,351);box(19,-190,140,317);
    for(let j of [-141,-108,50,81,112])for(let k of [-168,-136,-104])box(j,k,14,18,ink,2)}
   box(-172,-106,344,282);box(-136,-18,264,179);
   if(closed<.8){box(-112,49,88,54);box(16,28,76,77);F(16,28,92,105);F(92,28,16,105);box(-137,103,266,58)}
   if(closed>.01){let h=closed*181;box(-138,-19,270,h);
    for(let i=1;i<h/16;i++)F(-136,-20+i*16,128,-20+i*16);box(-139,h-27,270,11,ink)}
   pen([[-203,-59],[-155,-146],[153,-145],[203,-59],[-203,-59]],6,paper);
   for(let i=-4;i<4;i++){
    let x=50*i;
    pen([[x,-59],[x*.77,-144],[(x+50)*.77,-144],[x+50,-59],[x+50,-38],[x+39,-22],[x+21,-17],[x+5,-25],[x,-38],[x,-59]],4,i%2===0?paper:ink);
   }
  })
 }
 const leaf=(x,y,s,a)=>ticket(x,y,s,a,true);
 const lift=u(sc.end-.56,sc.end-.24), arrive=sc.first===1?1:u(sc.start-.18,sc.start+.43);
 function drop(x,y,r=24){
   if(!cover)dot(g,x,y-155*(1-arrive)-100*lift,r,q-sc.start+.2,arrive*(1-lift))
 }
 switch(sc.id){
 case 'shift':{
   const f=cover?0:u(t(3),end(5)),h=cover?0:u(t(6),end(10)+.44);
   shadow(398,662,264);
   clock(363,408,1.15,-1.5+.87*f+.34*h);
   at(604,194,1,.1,()=>{
    box(-157,-129,301,300);box(-151,-139,306,300);box(-145,-151,306,300);
    F(-130,-98,140,-98);for(let k of [-87,84]){arc(k,-150,15,36,pi*.69,tau+pi*.43,7);arc(k,-126,9,8,0,tau,4,ink)}
    for(let i=-2;i<=2;i++)for(let j=0;j<3;j++)box(i*48-16,-64+j*65,35,42,paper,3)
   });
   // Detached calendar corner sweeps down across the clock.
   leaf(645+54*f-90*h,296+181*f+33*h,1.33,.16+.28*f-.65*h);
   if(!cover&&q>1.1&&q<2.38){F(797,277,820,327);F(827,261,847,310)}
   if(h>.7){L(778,409,842,381);F(788,438,855,427);F(787,469,830,479)}
   break}
 case 'midnight':{
   const mid=u(t(17),t(22)+.23),fly=u(t(22)+.22,t(28)+.21);
   arc(176,139,66,67,.1,4.85,6);pen([[185,73],[147,114],[149,156],[183,184],[215,183],[242,145]],5);
   for(let [x,y] of [[87,242],[254,89],[361,124],[745,210],[794,74]]){F(x-10,y,x+11,y);F(x,y-14,x,y+15)}
   palm(741,612,1.18,.11);F(145,612,846,613);F(201,627,818,627);
   clock(391,405,.96,-1.1*(1-mid));
   if(q>=t(22)+.14&&q<end(24)){L(208,194,171,153);L(557,196,586,154);F(584,221,633,208)}
   if(fly<1){leaf(654-535*fly,516-660*fly,.97,-.16-1.6*fly);if(fly>.04)F(733-525*fly,577-620*fly,776-514*fly,624-620*fly)}
   break}
 case 'wages':{
   const move=u(t(37),t(42)+.25),add=u(t(42),t(46)+.08);
   shadow(452,653,322);
   at(395,380,1.17,-.07,()=>{
    box(-239,-203,530,375);F(-240,-201,24,0,292,-195);
   });
   slip(417,373,1.09,add>0,add);
   leaf(692-461*move,163+283*move-137*sin(pi*move),1.02-.59*move,.28-.35*move);
   coins(757,592,2+Math.floor(add*2.99),1.25);
   break}
 case 'interest':{
   const h=u(t(53),t(61));
   shadow(466,620,350);bank(422,361,1.2);
   coins(203,648,3,1.06);coins(343,668,2,.86);
   leaf(744-21*h,510-250*h,1.18,-.12+.22*h);
   break}
 case 'offices':{
   // Parallel counters on different working days, realignment is conceptual.
   const open=u(t(67)-.1,t(73)),close=u(t(76)-.12,t(79)+.26),switching=u(t(86),end(93)),both=u(t(94),t(98));
   const a=448-440*switching;
   for(let i=0;i<11;i++)F(a,91+51*i,a-1,124+51*i);
   shop(263,420,.87,1-open,true);
   shop(691,420,.99,close*(1-both),false);
   const px=260+423*ease(q,t(74),t(79)+.26)-215*both;
   dot(g,px,113-28*sin(pi*switching),23,q-sc.start+.12,arrive*(1-lift));
   if(q>t(94)){let k=u(t(94),t(97)+.24);pen([[267,185],[311,151],[363,129],[418,113],[522,114],[595,137],[661,176]],5,null,k);if(k>.96){L(661,176,617,180);L(661,176,648,143)}}
   break}
 case 'loan':{
   bank(457,176,.61);box(110,351,697,292);box(120,341,697,289);
   for(let x of [350,578])L(x,341,x,629);
   for(let y of [398,566])F(122,y,815,y);
   for(let x of [233,461,690]){F(x-50,369,x+53,368);F(x-64,593,x+65,593)}
   const k=u(t(111)-.25,end(112)-.04),m=u(t(113)-.1,t(115)+.44);
   const tick=(x,h)=>pen([[x-60,488],[x-24,528],[x+62,425]],12,null,h);
   tick(233,k);tick(690,m);
   const v=u(t(112)+.17,t(115)+.04);
   dot(g,234+457*v,528-114*sin(pi*v),21,q-t(111)+.52,k*(1-lift));
   break}
 case 'accounts':{
   // Pay still has the date. The matching hole in the loan book stays empty.
   slip(294,332,.727,true,1);bank(686,224,.56);
   box(557,380,259,264);F(557,465,815,465);F(557,558,815,558);
   for(let h of [423,598])L(644,h,668,h+25,726,h-26);
   for(let i=0;i<4;i++){F(621+36*i,483,637+36*i,483);F(621+36*i,540,637+36*i,540)}
   const back=u(t(117),t(124));
   leaf(458-288*back,63+319*back,.69-.41*back,.07-.14*back);
   coins(338,585,3,.96);coins(455,611,2,.8);
   const r=u(t(125),t(130)+.15);
   if(r>0)dot(g,672+167*sin(pi*r),442+179*r,20,q-t(125)+.05,Math.min(1,r*9));
   break}
 }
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
   g.save();g.translate(35,717);draw(g,scenes[0],0,true);g.restore();
   text(g,'Friday',480,367,167,835,1.3);text(g,'shift?',480,544,167,835,1.3);
   dot(g,104,176,24,1);return canvas;
  }
  for(const s of scenes){
    if(q<s.start-.36||q>=s.end+.36)continue;
    const into=s.first===1?1:ease(q,s.start-.35,s.start+.35);
    const out=s.last===tokens.length?0:ease(q,s.end-.35,s.end+.35);
    g.save();g.translate(0,1920*(1-into-out));g.translate(50,447);draw(g,s,q,false);g.restore();
  }
  if(q<5){g.save();g.globalAlpha=1-ease(q,4.54,5);text(g,'Friday shift?',520,298,143,865,1.2);g.restore()}
  const c=caps.find(c=>c.t0<=q&&q<c.t1);
  if(c)text(g,c.text,491,1415,80,867,1.0);
  return canvas;
 }
 return frame;
}
async function proof(dir){
 fs.mkdirSync(dir,{recursive:true});
 const frame=await painter();
 for(const q of ['cover',0,1.7,3.3,4.4,7.6,9.6,11.1,12.8,16.9,20.5,26,28.7,32.2,34.6,39.56,40.97,43.56,45.7]){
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
