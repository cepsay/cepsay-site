// Cepsay uygulama kabuğu: yalnızca bu küçük sayfayı önbelleğe alır (çevrimdışıyken "bağlantı yok" ekranı için).
// Uygulamanın kendisi ve verilerin her zaman canlı olarak cepsay.streamlit.app'ten gelir.
const ONBELLEK = "cepsay-kabuk-v2";
const DOSYALAR = ["./", "./index.html", "./manifest.webmanifest", "../ikon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((adlar) => Promise.all(adlar.filter((a) => a !== ONBELLEK).map((a) => caches.delete(a)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;            // uygulama trafiğine hiç dokunma
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html"))));
});
