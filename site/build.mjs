import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const origin='https://afterclap.goodlifegames.io',yt='https://www.youtube.com/@afterclapstories'
assert(process.argv.slice(2).every(x=>x==='--review'),'Unknown build option')
const read=p=>fs.readFileSync(p,'utf8'),json=p=>JSON.parse(read(p))
const shorts=json('shorts.json').map(([art,id,topic,title])=>({art,id,topic,title})), byName=new Map(shorts.map(s=>[s.art,s]))
const publicIds=json('published.json'),approved=json('reviewed.json')
const preview=process.argv.includes('--review')
const folder=preview?'_review':'_public'
const pieces=fs.readdirSync('articles').filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5))
const slugOK=s=>typeof s==='string'&&/^[a-z0-9-]+$/.test(s), idOK=s=>typeof s==='string'&&/^[\w-]{11}$/.test(s)
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const hash=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const media=new Set(['mark.webp','grain.webp','fell.woff2','font-license.txt'])
const source=s=>{assert(slugOK(s)); media.add(s+'.webp');return '/media/'+s+'.webp'}
const stamp=(slug,a)=>createHash('sha256').update(['articles/'+slug+'.json','media/'+a.art+'.webp',...(a.extra?['media/'+a.extra+'.webp']:[]),...(a.plates?['media/I.jpg','media/XX.jpg']:[])].map(hash).join('\n')).digest('hex')
const fingerprints={}
const used=new Set([...shorts.map(s=>s.id),'4Y6FXB7p4-8'])
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date())
const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&new Date(d+'T00:00:00Z').toISOString().startsWith(d)&&d<=today
async function publicFilm({id,title,verifiedOn,story},slug){
 assert(validDate(verifiedOn)&&verifiedOn>='2026-10-05'&&idOK(id)&&!used.has(id),'Bad date or duplicate video for '+slug)
 used.add(id)
 if(preview)return
 // Offline build hosts use a fresh, separately recorded public channel check.
 if(process.env.AFTERCLAP_PUBLIC_RECEIPT){
  const check=json(process.env.AFTERCLAP_PUBLIC_RECEIPT)
  assert(check.channel==='https://www.youtube.com/@afterclapstories/videos'&&check.date===today)
  const seen=check.films.find(e=>e.id===id)
  assert(seen&&seen.story===story&&seen.title===title&&seen.public===true&&seen.played===true&&seen.captions===true,'Missing public playback proof')
 }else{
  const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(watchURL(id)),{signal:AbortSignal.timeout(12000)})
  assert(r.ok,'Cannot verify YouTube video')
  const v=await r.json()
  assert(v.author_url==='https://www.youtube.com/@afterclapstories'&&v.title===title,'Channel or title mismatch')
  const channel=await fetch('https://www.youtube.com/@afterclapstories/videos',{signal:AbortSignal.timeout(12000)})
  assert(channel.ok&&(await channel.text()).includes('/watch?v='+id),'Missing public channel listing. Verify separately.')
 }
}
function watchURL(id){return 'https://www.youtube.com/watch?v='+id}
for(const [slug,row] of Object.entries(publicIds)){
 assert(pieces.includes(slug)&&slugOK(slug))
 const a=json('articles/'+slug+'.json')
 assert(!a.short&&a.story===row.story&&a.title.toLowerCase()===row.title.toLowerCase(),'Public film mismatch')
 await publicFilm(row,slug)
}
for(const s of shorts)assert(slugOK(s.art)&&idOK(s.id)&&s.title&&s.topic)
assert.equal(new Set(shorts.map(s=>s.id)).size,shorts.length)
assert.equal(byName.size,shorts.length)
const docs=pieces.map(slug=>{
 assert(slugOK(slug)&&!['about','media'].includes(slug))
 const a=json('articles/'+slug+'.json')
 assert(a.title&&a.summary&&a.heading&&a.paragraphs.length>1&&a.sources.length>=2&&a.alt&&slugOK(a.art)&&byName.has(a.related))
 assert(a.sources.every(([name,detail,url])=>name&&detail&&new URL(url).protocol==='https:'))
 assert(a.short?byName.has(a.short)&&!a.story:typeof a.story==='string'&&slugOK(a.story))
 const proof=fingerprints[slug]=stamp(slug,a)
 const id=a.short?byName.get(a.short).id:publicIds[slug]?.id
 if(!a.short&&publicIds[slug])assert(idOK(id)&&publicIds[slug].story===a.story&&publicIds[slug].verifiedOn.match(/^\d{4}-\d\d-\d\d$/))
 if(!preview&&(!id||approved[slug]!==proof))return null
 return {...a,slug,id,href:'/'+slug+'/',date:publicIds[slug]?.verifiedOn||''}
}).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||b.slug.localeCompare(a.slug))
if(preview)console.log(JSON.stringify(fingerprints,null,2))
else for(const slug of [...Object.keys(publicIds),...Object.keys(approved).filter(k=>json('articles/'+k+'.json').short)])assert(docs.some(d=>d.slug===slug),'Unreviewed changes to '+slug)
assert(docs.length)
const urls=[],out=[]
function write(path,body){out.push({path,body})}
const play='<svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path fill="currentColor" d="M1 1 12 7.5 1 14z"/></svg>'
const arrow='<span aria-hidden="true"> ↗</span>'
const brand='<a class="brand" href="/">Afterclap<svg viewBox="0 0 43 39" aria-hidden="true"><path fill="currentColor" d="M16 7q6-6 12 1l6-4-3 7q9 3 4 11l4 6-7-1q-5 8-13 5l-3 7-1-9q-8-1-9-10l-6-2 7-1q-1-5 6-8l-1-7z"/><circle cx="40" cy="13" r="2"/><circle cx="6" cy="31" r="2.4"/></svg></a>'
const about='Afterclap tells true stories about how the past turns up in the present. Watch the films, explore the drawings and see the sources.'
const idea='mailto:matthew@goodlifegames.io?subject=Afterclap%20story%20idea'
function page(path,title,desc,body,pic='cat'){
 const home=path==='/'
 const name=home?'Afterclap — How the past turns up in the present':text(title)+' · Afterclap'
 const url=origin+path
 urls.push(url)
 write(path.slice(1)+'index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}</title><meta name="description" content="${text(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${name}"><meta property="og:url" content="${url}"><meta property="og:description" content="${text(desc)}"><meta property="og:image" content="${origin+source(pic)}">
<link rel="icon" href="/media/mark.webp"><link rel="preload" href="/media/fell.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script src="/site.js" defer></script></head><body>
<a class="skip" href="#main">Skip to content</a>
<header>${brand}<nav aria-label="Main"><a href="/#archive">Archive</a><a href="/about/">About</a><a class="yt" aria-label="YouTube" href="${yt}">YouTube${arrow}</a></nav></header>
<main id="main">${body}</main>
<footer><section><h2>What have you always wondered?</h2><p>A strange rule, a family custom, a detail you can’t explain.</p><a href="${idea}">Suggest a story${arrow}</a></section><div>${brand}<p>A <a href="https://goodlifegames.io/">Good Life Games</a> project</p><a href="/about/#corrections">Corrections</a></div></footer></body></html>`)
}
const watch=(id,short=false)=>'https://www.youtube.com/'+(short?'shorts/':'watch?v=')+id
const image=(art,alt='',lazy=false)=>`<img class="ink" src="${source(art)}" alt="${text(alt)}" ${lazy?'loading="lazy"':''}>`
const card=(s,related=false)=>{
 let article=docs.find(d=>d.short===s.art)||s
 return `<a href="${article.href||watch(s.id,true)}" class="card" data-topic="${text(s.topic)}" data-type="${s.short||!s.slug?'Shorts':'Films'}">
 <div class="drawing">${image(s.art,'',true)}<span class="mini">${play}</span></div>
 <div><small>${text(s.topic)} · ${s.short||!s.slug?'Short':'Film'}</small>
 <h3>${text(s.title)}${article.href?'':arrow}</h3></div></a>`
}
const hero=docs[0]
const archive=[...docs.filter(a=>!a.short),...shorts]
const chips=['All',...(docs.some(a=>!a.short)?['Films','Shorts']:[]),...new Set(archive.map(s=>s.topic))]
const actions=a=>a.id?`<a class="button" data-video="${a.id}" href="${watch(a.id,!!a.short)}">${play} Watch ${a.short?'short':'film'} <span>${a.duration}</span></a>`:'<strong>Review copy · film pending</strong>'
const feature=(a,home)=>`<section class="feature ${a.art}"><div class="intro"><small>${home?'Featured story':'Behind the story'} &nbsp; / &nbsp; ${text(a.topic)}</small>
<h1>${text(a.title)}</h1><p>${text(a.summary)}</p>
<div class="actions">${actions(a)}<a class="line" href="${home?a.href+'#notes':'#notes'}">${home?'Behind the story →':'Read the notes ↓'}</a></div></div>
<div class="picture">${image(a.art,a.alt)}<span class="trail" aria-hidden="true"><svg viewBox="0 0 310 88"><path d="M3 13 Q 79 135 280 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="7 7"/><path fill="currentColor" d="M280 8l6 3 8-9-3 10q10 3 5 12l6 5-9-2q-5 8-15 2l-5 6 1-8q-8-4-2-12l-6-6 10 3z"/><circle fill="currentColor" cx="306" cy="15" r="2.5"/></svg></span></div></section>`
page('/','Afterclap',about,`${feature(hero,true)}
<section id="archive"><div class="bar"><h2>The archive</h2><div class="filters" hidden>${chips.map((c,i)=>`<button type="button" aria-pressed="${!i}">${text(c)}</button>`).join('')}</div></div>
<p class="sr" role="status"></p><div class="cards">${archive.map(s=>card(s)).join('')}</div></section>
<section class="collection"><h2>Nine questions in one sitting</h2><a href="${watch('4Y6FXB7p4-8')}">Watch the original collection · 10:43 ${arrow}</a></section>`,hero.art)
for(const a of docs){
 const plates=a.plates?`<figure><div class="plates">${['I','XX'].map(n=>{media.add(n+'.jpg');return `<a href="/media/${n}.jpg"><img loading="lazy" src="/media/${n}.jpg" alt="Enlarge portrait ${n} from The Pocket Lavater">Plate ${n} ${arrow}</a>`}).join('')}</div><figcaption>${text(a.caption)}</figcaption></figure>`:''
 const extra=a.extra?`<figure>${image(a.extra,a.extra==='farm'?'Farmhouse above a long shaft with a charge at the bottom':'A balloon cat held by a line of parade handlers',true)}<figcaption>${text(a.caption)}</figcaption></figure>`:''
 page(a.href,a.title,a.summary,`${feature(a,false)}<article id="notes"><div><small>From the research</small><h2>${text(a.heading)}</h2>
 ${a.paragraphs.map((p,i)=>`<p>${text(p)}</p>${i===(a.plates?2:a.paragraphs.length-1)?plates+extra:''}`).join('')}
 <section class="sources"><h2>Sources</h2>${a.sources.map(([name,detail,url])=>`<a href="${text(url)}"><strong>${text(name)} ${arrow}</strong><span>${text(detail)}</span></a>`).join('')}</section></div>
 <aside><small>Another story</small>${card(byName.get(a.related))}<a class="line" href="/#archive">Browse the archive →</a></aside></article>`,a.art)
}
page('/about/','About',about,`<article class="about"><div><small>About Afterclap</small><h1>How the past turns up in the present.</h1>
<p>An <em>afterclap</em> is an unexpected consequence that turns up when you thought the story was over. A parade ends in Manhattan. A student pilot over Queens steers toward a giant cat.</p>
<p>Afterclap is an illustrated history project from Matthew O’Hair at <a href="https://goodlifegames.io/">Good Life Games</a> in Austin, Texas. We make illustrated films about the decisions, accidents and inventions that still shape ordinary life.</p>
<h2>How we make a story</h2><p>We start with a question and look for the records that can answer it. We check the central claim against independent sources. Sometimes a document shows how one event led to another. Sometimes two people, centuries apart, ran into the same problem. We try to make the difference clear.</p>
<p>AI tools help with research, writing, narration, illustration, animation and independent review. We link the sources in each video description so you can follow the evidence yourself. The drawings illustrate the stories and can simplify details. We identify archival material separately.</p>
<h2 id="corrections">Corrections</h2><p>Spotted an error? <a href="mailto:matthew@goodlifegames.io?subject=Afterclap%20correction">Send us the title, timestamp and source</a>. We check reports against the record and note substantive corrections with the story.</p></div><aside>${image('kids','A child in an oversized hat copies a marching adult.')}<a class="line" href="/#archive">Browse the archive →</a></aside></article>`,'kids')
write('robots.txt',preview?'User-agent: *\nDisallow: /':'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml')
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>')
write('404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page missing · Afterclap</title><link href="/style.css" rel="stylesheet"><main><h1>That page is missing.</h1><a href="/#archive">Find a story in the archive →</a></main></html>')
write('_headers',"/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'\n"+(preview?'  X-Robots-Tag: noindex, nofollow\n':''))
for(const f of ['site.js','style.css',...[...media].map(m=>'media/'+m)])write(f,fs.readFileSync(f))
assert(new Set(out.map(f=>f.path)).size===out.length)
for(const f of out.filter(x=>x.path.endsWith('.html'))){
 for(const [,url] of f.body.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  const path=url.slice(1).split('#')[0]
  assert(out.some(v=>v.path===(path===''||path.endsWith('/')?path+'index.html':path)),url)
 }
}
if(fs.existsSync(folder))fs.renameSync(folder,folder+'-'+Date.now())
fs.mkdirSync(folder)
for(const f of out){let dest=folder+'/'+f.path;fs.mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true});fs.writeFileSync(dest,f.body)}
console.log(folder,urls,out.length)
