/* The Holy Bible — 100% Offline-First Service Worker (iOS Safari Home Screen + Android + Desktop) */
const SHELL_CACHE = 'holy-bible-shell-v13';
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
      .then(async cache => {
        // Cache entire app shell with reload bypass so iOS Safari always stores fresh 200 responses
        await Promise.allSettled(
          SHELL_ASSETS.map(async url => {
            const res = await fetch(url, { cache: 'reload' });
            if (res && res.ok) await cache.put(url, res);
          })
        );
        // Also ensure default English Bible (WEB, 73 books) is immediately cached for instant Airplane Mode on first iOS launch
        try {
          const dataCache = await caches.open(DATA_CACHE);
          const hasWeb = await dataCache.match('./data/bibles/webc.js', { ignoreSearch: true });
          if (!hasWeb) {
            const webRes = await fetch('./data/bibles/webc.js');
            if (webRes && webRes.ok) await dataCache.put('./data/bibles/webc.js', webRes);
          }
        } catch {}
      })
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

  // Bible data bundles: Cache-First with normalized URL matching for iOS Safari reliability
  if (url.pathname.includes('/data/bibles/') && url.pathname.endsWith('.js')) {
    const fileMatch = url.pathname.match(/\/data\/bibles\/([a-z0-9_-]+\.js)$/i);
    const canonicalRel = fileMatch ? `./data/bibles/${fileMatch[1]}` : req;
    event.respondWith(
      caches.open(DATA_CACHE).then(async cache => {
        const cached = (await cache.match(req, { ignoreSearch: true })) ||
          (typeof canonicalRel === 'string' ? await cache.match(canonicalRel, { ignoreSearch: true }) : null);
        if (cached) return cached;
        try {
          const fresh = await fetch(req);
          return fresh;
        } catch {
          return new Response('', { status: 503, statusText: 'Offline - Edition not saved yet' });
        }
      })
    );
    return;
  }

  // HTML navigations (critical for iPhone Safari "Add to Home Screen" cold launch in Airplane Mode!)
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async cache => {
        const isRoot = url.pathname === '/' || url.pathname === '/index.html';
        const cached =
          (await cache.match(req, { ignoreSearch: true })) ||
          (isRoot ? (await cache.match('./index.html')) || (await cache.match('./')) : null);

        if (cached) {
          // Quietly refresh in background only when online so Airplane Mode launch is instant (<50ms)
          if (self.navigator?.onLine !== false) {
            event.waitUntil(
              fetch(req).then(fresh => {
                if (fresh && fresh.ok && fresh.type === 'basic') {
                  cache.put(isRoot ? './index.html' : req, fresh.clone());
                }
              }).catch(() => {})
            );
          }
          return cached;
        }

        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok && fresh.type === 'basic') {
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch {
          const fallback = (await cache.match('./index.html')) || (await cache.match('./'));
          if (fallback) return fallback;
          return new Response('Offline — open once while connected to Wi-Fi or data to save The Holy Bible offline.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }
      })
    );
    return;
  }

  // Static app shell assets (CSS, JS, icons, manifest): Cache-First with online background refresh
  event.respondWith(
    caches.open(SHELL_CACHE).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) {
        if (self.navigator?.onLine !== false) {
          event.waitUntil(
            fetch(req).then(fresh => {
              if (fresh && fresh.ok && fresh.type === 'basic') {
                cache.put(req, fresh.clone());
              }
            }).catch(() => {})
          );
        }
        return cached;
      }

      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok && fresh.type === 'basic') {
          cache.put(req, fresh.clone());
        }
        return fresh;
      } catch {
        return new Response('', { status: 503 });
      }
    })
  );
});

self.addEventListener('message', event => {
  const msg = event.data || {};
  if (msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
