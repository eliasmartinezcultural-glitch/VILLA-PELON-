const CACHE="villa-pelon-shell-v050";
const CORE=["./","./index.html","./core.js?v=0.32","./manifest.webmanifest","./assets/cusi.svg","./assets/lechu.svg","./assets/zori.svg","./assets/villa-pelon-icon.svg","./assets/villa-pelon-logo.svg","./assets/villa-pelon-share.svg","./assets/villa-pelon-share.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("villa-pelon-shell-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==="navigate"){event.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy));return res}).catch(()=>caches.match("./index.html")));return}
 if(decodeURIComponent(new URL(req.url).pathname).endsWith("/villa-pelon-musica.mp3")||decodeURIComponent(new URL(req.url).pathname).endsWith("/Bemoles Acústico - Eterno Amor.mp3")){event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})));return}
 if(new URL(req.url).pathname.endsWith(".js")){event.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req)));return}event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res})));
});