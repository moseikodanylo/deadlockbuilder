// Offline copy, version aab9e28763c7. Everything of the site comes from the copy; other addresses (player statistics) go straight to the network.
const V = "dlb-aab9e28763c7", FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("dlb-") && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", (e) => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const page = e.request.mode === "navigate"; e.respondWith(caches.open(V).then((c) => c.match(page ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
