// Offline copy of CodeStroke. When any file below changes, update VERSION here and every ?v= in index.html.
const VERSION = "2026-12-29c";
const PREFIX = "codestroke-";
const CACHE = PREFIX + VERSION;
const ASSETS = [
  "./",
  `styles.css?v=${VERSION}`,
  `trials-data.js?v=${VERSION}`,
  `decision-logic.js?v=${VERSION}`,
  `app.js?v=${VERSION}`,
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "latest-feed.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

// Delete only this app's old copies: other apps on the same web address share this storage.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// One saved copy per page or file. Script versions stay in the key, so old rules never run with a new page.
function cacheKey(request) {
  const url = new URL(request.url);
  if (/\/(index\.html)?$/.test(url.pathname)) return new URL("./", self.registration.scope).href;
  if (!url.searchParams.has("v")) url.search = "";
  return url.href;
}

// Newest version first. Uses the saved copy when offline, or if the network takes over 3 seconds.
self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  const key = cacheKey(request);
  const fresh = fetch(request).then(async res => {
    // The page and scripts are saved together at install, so versions never mix. Only the feed is refreshed here.
    if (res.ok && key.endsWith("/latest-feed.json")) {
      const cache = await caches.open(CACHE);
      await cache.put(key, res.clone());
    }
    return res;
  });
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key);
    if (!saved) return fresh;
    const good = fresh.then(res => (res.ok ? res : saved), () => saved);
    const slow = new Promise(resolve => setTimeout(() => resolve(saved), 3000));
    return Promise.race([good, slow]);
  })());
});
