import {topics} from '../data/topics.js'
import {oil,source} from '../data/videos.js'
export const main=document.querySelector('main')
export function add(parent,tag,text,cls){
 const el=document.createElement(tag)
 if(text)el.textContent=text
 if(cls)el.className=cls
 parent.append(el)
 return el
}
export function link(parent,label,url,cls){
 const a=add(parent,'a',label,cls)
 a.href=url
 if(!url.startsWith('#')){a.target='_blank';a.rel='noopener'}
 return a
}
export function button(parent,label,fn,cls){
 const b=add(parent,'button',label,cls)
 b.onclick=fn
 return b
}
const heading=t=>add(main,'h2',t)
const p=t=>add(main,'p',t)
function line(path){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 32 32')
 svg.setAttribute('aria-hidden','true')
 const d=document.createElementNS(svg.namespaceURI,'path')
 d.setAttribute('d',path)
 svg.append(d)
 return svg
}
export function home(){
 add(main,'h1','Persiapan praktik')
 p('Kenali komponen dan amati cara membaca hasil pemeriksaan. Pilih salah satu topik.')
 const group=add(main,'div','','group topics')
 for(const [key,t] of Object.entries(topics)){
  const a=link(group,'','#/'+key,'row')
  a.append(line(key==='pelumasan'?'M16 2C12 9 6 14 6 20a10 10 0 0 0 20 0C26 14 20 9 16 2ZM11 20q0 4 4 5':'M3 16a13 13 0 1 1 26 0a13 13 0 1 1-26 0M9 22l13-13M7 15h2M16 7v2M23 15h2'))
  add(add(a,'span',t.name),'small',t.brief)
  a.append(line('M12 7l9 9-9 9'))
 }
 heading('Sebelum menonton')
 const box=add(main,'div','','box')
 add(box,'p','Video akan berhenti sejenak. Pilih jawaban, baca penjelasannya, lalu lanjutkan atau ulangi adegan.')
 add(box,'small','Video memerlukan internet.')
 link(main,'Cara memasang aplikasi','#/pasang','install')
}
function summary(t,open=false){
 const d=add(main,'details')
 add(d,'summary','Ringkasan')
 add(d,'p',t.summary)
 d.open=open
 return d
}
export function topic(key){
 const t=topics[key]
 add(main,'h1',key==='pelumasan'?'Label dan jejak oli':'Sistem dan tutup radiator')
 p(t.goal)
 if(t.safety)add(main,'aside',t.safety,'box warning')
 if(key==='pelumasan')link(main,'Buka demonstrasi','#/video/oli','primary')
 else add(main,'p','Demonstrasi sedang disiapkan untuk pemeriksaan sistem dan tutup radiator.','status')
 for(const [title,...items] of t.sections){
  heading(title)
  for(const item of items){
   if(typeof item==='string'){p(item);continue}
   const [name,alt,caption]=item
   const f=add(main,'figure')
   const src='./assets/images/'+name+'.svg'
   const a=link(f,'',src)
   a.title='Perbesar gambar di tab baru'
   const img=add(a,'img')
   img.alt=alt+' Buka gambar besar di tab baru.'
   img.src=src
   add(f,'figcaption',caption+' Ketuk untuk memperbesar.')
  }
  if(key==='pendinginan'&&title.startsWith('Memeriksa'))add(main,'p','Demonstrasi sedang disiapkan','muted')
 }
 summary(t,true)
 if(key==='pelumasan')link(main,'Buka demonstrasi','#/video/oli','primary')
 link(main,'Kembali ke beranda','#/')
}
export function demo(){
 add(main,'h1','Ketinggian oli')
 p('Amati batang pengukur. Tetap di halaman ini atau keluar dari layar penuh saat video berhenti untuk melihat pertanyaan.')
 const area=add(main,'section')
 const end=summary(topics.pelumasan)
 link(main,'Kembali ke materi','#/pelumasan')
 link(main,'Topik berikutnya · Sistem pendinginan','#/pendinginan')
 return {area,end}
}
export function help(){
 add(main,'h1','Bantuan')
 heading('Belajar sebelum praktik')
 p('Pilih topik di beranda. Ketuk skema untuk melihatnya lebih besar. Buka demonstrasi oli dan tekan Putar setelah video dimuat.')
 p('Saat video berhenti, keluar dari layar penuh dan gulir ke pertanyaan di bawah video. Pilih jawaban, lalu lanjutkan atau ulangi adegan. Untuk mencoba jawaban lain, pilih Ulangi dari awal.')
 heading('Jika video tidak terbuka')
 p('Periksa koneksi dan coba lagi, atau pilih simulasi lokal. Setelah materi tersimpan di peramban, teks dan gambar bisa dibaca tanpa internet. Pemasangan aplikasi bersifat pilihan.')
 link(main,'Cara memasang aplikasi','#/pasang','install')
 heading('Sumber dan ilustrasi')
 p('Materi disusun untuk persiapan praktik. Contoh label mengacu pada API Motor Oil Guide. Skema dibuat khusus untuk media ini. Ikuti petunjuk guru dan manual unit saat praktik.')
 link(main,'Video '+oil.credit+' di YouTube · tanpa pertanyaan',source)
 link(main,'Beranda','#/')
}
export function install(){
 add(main,'h1','Memasang aplikasi')
 p('Kamu bisa belajar langsung di peramban. Untuk membuka materi dari layar utama, gunakan pilihan yang tersedia di perangkatmu.')
 const slot=add(main,'div')
 heading('Android dan komputer')
 p('Buka menu peramban. Jika tersedia, pilih Instal aplikasi atau Tambahkan ke layar utama, lalu ikuti petunjuk yang muncul.')
 heading('Safari di iPhone')
 p('Ketuk Bagikan, pilih Tambah ke Layar Utama, aktifkan Buka sebagai App jika tersedia, lalu ketuk Tambah.')
 p('Jika pilihan itu tidak muncul, simpan halaman sebagai penanda. Video YouTube tetap memerlukan internet.')
 link(main,'Kembali ke beranda','#/')
 return slot
}
