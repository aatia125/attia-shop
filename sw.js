const V='attia-v1';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','xlsx.full.min.js','html2canvas.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
