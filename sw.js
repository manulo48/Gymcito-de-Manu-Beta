/* Fase 5: caché solo de archivos públicos del frontend, nunca de registros privados. */
const CACHE='ascenso-muscular-fase5-v1';
const SHELL=['./','./index.html','./app.js','./cloud-config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(names=>Promise.all(names.filter(x=>x!==CACHE).map(x=>caches.delete(x)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 if(q.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(fetch(q).then(r=>{
   if(r.ok&&(q.mode==='navigate'||SHELL.some(x=>u.pathname.endsWith(x.replace(/^\.\//,''))))) {
    const copy=r.clone();caches.open(CACHE).then(c=>c.put(q,copy));
   }
   return r;
 }).catch(()=>caches.match(q).then(c=>c||(q.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
