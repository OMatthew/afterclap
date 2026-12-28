// Register one reviewed companion after a logged-out public playback check.
import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import os from 'node:os'
import path from 'node:path'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const [slug,receipt]=process.argv.slice(2)
assert(slug&&/^[a-z0-9-]+$/.test(slug)&&receipt,'Usage: node companion.mjs slug /absolute/path/to/verified.json')
assert(path.isAbsolute(receipt))
const root='../../afterclap-misc/site/',draft='articles/'+slug+'.json'
const json=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const article=json(root+draft)
const proof=json(receipt),film=proof.films.find(f=>f.story===article.story)
assert(film&&film.public===true&&film.played===true&&film.captions===true)
const files=[draft,'media/'+article.art+'.webp',...(article.extra?['media/'+article.extra+'.webp']:[]),...(article.plates?['media/I.jpg','media/XX.jpg']:[])]
const digest=b=>createHash('sha256').update(b).digest('hex')
const signature=digest(files.map(f=>digest(fs.readFileSync(root+f))).join('\n'))
assert.equal(json(root+'approved.json')[slug],signature,'Review revised files first')
const published=json('published.json'),reviewed=json('reviewed.json')
assert(!published[slug]&&!reviewed[slug])
published[slug]={story:article.story,id:film.id,title:film.title,verifiedOn:proof.date,publishedOn:proof.date}
reviewed[slug]=signature
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'afterclap-verified-'))
for(const f of ['build.mjs','articles','media','style.css','site.js','shorts.json'])fs.cpSync(f,temp+'/'+f,{recursive:true})
for(const f of files){
 assert(!fs.existsSync(f)||digest(fs.readFileSync(f))===digest(fs.readFileSync(root+f)),f)
 fs.copyFileSync(root+f,temp+'/'+f)
}
for(const [key,val] of Object.entries({published,reviewed}))fs.writeFileSync(temp+'/'+key+'.json',JSON.stringify(val,null,2)+'\n')
execFileSync(process.execPath,['build.mjs'],{cwd:temp,env:{...process.env,AFTERCLAP_PUBLIC_RECEIPT:receipt},stdio:'inherit'})
for(const f of [...files,'reviewed.json','published.json'])fs.copyFileSync(temp+'/'+f,f)
console.log('Public companion staged. Check the diff and the preview before production.')
