/* The Holy Bible — 100% Offline-First Service Worker */
const SHELL_CACHE = 'holy-bible-shell-v11';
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
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/qr-download.svg',
  './icons/qr-download.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => Promise.allSettled(SHELL_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL_CACHE && k !== DATA_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache dynamic API requests
  if (url.pathname.startsWith('/api/')) return;

  // All 35 Bible data bundles: strictly Cache-First so Airplane Mode is 100% instantaneous!
  if (url.pathname.includes('/data/bibles/') && url.pathname.endsWith('.js')) {
    event.respondWith(
      caches.open(DATA_CACHE).then(async cache => {
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch {
          return new Response('', { status: 503, statusText: 'Offline - Edition not cached yet' });
        }
      })
    );
    return;
  }

  // App shell & pages: Cache-First for instant offline launch, with quiet background update when online
  event.respondWith(
    caches.open(SHELL_CACHE).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const fetchFresh = fetch(req).then(fresh => {
        if (fresh && fresh.ok) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      }).catch(() => null);

      if (cached) {
        event.waitUntil(fetchFresh);
        return cached;
      }

      const fresh = await fetchFresh;
      if (fresh) return fresh;

      // Offline navigation fallback to cached index.html
      if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      return new Response('Offline', { status: 503 });
    })
  );
});

self.addEventListener('message', event => {
  const msg = event.data || {};
  if (msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
