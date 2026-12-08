(function () {
  const CB = (window.HolyBible = window.HolyBible || {});
  const DATA_CACHE = 'holy-bible-packs-v1';

  let deferredInstallPrompt = null;
  let modalTab = 'install'; // 'install' | 'offline'
  let cachedIds = new Set();
  let downloadingIds = new Set();
  let bulkDownloading = false;
  let bulkCancelRequested = false;
  let bulkProgressText = '';
  let lanInfo = null;
  let appCallbacks = {};

  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isAndroid() {
    return /android/i.test(navigator.userAgent || '');
  }

  function isStandalone() {
    return window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator.standalone === true ||
      Boolean(window.Capacitor?.isNativePlatform?.());
  }

  function isCapacitorNative() {
    return Boolean(window.Capacitor?.isNativePlatform?.());
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------- SERVICE WORKER, PERSISTENT STORAGE & INSTALL PROMPT ----------
  let swReady = false;
  let storagePersisted = false;
  let storageUsageBytes = 0;
  let quotaHit = false;
  let iosBannerDismissed = false;
  let iosReadyHideTimer = null;

  async function requestPersistentStorage() {
    if (isCapacitorNative() || window.location.protocol === 'file:') return;
    try {
      if (navigator.storage?.persisted) {
        storagePersisted = Boolean(await navigator.storage.persisted());
      }
      if (!storagePersisted && navigator.storage?.persist) {
        storagePersisted = Boolean(await navigator.storage.persist());
      }
      if (navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        if (est && typeof est.usage === 'number') storageUsageBytes = est.usage;
      }
    } catch {}
  }

  async function refreshStorageEstimate() {
    try {
      if (navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        if (est && typeof est.usage === 'number') storageUsageBytes = est.usage;
      }
      if (navigator.storage?.persisted) {
        storagePersisted = Boolean(await navigator.storage.persisted());
      }
    } catch {}
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    if (isCapacitorNative()) return; // Native Capacitor bundles files directly in APK/IPA
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        swReady = true;
        updateOfflineStatusPill();
        updateIosOfflineBanner();
        if (document.getElementById('mobileModal')?.classList.contains('open')) {
          renderMobileModal();
        }
      })
      .catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('btnOpenMobile');
    if (btn) btn.classList.add('has-install');
    if (document.getElementById('mobileModal')?.classList.contains('open')) {
      renderMobileModal();
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (appCallbacks.showToast) appCallbacks.showToast('The Holy Bible installed on your device!');
    if (document.getElementById('mobileModal')?.classList.contains('open')) {
      renderMobileModal();
    }
  });

  // ---------- DYNAMIC THEME COLOR & CAPACITOR NATIVE BRIDGE ----------
  function syncThemeColor(theme) {
    const colors = {
      parchment: '#FBF8F1',
      light: '#FFFFFF',
      vespers: '#1A1714'
    };
    const hex = colors[theme] || '#7D1B2A';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', hex);

    // Sync native Android (API 24–35+ edge-to-edge) & iOS StatusBar / NavigationBar theme
    try {
      const isLightSurface = theme !== 'vespers';
      if (window.HolyBibleNative?.setSystemBars) {
        window.HolyBibleNative.setSystemBars(hex, isLightSurface);
      } else {
        const sb = window.Capacitor?.Plugins?.StatusBar;
        if (sb) {
          sb.setOverlaysWebView?.({ overlay: false });
          sb.setBackgroundColor?.({ color: hex });
          sb.setStyle?.({ style: isLightSurface ? 'LIGHT' : 'DARK' });
        }
      }
    } catch {}
  }

  function initCapacitorNativeHooks() {
    if (!isCapacitorNative()) return;
    document.documentElement.classList.add('is-native-app');
    const modalTitle = document.getElementById('mobileModalTitle');
    const tabInstall = document.getElementById('mobileTabInstall');
    if (modalTitle) modalTitle.textContent = 'The Holy Bible · Offline Library';
    if (tabInstall) tabInstall.textContent = 'About & Privacy';
    try {
      window.Capacitor?.Plugins?.SplashScreen?.hide?.();
      window.Capacitor?.Plugins?.App?.addListener?.('backButton', ({ canGoBack }) => {
        if (appCallbacks.handleHardwareBack && appCallbacks.handleHardwareBack()) {
          return;
        }
        if (canGoBack) {
          window.history.back();
        } else {
          window.Capacitor?.Plugins?.App?.exitApp?.();
        }
      });
      window.Capacitor?.Plugins?.LocalNotifications?.addListener?.('localNotificationActionPerformed', event => {
        const extra = event?.notification?.extra;
        if (extra && extra.book && appCallbacks.openPassage) {
          appCallbacks.openPassage(extra.book, Number(extra.ch) || 1, extra.v ? Number(extra.v) : null);
        }
      });
    } catch {}
  }

  async function shareVerse({ title, text }) {
    const shareTitle = title || 'The Holy Bible';
    const shareText = String(text || '').trim();
    if (!shareText) return false;
    triggerHaptic();
    try {
      const capShare = window.Capacitor?.Plugins?.Share;
      if (capShare?.share) {
        await capShare.share({
          title: shareTitle,
          text: shareText,
          dialogTitle: 'Share Scripture'
        });
        return true;
      }
      if (navigator.share) {
        await navigator.share({ title: shareTitle, text: shareText });
        return true;
      }
    } catch (err) {
      if (err && /cancel/i.test(String(err.message || err.name || ''))) return false;
    }
    appCallbacks.copyText?.(shareText);
    return true;
  }

  const REMINDER_ID_BASE = 7000;
  const REMINDER_DAYS_AHEAD = 14;

  async function syncDailyNotifications(enabled, timeStr = '07:00', interactive = false) {
    const plugin = window.Capacitor?.Plugins?.LocalNotifications;
    if (!plugin) {
      if (interactive) {
        appCallbacks.showToast?.(
          enabled
            ? `Daily Verse Reminder preference saved (${timeStr}) — offline OS alerts activate automatically in the installed mobile app.`
            : 'Daily Verse Reminder turned off.'
        );
      }
      return Boolean(enabled);
    }

    try {
      const existingIds = Array.from({ length: REMINDER_DAYS_AHEAD }, (_, i) => ({ id: REMINDER_ID_BASE + i + 1 }));
      await plugin.cancel?.({ notifications: existingIds }).catch(() => {});

      if (!enabled) {
        if (interactive) appCallbacks.showToast?.('Daily Verse Reminder turned off.');
        return false;
      }

      const perm = await plugin.requestPermissions?.();
      if (perm && perm.display && perm.display !== 'granted') {
        if (interactive) appCallbacks.showToast?.('Please allow Notifications in your phone Settings to enable Daily Verse reminders.');
        return false;
      }

      const [hhRaw, mmRaw] = String(timeStr || '07:00').split(':');
      const hh = Math.max(0, Math.min(23, Number(hhRaw) || 7));
      const mm = Math.max(0, Math.min(59, Number(mmRaw) || 0));

      const s = CB.Storage?.getState?.()?.settings || {};
      const transId = s.translation || 'webc';
      const tr = CB.TRANSLATIONS?.[transId] || CB.TRANSLATIONS?.webc;
      const list = CB.DAILY_VERSES || [];
      if (!list.length) return false;

      const now = new Date();
      const notifications = [];
      for (let d = 0; d < REMINDER_DAYS_AHEAD; d++) {
        const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, hh, mm, 0, 0);
        if (at.getTime() <= Date.now() + 15000) {
          at.setDate(at.getDate() + REMINDER_DAYS_AHEAD);
        }
        const dayOfYear = Math.floor((at - new Date(at.getFullYear(), 0, 0)) / 86400000);
        const dv = list[dayOfYear % list.length];
        const useVulgate = tr?.psalmSystem === 'vulgate';
        const ch = (useVulgate && dv.draCh) ? dv.draCh : dv.ch;
        const v = (useVulgate && dv.draV) ? dv.draV : dv.v;
        const bookName = CB.getBookDisplayName ? CB.getBookDisplayName(dv.book, transId) : dv.book;
        const refLabel = `${bookName} ${ch}:${v}`;
        let verseBody = dv.note || 'Open The Holy Bible to meditate on today’s Scripture.';
        try {
          const loadedText = CB.Loader?.isLoaded?.(transId)
            ? CB.Loader.getVerseText?.(transId, dv.book, ch, v)
            : null;
          if (loadedText) verseBody = `“${loadedText}”`;
        } catch {}

        notifications.push({
          id: REMINDER_ID_BASE + d + 1,
          title: `Daily Scripture · ${refLabel}`,
          body: verseBody,
          schedule: { at, allowWhileIdle: true },
          extra: { book: dv.book, ch, v }
        });
      }

      await plugin.schedule({ notifications });
      if (interactive) appCallbacks.showToast?.(`Offline Daily Verse Reminder set for ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}!`);
      return true;
    } catch {
      if (interactive) appCallbacks.showToast?.('Could not schedule notification on this device.');
      return false;
    }
  }

  function triggerHaptic() {
    try {
      window.Capacitor?.Plugins?.Haptics?.impact?.({ style: 'LIGHT' });
    } catch {}
  }

  // ---------- SWIPE GESTURES FOR CHAPTER TURNING ----------
  function initSwipeGestures(canvasEl) {
    if (!canvasEl) return;
    let startX = 0, startY = 0, startTime = 0, tracking = false;

    canvasEl.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) { tracking = false; return; }
      // Ignore horizontal scroll strips, selects, inputs, and action bars
      if (e.target.closest('.chapter-strip, select, input, textarea, .verse-action-bar')) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
      tracking = true;
    }, { passive: true });

    canvasEl.addEventListener('touchend', e => {
      if (!tracking || !e.changedTouches.length) return;
      tracking = false;
      if (!appCallbacks.isReaderView || !appCallbacks.isReaderView()) return;

      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      const dt = Date.now() - startTime;

      if (dt < 550 && Math.abs(dx) > 74 && Math.abs(dx) > Math.abs(dy) * 1.9) {
        const sel = window.getSelection?.()?.toString();
        if (sel && sel.trim().length > 0) return;
        triggerHaptic();
        if (dx < 0) appCallbacks.stepChapter?.(1);
        else appCallbacks.stepChapter?.(-1);
      }
    }, { passive: true });
  }

  // ---------- iOS SAFARI HOME SCREEN & OFFLINE SYNC BANNER ----------
  function ensureIosOfflineBannerEl() {
    let el = document.getElementById('iosOfflineBanner');
    if (!el) {
      el = document.createElement('div');
      el.id = 'iosOfflineBanner';
      el.className = 'ios-offline-banner';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
      el.addEventListener('click', e => {
        if (e.target.closest('[data-dismiss-ios-banner]')) {
          iosBannerDismissed = true;
          try { sessionStorage.setItem('hb_ios_banner_dismissed', '1'); } catch {}
          el.classList.remove('visible');
          return;
        }
        if (e.target.closest('[data-open-offline-packs]')) {
          openMobileModal('offline');
        }
      });
    }
    return el;
  }

  function updateIosOfflineBanner() {
    if (isCapacitorNative() || window.location.protocol === 'file:') return;
    if (iosBannerDismissed) return;
    try {
      if (sessionStorage.getItem('hb_ios_banner_dismissed') === '1') {
        iosBannerDismissed = true;
        return;
      }
    } catch {}

    const total = (CB.TRANSLATION_ORDER || []).length || 38;
    const saved = cachedIds.size;
    const banner = ensureIosOfflineBannerEl();

    // Case 1: Opened inside iPhone/iPad Safari tab (not yet added to Home Screen)
    if (isIos() && !isStandalone()) {
      banner.className = 'ios-offline-banner visible';
      banner.innerHTML = `
        <div class="ios-banner-row">
          <div class="ios-banner-copy">
            <strong>Save to iPhone Home Screen (100% Offline)</strong>
            <span>Tap Safari <strong>Share (⬆️)</strong> → <strong>Add to Home Screen</strong>, then open the icon once while online to save all ${total} Bibles (~55 MB).</span>
          </div>
          <button class="ios-banner-close" data-dismiss-ios-banner aria-label="Dismiss">✕</button>
        </div>
      `;
      return;
    }

    // Case 2: Opened as installed Home Screen PWA (iPhone/iPad or Android PWA) while caching offline library
    if (isStandalone() && (autoCachingRunning || bulkDownloading) && saved < total) {
      const pct = Math.min(100, Math.round((saved / total) * 100));
      banner.className = 'ios-offline-banner visible syncing';
      banner.innerHTML = `
        <div class="ios-banner-row">
          <div class="ios-banner-copy">
            <strong>Saving Offline Bible Library (${saved} / ${total})</strong>
            <span>Keep open ~20 sec while online so all ${total} Bibles work in Airplane Mode.</span>
          </div>
          <button class="ios-banner-btn" data-open-offline-packs>Status</button>
          <button class="ios-banner-close" data-dismiss-ios-banner aria-label="Dismiss">✕</button>
        </div>
        <div class="ios-banner-track"><div class="ios-banner-fill" style="width:${pct}%"></div></div>
      `;
      return;
    }

    // Case 3: Just finished caching all 38 Bibles inside Home Screen app!
    if (isStandalone() && saved >= total && banner.classList.contains('syncing')) {
      banner.className = 'ios-offline-banner visible ready';
      banner.innerHTML = `
        <div class="ios-banner-row">
          <div class="ios-banner-copy">
            <strong>✓ 100% Offline Ready (${total}/${total} Bibles Saved)</strong>
            <span>You can now read, search, compare &amp; listen in Airplane Mode anytime.</span>
          </div>
          <button class="ios-banner-close" data-dismiss-ios-banner aria-label="Dismiss">✕</button>
        </div>
      `;
      clearTimeout(iosReadyHideTimer);
      iosReadyHideTimer = setTimeout(() => {
        banner.classList.remove('visible');
      }, 5500);
      return;
    }

    banner.classList.remove('visible');
  }

  // ---------- OFFLINE CACHE INSPECTION & AUTOMATIC FULL-OFFLINE CACHING ----------
  let autoCachingRunning = false;

  function updateOfflineStatusPill() {
    const pill = document.getElementById('offlineStatusPill');
    const txt = document.getElementById('offlineStatusText');
    const total = (CB.TRANSLATION_ORDER || []).length || 38;
    if (pill && txt) {
      if (isCapacitorNative() || window.location.protocol === 'file:') {
        pill.classList.remove('syncing');
        pill.classList.add('ready');
        txt.textContent = `100% Offline (${total} Built In)`;
      } else if (!('caches' in window) && !('indexedDB' in window)) {
        pill.classList.remove('syncing');
        pill.classList.add('ready');
        txt.textContent = 'Offline Ready';
      } else {
        const saved = cachedIds.size;
        if (saved >= total) {
          pill.classList.remove('syncing');
          pill.classList.add('ready');
          txt.textContent = `100% Offline Ready (${total}/${total})`;
        } else if (autoCachingRunning || bulkDownloading) {
          pill.classList.remove('ready');
          pill.classList.add('syncing');
          txt.textContent = `Saving Offline (${saved}/${total})…`;
        } else if (!navigator.onLine) {
          pill.classList.remove('syncing');
          pill.classList.add('ready');
          txt.textContent = `Offline Mode (${saved}/${total} saved)`;
        } else {
          pill.classList.remove('syncing');
          pill.classList.add('ready');
          txt.textContent = `Offline Library (${saved}/${total})`;
        }
      }
    }
    updateIosOfflineBanner();
  }

  async function refreshCachedPacks() {
    cachedIds = new Set();
    if (isCapacitorNative() || window.location.protocol === 'file:') {
      updateOfflineStatusPill();
      return;
    }
    // 1. Check compressed IndexedDB OfflineVault (primary fast/compact store for iOS Safari & Android PWA)
    try {
      const vaultIds = await CB.OfflineVault?.listIds?.();
      if (Array.isArray(vaultIds)) {
        for (const id of vaultIds) cachedIds.add(id);
      }
    } catch {}
    // 2. Also include any packs stored in legacy CacheStorage
    if ('caches' in window) {
      try {
        const cache = await caches.open(DATA_CACHE);
        const keys = await cache.keys();
        for (const req of keys) {
          const m = req.url.match(/\/data\/bibles\/([a-z0-9_-]+)\.js/i);
          if (m) cachedIds.add(m[1]);
        }
      } catch {}
    }
    await refreshStorageEstimate();
    updateOfflineStatusPill();
  }

  async function downloadLanguagePack(transId, silent = false) {
    const hasStore = ('indexedDB' in window && CB.OfflineVault) || ('caches' in window);
    if (!hasStore) {
      if (!silent) appCallbacks.showToast?.('Offline pack caching requires opening over HTTP/HTTPS.');
      return false;
    }
    if (cachedIds.has(transId)) return true;
    downloadingIds.add(transId);
    if (!silent && document.getElementById('mobileModal')?.classList.contains('open')) {
      renderMobileModal();
    }
    try {
      const url = `./data/bibles/${transId}.js`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const jsText = await res.text();

      // Store gzip-compressed inside IndexedDB (~55 MB total for all 38 Bibles — 70% smaller on iPhone!)
      let stored = false;
      if (CB.OfflineVault) {
        stored = await CB.OfflineVault.saveFromBundleText(transId, jsText);
      }
      // Fallback to CacheStorage if IndexedDB unavailable
      if (!stored && 'caches' in window) {
        const cache = await caches.open(DATA_CACHE);
        await cache.put(new Request(url), new Response(jsText, {
          status: 200,
          headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
        }));
        stored = true;
      }
      if (!stored) throw new Error('Storage unavailable');

      cachedIds.add(transId);
      updateOfflineStatusPill();
      if (!silent) appCallbacks.showToast?.(`Saved ${CB.TRANSLATIONS[transId].langLabel} for offline reading!`);
      return true;
    } catch (err) {
      const isQuota = err && (err.name === 'QuotaExceededError' || /quota/i.test(String(err.message || '')));
      if (isQuota) {
        quotaHit = true;
        appCallbacks.showToast?.(`Device storage limit reached (${cachedIds.size} Bibles saved offline).`);
      } else if (!silent) {
        appCallbacks.showToast?.(`Could not save ${CB.TRANSLATIONS[transId].langLabel} offline.`);
      }
      return false;
    } finally {
      downloadingIds.delete(transId);
      updateOfflineStatusPill();
      if (document.getElementById('mobileModal')?.classList.contains('open')) {
        renderMobileModal();
      }
    }
  }

  async function autoCacheAllOfflinePacks() {
    if (autoCachingRunning || bulkDownloading || quotaHit) return;
    if (isCapacitorNative() || window.location.protocol === 'file:') {
      updateOfflineStatusPill();
      return;
    }
    if ((!('indexedDB' in window) && !('caches' in window)) || navigator.onLine === false) {
      updateOfflineStatusPill();
      return;
    }

    await requestPersistentStorage();
    await refreshCachedPacks();
    const allIds = CB.TRANSLATION_ORDER || [];
    if (cachedIds.size >= allIds.length) {
      updateOfflineStatusPill();
      return;
    }

    // Prioritize active language + all 6 English & 5 Philippine editions first (ready in ~5 seconds on iPhone!), then remaining 27 editions
    const active = CB.Storage?.getState?.()?.settings?.translation || 'webc';
    const priority = [active, 'webc', 'bsb', 'ust', 'bbe', 'kjv', 'dra', 'tgl', 'ceb', 'pam', 'ilo', 'hil'];
    const ordered = [
      ...priority.filter((id, i) => allIds.includes(id) && priority.indexOf(id) === i),
      ...allIds.filter(id => !priority.includes(id))
    ];
    const missing = ordered.filter(id => !cachedIds.has(id));
    if (!missing.length) {
      updateOfflineStatusPill();
      return;
    }

    autoCachingRunning = true;
    updateOfflineStatusPill();

    // Gentle 2-way concurrency so UI stays smooth while compressing & saving all 38 Bibles (~55 MB total)
    let cursor = 0;
    const worker = async () => {
      while (cursor < missing.length) {
        if (navigator.onLine === false || bulkCancelRequested || quotaHit) break;
        const id = missing[cursor++];
        if (!cachedIds.has(id)) {
          await downloadLanguagePack(id, true);
        }
      }
    };

    try {
      await Promise.all([worker(), worker()]);
    } finally {
      autoCachingRunning = false;
      await refreshStorageEstimate();
      updateOfflineStatusPill();
      if (cachedIds.size >= allIds.length && isStandalone()) {
        appCallbacks.showToast?.(`All ${allIds.length} Bibles saved offline! Works in Airplane Mode.`);
      }
      if (document.getElementById('mobileModal')?.classList.contains('open')) {
        renderMobileModal();
      }
    }
  }

  async function removeLanguagePack(transId) {
    try {
      await CB.OfflineVault?.remove?.(transId);
      if ('caches' in window) {
        const cache = await caches.open(DATA_CACHE);
        const keys = await cache.keys();
        for (const req of keys) {
          if (req.url.endsWith(`/data/bibles/${transId}.js`)) {
            await cache.delete(req);
          }
        }
      }
      cachedIds.delete(transId);
      quotaHit = false;
      await refreshStorageEstimate();
      updateOfflineStatusPill();
      appCallbacks.showToast?.(`Removed ${CB.TRANSLATIONS[transId].langLabel} from offline storage.`);
    } catch {}
    renderMobileModal();
  }

  async function fetchLanInfo() {
    if (window.location.protocol === 'https:') {
      return { hosted: 'cloudflare', cloudUrl: window.location.origin, lanUrls: [] };
    }
    if (window.location.protocol !== 'http:' || navigator.onLine === false) return null;
    try {
      const res = await fetch('/api/network-info');
      if (res.ok) return await res.json();
    } catch {}
    return null;
  }

  // ---------- MOBILE APP & OFFLINE PACKS MODAL ----------
  async function openMobileModal(tab = 'install') {
    modalTab = tab;
    const modal = document.getElementById('mobileModal');
    if (!modal) return;
    modal.classList.add('open');
    await refreshCachedPacks();
    if (!lanInfo && !isCapacitorNative()) {
      lanInfo = await fetchLanInfo();
    }
    renderMobileModal();
  }

  function closeMobileModal() {
    document.getElementById('mobileModal')?.classList.remove('open');
  }

  function renderMobileModal() {
    const body = document.getElementById('mobileModalBody');
    const tabsEl = document.getElementById('mobileModalTabs');
    if (!body || !tabsEl) return;

    tabsEl.querySelectorAll('.scope-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mobileTab === modalTab);
    });

    if (modalTab === 'install') {
      // Store-compliant native Android / iOS About & Offline Status view (never mentions rival store or browser install!)
      if (isCapacitorNative()) {
        body.innerHTML = `
          <div class="mobile-status-strip">
            <img src="icons/icon-192.png" alt="The Holy Bible App Icon" class="mobile-app-preview-icon" />
            <div>
              <div class="mobile-app-preview-title">The Holy Bible · 100% Offline App</div>
              <div class="mobile-app-preview-sub">Version 1.0.5 · 33 Languages · 38 Editions · 66 &amp; 73 Books</div>
            </div>
          </div>

          <div class="mobile-card" style="margin-bottom:12px;">
            <h3 class="mobile-card-title">✓ All 38 Bible Editions Bundled Offline</h3>
            <p class="mobile-card-desc">
              Every chapter and verse across all <strong>33 languages (38 editions, 1,232,682 verses)</strong> is stored right inside this app—complete reading, search, parallel comparison, bookmarks, highlights, notes, and on-device voice narration work 100% offline with zero internet required.
            </p>
          </div>

          <div class="mobile-card">
            <h3 class="mobile-card-title">About, Privacy &amp; Support</h3>
            <p class="mobile-card-desc" style="margin-bottom:10px;">
              All included Scriptures are public-domain / open-license editions. No account, no ads, no cloud required, and no tracking. Bookmarks, highlights, notes, and reading progress stay 100% private and offline on your device.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="vab-btn" href="privacy.html" style="text-decoration:none;">Privacy Policy</a>
              <a class="vab-btn" href="support.html" style="text-decoration:none;">Help &amp; Support</a>
            </div>
          </div>
        `;
        return;
      }

      const platformBadge = isStandalone()
          ? 'Installed App Mode (Standalone)'
          : isIos()
            ? 'iPhone / iPad (iOS Safari)'
            : isAndroid()
              ? 'Android Device'
              : 'Desktop Browser — Ready for Android & iPhone';

      const directInstallHtml = deferredInstallPrompt
        ? `<div class="mobile-install-cta">
            <div>
              <strong>One-Tap Install Ready!</strong>
              <p>Install The Holy Bible directly onto your home screen with offline reading & fullscreen layout.</p>
            </div>
            <button id="btnTriggerPwaInstall" class="btn-primary">Install App</button>
          </div>`
        : '';

      const cloudSectionHtml = (lanInfo && lanInfo.hosted === 'cloudflare' && lanInfo.cloudUrl)
        ? `<div class="mobile-card">
            <h3 class="mobile-card-title">☁️ Hosted Live on Cloudflare Global Edge</h3>
            <p class="mobile-card-desc">Open this link on any Android or iPhone—install to Home Screen and all 38 Bible editions automatically save to your device for 100% offline Airplane-Mode reading:</p>
            <div class="lan-url-list">
              <div class="lan-url-row">
                <code class="lan-url-code">${escHtml(lanInfo.cloudUrl)}</code>
                <button class="vab-btn" data-copy-url="${escHtml(lanInfo.cloudUrl)}">Copy Link</button>
              </div>
            </div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <a class="vab-btn" href="download.html" style="text-decoration:none;">📱 Share &amp; QR Code Page</a>
              <a class="vab-btn" href="privacy.html" style="text-decoration:none;">Privacy Policy</a>
            </div>
          </div>`
        : '';

      const lanSectionHtml = (lanInfo && lanInfo.lanUrls && lanInfo.lanUrls.length)
        ? `<div class="mobile-card">
            <h3 class="mobile-card-title">📶 Open on Your Android or iPhone Right Now (Same Wi-Fi)</h3>
            <p class="mobile-card-desc">Connect your phone to the same Wi-Fi network as this computer and enter this address in Safari (iPhone) or Chrome (Android):</p>
            <div class="lan-url-list">
              ${lanInfo.lanUrls.map(u => `
                <div class="lan-url-row">
                  <code class="lan-url-code">${escHtml(u)}</code>
                  <button class="vab-btn" data-copy-url="${escHtml(u)}">Copy Link</button>
                </div>
              `).join('')}
            </div>
          </div>`
        : '';

      body.innerHTML = `
        <div class="mobile-status-strip">
          <img src="icons/icon-192.png" alt="The Holy Bible App Icon" class="mobile-app-preview-icon" />
          <div>
            <div class="mobile-app-preview-title">The Holy Bible · Mobile App</div>
            <div class="mobile-app-preview-sub">33 Languages · 38 Editions · 66 & 73 Books · ${escHtml(platformBadge)}</div>
          </div>
        </div>

        ${directInstallHtml}
        ${cloudSectionHtml}
        ${lanSectionHtml}

        <div class="mobile-platform-grid">
          <div class="mobile-card">
            <h3 class="mobile-card-title">🤖 Install on Android</h3>
            <ol class="mobile-steps">
              <li>Open this app in <strong>Chrome</strong> or <strong>Edge</strong> on Android.</li>
              <li>Tap the <strong>Install App</strong> button above (or tap menu <strong>⋮</strong> → <strong>Add to Home screen / Install app</strong>).</li>
              <li>Launches fullscreen with swipe-to-turn-chapters, bottom navigation bar, and native multi-language voice audio!</li>
            </ol>
          </div>

          <div class="mobile-card">
            <h3 class="mobile-card-title">🍎 Install on iPhone &amp; iPad (100% Offline)</h3>
            <ol class="mobile-steps">
              <li>Open this app in <strong>Safari</strong> on iPhone or iPad.</li>
              <li>Tap the <strong>Share</strong> icon (<strong>⬆️</strong> at the bottom of Safari).</li>
              <li>Tap <strong>Add to Home Screen</strong> → <strong>Add</strong>.</li>
              <li><strong>Important for Airplane Mode:</strong> Open the new <strong>Holy Bible</strong> Home Screen icon once while connected to Wi-Fi/data (~20 sec) so iOS saves all <strong>38 compressed Bibles (~55 MB)</strong> permanently offline!</li>
            </ol>
          </div>
        </div>

        <div class="mobile-card" style="margin-top:12px;">
          <h3 class="mobile-card-title">📦 Native Play Store (.apk / .aab) &amp; App Store (.ipa)</h3>
          <p class="mobile-card-desc">
            Full <strong>Capacitor 7</strong> Android &amp; iOS project files (<code>package.json</code>, <code>capacitor.config.json</code>, <code>scripts/prepare-mobile.mjs</code>) and a cloud <strong>GitHub Actions</strong> builder (<code>.github/workflows/build-mobile.yml</code>) are included in your repository.
          </p>
        </div>
      `;
    } else {
      // Offline Language Packs Tab
      const isFileProto = window.location.protocol === 'file:';
      const isNative = isCapacitorNative();
      const cacheAvailable = (('indexedDB' in window) || ('caches' in window)) && !isFileProto && !isNative;

      if (isFileProto || isNative) {
        body.innerHTML = `
          <div class="mobile-card" style="margin-bottom:12px;">
            <h3 class="mobile-card-title">✓ All 38 Bible Editions Included Offline</h3>
            <p class="mobile-card-desc">Every language below is already built directly into this app—all 33 languages and 1,232,682 verses work 100% offline in Airplane Mode with zero downloads needed.</p>
          </div>
          <div class="offline-pack-list">
            ${CB.TRANSLATION_ORDER.map(id => {
              const tr = CB.TRANSLATIONS[id];
              return `
                <div class="offline-pack-row">
                  <div>
                    <div class="offline-pack-name">${escHtml(tr.langLabel)} <span class="dc-pill">${escHtml(tr.short)}</span></div>
                    <div class="offline-pack-sub">${escHtml(tr.name)}</div>
                  </div>
                  <span class="vab-btn active" style="pointer-events:none;">✓ Offline Ready</span>
                </div>
              `;
            }).join('')}
          </div>
        `;
        return;
      }

      const savedCount = cachedIds.size;
      const totalEditions = CB.TRANSLATION_ORDER.length;
      const allSaved = savedCount >= totalEditions;
      const usedMb = storageUsageBytes > 0 ? `${(storageUsageBytes / (1024 * 1024)).toFixed(1)} MB` : 'Compressed (~55 MB max)';
      const iosTip = isIos() && !isStandalone()
        ? `<div class="mobile-card" style="margin-bottom:12px;border-color:var(--accent-gold);">
            <h3 class="mobile-card-title">🍎 iPhone Safari Tip</h3>
            <p class="mobile-card-desc">Apple gives saved Home Screen apps their own separate offline storage. Tap Safari <strong>Share (⬆️) → Add to Home Screen</strong> first, then open the <strong>Holy Bible</strong> icon once while online so your iPhone keeps all 38 Bibles permanently offline.</p>
          </div>`
        : '';

      body.innerHTML = `
        ${iosTip}
        <div class="offline-readiness-grid">
          <div class="readiness-chip ${swReady ? 'ok' : ''}">${swReady ? '✓' : '…'} Offline App Shell</div>
          <div class="readiness-chip ${savedCount > 0 ? 'ok' : ''}">✓ ${savedCount}/${totalEditions} Bibles Saved</div>
          <div class="readiness-chip ${storagePersisted ? 'ok' : ''}">${storagePersisted ? '✓ Persistent Storage' : 'ℹ Storage: ' + escHtml(usedMb)}</div>
        </div>
        <div class="mobile-install-cta" style="margin-bottom:12px;flex-direction:column;align-items:stretch;gap:10px;">
          <div>
            <strong>Offline Language Packs (${savedCount} / ${totalEditions} saved · ${escHtml(usedMb)})</strong>
            <p>${bulkDownloading ? escHtml(bulkProgressText || 'Saving compressed offline Bible packs…') : `Bibles are stored gzip-compressed (~55 MB total for all ${totalEditions} editions) so iPhone, iPad & Android work 100% offline in Airplane Mode.`}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${bulkDownloading
              ? `<button id="btnCancelBulkPack" class="vab-btn" style="padding:8px 14px;font-size:12px;">Stop Download</button>`
              : `<button id="btnDownloadCorePack" class="btn-primary" style="padding:8px 14px;font-size:12px;" ${!cacheAvailable ? 'disabled' : ''}>Save PH + EN (11)</button>
                 <button id="btnDownloadAllPacks" class="btn-secondary" style="padding:8px 14px;font-size:12px;" ${!cacheAvailable || allSaved ? 'disabled' : ''}>${allSaved ? `✓ All ${totalEditions} Saved Offline` : `Save All ${totalEditions} Offline (~55 MB)`}</button>`
            }
          </div>
        </div>

        <div class="offline-pack-list">
          ${CB.TRANSLATION_ORDER.map(id => {
            const tr = CB.TRANSLATIONS[id];
            const isSaved = cachedIds.has(id);
            const isBusy = downloadingIds.has(id);
            return `
              <div class="offline-pack-row">
                <div>
                  <div class="offline-pack-name">${escHtml(tr.langLabel)} <span class="dc-pill">${escHtml(tr.short)}</span></div>
                  <div class="offline-pack-sub">${escHtml(tr.name)}</div>
                </div>
                <div>
                  ${isBusy
                    ? `<span class="offline-status-busy">Saving…</span>`
                    : isSaved
                      ? `<button class="vab-btn active" data-remove-pack="${id}" title="Remove from offline cache">✓ Saved · Remove</button>`
                      : `<button class="vab-btn" data-save-pack="${id}" ${!cacheAvailable ? 'disabled' : ''}>↓ Save Offline</button>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
  }

  // ---------- MOBILE BOTTOM NAV SYNC ----------
  function updateBottomNav(view, sidebarOpen, drawerOpen, badgeCount) {
    const nav = document.getElementById('mobileBottomNav');
    if (!nav) return;
    nav.querySelectorAll('.bnav-btn').forEach(btn => {
      const act = btn.dataset.bnav;
      const active =
        (act === 'home' && view === 'home' && !sidebarOpen && !drawerOpen) ||
        (act === 'read' && view === 'reader' && !sidebarOpen && !drawerOpen) ||
        (act === 'books' && sidebarOpen) ||
        (act === 'journal' && drawerOpen);
      btn.classList.toggle('active', active);
    });
    const badge = document.getElementById('bnavStudyBadge');
    if (badge) {
      badge.textContent = badgeCount > 99 ? '99+' : String(badgeCount);
      badge.style.display = badgeCount > 0 ? 'flex' : 'none';
    }
  }

  // ---------- INIT ----------
  CB.Mobile = {
    init(callbacks) {
      appCallbacks = callbacks || {};
      registerServiceWorker();
      requestPersistentStorage();
      initCapacitorNativeHooks();
      initSwipeGestures(document.getElementById('mainCanvas'));
      setTimeout(() => updateIosOfflineBanner(), 900);

      const modal = document.getElementById('mobileModal');
      document.getElementById('btnOpenMobile')?.addEventListener('click', () => openMobileModal('install'));
      document.getElementById('btnOpenAboutFromPop')?.addEventListener('click', () => {
        document.getElementById('typographyPopover')?.classList.remove('open');
        openMobileModal('install');
      });
      document.getElementById('offlineStatusPill')?.addEventListener('click', () => openMobileModal('offline'));
      document.getElementById('btnCloseMobile')?.addEventListener('click', closeMobileModal);

      // Keep offline status badge accurate & automatically cache all 35 Bibles for 100% offline use!
      window.addEventListener('offline', () => {
        updateOfflineStatusPill();
        appCallbacks.showToast?.('You are offline — reading from local offline Bible library.');
      });
      window.addEventListener('online', () => {
        updateOfflineStatusPill();
        setTimeout(() => autoCacheAllOfflinePacks(), 1000);
      });
      setTimeout(() => autoCacheAllOfflinePacks(), 1500);
      modal?.addEventListener('click', e => {
        if (e.target === modal) closeMobileModal();
      });

      document.getElementById('mobileModalTabs')?.addEventListener('click', e => {
        const chip = e.target.closest('[data-mobile-tab]');
        if (!chip) return;
        modalTab = chip.dataset.mobileTab;
        renderMobileModal();
      });

      document.getElementById('mobileModalBody')?.addEventListener('click', async e => {
        if (e.target.closest('#btnTriggerPwaInstall') && deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
          renderMobileModal();
          return;
        }
        const copyBtn = e.target.closest('[data-copy-url]');
        if (copyBtn) {
          appCallbacks.copyText?.(copyBtn.dataset.copyUrl);
          return;
        }
        const saveBtn = e.target.closest('[data-save-pack]');
        if (saveBtn) {
          downloadLanguagePack(saveBtn.dataset.savePack);
          return;
        }
        const rmBtn = e.target.closest('[data-remove-pack]');
        if (rmBtn) {
          removeLanguagePack(rmBtn.dataset.removePack);
          return;
        }
        if (e.target.closest('#btnCancelBulkPack')) {
          bulkCancelRequested = true;
          appCallbacks.showToast?.('Stopping offline download after current language…');
          return;
        }
        if (e.target.closest('#btnDownloadCorePack') || e.target.closest('#btnDownloadAllPacks')) {
          if (bulkDownloading) return;
          const isAll = Boolean(e.target.closest('#btnDownloadAllPacks'));
          const targets = isAll ? CB.TRANSLATION_ORDER : ['webc', 'bsb', 'ust', 'bbe', 'kjv', 'dra', 'tgl', 'ceb', 'pam', 'ilo', 'hil'];
          const missing = targets.filter(id => !cachedIds.has(id));
          if (!missing.length) {
            appCallbacks.showToast?.('Selected languages are already saved offline!');
            return;
          }
          bulkDownloading = true;
          bulkCancelRequested = false;
          let done = 0;
          for (const id of missing) {
            if (bulkCancelRequested) break;
            done++;
            bulkProgressText = `Saving ${done} of ${missing.length}: ${CB.TRANSLATIONS[id].langLabel}…`;
            renderMobileModal();
            await downloadLanguagePack(id);
          }
          bulkDownloading = false;
          bulkProgressText = '';
          renderMobileModal();
          if (!bulkCancelRequested) {
            appCallbacks.showToast?.(isAll ? 'All 38 Bible editions are now saved 100% offline!' : 'Philippine + English offline pack ready!');
          }
        }
      });

      // Bottom Mobile Navigation Bar clicks
      document.getElementById('mobileBottomNav')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-bnav]');
        if (!btn) return;
        triggerHaptic();
        const act = btn.dataset.bnav;
        if (act === 'home') appCallbacks.goHome?.();
        else if (act === 'read') appCallbacks.goReader?.();
        else if (act === 'books') appCallbacks.toggleSidebar?.();
        else if (act === 'search') appCallbacks.openSearch?.();
        else if (act === 'journal') appCallbacks.openStudy?.();
      });
    },
    openModal: openMobileModal,
    closeModal: closeMobileModal,
    syncThemeColor,
    updateBottomNav,
    shareVerse,
    syncDailyNotifications,
    isModalOpen() {
      return Boolean(document.getElementById('mobileModal')?.classList.contains('open'));
    }
  };
})();
