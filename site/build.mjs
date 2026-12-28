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
 assert(!publicIds[slug].publishedOn||validDate(publicIds[slug].publishedOn),'Invalid article publication date')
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
 assert(slugOK(slug)&&!['about','media','timeline','years','main'].includes(slug)&&!slug.startsWith('event-'))
 const a=json('articles/'+slug+'.json')
 assert(a.title&&a.summary&&a.heading&&a.paragraphs.length>1&&a.sources.length>=2&&a.alt&&slugOK(a.art)&&byName.has(a.related))
 assert(a.sources.every(([name,detail,url])=>name&&detail&&new URL(url).protocol==='https:'))
 assert(a.short?byName.has(a.short)&&!a.story:typeof a.story==='string'&&slugOK(a.story))
 if(a.published)assert(validDate(a.published),'Invalid article date')
 if(a.timeline){
  const {label,kind,events}=a.timeline
  assert(label&&kind&&Array.isArray(events)&&events.length>=2)
  events.forEach(([year,when,head,description,ref],i)=>{
   assert(Number.isInteger(year)&&(!i||year>=events[i-1][0])&&when&&head&&description&&Number.isInteger(ref)&&a.sources[ref-1],'Invalid timeline or citation for '+slug)
  })
 }
 const proof=fingerprints[slug]=stamp(slug,a)
 const id=a.short?byName.get(a.short).id:publicIds[slug]?.id
 if(!a.short&&publicIds[slug])assert(idOK(id)&&publicIds[slug].story===a.story&&publicIds[slug].verifiedOn.match(/^\d{4}-\d\d-\d\d$/))
 if(!preview&&(!id||approved[slug]!==proof))return null
 return {...a,slug,id,href:'/'+slug+'/',date:a.published||publicIds[slug]?.publishedOn||''}
}).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||Number(!!a.short)-Number(!!b.short)||Number(b.slug==='balloons')-Number(a.slug==='balloons')||a.slug.localeCompare(b.slug))
if(preview)console.log(JSON.stringify(fingerprints,null,2))
else for(const slug of [...Object.keys(publicIds),...Object.keys(approved).filter(k=>json('articles/'+k+'.json').short)])assert(docs.some(d=>d.slug===slug),'Unreviewed changes to '+slug)
assert(docs.length)
const urls=[],out=[]
const versioned=f=>f.replace('.', '-'+hash(f).slice(0,12)+'.')
const css='/'+versioned('style.css'),js='/'+versioned('site.js')
function write(path,body){out.push({path,body})}
const play='<svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path fill="currentColor" d="M1 1 12 7.5 1 14z"/></svg>'
const arrow='<span aria-hidden="true"> ↗</span>'
const brand='<a class="brand" href="/">Afterclap<svg viewBox="0 0 43 39" aria-hidden="true"><path fill="currentColor" d="M16 7q6-6 12 1l6-4-3 7q9 3 4 11l4 6-7-1q-5 8-13 5l-3 7-1-9q-8-1-9-10l-6-2 7-1q-1-5 6-8l-1-7z"/><circle cx="40" cy="13" r="2"/><circle cx="6" cy="31" r="2.4"/></svg></a>'
const about='Afterclap tells true stories about how the past turns up in the present. Watch the films, explore the drawings and see the sources.'
const idea='mailto:matthew@goodlifegames.io?subject=Afterclap%20story%20idea'
const trails=docs.filter(a=>a.timeline).sort((a,b)=>a.timeline.events[0][0]-b.timeline.events[0][0])
const heading=a=>a.timeline.label
const absolute=p=>origin+p
const iso=d=>new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'))
const siteID=origin+'/#site',orgID=origin+'/#afterclap'
const idRef=id=>({'@id':id})
function graph(path,title,desc,pic,a){
 const url=absolute(path),home=path==='/',archive=path==='/timeline/'
 const author={'@type':'Organization','@id':orgID,name:'Afterclap',url:origin+'/',sameAs:[yt],parentOrganization:{'@type':'Organization',name:'Good Life Games',url:'https://goodlifegames.io/'}}
 const site={'@type':'WebSite','@id':siteID,url:origin+'/',name:'Afterclap',publisher:idRef(orgID),inLanguage:'en'}
 const main={'@type':path==='/about/'?'AboutPage':home||archive?'CollectionPage':'WebPage','@id':url+'#page',url,name:title,description:desc,isPartOf:idRef(siteID),inLanguage:'en'}
 const entries=[author,site,main]
 if(!home){
  main.breadcrumb=idRef(url+'#crumbs')
  entries.push({'@type':'BreadcrumbList','@id':url+'#crumbs',itemListElement:[['Afterclap',origin+'/'],[title,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))})
 }
 if(a){
  main.mainEntity=idRef(url+'#article')
  entries.push({'@type':'Article','@id':url+'#article',url,headline:a.title,description:desc,inLanguage:'en',articleSection:a.topic,
   image:[absolute(source(pic))],...(a.date?{datePublished:a.date}:{}),author:idRef(orgID),publisher:idRef(orgID),mainEntityOfPage:idRef(main['@id']),
   citation:a.sources.map(s=>s[2]),...(a.id?{associatedMedia:{'@type':'MediaObject',name:(a.short?byName.get(a.short).title:a.title),url:watch(a.id,!!a.short)}}:{})})
 }else if(home||archive){
  main.mainEntity={'@type':'ItemList',itemListElement:(archive?trails:docs).map((d,i)=>({'@type':'ListItem',position:i+1,name:d.title,url:absolute(d.href)}))}
 }else main.about=idRef(orgID)
 return JSON.stringify({'@context':'https://schema.org','@graph':entries}).replaceAll('<','\\u003c')
}
function page(path,title,desc,body,pic='cat',a){
 const home=path==='/'
 const name=home?'Afterclap — Illustrated history of everyday life':text(title)+(title==='About Afterclap'?'':' · Afterclap')
 const url=origin+path
 urls.push(url)
 write(path.slice(1)+'index.html',`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}</title><meta name="description" content="${text(desc)}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${name}"><meta property="og:url" content="${url}"><meta property="og:description" content="${text(desc)}"><meta property="og:image" content="${origin+source(pic)}">
<meta property="og:type" content="${a?'article':'website'}"><meta property="og:site_name" content="Afterclap"><meta name="twitter:card" content="summary_large_image">
${a?'<meta property="og:image:alt" content="'+text(a.alt)+'">':''}
${home&&!preview?'<meta name="google-site-verification" content="BoAVjF7T5qF1-sDTKhgA61g3hIn0P3fc_FxPAVy9W68"><meta name="msvalidate.01" content="587C366DED4287E127F54BCF6DB85738">':''}
<meta name="robots" content="${preview?'noindex,nofollow':'max-image-preview:large'}">
<script type="application/ld+json">${graph(path,title,desc,pic,a)}</script>
<link rel="icon" href="/media/mark.webp"><link rel="preload" href="/media/fell.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body>
<a class="skip" href="#main">Skip to content</a>
<header>${brand}<nav aria-label="Main"><a href="/#archive">Archive</a><a href="/timeline/">Timeline</a><a href="/about/">About</a><a class="yt" aria-label="YouTube" href="${yt}">YouTube${arrow}</a></nav></header>
<main id="main">${body}</main>
<footer><section><h2>What have you always wondered?</h2><p>A strange rule, a family custom, a detail you can’t explain.</p><a href="${idea}">Suggest a story${arrow}</a></section><div>${brand}<p>A <a href="https://goodlifegames.io/">Good Life Games</a> project</p><a href="/about/#corrections">Corrections</a></div></footer>${preview?'':`<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"11baca3ceb7746049a10cd1557989a36","spa":false}'></script>`}</body></html>`)
}
const watch=(id,short=false)=>'https://www.youtube.com/'+(short?'shorts/':'watch?v=')+id
const image=(art,alt='',lazy=false)=>`<img class="ink" src="${source(art)}" alt="${text(alt)}" ${lazy?'loading="lazy"':''}>`
const card=(s,related=false)=>{
 let article=docs.find(d=>d.short===s.art)||s
 return `<a href="${article.href||watch(s.id,true)}" class="card" ${article.href?'data-notes="yes"':''} data-topic="${text(s.topic)}" data-type="${s.short||!s.slug?'Shorts':'Films'}">
 <div class="drawing">${image(s.art,'',true)}<span class="mini">${play}</span></div>
 <div><small>${text(s.topic)} · ${s.short||!s.slug?'Short':'Film'}</small>
 <h3>${text(s.title)}${article.href?'':arrow}</h3></div></a>`
}
const readNext=a=>{
 const other=docs.filter(b=>a!==b&&b.short!==a.related)
 const similar=other.filter(b=>b.topic===a.topic)
 const related=similar.length?similar:other.slice(0,2)
 return related.length?`<section class="bookmarks"><small>${similar.length?'More in '+text(a.topic):'More illustrated stories'}</small>${related.slice(0,3).map(b=>`<a href="${b.href}">${text(b.title)} →</a>`).join('')}</section>`:''
}
const hero=docs[0]
const trailLink=a=>'/timeline/#'+a.slug
const times=a=>[a.timeline.events[0][0],a.timeline.events.at(-1)[1]==='Today'?'Today':a.timeline.events.at(-1)[0]].join(' – ')


