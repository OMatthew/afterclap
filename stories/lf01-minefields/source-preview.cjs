// Local placement test against the Dec 7 rough only. Node + sharp + ffmpeg.
// Run from this directory with a new destination under the film's work directory.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const {execFileSync: run} = require('node:child_process'), sharp = require('sharp');
const base = path.join(require('node:os').homedir(), 'Movies/Afterclap/work/lf01-minefields');
const work = path.join(base, process.argv[2] || 'placement-04');
const media = name => path.join(base, 'source-media', name);
const dest = name => path.join(work, name);
const rough = 'out/lf01-minefields-rough.mp4';
const whca = media('PP_ROTP_Landmines_17Sep1997.mp3');
const pl = media('pl-du-2025-1514-p2-line.png'), fi = media('fi-1210-2025-p1-sec1-line.png');
for (const [file,hash] of [
  [rough,'fbd66331b5963c8fa317ebb416361e47b83efc57993d3cd8674e96452c05d841'],
  [whca,'a779d9c88f3ee72a56a09cb602e3bffa02beb44602f7a752b1b0e4864c22d8e2'],
  [pl,'cb921bb7545571bc9a9dd39362440c774058d4b8281f286166974aafd091f55d'],
  [fi,'6745435783184867582a0657c03666b8df9474007441b0042d27678bde414c42']
]) if (crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==hash) throw Error(file);
fs.mkdirSync(work,{recursive:true});
const out = dest('Minefields-source-preview.mp4');
if (fs.existsSync(out)) throw Error('Use a fresh review directory');
const ff = (...args) => run('ffmpeg',['-hide_banner','-loglevel','error','-n', ...args]);
const ink = '#211b16', rust = '#a73819';
const title = (s,y,size,font='Georgia',color=ink) =>
  '<text x="960" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-family="'+font+'" fill="'+color+'">'+s+'</text>';
const page = content => Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">'+content+'</svg>');
// Paper cards leave the outer edge of the original illustration in view.
const paper = '<path fill="#463426" opacity=".19" d="M73 141L1854 131L1850 801L76 812Z"/>'+
  '<path fill="#fcf7ea" d="M61 125L1850 113L1840 788L66 801Z"/>'+
  '<path fill="#ceb584" opacity=".61" d="M19 156L296 54L322 127L39 229Z M1587 61L1909 141L1888 214L1569 136Z"/>';
async function doc(name,file,caption,date,ref){
  const strip = await sharp(file).resize(1620).png().toBuffer();
  const card = paper + title(ref,248,53,'Courier New',rust) +
    '<path fill="white" d="M128 295H1793V452H128Z"/>'+
    title(caption,596,84)+title(date,711,94,'Georgia',rust);
  await sharp(page(card)).composite([{input:strip,left:150,top:329}]).png().toFile(dest(name+'.png'));
}
function archive(){
  const buf=ff('-i',whca,'-ss','160.4','-t','5.85','-ac','1','-ar','8000','-f','s16le','-');
  let wave='';
  for(let i=0;i<190;i++){
    let a=0;
    for(let j=Math.floor(i*buf.length/380);j<Math.floor((i+1)*buf.length/380);j++)
      a=Math.max(a,Math.abs(buf.readInt16LE(2*j)));
    const h=Math.round(3+Math.sqrt(a/23500)*128);
    wave+='M'+(204+i*8)+' '+(420-h)+'v'+(2*h);
  }
  return page(paper+title('17 September 1997 · Before Ottawa',252,74,'Georgia',rust)+
    '<path fill="none" stroke="'+ink+'" stroke-width="5" stroke-linecap="round" d="'+wave+'"/>'+
    title('President Bill Clinton',641,88)+title('U.S. decision on the draft treaty',730,65));
}
function clock(s){const ms=Math.round(s*1000);return '00:00:'+String(Math.floor(ms/1000)).padStart(2,'0')+','+String(ms%1000).padStart(3,'0');}
function seconds(t){const [h,m,s]=t.replace(',','.').split(':').map(Number);return h*3600+m*60+s;}
async function main(){
  await doc('poland',pl,'Poland · Treaty withdrawal','20 February 2026','DZIENNIK USTAW   /   1514, p. 2');
  await doc('finland',fi,'Finland · Domestic repeal','10 January 2026','FINLAND   /   DECREE 1210/2025, §1');
  await sharp(archive()).png().toFile(dest('archive.png'));
  // Exact editorial units on the legacy timeline. Insert a six-second cutaway
  // in the gap after "mines", preserving the soundtrack either side.
  const ranges=[[32.6,48.2],[272,290],[290,300.2],[418.8,428.8]];
  const cues=[];
  const blocks=fs.readFileSync('out/captions.srt','utf8').trim().split(/\n\n/);
  let offset=0;
  for (const [a,b] of ranges){
    if(a===290){
      cues.push([offset+.075,offset+2.45,'Unfortunately, as it is now drafted,'],
        [offset+2.45,offset+3.97,'I cannot in good conscience'],
        [offset+3.97,offset+5.95,'add America’s name to that treaty.']);
      offset+=6;
    }
    for(const block of blocks){
      const [,times,...lines]=block.split('\n'), [t,u]=times.split(' --> ').map(seconds);
      if(t>=a&&t<b)
        cues.push([offset+(t===33.06 ? 32.8 : t)-a,offset+Math.min(u,b)-a,lines.join('\n')]);
    }
    offset+=b-a;
  }
  fs.writeFileSync(dest('preview.srt'),cues.map(([a,b,s],i)=>[i+1,clock(a)+' --> '+clock(b),s,''].join('\n')).join('\n'));
  const args=['-i',rough,'-i',whca,...['poland','archive','finland'].flatMap(n=>['-i',dest(n+'.png')])];
  const f=[];
  ranges.forEach(([a,b],i)=>{
    f.push('[0:v]trim=start_frame='+Math.round(a*30)+':end_frame='+Math.round(b*30)+',setpts=PTS-STARTPTS[v'+i+']',
      '[0:a]atrim=start='+a+':end='+b+',asetpts=PTS-STARTPTS[a'+i+']');
  });
  f.push("[v0][4:v]overlay=enable='between(t,9.3,13.23)'[first]",
    "[v3][2:v]overlay=enable='between(t,6.50,9.96)'[last]");
  f.push('[0:v]trim=start_frame=8700:end_frame=8701,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=179[bg]',
    '[bg][3:v]overlay[ar]',
    '[1:a]atrim=start=160.400:end=166.250,asetpts=PTS-STARTPTS,volume=3dB,adelay=75:all=1,apad=whole_dur=6[wh]',
    '[first][a0][v1][a1][ar][wh][v2][a2][last][a3]concat=n=5:v=1:a=1[v][a]');
  ff(...args,'-i',dest('preview.srt'),'-filter_complex',f.join(';'),'-map','[v]','-map','[a]','-map','5:s',
    '-c:v','libx264','-crf','17','-threads','3','-preset','veryfast','-pix_fmt','yuv420p',
    '-c:a','aac','-b:a','192k','-c:s','mov_text','-metadata:s:s:0','language=eng','-disposition:s:0','default',
    '-metadata','title=Afterclap | Source placement test only','-movflags','+faststart',out);
  console.log(out,offset,cues.length);
}
main().catch(e=>{console.error(e);process.exitCode=1});
