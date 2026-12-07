const PREFIX='euc-battery-';
const CACHE=PREFIX+'v2.0';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);return response}catch(e){return (await caches.open(CACHE)).match('./index.html')}})());return;}
event.respondWith(caches.open(CACHE).then(cache=>cache.match(r)).then(hit=>hit||fetch(r)));});
