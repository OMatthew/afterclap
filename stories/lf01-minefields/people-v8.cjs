// Local paper space. A tread mark connects the cleared lane, school and first day on a farm.
const {Path2D,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path'),Ink=require('../../engine/ink.js'),Paint=require('../../engine/paint.js');
const {Paper:{PAPER:paper,INK:ink}}=require('../../engine/paper.js');
GlobalFonts.register(fs.readFileSync(path.resolve(__dirname,'../../node_modules/@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2')),'FieldFell');
const cache=new Map(),red='#D9431E',white='#fffbf1';
const sat=x=>Math.max(0,Math.min(1,x)),mix=(a,b,p)=>a+(b-a)*p;
module.exports=function people(g,t,mode){
 const E=(a,b)=>{let x=sat((t-a)/(b-a));return x*x*(3-2*x)};
 const phase=Math.floor(t*4)%3;
 function at(x,y,k,r,f){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);f();g.restore()}
 function show(a,f){if(a<=0)return;g.save();g.globalAlpha*=sat(a);f();g.restore()}
 function L(p,w=6,fill=null,u=1,col=ink){
  if(u<=0)return;
  const key=w+' '+p;let ob=cache.get(key);
  if(!ob){
   const pts=[];
   for(let i=0;i<p.length;i+=2){
    if(i){const n=Math.ceil(Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])/24);
     for(let j=1;j<n;j++)pts.push([mix(p[i-2],p[i],j/n),mix(p[i-1],p[i+1],j/n)])}
    pts.push([p[i],p[i+1]]);
   }
   const st=Ink.prepare(pts,{w,seed:Math.floor((p[0]+p[1]*37+p.length)*139),closed:p[0]===p.at(-2)&&p[1]===p.at(-1)});
   ob={st,paths:[]};if(cache.size>4500)cache.clear();cache.set(key,ob);
  }
  if(fill){g.fillStyle=fill;g.beginPath();for(let p of ob.st.D)g.lineTo(...p);g.fill()}
  let d=u<1?new Path2D(Ink.outline(ob.st,u,phase,.23)):ob.paths[phase]??=new Path2D(Ink.outline(ob.st,1,phase,.23));
  g.fillStyle=col;g.fill(d)
 }
 function oval(x,y,a,b=a,w=5,fill=paper){
  const p=[];for(let i=0;i<32;i++)p.push(x+a*Math.cos(i*Math.PI/16),y+b*Math.sin(i*Math.PI/16));L([...p,p[0],p[1]],w,fill)
 }
 function txt(s,x,y,size,limit=1550){
  g.textAlign='center';g.textBaseline='middle';g.font=size+'px FieldFell';g.fillStyle=ink;g.fillText(s,x,y,limit)
 }
 function dot(x,y,start,r=25,k=1){
  if(k<=0)return;
  const list=[];Paint.splatEls(Paint.splatFor(173,r,{nSpk:0,nSat:0,drip:0}),0,0,Math.max(0,t-start),0,0,0,list,[]);
  const d=list[0]?.match(/ d="([^"]+)"/)?.[1];if(!d)return;
  at(x,y,k,0,()=>{g.fillStyle=red;g.fill(new Path2D(d))})
 }
 function flight(x,y,X,Y,a,b,r=24){
  const p=E(a,b);dot(mix(x,X,p),mix(y,Y,p)-100*Math.sin(p*Math.PI),a-1,r,1-.25*Math.sin(p*Math.PI))
 }
 function pin(name,x,y,w){
  at(x,y,1,-.015,()=>{
   L([-w/2,-52,w/2,-53,w/2-6,54,-w/2-3,55,-w/2,-52],3,white);
   L([-w/2+11,64,w/2-24,62],3);txt(name,0,6,78,w-54)
  })
 }
 function tread(x,y,k,side){
  at(x,y,k,side*.12,()=>{
   g.scale(side,1);
   L([-29,-4,-38,-47,-30,-80,-8,-95,15,-92,33,-68,32,-34,20,-5,16,17,-26,17,-29,-4],5,ink);
   L([-26,32,18,32,21,63,6,79,-18,75,-27,60,-26,32],5,ink);
   for(let j=0;j<4;j++)L([-28,-60+18*j,-6,-50+18*j,23,-61+18*j],4,null,1,paper);
   L([-22,46,15,46],4,null,1,paper);
  })
 }
 function grass(x,y,k=1){at(x,y,k,0,()=>{
  L([-31,-39,-12,-25,0,0,6,-31,18,-55],4);L([14,-7,32,-30,43,-31],4);
  L([-46,6,39,7],3)
 })}
 function road(){
  const zoom=E(142.68,144.56),wide=E(148,150.3),scale=1+.55*zoom;
  at(960,430-30*zoom,scale,0,()=>{
   const span=165+wide*220;
   for(let side of [-1,1]){
    at(side*span,0,1,0,()=>{
     g.scale(side,1);
     L([-41,-324,-7,-136,14,-21,51,171,91,337],5,null,.34+.66*E(129.46,131.85));
     for(let i=0;i<4;i++){
      let x=-41+36*i,y=-290+i*175;
      show(.4+.6*E(130+i*.4,131+i*.4),()=>at(x,y,1,0,()=>{
       L([-5,10,-13,-100,2,-106,10,8,-5,10],5,white);L([-12,-76,5,-80],4)
      }))
     }
     for(let i=0;i<8;i++){let x=120+(i*207)%492;show(1-(side===1?E(136.24,137.03)*(1-E(142.59,143.35)):0),()=>grass(x,-311+i*88,.62+i%3*.25))}
    })
   }
   for(let j=0;j<6;j++){
    const side=j%2?1:-1,when=138.88+j*1.21;
    show(E(when,when+.24),()=>tread(side*53,260-j*106,.52,side));
   }
  })
  show(1-E(142.4,143.18),()=>{
   pin('Huambo',360,177,375);
   show(E(135.4,136.52),()=>txt('1997',364,322,97));
   flight(203,128,510,314,135.6,136.37)
  });
  // Empty kit laid out next to the lane. The actual walk is told by the footprints.
  show(E(136.92,137.75)*(1-E(142.52,143.12)),()=>at(1490,359,1,0,()=>{
   L([-105,-179,-62,-218,56,-223,113,-185,109,-143,-112,-141,-105,-179],7,paper);
   L([-112,-144,-107,-20,-86,14,-5,35,85,17,110,-22,112,-146,-112,-144],6,white);
   L([-84,-81,-47,-118],5);L([-82,-50,-19,-119],3);
   for(let x of [-90,93])oval(x,-166,7,7,4,ink);
   show(E(138.47,139.14),()=>at(0,197,1,0,()=>{
    L([-160,-33,-89,-101,-83,-137,-45,-144,-13,-109,15,-111,48,-143,86,-133,92,-99,162,-36,135,151,-132,151,-160,-33],7,white);
    L([-140,46,145,48,143,82,-136,80,-140,46],6,paper);
    L([-95,-88,-40,-48,44,-48,99,-91],6);
    for(let i=0;i<5;i++)L([-120+13*i,89,-127+13*i,127],3)
   }))
  }));
  const n=E(143.13,143.6)*(1-E(149.55,150.23));
  dot(674-258*wide,568,143.13,26,n)
 }
 function bag(){
  L([-23,-102,-19,-126,14,-128,23,-100],7);
  L([-69,27,-64,-74,-42,-103,19,-109,52,-96,65,-67,68,19,51,35,-42,34,-69,27],6,white);
  L([-44,17,-44,-26,-28,-36,32,-38,46,-21,45,19,-44,17],5,paper);
  L([-64,-55,-42,-76,27,-80,57,-67],4);
  for(let i=0;i<5;i++)L([43-i*5,-95,53-i*5,-82],3)
 }
 function desk(j){
  let lift=E(158.25+j*.39,158.99+j*.39),back=E(162.07+j*.09,162.48+j*.09),out=E(163+j*.13,163.5+j*.13);
  L([-219,152,198,151],4);
  for(let x of [-160,118])L([x,-54,x+36,-54,x+31,145,x+5,145,x,-54],6,paper);
  L([-166,-115,144,-115,192,-54,-191,-54,-166,-115],7,white);
  L([-191,-54,-188,-22,191,-22,192,-54],7,paper);
  for(let i=0;i<6;i++)L([139-i*11,-49,147-i*11,-27],3);
  L([-98,-101,-24,-112,1,-102,66,-110,97,-81,2,-69,-92,-74,-98,-101],4,white);
  L([1,-101,3,-72],4);L([109,-82,151,-72],8);
  at(0,26*(lift-back+out),1,0,()=>{
   for(let x of [-96,70])L([x,-29,x-2,136,x+17,135,x+27,-29],6,paper);
   L([-111,60,-90,37,82,37,100,60,-111,60],6,white);
   L([-108,-65,99,-68,103,7,-109,8,-108,-65],6,white);L([-87,-44,76,-45],3);
   show((1-lift+back-out)*E(150.86+j*.18,151.36+j*.18),()=>at(0,18-138*(lift-back+out),1,-.06,bag))
  })
 }
 function classroom(){
  const today=E(164.59,165.22);
  for(let j=0;j<3;j++)at(480+j*463,576,1,.004*(j-1),()=>desk(j));
  const note=E(151.90,152.42)*(1-today);
  show(note,()=>pin('José Cassoma Calei',896,178,775));
  show(today,()=>pin('Diana',896,178,368));
  at(1524,197,1,0,()=>{
   oval(0,0,106);oval(0,0,90,90,3);
   for(let i=0;i<12;i++)at(0,0,1,i*Math.PI/6,()=>L([0,-78,0,-64],5));
   const turn=E(157.8,161.5)+E(162.23,164.56);
   at(0,0,1,.65+turn*.55,()=>L([0,3,0,-48],9));
   at(0,0,1,-.83+turn*Math.PI*2,()=>L([0,6,0,-70],5));
   oval(0,0,7,7,4,ink)
  });
  if(t<151.9)dot(1524,196,150.4,20);
  else if(t<152.42)flight(1524,196,542,127,151.90,152.42);
  else if(t<158.8)flight(542,127,1524,196,157.91,158.8);
  else flight(1524,196,738,128,164.64,165.32)
 }
 function tractor(p){
  L([-145,-52,-143,-154,-90,-153,-94,-72,32,-72,29,-153,141,-154,156,-40,-145,-52],6,paper);
  L([-144,-152,-138,-256,10,-257,29,-76,-32,-75,-35,-155,-144,-152],6,white);
  L([-125,-168,-125,-236,-55,-238,-49,-167,-125,-168],5);
  L([-32,-236,-6,-238,7,-168,-28,-171,-32,-236],5);
  L([-158,-256,-160,-274,23,-276,35,-259,-158,-256],6,paper);
  L([75,-155,76,-231,91,-230,94,-155],5,paper);
  for(let i=0;i<5;i++)L([102+8*i,-130,102+8*i,-87],4);
  for(let [x,r] of [[-90,81],[109,49]]){
   at(x,-r,1,p*79/r,()=>{
    oval(0,0,r,r,8,ink);oval(0,0,r*.66,r*.66,5,white);oval(0,0,r*.32,r*.32,5);
    for(let j=0;j<14;j++)at(0,0,1,j*Math.PI/7,()=>L([r*.78,-6,r*.97,6],4,null,1,paper))
   })
  }
 }
 function farm(){
  pin('Serhii Tsvetkov',602,147,650);
  show(E(361.38,362.21),()=>txt('Ukraine',1448,156,82));
  const p=E(367.96,369.1);
  L([315,338,1610,338,1757,673,166,673,315,338],7,white);
  for(let j=0;j<24;j++){
   let x=340+54*j;
   show(j<12?1:1-p*.93,()=>L([x,358,x+(x-960)*.196,649],5,null,E(358.32+j*.159,359.08+j*.159)))
  }
  L([960,338,960,675],6,null,p);
  show(E(364.8,365.7),()=>{oval(1325,512,108,124,3,white);txt('?',1325,523,185)});
  show(E(369.35,370.43),()=>txt('3,500 ha',960,752,81));
  flight(292,89,961,338,367.89,368.7)
 }
 function firstday(){
  const p=E(371.22,372.97),q=E(375.14,377.79),x=579+243*p+48*q;
  L([178,648,770,646,1234,648,1783,641],6);
  for(let j=0;j<7;j++)grass(1162+j*99,638-(j%3)*14,.64+j%2*.28);
  at(x,645,1.66,0,()=>tractor((x-579)/131));
  show(E(373.1,373.8),()=>{for(let j=0;j<3;j++)L([1143,312+j*49,1221,294+j*74],6)});
  dot(1148,647,371.24,23)
 }
 function shade(){
  // This is a key to a symbol, never a map of a suspected or cleared area.
  const open=E(383.24,385.3);
  at(885,427,1,-.04,()=>{
   L([-480,-307,-160,-275,153,-309,478,-273,478,277,153,243,-160,269,-480,236,-480,-307],7,white);
   L([-160,-275,-160,269],4);L([153,-309,153,243],4);
   for(let j=0;j<27;j++)L([-465+33*j,-135+Math.sin(j*.3)*66,-413+33*j,113+Math.sin(j*.4)*52],6,null,E(380.35+j*.064,380.93+j*.064));
   L([-432,-222,-276,-205,-199,-206],5);L([-432,-198,-303,-185],4)
  });
  at(1339-370*open,443-42*open,.75+.27*open,0,()=>{
   L([109,111,146,84,308,231,269,275,109,111],8,paper);oval(0,0,184,184,11,white);oval(0,0,162,162,4);
   txt('?',0,17,263);dot(160,149,378,20)
  })
 }
 function flower(){
  L([0,0,6,-93,-7,-234],8);
  L([4,-95,-88,-169,-27,-159,4,-95],5,paper);L([4,-61,93,-132,37,-121,4,-61],5,paper);
  at(-7,-234,1,0,()=>{
   for(let k=0;k<16;k++)at(0,0,1,k*Math.PI/8,()=>L([-16,-34,-20,-79,0,-112,19,-87,15,-32,-16,-34],4,white));
   oval(0,0,54,54,5,ink);
   for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)if(i*i+j*j<13)oval(12*i,12*j,2,2,2,white)
  })
 }
 function plots(){
  const opened=E(393.13,394.31),grow=E(394.57,396.9),exam=E(397,399.42);
  at(960-286*grow,419,1-.215*grow,-.023,()=>{
   L([-710,-344,682,-339,719,329,-697,349,-710,-344],6,white);
   for(let i=0;i<18;i++){
    const p=E(390.88+i*.082,391.23+i*.082);
    if(p>0)at(-536+i%6*213,-175+Math.floor(i/6)*175,p,0,()=>{
     L([-88,-63,84,-64,92,65,-84,66,-88,-63],6,paper);
     for(let j=0;j<4;j++)L([-55+35*j,-44,-39+35*j,45],5,null,opened);
    })
   }
   show(1-E(390.67,391.15),()=>{for(let y of [-186,-93,0,93,186]){L([-345,y,340-(y===186?255:0),y],4);L([-345,y+28,139,y+28],3)}});
  });
  show(grow,()=>at(1513,679,1.31*grow,.035*Math.sin(t*2),flower));
  show(E(396.17,396.91),()=>at(1691,678,.95,.08+.04*Math.sin(t*2.1),()=>{
   for(let i=0;i<3;i++)at(i*28,0,.88+i%2*.14,.21*i-.11,()=>{
    L([0,0,0,-285],6);
    for(let j=0;j<8;j++)for(let side of [-1,1])at(12*side,-170-j*17,1,-.7*side,()=>oval(0,0,7,17,3,white));
    for(let j=-1;j<=1;j++)L([j*12,-276,j*23,-338],3)
   })
  }));
  show(exam,()=>at(1260,655,exam,-.18,()=>{
   L([-102,-107,109,-104,108,103,-102,102,-102,-107],6,white);
   L([-47,-65,45,-65],5);L([-50,-40,17,-40],4);L([-47,15,-13,49,56,-25],10)
  }));
  flight(294-150*grow,124+59*grow,1172,593,397.12,398.32)
 }
 function elsewhere(){
  const a=E(403.7,405.1);
  L([303,657,853,647,1485,650],6);
  for(let i=0;i<6;i++)grass(488+i*145,645,.9);
  at(977,652,1.3,0,()=>flower());
  at(1284,642,1,0,()=>{L([-8,0,-12,-411,11,-414,9,0],7,paper);
   L([-151,-173,0,-436,154,-174,-151,-173],10,white);
   txt('!',0,-252,148)
  });
  dot(1284,563,403.7,24,a)
 }
 g.save();g.beginPath();g.rect(0,0,1920,817);g.clip();
 const seq=mode==='school'?[[129.46,road],[150.52,classroom]]:[[357.427,farm],[371.207,firstday],[378.047,shade],[388.627,plots],[403.707,elsewhere]];
 seq.forEach(([s,fn],i)=>{
  let n=seq[i+1]?.[0]??Infinity;
  if(t<s-.32||t>=n+.32)return;
  let z=(i?1-E(s-.32,s+.32):0)-(isFinite(n)?E(n-.32,n+.32):0);
  at(0,860*z,1,0,fn)
 });
 g.restore()
}
