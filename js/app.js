(function () {
  const CB = window.HolyBible;
  const Storage = CB.Storage;
  const Loader = CB.Loader;
  const Search = CB.Search;
  const Audio = CB.Audio;

  // ---------- APP STATE ----------
  const initialState = Storage.getState();
  // Ensure saved translation is valid
  if (!CB.TRANSLATIONS[initialState.settings.translation]) {
    Storage.updateSettings({ translation: 'webc' });
  }
  if (!CB.TRANSLATIONS[initialState.settings.parallelTranslation]) {
    Storage.updateSettings({ parallelTranslation: 'tgl' });
  }
  if (!CB.TRANSLATIONS[initialState.settings.dcFallback] || !CB.TRANSLATIONS[initialState.settings.dcFallback].hasDeuterocanon) {
    Storage.updateSettings({ dcFallback: 'webc' });
  }

  const state = {
    view: 'home', // 'home' | 'reader'
    book: initialState.lastLocation.book || 'JOH',
    chapter: initialState.lastLocation.chapter || 1,
    activeReadingTrans: initialState.settings.translation || 'webc', // actual loaded translation (may be dcFallback)
    highlightJumpVerse: null,
    selectedVerse: null,
    verseCompareOpen: false,
    verseCompareText: null,
    verseNoteOpen: false,
    canonTab: 'ALL',
    bookFilter: '',
    expandedBookId: initialState.lastLocation.book || 'JOH',
    homeTreasuryTab: 'treasury',
    homeLangRegion: 'ALL',
    langPickerFilter: '',
    dailyVerseOffset: 0,
    drawerTab: 'bookmarks',
    searchScope: 'ALL',
    searchQuery: '',
    currentVerses: [],
    currentParallelVerses: [],
    speakingVerse: null,
    focusMode: false
  };

  // ---------- DOM REFS ----------
  const el = {
    appShell: document.getElementById('appShell'),
    btnToggleSidebar: document.getElementById('btnToggleSidebar'),
    btnGoHome: document.getElementById('btnGoHome'),
    brandTitle: document.getElementById('brandTitle'),
    brandSub: document.getElementById('brandSub'),
    btnLocationPill: document.getElementById('btnLocationPill'),
    locationPillText: document.getElementById('locationPillText'),
    btnOpenSearch: document.getElementById('btnOpenSearch'),
    searchTriggerText: document.getElementById('searchTriggerText'),
    btnOpenLangPicker: document.getElementById('btnOpenLangPicker'),
    langPillLabel: document.getElementById('langPillLabel'),
    langPopover: document.getElementById('langPopover'),
    btnParallel: document.getElementById('btnParallel'),
    btnAudioChapter: document.getElementById('btnAudioChapter'),
    btnOpenStudy: document.getElementById('btnOpenStudy'),
    studyBadge: document.getElementById('studyBadge'),
    btnOpenTypography: document.getElementById('btnOpenTypography'),
    sidebar: document.getElementById('sidebar'),
    bookFilterInput: document.getElementById('bookFilterInput'),
    bookFilterClear: document.getElementById('bookFilterClear'),
    bookList: document.getElementById('bookList'),
    sidebarProgressTitle: document.getElementById('sidebarProgressTitle'),
    sidebarProgressLabel: document.getElementById('sidebarProgressLabel'),
    sidebarProgressFill: document.getElementById('sidebarProgressFill'),
    mainCanvas: document.getElementById('mainCanvas'),
    btnExitFocus: document.getElementById('btnExitFocus'),
    typographyPopover: document.getElementById('typographyPopover'),
    sliderFontSize: document.getElementById('sliderFontSize'),
    sliderLineHeight: document.getElementById('sliderLineHeight'),
    sliderReadWidth: document.getElementById('sliderReadWidth'),
    lblFontSize: document.getElementById('lblFontSize'),
    lblLineHeight: document.getElementById('lblLineHeight'),
    lblReadWidth: document.getElementById('lblReadWidth'),
    btnEnterFocus: document.getElementById('btnEnterFocus'),
    btnPrintChapter: document.getElementById('btnPrintChapter'),
    searchModal: document.getElementById('searchModal'),
    searchModalInput: document.getElementById('searchModalInput'),
    btnCloseSearch: document.getElementById('btnCloseSearch'),
    searchScopes: document.getElementById('searchScopes'),
    scopeCurrentBook: document.getElementById('scopeCurrentBook'),
    searchResultsBody: document.getElementById('searchResultsBody'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    studyDrawer: document.getElementById('studyDrawer'),
    drawerTitle: document.getElementById('drawerTitle'),
    btnCloseDrawer: document.getElementById('btnCloseDrawer'),
    drawerTabs: document.getElementById('drawerTabs'),
    drawerBody: document.getElementById('drawerBody'),
    btnExportBackup: document.getElementById('btnExportBackup'),
    btnImportBackup: document.getElementById('btnImportBackup'),
    importFileInput: document.getElementById('importFileInput'),
    audioBar: document.getElementById('audioBar'),
    audioDot: document.getElementById('audioDot'),
    audioLabel: document.getElementById('audioLabel'),
    btnAudioPrev: document.getElementById('btnAudioPrev'),
    btnAudioPause: document.getElementById('btnAudioPause'),
    btnAudioNext: document.getElementById('btnAudioNext'),
    audioVoiceSelect: document.getElementById('audioVoiceSelect'),
    btnAudioRate: document.getElementById('btnAudioRate'),
    btnAudioStop: document.getElementById('btnAudioStop'),
    toast: document.getElementById('toast')
  };

  // ---------- UTILITIES ----------
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function settings() {
    return Storage.getState().settings;
  }

  function t(key) {
    return CB.t(key, settings().translation);
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('Verse citation copied to clipboard'),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Verse citation copied to clipboard');
    } catch {
      showToast('Unable to copy automatically');
    }
    ta.remove();
  }

  function buildTranslationSelectOptions(selectedId) {
    return CB.LANGUAGE_GROUPS.map(grp => {
      const ids = CB.TRANSLATION_ORDER.filter(id => CB.TRANSLATIONS[id].group === grp.id);
      return `
        <optgroup label="${escHtml(grp.label)}">
          ${ids.map(id => {
            const tr = CB.TRANSLATIONS[id];
            return `<option value="${id}" ${id === selectedId ? 'selected' : ''}>${escHtml(tr.langLabel)} (${tr.short})</option>`;
          }).join('')}
        </optgroup>
      `;
    }).join('');
  }

  function renderLangPopover(preserveFocus = false) {
    const cur = settings().translation;
    const filterRaw = state.langPickerFilter.trim();
    const filter = filterRaw.toLowerCase();

    const matchesFilter = id => {
      if (!filter) return true;
      const tr = CB.TRANSLATIONS[id];
      const hay = `${id} ${tr.langLabel} ${tr.pillLabel} ${tr.short} ${tr.name} ${tr.group}`.toLowerCase();
      return hay.includes(filter);
    };

    const groupsHtml = CB.LANGUAGE_GROUPS.map(grp => {
      const ids = CB.TRANSLATION_ORDER.filter(id => CB.TRANSLATIONS[id].group === grp.id && matchesFilter(id));
      if (!ids.length) return '';
      return `
        <div>
          <div class="lang-group-head">${escHtml(grp.label)}</div>
          ${ids.map(id => {
            const tr = CB.TRANSLATIONS[id];
            return `
              <button class="lang-option ${cur === id ? 'active' : ''}" data-select-trans="${id}">
                <span style="min-width:0;">
                  <span class="lang-option-name">${escHtml(tr.langLabel)}</span>
                  <span class="lang-option-sub">${escHtml(tr.name)}</span>
                </span>
                <span class="lang-option-badge ${tr.hasDeuterocanon ? 'is-full73' : ''}">${escHtml(tr.badge)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).filter(Boolean).join('');

    const gridInner = groupsHtml
      ? `<div class="lang-popover-grid">${groupsHtml}</div>`
      : `<div class="empty-state">No languages match “${escHtml(filterRaw)}”.</div>`;

    if (preserveFocus && document.getElementById('langPopoverList')) {
      document.getElementById('langPopoverList').innerHTML = gridInner;
      return;
    }

    el.langPopover.innerHTML = `
      <div class="lang-search-bar">
        <input id="langPickerFilter" class="lang-search-input" type="text" value="${escHtml(filterRaw)}" placeholder="Filter 33 languages (e.g. Vietnamese, Thai, Farsi, Arabic, Kapampangan, Cantonese)…" autocomplete="off" />
      </div>
      <div id="langPopoverList">${gridInner}</div>
    `;
  }

  function applySettingsToDOM() {
    const s = settings();
    const tr = CB.TRANSLATIONS[s.translation] || CB.TRANSLATIONS.webc;

    document.documentElement.setAttribute('data-theme', s.theme);
    CB.Mobile?.syncThemeColor?.(s.theme);
    document.documentElement.style.setProperty('--reader-font-size', `${s.fontSize}px`);
    document.documentElement.style.setProperty('--reader-line-height', String(s.lineHeight));
    document.documentElement.style.setProperty('--reader-max-width', `${s.readingWidth}px`);

    // Localized chrome labels
    el.brandTitle.textContent = t('brandTitle');
    el.brandSub.textContent = t('brandSub');
    el.searchTriggerText.textContent = t('searchPlaceholder');
    el.bookFilterInput.placeholder = t('filterBooks');
    el.sidebarProgressTitle.textContent = t('readingProgress');
    el.drawerTitle.textContent = t('studyJournal');
    el.langPillLabel.textContent = `${tr.pillLabel || tr.langLabel.split(' ')[0]} · ${tr.short}`;

    // Localize canon tabs & drawer tabs + reflect 66 vs 73 book canon mode
    const is66 = s.canonMode === '66';
    const canonTabsEl = document.getElementById('canonTabs');
    const dcTabBtn = document.getElementById('canonTabDc');
    const scopeDcChip = document.getElementById('scopeDcChip');
    if (canonTabsEl) canonTabsEl.classList.toggle('mode-66', is66);
    if (dcTabBtn) dcTabBtn.style.display = is66 ? 'none' : '';
    if (scopeDcChip) scopeDcChip.style.display = is66 ? 'none' : '';
    if (is66 && state.canonTab === 'DC') state.canonTab = 'ALL';

    const canonTabLabels = {
      ALL: `${t('allBooksTab')} ${is66 ? '66' : '73'}`,
      OT: `${t('otTab')} ${is66 ? '39' : '46'}`,
      DC: `${t('dcTab')} 7`,
      NT: `${t('ntTab')} 27`
    };
    document.querySelectorAll('.canon-tab').forEach(btn => {
      if (canonTabLabels[btn.dataset.canon]) btn.textContent = canonTabLabels[btn.dataset.canon];
      btn.classList.toggle('active', btn.dataset.canon === state.canonTab);
    });
    document.querySelectorAll('[data-canon-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.canonMode === (s.canonMode || '73'));
    });

    const drawerTabLabels = { bookmarks: t('bookmarks'), highlights: t('highlights'), notes: t('notes'), progress: t('progress') };
    el.drawerTabs.querySelectorAll('.drawer-tab').forEach(btn => {
      if (drawerTabLabels[btn.dataset.tab]) btn.textContent = drawerTabLabels[btn.dataset.tab];
    });

    el.btnParallel.classList.toggle('active', Boolean(s.parallel));
    renderLangPopover();

    // Typography popover controls
    el.sliderFontSize.value = s.fontSize;
    el.sliderLineHeight.value = s.lineHeight;
    el.sliderReadWidth.value = s.readingWidth;
    el.lblFontSize.textContent = `${s.fontSize}px`;
    el.lblLineHeight.textContent = Number(s.lineHeight).toFixed(2);
    el.lblReadWidth.textContent = `${s.readingWidth}px`;

    document.querySelectorAll('.theme-tile').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themeChoice === s.theme);
    });
    document.querySelectorAll('.mode-btn[data-mode-choice]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.modeChoice === s.readingMode);
    });
  }

  function syncMobileNav() {
    const sidebarOpen = window.innerWidth <= 960 && !el.appShell.classList.contains('sidebar-collapsed');
    const drawerOpen = el.studyDrawer.classList.contains('open');
    const count = Storage.getBookmarks().length + Storage.getNotes().length + Storage.getHighlights().length;
    CB.Mobile?.updateBottomNav?.(state.view, sidebarOpen, drawerOpen, count);
  }

  function updateStudyBadge() {
    const count = Storage.getBookmarks().length + Storage.getNotes().length + Storage.getHighlights().length;
    if (count > 0) {
      el.studyBadge.textContent = count > 99 ? '99+' : String(count);
      el.studyBadge.style.display = 'flex';
    } else {
      el.studyBadge.style.display = 'none';
    }
    syncMobileNav();
  }

  function updateLocationPill() {
    const trans = settings().translation;
    if (state.view === 'reader') {
      const name = CB.getBookDisplayName(state.book, trans);
      el.locationPillText.textContent = `${name} ${state.chapter}`;
      el.btnLocationPill.style.display = 'inline-flex';
      document.title = `${name} ${state.chapter} — ${t('brandTitle')}`;
    } else {
      el.btnLocationPill.style.display = 'none';
      document.title = `${t('brandTitle')} — 33 Languages · 35 Editions`;
    }
  }

  /**
   * Resolves which translation actually serves (bookId, chapter) — handles both
   * the 7 Deuterocanonical books AND Daniel ch. 13-14 when a 66-book Philippine edition is active.
   */
  function resolveReadingSource(trans, bookId, chapter) {
    const fb = settings().dcFallback || 'webc';
    if (!Loader.hasBook(trans, bookId)) {
      return { effectiveTrans: fb, isFallback: true, reason: 'book' };
    }
    const nativeMaxCh = CB.MANIFEST[trans].books[bookId].chapters;
    if (chapter > nativeMaxCh) {
      const fbMaxCh = CB.MANIFEST[fb] && CB.MANIFEST[fb].books[bookId] ? CB.MANIFEST[fb].books[bookId].chapters : nativeMaxCh;
      if (chapter <= fbMaxCh) {
        return { effectiveTrans: fb, isFallback: true, reason: 'chapter' };
      }
    }
    return { effectiveTrans: trans, isFallback: false, reason: null };
  }

  function getEffectiveChapterCount(trans, bookId) {
    const canonMode = settings().canonMode || '73';
    const fb = settings().dcFallback || 'webc';
    const nativeCount = Loader.hasBook(trans, bookId) ? CB.MANIFEST[trans].books[bookId].chapters : 0;
    const fbCount = Loader.hasBook(fb, bookId) ? CB.MANIFEST[fb].books[bookId].chapters : 0;
    if (canonMode === '66') {
      const count = nativeCount || fbCount;
      if (bookId === 'DAN') return Math.min(count, 12);
      if (bookId === 'EST') return Math.min(count, 10);
      return count;
    }
    // In 73-book mode, expose full chapter range for Daniel (14 ch) and Deuterocanonical books
    if (bookId === 'DAN' || !nativeCount) {
      return Math.max(nativeCount, fbCount);
    }
    return nativeCount;
  }

  // ---------- SIDEBAR RENDERING ----------
  function renderSidebar() {
    const trans = settings().translation;
    const canonMode = settings().canonMode || '73';
    const is66 = canonMode === '66';
    const progress = Storage.getProgressStats(trans, canonMode);
    const pct = progress.totalCh ? Math.round((progress.readCh / progress.totalCh) * 100) : 0;
    el.sidebarProgressLabel.textContent = `${progress.readCh.toLocaleString()} / ${progress.totalCh.toLocaleString()} ch. (${pct}%)`;
    el.sidebarProgressFill.style.width = `${pct}%`;

    const filter = state.bookFilter.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const books = CB.BOOKS.filter(b => {
      if (is66 && b.deuterocanon) return false;
      if (state.canonTab === 'OT' && b.testament !== 'OT') return false;
      if (state.canonTab === 'NT' && b.testament !== 'NT') return false;
      if (state.canonTab === 'DC' && !b.deuterocanon && !b.deuterocanonAdditions) return false;
      if (filter) {
        const localName = CB.getBookDisplayName(b.id, trans);
        const hay = [localName, b.name, b.draName, b.short, b.id, ...(b.aliases || [])]
          .join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return hay.includes(filter);
      }
      return true;
    });

    if (!books.length) {
      el.bookList.innerHTML = `<div class="empty-state">No books match “${escHtml(state.bookFilter)}”.</div>`;
      return;
    }

    const bySection = new Map();
    for (const b of books) {
      if (!bySection.has(b.section)) bySection.set(b.section, []);
      bySection.get(b.section).push(b);
    }

    let html = '';
    for (const sec of CB.SECTIONS) {
      const secBooks = bySection.get(sec.id);
      if (!secBooks || !secBooks.length) continue;

      html += `<div class="section-heading"><span>${escHtml(sec.label)}</span><span>${secBooks.length}</span></div>`;
      for (const b of secBooks) {
        const displayName = CB.getBookDisplayName(b.id, trans);
        const chCount = getEffectiveChapterCount(trans, b.id);
        const isActiveBook = state.view === 'reader' && state.book === b.id;
        const isExpanded = state.expandedBookId === b.id;
        const bp = progress.bookProgress[b.id] || { read: 0, total: chCount, complete: false };
        const hasNative = Loader.hasBook(trans, b.id);

        let badge = '';
        if (b.deuterocanon) {
          badge = hasNative
            ? `<span class="dc-pill" title="Deuterocanonical / Apocryphal Book">DC</span>`
            : `<span class="dc-pill" title="Deuterocanonical / Apocryphal Book (opens in 73-book edition)">DC·73</span>`;
        } else if (!is66 && b.deuterocanonAdditions) {
          badge = `<span class="dc-pill" title="Includes Greek Additions in 73-book editions">DC+</span>`;
        }

        html += `
          <div class="book-item">
            <button class="book-row ${isActiveBook ? 'active' : ''}" data-book-toggle="${b.id}" aria-expanded="${isExpanded}">
              <span class="book-row-left">
                <span class="book-row-name">${escHtml(displayName)}</span>
                ${badge}
              </span>
              <span class="book-row-right">
                ${bp.complete ? '<span class="read-dot" title="Book Completed"></span>' : ''}
                <span>${chCount}</span>
              </span>
            </button>
        `;

        if (isExpanded) {
          html += `<div class="chapter-grid">`;
          for (let c = 1; c <= chCount; c++) {
            const activeCh = isActiveBook && state.chapter === c;
            const isRead = Storage.isChapterRead(b.id, c);
            html += `<button class="ch-btn ${activeCh ? 'active' : ''} ${isRead ? 'read' : ''}" data-open-book="${b.id}" data-open-ch="${c}">${c}</button>`;
          }
          html += `</div>`;
        }
        html += `</div>`;
      }
    }
    el.bookList.innerHTML = html;
  }

  // ---------- NAVIGATION ----------
  async function openChapter(bookId, chapter, targetVerse = null, pushHash = true) {
    const trans = settings().translation;
    const maxCh = getEffectiveChapterCount(trans, bookId);
    const safeCh = Math.max(1, Math.min(Number(chapter) || 1, maxCh));

    Audio.stop();
    state.view = 'reader';
    state.book = bookId;
    state.chapter = safeCh;
    state.expandedBookId = bookId;
    state.highlightJumpVerse = targetVerse ? Number(targetVerse) : null;
    state.selectedVerse = targetVerse ? Number(targetVerse) : null;
    state.verseCompareOpen = false;
    state.verseCompareText = null;
    state.verseNoteOpen = false;

    Storage.setLastLocation({ view: 'reader', book: bookId, chapter: safeCh });
    if (pushHash) {
      const hash = targetVerse ? `#${bookId}/${safeCh}/${targetVerse}` : `#${bookId}/${safeCh}`;
      if (window.location.hash !== hash) {
        history.replaceState(null, '', hash);
      }
    }

    if (window.innerWidth <= 960) {
      el.appShell.classList.add('sidebar-collapsed');
    }

    updateLocationPill();
    renderSidebar();
    syncMobileNav();
    await renderReader();
  }

  async function goHome() {
    Audio.stop();
    state.view = 'home';
    state.selectedVerse = null;
    Storage.setLastLocation({ view: 'home' });
    history.replaceState(null, '', '#home');
    updateLocationPill();
    renderSidebar();
    syncMobileNav();
    await renderHome();
    el.mainCanvas.scrollTop = 0;
  }

  function getActiveCanonBooks() {
    return settings().canonMode === '66'
      ? CB.BOOKS.filter(b => !b.deuterocanon)
      : CB.BOOKS;
  }

  function stepChapter(delta) {
    const trans = settings().translation;
    const activeBooks = getActiveCanonBooks();
    const currentIdx = activeBooks.findIndex(b => b.id === state.book);
    const maxCh = getEffectiveChapterCount(trans, state.book);

    if (delta > 0) {
      if (state.chapter < maxCh) {
        openChapter(state.book, state.chapter + 1);
      } else if (currentIdx >= 0 && currentIdx < activeBooks.length - 1) {
        openChapter(activeBooks[currentIdx + 1].id, 1);
      }
    } else if (delta < 0) {
      if (state.chapter > 1) {
        openChapter(state.book, state.chapter - 1);
      } else if (currentIdx > 0) {
        const prevBook = activeBooks[currentIdx - 1];
        openChapter(prevBook.id, getEffectiveChapterCount(trans, prevBook.id));
      }
    }
  }

  function openRandomChapter() {
    const trans = settings().translation;
    const activeBooks = getActiveCanonBooks();
    const b = activeBooks[Math.floor(Math.random() * activeBooks.length)];
    const maxCh = getEffectiveChapterCount(trans, b.id);
    const ch = 1 + Math.floor(Math.random() * maxCh);
    openChapter(b.id, ch);
  }

  // ---------- HOME VIEW ----------
  async function renderHome() {
    const trans = settings().translation;
    const canonMode = settings().canonMode || '73';
    const is66 = canonMode === '66';
    const transInfo = CB.TRANSLATIONS[trans];
    const progress = Storage.getProgressStats(trans, canonMode);
    const last = Storage.getState().lastLocation;
    const lastBookId = last.book || 'JOH';
    const lastBookName = CB.getBookDisplayName(lastBookId, trans);
    const lastCh = Math.min(last.chapter || 1, getEffectiveChapterCount(trans, lastBookId));

    // Deterministic Daily Verse + shuffle offset
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);
    const dvIdx = (dayOfYear + state.dailyVerseOffset) % CB.DAILY_VERSES.length;
    const dv = CB.DAILY_VERSES[dvIdx];

    const dvSource = resolveReadingSource(trans, dv.book, dv.ch);
    const dvTrans = dvSource.effectiveTrans;
    const isDvVulgate = CB.isVulgatePsalms(dvTrans);
    const dvCh = (isDvVulgate && dv.draCh) ? dv.draCh : dv.ch;
    const dvV = (isDvVulgate && dv.draV) ? dv.draV : dv.v;

    let dvText = 'Loading daily verse…';
    try {
      const bookData = await Loader.loadBook(dvTrans, dv.book);
      const chVerses = bookData[String(dvCh)] || [];
      const found = chVerses.find(([vn]) => vn === dvV) || chVerses[0];
      if (found) dvText = found[1];
    } catch {
      dvText = '“In the beginning was the Word, and the Word was with God, and the Word was God.”';
    }

    const dvRefLabel = `${CB.getBookDisplayName(dv.book, trans)} ${dvCh}:${dvV}`;
    const totalPct = progress.totalCh ? ((progress.readCh / progress.totalCh) * 100).toFixed(1) : '0.0';
    const otPct = progress.otTotal ? Math.round((progress.otRead / progress.otTotal) * 100) : 0;
    const dcPct = progress.dcTotal ? Math.round((progress.dcRead / progress.dcTotal) * 100) : 0;
    const ntPct = progress.ntTotal ? Math.round((progress.ntRead / progress.ntTotal) * 100) : 0;

    const bmCount = Storage.getBookmarks().length;
    const hlCount = Storage.getHighlights().length;
    const noteCount = Storage.getNotes().length;

    const deuteroBooks = CB.BOOKS.filter(b => b.deuterocanon || b.deuterocanonAdditions);

    // Quick language bar pills filtered by region tab on Home
    const regionTabs = [
      { id: 'ALL', label: 'All 35' },
      { id: 'philippine', label: 'Philippines (5)' },
      { id: 'asia', label: 'Asia & Middle East (11)' },
      { id: 'westeurope', label: 'W. Europe & Latin (11)' },
      { id: 'nordeast', label: 'Nordic & E. Europe (8)' }
    ];
    const visibleQuickIds = CB.TRANSLATION_ORDER.filter(id =>
      state.homeLangRegion === 'ALL' || CB.TRANSLATIONS[id].group === state.homeLangRegion
    );

    const treasuryHtml = state.homeTreasuryTab === 'treasury'
      ? `<div class="treasury-grid">
          ${CB.TREASURY.map(group => `
            <div class="treasury-col">
              <h3 class="treasury-col-title">${escHtml(group.category)}</h3>
              ${group.items.map(item => {
                const targetCh = (CB.isVulgatePsalms(trans) && item.draCh) ? item.draCh : item.ch;
                return `
                  <button class="passage-link" data-jump-book="${item.book}" data-jump-ch="${targetCh}" data-jump-v="${item.v}">
                    <span class="passage-link-title">${escHtml(item.title)}</span>
                    <span class="passage-link-ref">${escHtml(item.ref)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>`
      : `<div class="rosary-grid">
          ${CB.ROSARY.map(set => `
            <div class="treasury-col">
              <h3 class="treasury-col-title">
                ${escHtml(set.set)}
                <span class="rosary-days">${escHtml(set.days)}</span>
              </h3>
              ${set.mysteries.map(m => `
                <button class="passage-link" data-jump-book="${m.book}" data-jump-ch="${m.ch}" data-jump-v="${m.v}">
                  <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                    <span class="mystery-num">${m.num}</span>
                    <span class="passage-link-title">${escHtml(m.title)}</span>
                  </span>
                  <span class="passage-link-ref">${escHtml(m.ref)}</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
        </div>`;

    const manifestStats = CB.MANIFEST[trans];

    el.mainCanvas.innerHTML = `
      <div class="home-container">
        <section class="hero-card">
          <div class="hero-kicker">${escHtml(t('heroKicker'))}</div>
          <h1 class="hero-title">${escHtml(t('heroTitle'))}</h1>
          <p class="hero-subtitle">${escHtml(t('heroSubtitle'))}</p>

          <div class="home-lang-regions" role="tablist" aria-label="Language Regions">
            ${regionTabs.map(rt => `
              <button class="region-tab-btn ${state.homeLangRegion === rt.id ? 'active' : ''}" data-home-region="${rt.id}">${escHtml(rt.label)}</button>
            `).join('')}
          </div>

          <div class="quick-lang-strip" aria-label="Choose Language">
            ${visibleQuickIds.map(id => {
              const tr = CB.TRANSLATIONS[id];
              return `<button class="quick-lang-chip ${trans === id ? 'active' : ''}" data-select-trans="${id}">${escHtml(tr.langLabel)}</button>`;
            }).join('')}
          </div>

          <div class="hero-stats">
            <span class="stat-chip"><strong>33</strong> Languages · <strong>35</strong> Editions</span>
            <span class="stat-chip"><strong>${is66 ? '66' : '73'}</strong> Books Active (${is66 ? 'Standard' : '+ Deuterocanon'})</span>
            <span class="stat-chip"><strong>${manifestStats.totalVerses.toLocaleString()}</strong> Native Verses</span>
            <span class="stat-chip">Active: <strong>${escHtml(transInfo.name)}</strong></span>
          </div>

          <div class="hero-actions">
            <button class="btn-primary" id="btnHomeContinue" data-jump-book="${lastBookId}" data-jump-ch="${lastCh}">
              ${escHtml(t('continueReading'))} · ${escHtml(lastBookName)} ${lastCh} →
            </button>
            <button class="btn-secondary" data-jump-book="GEN" data-jump-ch="1">${escHtml(t('beginGenesis'))}</button>
            <button class="btn-secondary" id="btnHomeRandom">${escHtml(t('randomChapter'))}</button>
            <button class="btn-secondary" id="btnHomeInstallMobile">📱 Android & iPhone App</button>
          </div>
        </section>

        <div class="home-grid-2">
          <section class="card">
            <div class="card-kicker">
              <span>${escHtml(t('dailyMeditation'))}</span>
              <button id="btnNextDailyVerse" class="book-intro-toggle" style="text-decoration:none;font-weight:700;color:var(--accent-crimson);">${escHtml(t('anotherVerse'))}</button>
            </div>
            <blockquote class="daily-verse-text" ${CB.isRtl(dvTrans) ? 'dir="rtl"' : ''}>“${escHtml(dvText)}”</blockquote>
            <div class="daily-verse-meta">
              <div>
                <div class="daily-verse-ref">${escHtml(dvRefLabel)} (${escHtml(CB.TRANSLATIONS[dvTrans].short)})</div>
                <div class="daily-verse-theme">${escHtml(dv.note)}</div>
              </div>
              <button class="btn-secondary" style="padding:7px 14px;font-size:12.5px;" data-jump-book="${dv.book}" data-jump-ch="${dvCh}" data-jump-v="${dvV}">
                ${escHtml(t('readInContext'))}
              </button>
            </div>
          </section>

          <section class="card">
            <div class="card-kicker">
              <span>${escHtml(t('journeyTitle'))}</span>
              <span>${totalPct}%</span>
            </div>
            <div class="progress-grid">
              <div>
                <div class="progress-row-label"><span>${escHtml(t('oldTestament'))} (${is66 ? '39' : '46'})</span><span>${progress.otRead} / ${progress.otTotal} ch.</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${otPct}%"></div></div>
              </div>
              ${!is66 ? `
              <div>
                <div class="progress-row-label"><span>${escHtml(t('deuteroBooks'))} (7)</span><span>${progress.dcRead} / ${progress.dcTotal} ch.</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${dcPct}%"></div></div>
              </div>
              ` : ''}
              <div>
                <div class="progress-row-label"><span>${escHtml(t('newTestament'))} (27)</span><span>${progress.ntRead} / ${progress.ntTotal} ch.</span></div>
                <div class="progress-track"><div class="progress-fill" style="width:${ntPct}%"></div></div>
              </div>
            </div>
            <div class="study-mini-counts">
              <button class="mini-stat-btn" data-open-drawer-tab="bookmarks">
                <span class="mini-stat-val">${bmCount}</span>
                <span class="mini-stat-lbl">${escHtml(t('bookmarks'))}</span>
              </button>
              <button class="mini-stat-btn" data-open-drawer-tab="highlights">
                <span class="mini-stat-val">${hlCount}</span>
                <span class="mini-stat-lbl">${escHtml(t('highlights'))}</span>
              </button>
              <button class="mini-stat-btn" data-open-drawer-tab="notes">
                <span class="mini-stat-val">${noteCount}</span>
                <span class="mini-stat-lbl">${escHtml(t('notes'))}</span>
              </button>
            </div>
          </section>
        </div>

        <section class="home-section">
          <div class="home-section-head">
            <div>
              <h2 class="home-section-title">${escHtml(t('treasuryTitle'))}</h2>
              <p class="home-section-desc">${escHtml(t('treasuryDesc'))}</p>
            </div>
            <div class="pill-tabs">
              <button class="pill-tab ${state.homeTreasuryTab === 'treasury' ? 'active' : ''}" data-home-tab="treasury">${escHtml(t('tabPrayers'))}</button>
              <button class="pill-tab ${state.homeTreasuryTab === 'rosary' ? 'active' : ''}" data-home-tab="rosary">${escHtml(t('tabRosary'))}</button>
            </div>
          </div>
          ${treasuryHtml}
        </section>

        ${!is66 ? `
        <section class="home-section">
          <div class="home-section-head">
            <div>
              <h2 class="home-section-title">${escHtml(t('deuteroTitle'))}</h2>
              <p class="home-section-desc">${escHtml(t('deuteroDesc'))}</p>
            </div>
            <button class="btn-secondary" style="padding:7px 14px;font-size:12px;" data-canon-mode="66">Switch to 66-Book Canon</button>
          </div>
          <div class="deutero-grid">
            ${deuteroBooks.map(b => {
              const name = CB.getBookDisplayName(b.id, trans);
              const chCount = getEffectiveChapterCount(trans, b.id);
              return `
                <button class="deutero-card" data-jump-book="${b.id}" data-jump-ch="1">
                  <div class="deutero-card-top">
                    <span class="deutero-card-name">${escHtml(name)}</span>
                    <span class="deutero-card-ch">${chCount} ch.</span>
                  </div>
                  <p class="deutero-card-intro">${escHtml(b.intro)}</p>
                </button>
              `;
            }).join('')}
          </div>
        </section>
        ` : `
        <div class="book-intro-box" style="margin-top:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <span>Viewing the <strong>66-Book Standard Canon</strong> (39 Old Testament + 27 New Testament).</span>
          <button class="vab-btn" data-canon-mode="73">Show 73-Book Canon (+ Deuterocanon / Apocrypha)</button>
        </div>
        `}

        <p class="colophon">
          The Holy Bible · 33 Languages · 35 Complete Offline Editions (1,139,519 verses) · Supports both 66-Book Standard & 73-Book Full Canons · Web, Android & iPhone.
        </p>
      </div>
    `;
  }

  // ---------- SACRED TEXT READER VIEW ----------
  async function renderReader() {
    const s = settings();
    const trans = s.translation;
    const resolved = resolveReadingSource(trans, state.book, state.chapter);
    const activeTrans = resolved.effectiveTrans;
    state.activeReadingTrans = activeTrans;

    let otherTrans = s.parallelTranslation || (trans === 'webc' ? 'tgl' : 'webc');
    if (otherTrans === trans) {
      otherTrans = trans === 'webc' ? 'dra' : 'webc';
    }

    const bookMeta = CB.BOOK_BY_ID[state.book];
    const displayName = CB.getBookDisplayName(state.book, trans);
    const engName = bookMeta.name;
    const altName = displayName !== engName
      ? `${engName}${bookMeta.draName !== engName ? ` · ${bookMeta.draName}` : ''}`
      : (trans === 'webc' && bookMeta.draName !== engName ? `Douay-Rheims: ${bookMeta.draName}` : '');
    const chCount = getEffectiveChapterCount(trans, state.book);

    el.mainCanvas.innerHTML = `<div class="reader-outer"><div class="reader-sheet"><div class="empty-state">Opening ${escHtml(displayName)} ${state.chapter}…</div></div></div>`;

    let bookData;
    try {
      bookData = await Loader.loadBook(activeTrans, state.book);
    } catch {
      el.mainCanvas.innerHTML = `<div class="reader-outer"><div class="reader-sheet"><div class="empty-state">Could not load ${escHtml(displayName)}. Please check the data folder.</div></div></div>`;
      return;
    }

    const verses = bookData[String(state.chapter)] || [];
    state.currentVerses = verses;

    // Parallel data if enabled (supports ANY two languages/translations!)
    let parallelVerses = [];
    let parallelChNum = state.chapter;
    let parallelEffectiveTrans = otherTrans;
    let parallelNotice = '';
    if (s.parallel) {
      const pResolved = resolveReadingSource(otherTrans, state.book, state.chapter);
      parallelEffectiveTrans = pResolved.effectiveTrans;
      try {
        if (state.book === 'PSA') {
          const map = CB.getPsalmMapping(state.chapter, activeTrans, parallelEffectiveTrans);
          parallelChNum = map.parallelChapter;
          if (!map.same) {
            parallelNotice = `Psalm numbering aligned automatically: ${CB.TRANSLATIONS[activeTrans].short} Psalm ${state.chapter} corresponds to ${CB.TRANSLATIONS[parallelEffectiveTrans].short} ${map.otherLabel}.`;
          }
        } else if (state.book === 'EST') {
          const otherMax = Loader.getChapterCount(parallelEffectiveTrans, 'EST');
          if (state.chapter > otherMax) {
            parallelChNum = null;
            parallelNotice = `Vulgate editions (DRB, Latin, French) place the Deuterocanonical additions to Esther in Chapters 11–16, while modern editions include them in Chapters 1–10.`;
          }
        }
        const otherBookData = await Loader.loadBook(parallelEffectiveTrans, state.book);
        parallelVerses = parallelChNum ? (otherBookData[String(parallelChNum)] || []) : [];
      } catch {
        parallelVerses = [];
      }
    }
    state.currentParallelVerses = parallelVerses;

    // Deuterocanonical / Apocryphal fallback banner when reading a DC book from a 66-book regional edition
    let dcFallbackBanner = '';
    if (resolved.isFallback) {
      const c73Ids = CB.TRANSLATION_ORDER.filter(id => CB.TRANSLATIONS[id].hasDeuterocanon);
      const reasonPrefix = resolved.reason === 'chapter'
        ? `Chapters 13–14 of Daniel (Susanna & Bel and the Dragon) are Greek Deuterocanonical / Apocryphal additions. Displaying below in`
        : t('dcFallbackNote');
      dcFallbackBanner = `
        <div class="dc-fallback-banner">
          <div>
            <strong>✠ Deuterocanonical / Apocryphal Scripture:</strong>
            ${escHtml(reasonPrefix)} <strong>${escHtml(CB.TRANSLATIONS[activeTrans].name)}</strong>:
          </div>
          <div class="dc-fallback-pills">
            ${c73Ids.map(id => `
              <button class="dc-fb-btn ${activeTrans === id ? 'active' : ''}" data-dc-fallback="${id}">
                ${escHtml(CB.TRANSLATIONS[id].langLabel)} (${CB.TRANSLATIONS[id].short})
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Psalm dual badge
    let psalmBadge = '';
    if (state.book === 'PSA') {
      const map = CB.getPsalmMapping(state.chapter, activeTrans);
      psalmBadge = `<span class="psalm-dual-badge">${escHtml(map.otherLabel)}</span>`;
    }

    const testLabel = bookMeta.testament === 'OT' ? t('oldTestament') : t('newTestament');
    const dcLabel = bookMeta.deuterocanon ? ' · Deuterocanon' : (bookMeta.deuterocanonAdditions ? ' · DC+' : '');

    const showIntro = s.showBookIntro && state.chapter === 1;
    const introHtml = showIntro
      ? `<div class="book-intro-box">
          <div class="book-intro-head">
            <span>${escHtml(displayName)} · ${chCount} ${chCount === 1 ? 'Ch.' : 'Ch.'} · ${Loader.getVerseCount(activeTrans, state.book).toLocaleString()} Verses</span>
            <button class="book-intro-toggle" id="btnHideIntro">Hide Intro</button>
          </div>
          <div>${escHtml(bookMeta.intro)}</div>
        </div>`
      : '';

    let stripHtml = '';
    if (chCount > 1) {
      stripHtml = `<div class="chapter-strip" id="chapterStrip" aria-label="Chapters of ${escHtml(displayName)}">`;
      for (let c = 1; c <= chCount; c++) {
        const isRead = Storage.isChapterRead(state.book, c);
        stripHtml += `<button class="ch-strip-pill ${c === state.chapter ? 'active' : ''} ${isRead ? 'read' : ''}" data-open-book="${state.book}" data-open-ch="${c}">${c}</button>`;
      }
      stripHtml += `</div>`;
    }

    let bodyHtml = '';
    if (s.parallel) {
      bodyHtml = renderParallelBody(verses, parallelVerses, activeTrans, parallelEffectiveTrans, parallelChNum, parallelNotice, trans, otherTrans);
    } else if (s.readingMode === 'paragraph') {
      bodyHtml = renderParagraphBody(verses);
    } else {
      bodyHtml = renderVerseByVerseBody(verses);
    }

    const isFirstChapter = bookMeta.index === 0 && state.chapter === 1;
    const isLastChapter = bookMeta.index === CB.BOOKS.length - 1 && state.chapter === chCount;
    const prevLabel = state.chapter > 1
      ? `${displayName} ${state.chapter - 1}`
      : (bookMeta.index > 0 ? `${CB.getBookDisplayName(CB.BOOKS[bookMeta.index - 1].id, trans)} ${getEffectiveChapterCount(trans, CB.BOOKS[bookMeta.index - 1].id)}` : '');
    const nextLabel = state.chapter < chCount
      ? `${displayName} ${state.chapter + 1}`
      : (bookMeta.index < CB.BOOKS.length - 1 ? `${CB.getBookDisplayName(CB.BOOKS[bookMeta.index + 1].id, trans)} 1` : '');

    const chapterIsRead = Storage.isChapterRead(state.book, state.chapter);
    const chHeading = state.book === 'PSA' ? `${t('psalmWord')} ${state.chapter}` : `${t('chapterWord')} ${state.chapter}`;

    el.mainCanvas.innerHTML = `
      <div class="reader-outer">
        <article class="reader-sheet ${s.parallel ? 'parallel-sheet' : ''}">
          <header class="reader-header">
            <div class="reader-kicker">${escHtml(testLabel)} · ${escHtml(bookMeta.section)}${escHtml(dcLabel)}</div>
            <h1 class="reader-book-title">${escHtml(displayName)}</h1>
            ${altName ? `<div class="reader-alt-title">${escHtml(altName)}</div>` : ''}
            <div class="reader-chapter-row">
              <span class="chapter-title-pill">${escHtml(chHeading)}</span>
              ${psalmBadge}
              <span class="stat-chip" style="font-size:11px;padding:3px 9px;">${escHtml(CB.TRANSLATIONS[activeTrans].langLabel)} · ${escHtml(CB.TRANSLATIONS[activeTrans].short)}</span>
            </div>
            <div class="ornament-divider" aria-hidden="true">✠</div>
          </header>

          ${dcFallbackBanner}
          ${introHtml}
          ${stripHtml}

          <div id="scriptureBody">${bodyHtml}</div>

          <footer class="reader-footer">
            <button class="chapter-nav-btn" id="btnPrevChapter" ${isFirstChapter ? 'disabled' : ''}>
              ← ${isFirstChapter ? 'Beginning' : escHtml(prevLabel)}
            </button>

            <button class="mark-read-btn ${chapterIsRead ? 'is-read' : ''}" id="btnMarkRead">
              ${chapterIsRead ? escHtml(t('chapterDone')) : escHtml(t('markRead'))}
            </button>

            <button class="chapter-nav-btn" id="btnNextChapter" ${isLastChapter ? 'disabled' : ''}>
              ${isLastChapter ? 'End' : escHtml(nextLabel)} →
            </button>
          </footer>

          <p class="colophon">
            ${escHtml(CB.TRANSLATIONS[activeTrans].name)} · ${verses.length} verses · Click any verse to highlight, bookmark, compare languages, add a note, or listen aloud.
          </p>
        </article>
      </div>
    `;

    const activeStripPill = el.mainCanvas.querySelector('.ch-strip-pill.active');
    if (activeStripPill) {
      activeStripPill.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
    }

    if (state.highlightJumpVerse) {
      const targetEl = el.mainCanvas.querySelector(`[data-verse="${state.highlightJumpVerse}"]`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('jump-pulse');
      } else {
        el.mainCanvas.scrollTop = 0;
      }
      state.highlightJumpVerse = null;
    } else {
      el.mainCanvas.scrollTop = 0;
    }
  }

  function renderVerseActionBar(vNum) {
    const trans = settings().translation;
    let compareTrans = settings().parallelTranslation || (trans === 'webc' ? 'tgl' : 'webc');
    if (compareTrans === state.activeReadingTrans) {
      compareTrans = state.activeReadingTrans === 'webc' ? 'dra' : 'webc';
    }
    const ref = `${CB.getBookDisplayName(state.book, trans)} ${state.chapter}:${vNum}`;
    const isBm = Storage.isBookmarked(state.book, state.chapter, vNum);
    const hl = Storage.getHighlight(state.book, state.chapter, vNum);
    const hlColor = hl ? hl.color : '';
    const noteObj = Storage.getNote(state.book, state.chapter, vNum);

    let compareHtml = '';
    if (state.verseCompareOpen) {
      const cmpRtl = CB.isRtl(compareTrans) ? 'dir="rtl"' : '';
      compareHtml = `
        <div class="vab-compare-box">
          <div class="vab-compare-head">
            <span class="vab-compare-label">Compare Translation</span>
            <select id="vabCompareSelect" class="parallel-select" aria-label="Choose comparison language">
              ${buildTranslationSelectOptions(compareTrans)}
            </select>
          </div>
          <div class="vab-compare-text" ${cmpRtl}>${state.verseCompareText ? escHtml(state.verseCompareText) : '<em>Loading comparison…</em>'}</div>
        </div>
      `;
    }

    let noteHtml = '';
    if (state.verseNoteOpen) {
      noteHtml = `
        <div class="vab-note-editor">
          <textarea id="vabNoteInput" class="vab-note-textarea" placeholder="Write your reflection, Lectio Divina meditation, or study note for ${escHtml(ref)}…">${escHtml(noteObj ? noteObj.note : '')}</textarea>
          <div class="vab-note-footer">
            ${noteObj ? `<button class="vab-btn" data-vab-action="delete-note">Delete Note</button>` : ''}
            <button class="vab-btn" data-vab-action="cancel-note">Cancel</button>
            <button class="vab-btn active" data-vab-action="save-note">Save Note</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="verse-action-bar" id="verseActionBar" data-vab-verse="${vNum}">
        <div class="vab-top">
          <span class="vab-ref">${escHtml(ref)}</span>
          <div class="vab-actions">
            <div class="hl-swatches" title="Highlight Verse">
              ${['gold', 'rose', 'sage', 'azure', 'amber'].map(c =>
                `<button class="swatch sw-${c} ${hlColor === c ? 'active' : ''}" data-vab-hl="${c}" title="Highlight ${c}" aria-label="Highlight ${c}"></button>`
              ).join('')}
              ${hlColor ? `<button class="swatch sw-clear" data-vab-hl="" title="Remove Highlight" aria-label="Remove highlight">×</button>` : ''}
            </div>
            <button class="vab-btn ${isBm ? 'active' : ''}" data-vab-action="bookmark">${isBm ? '★ Bookmarked' : '☆ Bookmark'}</button>
            <button class="vab-btn ${noteObj || state.verseNoteOpen ? 'active' : ''}" data-vab-action="note">${noteObj ? '✎ Edit Note' : '✎ Note'}</button>
            <button class="vab-btn ${state.verseCompareOpen ? 'active' : ''}" data-vab-action="compare">⇄ Compare (${CB.TRANSLATIONS[compareTrans].short})</button>
            <button class="vab-btn" data-vab-action="copy">⎘ Copy</button>
            <button class="vab-btn" data-vab-action="listen">▶ Listen</button>
            <button class="vab-btn" data-vab-action="close" title="Close">✕</button>
          </div>
        </div>
        ${compareHtml}
        ${noteHtml}
      </div>
    `;
  }

  function renderVerseByVerseBody(verses) {
    const rtlAttr = CB.isRtl(state.activeReadingTrans) ? 'dir="rtl"' : '';
    let html = `<div class="verses-container" ${rtlAttr}>`;
    for (const [vNum, vText] of verses) {
      const hl = Storage.getHighlight(state.book, state.chapter, vNum);
      const isBm = Storage.isBookmarked(state.book, state.chapter, vNum);
      const noteObj = Storage.getNote(state.book, state.chapter, vNum);
      const isSelected = state.selectedVerse === vNum;
      const isSpeaking = state.speakingVerse === vNum;

      html += `
        <div class="verse-item ${isSelected ? 'selected' : ''} ${isSpeaking ? 'speaking' : ''}"
             data-verse="${vNum}"
             ${hl ? `data-hl="${hl.color}"` : ''}>
          <span class="verse-num">${vNum}</span>
          <span class="verse-text">${escHtml(vText)}</span>
          ${(isBm || noteObj) ? `
            <span class="verse-markers">
              ${isBm ? '<span class="verse-marker-tag" title="Bookmarked">★</span>' : ''}
              ${noteObj ? '<span class="verse-marker-tag" title="Has Study Note">✎</span>' : ''}
            </span>
          ` : ''}
          ${noteObj && !isSelected ? `<div class="verse-note-preview"><strong>Note:</strong> ${escHtml(noteObj.note)}</div>` : ''}
        </div>
      `;
      if (isSelected) {
        html += renderVerseActionBar(vNum);
      }
    }
    html += `</div>`;
    return html;
  }

  function renderParagraphBody(verses) {
    const isRtl = CB.isRtl(state.activeReadingTrans);
    const chunkSize = 5;
    let html = `<div class="verses-container paragraph-mode" ${isRtl ? 'dir="rtl"' : ''}>`;
    for (let i = 0; i < verses.length; i += chunkSize) {
      const chunk = verses.slice(i, i + chunkSize);
      let selectedInChunk = null;
      html += `<p style="margin:0 0 1.05em;">`;
      chunk.forEach(([vNum, vText], idxInChunk) => {
        const hl = Storage.getHighlight(state.book, state.chapter, vNum);
        const isBm = Storage.isBookmarked(state.book, state.chapter, vNum);
        const noteObj = Storage.getNote(state.book, state.chapter, vNum);
        const isSelected = state.selectedVerse === vNum;
        const isSpeaking = state.speakingVerse === vNum;
        if (isSelected) selectedInChunk = vNum;

        let renderedText = escHtml(vText);
        // Skip Latin drop-cap on RTL cursive scripts (Arabic / Farsi) so joined letters never break
        if (!isRtl && i === 0 && idxInChunk === 0 && vText.length > 1) {
          const firstLetterMatch = vText.match(/^([“"'«\[]*)(\p{L})(.*)$/su);
          if (firstLetterMatch) {
            renderedText = `<span class="drop-cap">${escHtml(firstLetterMatch[2])}</span>${escHtml(firstLetterMatch[1])}${escHtml(firstLetterMatch[3])}`;
          }
        }

        html += `<span class="paragraph-verse ${isSelected ? 'selected' : ''} ${isSpeaking ? 'speaking' : ''}" data-verse="${vNum}" ${hl ? `data-hl="${hl.color}"` : ''}>${(isRtl || !(i === 0 && idxInChunk === 0)) ? `<sup class="sup-vnum">${vNum}</sup>` : ''}${renderedText}${isBm ? '<span class="verse-marker-tag"> ★</span>' : ''}${noteObj ? '<span class="verse-marker-tag"> ✎</span>' : ''}</span> `;
      });
      html += `</p>`;
      if (selectedInChunk != null) {
        html += renderVerseActionBar(selectedInChunk);
      }
    }
    html += `</div>`;
    return html;
  }

  function renderParallelBody(leftVerses, rightVerses, leftEffective, rightEffective, rightChNum, notice, leftSelected, rightSelected) {
    const leftMap = new Map(leftVerses.map(([v, t]) => [v, t]));
    const rightMap = new Map(rightVerses.map(([v, t]) => [v, t]));
    const allNums = [...new Set([...leftMap.keys(), ...rightMap.keys()])].sort((a, b) => a - b);

    const leftChLbl = state.book === 'PSA' ? `Ps ${state.chapter}` : `Ch. ${state.chapter}`;
    const rightChLbl = rightChNum ? (state.book === 'PSA' ? `Ps ${rightChNum}` : `Ch. ${rightChNum}`) : '—';

    let html = notice ? `<div class="parallel-notice">${escHtml(notice)}</div>` : '';
    html += `
      <div class="parallel-header-grid">
        <div class="parallel-col-head">
          <select id="parallelLeftSelect" class="parallel-select" aria-label="Left Column Language">
            ${buildTranslationSelectOptions(leftSelected)}
          </select>
          <span class="parallel-col-sub">${escHtml(leftChLbl)}${leftEffective !== leftSelected ? ` (${CB.TRANSLATIONS[leftEffective].short})` : ''}</span>
        </div>
        <div class="parallel-col-head">
          <select id="parallelRightSelect" class="parallel-select" aria-label="Right Column Language">
            ${buildTranslationSelectOptions(rightSelected)}
          </select>
          <span class="parallel-col-sub">${escHtml(rightChLbl)}${rightEffective !== rightSelected ? ` (${CB.TRANSLATIONS[rightEffective].short})` : ''}</span>
        </div>
      </div>
    `;

    const leftRtl = CB.isRtl(leftEffective) ? 'dir="rtl"' : '';
    const rightRtl = CB.isRtl(rightEffective) ? 'dir="rtl"' : '';

    for (const vNum of allNums) {
      const lt = leftMap.get(vNum);
      const rt = rightMap.get(vNum);
      html += `
        <div class="parallel-row" data-verse="${vNum}">
          <div class="parallel-cell" ${leftRtl}>
            <span class="parallel-vnum">${vNum}</span>
            ${lt ? escHtml(lt) : '<span class="parallel-empty">(Verse numbering differs in this recension)</span>'}
          </div>
          <div class="parallel-cell" ${rightRtl}>
            <span class="parallel-vnum">${vNum}</span>
            ${rt ? escHtml(rt) : '<span class="parallel-empty">(Verse numbering differs in this recension)</span>'}
          </div>
        </div>
      `;
    }
    return html;
  }

  function rerenderScriptureBodyOnly() {
    const bodyEl = document.getElementById('scriptureBody');
    if (!bodyEl || state.view !== 'reader') return;
    const s = settings();
    if (s.parallel) {
      renderReader();
      return;
    }
    bodyEl.innerHTML = s.readingMode === 'paragraph'
      ? renderParagraphBody(state.currentVerses)
      : renderVerseByVerseBody(state.currentVerses);
  }

  async function loadVerseComparison(vNum) {
    const activeTrans = state.activeReadingTrans;
    let compareTrans = settings().parallelTranslation || (activeTrans === 'webc' ? 'tgl' : 'webc');
    if (compareTrans === activeTrans) {
      compareTrans = activeTrans === 'webc' ? 'dra' : 'webc';
    }
    const resolved = resolveReadingSource(compareTrans, state.book, state.chapter);
    const targetTrans = resolved.effectiveTrans;

    let targetCh = state.chapter;
    if (state.book === 'PSA') {
      targetCh = CB.getPsalmMapping(state.chapter, activeTrans, targetTrans).parallelChapter;
    }
    try {
      const otherBook = await Loader.loadBook(targetTrans, state.book);
      const chArr = otherBook[String(targetCh)] || [];
      const found = chArr.find(([vn]) => vn === vNum);
      if (found) {
        const prefix = (state.book === 'PSA' && targetCh !== state.chapter ? `(Ps ${targetCh}:${vNum}) ` : '') +
          (resolved.isFallback ? `[${CB.TRANSLATIONS[targetTrans].short}] ` : '');
        state.verseCompareText = prefix + found[1];
      } else {
        state.verseCompareText = '(Corresponding verse number differs in this translation — toggle Parallel Mode above to compare the full chapter.)';
      }
    } catch {
      state.verseCompareText = 'Unable to load comparison text.';
    }
    rerenderScriptureBodyOnly();
  }

  // ---------- SEARCH MODAL ----------
  let searchDebounce = null;
  let lastParsedRef = null;

  function openSearchModal() {
    el.searchModal.classList.add('open');
    el.searchModalInput.placeholder = t('searchPlaceholder');
    if (state.view === 'reader') {
      el.scopeCurrentBook.style.display = 'inline-flex';
      el.scopeCurrentBook.textContent = CB.getBookDisplayName(state.book, settings().translation);
    } else {
      el.scopeCurrentBook.style.display = 'none';
      if (state.searchScope === 'CURRENT') state.searchScope = 'ALL';
    }
    updateScopeChips();
    setTimeout(() => {
      el.searchModalInput.focus();
      el.searchModalInput.select();
    }, 30);
    if (el.searchModalInput.value.trim()) {
      runSearchNow();
    }
  }

  function closeSearchModal() {
    el.searchModal.classList.remove('open');
  }

  function updateScopeChips() {
    el.searchScopes.querySelectorAll('.scope-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.scope === state.searchScope);
    });
  }

  function highlightMatches(text, terms) {
    let safe = escHtml(text);
    for (const term of terms) {
      if (!term) continue;
      const escapedRegex = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      safe = safe.replace(new RegExp(`(${escapedRegex})`, 'gi'), '<mark>$1</mark>');
    }
    return safe;
  }

  async function runSearchNow() {
    const q = el.searchModalInput.value.trim();
    const trans = settings().translation;
    state.searchQuery = q;
    lastParsedRef = Search.parseReference(q, trans);

    if (!q) {
      el.searchResultsBody.innerHTML = `
        <div class="empty-state">
          Type a citation in <strong>any language</strong>—like <strong>Juan 3:16</strong>, <strong>Mga Awit 23</strong>, <strong>Ding Salmo 23</strong>, <strong>Dagiti Salmo 23</strong>, <strong>Sirach 2:1</strong>, or <strong>Tobit 12:8</strong>—or search keywords across <strong>${escHtml(CB.TRANSLATIONS[trans].name)}</strong> offline.
        </div>
      `;
      return;
    }

    let refBannerHtml = '';
    if (lastParsedRef) {
      const bName = CB.getBookDisplayName(lastParsedRef.bookId, trans);
      const refStr = lastParsedRef.verse ? `${bName} ${lastParsedRef.chapter}:${lastParsedRef.verse}` : `${bName} ${lastParsedRef.chapter}`;
      refBannerHtml = `
        <button class="ref-jump-banner" data-jump-book="${lastParsedRef.bookId}" data-jump-ch="${lastParsedRef.chapter}" ${lastParsedRef.verse ? `data-jump-v="${lastParsedRef.verse}"` : ''}>
          <span>Jump directly to ${escHtml(refStr)} (${CB.TRANSLATIONS[trans].short})</span>
          <span>Enter ↵</span>
        </button>
      `;
    }

    if (q.length < 2) {
      el.searchResultsBody.innerHTML = refBannerHtml || `<div class="empty-state">Keep typing to search…</div>`;
      return;
    }

    // If searching Deuterocanon specifically while in a 66-book regional edition, search dcFallback transparently
    let searchTrans = trans;
    let dcSearchNote = '';
    if (state.searchScope === 'DC' && !CB.TRANSLATIONS[trans].hasDeuterocanon) {
      searchTrans = settings().dcFallback || 'webc';
      dcSearchNote = ` (searching Deuterocanon in ${CB.TRANSLATIONS[searchTrans].short})`;
    }

    el.searchResultsBody.innerHTML = refBannerHtml + `<div class="search-status">Searching ${escHtml(CB.TRANSLATIONS[searchTrans].name)}…</div>`;

    const t0 = performance.now();
    const effectiveScope = state.searchScope === 'CURRENT' ? state.book : state.searchScope;
    const { results, totalMatches, terms } = await Search.searchText(q, searchTrans, effectiveScope, 150);
    const ms = Math.max(1, Math.round(performance.now() - t0));

    if (el.searchModalInput.value.trim() !== q) return;

    if (!results.length) {
      el.searchResultsBody.innerHTML = refBannerHtml + `
        <div class="empty-state">
          No verses matched <strong>${escHtml(q)}</strong> in ${escHtml(CB.TRANSLATIONS[searchTrans].name)}.
          ${!lastParsedRef ? '<br/>Try another word, adjust scope, or switch languages from the top bar.' : ''}
        </div>
      `;
      return;
    }

    const statusLine = totalMatches > results.length
      ? `Showing first ${results.length} of ${totalMatches.toLocaleString()} matching verses in ${CB.TRANSLATIONS[searchTrans].short}${dcSearchNote} (${ms} ms)`
      : `${totalMatches.toLocaleString()} ${totalMatches === 1 ? 'verse' : 'verses'} found in ${CB.TRANSLATIONS[searchTrans].short}${dcSearchNote} (${ms} ms)`;

    const searchRtl = CB.isRtl(searchTrans) ? 'dir="rtl"' : '';
    const itemsHtml = results.map(r => `
      <button class="search-result-item" data-jump-book="${r.bookId}" data-jump-ch="${r.chapter}" data-jump-v="${r.verse}">
        <div class="search-result-ref">
          <span>${escHtml(CB.getBookDisplayName(r.bookId, trans))} ${r.chapter}:${r.verse}</span>
          ${r.deuterocanon ? '<span class="dc-pill">DC</span>' : ''}
        </div>
        <div class="search-result-text" ${searchRtl}>${highlightMatches(r.text, terms)}</div>
      </button>
    `).join('');

    el.searchResultsBody.innerHTML = refBannerHtml + `<div class="search-status">${statusLine}</div>` + itemsHtml;
  }

  // ---------- STUDY DRAWER ----------
  function openStudyDrawer(tab) {
    if (tab) state.drawerTab = tab;
    el.drawerBackdrop.classList.add('open');
    el.studyDrawer.classList.add('open');
    syncMobileNav();
    renderStudyDrawer();
  }

  function closeStudyDrawer() {
    el.drawerBackdrop.classList.remove('open');
    el.studyDrawer.classList.remove('open');
    syncMobileNav();
  }

  function renderStudyDrawer() {
    const trans = settings().translation;
    el.drawerTabs.querySelectorAll('.drawer-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === state.drawerTab);
    });

    if (state.drawerTab === 'bookmarks') {
      const list = Storage.getBookmarks();
      if (!list.length) {
        el.drawerBody.innerHTML = `<div class="empty-state">No bookmarks yet.<br/>Click any verse while reading to save your favorite passages here.</div>`;
        return;
      }
      el.drawerBody.innerHTML = list.map(bm => `
        <div class="drawer-item">
          <div class="drawer-item-top">
            <button class="drawer-item-ref" data-jump-book="${bm.book}" data-jump-ch="${bm.ch}" data-jump-v="${bm.v}">
              ★ ${escHtml(CB.getBookDisplayName(bm.book, trans))} ${bm.ch}:${bm.v} →
            </button>
            <button class="book-intro-toggle" data-del-bm="${bm.book}:${bm.ch}:${bm.v}">Remove</button>
          </div>
          <p class="drawer-item-quote">“${escHtml(bm.text)}”</p>
        </div>
      `).join('');
    } else if (state.drawerTab === 'highlights') {
      const list = Storage.getHighlights();
      if (!list.length) {
        el.drawerBody.innerHTML = `<div class="empty-state">No highlighted verses yet.<br/>Click any verse and choose from five liturgical highlight colors.</div>`;
        return;
      }
      el.drawerBody.innerHTML = list.map(hl => `
        <div class="drawer-item" style="border-left:4px solid var(--hl-${hl.color});">
          <div class="drawer-item-top">
            <button class="drawer-item-ref" data-jump-book="${hl.book}" data-jump-ch="${hl.ch}" data-jump-v="${hl.v}">
              ${escHtml(CB.getBookDisplayName(hl.book, trans))} ${hl.ch}:${hl.v} →
            </button>
            <button class="book-intro-toggle" data-del-hl="${hl.book}:${hl.ch}:${hl.v}">Clear</button>
          </div>
          <p class="drawer-item-quote">${escHtml(hl.text)}</p>
        </div>
      `).join('');
    } else if (state.drawerTab === 'notes') {
      const list = Storage.getNotes();
      if (!list.length) {
        el.drawerBody.innerHTML = `<div class="empty-state">No study notes yet.<br/>Click any verse and press <strong>✎ Note</strong> to journal your reflections or Lectio Divina thoughts.</div>`;
        return;
      }
      el.drawerBody.innerHTML = list.map(n => `
        <div class="drawer-item">
          <div class="drawer-item-top">
            <button class="drawer-item-ref" data-jump-book="${n.book}" data-jump-ch="${n.ch}" data-jump-v="${n.v}">
              ✎ ${escHtml(CB.getBookDisplayName(n.book, trans))} ${n.ch}:${n.v} →
            </button>
            <button class="book-intro-toggle" data-del-note="${n.book}:${n.ch}:${n.v}">Delete</button>
          </div>
          <p class="drawer-item-quote" style="font-size:13.5px;color:var(--ink-muted);">${escHtml(n.text)}</p>
          <div class="drawer-item-note">${escHtml(n.note)}</div>
        </div>
      `).join('');
    } else if (state.drawerTab === 'progress') {
      const canonMode = settings().canonMode || '73';
      const activeBooks = getActiveCanonBooks();
      const p = Storage.getProgressStats(trans, canonMode);
      const pct = p.totalCh ? ((p.readCh / p.totalCh) * 100).toFixed(1) : '0.0';
      let html = `
        <div class="drawer-item">
          <div class="progress-row-label">
            <strong>Complete ${canonMode}-Book Bible</strong>
            <strong>${p.readCh} / ${p.totalCh} (${pct}%)</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
      for (const b of activeBooks) {
        const bp = p.bookProgress[b.id];
        const bpPct = bp.total ? Math.round((bp.read / bp.total) * 100) : 0;
        html += `
          <button class="passage-link" style="margin-bottom:4px;border:1px solid var(--border-subtle);" data-jump-book="${b.id}" data-jump-ch="1">
            <span style="min-width:0;flex:1;">
              <span class="passage-link-title">${escHtml(CB.getBookDisplayName(b.id, trans))} ${b.deuterocanon ? '<span class="dc-pill">DC</span>' : ''}</span>
              <div class="progress-track" style="margin-top:5px;height:4px;"><div class="progress-fill" style="width:${bpPct}%"></div></div>
            </span>
            <span class="passage-link-ref">${bp.read}/${bp.total}</span>
          </button>
        `;
      }
      el.drawerBody.innerHTML = html;
    } else if (state.drawerTab === 'cloud') {
      const cs = CB.CloudSync ? CB.CloudSync.getStatus() : { available: false, connected: false };
      const st = Storage.getState();
      const bmCount = Object.keys(st.bookmarks || {}).length;
      const hlCount = Object.keys(st.highlights || {}).length;
      const noteCount = Object.keys(st.notes || {}).length;
      const chCount = Object.keys(st.readChapters || {}).length;
      const lastSyncLabel = cs.lastSyncedAt ? new Date(cs.lastSyncedAt).toLocaleString() : 'Not yet synced';

      if (!cs.available) {
        el.drawerBody.innerHTML = `
          <div class="cloud-sync-card">
            <div class="cloud-sync-title">☁️ Cloudflare D1 Cloud Sync</div>
            <p class="cloud-sync-desc">Cloud Sync is available when opened over your live Cloudflare Workers URL. Local bookmarks, highlights, notes, and reading progress stay safely stored on this device.</p>
          </div>
        `;
      } else if (cs.connected) {
        el.drawerBody.innerHTML = `
          <div class="cloud-sync-card">
            <div class="cloud-status-row">
              <span class="cloud-status-pill connected">● Connected to Cloudflare D1</span>
              <span class="cloud-status-meta">${cs.syncing ? 'Syncing…' : `Last synced: ${escHtml(lastSyncLabel)}`}</span>
            </div>
            <p class="cloud-sync-desc">Your bookmarks (${bmCount}), highlights (${hlCount}), notes (${noteCount}), and chapters read (${chCount}) sync automatically to Cloudflare D1. Use this Sync Code on Android, iPhone, or another PC:</p>
            <div class="cloud-code-box">
              <code id="cloudSyncCodeDisplay">${escHtml(cs.syncCode)}</code>
              <button class="vab-btn" id="btnCloudCopyCode">Copy Code</button>
            </div>
            ${cs.lastError ? `<div class="cloud-sync-error">${escHtml(cs.lastError)}</div>` : ''}
            <div class="cloud-btn-row">
              <button class="btn-primary" id="btnCloudPushNow" ${cs.syncing ? 'disabled' : ''}>Push to Cloud</button>
              <button class="btn-secondary" id="btnCloudPullNow" ${cs.syncing ? 'disabled' : ''}>Pull &amp; Merge</button>
            </div>
            <button class="vab-btn cloud-disconnect-btn" id="btnCloudDisconnect">Disconnect Sync on This Device</button>
          </div>
        `;
      } else {
        el.drawerBody.innerHTML = `
          <div class="cloud-sync-card">
            <div class="cloud-sync-title">☁️ Cloudflare D1 Cloud Sync</div>
            <p class="cloud-sync-desc">Migrate your study journal (<strong>${bmCount}</strong> bookmarks, <strong>${hlCount}</strong> highlights, <strong>${noteCount}</strong> notes, <strong>${chCount}</strong> chapters read) to <strong>Cloudflare D1</strong> to sync seamlessly across Desktop, Android, and iPhone.</p>
            ${cs.lastError ? `<div class="cloud-sync-error">${escHtml(cs.lastError)}</div>` : ''}
            <button class="btn-primary" id="btnCloudCreateSync" style="width:100%;justify-content:center;" ${cs.syncing ? 'disabled' : ''}>
              ${cs.syncing ? 'Migrating to Cloudflare…' : 'Enable Cloud Sync & Migrate Now'}
            </button>
          </div>
          <div class="cloud-sync-card" style="margin-top:12px;">
            <div class="cloud-sync-title">Already Have a Sync Code?</div>
            <p class="cloud-sync-desc">Enter your Sync Code from another device to pull and merge your bookmarks, highlights, notes, and reading progress:</p>
            <div class="cloud-input-row">
              <input id="cloudCodeInput" class="cloud-code-input" type="text" placeholder="BIBLE-XXXX-XXXX-XXXX" autocomplete="off" />
              <button class="btn-secondary" id="btnCloudConnectCode" ${cs.syncing ? 'disabled' : ''}>Connect</button>
            </div>
          </div>
        `;
      }
    }
  }

  // ---------- AUDIO CONTROLLER ----------
  const AUDIO_RATES = [0.85, 1.0, 1.15, 1.3];
  Audio.setListener(info => {
    if (info.error) {
      showToast(info.error);
    }
    state.speakingVerse = info.isPlaying ? info.currentVerse : null;
    el.btnAudioChapter.classList.toggle('active', info.isPlaying);
    el.audioBar.classList.toggle('open', info.isPlaying);
    el.audioDot.classList.toggle('paused', Boolean(info.isPaused));
    el.btnAudioPause.textContent = info.isPaused ? '▶' : '⏸';
    el.btnAudioRate.textContent = `${info.rate.toFixed(2).replace(/\.00$/, '.0')}×`;

    // Sync Voice Language dropdown options
    if (info.isPlaying && info.voiceList && info.voiceList.length) {
      const optSig = info.voiceList.map(o => o.id).join('|');
      if (el.audioVoiceSelect.dataset.sig !== optSig) {
        el.audioVoiceSelect.innerHTML = info.voiceList.map(o =>
          `<option value="${escHtml(o.id)}">${escHtml(o.label)}</option>`
        ).join('');
        el.audioVoiceSelect.dataset.sig = optSig;
      }
      if (info.voiceURI && el.audioVoiceSelect.value !== info.voiceURI) {
        el.audioVoiceSelect.value = info.voiceURI;
      }
      el.audioVoiceSelect.style.display = 'inline-block';
    } else {
      el.audioVoiceSelect.style.display = 'none';
    }

    if (info.isPlaying && info.currentVerse != null) {
      const bName = CB.getBookDisplayName(state.book, settings().translation);
      el.audioLabel.textContent = `${bName} ${state.chapter}:${info.currentVerse}`;
      el.mainCanvas.querySelectorAll('.speaking').forEach(node => node.classList.remove('speaking'));
      const activeNode = el.mainCanvas.querySelector(`[data-verse="${info.currentVerse}"]`);
      if (activeNode) {
        activeNode.classList.add('speaking');
        activeNode.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } else {
      el.mainCanvas.querySelectorAll('.speaking').forEach(node => node.classList.remove('speaking'));
    }
  });

  function startAudioFrom(verseNum = null) {
    if (!Audio.isSupported()) {
      showToast('Audio playback is not supported in this browser.');
      return;
    }
    if (state.view !== 'reader' || !state.currentVerses.length) {
      showToast('Open any chapter to listen aloud.');
      return;
    }
    Audio.playVerses(state.currentVerses, verseNum, state.activeReadingTrans);
  }

  // ---------- TRANSLATION / LANGUAGE SWITCH ----------
  function switchTranslation(newTrans) {
    if (!CB.TRANSLATIONS[newTrans] || settings().translation === newTrans) {
      el.langPopover.classList.remove('open');
      return;
    }
    const prevTrans = settings().translation;
    const prevEffective = state.activeReadingTrans || prevTrans;

    // Ensure parallel comparison stays a distinct second language
    const updates = { translation: newTrans };
    if (settings().parallelTranslation === newTrans) {
      updates.parallelTranslation = prevTrans !== newTrans ? prevTrans : (newTrans === 'webc' ? 'tgl' : 'webc');
    }
    Storage.updateSettings(updates);
    el.langPopover.classList.remove('open');
    applySettingsToDOM();

    if (state.view === 'reader') {
      const maxCh = getEffectiveChapterCount(newTrans, state.book);
      if (state.book === 'EST' && state.chapter > maxCh) {
        state.chapter = maxCh;
        showToast(`Esther in ${CB.TRANSLATIONS[newTrans].short} has ${maxCh} chapters.`);
      } else if (state.book === 'PSA') {
        const mapped = CB.getPsalmMapping(state.chapter, prevEffective, newTrans);
        if (!mapped.same) {
          state.chapter = mapped.parallelChapter;
          showToast(`Aligned Psalm numbering to ${CB.TRANSLATIONS[newTrans].short} Psalm ${state.chapter}.`);
        }
      }
      state.verseCompareOpen = false;
      state.verseCompareText = null;
      updateLocationPill();
      renderSidebar();
      renderReader();
    } else {
      updateLocationPill();
      renderSidebar();
      renderHome();
    }
    if (el.studyDrawer.classList.contains('open')) renderStudyDrawer();
    showToast(`Language: ${CB.TRANSLATIONS[newTrans].langLabel} (${CB.TRANSLATIONS[newTrans].short})`);
  }

  // ---------- FOCUS MODE ----------
  function setFocusMode(enabled) {
    state.focusMode = enabled;
    el.appShell.classList.toggle('focus-mode', enabled);
    if (enabled) {
      el.typographyPopover.classList.remove('open');
      el.langPopover.classList.remove('open');
      showToast('Sanctuary Focus Mode — press Esc or F to exit');
    }
  }

  // ---------- EVENT LISTENERS ----------
  el.btnToggleSidebar.addEventListener('click', () => {
    el.appShell.classList.toggle('sidebar-collapsed');
    syncMobileNav();
  });

  el.btnLocationPill.addEventListener('click', () => {
    el.appShell.classList.remove('sidebar-collapsed');
    state.expandedBookId = state.book;
    renderSidebar();
    const activeBookRow = el.bookList.querySelector('.book-row.active');
    if (activeBookRow) activeBookRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  el.btnGoHome.addEventListener('click', goHome);
  el.btnOpenSearch.addEventListener('click', openSearchModal);
  el.btnCloseSearch.addEventListener('click', closeSearchModal);
  el.searchModal.addEventListener('click', e => {
    if (e.target === el.searchModal) closeSearchModal();
  });

  // Language Picker Popover
  el.btnOpenLangPicker.addEventListener('click', e => {
    e.stopPropagation();
    el.typographyPopover.classList.remove('open');
    const willOpen = !el.langPopover.classList.contains('open');
    el.langPopover.classList.toggle('open', willOpen);
    if (willOpen) {
      state.langPickerFilter = '';
      renderLangPopover(false);
      const inp = document.getElementById('langPickerFilter');
      if (inp) setTimeout(() => inp.focus(), 20);
    }
  });
  el.langPopover.addEventListener('input', e => {
    if (e.target.id === 'langPickerFilter') {
      state.langPickerFilter = e.target.value;
      renderLangPopover(true);
    }
  });
  el.langPopover.addEventListener('click', e => {
    const opt = e.target.closest('[data-select-trans]');
    if (opt) switchTranslation(opt.dataset.selectTrans);
  });

  el.btnParallel.addEventListener('click', () => {
    const next = !settings().parallel;
    Storage.updateSettings({ parallel: next });
    applySettingsToDOM();
    if (state.view === 'reader') {
      renderReader();
    } else {
      showToast(next ? 'Parallel Mode enabled — open any chapter to compare two languages side-by-side' : 'Parallel Mode disabled');
    }
  });

  el.btnAudioChapter.addEventListener('click', () => {
    if (Audio.getState().isPlaying) {
      Audio.stop();
    } else {
      startAudioFrom(state.selectedVerse);
    }
  });

  el.btnAudioStop.addEventListener('click', () => Audio.stop());
  el.btnAudioPause.addEventListener('click', () => Audio.togglePause());
  el.btnAudioPrev.addEventListener('click', () => Audio.skipVerse(-1));
  el.btnAudioNext.addEventListener('click', () => Audio.skipVerse(1));
  el.audioVoiceSelect.addEventListener('change', e => Audio.selectVoice(e.target.value));
  el.btnAudioRate.addEventListener('click', () => {
    const cur = Audio.getState().rate;
    const idx = AUDIO_RATES.indexOf(cur);
    const next = AUDIO_RATES[(idx + 1) % AUDIO_RATES.length];
    Audio.setRate(next);
  });

  // Typography popover
  el.btnOpenTypography.addEventListener('click', e => {
    e.stopPropagation();
    el.langPopover.classList.remove('open');
    el.typographyPopover.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!el.typographyPopover.contains(e.target) && !el.btnOpenTypography.contains(e.target)) {
      el.typographyPopover.classList.remove('open');
    }
    if (!el.langPopover.contains(e.target) && !el.btnOpenLangPicker.contains(e.target)) {
      el.langPopover.classList.remove('open');
    }
  });

  el.typographyPopover.addEventListener('click', e => {
    const themeBtn = e.target.closest('[data-theme-choice]');
    if (themeBtn) {
      Storage.updateSettings({ theme: themeBtn.dataset.themeChoice });
      applySettingsToDOM();
      return;
    }
    const modeBtn = e.target.closest('[data-mode-choice]');
    if (modeBtn) {
      Storage.updateSettings({ readingMode: modeBtn.dataset.modeChoice, parallel: false });
      applySettingsToDOM();
      if (state.view === 'reader') renderReader();
    }
  });

  el.sliderFontSize.addEventListener('input', e => {
    Storage.updateSettings({ fontSize: Number(e.target.value) });
    applySettingsToDOM();
  });
  el.sliderLineHeight.addEventListener('input', e => {
    Storage.updateSettings({ lineHeight: Number(e.target.value) });
    applySettingsToDOM();
  });
  el.sliderReadWidth.addEventListener('input', e => {
    Storage.updateSettings({ readingWidth: Number(e.target.value) });
    applySettingsToDOM();
  });

  el.btnEnterFocus.addEventListener('click', () => setFocusMode(true));
  el.btnExitFocus.addEventListener('click', () => setFocusMode(false));
  el.btnPrintChapter.addEventListener('click', () => {
    el.typographyPopover.classList.remove('open');
    window.print();
  });

  // Canon mode switcher (66-Book Standard vs 73-Book Full Canon) — works from Sidebar, Appearance Popover & Home
  function setCanonMode(mode) {
    const next = mode === '66' ? '66' : '73';
    if (settings().canonMode === next) return;
    Storage.updateSettings({ canonMode: next });
    applySettingsToDOM();
    renderSidebar();
    if (state.view === 'home') renderHome();
    if (el.studyDrawer.classList.contains('open')) renderStudyDrawer();
    showToast(next === '66' ? 'Bible Canon: 66 Books (Standard)' : 'Bible Canon: 73 Books (+ Deuterocanon / Apocrypha)');
  }

  document.addEventListener('click', e => {
    const canonBtn = e.target.closest('[data-canon-mode]');
    if (canonBtn) {
      setCanonMode(canonBtn.dataset.canonMode);
    }
  });

  // Sidebar tabs & filter
  document.querySelectorAll('.canon-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.canonTab = btn.dataset.canon;
      document.querySelectorAll('.canon-tab').forEach(tbtn => tbtn.classList.toggle('active', tbtn === btn));
      renderSidebar();
    });
  });

  el.bookFilterInput.addEventListener('input', e => {
    state.bookFilter = e.target.value;
    el.bookFilterClear.classList.toggle('visible', Boolean(state.bookFilter));
    renderSidebar();
  });
  el.bookFilterClear.addEventListener('click', () => {
    state.bookFilter = '';
    el.bookFilterInput.value = '';
    el.bookFilterClear.classList.remove('visible');
    renderSidebar();
  });

  el.bookList.addEventListener('click', e => {
    const chBtn = e.target.closest('[data-open-book]');
    if (chBtn) {
      openChapter(chBtn.dataset.openBook, Number(chBtn.dataset.openCh));
      return;
    }
    const toggleBtn = e.target.closest('[data-book-toggle]');
    if (toggleBtn) {
      const id = toggleBtn.dataset.bookToggle;
      state.expandedBookId = state.expandedBookId === id ? null : id;
      renderSidebar();
    }
  });

  // Search modal events
  el.searchModalInput.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(runSearchNow, 180);
  });
  el.searchModalInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const ref = Search.parseReference(el.searchModalInput.value.trim(), settings().translation);
      if (ref) {
        e.preventDefault();
        closeSearchModal();
        openChapter(ref.bookId, ref.chapter, ref.verse);
      }
    }
  });
  el.searchScopes.addEventListener('click', e => {
    const chip = e.target.closest('.scope-chip');
    if (!chip) return;
    state.searchScope = chip.dataset.scope;
    updateScopeChips();
    runSearchNow();
  });
  el.searchResultsBody.addEventListener('click', e => {
    const jump = e.target.closest('[data-jump-book]');
    if (jump) {
      closeSearchModal();
      openChapter(jump.dataset.jumpBook, Number(jump.dataset.jumpCh), jump.dataset.jumpV ? Number(jump.dataset.jumpV) : null);
    }
  });

  // Study drawer events
  el.btnOpenStudy.addEventListener('click', () => openStudyDrawer());
  el.btnCloseDrawer.addEventListener('click', closeStudyDrawer);
  el.drawerBackdrop.addEventListener('click', closeStudyDrawer);
  el.drawerTabs.addEventListener('click', e => {
    const tab = e.target.closest('.drawer-tab');
    if (!tab) return;
    state.drawerTab = tab.dataset.tab;
    renderStudyDrawer();
  });

  el.drawerBody.addEventListener('click', e => {
    const jump = e.target.closest('[data-jump-book]');
    if (jump) {
      closeStudyDrawer();
      openChapter(jump.dataset.jumpBook, Number(jump.dataset.jumpCh), jump.dataset.jumpV ? Number(jump.dataset.jumpV) : null);
      return;
    }
    const delBm = e.target.closest('[data-del-bm]');
    if (delBm) {
      const [b, c, v] = delBm.dataset.delBm.split(':');
      Storage.toggleBookmark(b, Number(c), Number(v));
      updateStudyBadge();
      renderStudyDrawer();
      if (state.view === 'reader' && state.book === b && state.chapter === Number(c)) rerenderScriptureBodyOnly();
      return;
    }
    const delHl = e.target.closest('[data-del-hl]');
    if (delHl) {
      const [b, c, v] = delHl.dataset.delHl.split(':');
      Storage.setHighlight(b, Number(c), Number(v), '');
      updateStudyBadge();
      renderStudyDrawer();
      if (state.view === 'reader' && state.book === b && state.chapter === Number(c)) rerenderScriptureBodyOnly();
      return;
    }
    const delNote = e.target.closest('[data-del-note]');
    if (delNote) {
      const [b, c, v] = delNote.dataset.delNote.split(':');
      Storage.setNote(b, Number(c), Number(v), '');
      updateStudyBadge();
      renderStudyDrawer();
      if (state.view === 'reader' && state.book === b && state.chapter === Number(c)) rerenderScriptureBodyOnly();
      return;
    }

    // Cloud Sync (Cloudflare D1) buttons
    if (e.target.closest('#btnCloudCreateSync')) {
      CB.CloudSync?.createAndMigrate().then(res => {
        showToast(`Cloud Sync enabled! Code: ${res.syncCode}`);
        renderStudyDrawer();
      }).catch(err => {
        showToast(err.message || 'Could not enable Cloud Sync.');
        renderStudyDrawer();
      });
      return;
    }
    if (e.target.closest('#btnCloudCopyCode')) {
      const code = CB.CloudSync?.getStatus()?.syncCode;
      if (code) {
        navigator.clipboard?.writeText(code).then(
          () => showToast('Sync Code copied!'),
          () => showToast(`Sync Code: ${code}`)
        );
      }
      return;
    }
    if (e.target.closest('#btnCloudPushNow')) {
      CB.CloudSync?.pushNow().then(() => {
        showToast('Study journal pushed to Cloudflare D1!');
        renderStudyDrawer();
      }).catch(err => {
        showToast(err.message || 'Cloud push failed.');
        renderStudyDrawer();
      });
      return;
    }
    if (e.target.closest('#btnCloudPullNow')) {
      CB.CloudSync?.pullByCode().then(() => {
        applySettingsToDOM();
        updateStudyBadge();
        renderSidebar();
        if (state.view === 'home') renderHome();
        else renderReader();
        renderStudyDrawer();
        showToast('Synced & merged from Cloudflare D1!');
      }).catch(err => {
        showToast(err.message || 'Cloud pull failed.');
        renderStudyDrawer();
      });
      return;
    }
    if (e.target.closest('#btnCloudConnectCode')) {
      const inp = document.getElementById('cloudCodeInput');
      const code = inp ? inp.value.trim().toUpperCase() : '';
      if (!code) {
        showToast('Enter a Sync Code first.');
        return;
      }
      CB.CloudSync?.pullByCode(code, false).then(() => {
        applySettingsToDOM();
        updateStudyBadge();
        renderSidebar();
        if (state.view === 'home') renderHome();
        else renderReader();
        renderStudyDrawer();
        showToast(`Connected & synced profile ${code}!`);
      }).catch(err => {
        showToast(err.message || 'Could not find that Sync Code.');
        renderStudyDrawer();
      });
      return;
    }
    if (e.target.closest('#btnCloudDisconnect')) {
      CB.CloudSync?.disconnect();
      renderStudyDrawer();
      showToast('Cloud Sync disconnected on this device.');
    }
  });

  if (CB.CloudSync && CB.CloudSync.onStatusChange) {
    CB.CloudSync.onStatusChange(() => {
      if (el.studyDrawer.classList.contains('open') && state.drawerTab === 'cloud') {
        renderStudyDrawer();
      }
    });
  }

  // Export / Import Backup
  el.btnExportBackup.addEventListener('click', () => {
    const json = Storage.exportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `holy-bible-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Study backup exported!');
  });
  el.btnImportBackup.addEventListener('click', () => el.importFileInput.click());
  el.importFileInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        Storage.importBackup(String(reader.result));
        applySettingsToDOM();
        updateStudyBadge();
        renderSidebar();
        renderStudyDrawer();
        if (state.view === 'reader') renderReader(); else renderHome();
        showToast('Study backup restored successfully!');
      } catch {
        showToast('Invalid backup file format.');
      }
      el.importFileInput.value = '';
    };
    reader.readAsText(file);
  });

  // Main Canvas delegated change events (Parallel selectors & Inline Compare selector)
  el.mainCanvas.addEventListener('change', e => {
    if (e.target.id === 'parallelLeftSelect') {
      switchTranslation(e.target.value);
      return;
    }
    if (e.target.id === 'parallelRightSelect') {
      Storage.updateSettings({ parallelTranslation: e.target.value });
      renderReader();
      return;
    }
    if (e.target.id === 'vabCompareSelect') {
      Storage.updateSettings({ parallelTranslation: e.target.value });
      if (state.selectedVerse != null) {
        state.verseCompareText = null;
        rerenderScriptureBodyOnly();
        loadVerseComparison(state.selectedVerse);
      }
    }
  });

  // Main Canvas delegated clicks (Home & Reader)
  el.mainCanvas.addEventListener('click', e => {
    // Home language region tab
    const regBtn = e.target.closest('[data-home-region]');
    if (regBtn) {
      state.homeLangRegion = regBtn.dataset.homeRegion;
      renderHome();
      return;
    }
    // Home quick language chips
    const langChip = e.target.closest('[data-select-trans]');
    if (langChip) {
      switchTranslation(langChip.dataset.selectTrans);
      return;
    }
    // Deuterocanon fallback pill buttons
    const dcFb = e.target.closest('[data-dc-fallback]');
    if (dcFb) {
      Storage.updateSettings({ dcFallback: dcFb.dataset.dcFallback });
      renderReader();
      return;
    }
    // Home: Mobile Install button
    if (e.target.closest('#btnHomeInstallMobile')) {
      CB.Mobile?.openModal?.('install');
      return;
    }
    // Home: Random chapter
    if (e.target.closest('#btnHomeRandom')) {
      openRandomChapter();
      return;
    }
    // Home: Next daily verse
    if (e.target.closest('#btnNextDailyVerse')) {
      state.dailyVerseOffset = (state.dailyVerseOffset + 1) % CB.DAILY_VERSES.length;
      renderHome();
      return;
    }
    // Home: Treasury vs Rosary tab
    const homeTab = e.target.closest('[data-home-tab]');
    if (homeTab) {
      state.homeTreasuryTab = homeTab.dataset.homeTab;
      renderHome();
      return;
    }
    // Home: Open study drawer shortcut
    const openDrawerShortcut = e.target.closest('[data-open-drawer-tab]');
    if (openDrawerShortcut) {
      openStudyDrawer(openDrawerShortcut.dataset.openDrawerTab);
      return;
    }
    // Any Jump link
    const jump = e.target.closest('[data-jump-book]');
    if (jump) {
      openChapter(jump.dataset.jumpBook, Number(jump.dataset.jumpCh), jump.dataset.jumpV ? Number(jump.dataset.jumpV) : null);
      return;
    }
    // Reader: Chapter strip pill
    const stripBtn = e.target.closest('[data-open-book]');
    if (stripBtn) {
      openChapter(stripBtn.dataset.openBook, Number(stripBtn.dataset.openCh));
      return;
    }
    // Reader: Hide book intro
    if (e.target.closest('#btnHideIntro')) {
      Storage.updateSettings({ showBookIntro: false });
      renderReader();
      return;
    }
    // Reader: Prev / Next chapter
    if (e.target.closest('#btnPrevChapter')) {
      stepChapter(-1);
      return;
    }
    if (e.target.closest('#btnNextChapter')) {
      stepChapter(1);
      return;
    }
    // Reader: Mark chapter as read
    if (e.target.closest('#btnMarkRead')) {
      const nowRead = Storage.toggleChapterRead(state.book, state.chapter);
      renderSidebar();
      const btn = document.getElementById('btnMarkRead');
      if (btn) {
        btn.classList.toggle('is-read', nowRead);
        btn.textContent = nowRead ? t('chapterDone') : t('markRead');
      }
      const stripPill = el.mainCanvas.querySelector(`.ch-strip-pill.active`);
      if (stripPill) stripPill.classList.toggle('read', nowRead);
      showToast(nowRead ? `Marked ${CB.getBookDisplayName(state.book, settings().translation)} ${state.chapter} as read!` : 'Chapter unmarked');
      return;
    }

    // Reader: Verse Action Bar actions
    const vab = e.target.closest('#verseActionBar');
    if (vab) {
      const vNum = Number(vab.dataset.vabVerse);
      const found = state.currentVerses.find(([n]) => n === vNum);
      const vText = found ? found[1] : '';

      const hlBtn = e.target.closest('[data-vab-hl]');
      if (hlBtn) {
        const color = hlBtn.dataset.vabHl;
        Storage.setHighlight(state.book, state.chapter, vNum, color, vText);
        updateStudyBadge();
        rerenderScriptureBodyOnly();
        return;
      }

      const actBtn = e.target.closest('[data-vab-action]');
      if (actBtn) {
        const action = actBtn.dataset.vabAction;
        if (action === 'bookmark') {
          const added = Storage.toggleBookmark(state.book, state.chapter, vNum, state.activeReadingTrans, vText);
          updateStudyBadge();
          rerenderScriptureBodyOnly();
          showToast(added ? 'Verse bookmarked' : 'Bookmark removed');
        } else if (action === 'note') {
          state.verseNoteOpen = !state.verseNoteOpen;
          rerenderScriptureBodyOnly();
          if (state.verseNoteOpen) {
            const ta = document.getElementById('vabNoteInput');
            if (ta) ta.focus();
          }
        } else if (action === 'save-note') {
          const ta = document.getElementById('vabNoteInput');
          Storage.setNote(state.book, state.chapter, vNum, ta ? ta.value : '', vText);
          state.verseNoteOpen = false;
          updateStudyBadge();
          rerenderScriptureBodyOnly();
          showToast('Study note saved');
        } else if (action === 'delete-note') {
          Storage.setNote(state.book, state.chapter, vNum, '');
          state.verseNoteOpen = false;
          updateStudyBadge();
          rerenderScriptureBodyOnly();
          showToast('Study note deleted');
        } else if (action === 'cancel-note') {
          state.verseNoteOpen = false;
          rerenderScriptureBodyOnly();
        } else if (action === 'compare') {
          state.verseCompareOpen = !state.verseCompareOpen;
          if (state.verseCompareOpen) {
            state.verseCompareText = null;
            rerenderScriptureBodyOnly();
            loadVerseComparison(vNum);
          } else {
            rerenderScriptureBodyOnly();
          }
        } else if (action === 'copy') {
          const ref = `${CB.getBookDisplayName(state.book, settings().translation)} ${state.chapter}:${vNum} (${CB.TRANSLATIONS[state.activeReadingTrans].short})`;
          copyText(`“${vText}” — ${ref}`);
        } else if (action === 'listen') {
          startAudioFrom(vNum);
        } else if (action === 'close') {
          state.selectedVerse = null;
          state.verseCompareOpen = false;
          state.verseNoteOpen = false;
          rerenderScriptureBodyOnly();
        }
      }
      return;
    }

    // Reader: Click on a verse (select / deselect)
    if (!settings().parallel) {
      const verseEl = e.target.closest('[data-verse]');
      if (verseEl) {
        const vNum = Number(verseEl.dataset.verse);
        if (state.selectedVerse === vNum) {
          state.selectedVerse = null;
        } else {
          state.selectedVerse = vNum;
        }
        state.verseCompareOpen = false;
        state.verseCompareText = null;
        state.verseNoteOpen = false;
        rerenderScriptureBodyOnly();
      }
    }
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
      return;
    }

    if (e.key === 'Escape') {
      if (CB.Mobile?.isModalOpen?.()) CB.Mobile.closeModal();
      else if (el.searchModal.classList.contains('open')) closeSearchModal();
      else if (el.studyDrawer.classList.contains('open')) closeStudyDrawer();
      else if (el.typographyPopover.classList.contains('open')) el.typographyPopover.classList.remove('open');
      else if (el.langPopover.classList.contains('open')) el.langPopover.classList.remove('open');
      else if (state.focusMode) setFocusMode(false);
      else if (state.selectedVerse != null) {
        state.selectedVerse = null;
        rerenderScriptureBodyOnly();
      }
      return;
    }

    if (typing) return;

    if (e.key === '/') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key.toLowerCase() === 'f') {
      setFocusMode(!state.focusMode);
    } else if (e.key.toLowerCase() === 't') {
      const order = ['parchment', 'light', 'vespers'];
      const next = order[(order.indexOf(settings().theme) + 1) % order.length];
      Storage.updateSettings({ theme: next });
      applySettingsToDOM();
      showToast(`Theme: ${next.charAt(0).toUpperCase() + next.slice(1)}`);
    } else if (e.key === 'ArrowRight' && state.view === 'reader') {
      stepChapter(1);
    } else if (e.key === 'ArrowLeft' && state.view === 'reader') {
      stepChapter(-1);
    }
  });

  // ---------- INITIALIZE ----------
  function parseInitialHash() {
    const h = window.location.hash.replace(/^#/, '');
    if (!h || h === 'home') return null;
    const parts = h.split('/');
    if (parts[0] && CB.BOOK_BY_ID[parts[0].toUpperCase()]) {
      return {
        book: parts[0].toUpperCase(),
        chapter: Number(parts[1]) || 1,
        verse: parts[2] ? Number(parts[2]) : null
      };
    }
    return null;
  }

  function init() {
    CB.Mobile?.init?.({
      showToast,
      copyText,
      isReaderView: () => state.view === 'reader',
      stepChapter,
      goHome: () => {
        closeStudyDrawer();
        if (window.innerWidth <= 960) el.appShell.classList.add('sidebar-collapsed');
        goHome();
      },
      goReader: () => {
        closeStudyDrawer();
        if (window.innerWidth <= 960) el.appShell.classList.add('sidebar-collapsed');
        openChapter(state.book, state.chapter);
      },
      toggleSidebar: () => {
        closeStudyDrawer();
        el.appShell.classList.toggle('sidebar-collapsed');
        syncMobileNav();
      },
      openSearch: () => {
        closeStudyDrawer();
        openSearchModal();
      },
      openStudy: () => {
        if (window.innerWidth <= 960) el.appShell.classList.add('sidebar-collapsed');
        if (el.studyDrawer.classList.contains('open')) closeStudyDrawer();
        else openStudyDrawer();
      },
      handleHardwareBack: () => {
        if (CB.Mobile?.isModalOpen?.()) { CB.Mobile.closeModal(); return true; }
        if (el.searchModal.classList.contains('open')) { closeSearchModal(); return true; }
        if (el.studyDrawer.classList.contains('open')) { closeStudyDrawer(); return true; }
        if (el.langPopover.classList.contains('open')) { el.langPopover.classList.remove('open'); return true; }
        if (el.typographyPopover.classList.contains('open')) { el.typographyPopover.classList.remove('open'); return true; }
        if (window.innerWidth <= 960 && !el.appShell.classList.contains('sidebar-collapsed')) {
          el.appShell.classList.add('sidebar-collapsed');
          syncMobileNav();
          return true;
        }
        if (state.view === 'reader') { goHome(); return true; }
        return false;
      }
    });

    applySettingsToDOM();
    updateStudyBadge();

    if (window.innerWidth <= 960) {
      el.appShell.classList.add('sidebar-collapsed');
    }

    const fromHash = parseInitialHash();
    if (fromHash) {
      openChapter(fromHash.book, fromHash.chapter, fromHash.verse, false);
    } else {
      updateLocationPill();
      renderSidebar();
      syncMobileNav();
      renderHome();
    }
  }

  init();
})();
