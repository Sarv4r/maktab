const CACHE = "maktabos-public-shell-v82";
const files = ["./", "./index.html", "./assets/css/styles.css", "./assets/css/experience.css", "./assets/css/campus.css",
  "./assets/app.js", "./assets/backend.js", "./assets/groups.js", "./assets/vendor/supabase.min.js", "./assets/vendor/qrcode.min.js", "./assets/experience.js", "./assets/phone.js", "./assets/icon-48.png", "./assets/icon-192.png", "./assets/icon-512.png", "./manifest.webmanifest"];
const runtimeFiles = [...files, "./assets/bookshelf.webp", "./assets/notebook.webp", "./assets/library-1200.webp", "./assets/library-3840.webp"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(files.map(path => new Request(path, {cache:"reload"})))));
});
self.addEventListener("message", event => {
  if (event.data === "activate-update") event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("maktabos-public-shell-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return;
  const url = new URL(event.request.url);
  const navigation = event.request.mode === "navigate";
  if(navigation && url.pathname!==new URL("./",self.registration.scope).pathname && url.pathname!==new URL("./index.html",self.registration.scope).pathname)return;
  const path = navigation ? "./index.html" : runtimeFiles.find(file => new URL(file,self.registration.scope).pathname === url.pathname);
  if(!path)return;
  event.respondWith((async()=>{
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request,{cache:"no-cache"});
      if(response.ok) { await cache.put(path,response.clone()); return response; }
      const fallback=await cache.match(path);
      return fallback||response;
    } catch(error) {
      const fallback=await cache.match(path);
      if(fallback)return fallback;
      throw error;
    }
  })());
});
self.addEventListener("push", event => {
  event.waitUntil(self.registration.showNotification("IlmNuri", {
    body:"Yangi maktab e’loni bor.", tag:"maktabos-announcement", icon:"./assets/icon-192.png"
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await clients.matchAll({type:"window", includeUncontrolled:true});
    const tab = windows.find(w => w.url.startsWith(self.registration.scope));
    if (tab) { await tab.focus(); tab.postMessage("open-announcements"); }
    else await clients.openWindow(new URL("./?view=announcements", self.registration.scope).href);
  })());
});

