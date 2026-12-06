# Google Play Store & Apple App Store Submission Package

Ready-to-paste metadata, assets checklist, privacy answers, and review notes for **`org.holybible.multilang`** (**The Holy Bible — 100% Offline Multi-Language App**).

---

## 1. Core App Identifiers & Live Legal URLs

| Field | Value |
|---|---|
| **App Name** | `The Holy Bible` |
| **Bundle ID / Package Name** | `org.holybible.multilang` |
| **Version** | `1.0.0` (Build / Version Code `1`) |
| **Category** | Google Play: **Books & Reference** · Apple App Store: **Reference** (Secondary: **Books**) |
| **Price** | Free (No Ads, No In-App Purchases, No Subscriptions) |
| **Content / Age Rating** | Google Play: **Everyone** · Apple App Store: **4+** |
| **Privacy Policy URL (Live HTTPS)** | `https://the-holy-bible.jptiusiargao.workers.dev/privacy.html` |
| **Support URL (Live HTTPS)** | `https://the-holy-bible.jptiusiargao.workers.dev/support.html` |
| **Marketing / Web App URL** | `https://the-holy-bible.jptiusiargao.workers.dev` |
| **Support Email** | `jptiusiargao@gmail.com` |

---

## 2. Store Listing Copy (Verified Within Official Character Limits)

### Apple App Store Subtitle *(30-char limit — 29 chars)*
```
33 Languages · 100% Offline
```

### Google Play Short Description *(80-char limit — 78 chars)*
```
Read, search & listen to the Holy Bible 100% offline in 33 languages (66/73).
```

### Full Description *(Google Play & Apple App Store)*
```
Read, study, search, compare, and listen to the complete Holy Bible 100% offline—with all 35 Bible editions across 33 world and Philippine languages (1,139,519 verses) built directly inside the app. Zero internet required after download, zero ads, and zero sign-up.

WELCOMING ALL CHRISTIAN TRADITIONS (66 & 73 BOOKS)
Switch effortlessly between the 66-Book Standard Canon (39 Old Testament + 27 New Testament) and the 73-Book Full Canon (+ Deuterocanonical / Apocryphal books: Tobit, Judith, Wisdom, Sirach, Baruch, 1–2 Maccabees) at any time.

ALL 33 LANGUAGES / 35 COMPLETE OFFLINE EDITIONS INCLUDED
• English (3 Editions): World English Bible (WEB), King James Version (KJV 1769), and Douay-Rheims Bible (DRB)
• Philippine Languages (5): Filipino (Tagalog), Cebuano, Kapampangan, Ilocano, and Hiligaynon (Ilonggo)
• Asia & Middle East (11): Chinese Mandarin (简体中文), Chinese Cantonese (繁體粵語), Chinese Fukien / Hokkien (閩南語), Korean (한국어), Japanese (日本語), Vietnamese (Tiếng Việt), Thai (ภาษาไทย), Indonesian (Bahasa Indonesia), Indian Hindi (हिन्दी), Farsi / Persian (فارسی · RTL), and Arabic (العربية · RTL)
• Europe & Latin (16): Latin (Vulgate), Spanish, French, Portuguese, Italian, German, Swiss (Zürcher Bibel), Dutch, Norwegian Bokmål, Norwegian Nynorsk, Swedish, Danish, Polish, Lithuanian, Croatian, and Russian

POWERFUL OFFLINE BIBLE STUDY FEATURES
• 100% Offline Access: All 35 complete Bibles work in Airplane Mode with zero extra downloads.
• Parallel Side-by-Side Comparison: Read any two languages or translations side by side (such as KJV + Tagalog, or WEB + Chinese) with synchronized chapters and automatic Psalm numbering alignment.
• Instant Full-Bible Search & Reference Jump: Jump directly to passages like "John 3:16", "Psalm 23", or "Juan 3:16", or search keywords across the entire Bible offline.
• On-Device Audio Narration: Listen to chapters aloud offline in the selected language using your device's built-in voices, with adjustable speed and verse-by-verse tracking.
• Personal Study Journal: Highlight verses in 5 colors, bookmark favorite passages, write personal notes, track your 66- or 73-book reading progress, and export/import JSON backups.
• Scripture Treasury & Life of Christ Guide: Explore 30 daily verses, curated topical readings, and a 20-passage journey through the Life of Christ across the Gospels.
• Distraction-Free Typography: Choose Parchment, Ivory, or dark Vespers themes, adjust font size, line spacing, and verse-by-verse or classic book layout, and swipe to turn chapters.
• Optional Cross-Device Cloud Sync: Everything stays private on your device by default, with an optional anonymous Sync Code if you choose to sync your study journal across devices.
```

### Apple App Store Keywords *(100-char limit — 98 chars)*
```
holy bible,offline bible,kjv,tagalog,cebuano,ilocano,kapampangan,study bible,parallel,audio,script
```
*(Or full 98-char word-clean variant: `holy bible,offline bible,kjv,tagalog,cebuano,ilocano,kapampangan,study bible,parallel,audio,verse`)*

---

## 3. Ready Graphics in `store-assets/` & `assets/`

- `store-assets/icon-playstore-512.png` — **512×512 PNG** (Google Play App Icon)
- `store-assets/feature-graphic-1024x500.png` — **1024×500 PNG** (Google Play Feature Graphic)
- `store-assets/icon-appstore-1024.png` — **1024×1024 Opaque RGB PNG, no alpha** (Apple App Store Icon)
- `assets/` — `icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png` (used automatically by `@capacitor/assets` to generate every Android adaptive icon/mipmap and iOS `AppIcon.appiconset` + splash screen)

---

## 4. Google Play Data Safety & Apple App Privacy Form Answers

| Question | Answer |
|---|---|
| Does your app collect or share user data by default? | **No** (all reading, search, bookmarks, highlights, notes, and offline voice work locally on-device with no login and no tracking). |
| Optional Cloud Sync note | If a user explicitly opts into **Cloud Sync**, only their study journal JSON (bookmarks/highlights/notes/reading progress) is synced under an anonymous random code (`BIBLE-XXXX-XXXX-XXXX`), encrypted in transit via HTTPS, not linked to personal identity, and deletable at any time. |
| Ads / Third-Party Analytics / Tracking (`NSPrivacyTracking`) | **None (`false`)** |
| Uses Non-Exempt Encryption (`ITSAppUsesNonExemptEncryption`) | **No (`false`)** — uses only standard OS HTTPS |
| Required Apple Privacy Manifest (`PrivacyInfo.xcprivacy`) | Automatically generated by `scripts/configure-native-stores.mjs` (declares `NSPrivacyAccessedAPICategoryUserDefaults`, reason `CA92.1`). |

---

## 5. App Review Notes (Paste into App Store Connect & Play Console)

```
The Holy Bible is a 100% offline multi-language Bible reader containing 35 public-domain / open-license Bible editions across 33 languages (1,139,519 verses) embedded directly inside the app binary.

- No login, account, or subscription is required.
- All 35 Bible editions, full-text search, parallel side-by-side comparison, bookmarks, highlights, notes, reading progress, and on-device Text-to-Speech work completely offline (including in Airplane Mode).
- Users can toggle between the 66-Book Standard Canon and 73-Book Full Canon from the sidebar or Aa Appearance menu.
- Cloud Sync inside Study Journal -> Cloud is strictly optional and anonymous (uses a random Sync Code with no email/account).
```
