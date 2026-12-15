const CACHE = "maktabos-public-shell-v84";
const files = ["./index.html", "./assets/css/styles.css", "./assets/css/experience.css", "./assets/css/campus.css",
  "./assets/app.js", "./assets/backend.js", "./assets/password.js", "./assets/groups.js", "./assets/vendor/supabase.min.js", "./assets/vendor/qrcode.min.js", "./assets/experience.js", "./assets/phone.js", "./assets/icon-48.png", "./assets/icon-192.png", "./assets/icon-512.png", "./manifest.webmanifest"];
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
  // Only static assets are cached. Each worker serves one complete release.
  // Keep the network path working even if the browser evicts or denies storage.
  event.respondWith((async()=>{
    let cache;
    try {
      cache=await caches.open(CACHE);
      const hit=await cache.match(path);
      if(hit)return hit;
    } catch {}
    const response=await fetch(event.request);
    if(cache && response.ok && response.status===200){
      try{await cache.put(path,response.clone());}catch{}
    }
    return response;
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

