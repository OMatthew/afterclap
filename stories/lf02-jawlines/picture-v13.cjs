// Afterclap · Jawlines · voice-13b. Reuse the series ink, paper and paint.
const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert');
const {createCanvas,loadImage,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const Ink=require('../../engine/ink.js'),Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{hash}=require('../../engine/plan.cjs');
const {lettersTrace}=require('../../engine/letters.cjs');
const base=path.join(os.homedir(),'Movies/Afterclap/work/lf02-jawlines');
const voice=path.join(base,'voice-13b');
const cast=require('./cast-v13.cjs'),chair=require('./chair-v13.cjs'),road=require('./road-v13.cjs');
const story=[
 [0,'jaw'],[9.4,'again'],[14.48,'skin'],[21.18,'compliment'],[27.18,'garage'],
 [35.10,'shaan'],[46.62,'gain'],[53.72,'trial'],[63.38,'twice'],[68.62,'wall'],[73.12,'arch'],
 [83.02,'trace'],[92.98,'chair'],[101.42,'theory'],[109.88,'book'],[116.36,'chins'],
 [124.96,'xx'],[144.90,'one'],[157.92,'both'],[161.54,'valley'],[171.28,'winter'],[175.54,'kitchen'],
 [179.34,'both'],[186.7,'overlay'],[192.46,'honest'],[195.46,'vote'],[201.76,'receipts'],[203.9,'impression'],
 [211.2,'character'],[216.84,'campaign'],[223.64,'suit'],[229.94,'laugh'],[232.74,'poster'],[234.9,'date'],
 [240.88,'research'],[253.2,'wedding'],[261.34,'stranger'],[267.26,'pair'],[272.52,'jacket'],[277.82,'dinner'],
 [283.26,'profile'],[291.14,'split'],[298.84,'ninety'],[309.62,'jaw'],[317.02,'rank'],[320.24,'exam'],
 [328.72,'pay'],[336.34,'points'],[343.04,'ranked'],[347.0,'why'],[354.58,'show'],[361.96,'potential'],
 [370.32,'project'],[379.58,'advice'],[387,'purchase'],[393.28,'before'],[400.30,'after'],
 [406.30,'cream'],[411,'month'],[415.30,'light'],[419.16,'tape'],[432.84,'sealed'],[438.60,'steps'],
 [446.80,'maybe'],[457.98,'stable'],[464.34,'effect'],[468.54,'return'],[471.12,'grade'],[476.12,'curiosity'],
 [480.24,'fourteen'],[486.18,'second'],[488.56,'blind'],[495.80,'choice']
];
const fps=24,frames=Math.ceil((require(path.join(voice,'record.json')).seconds+1.1)*fps);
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
async function setup(scale=1){
 let tile;
 global.document={createElement:()=>tile=createCanvas(512,512)};
 Paper.grainURL();
 const paper=createCanvas(1920,1080),bg=paper.getContext('2d');
 bg.fillStyle=white;bg.fillRect(0,0,1920,1080);
 bg.fillStyle=bg.createPattern(tile,'repeat');bg.fillRect(0,0,1920,1080);
 for(const n of ['I','XX'])sprites[n]=await loadImage(path.join(base,'source-media',n+'.jpg'));
 const canvas=createCanvas(1920*scale,1080*scale),g=canvas.getContext('2d');
 g.scale(scale,scale);
 function frame(q,cover){
  g.drawImage(paper,0,0);
  const cut=cover?{id:'cover',a:0,b:1}:cuts.find(c=>c.b>q);
  g.save();g.lineJoin='round';g.lineCap='round';
  if(!cover && !['winter','kitchen','valley','wall','arch','tape','trace','return','chair','xx'].includes(cut.id)){
   const zoom=.974+.039*ease(q,cut.a,cut.b);
   g.translate(960,430);g.scale(zoom,zoom);g.translate(-960,-430);
  }
  draw(g,cut,q);g.restore();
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
 const cream='#fffaf0',warm='#e2d6c1',tone='#cec2ac';
 const box=(x,y,w,h,f=cream,l=5)=>line([x,y,x+w,y,x+w,y+h,x,y+h,x,y],l,f);
 function path(s,w=5,fill=null){
  const p=new Path2D(s);if(fill){g.fillStyle=fill;g.fill(p)}
  if(w){g.strokeStyle=black;g.lineWidth=w;g.stroke(p)}
 }
 function pin(x,y,r=24){
  const k=B(0,.34)*(1-ease(q,b-.33,b));
  dot(g,x,y-42*(1-k),r,local,k,265);
 }
 function person(p,x,y,k){at(x-250*k,y-300*k,0,k,()=>cast(g,p,q))}
 function photo(p,x,y,k,rot=0){
  at(x,y,rot,k,()=>{
   box(-260,-312,540,667,tone,3);box(-270,-322,540,667);
   g.save();g.beginPath();g.rect(-241,-291,482,571);g.clip();
   box(-244,-294,488,577,white,1);person(p,0,16,1);g.restore();
   box(-241,-291,482,571,null,3);
   line([-88,-345,85,-340,82,-288,-82,-294,-88,-345],2,'rgba(200,178,129,.60)');
  })
 }
 function phone(x,y,k,p,rot=0){
  at(x,y,rot,k,()=>{
   path('M-145 -340 H145 Q180 -340 180 -305 V305 Q180 340 145 340 H-145 Q-180 340 -180 305 V-305 Q-180 -340 -145 -340Z',7,black);
   path('M-140 -322 H140 Q163 -322 163 -296 V296 Q163 322 140 322 H-140 Q-163 322 -163 296 V-296 Q-163 -322 -140 -322Z',2,cream);
   oval(0,-293,44,10,3,black);oval(28,-293,4,4,1,white);
   line([-60,299,60,299],6);line([-184,-160,-184,-89],7);line([185,-145,185,-58],7);
   if(p){
    person(p,0,-26,.59);
    for(let i of [-1,1])for(let j of [-1,1])line([140*i,176*j-30,140*i,209*j-30,106*i,209*j-30],4);
    oval(0,235,32,32,5);oval(0,235,24,24,2);
   }
  });
 }
 function windowAt(x,y,k){
  at(x,y,0,k,()=>{
   box(-235,-276,470,544,warm);box(-219,-260,438,512,cream,3);
   for(let i of [-1,1])for(let j of [-1,1]){
    const a=i*108-99,b=j*126-119;box(a,b,198,230,white,3);hatch(a+20,b+56,4,15,0,32,-34,2);
   }
   box(-270,266,540,23);hatch(-248,271,34,14,0,-5,10,2);
   for(let i=0;i<6;i++)line([-189,241,-170+(i%3)*34,200-(i%2)*21],3);
   path('M-221 206 Q-252 164 -214 157 Q-174 198 -198 218 M-192 218 Q-188 151 -151 169 Q-152 213 -192 218',3,black);
   path('M-223 218 H-151 L-161 265 H-214Z',4,warm)
  })
 }
 function bill(x,y,k,label,num,small='',rot=-.04){
  at(x,y,rot,k,()=>{
   box(-246,-212,510,452,tone,2);
   let edge=[-256,-224,256,-224,256,222];for(let i=1;i<=32;i++)edge.push(256-i*16,222-(i%2)*11);
   line([...edge,-256,-224],4,cream);note(label,0,-141,55,452);
   for(let j=0;j<16;j++)line([-214+j*27,-89,-201+j*27,-89],2);
   if(['69','83','90','94'].includes(num))write(num,0,10,119,id==='jaw'&&a===0?1:B(0,.72));else note(num,0,11,150,436);line([-212,107,212,107],2);if(small)note(small,0,157,42,422);
  });
 }
 function jar(x,y,k,open=false){
  at(x,y,0,k,()=>{
   oval(0,138,190,40,3,tone);
   path('M-173 -80 L-167 115 Q-149 185 0 185 T167 115 L173 -80Z',6,cream);
   oval(0,-80,173,48,6,white);oval(0,-80,148,36,3,cream);
   path('M-167 -5 Q0 59 167 -5 L162 111 Q0 180 -162 111Z',3,white);
   path('M-25 98 Q-70 51 43 38 Q43 103 -25 98 M-47 118 L20 58',4);
   hatch(120,39,7,6,-2,0,70,2);
   at(open?88:0,open?-136:0,open?.18:0,1,()=>{
    path('M-182 -147 L-182 -74 C-178 -12 178 -12 182 -74 V-147Z',4,black);
    oval(0,-147,182,47,5,white);oval(0,-147,162,37,2,cream);
    for(let j=-160;j<164;j+=11){let a=-145+46*Math.sqrt(1-(j/182)**2);g.strokeStyle=white;g.lineWidth=2;g.beginPath();g.moveTo(j,a+4);g.lineTo(j,a+56);g.stroke()}
   })
  })
 }
 function plate(n,x,y,h,mask=0){
  const im=sprites[n],w=h*im.width/im.height;
  at(x,y,0,1,()=>{
   box(-w/2-23,-h/2-22,w+46,h+44,cream,4);g.drawImage(im,-w/2,-h/2,w,h);
   if(mask>0){box(-w/2-29,-h/2-25,w+58,mask*h+25,white,3);line([-w/2-20,mask*h-h/2-7,w/2+21,mask*h-h/2-7],2)}
  });
 }
 function badge(s){note(s,960,83,58,1450)}
 function ballot(x,y,n,k){
  at(x,y,0,k,()=>{
   box(-233,-237,466,474,cream,4);
   for(let i=0;i<100;i++){
    const X=-188+i%10*42,Y=-189+Math.floor(i/10)*42;
    if(i<n)ink(X,Y,12);else oval(X,Y,12,12,3);
   }
  })
 }
 function twin(n,first='suit',second='laugh'){
  const wave=Math.sin(q*.85)*.009;
  photo(first,566,495,n===1?.92:.82,-.055+wave);photo(second,1354,495,n===2?.92:.82,.045-wave);
  if(n)pin(n===1?222:1698,473,31);else pin(960,430,24);
 }
 function stopWatch(x,y,k){
  at(x,y,0,k,()=>{
   box(-25,-189,50,51);box(-42,-207,84,30,black);oval(0,0,161,161,7);oval(0,0,143,143,3);
   for(let i=0;i<60;i++)at(0,0,i*tau/60,1,()=>line([0,-139,0,i%5?-130:-119],i%5?2:5));
   at(0,0,local*tau/60,1,()=>line([0,19,0,-107],7));ink(0,0,9)
  })
 }
 function stand(x,y,k){
  at(x,y,0,k,()=>{
   for(let j=0;j<3;j++){let l=j%2?30:-40;box(-201+l,j*42,402,42,cream,5);hatch(-194+l,j*42+6,55,7,0,-4,29,1)}
   phone(0,-238,.7,'front')
  })
 }
 const swing=.04*Math.sin(q*.77),z=B(0,.65);
 if(id==='cover'){
  person('profile',435,499,1.49);phone(901,497,1.09,'profile',.08);
  note('JAWLINE',1499,334,167,667);note('90',1480,582,450,610);
  line([1190,830,1785,808],8);dot(g,1742,807,63,1);dot(g,85,995,33,1);return
 }
 if(['wall','arch','trace','chair','tape','return'].includes(id)){
  chair(g,id==='return'?'chair':id,local);pin(111,751,22);return
 }
 if(['valley','winter','kitchen'].includes(id)){road(g,q-161.54);pin(98,733);return}
 switch(id){
 case 'jaw':case 'skin':case 'why':case 'rank':{
  const skin=id==='skin',why=id==='why',rank=id==='rank';
  phone(491,441,1.05,skin?'front':'profile',-.09+swing);
  bill(1210,448,1.34,skin?'SKIN':'JAWLINE',skin?'94':why?'89 ?':rank?'10% ?':'90',rank?'Top ten?':why?'What if?':'Sam  /  2024');
  pin(1542,213,31);break
 }
 case 'again':case 'light':case 'compliment':case 'gain':case 'garage':{
  if(id==='garage'){
   line([204,714,204,288,631,111,1070,288,1070,704],9);
   box(268,302,731,408);for(let i=1;i<8;i++)line([269,303+i*51,997,303+i*51],3);
   box(399,197,482,37,black);box(411,205,458,26,cream,3);
   for(let i=-3;i<=3;i++)line([634+i*58,256,634+i*97,443],3,null,z);
  }else{
   windowAt(472,427,1.12);
   for(let i=0;i<5;i++)line([757,195+i*62,1041,287+i*85],3,null,B(i*.12,1.3+i*.12));
  }
  if(id==='gain'){bill(1359,462,1.11,'From the light?','+14','');pin(1624,238)}
  else {phone(1334,455,.96,'front',.12-swing);pin(1601,663);if(id==='compliment')note('!',1675,289,235)}
  break
 }
 case 'shaan':case 'potential':case 'project':case 'fourteen':{
  const early=id==='shaan'||id==='potential';
  badge(early?'Shaan Puri   /   2024':'How do I get there?');
  bill(486,479,1.01,'Overall',q<40.48?'?':'69','',-.045);
  let start=id==='shaan'?44.4:id==='potential'?368.3:a+.2;
  if(q>start)bill(1431,479,1.01,'Potential','83','',.045);
  line([783,483,1124,483],6,null,ease(q,start,start+.42));if(q>start+.36)line([1089,457,1125,483,1089,510],7);
  if(!early)note('+14',952,379,99);
  pin(956,572);break
 }
 case 'trial':case 'steps':case 'twice':{
  phone(462,445,.93,'profile',-.05);phone(1458,445,.93,'profile',.05);
  if(id==='twice'){note('=',960,421,188);pin(960,613)}
  else{stopWatch(960,420,1.2);note('10 seconds',960,704,63);pin(960,173)}break
 }
 case 'theory':case 'book':case 'chins':{
  if(id==='theory'){person('profile',569,441,1.13);note('Character?',1328,451,127);pin(1338,568);break}
  at(960,448,-.012,1,()=>{
   box(-681,-310,1362,645,black);box(-666,-312,1332,634,warm);box(-654,-322,1308,631,cream);
   path('M-654 -322 Q-301 -364 0 -314 Q333 -362 654 -322 V309 Q280 268 0 311 Q-286 268 -654 309Z',4,cream);
   line([0,-314,0,311],5);line([9,-306,9,298],2);
   note('THE  POCKET',-325,-166,52);note('LAVATER',-325,-71,105);
   line([-480,0,-170,0],4);note('New York',-325,90,49);note('1817',-325,174,72);
   if(id==='book')plate('XX',322,-8,472);else{person('profile',319,-50,.69);note('The chin',324,208,47)}
  });pin(965,152,23);break
 }
 case 'xx':{
  const mask=.418*B(.45,1.65)-.23*B(7.0,9.1)-.188*B(13.2,16.0);
  plate('XX',660,436,702,mask);
  note('XX',1322,246,112);note(q<135?'Chin':q<142?'Determination':'Hero',1320,456,91,683);
  note('The Pocket Lavater, 1817',1320,669,49);pin(1320,585);break
 }
 case 'one':case 'both':case 'honest':case 'vote':{
  plate('I',484,432,628);plate('XX',1430,432,628);
  note('I',485,64,61);note('XX',1430,64,61);
  if(id==='both'){note('Stubborn',482,798,54);note('Determined',1434,798,54)}
  if(id==='one'){note('Sincere?',977,442,76,350)}
  if(id==='honest')note('Honesty?',975,430,78,349);
  if(id==='vote')bill(968,445,.72,'Road fund','$ ?','');
  pin(970,697);break
 }
 case 'overlay':{
  badge('Two example tracings');
  const profile='M-131 -132 Q-107 -76 -97 -50 Q-78 -27 -32 -18 Q-17 -11 -42 7 Q-15 18 -29 30 C-54 58 -7 75 -6 109 Q-5 175 -115 162 L-194 157';
  for(let i=0;i<2;i++)at(975+(i?367:-367)*(1-B(1.2,3.75)),451,0,1.62,()=>{
   g.globalAlpha=.77;box(-239,-174,450,400,cream,3);path(i?profile.replace('C-54 58 -7 75 -6 109 Q-5 175 -115 162','C-35 58 23 75 26 109 Q23 175 -115 162'):profile,5);
   line([-11,-134,-11,183],2)
  });pin(966,795);break
 }
 case 'receipts':case 'pay':case 'curiosity':{
  if(id==='receipts'){plate('I',423,446,504)}else phone(508,459,.92,'front',-.045);
  const r=id==='receipts';bill(1264,453,1.28,r?'Road fund':'2024',r?'$ ?':'$3.99',r?'Receipts':'per week');pin(1550,177);break
 }
 case 'impression':case 'character':{
  photo('suit',540,424,1,-.035);note(id==='impression'?'Looks honest':'Is he honest?',1318,422,107,776);
  note('Todorov et al.  /  2015',1320,625,49);pin(1310,537);break
 }
 case 'campaign':case 'suit':case 'wedding':case 'profile':case 'stranger':{
  const left=id==='stranger'||id==='profile';photo(left?'laugh':'suit',583,439,1.05,swing);
  const title={campaign:'Vote',suit:'The suit',wedding:'The wedding',profile:'My profile',stranger:'A first look'}[id];
  if(id==='campaign'){
   box(1044,266,554,379);box(1276,646,69,150,black);
   for(let i=0;i<5;i++)ink(1136+i*93,333,11);note(title,1321,476,163)
  }else if(id==='wedding'){
   for(let j of [-1,1]){oval(1342+84*j,385,139,139,13,null);oval(1342+84*j,385,122,122,4,null)}
   note(title,1342,638,74)
  }else if(id==='profile'){phone(1329,430,.99,'laugh',.09)}
  else note(title,1330,424,99);
  pin(1582,656);break
 }
 case 'laugh':case 'poster':case 'date':case 'research':case 'pair':case 'jacket':case 'dinner':{
  const main={laugh:'',poster:'Campaign poster',date:'Dating profile',research:'Example   ·   Todorov & Porter, 2014',pair:'',jacket:'Which looks better?',dinner:'Dinner?'}[id];
  twin(id==='jacket'||(id==='research'&&u<.5)?1:['laugh','dinner','research'].includes(id)?2:0);badge(main||' ');break
 }
 case 'split':case 'ninety':{
  photo('laugh',479,429,.96,-.06);const n=id==='split'?50:90;
  ballot(1232,411,Math.round(n===50?50*B(0,1.8):50+40*B(0,1.35)),1.04);
  note(n+' / 100',1232,743,83);pin(1540,704);break
 }
 case 'exam':{
  badge('Imagine an exam');for(let i=0;i<4;i++)if(local>i*.58)bill(346+405*i,461,.72,i===0?'Mine':'',[90,93,96,98][i]+'','/ 100',-.08+.056*i);
  pin(339,698);break
 }
 case 'points':case 'ranked':{
  badge('Shaan   /   2024');bill(533,447,1.11,'Overall','69','points');
  if(q>=340)bill(1378,447,1.11,'Ahead of','49%','of people',.04);
  pin(961,453);break
 }
 case 'show':{
  for(let i=0;i<13;i++){let x=769+i*32,h=17+68*Math.sin(q*5+i)*Math.sin(i*1.63);line([x,321-h,x,321+h],5)}

  for(let x of [542,1378])at(x,415,0,1,()=>{
   oval(0,-65,109,166,8);box(-109,-105,217,86);for(let j=0;j<7;j++)line([-100,-93+10*j,100,-93+10*j],4);
   path('M-150 -59 V-5 C-150 235 150 235 150 -5 V-59 M0 175 V262 M-114 262 H114',10)
  });
  note('Sam',542,759,61);note('Shaan',1378,759,61);pin(965,404);break
 }
 case 'advice':case 'purchase':case 'cream':case 'sealed':case 'effect':{
  jar(570,481,1.28,id==='cream');if(id==='sealed'){stopWatch(1317,455,1.31);badge('Day one   /   10 seconds')}
  else if(id==='effect'){note('The cream?',1335,426,110)}
  else if(id==='purchase'){bill(1318,446,1.14,'Shaan','$20','2024')}
  else{phone(1310,446,.98,'front',.042);if(id==='cream')note('Suppose…',968,690,55,272)}
  pin(237,655);break
 }
 case 'before':case 'after':case 'blind':case 'choice':{
  if(id==='choice'||id==='blind'){
   const l=id==='choice'?1:B(.25,1.85);
   photo('front',548,465,.91,-.065);
   photo('front',1370,465,.91,.063);
   g.save();g.translate(1370,465);g.rotate(.063);
   const shade=g.createLinearGradient(-219,0,219,0);
   shade.addColorStop(0,'rgba(255,253,238,.20)');shade.addColorStop(1,'rgba(30,25,16,.31)');
   g.fillStyle=shade;g.fillRect(-218,-264,436,518);g.restore();
   if(l<1){for(let x of [548,1370])at(x,423-330*l,0,1,()=>{g.globalAlpha=1-l;box(-175,-62,350,124,cream);note('?',0,0,98)})}
   pin(963,472);if(id==='choice')badge('Which picture?')
  }
  else {twin(0,'profile','profile');badge(id==='before'?'Before   /   After':'Anderson in Fortune   /   2024');
    }
  break
 }
 case 'month':case 'maybe':case 'stable':{
  const month=id==='month',fixed=id==='stable';badge(month?'One month later':'Suppose   /   10 seconds apart');
  bill(504,446,1.05,'First','69','');bill(1418,446,1.05,month?'Later':'Second',fixed?'69':'83','',.04);
  note(fixed?'=':'?',960,445,153);pin(956,636);break
 }
 case 'grade':case 'second':{
  phone(539,440,1,'front',-.06);note(id==='grade'?'Its own advice':'Another opinion',1312,449,96,780);pin(1320,573);break
 }
 default: throw Error(id)
 }
}
module.exports={setup,cuts,base,voice,fps,frames};
