/* Offline shell for the Bangkok trip app.

   Every path here is absolute, and the home page is "/bkk" with no trailing slash and no
   .html, because the site runs Firebase Hosting with cleanUrls:true and
   trailingSlash:false. Three consequences, all of them silent failures if ignored:

     1. The document is served at /bkk. Relative URLs on that page resolve against the
        site root, not against /bkk/, so they would 404.
     2. /bkk/index.html 301-redirects to /bkk. cache.put rejects a redirected response,
        so caching "index.html" would make install() fail and leave no offline copy.
     3. A service worker scope of "/bkk/" does not cover a document at /bkk. The scope is
        "/bkk", which needs Service-Worker-Allowed: /bkk on this file. See DEPLOY.md.

   Bump CACHE whenever the app files change — old caches are deleted on activate. */
const CACHE = "bkk-2026-12-04-7";
const HOME = "/bkk";

const SHELL = [
  HOME,
  "/bkk/manifest.webmanifest",
  "/bkk/icon-192.png",
  "/bkk/icon-512.png",
  "/bkk/icon-maskable-512.png",
  "/bkk/icon-180.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network-first for navigations, falling back to the cached home page whatever URL shape
   was asked for — /bkk, /bkk/ and /bkk/index.html are all the same document, and
   cleanUrls redirects between them.

   Everything else is cache-first: the app is a static snapshot, so the cached copy is
   always correct and always instant, and a background fetch refreshes it when there is a
   network. */
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).catch(() => caches.match(HOME).then((hit) => hit || Response.error()))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const live = fetch(req)
        .then((res) => {
          if (res && res.ok && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || live;
    })
  );
});
