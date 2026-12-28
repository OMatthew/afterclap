// Full export after the art gate. Run with NODE_PATH pointing to @napi-rs/canvas.
// This story uses matched pen poses and a single continuous, unprocessed read.
const {spawn}=require('child_process'), {once}=require('events');
const fs=require('fs'), path=require('path'), crypto=require('crypto'), assert=require('assert');
const {painter,scenes,caps:captions,frames,fps,duration}=require('./paint.cjs');
const {writeSidecars}=require('../../engine/sidecars.cjs');
const {voiceDir}=require('./paint.cjs');
assert(process.argv[2],'Pass a new local movie folder');
const output=path.resolve(process.argv[2]), stem='grand-teton', voice=path.join(voiceDir,'voice.mp3');
const dest=ext=>path.join(output,stem+ext);
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
async function run(){
 assert.strictEqual(sha(voice),require(path.join(voiceDir,'voice.json')).sha256);
 fs.mkdirSync(output,{recursive:true});
 const master=dest('-master.mp4'),review=dest('-rough.mp4');
 for(const f of [master,review,dest('-chapters.txt'),dest('-cover.jpg'),dest('.srt')]){
  assert(!fs.existsSync(f),'Move prior output to the archive before rendering: '+f);
 }
 const frame=await painter();
 fs.writeFileSync(dest('-cover.jpg'),frame(0,true).toBuffer('image/jpeg',95));
 const plan={story:stem,question:'Why buy land that’s already inside a national park?',audio:'voice.mp3',fps,frames,duration,scenes,captions,chapters:[]};
 fs.writeFileSync(dest('-shots.json'),JSON.stringify(plan,null,2)+'\n');
 writeSidecars(plan,output,stem);
 const enc=(crf,preset,file)=>['-map','0:v','-map','1:a','-c:v','libx264','-crf',String(crf),'-threads','3','-preset',preset,
  '-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-c:a','aac','-b:a','192k','-movflags','+faststart',file];
 const proc=spawn('ffmpeg',['-v','error','-n','-f','rawvideo','-pixel_format','rgba','-video_size','1080x1920','-framerate',String(fps),
  '-i','pipe:0','-i',voice,...enc(17,'fast',master),...enc(26,'veryfast',review)],{stdio:['pipe','ignore','inherit']});
 const closed=once(proc,'close');
 for(let i=0;i<frames;i++){
   const block=frame(i/fps).data();
   // Wait for each raw frame to drain before reusing the canvas.
   if(!proc.stdin.write(block))await once(proc.stdin,'drain');
   if(i%300===0)console.log(i,'/',frames);
 }
 proc.stdin.end();const [exit]=await closed;assert.strictEqual(exit,0);
 const files=[master,review,dest('-cover.jpg'),dest('.srt'),voice];
 const sums=Object.fromEntries(files.map(f=>[path.basename(f),sha(f)]));
 fs.writeFileSync(path.join(output,'checksums.json'),JSON.stringify(sums,null,2)+'\n');
 console.log(sums);
}
run().catch(e=>{console.error(e);process.exitCode=1});
