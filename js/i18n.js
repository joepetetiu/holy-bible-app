(function () {
  const CB = (window.HolyBible = window.HolyBible || {});

  CB.LANGUAGE_GROUPS = [
    { id: 'philippine', label: 'Philippine Languages (5)' },
    { id: 'asia',       label: 'Asia & Middle East (11)' },
    { id: 'westeurope', label: 'English, W. Europe & Latin (14)' },
    { id: 'nordeast',   label: 'Nordic & Eastern Europe (8)' }
  ];

  CB.TRANSLATION_ORDER = [
    // Philippine Languages (5)
    'tgl', 'ceb', 'pam', 'ilo', 'hil',
    // Asia & Middle East (11)
    'zhm', 'zhc', 'zhf', 'kor', 'jpn', 'vie', 'tha', 'ind', 'hin', 'fas', 'arb',
    // English, Western & Central Europe, Latin (14)
    'webc', 'bsb', 'ust', 'bbe', 'kjv', 'dra', 'lat', 'ita', 'spa', 'fra', 'por', 'deu', 'gsw', 'nld',
    // Nordic & Eastern Europe (8)
    'nob', 'nno', 'swe', 'dan', 'pol', 'lit', 'hrv', 'rus'
  ];

  CB.TRANSLATIONS = {
    // ===== PHILIPPINE LANGUAGES =====
    tgl: {
      id: 'tgl', lang: 'tgl', group: 'philippine',
      langLabel: 'Filipino (Tagalog)', pillLabel: 'Filipino', short: 'TGL', badge: '66 Books',
      name: 'Banal na Bibliya (Filipino / Tagalog)',
      psalmSystem: 'hebrew', speechLang: 'fil-PH', speechLangs: ['fil-PH', 'tl-PH', 'fil', 'tl'], ttsCode: 'tl', hasDeuterocanon: false
    },
    ceb: {
      id: 'ceb', lang: 'ceb', group: 'philippine',
      langLabel: 'Cebuano', pillLabel: 'Cebuano', short: 'CEB', badge: '66 Books',
      name: 'Ang Pulong sa Dios (Cebuano)',
      psalmSystem: 'hebrew', speechLang: 'ceb-PH', speechLangs: ['ceb-PH', 'ceb', 'fil-PH', 'tl-PH', 'fil', 'tl'], ttsCode: 'tl', hasDeuterocanon: false
    },
    pam: {
      id: 'pam', lang: 'pam', group: 'philippine',
      langLabel: 'Kapampangan', pillLabel: 'Kapampangan', short: 'PAM', badge: '66 Books',
      name: 'Ing Mayap a Balita Biblia (Kapampangan)',
      psalmSystem: 'hebrew', speechLang: 'pam-PH', speechLangs: ['pam-PH', 'pam', 'fil-PH', 'tl-PH', 'fil', 'tl'], ttsCode: 'tl', hasDeuterocanon: false
    },
    ilo: {
      id: 'ilo', lang: 'ilo', group: 'philippine',
      langLabel: 'Ilocano', pillLabel: 'Ilocano', short: 'ILO', badge: '66 Books',
      name: 'Ti Biblia (Ilocano / Iloko)',
      psalmSystem: 'hebrew', speechLang: 'ilo-PH', speechLangs: ['ilo-PH', 'ilo', 'fil-PH', 'tl-PH', 'fil', 'tl'], ttsCode: 'tl', hasDeuterocanon: false
    },
    hil: {
      id: 'hil', lang: 'hil', group: 'philippine',
      langLabel: 'Hiligaynon', pillLabel: 'Hiligaynon', short: 'HIL', badge: '66 Books',
      name: 'Ang Pulong Sang Dios (Hiligaynon / Ilonggo)',
      psalmSystem: 'hebrew', speechLang: 'hil-PH', speechLangs: ['hil-PH', 'hil', 'fil-PH', 'tl-PH', 'fil', 'tl'], ttsCode: 'tl', hasDeuterocanon: false
    },

    // ===== ASIA & MIDDLE EAST =====
    zhm: {
      id: 'zhm', lang: 'zhm', group: 'asia',
      langLabel: 'Chinese Mandarin (简体中文)', pillLabel: 'Mandarin', short: 'ZH-M', badge: '66 Books',
      name: '新标点和合本 (Chinese Mandarin Simplified)',
      psalmSystem: 'hebrew', speechLang: 'zh-CN', speechLangs: ['zh-CN', 'cmn-Hans-CN', 'cmn-CN', 'zh-SG', 'zh'], ttsCode: 'zh-CN', hasDeuterocanon: false
    },
    zhc: {
      id: 'zhc', lang: 'zhc', group: 'asia',
      langLabel: 'Chinese Cantonese (繁體粵語)', pillLabel: 'Cantonese', short: 'ZH-C', badge: '73 Books',
      name: '思高聖經 Studium Biblicum (Traditional Chinese / Cantonese)',
      psalmSystem: 'hebrew', speechLang: 'zh-HK', speechLangs: ['zh-HK', 'yue-Hant-HK', 'yue-HK', 'yue'], ttsCode: 'yue', hasDeuterocanon: true
    },
    zhf: {
      id: 'zhf', lang: 'zhf', group: 'asia',
      langLabel: 'Chinese Fukien / Hokkien (閩南語)', pillLabel: 'Fukien', short: 'ZH-F', badge: '66 Books',
      name: '現代台語/閩南語譯本 (Chinese Fukien / Hokkien)',
      psalmSystem: 'hebrew', speechLang: 'zh-TW', speechLangs: ['nan-TW', 'nan', 'zh-TW', 'zh-Hant-TW'], ttsCode: 'zh-TW', hasDeuterocanon: false
    },
    kor: {
      id: 'kor', lang: 'kor', group: 'asia',
      langLabel: 'Korean (한국어)', pillLabel: '한국어', short: 'KOR', badge: '66 Books',
      name: '한국어 성경 (Korean Holy Bible)',
      psalmSystem: 'hebrew', speechLang: 'ko-KR', speechLangs: ['ko-KR', 'ko'], ttsCode: 'ko', hasDeuterocanon: false
    },
    jpn: {
      id: 'jpn', lang: 'jpn', group: 'asia',
      langLabel: 'Japanese (日本語)', pillLabel: '日本語', short: 'JPN', badge: '66 Books',
      name: '聖書 口語訳 1955 (Japanese Colloquial Bible)',
      psalmSystem: 'hebrew', speechLang: 'ja-JP', speechLangs: ['ja-JP', 'ja'], ttsCode: 'ja', hasDeuterocanon: false
    },
    vie: {
      id: 'vie', lang: 'vie', group: 'asia',
      langLabel: 'Vietnamese (Tiếng Việt)', pillLabel: 'Tiếng Việt', short: 'VIE', badge: '66 Books',
      name: 'Kinh Thánh Tiếng Việt (1934)',
      psalmSystem: 'hebrew', speechLang: 'vi-VN', speechLangs: ['vi-VN', 'vi'], ttsCode: 'vi', hasDeuterocanon: false
    },
    tha: {
      id: 'tha', lang: 'tha', group: 'asia',
      langLabel: 'Thai (ภาษาไทย)', pillLabel: 'ภาษาไทย', short: 'THA', badge: '66 Books',
      name: 'พระคัมภีร์ภาษาไทย (Thai Bible)',
      psalmSystem: 'hebrew', speechLang: 'th-TH', speechLangs: ['th-TH', 'th'], ttsCode: 'th', hasDeuterocanon: false
    },
    ind: {
      id: 'ind', lang: 'ind', group: 'asia',
      langLabel: 'Indonesian (Bahasa Indonesia)', pillLabel: 'Indonesia', short: 'IND', badge: '66 Books',
      name: 'Alkitab Yang Terbuka (Bahasa Indonesia)',
      psalmSystem: 'hebrew', speechLang: 'id-ID', speechLangs: ['id-ID', 'id', 'ms-MY'], ttsCode: 'id', hasDeuterocanon: false
    },
    hin: {
      id: 'hin', lang: 'hin', group: 'asia',
      langLabel: 'Indian — Hindi (हिन्दी)', pillLabel: 'हिन्दी', short: 'HIN', badge: '66 Books',
      name: 'इंडियन रिवाइज्ड वर्जन हिंदी (Indian Hindi Bible)',
      psalmSystem: 'hebrew', speechLang: 'hi-IN', speechLangs: ['hi-IN', 'hi'], ttsCode: 'hi', hasDeuterocanon: false
    },
    fas: {
      id: 'fas', lang: 'fas', group: 'asia', dir: 'rtl',
      langLabel: 'Farsi / Persian (فارسی)', pillLabel: 'فارسی', short: 'FAS', badge: '66 Books',
      name: 'کتاب مقدس فارسی (ترجمه قدیم)',
      psalmSystem: 'hebrew', speechLang: 'fa-IR', speechLangs: ['fa-IR', 'fa'], ttsCode: 'ur', hasDeuterocanon: false
    },
    arb: {
      id: 'arb', lang: 'arb', group: 'asia', dir: 'rtl',
      langLabel: 'Arabic (العربية)', pillLabel: 'العربية', short: 'ARB', badge: '66 Books',
      name: 'الكتاب المقدس باللغة العربية (فان دايك)',
      psalmSystem: 'hebrew', speechLang: 'ar-SA', speechLangs: ['ar-SA', 'ar-EG', 'ar-AE', 'ar-XA', 'ar'], ttsCode: 'ar', hasDeuterocanon: false
    },

    // ===== ENGLISH, WESTERN & CENTRAL EUROPE, LATIN =====
    webc: {
      id: 'webc', lang: 'en', group: 'westeurope',
      langLabel: 'English (World English Bible)', pillLabel: 'English', short: 'WEB', badge: '73 Books',
      name: 'World English Bible (Modern English · Full Canon)',
      psalmSystem: 'hebrew', speechLang: 'en-US', speechLangs: ['en-US', 'en-GB', 'en-AU', 'en'], ttsCode: 'en', hasDeuterocanon: true
    },
    bsb: {
      id: 'bsb', lang: 'en', group: 'westeurope',
      langLabel: 'English (Berean Standard Bible)', pillLabel: 'English', short: 'BSB', badge: '66 Books',
      name: 'Berean Standard Bible (Contemporary Modern English · 2023)',
      psalmSystem: 'hebrew', speechLang: 'en-US', speechLangs: ['en-US', 'en-GB', 'en-AU', 'en'], ttsCode: 'en', hasDeuterocanon: false
    },
    ust: {
      id: 'ust', lang: 'en', group: 'westeurope',
      langLabel: 'English (Easy-Read Simplified · UST)', pillLabel: 'English', short: 'UST', badge: '66 Books',
      name: 'UnfoldingWord Simplified Text (Thought-for-Thought Everyday English)',
      psalmSystem: 'hebrew', speechLang: 'en-US', speechLangs: ['en-US', 'en-GB', 'en-AU', 'en'], ttsCode: 'en', hasDeuterocanon: false
    },
    bbe: {
      id: 'bbe', lang: 'en', group: 'westeurope',
      langLabel: 'English (Basic English · BBE)', pillLabel: 'English', short: 'BBE', badge: '66 Books',
      name: 'Bible in Basic English (Simple Plain English)',
      psalmSystem: 'hebrew', speechLang: 'en-GB', speechLangs: ['en-GB', 'en-US', 'en'], ttsCode: 'en', hasDeuterocanon: false
    },
    kjv: {
      id: 'kjv', lang: 'en', group: 'westeurope',
      langLabel: 'English (King James Version)', pillLabel: 'English', short: 'KJV', badge: '73 Books',
      name: 'King James Version (Classic English · 1769 + Apocrypha)',
      psalmSystem: 'hebrew', speechLang: 'en-GB', speechLangs: ['en-GB', 'en-US', 'en'], ttsCode: 'en', hasDeuterocanon: true
    },
    dra: {
      id: 'dra', lang: 'en', group: 'westeurope',
      langLabel: 'English (Douay-Rheims)', pillLabel: 'English', short: 'DRB', badge: '73 Books',
      name: 'Douay-Rheims Bible (1899 · Vulgate Tradition)',
      psalmSystem: 'vulgate', speechLang: 'en-GB', speechLangs: ['en-GB', 'en-US', 'en'], ttsCode: 'en', hasDeuterocanon: true
    },
    lat: {
      id: 'lat', lang: 'lat', group: 'westeurope',
      langLabel: 'Latina (Latin Vulgate)', pillLabel: 'Latina', short: 'VUL', badge: '73 Books',
      name: 'Biblia Sacra Vulgata Clementina (1598)',
      psalmSystem: 'vulgate', speechLang: 'la', speechLangs: ['la', 'la-VA', 'it-IT', 'it'], ttsCode: 'la', hasDeuterocanon: true
    },
    ita: {
      id: 'ita', lang: 'ita', group: 'westeurope',
      langLabel: 'Italian (Italiano)', pillLabel: 'Italiano', short: 'ITA', badge: '66 Books',
      name: 'La Sacra Bibbia (Edizione CEI 2008)',
      psalmSystem: 'hebrew', speechLang: 'it-IT', speechLangs: ['it-IT', 'it'], ttsCode: 'it', hasDeuterocanon: false
    },
    spa: {
      id: 'spa', lang: 'spa', group: 'westeurope',
      langLabel: 'Spanish (Español)', pillLabel: 'Español', short: 'SBL', badge: '73 Books',
      name: 'Santa Biblia Libre Latinoamericano',
      psalmSystem: 'hebrew', speechLang: 'es-ES', speechLangs: ['es-ES', 'es-MX', 'es-419', 'es-US', 'es'], ttsCode: 'es', hasDeuterocanon: true
    },
    fra: {
      id: 'fra', lang: 'fra', group: 'westeurope',
      langLabel: 'French (Français)', pillLabel: 'Français', short: 'NCL', badge: '73 Books',
      name: 'Sainte Bible néo-Crampon Libre',
      psalmSystem: 'hebrew', speechLang: 'fr-FR', speechLangs: ['fr-FR', 'fr-CA', 'fr'], ttsCode: 'fr', hasDeuterocanon: true
    },
    por: {
      id: 'por', lang: 'por', group: 'westeurope',
      langLabel: 'Portuguese (Português)', pillLabel: 'Português', short: 'BPM', badge: '73 Books',
      name: 'Bíblia Portuguesa Mundial',
      psalmSystem: 'hebrew', speechLang: 'pt-BR', speechLangs: ['pt-BR', 'pt-PT', 'pt'], ttsCode: 'pt', hasDeuterocanon: true
    },
    deu: {
      id: 'deu', lang: 'deu', group: 'westeurope',
      langLabel: 'German (Deutsch)', pillLabel: 'Deutsch', short: 'DEU', badge: '73 Books',
      name: 'Menge-Bibel (1939 · Vollständige Ausgabe)',
      psalmSystem: 'hebrew', speechLang: 'de-DE', speechLangs: ['de-DE', 'de-AT', 'de-CH', 'de'], ttsCode: 'de', hasDeuterocanon: true
    },
    gsw: {
      id: 'gsw', lang: 'gsw', group: 'westeurope',
      langLabel: 'Swiss (Zürcher Bibel)', pillLabel: 'Swiss', short: 'CH', badge: '66 Books',
      name: 'Zürcher Bibel (1931 · Schweizer Ausgabe)',
      psalmSystem: 'hebrew', speechLang: 'de-CH', speechLangs: ['de-CH', 'de-AT', 'de-DE', 'de'], ttsCode: 'de', hasDeuterocanon: false
    },
    nld: {
      id: 'nld', lang: 'nld', group: 'westeurope',
      langLabel: 'Dutch (Nederlands)', pillLabel: 'Nederlands', short: 'NLD', badge: '73 Books',
      name: 'De Heilige Schrift (Canisiusvertaling 1939)',
      psalmSystem: 'hebrew', speechLang: 'nl-NL', speechLangs: ['nl-NL', 'nl-BE', 'nl'], ttsCode: 'nl', hasDeuterocanon: true
    },

    // ===== NORDIC & EASTERN EUROPE =====
    nob: {
      id: 'nob', lang: 'nob', group: 'nordeast',
      langLabel: 'Norwegian Bokmål', pillLabel: 'Bokmål', short: 'NOB', badge: '66 Books',
      name: 'Bibelen 1978/85 (Norsk Bokmål)',
      psalmSystem: 'hebrew', speechLang: 'nb-NO', speechLangs: ['nb-NO', 'no-NO', 'nb', 'no'], ttsCode: 'no', hasDeuterocanon: false
    },
    nno: {
      id: 'nno', lang: 'nno', group: 'nordeast',
      langLabel: 'Norwegian Nynorsk', pillLabel: 'Nynorsk', short: 'NNO', badge: '66 Books',
      name: 'Bibelen 1978/85 (Norsk Nynorsk)',
      psalmSystem: 'hebrew', speechLang: 'nn-NO', speechLangs: ['nn-NO', 'nn', 'nb-NO', 'no-NO', 'no'], ttsCode: 'no', hasDeuterocanon: false
    },
    swe: {
      id: 'swe', lang: 'swe', group: 'nordeast',
      langLabel: 'Swedish (Svenska)', pillLabel: 'Svenska', short: 'SWE', badge: '66 Books',
      name: 'Svenska Folkbibeln (Svenska)',
      psalmSystem: 'hebrew', speechLang: 'sv-SE', speechLangs: ['sv-SE', 'sv'], ttsCode: 'sv', hasDeuterocanon: false
    },
    dan: {
      id: 'dan', lang: 'dan', group: 'nordeast',
      langLabel: 'Danish (Dansk)', pillLabel: 'Dansk', short: 'DAN', badge: '66 Books',
      name: 'Dansk Bibel 1931 (Hellig Bibel)',
      psalmSystem: 'hebrew', speechLang: 'da-DK', speechLangs: ['da-DK', 'da'], ttsCode: 'da', hasDeuterocanon: false
    },
    pol: {
      id: 'pol', lang: 'pol', group: 'nordeast',
      langLabel: 'Polish (Polski)', pillLabel: 'Polski', short: 'POL', badge: '66 Books',
      name: 'Święta Biblia (Uwspółcześniona Biblia Gdańska)',
      psalmSystem: 'hebrew', speechLang: 'pl-PL', speechLangs: ['pl-PL', 'pl'], ttsCode: 'pl', hasDeuterocanon: false
    },
    lit: {
      id: 'lit', lang: 'lit', group: 'nordeast',
      langLabel: 'Lithuanian (Lietuvių)', pillLabel: 'Lietuvių', short: 'LIT', badge: '66 Books',
      name: 'Biblija arba Šventasis Raštas (Lietuvių)',
      psalmSystem: 'hebrew', speechLang: 'lt-LT', speechLangs: ['lt-LT', 'lt'], ttsCode: 'lt', hasDeuterocanon: false
    },
    hrv: {
      id: 'hrv', lang: 'hrv', group: 'nordeast',
      langLabel: 'Croatian (Hrvatski)', pillLabel: 'Hrvatski', short: 'HRV', badge: '73 Books',
      name: 'Sveta Biblija (Hrvatski · 73 Knjige)',
      psalmSystem: 'hebrew', speechLang: 'hr-HR', speechLangs: ['hr-HR', 'hr', 'sr-RS', 'bs-BA'], ttsCode: 'hr', hasDeuterocanon: true
    },
    rus: {
      id: 'rus', lang: 'rus', group: 'nordeast',
      langLabel: 'Russian (Русский)', pillLabel: 'Русский', short: 'RUS', badge: '73 Books',
      name: 'Синодальный перевод Библии (73 Книги)',
      psalmSystem: 'vulgate', speechLang: 'ru-RU', speechLangs: ['ru-RU', 'ru'], ttsCode: 'ru', hasDeuterocanon: true
    }
  };

  // Universal Ecumenical UI Strings across all 33 languages
  CB.UI_STRINGS = {
    en: {
      brandTitle: 'THE HOLY BIBLE',
      brandSub: '33 Languages · Complete Scriptures',
      heroKicker: '✠ The Sacred Scriptures · 33 Languages · 38 Editions ✠',
      heroTitle: 'The Holy Bible',
      heroSubtitle: 'Read, search, listen, and compare the Holy Scriptures side-by-side across 33 world & Philippine languages (66-book standard canon & 73-book full canon)—100% offline for Web, Android & iPhone.',
      continueReading: 'Continue Reading',
      beginGenesis: 'Begin at Genesis 1',
      randomChapter: 'Open Random Chapter',
      dailyMeditation: 'Daily Scripture Meditation',
      anotherVerse: '↻ Another Verse',
      readInContext: 'Read in Context →',
      journeyTitle: 'Your Bible Reading Journey',
      oldTestament: 'Old Testament',
      newTestament: 'New Testament',
      deuteroBooks: 'Deuterocanon / Apocrypha',
      deuteroTitle: 'Deuterocanonical / Apocryphal Books',
      deuteroDesc: 'Additional historic Old Testament writings preserved in the Septuagint, Vulgate, and KJV Apocrypha (optional—switch between 66 and 73 books anytime).',
      treasuryTitle: 'Scripture Treasury & Devotional Guides',
      treasuryDesc: 'Jump straight to beloved prayers, Psalms, foundations of Christian faith, and the Life of Christ across the Four Gospels.',
      tabPrayers: 'Prayers & Faith Foundations',
      tabRosary: 'Life of Christ (20 Passages)',
      searchPlaceholder: 'Search or jump in any language (e.g. John 3:16, Ps 23, Juan 3:16)…',
      filterBooks: 'Filter Bible books in any language…',
      readingProgress: 'Reading Progress',
      chapterWord: 'Chapter',
      psalmWord: 'Psalm',
      markRead: '○ Mark Chapter as Read',
      chapterDone: '✓ Chapter Completed',
      studyJournal: 'Study Journal',
      bookmarks: 'Bookmarks',
      highlights: 'Highlights',
      notes: 'Notes',
      progress: 'Progress',
      allBooksTab: 'All',
      otTab: 'OT',
      dcTab: 'DC',
      ntTab: 'NT',
      dcFallbackNote: 'This 66-book regional edition does not include the Deuterocanonical / Apocryphal books. Displaying the full text below in'
    },
    tgl: {
      brandTitle: 'ANG BANAL NA BIBLIYA',
      brandSub: '33 Wika · Kumpletong Kasulatan',
      heroKicker: '✠ Ang Banal na Kasulatan · 33 Wika · 35 Edisyon ✠',
      heroTitle: 'Ang Banal na Bibliya',
      heroSubtitle: 'Magbasa, maghanap, makinig, at maghambing ng Banal na Kasulatan sa 33 wika sa Pilipinas at sa buong mundo (66 o 73 aklat)—100% offline.',
      continueReading: 'Ipagpatuloy ang Pagbasa', beginGenesis: 'Magsimula sa Genesis 1', randomChapter: 'Magbukas ng Kabanata',
      dailyMeditation: 'Pagninilay sa Salita ng Diyos Ngayon', anotherVerse: '↻ Ibang Talata', readInContext: 'Basahin ang Buong Kabanata →',
      journeyTitle: 'Ang Iyong Paglalakbay sa Bibliya',
      oldTestament: 'Lumang Tipan', newTestament: 'Bagong Tipan',
      deuteroBooks: 'Deuterokanoniko / Apokripa', deuteroTitle: 'Mga Aklat Deuterokanoniko / Apokripa',
      deuteroDesc: 'Mga karagdagang makasaysayang aklat ng Lumang Tipan (maaaring pumili sa pagitan ng 66 o 73 aklat anumang oras).',
      treasuryTitle: 'Kayamanan ng Kasulatan at Gabay sa Debosyon',
      treasuryDesc: 'Direktang buksan ang mga kilalang panalangin, salmo, saligan ng pananampalataya, at Buhay ni Cristo sa Ebanghelyo.',
      tabPrayers: 'Mga Panalangin at Talata', tabRosary: 'Buhay ni Cristo (20)',
      searchPlaceholder: 'Maghanap o pumunta sa talata (hal. Juan 3:16, Mga Awit 23)…',
      filterBooks: 'Salain ang mga aklat…', readingProgress: 'Antas ng Pagbasa',
      chapterWord: 'Kabanata', psalmWord: 'Awit', markRead: '○ Markahan Bilang Nabasa', chapterDone: '✓ Natapos Nang Basahin',
      studyJournal: 'Talaan ng Pag-aaral', bookmarks: 'Mga Pananda', highlights: 'Mga Highlight', notes: 'Mga Tala', progress: 'Antas',
      allBooksTab: 'Lahat', otTab: 'LT', dcTab: 'DC', ntTab: 'BT',
      dcFallbackNote: 'Ang 66-aklat na edisyong Filipino na ito ay walang Deuterokanoniko / Apokripa. Ipinapakita sa ibaba ang kumpletong teksto sa'
    },
    ceb: {
      brandTitle: 'ANG BALAANG BIBLIYA',
      brandSub: '33 Pinulongan · Tibuok Kasulatan',
      heroKicker: '✠ Ang Balaang Kasulatan · 33 ka Pinulongan · 35 ka Edisyon ✠',
      heroTitle: 'Ang Balaang Bibliya',
      heroSubtitle: 'Basaha, pangitaa, paminawa, ug itandi ang Balaang Kasulatan sa 33 ka pinulongan sa Pilipinas ug sa kalibotan (66 o 73 ka basahon)—100% offline.',
      continueReading: 'Padayon sa Pagbasa', beginGenesis: 'Sugdi sa Genesis 1', randomChapter: 'Ablihi ang Kapitulo',
      dailyMeditation: 'Pamalandong sa Pulong Karong Adlawa', anotherVerse: '↻ Laing Bersikulo', readInContext: 'Basaha ang Tibuok Kapitulo →',
      journeyTitle: 'Imong Panaw sa Pagbasa sa Bibliya',
      oldTestament: 'Daang Tugon', newTestament: 'Bag-ong Tugon',
      deuteroBooks: 'Deuterokanoniko / Apokripa', deuteroTitle: 'Mga Basahong Deuterokanoniko / Apokripa',
      treasuryTitle: 'Bahandi sa Kasulatan ug Giya sa Debosyon',
      tabPrayers: 'Mga Pag-ampo ug Bersikulo', tabRosary: 'Kinabuhi ni Cristo (20)',
      searchPlaceholder: 'Pangita o adto sa bersikulo (pananglit Juan 3:16, Mga Salmo 23)…',
      filterBooks: 'Pilia ang mga basahon…', readingProgress: 'Pag-uswag sa Pagbasa',
      chapterWord: 'Kapitulo', psalmWord: 'Salmo', markRead: '○ Markahi Nga Nabasa Na', chapterDone: '✓ Nahuman Na Pagbasa',
      studyJournal: 'Talaan sa Pagtuon', bookmarks: 'Mga Timaan', highlights: 'Highlights', notes: 'Mga Nota', progress: 'Pag-uswag',
      allBooksTab: 'Tanan', otTab: 'DT', dcTab: 'DC', ntTab: 'BT',
      dcFallbackNote: 'Kining 66-basahon nga edisyon sa Cebuano walay Deuterokanoniko / Apokripa. Gipakita sa ubos ang kompleto nga teksto sa'
    },
    pam: {
      brandTitle: 'ING BANAL A BIBLIYA',
      brandSub: '33 Amanu · Kabilugan a Kasulatan',
      heroKicker: '✠ Ing Banal a Kasulatan · 33 Amanu · 35 Edisyon ✠',
      heroTitle: 'Ing Banal a Bibliya',
      heroSubtitle: 'Mamasa, manintun, makiramdam, at mipagsiping a pamaglikas king Banal a Kasulatan kareng 33 a amanu (66 o 73 libru)—100% offline.',
      continueReading: 'Isundu ing Pamamasa', beginGenesis: 'Magmula king Genesis 1', randomChapter: 'Mibuklat Kapitulu',
      dailyMeditation: 'Pamanisip king Amanu ning Dios Ngeni', anotherVerse: '↻ Aliwang Bersikulu', readInContext: 'Basan ing Kabilugan a Kapitulu →',
      journeyTitle: 'Ing Kekang Pamaglakbe king Bibliya',
      oldTestament: 'Matuang Tipan', newTestament: 'Bayung Tipan',
      deuteroBooks: 'Deuterokanoniko / Apokripa', deuteroTitle: 'Ding Librung Deuterokanoniko / Apokripa',
      treasuryTitle: 'Kayamanan ning Kasulatan at Debosyon',
      tabPrayers: 'Ding Panalangin at Talata', tabRosary: 'Bie nang Cristo (20)',
      searchPlaceholder: 'Manintun o munta king bersikulu (hal. Juan 3:16, Ding Salmo 23)…',
      filterBooks: 'Pilian kareng libru…', readingProgress: 'Pamanyulung',
      chapterWord: 'Kapitulu', psalmWord: 'Salmo', markRead: '○ Markan Bilang Abasa Na', chapterDone: '✓ Meyari Nang Mibasa',
      studyJournal: 'Listaan ning Pamagaral', bookmarks: 'Ding Tanda', highlights: 'Highlights', notes: 'Ding Tala', progress: 'Pamanyulung',
      allBooksTab: 'Ngan', otTab: 'MT', dcTab: 'DC', ntTab: 'BT',
      dcFallbackNote: 'Ing 66-libru a edisyong Kapampangan a ini ala yang Deuterokanoniko / Apokripa. Ipapakit king lalam ing kumpletong teksto king'
    },
    ilo: {
      brandTitle: 'TI NASANTOAN A BIBLIA',
      brandSub: '33 Pagsasao · Sibubukel a Sursurat',
      heroKicker: '✠ Ti Nasantoan a Sursurat · 33 a Pagsasao · 35 nga Edision ✠',
      heroTitle: 'Ti Nasantoan a Biblia',
      heroSubtitle: 'Basaen, biroken, dumngeg, ken pagdiligen ti Nasantoan a Sursurat kadagiti 33 a pagsasao (66 wenno 73 a libro)—100% offline.',
      continueReading: 'Ituloy ti Agbasa', beginGenesis: 'Mangrugi iti Genesis 1', randomChapter: 'Manglukat iti Kapitulo',
      dailyMeditation: 'Panangutob iti Sao ti Dios Ita nga Aldaw', anotherVerse: '↻ Sabali a Bersikulo', readInContext: 'Basaen ti Sibubukel a Kapitulo →',
      journeyTitle: 'Ti Panagbasa ken Panagdaliasatmo iti Biblia',
      oldTestament: 'Daan a Tulag', newTestament: 'Baro a Tulag',
      deuteroBooks: 'Deuterokanoniko / Apokripa', deuteroTitle: 'Dagiti Libro a Deuterokanoniko / Apokripa',
      treasuryTitle: 'Gameng ti Sursurat ken Debosion',
      tabPrayers: 'Dagiti Kararag ken Bersikulo', tabRosary: 'Biag ni Cristo (20)',
      searchPlaceholder: 'Agbirok wenno mapan iti bersikulo (kas koma Juan 3:16)…',
      filterBooks: 'Pilian kadagiti libro…', readingProgress: 'Progreso ti Panagbasa',
      chapterWord: 'Kapitulo', psalmWord: 'Salmo', markRead: '○ Markaan Kas Nabasan', chapterDone: '✓ Nalpasen a Nabasa',
      studyJournal: 'Kuaderno ti Panagadal', bookmarks: 'Dagiti Marka', highlights: 'Highlights', notes: 'Dagiti Nota', progress: 'Progreso',
      allBooksTab: 'Amin', otTab: 'DT', dcTab: 'DC', ntTab: 'BT',
      dcFallbackNote: 'Daytoy a 66-libro nga edision ti Ilocano ket awanan iti Deuterokanoniko / Apokripa. Maipakita iti baba ti kumpleto a teksto iti'
    },
    hil: {
      brandTitle: 'ANG BALAAN NGA BIBLIYA',
      brandSub: '33 Lenggwahe · Bug-os nga Kasulatan',
      heroKicker: '✠ Ang Balaan nga Kasulatan · 33 ka Lenggwahe · 35 ka Edisyon ✠',
      heroTitle: 'Ang Balaan nga Bibliya',
      continueReading: 'Padayon sa Pagbasa', beginGenesis: 'Magsugod sa Genesis 1', randomChapter: 'Magbukas sang Kapitulo',
      dailyMeditation: 'Pamalandong sa Pulong Subong nga Adlaw', anotherVerse: '↻ Lain nga Bersikulo', readInContext: 'Basaha ang Bug-os nga Kapitulo →',
      oldTestament: 'Daan nga Katipan', newTestament: 'Bag-o nga Katipan',
      chapterWord: 'Kapitulo', psalmWord: 'Salmo', markRead: '○ Markahi nga Nabasa Na', chapterDone: '✓ Tapos Na Basahon',
      studyJournal: 'Talaan sang Pagtuon', allBooksTab: 'Tanan', otTab: 'DK', dcTab: 'DC', ntTab: 'BK'
    },
    zhm: {
      brandTitle: '圣经全书', brandSub: '33种语言 · 完整圣经',
      heroKicker: '✠ 圣经全书 · 33种语言 · 35个译本 ✠', heroTitle: '圣经全书',
      continueReading: '继续阅读', beginGenesis: '从创世记第1章开始', randomChapter: '随机打开一章',
      dailyMeditation: '每日圣言默想', anotherVerse: '↻ 换一节经文', readInContext: '阅读整章 →',
      oldTestament: '旧约', newTestament: '新约', deuteroBooks: '次经 / 旁经', deuteroTitle: '旧约次经 / 旁经',
      chapterWord: '章', psalmWord: '诗篇', markRead: '○ 标记本章已读', chapterDone: '✓ 本章已读完',
      studyJournal: '研经笔记', bookmarks: '书签', highlights: '高亮', notes: '笔记', progress: '进度',
      allBooksTab: '全部', otTab: '旧约', dcTab: '次经', ntTab: '新约'
    },
    zhc: {
      brandTitle: '聖經全書', brandSub: '33種語言 · 完整聖經',
      heroKicker: '✠ 聖經全書 · 33種語言 · 35個譯本 ✠', heroTitle: '聖經全書',
      continueReading: '繼續閱讀', beginGenesis: '由創世紀第1章開始', randomChapter: '隨機打開一章',
      dailyMeditation: '每日聖言默想', anotherVerse: '↻ 換一節經文', readInContext: '閱讀整章 →',
      oldTestament: '舊約', newTestament: '新約', deuteroBooks: '次經 / 旁經', deuteroTitle: '舊約次經 / 旁經',
      chapterWord: '章', psalmWord: '詩篇', markRead: '○ 標記本章已讀', chapterDone: '✓ 本章已讀完',
      studyJournal: '研經筆記', bookmarks: '書籤', highlights: '標記', notes: '筆記', progress: '進度',
      allBooksTab: '全部', otTab: '舊約', dcTab: '次經', ntTab: '新約'
    },
    zhf: {
      brandTitle: '閩南語聖經', brandSub: '33種語言 · 完整聖經',
      heroKicker: '✠ 聖經全書 · 閩南語 / 台語 · 33種語言 ✠', heroTitle: '聖經全書（閩南語 / 台語）',
      continueReading: '繼續讀經', beginGenesis: '對創世記第1章開始', randomChapter: '隨機開一章',
      dailyMeditation: '今日聖經默想', anotherVerse: '↻ 換一節', readInContext: '讀規章 →',
      oldTestament: '舊約', newTestament: '新約', chapterWord: '章', psalmWord: '詩篇',
      markRead: '○ 標記這章讀過', chapterDone: '✓ 這章讀好矣',
      studyJournal: '讀經筆記', allBooksTab: '攏總', otTab: '舊約', dcTab: '次經', ntTab: '新約'
    },
    kor: {
      brandTitle: '성경 전서', brandSub: '33개 언어 · 완전한 성경',
      heroKicker: '✠ 거룩한 성경 · 33개 언어 · 35개 역본 ✠', heroTitle: '성경 전서',
      continueReading: '이어서 읽기', beginGenesis: '창세기 1장부터 시작', randomChapter: '무작위 장 열기',
      dailyMeditation: '오늘의 말씀 묵상', anotherVerse: '↻ 다른 구절', readInContext: '전체 장 읽기 →',
      oldTestament: '구약성경', newTestament: '신약성경', deuteroBooks: '제2경전 / 외경', deuteroTitle: '제2경전 / 외경',
      chapterWord: '장', psalmWord: '시편', markRead: '○ 읽음으로 표시', chapterDone: '✓ 읽기 완료',
      studyJournal: '묵상 노트', bookmarks: '북마크', highlights: '하이라이트', notes: '메모', progress: '진행률',
      allBooksTab: '전체', otTab: '구약', dcTab: '제2', ntTab: '신약'
    },
    jpn: {
      brandTitle: '聖書全書', brandSub: '33言語 · 聖書アプリ',
      heroKicker: '✠ 聖書全書 · 33言語 · 35翻訳 ✠', heroTitle: '聖書',
      continueReading: '続きを読む', beginGenesis: '創世記1章から読む', randomChapter: 'ランダムに開く',
      dailyMeditation: '今日のみ言葉の黙想', anotherVerse: '↻ 別の聖句', readInContext: '章全体を読む →',
      oldTestament: '旧約聖書', newTestament: '新約聖書', deuteroBooks: '続編 / 第二正典', deuteroTitle: '旧約聖書続編',
      chapterWord: '章', psalmWord: '詩篇', markRead: '○ 既読にする', chapterDone: '✓ 読了',
      studyJournal: '聖書ノート', bookmarks: 'しおり', highlights: 'ハイライト', notes: 'メモ', progress: '進捗',
      allBooksTab: '全巻', otTab: '旧約', dcTab: '続編', ntTab: '新約'
    },
    vie: {
      brandTitle: 'KINH THÁNH TRỌN BỘ', brandSub: '33 Ngôn Ngữ · Lời Chúa',
      heroKicker: '✠ Kinh Thánh Trọn Bộ · 33 Ngôn Ngữ · 35 Bản Dịch ✠', heroTitle: 'Kinh Thánh Trọn Bộ',
      continueReading: 'Đọc Tiếp', beginGenesis: 'Bắt Đầu từ Sáng Thế 1', randomChapter: 'Mở Chương Ngẫu Nhiên',
      dailyMeditation: 'Suy Niệm Lời Chúa Hôm Nay', anotherVerse: '↻ Câu Khác', readInContext: 'Đọc Cả Chương →',
      oldTestament: 'Cựu Ước', newTestament: 'Tân Ước', deuteroBooks: 'Thứ Kinh',
      chapterWord: 'Chương', psalmWord: 'Thánh Vịnh', markRead: '○ Đánh Dấu Đã Đọc', chapterDone: '✓ Đã Đọc Xong',
      studyJournal: 'Nhật Ký Học Kinh Thánh', bookmarks: 'Đánh Dấu', highlights: 'Tô Sáng', notes: 'Ghi Chú', progress: 'Tiến Độ',
      allBooksTab: 'Tất cả', otTab: 'CƯ', dcTab: 'TK', ntTab: 'TƯ'
    },
    tha: {
      brandTitle: 'พระคัมภีร์ศักดิ์สิทธิ์', brandSub: '33 ภาษา · พระคัมภีร์ฉบับสมบูรณ์',
      heroKicker: '✠ พระคัมภีร์ศักดิ์สิทธิ์ · 33 ภาษา · 35 ฉบับ ✠', heroTitle: 'พระคัมภีร์ศักดิ์สิทธิ์',
      continueReading: 'อ่านต่อ', beginGenesis: 'เริ่มที่ปฐมกาล 1', randomChapter: 'เปิดบทสุ่ม',
      dailyMeditation: 'พระวาจาประจำวัน', anotherVerse: '↻ ข้ออื่น', readInContext: 'อ่านทั้งบท →',
      oldTestament: 'พันธสัญญาเดิม', newTestament: 'พันธสัญญาใหม่', deuteroBooks: 'สารบบที่สอง',
      chapterWord: 'บทที่', psalmWord: 'สดุดี', markRead: '○ ทำเครื่องหมายว่าอ่านแล้ว', chapterDone: '✓ อ่านจบบทแล้ว',
      studyJournal: 'สมุดบันทึก', bookmarks: 'ที่คั่นหน้า', highlights: 'เน้นข้อความ', notes: 'บันทึก', progress: 'ความคืบหน้า',
      allBooksTab: 'ทั้งหมด', otTab: 'เดิม', dcTab: 'DC', ntTab: 'ใหม่'
    },
    ind: {
      brandTitle: 'ALKITAB SUCI', brandSub: '33 Bahasa · Kitab Suci Lengkap',
      heroKicker: '✠ Alkitab Suci · 33 Bahasa · 35 Edisi ✠', heroTitle: 'Alkitab Suci',
      continueReading: 'Lanjutkan Membaca', beginGenesis: 'Mulai dari Kejadian 1', randomChapter: 'Buka Pasal Acak',
      dailyMeditation: 'Renungan Firman Hari Ini', anotherVerse: '↻ Ayat Lain', readInContext: 'Baca Seluruh Pasal →',
      oldTestament: 'Perjanjian Lama', newTestament: 'Perjanjian Baru', deuteroBooks: 'Deuterokanonika',
      chapterWord: 'Pasal', psalmWord: 'Mazmur', markRead: '○ Tandai Sudah Dibaca', chapterDone: '✓ Pasal Selesai',
      studyJournal: 'Catatan Studi', bookmarks: 'Penanda', highlights: 'Sorotan', notes: 'Catatan', progress: 'Kemajuan',
      allBooksTab: 'Semua', otTab: 'PL', dcTab: 'DC', ntTab: 'PB'
    },
    hin: {
      brandTitle: 'पवित्र बाइबिल', brandSub: '33 भाषाएँ · सम्पूर्ण धर्मशास्त्र',
      heroKicker: '✠ पवित्र बाइबिल · 33 भाषाएँ · 35 संस्करण ✠', heroTitle: 'पवित्र बाइबिल',
      continueReading: 'पढ़ना जारी रखें', beginGenesis: 'उत्पत्ति 1 से शुरू करें', randomChapter: 'कोई अध्याय खोलें',
      dailyMeditation: 'आज का पवित्र वचन', anotherVerse: '↻ अगला वचन', readInContext: 'पूरा अध्याय पढ़ें →',
      oldTestament: 'पुराना नियम', newTestament: 'नया नियम', deuteroBooks: 'अतिरिक्त पुस्तकें',
      chapterWord: 'अध्याय', psalmWord: 'भजन संहिता', markRead: '○ पढ़ा हुआ चिह्नित करें', chapterDone: '✓ अध्याय पूर्ण',
      studyJournal: 'अध्ययन डायरी', bookmarks: 'बुकमार्क', highlights: 'हाइलाइट', notes: 'नोट्स', progress: 'प्रगति',
      allBooksTab: 'सभी', otTab: 'पु.नि.', dcTab: 'DC', ntTab: 'न.नि.'
    },
    fas: {
      brandTitle: 'کتاب مقدس', brandSub: '۳۳ زبان · کلام خدا',
      heroKicker: '✠ کتاب مقدس · ۳۳ زبان · ۳۵ نسخه ✠', heroTitle: 'کتاب مقدس',
      continueReading: 'ادامه مطالعه', beginGenesis: 'شروع از پیدایش ۱', randomChapter: 'فصل تصادفی',
      dailyMeditation: 'تأمل روزانه در کلام خدا', anotherVerse: '↻ آیه دیگر', readInContext: 'خواندن کامل فصل ←',
      oldTestament: 'عهد عتیق', newTestament: 'عهد جدید', deuteroBooks: 'کتب قانونی ثانی',
      chapterWord: 'فصل', psalmWord: 'مزمور', markRead: '○ علامت‌گذاری به عنوان خوانده شده', chapterDone: '✓ فصل خوانده شد',
      studyJournal: 'دفتر مطالعه', bookmarks: 'نشانک‌ها', highlights: 'برجسته‌ها', notes: 'یادداشت‌ها', progress: 'پیشرفت',
      allBooksTab: 'همه', otTab: 'عتیق', dcTab: 'DC', ntTab: 'جدید'
    },
    arb: {
      brandTitle: 'الكتاب المقدس', brandSub: '٣٣ لغة · كلمة الله الكاملة',
      heroKicker: '✠ الكتاب المقدس · ٣٣ لغة · ٣٥ ترجمة ✠', heroTitle: 'الكتاب المقدس',
      continueReading: 'متابعة القراءة', beginGenesis: 'ابدأ من التكوين ١', randomChapter: 'أصحاح عشوائي',
      dailyMeditation: 'تأمل يومي في كلمة الله', anotherVerse: '↻ آية أخرى', readInContext: 'اقرأ الأصحاح كاملاً ←',
      oldTestament: 'العهد القديم', newTestament: 'العهد الجديد', deuteroBooks: 'الأسفار القانونية الثانية',
      chapterWord: 'الأصحاح', psalmWord: 'المزمور', markRead: '○ تحديد كمقروء', chapterDone: '✓ تم إكمال الأصحاح',
      studyJournal: 'مذكرة الدراسة', bookmarks: 'الإشارات', highlights: 'التظليل', notes: 'الملاحظات', progress: 'التقدم',
      allBooksTab: 'الكل', otTab: 'قديم', dcTab: 'DC', ntTab: 'جديد'
    },
    rus: {
      brandTitle: 'СВЯЩЕННОЕ ПИСАНИЕ', brandSub: '33 языка · Библия',
      heroKicker: '✠ Священное Писание · 33 языка · 35 изданий ✠', heroTitle: 'Библия — Священное Писание',
      continueReading: 'Продолжить чтение', beginGenesis: 'Начать с Бытия 1', randomChapter: 'Случайная глава',
      dailyMeditation: 'Стих дня для размышления', anotherVerse: '↻ Другой стих', readInContext: 'Читать всю главу →',
      oldTestament: 'Ветхий Завет', newTestament: 'Новый Завет', deuteroBooks: 'Второканонические книги',
      chapterWord: 'Глава', psalmWord: 'Псалом', markRead: '○ Отметить прочитанной', chapterDone: '✓ Глава прочитана',
      studyJournal: 'Дневник изучения', bookmarks: 'Закладки', highlights: 'Выделения', notes: 'Заметки', progress: 'Прогресс',
      allBooksTab: 'Все', otTab: 'ВЗ', dcTab: 'ДК', ntTab: 'НЗ'
    },
    nob: {
      brandTitle: 'DEN HELLIGE BIBELEN', brandSub: '33 språk · Bibelen',
      heroTitle: 'Den Hellige Bibelen', continueReading: 'Fortsett å lese', beginGenesis: 'Begynn på 1. Mosebok 1',
      oldTestament: 'Det gamle testamente', newTestament: 'Det nye testamente',
      chapterWord: 'Kapittel', psalmWord: 'Salme', markRead: '○ Merk kapittel som lest', chapterDone: '✓ Kapittel fullført',
      studyJournal: 'Studiedagbok', bookmarks: 'Bokmerker', highlights: 'Uthevinger', notes: 'Notater', progress: 'Fremdrift'
    },
    nno: {
      brandTitle: 'DEN HEILAGE BIBELEN', brandSub: '33 språk · Nynorsk',
      heroTitle: 'Den Heilage Bibelen', continueReading: 'Hald fram med å lesa', beginGenesis: 'Byrja på 1. Mosebok 1',
      oldTestament: 'Det gamle testamentet', newTestament: 'Det nye testamentet',
      chapterWord: 'Kapittel', psalmWord: 'Salme', markRead: '○ Merk kapittel som lese', chapterDone: '✓ Kapittel fullført',
      studyJournal: 'Studiedagbok', bookmarks: 'Bokmerke', highlights: 'Uthevingar', notes: 'Notat', progress: 'Framgang'
    },
    swe: {
      brandTitle: 'DEN HELIGA BIBELN', brandSub: '33 språk · Bibeln',
      heroTitle: 'Den Heliga Bibeln', continueReading: 'Fortsätt läsa', beginGenesis: 'Börja i 1 Moseboken 1',
      oldTestament: 'Gamla testamentet', newTestament: 'Nya testamentet',
      chapterWord: 'Kapitel', psalmWord: 'Psalm', markRead: '○ Markera som läst', chapterDone: '✓ Kapitel läst',
      studyJournal: 'Studiebok', bookmarks: 'Bokmärken', highlights: 'Markeringar', notes: 'Anteckningar', progress: 'Framsteg'
    },
    dan: {
      brandTitle: 'DEN HELLIGE BIBEL', brandSub: '33 sprog · Bibelen',
      heroTitle: 'Den Hellige Bibel', continueReading: 'Fortsæt læsning', beginGenesis: 'Begynd ved 1. Mosebog 1',
      oldTestament: 'Det Gamle Testamente', newTestament: 'Det Nye Testamente',
      chapterWord: 'Kapitel', psalmWord: 'Salme', markRead: '○ Marker som læst', chapterDone: '✓ Kapitel læst',
      studyJournal: 'Studiebog', bookmarks: 'Bogmærker', highlights: 'Fremhævelser', notes: 'Noter', progress: 'Fremgang'
    },
    nld: {
      brandTitle: 'DE HEILIGE SCHRIFT', brandSub: '33 talen · De Bijbel',
      heroTitle: 'De Heilige Schrift — De Bijbel', continueReading: 'Verder lezen', beginGenesis: 'Begin bij Genesis 1',
      oldTestament: 'Oude Testament', newTestament: 'Nieuwe Testament', deuteroBooks: 'Deuterocanonieke boeken',
      chapterWord: 'Hoofdstuk', psalmWord: 'Psalm', markRead: '○ Markeer als gelezen', chapterDone: '✓ Hoofdstuk voltooid',
      studyJournal: 'Studiedagboek', bookmarks: 'Bladwijzers', highlights: 'Markeringen', notes: 'Notities', progress: 'Voortgang'
    },
    deu: {
      brandTitle: 'DIE HEILIGE SCHRIFT', brandSub: '33 Sprachen · Die Bibel',
      heroTitle: 'Die Heilige Schrift — Die Bibel', continueReading: 'Weiterlesen', beginGenesis: 'Mit 1. Mose 1 beginnen',
      oldTestament: 'Altes Testament', newTestament: 'Neues Testament', deuteroBooks: 'Deuterokanon / Apokryphen',
      chapterWord: 'Kapitel', psalmWord: 'Psalm', markRead: '○ Als gelesen markieren', chapterDone: '✓ Kapitel abgeschlossen',
      studyJournal: 'Studientagebuch', bookmarks: 'Lesezeichen', highlights: 'Markierungen', notes: 'Notizen', progress: 'Fortschritt'
    },
    gsw: {
      brandTitle: 'ZÜRCHER BIBEL · SCHWEIZ', brandSub: '33 Sprachen · Schweizer Ausgabe',
      heroTitle: 'Die Heilige Schrift — Zürcher Bibel', continueReading: 'Weiterlesen', beginGenesis: 'Mit 1. Mose 1 beginnen',
      oldTestament: 'Altes Testament', newTestament: 'Neues Testament',
      chapterWord: 'Kapitel', psalmWord: 'Psalm', markRead: '○ Als gelesen markieren', chapterDone: '✓ Kapitel abgeschlossen',
      studyJournal: 'Studientagebuch', bookmarks: 'Lesezeichen', highlights: 'Markierungen', notes: 'Notizen', progress: 'Fortschritt'
    },
    pol: {
      brandTitle: 'PISMO ŚWIĘTE', brandSub: '33 języki · Biblia',
      heroTitle: 'Pismo Święte — Biblia', continueReading: 'Kontynuuj czytanie', beginGenesis: 'Zacznij od Rodzaju 1',
      oldTestament: 'Stary Testament', newTestament: 'Nowy Testament', deuteroBooks: 'Księgi deuterokanoniczne',
      chapterWord: 'Rozdział', psalmWord: 'Psalm', markRead: '○ Oznacz jako przeczytany', chapterDone: '✓ Rozdział ukończony',
      studyJournal: 'Dziennik studium', bookmarks: 'Zakładki', highlights: 'Zaznaczenia', notes: 'Notatki', progress: 'Postęp'
    },
    lit: {
      brandTitle: 'ŠVENTASIS RAŠTAS', brandSub: '33 kalbos · Biblija',
      heroTitle: 'Šventasis Raštas — Biblija', continueReading: 'Tęsti skaitymą', beginGenesis: 'Pradėti nuo Pradžios 1',
      oldTestament: 'Senasis Testamentas', newTestament: 'Naujasis Testamentas',
      chapterWord: 'Skyrius', psalmWord: 'Psalmė', markRead: '○ Pažymėti kaip perskaitytą', chapterDone: '✓ Skyrius perskaitytas',
      studyJournal: 'Studijų žurnalas', bookmarks: 'Žymės', highlights: 'Paryškinimai', notes: 'Pastabos', progress: 'Pažanga'
    },
    hrv: {
      brandTitle: 'SVETA BIBLIJA', brandSub: '33 jezika · Sveto Pismo',
      heroTitle: 'Sveta Biblija', continueReading: 'Nastavi čitati', beginGenesis: 'Započni od Postanka 1',
      oldTestament: 'Stari zavjet', newTestament: 'Novi zavjet', deuteroBooks: 'Deuterokanonske knjige',
      chapterWord: 'Poglavlje', psalmWord: 'Psalam', markRead: '○ Označi pročitanim', chapterDone: '✓ Poglavlje pročitano',
      studyJournal: 'Bilježnica', bookmarks: 'Oznake', highlights: 'Istaknuto', notes: 'Bilješke', progress: 'Napredak'
    },
    ita: {
      brandTitle: 'LA SACRA BIBBIA', brandSub: '33 Lingue · Sacra Scrittura',
      heroKicker: '✠ La Sacra Bibbia · 33 Lingue · 35 Edizioni ✠', heroTitle: 'La Sacra Bibbia',
      continueReading: 'Continua a Leggere', beginGenesis: 'Inizia da Genesi 1', randomChapter: 'Capitolo Casuale',
      dailyMeditation: 'Meditazione del Giorno', anotherVerse: '↻ Altro Versetto', readInContext: 'Leggi nel Contesto →',
      oldTestament: 'Antico Testamento', newTestament: 'Nuovo Testamento', deuteroBooks: 'Libri Deuterocanonici',
      chapterWord: 'Capitolo', psalmWord: 'Salmo', markRead: '○ Segna come Letto', chapterDone: '✓ Capitolo Completato',
      studyJournal: 'Diario di Studio', bookmarks: 'Segnalibri', highlights: 'Evidenziazioni', notes: 'Note', progress: 'Progresso'
    },
    spa: {
      brandTitle: 'LA SANTA BIBLIA', brandSub: '33 Idiomas · Sagradas Escrituras',
      heroKicker: '✠ Sagrada Escritura · 33 Idiomas · 35 Ediciones ✠', heroTitle: 'La Santa Biblia',
      continueReading: 'Continuar Leyendo', beginGenesis: 'Comenzar en Génesis 1', randomChapter: 'Capítulo Aleatorio',
      dailyMeditation: 'Meditación Bíblica del Día', anotherVerse: '↻ Otro Versículo', readInContext: 'Leer en Contexto →',
      oldTestament: 'Antiguo Testamento', newTestament: 'Nuevo Testamento', deuteroBooks: 'Deuterocanónicos / Apócrifos',
      chapterWord: 'Capítulo', psalmWord: 'Salmo', markRead: '○ Marcar Capítulo Leído', chapterDone: '✓ Capítulo Completado',
      studyJournal: 'Diario de Estudio', bookmarks: 'Marcadores', highlights: 'Subrayados', notes: 'Notas', progress: 'Progreso',
      allBooksTab: 'Todos', otTab: 'AT', dcTab: 'DC', ntTab: 'NT'
    },
    fra: {
      brandTitle: 'LA SAINTE BIBLE', brandSub: '33 Langues · Saintes Écritures',
      heroKicker: '✠ La Sainte Bible · 33 Langues · 35 Éditions ✠', heroTitle: 'La Sainte Bible',
      continueReading: 'Continuer la Lecture', beginGenesis: 'Commencer à Genèse 1', randomChapter: 'Chapitre Aléatoire',
      dailyMeditation: 'Méditation Biblique du Jour', anotherVerse: '↻ Autre Verset', readInContext: 'Lire en Contexte →',
      oldTestament: 'Ancien Testament', newTestament: 'Nouveau Testament', deuteroBooks: 'Deutérocanoniques / Apocryphes',
      chapterWord: 'Chapitre', psalmWord: 'Psaume', markRead: '○ Marquer Comme Lu', chapterDone: '✓ Chapitre Terminé',
      studyJournal: 'Carnet d’Étude', bookmarks: 'Signets', highlights: 'Surlignages', notes: 'Notes', progress: 'Progrès',
      allBooksTab: 'Tous', otTab: 'AT', dcTab: 'DC', ntTab: 'NT'
    },
    por: {
      brandTitle: 'A BÍBLIA SAGRADA', brandSub: '33 Idiomas · Sagradas Escrituras',
      heroKicker: '✠ A Bíblia Sagrada · 33 Idiomas · 35 Edições ✠', heroTitle: 'A Bíblia Sagrada',
      continueReading: 'Continuar Leitura', beginGenesis: 'Começar em Gênesis 1', randomChapter: 'Capítulo Aleatório',
      dailyMeditation: 'Meditação Bíblica do Dia', anotherVerse: '↻ Outro Versículo', readInContext: 'Ler no Contexto →',
      oldTestament: 'Antigo Testamento', newTestament: 'Novo Testamento', deuteroBooks: 'Deuterocanônicos / Apócrifos',
      chapterWord: 'Capítulo', psalmWord: 'Salmo', markRead: '○ Marcar Como Lido', chapterDone: '✓ Capítulo Concluído',
      studyJournal: 'Caderno de Estudo', bookmarks: 'Marcadores', highlights: 'Destaques', notes: 'Notas', progress: 'Progresso',
      allBooksTab: 'Todos', otTab: 'AT', dcTab: 'DC', ntTab: 'NT'
    },
    lat: {
      brandTitle: 'BIBLIA SACRA', brandSub: 'XXXIII Linguae · Sacra Scriptura',
      heroKicker: '✠ Sacra Scriptura · XXXIII Linguae · XXXV Editiones ✠', heroTitle: 'Biblia Sacra',
      continueReading: 'Perge Legere', beginGenesis: 'Incipe a Genesi 1', randomChapter: 'Capitulum Fortuitum',
      dailyMeditation: 'Meditatio Cotidiana', anotherVerse: '↻ Alius Versus', readInContext: 'Lege in Contextu →',
      oldTestament: 'Vetus Testamentum', newTestament: 'Novum Testamentum', deuteroBooks: 'Libri Deuterocanonici',
      chapterWord: 'Caput', psalmWord: 'Psalmus', markRead: '○ Signa ut Lectum', chapterDone: '✓ Caput Perlectum',
      studyJournal: 'Diarium Studii', bookmarks: 'Signacula', highlights: 'Notata', notes: 'Adnotationes', progress: 'Progressus',
      allBooksTab: 'Omnes', otTab: 'VT', dcTab: 'DC', ntTab: 'NT'
    }
  };

  CB.t = function (key, transId) {
    const info = CB.TRANSLATIONS[transId] || CB.TRANSLATIONS.webc;
    const dict = CB.UI_STRINGS[info.lang] || CB.UI_STRINGS.en;
    return dict[key] !== undefined ? dict[key] : (CB.UI_STRINGS.en[key] || key);
  };

  CB.isVulgatePsalms = function (transId) {
    const info = CB.TRANSLATIONS[transId];
    return Boolean(info && info.psalmSystem === 'vulgate');
  };

  CB.isRtl = function (transId) {
    const info = CB.TRANSLATIONS[transId];
    return Boolean(info && info.dir === 'rtl');
  };

  CB.hasBookInTranslation = function (transId, bookId) {
    return Boolean(CB.MANIFEST && CB.MANIFEST[transId] && CB.MANIFEST[transId].books && CB.MANIFEST[transId].books[bookId]);
  };
})();
