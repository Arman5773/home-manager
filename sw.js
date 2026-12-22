// Network first; the saved copy is used only when offline
const HOSTS=[self.location.host,'www.gstatic.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!HOSTS.includes(new URL(r.url).host))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open('v1').then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r)))});