const archive=[...docs.filter(a=>!a.short),...shorts]
const chips=['All','Stories with notes',...(docs.some(a=>!a.short)?['Films','Shorts']:[]),...new Set(archive.map(s=>s.topic))]
const actions=a=>a.id?`<a class="button" data-video="${a.id}" href="${watch(a.id,!!a.short)}">${play} Watch ${a.short?'short':'film'} <span>${a.duration}</span></a>`:'<strong>Review copy · film pending</strong>'
const feature=(a,home)=>`<section class="feature ${a.art}"><div class="intro"><small>${home?'Featured story':'Behind the story'} &nbsp; / &nbsp; ${text(a.topic)}</small>
<h1>${text(a.title)}</h1><p>${text(a.summary)}</p>
<div class="actions">${actions(a)}<a class="line" href="${home?a.href+'#notes':'#notes'}">${home?'Read the story →':'Read the notes ↓'}</a></div></div>
<div class="picture">${image(a.art,a.alt)}${a.artNote?'<span class="scale">'+text(a.artNote)+'</span>':''}<span class="trail" aria-hidden="true"><svg viewBox="0 0 310 88"><path d="M3 13 Q 79 135 280 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="7 7"/><path fill="currentColor" d="M280 8l6 3 8-9-3 10q10 3 5 12l6 5-9-2q-5 8-15 2l-5 6 1-8q-8-4-2-12l-6-6 10 3z"/><circle fill="currentColor" cx="306" cy="15" r="2.5"/></svg></span></div></section>`
page('/','Afterclap',about,`${feature(hero,true)}
<a href="/timeline/" class="teaser"><small>Explore the timeline</small><span>How does one thing lead to another?</span><b aria-hidden="true">⟶</b></a>
<section id="archive"><div class="bar"><h2>The archive</h2><div class="filters" hidden>${chips.map((c,i)=>`<button type="button" aria-pressed="${!i}">${text(c)}</button>`).join('')}</div></div>
<p class="sr" role="status"></p><div class="cards">${archive.map(s=>card(s)).join('')}</div></section>
<section class="collection"><h2>Nine questions in one sitting</h2><a href="${watch('4Y6FXB7p4-8')}">Watch the original collection · 10:43 ${arrow}</a></section>`,hero.art)
for(const a of docs){
 const plates=a.plates?`<figure><div class="plates">${['I','XX'].map(n=>{media.add(n+'.jpg');return `<a href="/media/${n}.jpg"><img loading="lazy" src="/media/${n}.jpg" alt="Enlarge portrait ${n} from The Pocket Lavater">Plate ${n} ${arrow}</a>`}).join('')}</div><figcaption>${text(a.caption)}</figcaption></figure>`:''
 const extra=a.extra?`<figure>${image(a.extra,a.extra==='farm'?'Farmhouse above a long shaft with a charge at the bottom':'A balloon cat held by a line of parade handlers',true)}<figcaption>${text(a.caption)}</figcaption></figure>`:''
 page(a.href,a.title,a.summary,`${feature(a,false)}<article id="notes"><div><small>From the research</small><div class="byline">By <a href="/about/">Afterclap</a>${a.date?' · Published <time datetime="'+a.date+'">'+iso(a.date)+'</time>':''}</div><h2>${text(a.heading)}</h2>
 ${a.paragraphs.map((p,i)=>`<p>${text(p)}</p>${i===(a.plates?2:a.paragraphs.length-1)?plates+extra:''}`).join('')}
 <section class="sources"><h2>Sources</h2>${a.sources.map(([name,detail,url],i)=>`<a id="source-${i+1}" href="${text(url)}"><strong>${text(name)} ${arrow}</strong><span>${text(detail)}</span></a>`).join('')}</section></div>
 <aside>${a.timeline?`<a class="rail" href="${trailLink(a)}"><small>Follow the timeline →</small><span>${times(a)}</span>${a.timeline.events.map(e=>`<i>${text(e[2])}</i>`).join('')}</a>`:''}<small>Another story</small>${card(byName.get(a.related))}${readNext(a)}<a class="line" href="/#archive">Browse the archive →</a></aside></article>`,a.art,a)
}
page('/about/','About Afterclap','Meet the illustrated history project from Good Life Games. Learn how we research and illustrate each story, suggest a question or send a correction.',`<article class="about"><div><small>About Afterclap</small><h1>How the past turns up in the present.</h1>
<p>An <em>afterclap</em> is an unexpected consequence that turns up when you thought the story was over. A parade ends in Manhattan. A student pilot over Queens steers toward a giant cat.</p>
<p>Afterclap is an illustrated history project from Matthew O’Hair at <a href="https://goodlifegames.io/">Good Life Games</a> in Austin, Texas. We make illustrated films about the decisions, accidents and inventions that still shape ordinary life.</p>
<h2>How we make a story</h2><p>We start with a question and look for the records that can answer it. We check the central claim against independent sources. Sometimes a document shows how one event led to another. Sometimes two people, centuries apart, ran into the same problem. We try to make the difference clear.</p>
<p>AI tools help with research, writing, narration, illustration, animation and independent review. We link the sources in each video description so you can follow the evidence yourself. The drawings illustrate the stories and can simplify details. We identify archival material separately.</p>
<h2>On this site</h2><p>We use Cloudflare Web Analytics to count visits and see which sites send readers here. The YouTube player loads when you choose to watch. You can also <a href="/timeline/">explore the timeline</a> without pressing play.</p><h2 id="corrections">Corrections</h2><p>Spotted an error? <a href="mailto:matthew@goodlifegames.io?subject=Afterclap%20correction">Send us the title, timestamp and source</a>. We check reports against the record and note substantive corrections with the story.</p></div><aside>${image('kids','A child in an oversized hat copies a marching adult.')}<a class="line" href="/#archive">Browse the archive →</a></aside></article>`,'kids')
const event=(a,e,i)=>`<li id="event-${a.slug}-${i+1}" tabindex="-1"><time>${text(e[1])}</time><div><h3>${text(e[2])}</h3><p>${text(e[3])}</p><a class="cite" href="${a.href}#source-${e[4]}">Source · ${text(a.sources[e[4]-1][0])} ↗</a></div></li>`
const chronological=trails.flatMap(a=>a.timeline.events.map((e,i)=>({a,e,i}))).sort((x,y)=>(x.e[1]==='Today'?Infinity:x.e[0])-(y.e[1]==='Today'?Infinity:y.e[0]))
const startTrail=trails.find(a=>a.slug==='messines')||trails[0]
const storyPicker=`<nav class="pick" aria-label="Choose a story">${trails.map(a=>`<a href="#${a.slug}">${image(a.art)}<span><b>${text(heading(a))}</b><small>${times(a)}</small></span></a>`).join('')}</nav>`
function sequence(a){
 const t=a.timeline
 const next=trails[(trails.indexOf(a)+1)%trails.length]
 return `<section class="sequence" id="${a.slug}" tabindex="-1"><div class="lead"><div><small>${text(t.kind)} &nbsp; / &nbsp; ${times(a)}</small><h2>${text(a.title)}</h2><a class="line" href="${a.href}">Read the story →</a></div><div class="vignette">${image(a.art,a.alt)}${a.artNote?'<span class="scale">'+text(a.artNote)+'</span>':''}</div></div>
 <ol class="events">${t.events.map((e,i)=>event(a,e,i)).join('')}</ol>
 <div class="endlinks"><a class="line" href="${a.href}">Read &amp; watch →</a><a href="#${next.slug}">Next · ${text(heading(next))} →</a></div></section>`
}
page('/timeline/','Illustrated history timeline','Follow the history of everyday things, from silver half dimes to Swiss cheese. Explore a story through time or compare events by year.',`
<div class="clock"><div><h1>The timeline</h1><p>Follow one story through time or browse these events by year.</p></div>
<nav aria-label="Timeline view" class="modes"><a href="#${startTrail.slug}">By story</a><a href="#years">By year</a></nav></div>
<div class="atlas">${storyPicker}<div class="panels">${trails.map(sequence).join('')}</div></div>
<section id="years" tabindex="-1"><h2>Across the years</h2><p>Events from different stories share a calendar. Follow a story to see how its events connect.</p>
<ol class="calendar">${chronological.map(({a,e,i})=>`<li><time>${text(e[1])}</time>${image(a.art,'',true)}<div><a href="#event-${a.slug}-${i+1}"><small>${text(heading(a))} →</small><h3>${text(e[2])}</h3></a><p>${text(e[3])}</p></div></li>`).join('')}</ol></section>`,'belgium')
if(!preview)write('70b92f8aac318198381af5b758355d96.txt','70b92f8aac318198381af5b758355d96')
write('robots.txt',preview?'User-agent: *\nDisallow: /':'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml')
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>')
write('404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page missing · Afterclap</title><link href="${css}" rel="stylesheet"><main><h1>That page is missing.</h1><a href="/#archive">Find a story in the archive →</a></main></html>`)
write('_headers',"/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com/beacon.min.js; connect-src 'self' https://cloudflareinsights.com/cdn-cgi/rum; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'\n"+(preview?'  X-Robots-Tag: noindex, nofollow\n':''))
for(const f of ['site.js','style.css']){
 write(versioned(f),fs.readFileSync(f))
 // Also serve existing HTML documents cached before the move to versioned assets.
 write(f,fs.readFileSync(f))
}
for(const m of media)write('media/'+m,fs.readFileSync('media/'+m))
assert(new Set(out.map(f=>f.path)).size===out.length)
const emitted=out.filter(f=>f.path.endsWith('.html'))
for(const f of emitted){
 if(f.path==='404.html')continue
 const schema=JSON.parse(f.body.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 assert(schema['@graph'].some(node=>node.url===origin+'/'+f.path.replace(/index.html$/,'')))
 const ids=[...f.body.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size,'Duplicate HTML id')
 for(const [,local,anchor] of f.body.matchAll(/href="(\/[^"#]*)?#([^"]+)"/g)){
  const target=local?emitted.find(v=>v.path===local.slice(1)+'index.html'):f
  assert(target?.body.includes(' id="'+anchor+'"'),f.path+' broken anchor '+anchor)
 }
}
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
