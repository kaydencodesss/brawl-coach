// Increment this version whenever the app shell changes.
const prefix='brawl-coach-v2-'+self.registration.scope+'-',cacheName=prefix+'3.2.1';
const assets=['./','index.html','styles.css','app.js','roster.js','manifest.webmanifest','arena.svg','icon.svg','wordmark.svg','icon180.png','icon192.png','icon512.png','BarlowCondensed_700Bold.ttf','BarlowCondensed_700Bold_Italic.ttf','DMSans_400Regular.ttf','DMSans_700Bold.ttf','stats-template.csv'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET')return;
 const portrait=url.origin==='https://cdn.brawlify.com'&&url.pathname.startsWith('/brawlers/borderless/');
 if(!portrait&&!url.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 const hit=await cache.match(req,{ignoreSearch:!portrait});
 if(hit)return hit;
 try{
 const response=await fetch(req);
 if(portrait&&response.ok)await cache.put(req,response.clone()).catch(()=>{});
 return response
 }catch{if(req.mode==='navigate')return cache.match('./');return Response.error()}
 })())
});
