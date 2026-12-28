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
   card.hidden=!['All',card.dataset.topic,card.dataset.type].includes(selection)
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
