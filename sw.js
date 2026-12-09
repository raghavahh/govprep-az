/* GovPrep A-Z offline app shell. Video media is never cached. */
const REVISION="0e2e41dcacbce8";
const SCOPE=new URL(self.registration.scope);
const PREFIX='govprep-az:'+SCOPE.pathname+':';
const CACHE=PREFIX+REVISION;
const URLS=["./","./index.html","./manifest.webmanifest","./web/app.js","./web/core.js","./web/academy.js","./web/learning.js","./web/pwa.js","./web/data.js","./web/style.css","./web/icon.svg","./web/icons/icon-192.png","./web/icons/icon-512.png","./web/icons/maskable-512.png","./web/icons/apple-touch-icon.png"].map(path=>new URL(path,SCOPE).href);
const ALLOWED=new Set(URLS);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(URLS.map(url=>new Request(url,{cache:'reload'})));})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
 url.hash='';url.search='';
 const clean=url.href;
 if(!ALLOWED.has(clean))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),cached=await cache.match(clean);if(cached)return cached;try{return await fetch(request);}catch{return new Response('Offline setup is incomplete. Reconnect once to cache your study space.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
});
