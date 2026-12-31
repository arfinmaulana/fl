const prefix='pemeliharaan-engine:'+self.registration.scope+'|'
const cacheName=prefix+'0.1.0'
const urls=[
 'index.html','manifest.webmanifest','styles/app.css',
 ...['app','views','player','cues','install'].map(name=>'js/'+name+'.js'),
 'data/topics.js','data/videos.js',
 ...['icon.svg','16.png','32.png','180.png','192.png','512.png','maskable-512.png'].map(name=>'assets/icons/'+name),
 ...['pelumasan','pendinginan','jejak','label','cairan'].map(name=>'assets/images/'+name+'.svg')
].map(file=>new URL(file,self.registration.scope).href)
self.oninstall=event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls)))
self.onmessage=event=>{if(event.data==='activate')event.waitUntil(self.skipWaiting())}
self.onactivate=event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})())
self.onfetch=event=>{
 const req=event.request
 if(req.method!=='GET')return
 const local=url=>caches.open(cacheName).then(cache=>cache.match(url))
 if(req.mode==='navigate'&&[self.registration.scope,urls[0]].includes(req.url.split('#')[0])){
  event.respondWith(fetch(req).then(r=>r.ok?r:local(urls[0])).catch(()=>local(urls[0])))
 }else if(urls.includes(req.url.split('#')[0]))event.respondWith(local(req.url).then(r=>r||fetch(req)))
}

