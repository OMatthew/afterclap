const {setup,cuts,base}=require('./picture-v13.cjs'),{createCanvas}=require('@napi-rs/canvas'),path=require('path'),fs=require('fs');
(async()=>{
 const out=path.resolve(base,process.argv[2]);if(path.dirname(out)!==base)throw Error('new directory');fs.mkdirSync(out);
 const draw=await setup(.25);
 for(const [n,ts] of [
 ['voice',[.1,4.5,40,42,45.5,90,130,135,143,151,159,188,218,233,244,275,297,341,348,410,450,479,491,497]],
 ['change',cuts.flatMap(c=>[c.a-.25,c.a,c.a+.25]).filter(t=>t>=0)]
 ]){
  const w=n==='voice'?390:182,h=Math.round(w*9/16),cols=n==='voice'?3:9;
  const grid=createCanvas(cols*w,Math.ceil(ts.length/cols)*(h+16)),g=grid.getContext('2d');
  for(let i=0;i<ts.length;i++){let x=i%cols*w,y=Math.floor(i/cols)*(h+16);g.drawImage(draw(ts[i]),x,y,w,h);g.fillStyle='black';g.fillRect(x,y+h,w,16);g.fillStyle='white';g.font='12px Arial';g.fillText(ts[i].toFixed(2),x+3,y+h+12)}
  fs.writeFileSync(path.join(out,n+'.jpg'),grid.toBuffer('image/jpeg',92));
 }
})().catch(e=>{console.error(e);process.exitCode=1});
