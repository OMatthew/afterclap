const filters=document.querySelector('.filters')
if(filters){
 filters.hidden=false
 filters.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button)return
  const selection=button.textContent
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b===button))
  let count=0
  for(const card of document.querySelectorAll('#archive .card')){
   card.hidden=selection==='Stories with notes'?card.dataset.notes!=='yes':!['All',card.dataset.topic,card.dataset.type].includes(selection)
   if(!card.hidden)count++
  }
  document.querySelector('[role=status]').textContent=count+' stories shown'
 })
}
for(const a of document.querySelectorAll('[data-video]')){
 a.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  if(!window.HTMLDialogElement)return
  event.preventDefault()
  const dialog=document.createElement('dialog')
  dialog.setAttribute('aria-label',document.querySelector('h1').textContent)
  const iframe=document.createElement('iframe')
  iframe.title=dialog.getAttribute('aria-label')
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
  iframe.src='https://www.youtube-nocookie.com/embed/'+a.dataset.video+'?autoplay=1&rel=0'
  const direct=document.createElement('a')
  direct.href=a.href
  direct.textContent='Watch on YouTube ↗'
  const close=document.createElement('button')
  close.textContent='Close ×'
  close.onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.onclose=()=>{dialog.remove();a.focus({preventScroll:true})}
  if(a.href.includes('/shorts/'))dialog.className='short'
  dialog.append(close,direct,iframe)
  document.body.append(dialog)
  dialog.showModal()
 })
}

// The dates and sources are ordinary HTML links even without scripting.
const atlas=document.querySelector('.atlas')
if(atlas){
 const years=document.querySelector('#years')
 const modes=[...document.querySelectorAll('.modes a')]
 const choices=[...atlas.querySelectorAll('.pick a')]
 const panels=[...atlas.querySelectorAll('.sequence')]
 const show=(jump=false)=>{
  const calendar=location.hash==='#years'
  const point=document.getElementById(location.hash.slice(1))?.closest('.events li')
  const active=point?.closest('.sequence')||panels.find(p=>'#'+p.id===location.hash)||panels.find(p=>'#'+p.id===modes[0].hash)||panels[0]
  const current=(link,yes)=>yes?link.setAttribute('aria-current','true'):link.removeAttribute('aria-current')
  years.hidden=!calendar
  atlas.hidden=calendar
  panels.forEach(p=>p.hidden=p!==active)
  choices.forEach(c=>current(c,c.hash==='#'+active.id))
  modes.forEach((c,i)=>current(c,i===Number(calendar)))
  if(!calendar)modes[0].hash=active.id
  if(jump||point){
   const target=point||(calendar?years:active)
   target.focus({preventScroll:true})
   const top=document.querySelector('.clock')
   const dest=point||matchMedia('(max-width:790px)').matches&&!calendar?target:top
   dest.scrollIntoView({block:'start'})
  }
 }
 show(false)
 addEventListener('hashchange',()=>show(true))
 atlas.querySelector('.pick').addEventListener('click',e=>{
  if(e.target.closest('a')?.hash===location.hash)show(true)
 })
}
