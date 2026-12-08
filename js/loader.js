(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  const corpusCache = {};
  const pendingCorpus = {};
  const IDB_NAME = 'holy_bible_offline_v1';
  const IDB_STORE = 'bibles';
  const DATA_CACHE = 'holy-bible-packs-v1';

  let idbPromise = null;

  function isNativeOrFile() {
    return Boolean(window.Capacitor?.isNativePlatform?.()) || window.location.protocol === 'file:';
  }

  function extractJsonFromBundle(jsText) {
    if (typeof jsText !== 'string') return null;
    const start = jsText.indexOf('{');
    const end = jsText.lastIndexOf('}');
    if (start === -1 || end <= start) return null;
    return jsText.slice(start, end + 1);
  }

  // Native gzip compression (supported in iOS 16.4+ Safari, Chrome, Edge) cuts 38 Bibles from ~188 MB -> ~55 MB!
  async function compressJsonString(jsonStr) {
    if (typeof CompressionStream === 'function') {
      try {
        const stream = new Blob([jsonStr]).stream().pipeThrough(new CompressionStream('gzip'));
        const ab = await new Response(stream).arrayBuffer();
        return { gzip: true, bytes: ab.byteLength, data: ab };
      } catch {}
    }
    return { gzip: false, bytes: jsonStr.length, data: jsonStr };
  }

  async function decompressRecord(rec) {
    if (!rec) return null;
    if (rec.gzip && typeof DecompressionStream === 'function' && rec.data) {
      const stream = new Blob([rec.data]).stream().pipeThrough(new DecompressionStream('gzip'));
      const text = await new Response(stream).text();
      return JSON.parse(text);
    }
    if (typeof rec.data === 'string') {
      return JSON.parse(rec.data);
    }
    if (typeof rec === 'string') {
      return JSON.parse(rec);
    }
    return null;
  }

  function openVaultDb() {
    if (isNativeOrFile() || !('indexedDB' in window)) return Promise.resolve(null);
    if (idbPromise) return idbPromise;
    idbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return idbPromise;
  }

  // Compressed IndexedDB Offline Vault (works on iPhone Safari Home Screen even when SW hasn't claimed yet!)
  const OfflineVault = {
    async listIds() {
      const db = await openVaultDb();
      if (!db) return [];
      return new Promise(resolve => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).getAllKeys();
          req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
          req.onerror = () => resolve([]);
        } catch {
          resolve([]);
        }
      });
    },

    async getCorpus(trans) {
      const db = await openVaultDb();
      if (!db) return null;
      const rec = await new Promise(resolve => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(trans);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      if (!rec) return null;
      try {
        return await decompressRecord(rec);
      } catch {
        return null;
      }
    },

    async saveFromBundleText(trans, jsText) {
      const db = await openVaultDb();
      if (!db) return false;
      const jsonStr = extractJsonFromBundle(jsText);
      if (!jsonStr) return false;
      const packed = await compressJsonString(jsonStr);
      return new Promise((resolve, reject) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put({
            id: trans,
            gzip: packed.gzip,
            bytes: packed.bytes,
            data: packed.data,
            savedAt: Date.now()
          });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
          tx.onabort = () => reject(tx.error || new Error('IndexedDB write aborted'));
        } catch (err) {
          reject(err);
        }
      });
    },

    async saveFromObject(trans, corpusObj) {
      const db = await openVaultDb();
      if (!db || !corpusObj) return false;
      const packed = await compressJsonString(JSON.stringify(corpusObj));
      return new Promise((resolve, reject) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put({
            id: trans,
            gzip: packed.gzip,
            bytes: packed.bytes,
            data: packed.data,
            savedAt: Date.now()
          });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
          tx.onabort = () => reject(tx.error || new Error('IndexedDB write aborted'));
        } catch (err) {
          reject(err);
        }
      });
    },

    async remove(trans) {
      const db = await openVaultDb();
      if (!db) return false;
      return new Promise(resolve => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).delete(trans);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
  };

  CB.OfflineVault = OfflineVault;

  window.__CB_REGISTER_CORPUS = function (trans, corpusObj) {
    corpusCache[trans] = corpusObj;
    if (pendingCorpus[trans]) {
      pendingCorpus[trans].resolve(corpusObj);
      delete pendingCorpus[trans];
    }
  };

  function injectScript(src, onError) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => script.remove();
    script.onerror = () => {
      script.remove();
      if (onError) onError(new Error(`Failed to load script: ${src}`));
    };
    document.head.appendChild(script);
  }

  async function tryLoadFromCacheStorage(trans) {
    if (!('caches' in window)) return null;
    try {
      const cache = await caches.open(DATA_CACHE);
      const res =
        (await cache.match(`./data/bibles/${trans}.js`, { ignoreSearch: true })) ||
        (await cache.match(`data/bibles/${trans}.js`, { ignoreSearch: true }));
      if (!res) return null;
      const jsText = await res.text();
      const jsonStr = extractJsonFromBundle(jsText);
      if (!jsonStr) return null;
      const obj = JSON.parse(jsonStr);
      // Quietly migrate into compressed IndexedDB vault for faster future iOS loads
      OfflineVault.saveFromBundleText(trans, jsText).catch(() => {});
      return obj;
    } catch {
      return null;
    }
  }

  async function fetchAndStoreWebCorpus(trans) {
    // 1. Try compressed IndexedDB Vault (works 100% offline on iPhone Safari even without SW!)
    const fromVault = await OfflineVault.getCorpus(trans);
    if (fromVault) return fromVault;

    // 2. Try Service Worker CacheStorage directly
    const fromCache = await tryLoadFromCacheStorage(trans);
    if (fromCache) return fromCache;

    // 3. Fetch over network (Cloudflare delivers gzip/brotli ~1.3 MB on wire), parse pure JSON & save compressed in IndexedDB
    const res = await fetch(`./data/bibles/${trans}.js`);
    if (!res.ok) throw new Error(`Failed to fetch Bible edition ${trans} (HTTP ${res.status})`);
    const jsText = await res.text();
    const jsonStr = extractJsonFromBundle(jsText);
    if (!jsonStr) throw new Error(`Invalid Bible bundle format: ${trans}`);
    const obj = JSON.parse(jsonStr);
    OfflineVault.saveFromBundleText(trans, jsText).catch(() => {});
    return obj;
  }

  CB.Loader = {
    isLoaded(trans) {
      return Boolean(corpusCache[trans]);
    },

    getVerseText(trans, bookId, ch, v) {
      const c = corpusCache[trans];
      const verses = c && c[bookId] && c[bookId][String(ch)];
      if (!Array.isArray(verses)) return null;
      const hit = verses.find(([n]) => Number(n) === Number(v));
      return hit ? hit[1] : null;
    },

    loadCorpus(trans) {
      if (corpusCache[trans]) {
        return Promise.resolve(corpusCache[trans]);
      }
      if (pendingCorpus[trans]) {
        return pendingCorpus[trans].promise;
      }

      // Native Capacitor APK/IPA or local file:// loads bundled JS directly from app package
      if (isNativeOrFile()) {
        let resolveFn, rejectFn;
        const promise = new Promise((resolve, reject) => {
          resolveFn = resolve;
          rejectFn = reject;
        });
        pendingCorpus[trans] = { promise, resolve: resolveFn, reject: rejectFn };

        injectScript(`data/bibles/${trans}.js`, err => {
          if (pendingCorpus[trans]) {
            pendingCorpus[trans].reject(err);
            delete pendingCorpus[trans];
          }
        });
        return promise;
      }

      // Web / iOS Safari Home Screen / Android PWA: Dual-Layer IndexedDB + CacheStorage offline loader!
      const promise = fetchAndStoreWebCorpus(trans)
        .then(obj => {
          corpusCache[trans] = obj;
          delete pendingCorpus[trans];
          return obj;
        })
        .catch(err => {
          delete pendingCorpus[trans];
          throw err;
        });
      pendingCorpus[trans] = { promise };
      return promise;
    },

    async loadBook(trans, bookId) {
      const corpus = await this.loadCorpus(trans);
      if (!corpus || !corpus[bookId]) {
        throw new Error(`Book ${bookId} not found in translation ${trans}`);
      }
      return corpus[bookId];
    },

    hasBook(trans, bookId) {
      return Boolean(CB.MANIFEST && CB.MANIFEST[trans] && CB.MANIFEST[trans].books && CB.MANIFEST[trans].books[bookId]);
    },

    resolveTranslationForBook(trans, bookId, fallbackTrans = 'webc') {
      if (this.hasBook(trans, bookId)) return { trans, isFallback: false };
      const fb = this.hasBook(fallbackTrans, bookId) ? fallbackTrans : 'webc';
      return { trans: fb, isFallback: true };
    },

    getChapterCount(trans, bookId, fallbackTrans = 'webc') {
      const resolved = this.resolveTranslationForBook(trans, bookId, fallbackTrans);
      const m = CB.MANIFEST && CB.MANIFEST[resolved.trans] && CB.MANIFEST[resolved.trans].books[bookId];
      return m ? m.chapters : 1;
    },

    getVerseCount(trans, bookId, fallbackTrans = 'webc') {
      const resolved = this.resolveTranslationForBook(trans, bookId, fallbackTrans);
      const m = CB.MANIFEST && CB.MANIFEST[resolved.trans] && CB.MANIFEST[resolved.trans].books[bookId];
      return m ? m.verses : 0;
    }
  };
})();
