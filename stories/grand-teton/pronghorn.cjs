'use strict';
const {Path2D} = require('@napi-rs/canvas');
const Ink = require('../../engine/ink.js');
const black = '#1C1815', white = '#f6f1e5';
const mix = (a,b,t) => a + (b-a)*t;
const point = (a,b,t) => [mix(a[0],b[0],t),mix(a[1],b[1],t)];

// Elbow/stifle, carpus/hock, fetlock, toe angle. Relative to the
// ground so the cannon can pivot over the planted hoof during stance.
const fore = [
  [139,-139,199,-112,257,-83,-.92],
  [116,-132,154,-78,184,-18,0],
  [83,-121,93,-72,91,-18,0],
  [61,-134,34,-83,-3,-30,.71],
  [68,-145,46,-94,-15,-75,1.22],
  [90,-151,123,-102,65,-78,1.4],
  [122,-157,175,-124,123,-91,1.18],
  [141,-155,204,-140,215,-82,.1]
];
const hind = [
  [-153,-158,-222,-143,-282,-116,1.17],
  [-111,-145,-179,-133,-235,-102,1.22],
  [-65,-138,-122,-102,-163,-54,.97],
  [-55,-146,-90,-93,-60,-44,.3],
  [-61,-145,-97,-88,-32,-38,-.3],
  [-70,-129,-113,-76,-79,-18,0],
  [-101,-120,-158,-75,-170,-18,0],
  [-135,-136,-199,-104,-245,-57,.87]
];
function stride(keys,cycle) {
  const f = 8*(cycle-Math.floor(cycle)), i = Math.floor(f), t=f-i;
  return keys[i].map((a,j) => {
    const b=keys[(i+1)%8][j], m=(b-keys[(i+7)%8][j])/2, n=(keys[(i+2)%8][j]-a)/2;
    return a + t*(m+t*(3*(b-a)-2*m-n+t*(2*(a-b)+m+n)));
  });
}

