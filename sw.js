// Red primero (para ver siempre la última versión); copia guardada si no hay conexión.
const CACHE="apuntes-daw-v1",FILES=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("apuntes-daw-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(r,c)))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true})));
});
