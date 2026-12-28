// Only the freshly built public directory may be packed for Pages.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
assert.equal(process.argv.length,2)
execFileSync(process.execPath,['build.mjs'],{stdio:['ignore','ignore','inherit']})
const dir='_public'
const types={'.webp':'image/webp','.jpg':'image/jpeg','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'}
const files=[]
for(const file of fs.readdirSync(dir,{recursive:true})){
 const name=path.join(dir,file)
 assert(!fs.lstatSync(name).isSymbolicLink())
 if(!fs.statSync(name).isFile()||file==='_headers')continue
 const bytes=fs.readFileSync(name),ext=path.extname(file),key=createHash('sha256').update(bytes).update(ext).digest('hex').slice(0,32)
 const contentType=types[ext]
 assert(contentType&&!file.startsWith('_')&&!file.includes('..'))
 files.push({f:file,key,value:bytes.toString('base64'),metadata:{contentType},base64:true})
}
process.stdout.write(JSON.stringify({files,headers:fs.readFileSync(dir+'/_headers','utf8')}))