module.exports = function pronghorn(g,{pose='stand',cycle=0,duck=0}={}) {
  const run=pose==='run', d=pose==='duck'?Math.max(0,Math.min(duck,1)):0;
  const phase=2*Math.PI*(cycle-Math.floor(cycle));
  // Two small lifts of the shoulders per crawl. Fade them out as the
  // animal stands up. Phase zero is the original planted crouch.
  const lift=d*d*Math.sin(phase)**2;
  const bob=run ? 10-14*Math.cos(2*phase) : 83*d-6*lift;
  const head=[189+48*d+(run?32:0)+6*lift,-287+226*d+(run?53+bob*.67:0)-3*lift];
  const angle=.075*d+(run?-.19+.05*Math.sin(phase):0);
  const atHead=(x,y)=>[head[0]+x*Math.cos(angle)-y*Math.sin(angle),head[1]+x*Math.sin(angle)+y*Math.cos(angle)];
  let seed=3120;
  g.save();
  // A fine nib for the short strokes. Use the same spline for opaque
  // paper cutouts and ink contours, leaving the joins open at the joints.
  function wash(p,color=white) {
    const path=Ink.prepare(p,{w:1,seed:4}).D;
    g.beginPath();
    for(const v of path) g.lineTo(...v);
    g.closePath(); g.fillStyle=color; g.fill();
  }
  function pen(p,w=4,color=black) {
    const path=Ink.prepare(p.map(([x,y])=>[x*2,y*2]),{w:w*2,seed:seed++});
    g.save();g.scale(.5,.5);g.fillStyle=color;g.fill(new Path2D(Ink.outline(path)));g.restore();
  }
  function shape(p,color=white,w=4) {
    const loop=[...p,p[0]];
    wash(loop,color);pen(loop,w);
  }
  function joint(a,b,t,r) {
    const [x,y]=point(a,b,t), len=Math.hypot(a[0]-b[0],a[1]-b[1])||1;
    return [x+r*(b[1]-a[1])/len,y-r*(b[0]-a[0])/len];
  }
  function leg(front,far) {
    const start=front?[106,-179+bob]:[-116,-181+bob];
    const still=front?(far?[84,-130,73,-79,55,-18,0]:[89,-132,110,-80,109,-18,0]):
      (far?[-78,-137,-104,-81,-79,-18,0]:[-91,-132,-143,-81,-151,-18,0]);
    // Pull back on a folded foreleg while the opposite hind hoof
    // pushes. Only the returning pair leaves the ground.
    const reach=front?[74,-62,146,-14,89,-15,1.73]:[-64,-66,-127,-64,-137,-18,0];
    const push=front?[63,-65,108,-12,48,-14,1.73]:[-74,-56,-147,-58,-193,-19,.28];
    const side=front!==far?1:-1;
    const contact=(1-side*Math.cos(phase))*.5;
    const swing=Math.max(0,-side*Math.sin(phase))**2;
    const flex=front?[7,-7,10,-15,12,-14,.28]:[8,-5,4,-5,9,-17,.36];
    const bent=reach.map((x,i)=>mix(x,push[i],contact)+flex[i]*swing);
    const v=run?stride(front?fore:hind,cycle+(far?.102:0)):still.map((x,i)=>mix(x,bent[i],d));
    const k=v.slice(0,2), h=v.slice(2,4), ankle=v.slice(4,6), rot=v[6];
    // Keep the toe (or heel at full reach) tangent to the ground.
    const sole=17*Math.cos(rot)+Math.max(17*Math.sin(rot),-5*Math.sin(rot));
    ankle[1]=Math.min(ankle[1],-sole-1);
    const tone=far?black:white;
    function shaft(a,b,profile) {
      const edge=sign=>profile.map(([t,r])=>joint(a,b,t,sign*r));
      const left=edge(1),right=edge(-1);
      wash([...left,...right.slice().reverse(),left[0]],tone);
      pen(left,4);pen(right,3.5);
    }
    g.save();g.translate(...ankle);g.rotate(rot);
    shape([[-5,-3],[-7,3],[-4,11],[-4,16],[14,16],[10,9],[5,4],[4,-3]],tone,3);
    wash([[-5,8],[9,7],[17,17],[-5,17],[-5,8]],black);
    pen([[6,10],[10,15]],1.6,white);
    g.restore();
    shaft(h,ankle,[[-.10,4],[0,7],[.17,5],[.72,3.5],[.94,5],[1.04,5]]);
    shaft(k,h,[[-.12,8],[0,14],[.22,12],[.78,6],[.99,7],[1.06,5]]);
    shaft(start,k,[[-.23,front?12:21],[.12,front?21:34],[.54,front?21:32],[.94,front?14:19],[1.07,11]]);
    if(!far) {
      pen([joint(k,h,.22,-6),joint(k,h,.43,-5),joint(k,h,.65,-3)],2.1);
      pen([joint(h,ankle,-.02,5),joint(h,ankle,.04,1)],2);
    }
  }
  leg(false,true);leg(true,true);

  const body=(x,y)=>[x,y+bob];
  const hip=body(-159,-204);
  const back=[hip,body(-140,-224),body(-112,-232),body(-41,-225),body(19,-226),body(66,-232)];
  const crest=atHead(-17,-23), throat=atHead(10,24), brisket=body(126,-145);
  const neck=[...back,joint(back.at(-1),crest,.39,-3),crest,throat,joint(throat,brisket,.53,-4),brisket];
  const belly=[brisket,body(99,-127),body(45,-122),body(-4,-126),body(-66,-140),body(-113,-131),body(-152,-149),body(-161,-178),hip];
  const tail=[body(-143,-216),body(-168,-222),body(-191,-207),body(-198,-204),body(-182,-197),body(-157,-195)];
  shape(tail,white,4);
  pen([body(-183,-206),body(-166,-211)],2.3);
  wash([...neck,...belly.slice(1)]);
  pen(neck,5.1);pen(belly,4.9);
  leg(false,false);leg(true,false);
  // Cover the near limb roots with a second pass of the flank.
  const flank=[body(-159,-199),body(-147,-217),body(-88,-221),body(71,-220),body(112,-202),body(118,-168),body(87,-148),body(15,-143),body(-68,-154),body(-127,-157),body(-154,-167)];
  wash(flank);
  const line=(pts,w)=>pen(pts.map(([x,y])=>body(x,y)),w);
  line([[-158,-209],[-142,-219],[-114,-211],[-104,-198],[-111,-179],[-136,-160]],3.1);
  line([[-115,-214],[-99,-206],[-96,-195]],2.2);
  line([[-75,-180],[-59,-168],[-49,-147]],2.8);
  line([[-52,-156],[-23,-152],[31,-148],[59,-154]],2.7);
  line([[86,-210],[73,-188],[76,-160]],3.2);
  line([[64,-177],[66,-160]],1.9);
  for(const [x,len] of [[-42,6],[-35,8],[-27,10],[-18,12],[-6,8],[4,11],[18,7],[40,7],[48,12],[55,14]]) {
    line([[x+len*.5,-155-len],[x,-155]],2);
  }
  for(let j=0;j<4;j++) line([[-99+j*7,-218+j*3],[-102+j*7,-213+j*5]],1.9);

  // Short mane and two white collars travel with the neck.
  const nape=back.at(-1);
  const band=(t,r)=>point(joint(nape,crest,t,-1),joint(brisket,throat,t,3),r);
  wash([nape,band(.37,-.05),band(.33,.05),band(.7,-.04),crest,band(.78,.1),band(.81,.05),band(.47,.14),band(.5,.09),band(.22,.13),nape],black);
  for(const t of [.34,.64]){
    pen([band(t+.07,.44),band(t,.61),band(t-.03,.83),band(t,1)],3.2);
    pen([band(t+.185,.56),band(t+.15,.75),band(t+.16,1)],2.9);
  }
  g.save();g.translate(...head);g.rotate(angle);
  // Far ear, paired recurved sheaths with a single forward prong each.
  shape([[5,-19],[-2,-41],[4,-57],[15,-45],[18,-25]],white,3.1);
  function horn(x,y,lean) {
    g.save();g.translate(x,y);g.rotate(lean);
    shape([[-8,-16],[-6,-45],[-10,-67],[-21,-83],[-29,-87],[-22,-89],[-6,-82],[5,-67],[8,-54],[21,-64],[17,-52],[9,-42],[10,-19]],black,2.6);
    pen([[-1,-36],[-1,-58],[-6,-72]],1.9,white);
    g.restore();
  }
  horn(23,0,.22);horn(-1,0,-.09);
  const face=[[-24,-12],[-9,-24],[21,-27],[36,-20],[54,1],[85,18],[91,25],[87,36],[77,41],[52,36],[32,33],[10,33],[-6,25]];
  wash(face);pen(face,4.6);
  shape([[-13,-10],[-31,-14],[-51,-28],[-62,-49],[-36,-45],[-19,-35],[-9,-20]],white,3.6);
  wash([[-15,-17],[-33,-23],[-54,-43],[-33,-34],[-15,-17]],black);
  pen([[-28,-27],[-23,-21]],2.1);
  wash([[-17,-9],[-1,-5],[4,10],[-6,27],[-20,34],[-15,24],[-24,28],[-19,13],[-19,7],[-17,-9]],black);
  wash([[27,-21],[38,-18],[54,0],[84,18],[92,23],[85,31],[74,29],[59,18],[49,15],[47,10],[27,-21]],black);
  pen([[80,22],[86,24]],2,white);
  pen([[64,30],[78,34],[86,33]],2.6);
  pen([[6,-9],[16,-14],[26,-13]],2.1);
  pen([[6,-2],[14,-6],[23,-5],[29,0]],3.8);
  g.fillStyle=black;g.fill(new Path2D(Ink.blob(18,0,7.4,7.1,887)));
  g.fillStyle=white;g.fill(new Path2D(Ink.blob(20,-2,2.3,2.3,23)));
  pen([[13,10],[20,11],[26,8]],1.9);
  pen([[35,16],[42,21]],2);
  g.restore();g.restore();
};
