const CACHE="curer-ars-courier-v12-notification-target";const ASSETS=["/courier","/courier.html","/courier.css","/courier.js","/courier.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.pathname.startsWith("/api/"))return;e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("/courier"))))});
// Push event handler: ready for server Web Push integration.
self.addEventListener("push",event=>{let data={title:"ЭЛ АЗЫК — янги буюртма",body:"Сизга янги буюртма бириктирилди.",url:"/courier"};try{if(event.data)data={...data,...event.data.json()}}catch{}event.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:"/courier-icon-192.png",badge:"/courier-icon-192.png",tag:data.tag||"curer-ars-order",data:{url:data.url||"/courier"},vibrate:[700,350,700,350,700,900,700],renotify:true,requireInteraction:true,actions:[{action:"open",title:"Буюртмани очиш"}]}))});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  // Ҳар доим курьер иловасини очамиз; магазин ойнасини қайта йўналтирмаймиз.
  const target = new URL("/courier/", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      try {
        const clientUrl = new URL(client.url);
        if (clientUrl.origin === self.location.origin &&
            (clientUrl.pathname === "/courier" || clientUrl.pathname.startsWith("/courier/"))) {
          await client.focus();
          if (clientUrl.pathname !== "/courier/" && "navigate" in client) {
            const navigated = await client.navigate(target);
            if (navigated) await navigated.focus();
          }
          return;
        }
      } catch (_) { /* кейинги ойна текширилади */ }
    }
    return clients.openWindow(target);
  })());
});
