const CACHE="curer-ars-courier-v19-push-scope-fix";
const ASSETS=["/courier","/courier.html","/courier.css","/courier.js","/courier.webmanifest"];
self.addEventListener("install",event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);await self.skipWaiting();})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener("fetch",event=>{const url=new URL(event.request.url);if(event.request.method!=="GET"||url.pathname.startsWith("/api/"))return;event.respondWith(fetch(event.request).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{});}return response;}).catch(()=>caches.match(event.request).then(response=>response||caches.match("/courier"))));});
self.addEventListener("push",event=>{
  event.waitUntil((async()=>{
    let data={};
    try { if(event.data){ const raw=event.data.text(); try{data=JSON.parse(raw)}catch{data={body:raw}} } } catch(error) { console.error("PUSH_PAYLOAD_READ_FAILED",error); }
    const title=data.title||"ЭЛ АЗЫК — янги буюртма";
    const options={body:data.body||"Сизга янги буюртма бириктирилди.",icon:"/courier-icon-192.png",badge:"/courier-icon-192.png",tag:data.tag||("curer-ars-"+Date.now()),renotify:true,requireInteraction:true,silent:false,vibrate:[700,350,700,350,700,900,700,350,700,350,700],timestamp:Date.now(),data:{url:data.url||"/courier/"}};
    try { await self.registration.showNotification(title,options); console.log("COURIER_PUSH_NOTIFICATION_SHOWN",title); }
    catch(error) { console.error("COURIER_PUSH_SHOW_NOTIFICATION_FAILED",error); throw error; }
  })());
});
self.addEventListener("notificationclick",event=>{event.notification.close();const target=event.notification.data?.url||"/courier/";event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});for(const client of windows){if("focus" in client){await client.navigate(target);return client.focus();}}return self.clients.openWindow(target);})());});
