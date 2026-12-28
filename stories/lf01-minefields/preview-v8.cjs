// Standalone timing proofs with simulated subtitles. Never use these as the final picture.
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const base=path.join(os.homedir(),'Movies/Afterclap/work/lf01-minefields');
const input=name=>path.join(base,'voice-08','Minefields-v8.'+name);
const insert=name=>path.join(base,'inserts-08',name);
const out=path.resolve(base,process.argv[2]||'caption-proof-08');
if(path.dirname(out)!==base)throw Error('Use a new local folder');
function seconds(time){
 const [h,m,s,ms]=time.split(/[:,]/).map(Number);
 return h*3600+m*60+s+ms/1000;
}
const subs=fs.readFileSync(input('srt'),'utf8').trim().split(/\n\n/).map(s=>{
 const [,ts,...lines]=s.split('\n'),[start,end]=ts.split(' --> ').map(seconds);
 return {start,end,lines};
});
const cues=JSON.parse(fs.readFileSync(insert('placements.json')));
async function run(){
 fs.mkdirSync(out);
 const fps=30, canvas=createCanvas(960,540),ctx=canvas.getContext('2d');
 const images={};
 for(const [name] of cues) images[name]=await loadImage(insert(name+'.png'));
 for(const [file,start,end] of [['archive',cues[0][1],cues[0][2]],['dates',cues[1][1],subs.find(s=>s.lines[0].startsWith('If I coloured')).end]]){
  const ff=spawn('ffmpeg',['-v','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','960x540','-r',String(fps),'-i','-',
   '-ss',String(start),'-t',(end-start).toFixed(3),'-i',input('wav'),'-c:v','libx264','-pix_fmt','yuv420p','-threads','2','-preset','veryfast','-crf','15',
   '-c:a','aac','-b:a','160k','-movflags','+faststart',path.join(out,file+'.mp4')],{stdio:['pipe','ignore','inherit']});
  const done=once(ff,'close');
  for(let i=0;i<Math.ceil((end-start)*fps);i++){
   const t=start+i/fps;
   const [key]=cues.find(([,a,b])=>a<=t&&t<b);
   ctx.fillStyle='#f6f1e5';ctx.fillRect(0,0,960,540);
   ctx.drawImage(images[key],0,0,960,540);
   const sub=subs.find(s=>s.start<=t&&t<s.end);
   if(sub){
    ctx.font='600 34px Arial';ctx.textAlign='center';
    sub.lines.forEach((line,k)=>{
     const w=ctx.measureText(line).width,y=504-(sub.lines.length-1-k)*42;
     if(w>900)throw Error(line);
     ctx.fillStyle='#2a2623';ctx.fillRect(470-w/2,y-33,w+20,42);
     ctx.fillStyle='white';ctx.fillText(line,480,y);
    });
   }
   if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain');
  }
  ff.stdin.end();
  if((await done)[0])throw Error(file);
  console.log(file,start,end);
 }
}
run().catch(e=>{console.error(e);process.exitCode=1});
