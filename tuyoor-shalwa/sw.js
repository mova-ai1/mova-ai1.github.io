// طيور شلوى: يخلي الموقع ينزل كتطبيق. الصفحة تجي من النت أول، ولو ما فيه نت تفتح آخر نسخة محفوظة.
const CACHE = "shalwa-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // Firebase and fonts go straight to the network
  e.respondWith(
    fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })
      .catch(() => caches.match(r))
  );
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(e.notification.data || "./"));
});
