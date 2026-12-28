// Usage: node --expose-gc render-v13.cjs <fresh folder name>. Never overwrite an export.
const {setup,cuts,base,voice,fps,frames}=require('./picture-v13.cjs');
const {spawn,execFileSync}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex');
async function render(){
 const dir=path.resolve(base,process.argv[2]);
 assert.equal(path.dirname(dir),base);
 const name=ext=>path.join(dir,'Jawlines-v13'+ext);
 const audio=path.join(voice,'Jawlines-v13.mp3'),srt=path.join(voice,'Jawlines-v13.srt');
 assert.equal(hash(audio),'137ed8e5b572c9c5d45d8e403b65a0e4b099286801df960314111a55eb4ad56c');
 assert.equal(hash(srt),'bc019db32e47bf2c5e7e030b0bd84c6a507da6d08817671c5be3ae48b4add8c7');
 const inputs=['picture','road','cast','chair','render'].map(f=>path.join(__dirname,f+'-v13.cjs'))
  .concat(['I','XX'].map(f=>path.join(base,'source-media',f+'.jpg')),[audio,srt]);
 const provenance=()=>Object.fromEntries(inputs.map(f=>[path.basename(f),hash(f)]));
 const sources=provenance(),draw=await setup(1);
 fs.mkdirSync(dir);
 fs.copyFileSync(srt,name('.srt'));
 fs.writeFileSync(name('-cover.jpg'),draw(0,'A').toBuffer('image/jpeg',95));
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r',String(fps),'-i','pipe:0','-i',audio,'-map','0:v','-map','1:a','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',name('.mp4')],{stdio:['pipe','ignore','inherit']});
 const done=once(ff,'close');
 try{
  for(let i=0;i<frames;i++){
   const frame=draw(i/fps).data();
   if(!ff.stdin.write(frame))await once(ff.stdin,'drain');
   if(i%144===0)global.gc?.();
   if(i%960===0)console.log(new Date().toISOString(),i,Math.round(process.memoryUsage().rss/1048576)+'MB');
  }
 }finally{ff.stdin.end()}
 assert.equal((await done)[0],0);
 assert.deepEqual(provenance(),sources);
 const streams=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',name('.mp4')])).streams;
 assert.equal(+streams[0].nb_frames,frames);
 assert(Math.abs(+streams[1].duration-498.24)<.05);
 const outputs=Object.fromEntries(['.mp4','.srt','-cover.jpg'].map(f=>[path.basename(name(f)),hash(name(f))]));
 fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify({fps,frames,cuts,sources,outputs,streams},null,2));
 console.log(outputs);
}
render().catch(e=>{console.error(e);process.exitCode=1});
