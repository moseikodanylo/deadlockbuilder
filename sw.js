// Offline copy, version 8f614480f507. Everything of the site comes from the copy; other addresses (player statistics) go straight to the network.
const V = "dlb-8f614480f507", FILES = ["manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
// The page must be of the same version: right after an upload a host may still give the old one. Then nothing is installed and the next check tries again.
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const r = await fetch("./?v=8f614480f507", { cache: "reload" }), t = await r.clone().text(); if (!r.ok || !t.includes('__DL_SITE__={v:"8f614480f507"')) throw new Error("page is not of version 8f614480f507 yet");
  const c = await caches.open(V); await c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))); await c.put("./", r);
})()));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("dlb-") && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", (e) => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const page = e.request.mode === "navigate"; e.respondWith(caches.open(V).then((c) => c.match(page ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
