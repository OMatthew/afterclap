// Usage: node --expose-gc render-v8.cjs <fresh folder name>. Never overwrite an export.
const {setup,cuts,base,voice,fps,frames}=require('./picture-v8.cjs');
const {spawn,execFileSync}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex');
async function render(){
 const dir=path.resolve(base,process.argv[2]);
 assert.equal(path.dirname(dir),base);
 const name=ext=>path.join(dir,'Minefields-v8'+ext);
 const wav=path.join(voice,'Minefields-v8.wav'),srt=path.join(voice,'Minefields-v8.srt');
 assert.equal(hash(wav),'c02fdaad5542008d29f7d0408aa99b4956ca8afc569da952776b768aeddbb356');
 assert.equal(hash(srt),'689736a5a9b676c7c24390f4b64d99d085395a83dc2d25fdef64192d7cc29eb9');
 const inputs=['picture','stockpile','people','render'].map(f=>path.join(__dirname,f+'-v8.cjs'))
  .concat(['clinton','finland','both'].map(f=>path.join(base,'inserts-08',f+'.png')),[wav,srt]);
 const provenance=()=>Object.fromEntries(inputs.map(f=>[path.basename(f),hash(f)]));
 const sources=provenance(),draw=await setup(1);
 fs.mkdirSync(dir);
 fs.copyFileSync(srt,name('.srt'));
 fs.writeFileSync(name('-cover.jpg'),draw(0,'A').toBuffer('image/jpeg',95));
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-n','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r',String(fps),'-i','pipe:0','-i',wav,'-map','0:v','-map','1:a','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',name('.mp4')],{stdio:['pipe','ignore','inherit']});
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
 assert(Math.abs(+streams[1].duration-497.736)<.05);
 const outputs=Object.fromEntries(['.mp4','.srt','-cover.jpg'].map(f=>[path.basename(name(f)),hash(name(f))]));
 fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify({fps,frames,cuts,sources,outputs,streams},null,2));
 console.log(outputs);
}
render().catch(e=>{console.error(e);process.exitCode=1});
