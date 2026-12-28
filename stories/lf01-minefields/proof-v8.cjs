const {setup,cuts,base,fps,frames}=require('./picture-v8.cjs');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
async function proof(){
 const out=path.resolve(base,process.argv[2]);
 if(path.dirname(out)!==base)throw Error('new folder name only');
 fs.mkdirSync(out);
 const draw=await setup();
 const save=(file,c)=>fs.writeFileSync(path.join(out,file+'.jpg'),c.toBuffer('image/jpeg',93));
 const pair=createCanvas(800,225),pg=pair.getContext('2d');
 for(const k of ['A','B']){
  const image=draw(0,k);save('cover-'+k,image);pg.drawImage(await loadImage(path.join(out,'cover-'+k+'.jpg')),k==='A'?0:400,0,400,225);
 }
 save('both',pair);
 const size=20;
 for(let j=0;j<cuts.length;j+=size){
  const c=createCanvas(1280,1000),g=c.getContext('2d');g.fillStyle='#555';g.fillRect(0,0,1280,1000);
  for(let i=0;i<size&&i+j<cuts.length;i++){
   const {id,a,b}=cuts[i+j],q=a+(b-a)*.68,x=(i%4)*320,y=Math.floor(i/4)*200;
   g.drawImage(await loadImage(draw(q).toBuffer('image/jpeg',96)),x,y,320,180);
   g.fillStyle='white';g.font='14px Arial';g.fillText(id+'   '+q.toFixed(2),x+8,y+196);
  }
  save('proof-'+j,c);
 }
 fs.writeFileSync(path.join(out,'timings.json'),JSON.stringify({fps,frames,cuts},null,2));
}
proof().catch(e=>{console.error(e);process.exitCode=1});
