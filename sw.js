/* Sổ bán hàng 4.29: lưu sẵn app để mở được khi mất mạng */
const C='sbh-4.29';
const CORE=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png','fb/firebase-app-compat.js','fb/firebase-auth-compat.js','fb/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||u.search||!/(\/|\.html|\.js|\.png|\.webmanifest)$/.test(u.pathname))return;
  const fresh=r.mode==='navigate'||/\/(index\.html|config\.js)?$/.test(u.pathname)||u.pathname.endsWith('config.js');
  if(fresh){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))});
