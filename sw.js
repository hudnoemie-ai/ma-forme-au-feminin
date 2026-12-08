const C='popi-v18';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','css/popi.css','icons/icons.js','js/data.js','js/poses.js','js/mechants.js','js/popi.js','js/rooms.js','js/saisons.js','js/core.js','js/analyse.js','js/ui.js','js/voyage.js','js/decor.js','js/screens.js','js/main.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// réseau d'abord (toujours la dernière version), cache en secours hors ligne
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
// images des décors : d'abord le cache (déjà téléchargées = affichage immédiat), sinon réseau puis mise en cache
if(e.request.url.includes('/saisons/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n})));return}
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok&&new URL(e.request.url).origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
