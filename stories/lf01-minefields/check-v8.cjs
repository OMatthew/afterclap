// Check the actual compressed file and caption sidecar. Never burn sample captions into the master.
const {createCanvas,ImageData}=require('@napi-rs/canvas');
const {spawn}=require('node:child_process'), {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const base=path.join(os.homedir(),'Movies/Afterclap/work/lf01-minefields');
const dir=path.resolve(base,process.argv[2]),out=path.resolve(base,process.argv[3]);
assert.equal(path.dirname(dir),base);assert.equal(path.dirname(out),base);
const input=ext=>path.join(dir,'Minefields-v8.'+ext);
const {cuts,fps,frames,outputs}=require(path.join(dir,'manifest.json'));
for(const [n,hash] of Object.entries(outputs))assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(path.join(dir,n))).digest('hex'),hash);
const seconds=x=>x.split(/[:,]/).map(Number).reduce((a,b,i)=>i===3?a+b/1000:a*60+b,0);
const subs=fs.readFileSync(input('srt'),'utf8').trim().split(/\n\n/).map(s=>{
 const [,ts,...lines]=s.split('\n'),[a,b]=ts.split(' --> ').map(seconds);
 return {a,b,lines};
});
const norm=s=>s.replace(/’/g,"'").replace(/\s+/g,' ').trim();
const body=fs.readFileSync(path.join(__dirname,'review/script-v8.txt'),'utf8').split('\n').slice(2).map(s=>s.startsWith('[[Archive')?'Unfortunately, as it is now drafted, I cannot in good conscience add America’s name to that treaty.':s.startsWith('[[')?'':s).join(' ');
const captions=norm(subs.flatMap(s=>s.lines).join(' '));
assert.equal(captions,norm(body));
assert(subs.every((s,i)=>s.a<s.b&&(!i||s.a>=subs[i-1].b)&&s.lines.length<=2&&s.lines.every(l=>l.length<=41)));
console.log(captions.split(' ').length,'words',subs.length,'cues',cuts.length,'scenes');
async function run(){
 fs.mkdirSync(out);
 const cp=spawn('ffmpeg',['-v','error','-xerror','-threads','3','-i',input('mp4'),'-vf','select=not(mod(n\\,6)),scale=390:220:flags=lanczos','-fps_mode','passthrough','-an','-pix_fmt','rgba','-f','rawvideo','-'],{stdio:['ignore','pipe','inherit']});
 const done=once(cp,'close'),n=390*220*4,pixels=Buffer.alloc(n),canvas=createCanvas(390,220),ctx=canvas.getContext('2d');
 const grid=createCanvas(1200,Math.ceil(cuts.length/3)*79),g=grid.getContext('2d');
 const red=[],seen=new Set(),samples=[.5,3.75,12.75,18.75,23,73.75,75.75,152.75,179,182,224,293,298,300,303,307,310.5,359,379,394,414,419,496.5,498.75];
 let i=0,k=0;
 for await(const buf of cp.stdout){
  for(let a=0;a<buf.length;){
   const m=Math.min(n-k,buf.length-a);buf.copy(pixels,k,a,a+m);k+=m;a+=m;
   if(k!==n)continue;k=0;
   const t=i*6/fps;let l=390,r=-1,top=220,bottom=-1;
   for(let j=0;j<n;j+=4){
    if(pixels[j]-pixels[j+1]<60||pixels[j]-pixels[j+2]<74)continue;
    const x=j/4%390,y=Math.floor(j/1560);
    l=Math.min(l,x);r=Math.max(r,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   }
   red.push([t,...(r>=0?[l,top,r,bottom]:[])]);
   ctx.putImageData(new ImageData(new Uint8ClampedArray(pixels),390,220),0,0);
   const idx=cuts.findIndex(c=>c.a>t-.5&&c.a<=t+.5);
   if(idx>=0){
    const col=Math.floor((t-cuts[idx].a+.5)*4);
    g.drawImage(canvas,idx%3*400+col*99,Math.floor(idx/3)*79,98,55);
    g.font='13px Arial';g.fillText(cuts[idx].id+'  '+cuts[idx].a.toFixed(2),idx%3*400,Math.floor(idx/3)*79+70);
   }
   const sub=subs.find(s=>s.a<=t&&t<s.b);
   if(sub){
    ctx.font='600 14px Arial';ctx.textAlign='center';
    sub.lines.forEach((line,j)=>{
     const w=ctx.measureText(line).width,y=205-(sub.lines.length-1-j)*17;
     assert(w<=378,line);
     ctx.fillStyle='#242221';ctx.fillRect(191-w/2,y-13,w+8,17);
     ctx.fillStyle='white';ctx.fillText(line,195,y);
    });
    seen.add(sub);
   }
   if(samples.includes(t))fs.writeFileSync(path.join(out,t+'.jpg'),canvas.toBuffer('image/jpeg',94));
   i++;
  }
 }
 assert.equal((await done)[0],0);assert.equal(seen.size,subs.length);assert.equal(i,Math.ceil(frames/6));
 fs.writeFileSync(path.join(out,'red.json'),JSON.stringify(red));
 fs.writeFileSync(path.join(out,'moves.jpg'),grid.toBuffer('image/jpeg',92));
 console.log(i,'quarter-second samples, red locations',red.filter(p=>p.length>1).length);
}
run().catch(e=>{console.error(e);process.exitCode=1});
