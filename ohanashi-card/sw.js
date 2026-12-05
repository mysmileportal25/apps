// ネットがなくても使えるように、アプリの部品をiPadに保存しておく
const CACHE = "ohanashi-card-v4";
const FILES = ["./", "index.html", "logo.png", "logo-mark.png", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png",
  "seed/seed.json", "seed/room_gakushu.jpg", "seed/room_kobetsu.jpg",
  ...[1,2,3,4,5,6,7,8,9].flatMap(i => [`seed/k${i}.jpg`, `seed/v/k${i}.mp3`]),
  ...[1,2,3,4,5,6].map(i => `seed/g${i}.jpg`), ...[1,2,3,4,5,6,7].map(i => `seed/v/g${i}.mp3`)];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return;  // 声づくり（外部）は保存しない
  // 新しい版があればそれを使い、ネットがないときは保存しておいたものを使う
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
