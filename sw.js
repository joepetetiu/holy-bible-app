/* The Holy Bible — Offline-First Service Worker for Android & iPhone PWA */
const SHELL_CACHE = 'holy-bible-shell-v7';
const DATA_CACHE = 'holy-bible-packs-v1';

const SHELL_ASSETS = [
  './',
  './index.html',
  './download.html',
  './privacy.html',
  './support.html',
  './manifest.webmanifest',
  './styles/app.css',
  './js/manifest.js',
  './js/i18n.js',
  './js/book_names.js',
  './js/canon.js',
  './js/loader.js',
  './js/storage.js',
  './js/search.js',
  './js/audio.js',
  './js/mobile.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon-180.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache =>
      Promise.allSettled(SHELL_ASSETS.map(url => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== SHELL_CACHE && k !== DATA_CACHE)
          .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache live TTS or dynamic network-info API endpoints
  if (url.pathname.startsWith('/api/')) {
    return;
  }

  // Bible data bundles: Cache-First so once opened or downloaded, they work 100% offline in Airplane Mode!
  if (url.pathname.includes('/data/bibles/') && url.pathname.endsWith('.js')) {
    event.respondWith(
      caches.open(DATA_CACHE).then(async cache => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      })
    );
    return;
  }

  // App shell assets: Stale-While-Revalidate for instant native launch + seamless updates
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async cache => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req).then(fresh => {
          if (fresh && fresh.ok) {
            cache.put(req, fresh.clone());
          }
          return fresh;
        }).catch(() => cached);
        return cached || networkPromise;
      })
    );
  }
});

// Handle explicit offline language pack download/delete messages from mobile.js
self.addEventListener('message', event => {
  const msg = event.data || {};
  if (msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
