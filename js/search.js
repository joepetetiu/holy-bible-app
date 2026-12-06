(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  // Build normalized multi-language alias lookup map across all 10 languages
  const aliasMap = new Map();
  const bookAllNames = new Map();

  function normSearchText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // Strip Arabic/Persian vowel diacritics (tashkeel)
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase();
  }

  function normName(str) {
    return normSearchText(str)
      .replace(/\./g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  for (const b of CB.BOOKS) {
    const names = [b.id, b.name, b.draName, b.short, ...(b.aliases || [])];
    if (CB.BOOK_NAMES) {
      for (const langMap of Object.values(CB.BOOK_NAMES)) {
        if (langMap[b.id]) {
          names.push(langMap[b.id]);
          // Strip parenthetical alt title too e.g. "1 Regum (1 Samuelis)"
          const noParen = langMap[b.id].replace(/\s*\([^)]*\)/g, '').trim();
          if (noParen) names.push(noParen);
        }
      }
    }
    const normSet = new Set();
    for (const n of names) {
      const clean = normName(n);
      if (!clean) continue;
      normSet.add(clean);
      aliasMap.set(clean, b.id);
      aliasMap.set(clean.replace(/\s+/g, ''), b.id);
    }
    bookAllNames.set(b.id, [...normSet]);
  }

  function findBookByQuery(bookPart) {
    const clean = normName(bookPart);
    const compact = clean.replace(/\s+/g, '');
    if (aliasMap.has(clean)) return aliasMap.get(clean);
    if (aliasMap.has(compact)) return aliasMap.get(compact);

    for (const b of CB.BOOKS) {
      const candidates = bookAllNames.get(b.id) || [];
      for (const c of candidates) {
        if (c.startsWith(clean) || c.replace(/\s+/g, '').startsWith(compact)) {
          return b.id;
        }
      }
    }
    return null;
  }

  CB.Search = {
    /**
     * Parses direct Scripture references in any of the 10 languages:
     * "John 3:16", "Juan 3:16", "Mga Awit 23", "Ding Salmo 23", "Dagiti Salmo 23",
     * "Gipadayag 21:4", "Kapahayagan 12", "Paltiing 21", "Sirach 2:1", "Sabiduría 3:1", "Apocalypsis 12:1"
     */
    parseReference(query, trans) {
      const q = (query || '').trim();
      if (!q) return null;

      // Pattern: <book name (Unicode letters + combining marks for Devanagari/Indic, apostrophes, hyphens, spaces)> <chapter>[:<verse>[-<endVerse>]]
      const m = q.match(/^([1-4]?\s*[\p{L}][\p{L}\p{M}.'’\-\s]*?)\s+(\d+)(?:[:.,\s]+(\d+)(?:\s*[-–]\s*(\d+))?)?$/u);
      if (m) {
        const bookId = findBookByQuery(m[1]);
        if (!bookId) return null;
        const maxCh = CB.Loader.getChapterCount(trans, bookId);
        let chapter = Number(m[2]);
        let verse = m[3] ? Number(m[3]) : null;
        if (maxCh === 1 && !verse && chapter > 1) {
          verse = chapter;
          chapter = 1;
        }
        if (chapter < 1 || chapter > maxCh) return null;
        return { bookId, chapter, verse };
      }

      // Book name only
      if (/^[1-4]?\s*[\p{L}][\p{L}\p{M}.'’\-\s]{1,}$/u.test(q)) {
        const clean = normName(q);
        const compact = clean.replace(/\s+/g, '');
        if (aliasMap.has(clean) || aliasMap.has(compact)) {
          return { bookId: aliasMap.get(clean) || aliasMap.get(compact), chapter: 1, verse: null, bookOnly: true };
        }
      }

      return null;
    },

    async searchText(query, trans, scope = 'ALL', maxResults = 250) {
      const raw = (query || '').trim();
      if (raw.length < 2) return { results: [], totalMatches: 0, terms: [] };

      const corpus = await CB.Loader.loadCorpus(trans);

      const terms = [];
      const normTerms = [];
      const tokenRegex = /"([^"]+)"|(\S+)/g;
      let match;
      while ((match = tokenRegex.exec(raw)) !== null) {
        const t = (match[1] || match[2] || '').trim();
        if (t.length > 0) {
          terms.push(t.toLowerCase());
          normTerms.push(normSearchText(t));
        }
      }
      if (!terms.length) return { results: [], totalMatches: 0, terms: [] };

      let targetBooks = CB.BOOKS;
      if (scope === 'OT') targetBooks = CB.BOOKS.filter(b => b.testament === 'OT');
      else if (scope === 'NT') targetBooks = CB.BOOKS.filter(b => b.testament === 'NT');
      else if (scope === 'DC') targetBooks = CB.BOOKS.filter(b => b.deuterocanon || b.deuterocanonAdditions);
      else if (scope !== 'ALL' && CB.BOOK_BY_ID[scope]) targetBooks = [CB.BOOK_BY_ID[scope]];

      const results = [];
      let totalMatches = 0;
      const useArabicNorm = trans === 'arb' || trans === 'fas';

      for (const b of targetBooks) {
        const chapters = corpus[b.id];
        if (!chapters) continue;
        const chNums = Object.keys(chapters);
        for (let i = 0; i < chNums.length; i++) {
          const chStr = chNums[i];
          const verses = chapters[chStr];
          for (let j = 0; j < verses.length; j++) {
            const [vNum, vText] = verses[j];
            const hay = useArabicNorm ? normSearchText(vText) : vText.toLowerCase();
            const activeTerms = useArabicNorm ? normTerms : terms;
            let allMatch = true;
            for (let k = 0; k < activeTerms.length; k++) {
              if (!hay.includes(activeTerms[k])) {
                allMatch = false;
                break;
              }
            }
            if (allMatch) {
              totalMatches++;
              if (results.length < maxResults) {
                results.push({
                  bookId: b.id,
                  bookName: CB.getBookDisplayName(b.id, trans),
                  chapter: Number(chStr),
                  verse: vNum,
                  text: vText,
                  deuterocanon: Boolean(b.deuterocanon)
                });
              }
            }
          }
        }
      }

      return { results, totalMatches, terms };
    }
  };
})();
