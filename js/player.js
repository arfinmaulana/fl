import {oil,source} from '../data/videos.js'
import {add,link,button} from './views.js'
import {session,validate} from './cues.js'

let loading
function api(){
 if(window.YT?.Player)return Promise.resolve(window.YT)
 if(loading)return loading
 loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  const fail=()=>{
   script.remove()
   loading=null
   clearTimeout(timeout)
   reject(Error('YouTube tidak dapat dimuat. Periksa sambungan internet.'))
  }
  const timeout=setTimeout(fail,12000)
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);resolve(window.YT)}
  script.onerror=fail
  script.src='https://www.youtube.com/iframe_api'
  document.head.append(script)
 })
 return loading
}
const reasons={
 2:'Alamat video tidak valid.',5:'Peramban tidak bisa memutar video ini.',
 100:'Video bersifat pribadi atau tidak tersedia.',
 101:'Pemilik video tidak mengizinkan pemutaran di sini.',
 150:'Pemilik video tidak mengizinkan pemutaran di sini.',
 153:'YouTube tidak dapat mengenali halaman asal.'
}
function simulation(stage,changed){
 stage.className='sim'
 add(stage,'p','Simulasi lokal · Skema batang pengukur')
 const img=add(stage,'img')
 img.src='./assets/images/jejak.svg'
 img.alt='Ujung jejak oli berada di antara kedua tanda.'
 const slider=add(stage,'input')
 slider.type='range'
 slider.min=0
 slider.max=oil.simulationDuration
 slider.step=.1
 slider.value=0
 slider.setAttribute('aria-label','Posisi simulasi dalam detik')
 const clock=add(stage,'p')
 let position=0,start=0,state=2
 const now=()=>Math.min(oil.simulationDuration,position+(state===1?(performance.now()-start)/1000:0))
 const control=button(stage,'Putar',()=>state===1?player.pauseVideo():player.playVideo())
 control.style.color='#a8dcff'
 const draw=()=>{
  const t=now()
  slider.value=t
  clock.textContent=Math.floor(t)+' / '+oil.simulationDuration+' detik'
 }
 function set(next){
  position=now()
  start=performance.now()
  state=next
  control.textContent=next===1?'Jeda':'Putar'
  draw()
  changed(next)
 }
 const player={
  getCurrentTime:now,getDuration:()=>oil.simulationDuration,getPlayerState:()=>state,
  pauseVideo:()=>set(2),playVideo:()=>{if(now()>=oil.simulationDuration)position=0;set(1)},
  seekTo(t){position=t;start=performance.now();draw()},
  update(){draw();if(now()>=oil.simulationDuration)set(0)},
  destroy(){state=0}
 }
 slider.oninput=()=>player.seekTo(Number(slider.value))
 draw()
 return player
}

