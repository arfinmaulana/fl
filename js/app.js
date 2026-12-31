import * as v from './views.js'
import {topics} from '../data/topics.js'
import {offer} from './install.js'
import {mount} from './player.js'
const $=s=>document.querySelector(s)
const menu=$('#menu'),links=$('#links'),back=$('#back')
function toggle(open){
 links.hidden=!open
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggle(links.hidden)
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!links.hidden){toggle(false);menu.focus()}})
let dispose
function render(){
 dispose?.()
 dispose=null
 toggle(false)
 const key=location.hash.slice(2)
 const video=key==='video/oli'
 v.main.replaceChildren()
 let title='Pemeliharaan Engine',slot
 back.replaceChildren()
 back.href=video?'#/pelumasan':'#/'
 back.setAttribute('aria-label',video?'Kembali ke pelumasan':'Kembali ke beranda')
 if(!key){
  back.removeAttribute('href')
  back.removeAttribute('aria-label')
  const img=v.add(back,'img')
  img.src='./assets/icons/icon.svg'
  img.alt=''
  img.style.width='32px'
  v.home()
 }else{
  back.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'
  if(Object.hasOwn(topics,key)){title=topics[key].name;v.topic(key)}
  else if(video){title='Demonstrasi oli';dispose=mount(v.demo())}
  else if(key==='bantuan'){title='Bantuan';v.help()}
  else if(key==='pasang'){title='Pemasangan';slot=v.install()}
  else if(['video/sistem','video/tutup'].includes(key)){location.replace('#/pendinginan');return}
  else{title='Halaman tidak ditemukan';v.add(v.main,'h1',title);v.link(v.main,'Beranda','#/')}
 }
 $('#title').textContent=document.title=title
 $('footer').hidden=video
 offer(slot)
 v.main.focus({preventScroll:true})
 scrollTo(0,0)
}
const network=()=>$('#offline').hidden=navigator.onLine
window.addEventListener('online',network)
window.addEventListener('offline',network)
network()
window.addEventListener('hashchange',render)
render()
