// Naikkan angka versi setiap kali file aplikasi diganti
const V='rutin60-v1',F=['./','index.html','bank.js','app.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rutin60-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Utamakan versi terbaru dari internet, pakai simpanan saat luring
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||Response.error())))});