export function mount({area,end}){
 let player,timer,deadline,attempt=0,local=false,flow,ready=false
 const stage=add(area,'div')
 stage.id='stage'
 const panel=add(area,'div')
 panel.id='panel'
 const message=add(area,'div','','status')
 message.setAttribute('role','status')
 const actions=add(area,'div')
 const reset=button(area,'Ulangi dari awal',()=>{
  flow.reset()
  end.open=false
  panel.replaceChildren()
  play(0)
 })
 reset.hidden=true
 add(area,'p',oil.mode==='uji'?'Video uji dari '+oil.credit+'. Kendaraan pada video berbeda dari unit praktik.':'Video dari '+oil.credit+'.','muted')
 link(area,'Buka di YouTube · Bahasa '+oil.language,source)
 add(area,'p','Jika kamu membuka YouTube langsung, pertanyaan tidak akan muncul.','muted')
 function stop(){clearInterval(timer);clearTimeout(deadline)}
 function clean(){
  attempt++
  stop()
  ready=false
  player?.destroy()
  player=null
  stage.className=''
  stage.replaceChildren()
  panel.replaceChildren()
  actions.replaceChildren()
  reset.hidden=true
 }
 function options(error=''){
  clean()
  message.textContent=error
  button(actions,error?'Coba lagi':'Muat video YouTube',()=>start(false),'primary')
  add(actions,'p','YouTube memerlukan internet dan menerima permintaan setelah kamu memilih untuk memuat video.','muted')
  button(actions,'Coba simulasi lokal',()=>start(true))
  add(actions,'p','Latihan jeda dan ulang dengan gambar tanpa suara.','muted')
 }
 function play(from){
  if(from!==null)player.seekTo(from,true)
  message.textContent=local?'':'Jika video belum berjalan, tekan Putar di pemutar.'
  player.playVideo()
 }
 function resume(replay){
  const from=flow.resume(replay)
  if(from===undefined)return
  panel.replaceChildren()
  play(from)
 }
 function ask({cue,missed}){
  player.pauseVideo()
  message.textContent=''
  const status=add(panel,'div','','status')
  status.setAttribute('role','status')
  status.textContent=missed?'Kamu melewati titik jeda. Tinjau adegan atau pilih jawaban.':'Video dijeda. Pilih satu jawaban.'
  const question=add(panel,'h2',cue.question)
  question.tabIndex=-1
  const choices=add(panel,'div','','group')
  const feedback=add(panel,'p','','status')
  feedback.setAttribute('role','status')
  const next=add(panel,'div')
  if(missed)button(next,'Tinjau adegan',()=>resume(true))
  for(const choice of cue.choices){
   const b=button(choices,choice.label,()=>{
    const answer=flow.answer(choice.id)
    if(!answer)return
    b.setAttribute('aria-pressed','true')
    for(const option of choices.children)option.disabled=true
    status.textContent='Jawabanmu'
    feedback.classList.add(answer.correct?'good':'bad')
    feedback.textContent=(answer.correct?'✓ Tepat. ':'↺ Belum tepat. ')+answer.why
    next.replaceChildren()
    const go=button(next,'Lanjutkan video',()=>resume(false),'primary')
    button(next,'Ulangi adegan',()=>resume(true))
    go.focus({preventScroll:true})
   })
   b.setAttribute('aria-pressed','false')
  }
  question.focus({preventScroll:true})
 }
 function tick(){
  if(!ready||document.hidden||player.getPlayerState()!==1)return
  const hit=flow.tick(player.getCurrentTime())
  if(hit){stop();ask(hit)}
  else player.update?.()
 }
 function changed(state){
  if(!ready)return
  stop()
  if(document.hidden)return
  if(state===1){
   try{validate(oil,player.getDuration())}catch(e){options(e.message);return}
   message.textContent=''
   timer=setInterval(tick,200)
   tick()
  }else if(state===0){
   end.open=true
   message.textContent='Selesai. Baca ringkasan di bawah.'
  }else if(state===3)deadline=setTimeout(()=>options('Video terlalu lama dimuat.'),20000)
 }
 async function start(sim){
  clean()
  const token=attempt
  local=sim
  flow=session(oil.cues)
  end.open=false
  message.textContent=''
  if(sim){
   try{validate(oil,oil.simulationDuration)}catch(e){options(e.message);return}
   player=simulation(stage,changed)
   ready=true
   reset.hidden=false
   player.playVideo()
   return
  }
  if(!navigator.onLine){options('Sambungkan internet untuk menonton video.');return}
  message.textContent='Menghubungkan ke YouTube…'
  button(actions,'Coba simulasi lokal',()=>start(true))
  try{
   const YT=await api()
   if(token!==attempt)return
   deadline=setTimeout(()=>options('Pemutar YouTube tidak merespons.'),15000)
   const current=fn=>event=>{if(token===attempt)fn(event)}
   player=new YT.Player(add(stage,'div'),{
    videoId:oil.youtubeId,width:'100%',height:'100%',
    playerVars:{origin:location.origin,playsinline:1,controls:1,autoplay:0},
    events:{
     onReady:current(()=>{
      clearTimeout(deadline)
      ready=true
      reset.hidden=false
      message.textContent='Tekan Putar di pemutar YouTube.'
     }),
     onStateChange:current(e=>changed(e.data)),
     onError:current(e=>options((reasons[e.data]||'Video tidak tersedia.')+' ('+e.data+')')),
     onAutoplayBlocked:current(()=>{message.textContent='Tekan Putar di pemutar untuk melanjutkan.'})
    }
   })
  }catch(e){if(token===attempt)options(e.message)}
 }
 function visible(){if(ready)changed(player.getPlayerState())}
 function offline(){if(!local&& (player||loading&&message.textContent.includes('Menghubungkan')))options('Sambungan internet terputus.')}
 document.addEventListener('visibilitychange',visible)
 window.addEventListener('offline',offline)
 options()
 return ()=>{
  clean()
  document.removeEventListener('visibilitychange',visible)
  window.removeEventListener('offline',offline)
 }
}
