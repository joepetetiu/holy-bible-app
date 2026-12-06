(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  let versesQueue = [];
  let currentIndex = 0;
  let chunkQueue = [];
  let chunkIndex = 0;
  let isPlaying = false;
  let isPaused = false;
  let rate = 1.0;
  let activeTransId = 'webc';
  let activeMode = 'speech'; // 'speech' | 'cloud'
  let activeVoiceURI = null; // selected voiceURI or 'cloud:<ttsCode>'
  let activeVoiceLabel = '';
  let activeVoiceList = []; // available choices for current language
  let currentAudioEl = null;
  let nextAudioPrefetch = null;
  let playSessionId = 0;
  let onStateChange = null;

  function speechSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  function capacitorTtsPlugin() {
    return (typeof window !== 'undefined' && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech) || null;
  }

  function hasServerTts() {
    return typeof window !== 'undefined' &&
      !window.Capacitor?.isNativePlatform?.() &&
      navigator.onLine !== false &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  }

  function normTag(tag) {
    return String(tag || '').toLowerCase().replace(/_/g, '-');
  }

  function ensureVoicesLoaded() {
    if (!speechSupported()) return Promise.resolve([]);
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) return Promise.resolve(list);
    return new Promise(resolve => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.speechSynthesis.removeEventListener?.('voiceschanged', finish);
        resolve(window.speechSynthesis.getVoices() || []);
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', finish);
      setTimeout(finish, 450);
    });
  }

  function scoreVoiceQuality(voice) {
    const n = (voice.name || '').toLowerCase();
    let score = 0;
    if (n.includes('natural') || n.includes('neural')) score += 40;
    if (n.includes('online')) score += 25;
    if (n.includes('google')) score += 20;
    if (n.includes('microsoft')) score += 10;
    if (voice.default) score += 2;
    return score;
  }

  /**
   * Finds ONLY voices genuinely appropriate for the given translation's language(s).
   * Never silently matches an English voice when reading Arabic, Thai, Chinese, Filipino, etc.!
   */
  function getMatchingBrowserVoices(allVoices, transInfo) {
    const prefs = (transInfo.speechLangs || [transInfo.speechLang || 'en-US']).map(normTag);
    const scored = [];

    for (const v of allVoices) {
      const vLang = normTag(v.lang);
      const vBase = vLang.split('-')[0];
      let matchRank = -1;

      for (let i = 0; i < prefs.length; i++) {
        const p = prefs[i];
        const pBase = p.split('-')[0];

        // Special guard: never cross-match Chinese Mandarin (zh-CN) with Cantonese (zh-HK) or vice-versa unless explicitly listed
        if (vBase === 'zh' && pBase === 'zh') {
          if (vLang === p || vLang.startsWith(p + '-')) {
            matchRank = i * 10;
            break;
          }
          // Check voice name for Cantonese / Hong Kong / Mandarin / Taiwan hints
          const vn = (v.name || '').toLowerCase();
          if (p === 'zh-hk' && (vn.includes('cantonese') || vn.includes('hong kong') || vn.includes('粵') || vn.includes('香港'))) {
            matchRank = i * 10 + 1;
            break;
          }
          if (p === 'zh-cn' && (vn.includes('mandarin') || vn.includes('mainland') || vn.includes('普通话') || vn.includes('china'))) {
            matchRank = i * 10 + 1;
            break;
          }
          if (p === 'zh-tw' && (vn.includes('taiwan') || vn.includes('台灣') || vn.includes('臺灣'))) {
            matchRank = i * 10 + 1;
            break;
          }
          if (p === 'zh') {
            matchRank = i * 10 + 5;
            break;
          }
          continue;
        }

        if (vLang === p || vLang.startsWith(p + '-')) {
          matchRank = i * 10;
          break;
        }
        if (p.indexOf('-') === -1 && vBase === pBase) {
          matchRank = i * 10 + 3;
          break;
        }
        // Allow same base language match (e.g. ar-EG matches ar-SA preference) with slight penalty vs exact region
        if (vBase === pBase && pBase !== 'zh') {
          matchRank = i * 10 + 4;
          break;
        }
      }

      if (matchRank >= 0) {
        scored.push({
          voice: v,
          rank: matchRank,
          quality: scoreVoiceQuality(v)
        });
      }
    }

    scored.sort((a, b) => (a.rank - b.rank) || (b.quality - a.quality));
    return scored.map(x => x.voice);
  }

  /**
   * Splits long verses cleanly into <=170 char chunks at punctuation or word boundaries
   * so neither Chrome Web Speech nor /api/tts ever clips or stalls.
   */
  function splitIntoChunks(text, maxLen = 170) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const parts = [];
    // Split on sentence/clause boundaries across Latin, CJK, Arabic, Devanagari, Thai
    const sentences = clean.split(/(?<=[.!?。！？؛،;:\n।])\s*/u).filter(Boolean);
    let cur = '';
    for (const s of sentences) {
      if ((cur + ' ' + s).trim().length <= maxLen) {
        cur = (cur ? cur + ' ' : '') + s;
      } else {
        if (cur) parts.push(cur.trim());
        if (s.length <= maxLen) {
          cur = s;
        } else {
          // Hard wrap by spaces or character slice (for Thai/Chinese/Japanese without spaces)
          let rem = s;
          while (rem.length > maxLen) {
            let cut = rem.lastIndexOf(' ', maxLen);
            if (cut < Math.floor(maxLen * 0.45)) cut = maxLen;
            parts.push(rem.slice(0, cut).trim());
            rem = rem.slice(cut).trim();
          }
          cur = rem;
        }
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function notify(extra = {}) {
    if (onStateChange) {
      const current = isPlaying && versesQueue[currentIndex] ? versesQueue[currentIndex] : null;
      onStateChange({
        isPlaying,
        isPaused,
        currentVerse: current ? current.v : null,
        rate,
        voiceURI: activeVoiceURI,
        voiceLabel: activeVoiceLabel,
        voiceList: activeVoiceList,
        mode: activeMode,
        transId: activeTransId,
        supported: Boolean(capacitorTtsPlugin()) || speechSupported() || hasServerTts(),
        ...extra
      });
    }
  }

  function buildVoiceOptions(transInfo, matchingVoices) {
    const opts = [];
    if (capacitorTtsPlugin()) {
      opts.push({
        id: `native:${transInfo.speechLang || 'en-US'}`,
        mode: 'native',
        lang: transInfo.speechLang || 'en-US',
        label: `${transInfo.pillLabel || transInfo.langLabel} (Device Voice · ${transInfo.speechLang || 'en-US'})`
      });
    }
    for (const v of matchingVoices) {
      opts.push({
        id: `speech:${v.voiceURI}`,
        mode: 'speech',
        voice: v,
        label: `${v.name} (${v.lang})`
      });
    }
    if (hasServerTts() && transInfo.ttsCode) {
      const tagNote = transInfo.id === 'fas' ? 'Perso-Arabic Audio'
        : (['ceb', 'pam', 'ilo', 'hil'].includes(transInfo.id) ? 'Philippine Audio · tl' : `Language Audio · ${transInfo.ttsCode}`);
      opts.push({
        id: `cloud:${transInfo.ttsCode}`,
        mode: 'cloud',
        ttsCode: transInfo.ttsCode,
        label: `${transInfo.pillLabel || transInfo.langLabel} (${tagNote})`
      });
    }
    return opts;
  }

  function stopPlaybackElements() {
    const capTts = capacitorTtsPlugin();
    if (capTts) {
      try { capTts.stop?.(); } catch {}
    }
    if (speechSupported()) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = null;
        currentAudioEl.onerror = null;
        currentAudioEl.pause();
        currentAudioEl.src = '';
      } catch {}
      currentAudioEl = null;
    }
    nextAudioPrefetch = null;
  }

  function stop() {
    playSessionId++;
    isPlaying = false;
    isPaused = false;
    versesQueue = [];
    currentIndex = 0;
    chunkQueue = [];
    chunkIndex = 0;
    stopPlaybackElements();
    notify();
  }

  function ttsUrl(ttsCode, text) {
    return `/api/tts?lang=${encodeURIComponent(ttsCode)}&text=${encodeURIComponent(text)}`;
  }

  function playCurrentVerse(sessionId) {
    if (!isPlaying || sessionId !== playSessionId) return;
    if (currentIndex >= versesQueue.length) {
      stop();
      return;
    }
    const item = versesQueue[currentIndex];
    chunkQueue = splitIntoChunks(item.text, activeMode === 'cloud' ? 165 : 220);
    chunkIndex = 0;
    notify();
    playCurrentChunk(sessionId);
  }

  function playCurrentChunk(sessionId) {
    if (!isPlaying || isPaused || sessionId !== playSessionId) return;
    if (chunkIndex >= chunkQueue.length) {
      currentIndex++;
      playCurrentVerse(sessionId);
      return;
    }

    const chunkText = chunkQueue[chunkIndex];

    if (activeMode === 'native' && capacitorTtsPlugin()) {
      const capTts = capacitorTtsPlugin();
      const transInfo = CB.TRANSLATIONS[activeTransId] || CB.TRANSLATIONS.webc;
      capTts.speak({
        text: chunkText,
        lang: transInfo.speechLang || 'en-US',
        rate,
        pitch: 1.0,
        volume: 1.0
      }).then(() => {
        if (!isPlaying || isPaused || sessionId !== playSessionId) return;
        chunkIndex++;
        playCurrentChunk(sessionId);
      }).catch(() => {
        if (!isPlaying || sessionId !== playSessionId) return;
        stop();
      });
      return;
    }

    if (activeMode === 'cloud') {
      const selectedOpt = activeVoiceList.find(o => o.id === activeVoiceURI) || activeVoiceList.find(o => o.mode === 'cloud');
      const code = selectedOpt ? selectedOpt.ttsCode : (CB.TRANSLATIONS[activeTransId]?.ttsCode || 'en');
      const url = ttsUrl(code, chunkText);

      // Reuse prefetched Audio object if matching URL
      let audio;
      if (nextAudioPrefetch && nextAudioPrefetch.url === url) {
        audio = nextAudioPrefetch.el;
        nextAudioPrefetch = null;
      } else {
        audio = new window.Audio(url);
      }
      currentAudioEl = audio;
      audio.playbackRate = rate;

      // Prefetch next chunk or next verse's first chunk for smooth gapless reading
      const nextChunk = chunkQueue[chunkIndex + 1]
        || (versesQueue[currentIndex + 1] ? splitIntoChunks(versesQueue[currentIndex + 1].text, 165)[0] : null);
      if (nextChunk) {
        const nextUrl = ttsUrl(code, nextChunk);
        const pre = new window.Audio();
        pre.preload = 'auto';
        pre.src = nextUrl;
        nextAudioPrefetch = { url: nextUrl, el: pre };
      }

      audio.onended = () => {
        if (!isPlaying || sessionId !== playSessionId) return;
        chunkIndex++;
        playCurrentChunk(sessionId);
      };
      audio.onerror = () => {
        if (!isPlaying || sessionId !== playSessionId) return;
        notify({ error: 'Unable to play language audio (check internet connection or switch voice).' });
        stop();
      };
      audio.play().catch(() => {
        if (!isPlaying || sessionId !== playSessionId) return;
        notify({ error: 'Audio playback was blocked or unavailable.' });
        stop();
      });
    } else {
      // Browser Web Speech API with EXPLICIT voice + matching lang tag
      const selectedOpt = activeVoiceList.find(o => o.id === activeVoiceURI && o.mode === 'speech');
      const utter = new SpeechSynthesisUtterance(chunkText);
      utter.rate = rate;
      if (selectedOpt && selectedOpt.voice) {
        utter.voice = selectedOpt.voice;
        utter.lang = selectedOpt.voice.lang;
      } else {
        const transInfo = CB.TRANSLATIONS[activeTransId] || CB.TRANSLATIONS.webc;
        utter.lang = transInfo.speechLang || 'en-US';
      }

      utter.onend = () => {
        if (!isPlaying || sessionId !== playSessionId) return;
        chunkIndex++;
        playCurrentChunk(sessionId);
      };
      utter.onerror = (ev) => {
        if (!isPlaying || sessionId !== playSessionId) return;
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        // If native speech fails and server TTS is available, smoothly switch to server language audio!
        const cloudOpt = activeVoiceList.find(o => o.mode === 'cloud');
        if (cloudOpt) {
          activeMode = 'cloud';
          activeVoiceURI = cloudOpt.id;
          activeVoiceLabel = cloudOpt.label;
          notify();
          playCurrentChunk(sessionId);
          return;
        }
        stop();
      };
      window.speechSynthesis.speak(utter);
    }
  }

  CB.Audio = {
    isSupported() {
      return Boolean(capacitorTtsPlugin()) || speechSupported() || hasServerTts();
    },

    setListener(fn) {
      onStateChange = fn;
    },

    setRate(newRate) {
      rate = newRate;
      if (isPlaying && !isPaused) {
        if (activeMode === 'cloud' && currentAudioEl) {
          currentAudioEl.playbackRate = rate;
          notify();
        } else {
          const sid = ++playSessionId;
          stopPlaybackElements();
          setTimeout(() => playCurrentChunk(sid), 40);
          notify();
        }
      } else {
        notify();
      }
    },

    selectVoice(voiceId) {
      const opt = activeVoiceList.find(o => o.id === voiceId);
      if (!opt) return;
      activeVoiceURI = opt.id;
      activeMode = opt.mode;
      activeVoiceLabel = opt.label;
      if (isPlaying) {
        isPaused = false;
        const sid = ++playSessionId;
        stopPlaybackElements();
        notify();
        setTimeout(() => playCurrentVerse(sid), 50);
      } else {
        notify();
      }
    },

    togglePause() {
      if (!isPlaying) return;
      if (isPaused) {
        isPaused = false;
        if (activeMode === 'native' && capacitorTtsPlugin()) {
          const sid = ++playSessionId;
          notify();
          setTimeout(() => playCurrentChunk(sid), 30);
          return;
        } else if (activeMode === 'cloud' && currentAudioEl) {
          currentAudioEl.play().catch(() => {});
        } else if (speechSupported()) {
          window.speechSynthesis.resume();
        }
        notify();
      } else {
        isPaused = true;
        if (activeMode === 'native' && capacitorTtsPlugin()) {
          playSessionId++;
          try { capacitorTtsPlugin().stop?.(); } catch {}
        } else if (activeMode === 'cloud' && currentAudioEl) {
          currentAudioEl.pause();
        } else if (speechSupported()) {
          window.speechSynthesis.pause();
        }
        notify();
      }
    },

    skipVerse(delta) {
      if (!isPlaying || !versesQueue.length) return;
      const target = Math.max(0, Math.min(versesQueue.length - 1, currentIndex + delta));
      if (target === currentIndex) return;
      currentIndex = target;
      isPaused = false;
      const sid = ++playSessionId;
      stopPlaybackElements();
      notify();
      setTimeout(() => playCurrentVerse(sid), 50);
    },

    async playVerses(versesList, startVerseNum = null, transId = 'webc') {
      const transInfo = (CB.TRANSLATIONS && CB.TRANSLATIONS[transId]) || CB.TRANSLATIONS.webc;
      stop();

      const sid = ++playSessionId;
      activeTransId = transInfo.id;

      const allVoices = await ensureVoicesLoaded();
      if (sid !== playSessionId) return false;

      const matchingVoices = getMatchingBrowserVoices(allVoices, transInfo);
      activeVoiceList = buildVoiceOptions(transInfo, matchingVoices);

      if (!activeVoiceList.length) {
        notify({
          error: `No offline ${transInfo.langLabel} voice pack is installed on this device yet. Install the ${transInfo.langLabel} voice in your device Speech / Accessibility settings.`
        });
        return false;
      }

      // Prefer a high-quality native matching voice if found; otherwise automatically use server language audio!
      // For Farsi (fa-IR), if a true native fa voice exists, use it; otherwise use the cloud voice option.
      // For Philippine/Cantonese/Latin/etc., if browser has an exact native voice, pick it first; else cloud audio!
      const chosen = activeVoiceList[0];
      activeVoiceURI = chosen.id;
      activeMode = chosen.mode;
      activeVoiceLabel = chosen.label;

      versesQueue = versesList.map(([v, text]) => ({ v, text }));
      if (startVerseNum != null) {
        const idx = versesQueue.findIndex(x => x.v === Number(startVerseNum));
        currentIndex = idx >= 0 ? idx : 0;
      } else {
        currentIndex = 0;
      }

      isPlaying = true;
      isPaused = false;
      notify();

      // Tiny delay after cancel() avoids Chromium Web Speech silent-drop bug on Windows
      setTimeout(() => playCurrentVerse(sid), 55);
      return true;
    },

    stop,

    getState() {
      const current = isPlaying && versesQueue[currentIndex] ? versesQueue[currentIndex] : null;
      return {
        isPlaying,
        isPaused,
        currentVerse: current ? current.v : null,
        rate,
        voiceURI: activeVoiceURI,
        voiceLabel: activeVoiceLabel,
        voiceList: activeVoiceList,
        mode: activeMode,
        transId: activeTransId,
        supported: this.isSupported()
      };
    }
  };
})();
