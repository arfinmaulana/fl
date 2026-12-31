import {button} from './views.js'
let promptEvent,slot
function refresh(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
 document.querySelectorAll('.install').forEach(a=>a.hidden=installed)
 slot?.replaceChildren()
 if(installed&&slot)slot.textContent='Kamu sudah membuka aplikasi dari layar utama.'
 if(slot&&promptEvent&&!installed)button(slot,'Pasang aplikasi',async()=>{
  const event=promptEvent
  promptEvent=null
  refresh()
  await event.prompt()
 },'primary')
}
export function offer(el){slot=el;refresh()}
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 promptEvent=event
 refresh()
})
window.addEventListener('appinstalled',()=>{promptEvent=null;refresh()})
if(isSecureContext&&'serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(reg=>{
  const update=document.querySelector('#update')
  function check(){
   if(!reg.waiting||!navigator.serviceWorker.controller)return
   update.hidden=false
   update.onclick=()=>{
    if(location.hash.startsWith('#/video/'))return
    navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true})
    reg.waiting?.postMessage('activate')
   }
  }
  check()
  reg.addEventListener('updatefound',()=>reg.installing?.addEventListener('statechange',check))
 }).catch(()=>console.warn('Penyimpanan luring tidak tersedia.'))
}
