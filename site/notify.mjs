// Run only after verifying the live deployment. Omit --send for a dry run.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import path from 'node:path'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const origin='https://afterclap.goodlifegames.io'
const [file,mode]=process.argv.slice(2)
assert(file&&path.isAbsolute(file)&&(!mode||mode==='--send'),'Usage: node notify.mjs /absolute/private/ledger.json [--send]')
const read=p=>fs.readFileSync(p,'utf8')
const keyFile=fs.readdirSync('_public').find(n=>/^[a-f0-9]{32}\.txt$/.test(n))
const key=read('_public/'+keyFile)
assert(key+'.txt'===keyFile)
const previous=fs.existsSync(file)?JSON.parse(read(file)):{}
const before=previous.hashes||previous
const current={}
for(const [,url] of read('_public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)){
 assert(url.startsWith(origin+'/')&&/^\/(?:[a-z0-9-]+\/)?$/.test(new URL(url).pathname))
 const html=read('_public'+new URL(url).pathname+'index.html')
 assert(!html.includes('noindex')&&html.includes('rel="canonical" href="'+url+'"'))
 current[url]=createHash('sha256').update(html).digest('hex')
}
const urls=Object.keys(current).filter(u=>current[u]!==before[u])
console.log(urls)
if(!mode)console.log('Dry run only.')
if(mode==='--send'&&urls.length){
 const options={redirect:'error',signal:AbortSignal.timeout(45000)}
 async function live(url){
  const res=await fetch(url,options)
  assert(res.ok&&!/noindex/i.test(res.headers.get('x-robots-tag')||''),url+' is not public')
  return res.text()
 }
 assert.equal((await live(origin+'/'+keyFile)).trim(),key)
 for(const url of urls){
  const html=await live(url)
  const expected=read('_public'+new URL(url).pathname+'index.html')
  const main=s=>s.match(/<main[\s\S]*?<\/main>/)?.[0]
  assert(html.includes('rel="canonical" href="'+url+'"')&&!html.includes('noindex')&&main(html)&&main(html)===main(expected),'Verify live copy at '+url)
 }
 const result=await fetch('https://api.indexnow.org/indexnow',{...options,method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:new URL(origin).hostname,key,urlList:urls})})
 assert([200,202].includes(result.status),'IndexNow HTTP '+result.status)
 fs.writeFileSync(file+'.next',JSON.stringify({status:result.status,at:new Date().toISOString(),hashes:current},null,2)+'\n',{flag:'wx'})
 fs.renameSync(file+'.next',file)
 console.log('IndexNow received the batch. HTTP',result.status)
}
