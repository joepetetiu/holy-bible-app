(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  const corpusCache = {};
  const pendingCorpus = {};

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

  CB.Loader = {
    loadCorpus(trans) {
      if (corpusCache[trans]) {
        return Promise.resolve(corpusCache[trans]);
      }
      if (pendingCorpus[trans]) {
        return pendingCorpus[trans].promise;
      }
      let resolveFn, rejectFn;
      const promise = new Promise((resolve, reject) => {
        resolveFn = resolve;
        rejectFn = reject;
      });
      pendingCorpus[trans] = { promise, resolve: resolveFn, reject: rejectFn };

      injectScript(`data/bibles/${trans}.js`, (err) => {
        if (pendingCorpus[trans]) {
          pendingCorpus[trans].reject(err);
          delete pendingCorpus[trans];
        }
      });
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
