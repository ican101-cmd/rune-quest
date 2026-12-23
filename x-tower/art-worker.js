// Scope limited to the game's shared images. Leave navigation and player data alone.
const revisions={"p0.webp":"3709e77f0da2","p2.webp":"c2dfa161849c","p3.webp":"335a3fe7facd","p8.webp":"98a2398832c0","spirits0.webp":"32066b8a1158","spirits1.webp":"ee174ba2025e","icon192.png":"61ab82cab826","icon512.png":"311803476e4c"}
const cacheName='xtower-shared-art-v1'
const scope=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET'||!request.url.startsWith(scope))return
 const name=request.url.slice(scope.length)
 if(!Object.hasOwn(revisions,name))return
 const key=request.url+'?rev='+revisions[name]
 event.respondWith((async()=>{
  let cache
  try{
   cache=await caches.open(cacheName)
   const hit=await cache.match(key)
   if(hit&&request.cache!=='reload')return hit
  }catch{}
  const res=await fetch(key,{cache:'no-cache'})
  if(cache&&res.ok&&res.headers.get('content-type')?.startsWith('image/')){
   try{await cache.put(key,res.clone())}catch{}
  }
  return res
 })())
})
