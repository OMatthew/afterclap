// Render source overlays to a new local work directory. Coordinates in 1920x1080.
// Fit both calendar dates concurrently, leaving the bottom 270 px for captioning.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {createHash}=require('node:crypto'),sharp=require('sharp');
const base=path.join(os.homedir(),'Movies/Afterclap/work/lf01-minefields');
const dir=path.resolve(base,process.argv[2]||'inserts-08');
if(path.dirname(dir)!==base)throw Error('Expected a new local output folder');
function checked(name,sum){
 const data=fs.readFileSync(path.join(base,name));
 if(createHash('sha256').update(data).digest('hex')!==sum)throw Error(name);
 return data;
}
const fi=checked('source-media/fi-1210-2025-p1-sec1-line.png','6745435783184867582a0657c03666b8df9474007441b0042d27678bde414c42');
const pl=checked('source-media/pl-du-2025-1514-p2-line.png','cb921bb7545571bc9a9dd39362440c774058d4b8281f286166974aafd091f55d');
const wh=checked('placement-04/archive.png','150ff3a289c0715e1cbb2708d2b21fbefb0d877901e33a63f69f0e00d0553f7b');
const out=name=>path.join(dir,name);
const rules=JSON.parse(fs.readFileSync(path.join(base,'voice-08/words.json')));
const at=(word,from)=>rules.find(w=>w.s>from&&w.w===word).s;
async function slip(country,type,date,img,top){
 const paper=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="360">'+
 '<path fill="#37291f" opacity=".18" d="M119 78L1811 61L1802 334L112 348Z"/>'+
 '<path fill="#fff9ee" d="M101 61L1799 48L1787 318L96 329Z"/>'+
 '<path fill="#d5bb88" opacity=".62" d="M39 88L249 9L279 73L62 151Z M1650 6L1869 79L1838 151L1621 71Z"/>'+
 '<text font-family="Georgia" font-size="76" fill="#211b16" x="200" y="166">'+country+' · '+type+'</text>'+
 '<text font-family="Georgia" font-size="83" fill="#a73819" x="1705" text-anchor="end" y="166">'+date+'</text>'+
 '<path fill="white" d="M175 189H1739V297H175Z"/></svg>');
 const strip=await sharp(img).resize({width:1520,height:100,fit:'inside'}).png().toBuffer({resolveWithObject:true});
 const flat=await sharp(paper).composite([{input:strip.data,top:Math.round(243-strip.info.height/2),left:Math.round(960-strip.info.width/2)}]).png().toBuffer();
 return {input:flat,left:0,top};
}
function blank(){return sharp({create:{width:1920,height:1080,channels:4,background:'#00000000'}})}
async function run(){
 fs.mkdirSync(dir);
 const finn=await slip('Finland','Domestic repeal','10 Jan 2026',fi,40);
 const polish=await slip('Poland','Treaty withdrawal','20 Feb 2026',pl,421);
 await blank().composite([finn]).png().toFile(out('finland.png'));
 await blank().composite([finn,polish]).png().toFile(out('both.png'));
 fs.writeFileSync(out('clinton.png'),wh);
 const f=at('Finland',296),p=at('Poland',296);
 const cues=[['clinton',177.946,183.796],['finland',f,p],['both',p,304.5]];
 fs.writeFileSync(out('placements.json'),JSON.stringify(cues,null,2));
 for(const [name] of cues)await sharp(out(name+'.png')).flatten({background:'#f6f1e5'}).resize(390).jpeg({quality:85}).toFile(out(name+'-phone.jpg'));
 console.log(cues);
}
run().catch(e=>{console.error(e);process.exitCode=1});
