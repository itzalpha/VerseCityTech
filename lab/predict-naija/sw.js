// Predict Nigeria service worker: makes the site installable and lets the app shell open offline.
// Bump VERSION every time you upload new files, so phones pick up the update.
const VERSION = "pn-v2";
const SHELL = ["./", "index.html", "styles.css", "app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;       // Firebase, Google and the SDK are never touched
  if (r.mode === "navigate") {                                          // pages: network first, cached shell when offline
    e.respondWith(fetch(r).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => {                         // files: cached copy now, refreshed in the background
    const fresh = fetch(r).then((res) => { if (res.ok) caches.open(VERSION).then((c) => c.put(r, res.clone())); return res; }).catch(() => hit);
    return hit || fresh;
  }));
});
