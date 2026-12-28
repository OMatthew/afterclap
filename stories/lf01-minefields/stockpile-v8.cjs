// Finland's two announcements. All times are absolute seconds in voice-08.
// These drawings are illustrations. Neither page purports to be an official document.
'use strict';
const {Path2D,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path');
const Ink=require('../../engine/ink.js'),Paint=require('../../engine/paint.js');
const {Paper}=require('../../engine/paper.js'),{lettersTrace}=require('../../engine/letters.cjs');
const {hash}=require('../../engine/plan.cjs');
GlobalFonts.register(fs.readFileSync(path.resolve(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2')),'StockFell');
const ink=Paper.INK,paper=Paper.PAPER,white='#fcf7eb',rust='#D9431E';
const geometry=new Map(), letters=new Map();
module.exports=function stockpile(g,t,mode){
 const phase=mode==="cover"?0:Math.max(0,Math.floor(t*4)%3);
 const clamp=v=>Math.max(0,Math.min(1,v)),E=(a,b)=>Paint.eio(clamp((t-a)/(b-a)));
 const at=(x,y,k,r,fn)=>{g.save();g.translate(x,y);g.scale(k,k);g.rotate(r);fn();g.restore()};
 function line(p,w=6,fill=null,u=1,col=ink){
  if(u<=0)return;
  const key=w+' '+p;
  let a=geometry.get(key);
  if(!a){
   const pts=[];
   for(let i=0;i<p.length;i+=2){
    let x=p[i],y=p[i+1];
    if(i){
     let n=Math.ceil(Math.hypot(x-p[i-2],y-p[i-1])/24);
     for(let j=1;j<n;j++)pts.push([p[i-2]+(x-p[i-2])*j/n,p[i-1]+(y-p[i-1])*j/n]);
    }
    pts.push([x,y]);
   }
   a={st:Ink.prepare(pts,{w,seed:hash(key)%91971,closed:p[0]===p.at(-2)&&p[1]===p.at(-1)}),paths:[]};
   if(geometry.size>1200)geometry.clear();
   geometry.set(key,a);
  }
  if(fill){
   g.fillStyle=fill;g.beginPath();for(const [x,y] of a.st.D)g.lineTo(x,y);g.fill();
  }
  g.fillStyle=col;
  g.fill(u<1?new Path2D(Ink.outline(a.st,u,phase,.22)):
    a.paths[phase]??=new Path2D(Ink.outline(a.st,1,phase,.22)));
 }
 function oval(x,y,w,h,c=paper,b=5){
  let p=[];
  for(let i=0;i<=28;i++){let k=Math.PI*i/14;p.push(x+w*Math.cos(k),y+h*Math.sin(k))}
  line(p,b,c);
 }
 function paint(x,y,r,k=1){
  if(k<=0)return;
  const a=[],s=Paint.splatFor(102,r,{nSat:0,nSpk:0,drip:0});
  Paint.splatEls(s,0,0,1,0,0,0,a,[]);
  at(x,y,k,0,()=>{
   const wash=g.createRadialGradient(-r*.3,-r*.33,0,0,0,r);
   wash.addColorStop(0,'#ea572e');wash.addColorStop(.8,rust);wash.addColorStop(1,'#b8381c');
   g.fillStyle=wash;g.fill(new Path2D(a[0].match(/ d="([^"]+)"/)[1]));
  });
 }
 function type(s,x,y,h,w,bold=1){
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font=h+'px StockFell';
  g.font=Math.floor(h*Math.min(1,w/g.measureText(s).width))+'px StockFell';
  g.strokeStyle=g.fillStyle=ink;g.lineWidth=bold;g.strokeText(s,x,y);g.fillText(s,x,y);
 }
 function number(s,x,y,h,w,u=1){
  if(!letters.has(s))letters.set(s,lettersTrace(s,100,13));
  const tr=letters.get(s),k=Math.min(h/tr.h,w/tr.w);
  at(x-tr.w*k/2,y-tr.h*k/2,k,0,()=>tr.trace.strokes.forEach(({pts},i,l)=>line(pts.flat(),9,null,clamp(u*l.length-i))));
 }
 function hatch(x,y,n,dx,dy,l,h,b=3){
  for(let i=0;i<n;i++){let a=x+i*dx,z=y+i*dy;line([a,z,a+l+i%4,z+h],b)}
 }
 // The sole stops in the air. The red mark stays on the paper.
 function boot(){
  line([-284,-16,-272,-63,-235,-95,-172,-109,-127,-125,-63,-166,-33,-219,-29,-327,-49,-414,168,-416,182,-339,165,-227,178,-150,189,-93,183,-17,164,4,-232,8,-284,-16],10,white);
  line([-26,-294,69,-291,117,-314,171,-319],5);
  line([-30,-274,55,-244,80,-156,39,-106,-5,-97,-47,-31],6);
  line([46,-30,46,-90,98,-123,183,-129],6);
  line([54,-37,57,-82,105,-108,179,-116],3);
  hatch(88,-58,11,8,-1,9,-24,4);
  line([-262,-64,-204,-67,-149,-51,-121,-17],5);
  line([-264,-54,-205,-57,-152,-40,-139,-25],3);
  line([-156,-116,-122,-93,-81,-58,-74,-22],5);
  for(let i=0;i<5;i++){
   at(-103+Math.min(i,3)*29,-112-i*29,1,-.16,()=>{
    oval(0,0,10,10,paper,4);line([-3,0,-41,-11],8);
   });
  }
  line([-63,-236,-111,-216,-133,-231,-108,-253,-63,-236,-113,-270,-119,-297,-98,-305,-62,-240],6);
  line([-63,-236,-102,-176,-156,-153,-177,-127],5);
  line([-63,-236,-77,-181,-59,-152],5);
  line([-47,-344,80,-334,181,-346,181,-301,115,-288,-38,-302,-47,-344],7,white);
  hatch(-26,-322,16,12,0,2,15);
  line([-289,-25,-219,-19,75,-25,186,-30,193,0,183,15,166,16,163,28,136,28,136,15,114,15,111,29,83,29,82,15,54,14,42,4,-22,5,-47,20,-73,19,-73,32,-101,32,-104,19,-128,19,-129,34,-162,32,-165,19,-185,19,-185,30,-216,28,-217,14,-233,13,-237,24,-259,18,-259,9,-282,4,-289,-25],8,ink);
  line([-277,-12,-225,-6,-72,-7,14,-15,176,-19],3,null,1,paper);
  line([-42,-359,4,-380,49,-367,98,-400,169,-402],5);
 }
 function buried(){
  // Cutaway soil and grass.
  line([-352,1,-278,-5,-173,1,-101,-10,67,-3,123,-9,309,-4,372,-14],7);
  for(const [x,y,k] of [[-285,-3,.8],[-216,0,.54],[-165,-2,.72],[195,-5,1],[264,-5,.68],[310,-8,1.12]]){
   at(x,y,k,0,()=>{
    line([0,0,-19,-52,-42,-66,-16,-60,-2,-32,2,-80,20,-113,13,-75,9,-24,38,-51,53,-56,25,-31,12,-2],4,white);
   })
  }
  for(let j=0;j<55;j++){
   let x=(j*113%660)-330,y=15+(j*29%136);
   if(Math.abs(x)<184&&y<145)continue;
   line([x,y,x-7-j%5,y+10],3);
  }
  line([-156,56,-155,116,-139,132,-84,147,-6,151,82,147,136,136,157,121,157,57],7,ink);
  hatch(-126,97,15,17,0,-3,24,3);
  line([-143,117,-67,135,46,137,139,121],3,null,1,white);
  oval(0,58,163,39,white,8);
  line([-104,30,-104,55,-65,70,-2,74,70,70,105,57,104,28],6,ink);
  oval(0,29,105,23,paper,6);oval(0,28,70,12,white,4);
 }
 function step(x,ground,k,down){
  at(x,ground,k,0,()=>{
   buried();
   at(37,-302+169*down,1.28,-.14+.17*down,boot);
  });
 }
 function box(){
  line([-102,-39,71,-39,102,-62,-70,-62,-102,-39,-102,43,68,43,101,19,102,-62],6,white);
  line([70,-37,68,43],5);line([-102,-22,69,-20,102,-43],5);
  line([-99,30,69,31,101,8],4);
  hatch(75,-15,5,5,-4,2,37);
  for(let x of [-79,38])line([x,-37,x,39,x+15,39,x+15,-39],4,paper);
  line([-46,17,-35,1,6,1,13,17],4);
 }
 function card(){
  line([-318,-280,333,-280,338,290,-319,302,-318,-280],4,'#dad3c3');
  line([-336,-288,316,-294,325,221,260,285,-332,293,-336,-288],6,white);
  line([261,284,253,221,324,221],5,paper);
  line([-298,-143,-49,-141,283,-146],4);
  for(let i=-2;i<=2;i++){
   const x=i*119;oval(x,-258,11,10,ink,3);
   line([x,-258,x-7,-301,x-17,-315,x-30,-308,x-32,-290],7)
  }
 }
 function page(old,num,cross=0,boxes=0){
  card();
  type('FINLAND',-112,-196,57,327);
  if(old)number('2015',181,-197,64,179);else type('AIM',176,-194,62,173,2);
  if(old){
   if(boxes===0&&cross>0)at(-4,1,cross,0,()=>{box();line([-118,79,125,-87],12);line([-129,-76,117,76],12)});
   for(let i=0;i<5;i++){
    let k=clamp(boxes*5-i);
    if(k>0)at((i%3-1)*173+(i>=3?86:0),65-(i>=3?94:0)-22*(1-k),.79*k,0,box)
   }
  }else{
   number('?',0,-10,185,182,num);
  }
  if(num>0)at(-14,165,num,0,()=>number(old?'1,000,000+':'1,000,000',0,0,93,507));
  if(cross>0){
   line([-281,209,-138,187,110,152,269,127],12,null,cross);
   line([-272,219,-99,200,252,138],4,null,cross);
  }
 }
 function two(scale,space,oldnum,destroyed,boxes,aim,shift=0){
  at(960-space+shift,403,scale,-.052,()=>page(true,oldnum,destroyed,boxes));
  if(aim>0)at(960+space,403-(1-aim)*795,scale,.042,()=>page(false,aim));
 }
 g.save();
 if(mode!=='cover'){g.beginPath();g.rect(0,0,1920,820);g.clip()}
 if(mode==='cover'){
  step(1467,775,1.08,.78);
  at(540,510,1,-.053,()=>{
   type(t===-1?'WHAT':'A MILLION',0,-126,t===-1?274:224,920,8);
   type(t===-1?'CHANGED?':'AGAIN?',0,103,286,920,8);
   line([-423,253,-267,236,48,224,412,238],32,null,1,rust);
   line([-378,278,135,237,386,249],9,null,1,rust);
   paint(412,237,25);
  });
 }else if(mode==='tease'){
  const swap=E(21.18,21.84);
  at(-2050*swap,0,1,0,()=>{
   two(1.06,410,1,1,0,E(17.69,18.55));
   const k=E(18.05,18.97);
   paint(162+1568*k,212-176*Math.sin(Math.PI*k),27,E(17.64,17.91)*(1-E(21.08,21.49)));
  });
  if(swap>0){
   const down=.18+.82*E(21.7,23.67);
   at(1920*(1-swap),0,1,0,()=>{
    step(960,647,.91,down);
    line([430,168,638,165,713,162],6,null,E(21.7,22.41));
    line([669,124,714,162,666,201],6,null,E(22.41,22.63));
    paint(434+198*E(21.7,22.41),165,27,E(21.49,21.88)*(1-E(23.86,24.4)));
   });
  }
 }else if(mode==='return'){
  const oldnum=E(211.72,213.58),destroyed=E(220.71,221.74);
  const boxes=E(207.15,210.38)*(1-E(213.76,216.16));
  const shift=E(223.69,225.24),intro=E(205.136,205.72),timeline=E(231.8,233.45);
  const scale=1.15-.17*shift-.21*timeline,space=409*shift+179*timeline;
  at(0,-(1-intro)*410,1,0,()=>two(scale,space,oldnum,destroyed,boxes,E(224.8,226.21)));
  if(timeline>0){
   line([373,717,998,719,1552,716],7,null,timeline);
   for(let i=-1;i<=1;i++)at(960+i*588,718,1,0,()=>line([0,-23,0,22],6,null,timeline));
   number('2022',960,556,117,377,E(234.66,235.94));
  }
  const k=E(214,214.71),j=E(220.23,220.94),b=E(223.83,225.72),h=E(228.53,230.23);
  const v=E(232.18,233),p=E(234.08,235.23),r=E(238.83,240.53);
  const x=1422-893*k+892*j+313*b-774*h-586*v+588*p+588*r;
  const y=145+407*k-407*j+103*b-9*h+479*v-70*(Math.sin(Math.PI*k)+Math.sin(Math.PI*j)+Math.sin(Math.PI*b)+Math.sin(Math.PI*v))-205*Math.sin(Math.PI*h)-44*(Math.sin(Math.PI*p)+Math.sin(Math.PI*r));
  paint(x,y,27,intro*(1-E(242.18,242.6)));
 }else if(mode==='order'){
  const k=E(311.12,312.24),a=E(312.72,314),b=E(315.37,316.53);
  at(506-536*(1-k),400,1.01,-.067,()=>page(false,1));
  at(1326,461,1,0,()=>{
   line([-267,130,-261,-65,-149,-122,-148,-66,-30,-123,-29,-65,94,-122,95,-65,133,-65,142,-231,195,-231,205,-64,257,-64,257,127,-267,130],7,null,a);
   if(a===1){
    for(let j=0;j<5;j++)at(-206+95*j,-28,1,0,()=>line([-26,0,26,-1,26,41,-26,40,-26,0],5,paper));
    line([-51,127,-50,53,50,53,50,126],6,null,E(314,314.86));
    hatch(-45,64,5,0,13,90,0);
   }
   line([-314,132,305,132],6,null,a);
   if(b>0)at(-178,222,b,0,()=>type('AIM',0,0,68,160,1.5));if(t>=317.08)at(91,220,.83+.17*E(317.08,317.53),0,()=>number('2028',0,0,95,334));
  });
  paint(926+566*a-487*b,183-88*Math.sin(Math.PI*a)+502*b-98*Math.sin(Math.PI*b),27,k*(1-E(318.26,318.58)));
 }
 g.restore();
};
