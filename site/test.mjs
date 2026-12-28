import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
import os from 'node:os'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const work=fs.mkdtempSync(os.tmpdir()+'/afterclap-site-test-')
for(const f of ['build.mjs','media','articles','site.js','style.css','shorts.json','published.json','reviewed.json'])fs.cpSync(f,work+'/'+f,{recursive:true})
process.chdir(work)
const save=(file,o)=>fs.writeFileSync(file+'.json',JSON.stringify(o))
const read=f=>fs.readFileSync(f,'utf8')
const run=(reason,...args)=>{
 const result=spawnSync(process.execPath,['build.mjs',...args],{encoding:'utf8',env:{...process.env,AFTERCLAP_PUBLIC_RECEIPT:work+'/check.json'}})
 if(reason)assert(result.status!==0&&result.stderr.includes(reason),result.stderr)
 else assert.equal(result.status,0,result.stderr)
 return result.stdout
}
// Isolate the tests from the real publication calendar.
save('articles/minefields',{...JSON.parse(read('articles/balloons.json')),title:'Why do countries want landmines back?',story:'lf01-minefields',short:undefined})
const approved=JSON.parse(run(null,'--review').split('_review')[0])
save('reviewed',approved)
save('published',{})
run()
const page=read('_public/index.html')
assert(!/Huambo|Lavater|jawlines|minefields|film pending/.test(page))
assert(!fs.existsSync('_public/media/I.jpg')&&!fs.existsSync('_public/media/deminer.webp'))
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date())
const film={title:'Why Do Countries Want Landmines Back?',id:'MockFilm000',story:'lf01-minefields',verifiedOn:today}
const proof={channel:'https://www.youtube.com/@afterclapstories/videos',date:today,films:[{...film,played:true,public:true,captions:true}]}
save('check',proof)
save('published',{minefields:{...film,verifiedOn:'2099-01-01'}})
run('Bad date or duplicate')
save('published',{minefields:{...film,id:JSON.parse(read('shorts.json'))[0][1]}})
run('Bad date or duplicate')
save('published',{minefields:{...film,title:'Unrelated title'}})
run('Public film mismatch')
save('published',{minefields:film})
save('check',{...proof,films:[]})
run('Missing public playback proof')
save('check',{...proof,films:[{...proof.films[0],public:false}]})
run('Missing public playback proof')
save('check',proof)
run()
assert(read('_public/index.html').includes('MockFilm000')&&!fs.existsSync('_public/jawlines'))
fs.appendFileSync('articles/minefields.json',' ')
run('Unreviewed changes')
console.log('Passed embargo, future date, duplicate ID, wrong title, missing/private evidence, verified release and changed copy tests.')
