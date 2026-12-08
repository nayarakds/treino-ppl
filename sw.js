const V = "treino-v24";
const FILES = ["./", "index.html", "styles.css", "app.js", "data.js", "mascotes.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(async c => {
    await c.addAll(FILES);
    const ex = await (await fetch("data.js", "mascotes.js", { cache: "no-store" })).text();
    const imgs = [...new Set([...ex.matchAll(/img: "([^"]+)"/g)].map(m => m[1]))];
    await c.addAll(imgs.flatMap(i => [`img/${i}_0.jpg`, `img/${i}_1.jpg`]));
  }));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// rede primeiro (pega versão nova), cache só se estiver offline
self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copia = r.clone();
    caches.open(V).then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
