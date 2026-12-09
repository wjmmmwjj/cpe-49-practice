const VERSION = "20261209-cpe56-r31";
const CACHE_NAME = "cpe49-practice-" + VERSION;
const BASE = self.registration.scope;
const INDEX_URL = new URL("index.html", BASE).href;
const APP_URLS = [
  "index.html",
  "style.css?v=" + VERSION,
  "bootstrap.js?v=" + VERSION,
  "catalog.js?v=" + VERSION,
  "statements.js?v=" + VERSION,
  "teaching.js?v=" + VERSION,
  "app.js?v=" + VERSION,
  "progress.js?v=" + VERSION,
  "editor.js?v=" + VERSION,
  "dictionary.js?v=" + VERSION,
  "word-lookup.js?v=" + VERSION,
  "fonts/lmroman10-regular.otf",
  "fonts/lmsans10-bold.otf",
  "fonts/lmmono10-regular.otf",
  "statements/10221-figure-1.png",
  "statements/10226-figure-1.png",
  "statements/10365-figure-1.png",
  "statements/10409-figure-1.png",
  "statements/10415-figure-1.png",
  "statements/10642-figure-1.png",
  "statements/10730-figure-1.png",
  "statements/10812-figure-1.png",
  "statements/10920-figure-1.png",
  "statements/10935-figure-1.png",
  "statements/10943-figure-1.png",
  "statements/11150-figure-1.png",
  "statements/11309-figure-1.png",
  "statements/11332-figure-1.png",
  "statements/11352-figure-1.png",
  "statements/11369-figure-1.png",
  "statements/11650-figure-1.png",
  "statements/11743-figure-1.png",
  "statements/13178-figure-1.png",
  "statements/1586-figure-1.png",
  "statements/478-figure-1.png",
  "statements/880-figure-1.png",
  "statements/913-figure-1.png",
  "statements/uva-logo.png"
].map(path => new URL(path, BASE).href);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const url of APP_URLS) {
      const response = await fetch(new Request(url, { cache: "reload", credentials: "same-origin" }));
      const type = response.headers.get("content-type") || "";
      if (!response.ok || response.redirected ||
          (url.includes(".js?") && !/javascript/i.test(type)) ||
          (url.includes(".css?") && !/css/i.test(type)) ||
          (url === INDEX_URL && !/html/i.test(type))) {
        throw new Error("Incomplete app version: " + url);
      }
      await cache.put(url, response);
    }
    await self.skipWaiting();
  })());
});

async function notifyReady(client) {
  const cache = await caches.open(CACHE_NAME);
  const complete = (await Promise.all(APP_URLS.map(url => cache.match(url)))).every(Boolean);
  if (complete && client) client.postMessage({ type: "OFFLINE_READY", version: VERSION });
}

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("cpe49-practice-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: "window" });
    await Promise.all(clients.map(notifyReady));
  })());
});

self.addEventListener("message", event => {
  if (event.data && event.data.type === "CACHE_STATUS") event.waitUntil(notifyReady(event.source));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.href.startsWith(BASE)) return;
  if (request.mode === "navigate") {
    // Keep the install-time HTML as the offline fallback so assets always match it.
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(INDEX_URL)) || new Response("Offline page is not ready.", { status: 503 });
    }));
  } else if (APP_URLS.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(url.href)) || fetch(request);
    })());
  }
});
