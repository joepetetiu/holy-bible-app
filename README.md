# The Holy Bible — 33-Language / 38-Edition Complete Offline Web & Mobile App

A complete, inclusive, 100% offline **Holy Bible** application for **Android (Google Play), iPhone / iPad (Apple App Store), and Web** across **33 languages / 38 editions** (**1,232,682 verified Scripture verses**), supporting both the **66-Book Standard Canon** (39 OT + 27 NT) and the **73-Book Full Canon** (+ 7 Deuterocanonical / Apocryphal books), welcoming readers of all Christian traditions.

## All 33 Languages / 38 Complete Offline Bible Editions

### English Editions (6)
- **World English Bible (`WEB`)** — Modern English (**66 & 73 Books**)
- **Berean Standard Bible (`BSB`, 2023)** — Contemporary Modern English (**Public Domain / CC0 · 66 Books**)
- **UnfoldingWord Simplified Text (`UST`)** — Thought-for-Thought Everyday Easy-Read English (**CC BY-SA 4.0 · 66 Books**)
- **Bible in Basic English (`BBE`)** — Simple Plain English (**Public Domain · 66 Books**)
- **King James Version (`KJV`, 1769)** — Classic Historic English (**66 & 73 Books incl. Apocrypha**)
- **Douay-Rheims Bible (`DRB`, 1899)** — Traditional Latin Vulgate English (**66 & 73 Books**)

### Philippine Languages (5)
- **Filipino (Tagalog)** — *Ang Banal na Bibliya* (`TGL`, 66 books + optional 73-book view)
- **Cebuano** — *Ang Pulong sa Dios* (`CEB`, 66 books + optional 73-book view)
- **Kapampangan** — *Ing Mayap a Balita Biblia* (`PAM`, 66 books + optional 73-book view)
- **Ilocano (Iloko)** — *Ti Biblia* (`ILO`, 66 books + optional 73-book view)
- **Hiligaynon (Ilonggo)** — *Ang Pulong Sang Dios* (`HIL`, 66 books + optional 73-book view)

### Asia & Middle East (11)
- **Chinese Mandarin (简体中文)** — *新标点和合本* (`ZH-M`, 66 books + optional 73-book view)
- **Chinese Cantonese (繁體粵語)** — *思高聖經 Studium Biblicum* (`ZH-C`, **Full 73 Books**)
- **Chinese Fukien / Hokkien (閩南語 / 台語)** — *現代台語譯本* (`ZH-F`, 66 books + optional 73-book view)
- **Korean (한국어)** — *성경* (`KOR`, 66 books + optional 73-book view)
- **Japanese (日本語)** — *聖書 口語訳 1955* (`JPN`, 66 books + optional 73-book view)
- **Vietnamese (Tiếng Việt)** — *Kinh Thánh Tiếng Việt (1934)* (`VIE`, 66 books + optional 73-book view)
- **Thai (ภาษาไทย)** — *พระคัมภีร์ภาษาไทย* (`THA`, 66 books + optional 73-book view)
- **Indonesian (Bahasa Indonesia)** — *Alkitab Yang Terbuka* (`IND`, 66 books + optional 73-book view)
- **Indian — Hindi (हिन्दी)** — *इंडियन रिवाइज्ड वर्जन हिंदी* (`HIN`, 66 books + optional 73-book view)
- **Farsi / Persian (فارسی · RTL)** — *کتاب مقدس فارسی* (`FAS`, 66 books + optional 73-book view)
- **Arabic (العربية · RTL)** — *الكتاب المقدس باللغة العربية (فان دايك)* (`ARB`, 66 books + optional 73-book view)

### Western, Central Europe & Latin (8 Additional)
- **Latina (Latin)** — *Biblia Sacra Vulgata (1598)* (`VUL`, **Full 73 Books**)
- **Italian (Italiano)** — *Bibbia Italiana* (`ITA`, 66 books + optional 73-book view)
- **Spanish (Español)** — *Santa Biblia Libre* (`SBL`, **Full 73 Books**)
- **French (Français)** — *Sainte Bible néo-Crampon* (`NCL`, **Full 73 Books**)
- **Portuguese (Português)** — *Bíblia Portuguesa Mundial* (`BPM`, **Full 73 Books**)
- **German (Deutsch)** — *Menge-Bibel (1939)* (`DEU`, **Full 73 Books**)
- **Swiss (Schweiz)** — *Zürcher Bibel (1931)* (`CH`, 66 books + optional 73-book view)
- **Dutch (Nederlands)** — *Nederlandse Bijbel (1939)* (`NLD`, **Full 73 Books**)

### Nordic & Eastern Europe (8)
- **Norwegian Bokmål** — *Bibelen 1978/85 Bokmål* (`NOB`, 66 books + optional 73-book view)
- **Norwegian Nynorsk** — *Bibelen 1978/85 Nynorsk* (`NNO`, 66 books + optional 73-book view)
- **Swedish (Svenska)** — *Svenska Folkbibeln* (`SWE`, 66 books + optional 73-book view)
- **Danish (Dansk)** — *Dansk Bibel 1931* (`DAN`, 66 books + optional 73-book view)
- **Polish (Polski)** — *Święta Biblia* (`POL`, 66 books + optional 73-book view)
- **Lithuanian (Lietuvių)** — *Biblija arba Šventasis Raštas* (`LIT`, 66 books + optional 73-book view)
- **Croatian (Hrvatski)** — *Sveta Biblija* (`HRV`, **Full 73 Books**)
- **Russian (Русский)** — *Синодальный перевод Библии* (`RUS`, **Full 73 Books**)

## Live Cloudflare Deployment (Workers + Static Assets + D1)

- **Live Web & Mobile App URL**: https://the-holy-bible.jptiusiargao.workers.dev
- **Privacy Policy URL**: https://the-holy-bible.jptiusiargao.workers.dev/privacy.html
- **Support URL**: https://the-holy-bible.jptiusiargao.workers.dev/support.html
- **Cloudflare Worker**: `the-holy-bible` (all 35 Bible editions via Workers Static Assets + global `/api/tts` audio proxy + `/api/sync` Cloud Sync API)
- **Cloudflare D1 Database**: `holy-bible-db` (`e46d1143-7419-4974-b2e8-9467decc5e3f`, APAC with auto read-replication)
- **Re-deploy after edits**:
  ```bash
  node scripts/build-cloudflare.mjs
  cf deploy --prebuilt
  node scripts/build-cloudflare.mjs --clean
  ```

## Publishing to Google Play & Apple App Store (100% Offline)

See `MOBILE_BUILD.md` and `store-assets/STORE_LISTING.md` for complete build, signing, graphics, and upload steps. All 35 Bible editions (`~48.6 MB` compressed) are bundled inside the app package for 100% offline use.

## How to Open Locally

1. **Cloudflare Global Edge (Recommended)**: Open https://the-holy-bible.jptiusiargao.workers.dev
2. **Instant Offline (Zero Server Required)**: Double-click `index.html` directly in Chrome, Edge, Firefox, or Safari.
3. **Local Web Server**: Double-click `start.bat` or run `node server.mjs` and open `http://127.0.0.1:4173`.
