// Garde Bulle utilisable sans connexion. Le numéro change à chaque nouvelle version.
const CACHE='bulle-c4d469a9',FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/rond-192.png", "icons/rond-512.png", "fonts/figtree-0.woff2", "fonts/gabarito-1.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bulle-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Chaque réponse est remise en réserve : Épopée, sur la même adresse, vide toutes les réserves quand elle se met à jour
  const get=()=>fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request.mode==='navigate'?'index.html':e.request,k)))}return r});
  if(e.request.mode==='navigate')e.respondWith(get().catch(()=>caches.match('index.html')));
  else e.respondWith(caches.match(e.request).then(r=>r||get()));
});
