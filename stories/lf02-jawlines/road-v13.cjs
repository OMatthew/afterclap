// A road with two constituencies. All motion is a function of narration time.
module.exports = function road(g,t) {
  const I='#201e1b', P='#faf5e9', {sin,cos,PI}=Math
  let seed=145
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647
  const ease=(a,b)=>{let s=Math.max(0,Math.min(1,(t-a)/(b-a)));return s*s*(3-2*s)}
  function at(x,y,s,f,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()}
  function finish(c,w){if(c){g.fillStyle=c;g.fill()}if(w){g.strokeStyle=I;g.lineWidth=w;g.stroke()}}
  function line(a,w=3,c=null){
    g.beginPath();g.moveTo(a[0],a[1])
    for(let i=2;i<a.length;i+=2){
      let x=a[i-2],y=a[i-1],u=a[i],v=a[i+1]
      let k=.009*sin(7*x+u+v)
      g.quadraticCurveTo((x+u)/2+(v-y)*k,(y+v)/2-(u-x)*k,u,v)
    }
    if(a.length===4&&c===P){g.strokeStyle=P;g.lineWidth=w;g.stroke();return}if(c)g.closePath();finish(c,w)
  }
  function box(x,y,w,h,c=P,l=4){line([x,y,x+w,y-1,x+w+1,y+h,x-1,y+h],l,c)}
  function oval(x,y,r,h=r,c=P,w=4,a=0){g.beginPath();g.ellipse(x,y,r,h,a,0,2*PI);finish(c,w)}
  function hatch(x,y,w,h,d=8){for(let j=0;j<w;j+=d)line([x+j,y+1,x+j-6,y+h-1],1.9)}
  function steam(x,y,s){
    at(x,y,s,()=>{for(let j=0;j<3;j++){
      let a=[]
      for(let i=0;i<18;i++)a.push(j*16+sin(i*.42+t*4+j)*5-i*.9,-i*4)
      line(a,2+j*.4)
    }})
  }
  function pine(x,y,h){
    at(x,y,h/100,()=>{
      line([0,0,0,-95],5)
      let a=[0,-100]
      for(let d=1;d<=5;d++)a.push(6+d*4,-93+d*16,2+d*2,-98+d*16)
      for(let d=5;d>=1;d--)a.push(-7-d*4,-94+d*16,-2-d*2,-98+d*16)
      line(a,1.8,I)
      for(let d=0;d<4;d++)line([-2-d*3,-78+d*17,1,-83+d*17,5+d*2,-79+d*17],2.4,P)
    })
  }
  function ridge(a){
    let edge=[]
    for(let i=0;i<a.length-2;i+=2){
      let n=Math.ceil((a[i+2]-a[i])/24)
      for(let j=0;j<n;j++){
        let x=a[i]+(a[i+2]-a[i])*j/n,y=a[i+1]+(a[i+3]-a[i+1])*j/n+rnd()*13
        edge.push(x,y)
      }
    }
    edge.push(...a.slice(-2));line(edge,3.3)
    for(let i=2;i<edge.length;i+=2)if(edge[i+1]>edge[i-1]){
      let x=edge[i],y=edge[i+1]
      for(let j=1;j<=3;j++){
        let h=12+55*rnd()
        line([x-j*5,y+5,x-j*5-h*.57,y+h],1.6)
      }
    }
  }
  function windowPane(x,y,w,h){
    box(x,y,w,h,I);box(x+4,y+4,w*.58,h*.62,P,1)
    line([x+w*.45,y,x+w*.45,y+h],3)
    line([x,y+h*.4,x+w,y+h*.4],3)
    line([x-5,y+h+4,x+w+5,y+h+3],4)
  }
  function school(){
    // Bell, waving pennon and clock above double doors
    box(-144,-154,316,154);hatch(68,-145,98,140,7)
    line([-174,-150,-5,-264,91,-150,193,-150,100,-264,-5,-264],5,I)
    for(let i=0;i<8;i++)line([i*12+1,-259,i*12+88,-157],2,P)
    line([-139,-155,-34,-258,74,-155,73,0,-139,0],5,P)
    line([-156,-150,-35,-270,91,-152,80,-148,-34,-251,-146,-145],4,P)
    box(-69,-316,72,80)
    line([-80,-314,-35,-368,10,-315],5,I)
    line([-34,-353,-34,-412],4)
    line([-33,-412,7,-407+sin(t*4)*6,43,-412,-30,-382],3,I)
    line([-55,-259,-51,-269,-48,-289,-41,-296,-39,-302,-29,-302,-26,-296,-19,-290,-17,-268,-10,-260],3,I)
    oval(-33,-254,5,4,I)
    oval(-34,-189,32)
    line([-35,-211,-34,-188,-51,-197],5)
    for(let x of [-117,10,91,134])windowPane(x,-123,29,78)
    box(-65,-115,62,114,I);line([-34,-109,-34,-3],2,P)
    for(let x of [-57,-27])box(x,-103,16,38,P,1)
    box(-78,-11,87,12);box(-86,1,102,12)
  }
  function cottage(){
    steam(69,-238,1.45)
    box(61,-241,40,110);box(55,-245,53,14)
    hatch(88,-227,12,70,6)
    box(-145,-135,290,135)
    hatch(41,-131,101,130)
    line([-167,-133,-53,-248,56,-133,165,-133,75,-247,-53,-248],5,I)
    for(let i=0;i<10;i++)line([-44+i*12,-242,55+i*11,-142],2,P)
    line([-142,-137,-53,-231,43,-137,44,1,-142,1],5,P)
    oval(-53,-158,16,17,I)
    for(let x of [-123,-9,76])windowPane(x,-108,36,61)
    box(-76,-103,53,103,I);box(-69,-92,38,28,P,2)
    oval(-34,-44,3,3,P,0)
    box(-83,-5,69,10)
  }
  function vote(){
    let show=ease(3.85,4.2)*(1-ease(7.75,8.1))
    if(!show)return
    at(933,512,show,()=>{
      // The second ballot comes in at the opposite angle.
      box(-149,-85,303,210)
      line([154,-85,209,-121,208,83,154,125],5,P)
      hatch(164,-82,40,162,6)
      line([-163,-85,-96,-143,220,-144,162,-85],6,P)
      line([-71,-112,116,-113],13)
      let a=t<5.88?4.03:6.06
      let drop=ease(a+.95,a+1.44)
      g.save();g.beginPath();g.rect(-260,-420,520,308);g.clip()
      at(22,-200-230*(1-ease(a,a+.41))+200*drop,1,()=>{
        box(-76,-99,152,205,P,5)
        box(-54,-76,109,111,P,4)
        let q=ease(a+.4,a+.6),p=ease(a+.56,a+.73)
        if(q)line([-53,-65,-53+100*q,-65+95*q],16)
        if(p)line([46,-77,46-106*p,-77+110*p],16)
      },a>5?.13:-.17)
      g.restore()
      box(-62,-68,125,71)
      line([-60,-65,2,-19,62,-65],5)
      let n=t>6.75?2:t>4.71?1:0
      for(let j=0;j<n;j++){
        let x=-73+j*145
        at(x,65,1,()=>{
          oval(0,0,55,55,P,7)
          line([-25,-27,23,26],13);line([-27,25,25,-26],13)
        },j?.16:-.07)
      }
    })
  }
  function child(x,y,k,j){
    let step=sin(12*t+2*j),d=step*19
    at(x,y-3*Math.abs(step),k,()=>{
      oval(0,3,39,4,I,1)
      for(let dir of [-1,1]){
        let z=d*dir
        line([dir*6,-49,z*.58+7,-24,z,-4,z+10,-4],11)
      }
      line([-17,-94,13,-92,27,-45,-24,-43],5,j?P:I)
      box(-34,-86,22,41,j?I:P)
      line([-31,-75,-19,-74],2,j?P:I)
      line([1,-80,7-d*.55,-58,14-d,-54],8)
      oval(3,-113,25,26,P,4)
      line([22,-119,33,-110,24,-108],3,P)
      oval(15,-111,2.5,3,I,1)
      line([-21,-100,-14,-85,17,-89,22,-98,-21,-98,-56,-92+sin(t*9)*5,-44,-86,-53,-78,-16,-89],4,j?I:P)
      oval(-2,-139,27,16,j?P:I,4)
      oval(-14,-157,8,8,I)
      box(-29,-137,58,13,P,3);hatch(-22,-137,46,12)
    })
  }
  function valley(){
    let zoom=ease(9.53,10.53)
    at(960-332*zoom,425-69*zoom,1+.4*zoom,()=>{
      g.translate(-960,-425)
      ridge([148,285,305,138,361,176,442,106,630,272,742,208,969,361,1200,180,1320,231,1525,129,1612,199,1673,157,1781,273])
      ridge([151,346,392,255,547,323,629,304,831,422,1076,320,1187,357,1411,284,1544,357,1763,289])
      for(let i=0;i<49;i++){
        let x=162+i*33
        pine(x,432+67*sin((x-385)/319)+rnd()*16,31+rnd()*66)
      }
      for(let i=0;i<7;i++){
        let x=155+i*53
        pine(x,604-i*8,190+rnd()*103)
        pine(1752-i*42,526+i*4,124+rnd()*143)
      }
      line([136,596,304,556,576,534,810,509,1044,514,1345,471,1561,492,1762,555],4)
      for(let i=0;i<130;i++){
        let x=153+1599*rnd(),y=548+208*rnd()
        line([x,y,x+6+27*rnd(),y-1],2)
        if(i%5===0)line([x-6,y-8,x,y,x+4,y-12],2)
      }
      for(let j=0;j<4;j++){
        let x=747+60*j+13*t,y=150+sin(j*5+t)*20,d=8*sin(j+5*t)
        line([x-18,y-d,x-6,y-3,x,y+6,x+8,y-3,x+18,y-d],3)
      }
      const ry=u=>723-187*u+31*sin(2*PI*u)
      const rx=u=>175+1268*u
      let plan=ease(1.9,3.83),built=ease(8.12,9.53)
      g.setLineDash([16,17])
      let route=(u,h)=>Array.from({length:55},(_,i)=>{
        let a=i*u/54
        return [rx(a),ry(a)+(62-38*a)*h]
      }).flat()
      if(plan)line(route(plan,0),5)
      g.setLineDash([])
      if(built){
        line([...route(built,-1),...route(built,1).reduce((a,v,i,b)=>i%2?[b[i-1],v,...a]:a,[])],5,P)
        for(let i=0;i<built-.031;i+=.058){
          line([rx(i),ry(i),rx(i+.03),ry(i+.03)],5)
          let y=ry(i)+62-38*i
          for(let j=0;j<5;j++)line([rx(i)+7*j,y-4*j,rx(i)+7*j+8,y-13-4*j],2)
        }
      }
      at(429,672,1.14,cottage)
      at(1479,514,1,school)
      for(let a=0;a<2;a++){
        let x=602+a*958,y=624-60*a
        line([x,y-33,x+165,y-53],8);line([x,y-11,x+165,y-31],7)
        for(let j=0;j<5;j++)box(x+38*j,y-49-j*4,11,62)
      }
      if(zoom>0){
        for(let j=0;j<2;j++){
          let u=.335+.132*(t-9.74)-j*.086
          child(rx(u),ry(u)-11+j*9,(.98-j*.13)*zoom,j)
        }
      }
    })
    vote()
    if(zoom>0){
      g.save();g.globalAlpha*=zoom
      seed=272
      for(let i=0;i<158;i++){
        let x=165+1580*rnd()+31*sin(t+i),y=71+(707*rnd()+t*(80+rnd()*80))%704
        if(i%9===0)for(let j=0;j<3;j++)at(x,y,1,()=>line([-8,0,8,0],2.3),j*PI/3)
        else oval(x,y,2+rnd()*2,3,P,1.7)
      }
      g.restore()
    }
  }
  function kitchen(){
    line([150,766,310,530,312,86,1602,86,1602,530,1776,766],5)
    line([308,530,1604,530],6)
    for(let i=0;i<10;i++){
      let x=324+i*139
      line([x,535,x+(x-960)*.3,765],2)
    }
    for(let x=329;x<1600;x+=55)line([x,91,x,519],1.35)
    // A familiar view through what used to be the wall.
    let hole=[671,535,689,455,660,431,703,417,684,348,731,307,710,273,774,281,793,202,865,222,885,179,968,201,1021,161,1030,222,1122,196,1114,246,1173,242,1159,315,1233,337,1214,382,1257,408,1216,437,1266,535]
    line(hole,6,P)
    line([684,447,807,338,906,401,1033,343,1215,407],3)
    for(let j=0;j<8;j++)pine(755+j*60,464,72+sin(j*3.3)*30)
    at(1021,458,.52,school)
    line([607,776,934,463,1043,463,1356,776],0,P)
    for(let d of [-1,1]){
      let a=982+54*d,b=981+377*d
      line([a,463,b,773],6)
      line([a+6*d,464,b+18*d,773],2)
      for(let i=0;i<25;i++)line([a+d*(20+12*i),472+12*i,a+d*(38+12*i),467+12*i],2)
    }
    for(let y of [484,523,586,690])line([986,y,986,y+(y-450)*.28],(y-450)*.085)
    // Cast-iron range and an agitated kettle
    box(261,465,347,239);hatch(270,473,332,217,7)
    for(let x of [283,548])box(x,704,28,32,I)
    box(295,525,279,147);box(327,560,217,88,I)
    line([345,539,521,539],10)
    box(239,447,393,34,I)
    for(let x=300;x<581;x+=67)oval(x,498,12,12,P,4)
    oval(420,364,63,76,null,12)
    line([364,411,319,341,291,343,312,357,338,426,370,439],5,P)
    line([337,434,361,369,382,350,463,350,491,379,506,431,484,448,353,447],6,P)
    hatch(456,382,31,51,5)
    oval(417,350,47,11);oval(417,332,11,9,I);steam(285,335,1.25)
    line([345,148,662,148],10)
    for(let x of [409,537,617]){
      line([x,143,x,225],12)
      if(x<600){oval(x,244,41,43,I);oval(x-3,243,30,31,P,1);oval(x,246,26,27,I,1)}
      else oval(x,247,20,34,I)
    }
    oval(1427,196,87,87,P,7);oval(1427,196,74,74)
    for(let j=0;j<12;j++)at(1427,196,1,()=>line([0,-57,0,-66],4),j*PI/6)
    line([1428,145,1427,197,1397,177],7)
    // Breakfast interrupted
    at(1381,298,1,()=>{
      line([62,184,13,218,-8,345,231,345,209,210,134,181],6,P)
      line([68,184,101,230,135,179,153,209,115,229,177,251,112,334,30,242,65,221,43,201],4,P)
      line([51,188,39,144,10,122,1,65,28,28,96,6,145,39,171,119,137,136,130,184,95,208],6,P)
      line([29,73,-26,113,21,119],5,P)
      line([104,21,130,60,121,96,141,80,146,110,162,102,171,63,193,55,160,42,171,22,125,27],5,I)
      oval(136,105,15,22)
      oval(46,76,17,21);oval(37,79,5,7,I)
      line([22,36,68,51],9);line([47,148,83,132],6)
      line([190,253,212,291,78,332,-23,272,9,235,81,269,142,234],5,P)
      for(let j=0;j<3;j++)line([164+24*j,0-j*11,154+20*j,19],5)
      let shake=3*sin(t*28)
      at(-49,217+shake,1,()=>{
        oval(54,1,30,24,P,6);oval(55,1,14,12)
        line([-53,-19,-36,26,-16,41,23,41,45,20,53,-19],5,P)
        oval(0,-19,53,10,I)
        oval(67,9,15,24);steam(-8,-47,.8)
      })
    })
    box(1281,659,411,106);box(1245,627,481,40,P,6)
    for(let j=0;j<10;j++)for(let i=0;i<2;i++)if((i+j)%2===0)box(1283+j*41,670+i*44,39,42,I,2)
    oval(1441,630,115,17);oval(1440,622,83,9,I)
    // A tiny touring car bearing down on the table
    let k=ease(14.54,17.64)
    at(946-23*k,543+176*k+3*sin(t*16),.3+1.02*k,()=>{
      for(let d of [-1,1]){box(88*d-17,-59,35,83,I);oval(91*d,-57,32,15)}
      line([-96,-45,-90,-93,-71,-103,-64,-157,-43,-170,44,-170,67,-160,76,-106,94,-87,95,-42],4,I)
      box(-56,-153,113,50,P,3)
      oval(29,-124,15,19);oval(20,-123,2,3,I);oval(33,-123,2,3,I)
      line([-65,-94,-89,-55,-62,-11,59,-11,91,-53,63,-95],5,P)
      box(-38,-76,76,56)
      for(let j=-28;j<35;j+=9)line([j,-69,j,-25],4)
      for(let d of [-1,1]){oval(68*d,-64,24,23);oval(68*d,-64,17,16)}
      box(-104,-18,208,12)
      if(t>16.25)for(let d of [-1,1])for(let j=0;j<3;j++)
        line([d*119,-79+j*18,d*(145+8*sin(t*16)),-96+j*32],4)
    })
  }
  g.save()
  g.beginPath();g.rect(124,64,1672,722);g.clip()
  g.lineJoin='round';g.lineCap='round'
  if(t<14.54)valley();else kitchen()
  g.restore()
}
