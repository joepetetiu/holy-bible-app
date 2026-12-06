(function () {
  const CB = (window.HolyBible = window.HolyBible || {});
  const STORAGE_KEY = 'holy_bible_app_v1';

  const DEFAULT_STATE = {
    settings: {
      translation: 'webc',
      parallelTranslation: 'kjv', // Any second language/translation for parallel & inline compare
      dcFallback: 'webc', // Full 73-book fallback when viewing Deuterocanon / Apocrypha from a 66-book edition
      canonMode: '73', // '66' (Standard 66 Books) | '73' (Full 73 Books incl. Deuterocanon / Apocrypha)
      theme: 'parchment', // 'parchment' | 'light' | 'vespers'
      readingMode: 'verse', // 'verse' | 'paragraph'
      parallel: false,
      fontSize: 19,
      lineHeight: 1.82,
      readingWidth: 740,
      showBookIntro: true
    },
    lastLocation: {
      view: 'home', // 'home' | 'reader'
      book: 'JOH',
      chapter: 1
    },
    bookmarks: {}, // key: `${book}:${ch}:${v}` -> { book, ch, v, translation, text, createdAt }
    highlights: {}, // key: `${book}:${ch}:${v}` -> { color, book, ch, v, text, updatedAt }
    notes: {}, // key: `${book}:${ch}:${v}` -> { note, book, ch, v, text, updatedAt }
    readChapters: {} // key: `${book}:${ch}` -> timestamp
  };

  function deepMerge(target, source) {
    const out = { ...target };
    if (!source || typeof source !== 'object') return out;
    for (const k of Object.keys(target)) {
      if (target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) {
        out[k] = deepMerge(target[k], source[k]);
      } else if (source[k] !== undefined) {
        out[k] = source[k];
      }
    }
    // Preserve dynamic dictionary keys inside bookmarks/highlights/notes/readChapters
    for (const dictKey of ['bookmarks', 'highlights', 'notes', 'readChapters']) {
      if (source[dictKey] && typeof source[dictKey] === 'object') {
        out[dictKey] = { ...source[dictKey] };
      }
    }
    return out;
  }

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return deepMerge(structuredClone(DEFAULT_STATE), JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  const changeListeners = new Set();

  function save(options = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save error:', e);
    }
    if (!options.silent) {
      for (const fn of changeListeners) {
        try { fn(data); } catch {}
      }
    }
  }

  function verseKey(book, ch, v) {
    return `${book}:${ch}:${v}`;
  }

  function chapterKey(book, ch) {
    return `${book}:${ch}`;
  }

  CB.Storage = {
    getState() {
      return data;
    },

    updateSettings(partial) {
      data.settings = { ...data.settings, ...partial };
      save();
      return data.settings;
    },

    setLastLocation(loc) {
      data.lastLocation = { ...data.lastLocation, ...loc };
      save();
    },

    // Bookmarks
    isBookmarked(book, ch, v) {
      return Boolean(data.bookmarks[verseKey(book, ch, v)]);
    },
    toggleBookmark(book, ch, v, translation, text) {
      const k = verseKey(book, ch, v);
      if (data.bookmarks[k]) {
        delete data.bookmarks[k];
        save();
        return false;
      }
      data.bookmarks[k] = { book, ch: Number(ch), v: Number(v), translation, text, createdAt: Date.now() };
      save();
      return true;
    },
    getBookmarks() {
      return Object.values(data.bookmarks).sort((a, b) => b.createdAt - a.createdAt);
    },

    // Highlights
    getHighlight(book, ch, v) {
      return data.highlights[verseKey(book, ch, v)] || null;
    },
    setHighlight(book, ch, v, color, text) {
      const k = verseKey(book, ch, v);
      if (!color) {
        delete data.highlights[k];
      } else {
        data.highlights[k] = { book, ch: Number(ch), v: Number(v), color, text, updatedAt: Date.now() };
      }
      save();
    },
    getHighlights() {
      return Object.values(data.highlights).sort((a, b) => b.updatedAt - a.updatedAt);
    },

    // Notes
    getNote(book, ch, v) {
      return data.notes[verseKey(book, ch, v)] || null;
    },
    setNote(book, ch, v, noteText, verseText) {
      const k = verseKey(book, ch, v);
      const trimmed = (noteText || '').trim();
      if (!trimmed) {
        delete data.notes[k];
      } else {
        data.notes[k] = { book, ch: Number(ch), v: Number(v), note: trimmed, text: verseText, updatedAt: Date.now() };
      }
      save();
    },
    getNotes() {
      return Object.values(data.notes).sort((a, b) => b.updatedAt - a.updatedAt);
    },

    // Chapter Read Progress
    isChapterRead(book, ch) {
      return Boolean(data.readChapters[chapterKey(book, ch)]);
    },
    toggleChapterRead(book, ch) {
      const k = chapterKey(book, ch);
      if (data.readChapters[k]) {
        delete data.readChapters[k];
        save();
        return false;
      }
      data.readChapters[k] = Date.now();
      save();
      return true;
    },
    getProgressStats(trans, canonMode = '73') {
      const fallbackBooks = CB.MANIFEST && CB.MANIFEST.webc ? CB.MANIFEST.webc.books : {};
      const manifestBooks = CB.MANIFEST && CB.MANIFEST[trans] ? CB.MANIFEST[trans].books : fallbackBooks;
      const includeDc = canonMode !== '66';
      let totalCh = 0, readCh = 0;
      let otTotal = 0, otRead = 0;
      let dcTotal = 0, dcRead = 0;
      let ntTotal = 0, ntRead = 0;
      const bookProgress = {};

      for (const b of CB.BOOKS) {
        if (!includeDc && b.deuterocanon) continue;
        const entry = manifestBooks[b.id] || fallbackBooks[b.id];
        let chCount = entry ? entry.chapters : 0;
        // In 66-book standard canon mode, cap Daniel (12) and Esther (10) so totals always equal the classic 1,189 chapters
        if (!includeDc && b.id === 'DAN') chCount = Math.min(chCount, 12);
        if (!includeDc && b.id === 'EST') chCount = Math.min(chCount, 10);
        let bRead = 0;
        for (let c = 1; c <= chCount; c++) {
          if (data.readChapters[chapterKey(b.id, c)]) bRead++;
        }
        bookProgress[b.id] = { read: bRead, total: chCount, complete: chCount > 0 && bRead >= chCount };
        totalCh += chCount;
        readCh += bRead;
        if (b.testament === 'OT') {
          otTotal += chCount;
          otRead += bRead;
        } else {
          ntTotal += chCount;
          ntRead += bRead;
        }
        if (b.deuterocanon) {
          dcTotal += chCount;
          dcRead += bRead;
        }
      }
      return { totalCh, readCh, otTotal, otRead, dcTotal, dcRead, ntTotal, ntRead, bookProgress };
    },

    exportBackup() {
      return JSON.stringify({ exportedAt: new Date().toISOString(), app: 'TheHolyBible', data }, null, 2);
    },

    importBackup(jsonString) {
      const parsed = JSON.parse(jsonString);
      const payload = parsed.data || parsed;
      data = deepMerge(structuredClone(DEFAULT_STATE), payload);
      save();
      return data;
    },

    onChange(fn) {
      if (typeof fn === 'function') changeListeners.add(fn);
      return () => changeListeners.delete(fn);
    },

    mergeRemoteData(remotePayload, replace = false) {
      if (!remotePayload || typeof remotePayload !== 'object') return data;
      if (replace) {
        data = deepMerge(structuredClone(DEFAULT_STATE), remotePayload);
        save({ silent: true });
        return data;
      }
      const next = deepMerge(structuredClone(DEFAULT_STATE), data);
      if (remotePayload.settings && typeof remotePayload.settings === 'object') {
        next.settings = { ...next.settings, ...remotePayload.settings };
      }
      for (const dictKey of ['bookmarks', 'highlights', 'notes']) {
        const remoteDict = remotePayload[dictKey] || {};
        for (const [k, rv] of Object.entries(remoteDict)) {
          const lv = next[dictKey][k];
          const rTs = Number(rv?.updatedAt || rv?.createdAt || 0);
          const lTs = Number(lv?.updatedAt || lv?.createdAt || 0);
          if (!lv || rTs >= lTs) {
            next[dictKey][k] = rv;
          }
        }
      }
      const remoteRead = remotePayload.readChapters || {};
      for (const [k, ts] of Object.entries(remoteRead)) {
        if (!next.readChapters[k] || Number(ts) > Number(next.readChapters[k])) {
          next.readChapters[k] = ts;
        }
      }
      data = next;
      save({ silent: true });
      return data;
    }
  };

  // ---------- CLOUDFLARE D1 CLOUD SYNC ----------
  const CLOUD_META_KEY = 'holy_bible_cloud_sync_v1';
  let cloudMeta = loadCloudMeta();
  let syncTimer = null;
  let syncInFlight = false;
  let syncStatusListeners = new Set();

  function loadCloudMeta() {
    try {
      const raw = localStorage.getItem(CLOUD_META_KEY);
      if (!raw) return { syncCode: '', lastSyncedAt: 0, lastError: '' };
      const parsed = JSON.parse(raw);
      return {
        syncCode: String(parsed.syncCode || '').trim().toUpperCase(),
        lastSyncedAt: Number(parsed.lastSyncedAt || 0),
        lastError: ''
      };
    } catch {
      return { syncCode: '', lastSyncedAt: 0, lastError: '' };
    }
  }

  function saveCloudMeta() {
    try {
      localStorage.setItem(CLOUD_META_KEY, JSON.stringify({
        syncCode: cloudMeta.syncCode,
        lastSyncedAt: cloudMeta.lastSyncedAt
      }));
    } catch {}
    notifyCloudListeners();
  }

  function notifyCloudListeners() {
    const snap = CB.CloudSync.getStatus();
    for (const fn of syncStatusListeners) {
      try { fn(snap); } catch {}
    }
  }

  const CLOUD_REMOTE_ORIGIN = 'https://the-holy-bible.jptiusiargao.workers.dev';

  function getCloudApiBase() {
    if (window.Capacitor?.isNativePlatform?.()) {
      return CLOUD_REMOTE_ORIGIN;
    }
    return '';
  }

  function isCloudApiAvailable() {
    if (window.Capacitor?.isNativePlatform?.()) return true;
    return window.location.protocol === 'http:' || window.location.protocol === 'https:';
  }

  CB.CloudSync = {
    isAvailable: isCloudApiAvailable,

    getStatus() {
      return {
        available: isCloudApiAvailable(),
        connected: Boolean(cloudMeta.syncCode),
        syncCode: cloudMeta.syncCode,
        lastSyncedAt: cloudMeta.lastSyncedAt,
        lastError: cloudMeta.lastError || '',
        syncing: syncInFlight
      };
    },

    onStatusChange(fn) {
      if (typeof fn === 'function') syncStatusListeners.add(fn);
      return () => syncStatusListeners.delete(fn);
    },

    async createAndMigrate() {
      if (!isCloudApiAvailable()) {
        throw new Error('Cloud Sync requires opening the app over HTTP/HTTPS (Cloudflare).');
      }
      syncInFlight = true;
      cloudMeta.lastError = '';
      notifyCloudListeners();
      try {
        const res = await fetch(`${getCloudApiBase()}/api/sync/create`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: CB.Storage.getState() })
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.syncCode) {
          throw new Error(json.error || `HTTP ${res.status}`);
        }
        cloudMeta.syncCode = json.syncCode;
        cloudMeta.lastSyncedAt = Number(json.updatedAt || Date.now());
        cloudMeta.lastError = '';
        saveCloudMeta();
        return json;
      } catch (err) {
        cloudMeta.lastError = err.message || 'Cloud sync failed';
        notifyCloudListeners();
        throw err;
      } finally {
        syncInFlight = false;
        notifyCloudListeners();
      }
    },

    async pushNow() {
      if (!cloudMeta.syncCode || !isCloudApiAvailable()) return null;
      syncInFlight = true;
      cloudMeta.lastError = '';
      notifyCloudListeners();
      try {
        const res = await fetch(`${getCloudApiBase()}/api/sync/${encodeURIComponent(cloudMeta.syncCode)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: CB.Storage.getState() })
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(json.error || `HTTP ${res.status}`);
        }
        cloudMeta.lastSyncedAt = Number(json.updatedAt || Date.now());
        cloudMeta.lastError = '';
        saveCloudMeta();
        return json;
      } catch (err) {
        cloudMeta.lastError = err.message || 'Could not push to cloud';
        notifyCloudListeners();
        throw err;
      } finally {
        syncInFlight = false;
        notifyCloudListeners();
      }
    },

    async pullByCode(rawCode, replace = false) {
      const code = String(rawCode || cloudMeta.syncCode || '').trim().toUpperCase();
      if (!code) throw new Error('Please enter a Sync Code.');
      if (!isCloudApiAvailable()) {
        throw new Error('Cloud Sync requires opening the app over HTTP/HTTPS (Cloudflare).');
      }
      syncInFlight = true;
      cloudMeta.lastError = '';
      notifyCloudListeners();
      try {
        const res = await fetch(`${getCloudApiBase()}/api/sync/${encodeURIComponent(code)}`, { method: 'GET' });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.data) {
          throw new Error(json.error || `HTTP ${res.status}`);
        }
        CB.Storage.mergeRemoteData(json.data, replace);
        cloudMeta.syncCode = json.syncCode || code;
        cloudMeta.lastSyncedAt = Number(json.updatedAt || Date.now());
        cloudMeta.lastError = '';
        saveCloudMeta();
        return json;
      } catch (err) {
        cloudMeta.lastError = err.message || 'Could not pull from cloud';
        notifyCloudListeners();
        throw err;
      } finally {
        syncInFlight = false;
        notifyCloudListeners();
      }
    },

    disconnect() {
      clearTimeout(syncTimer);
      cloudMeta = { syncCode: '', lastSyncedAt: 0, lastError: '' };
      saveCloudMeta();
    }
  };

  // Debounced background push to Cloudflare D1 whenever local study data changes
  CB.Storage.onChange(() => {
    if (!cloudMeta.syncCode || !isCloudApiAvailable() || !navigator.onLine) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      CB.CloudSync.pushNow().catch(() => {});
    }, 1800);
  });
})();
