import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const runtime=['app.js','core.js','academy.js','learning.js','pwa.js','data.js','style.css','icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
export function buildPwa(releaseFiles){
 const hash=crypto.createHash('sha256');for(const file of runtime)hash.update(fs.readFileSync(path.join('web',file)));hash.update(fs.readFileSync('web/template.html'));hash.update(fs.readFileSync(new URL(import.meta.url)));hash.update(JSON.stringify(releaseFiles));const revision=hash.digest('hex').slice(0,14);
 for(const [directory,prefix]of [['web',''],['.','web/']]){
  const manifest={id:'./',name:'Raghavendra’s GovPrep A–Z',short_name:'GovPrep A–Z',description:'Topic-by-topic government exam preparation, notes, practice and progress.',lang:'en-IN',start_url:'./#dashboard',scope:'./',display:'standalone',background_color:'#f6f7f9',theme_color:'#1f5946',orientation:'any',icons:[{src:prefix+'icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:prefix+'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},{src:prefix+'icons/maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}],shortcuts:[{name:'Continue learning',url:'./#dashboard'},{name:'Study topics',url:'./#curriculum'},{name:'Practice',url:'./#practice'}]};
  fs.writeFileSync(path.join(directory,'manifest.webmanifest'),JSON.stringify(manifest,null,2)+'\n');
  const files=['./','./index.html','./manifest.webmanifest',...['icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png',...releaseFiles].map(f=>'./'+prefix+f)];
  const worker=`/* GovPrep A-Z offline app shell. Video media is never cached. */
const REVISION=${JSON.stringify(revision)};
const SCOPE=new URL(self.registration.scope);
const PREFIX='govprep-az:'+SCOPE.pathname+':';
const CACHE=PREFIX+REVISION;
const URLS=${JSON.stringify(files)}.map(path=>new URL(path,SCOPE).href);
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
`;
  fs.writeFileSync(path.join(directory,'sw.js'),worker);
 }
 return revision;
}
