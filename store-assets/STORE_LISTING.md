# Google Play Store, Apple App Store & Free Store Submission Package

Ready-to-paste metadata, verified graphics, privacy declarations (**Data Not Collected**), and store review notes for **`org.holybible.multilang`** (**The Holy Bible — 100% Offline Multi-Language App**).

---

## 1. Core App Identifiers & Live Legal URLs

| Field | Value |
|---|---|
| **App Name** | `The Holy Bible` |
| **Bundle ID / Package Name** | `org.holybible.multilang` |
| **Version** | `1.0.5` (Build / Version Code `5` — Release-Signed) |
| **Category** | Google Play: **Books & Reference** · Apple App Store: **Reference** (Secondary: **Books**) |
| **Price** | Free (No Ads, No In-App Purchases, No Subscriptions) |
| **Content / Age Rating** | Google Play: **Everyone** · Apple App Store: **4+** |
| **License** | MIT Open Source (App Code) · Verified Public Domain / CC0 / CC BY-SA 4.0 (All 38 Bible Texts) |
| **Privacy Policy URL (Live HTTPS)** | `https://the-holy-bible.jptiusiargao.workers.dev/privacy.html` |
| **Support URL (Live HTTPS)** | `https://the-holy-bible.jptiusiargao.workers.dev/support.html` |
| **Marketing / Web App URL** | `https://the-holy-bible.jptiusiargao.workers.dev` |
| **Source Repository** | `https://github.com/joepetetiu/holy-bible-app` |
| **Support Email** | `jptiusiargao@gmail.com` |

---

## 2. Store Listing Copy (Verified Within Official Character Limits)

### Apple App Store Subtitle *(30-char limit — 27 chars)*
```
33 Languages · 100% Offline
```

### Google Play Short Description *(80-char limit — 80 chars)*
```
Read, search & listen to the Holy Bible 100% offline in 33 languages (38 Bibles)
```

### Full Description *(Google Play, Apple App Store, Samsung Galaxy Store & Huawei AppGallery)*
```
Read, study, search, compare, share, and listen to the complete Holy Bible 100% offline—with all 38 Bible editions across 33 world and Philippine languages (1,232,682 verses) built directly inside the app. Zero internet required after download, zero ads, zero tracking, and zero sign-up.

WELCOMING ALL CHRISTIAN TRADITIONS (66 & 73 BOOKS)
Switch effortlessly between the 66-Book Standard Canon (39 Old Testament + 27 New Testament) and the 73-Book Full Canon (+ Deuterocanonical / Apocryphal books: Tobit, Judith, Wisdom, Sirach, Baruch, 1–2 Maccabees) at any time.

ALL 33 LANGUAGES / 38 COMPLETE OFFLINE EDITIONS INCLUDED
• English (6 Editions): World English Bible (WEB), Berean Standard Bible (BSB 2023), UnfoldingWord Simplified Text (UST — Everyday Thought-for-Thought), Bible in Basic English (BBE), King James Version (KJV 1769), and Douay-Rheims Bible (DRB)
• Philippine Languages (5): Filipino (Tagalog), Cebuano, Kapampangan, Ilocano, and Hiligaynon (Ilonggo)
• Asia & Middle East (11): Chinese Mandarin (简体中文), Chinese Cantonese (繁體粵語), Chinese Fukien / Hokkien (閩南語), Korean (한국어), Japanese (日本語), Vietnamese (Tiếng Việt), Thai (ภาษาไทย), Indonesian (Bahasa Indonesia), Indian Hindi (हिन्दी), Farsi / Persian (فارسی · RTL), and Arabic (العربية · RTL)
• Europe & Latin (16): Latin (Vulgate), Spanish, French, Portuguese, Italian, German, Swiss (Zürcher Bibel), Dutch, Norwegian Bokmål, Norwegian Nynorsk, Swedish, Danish, Polish, Lithuanian, Croatian, and Russian

POWERFUL 100% OFFLINE BIBLE STUDY FEATURES
• 100% Offline Access: All 38 complete Bibles work in Airplane Mode with zero extra downloads.
• Parallel Side-by-Side Comparison: Read any two languages or translations side by side (such as BSB + Tagalog, UST + Cebuano, or WEB + Chinese) with synchronized chapters and automatic Psalm numbering alignment.
• Instant Full-Bible Search & Reference Jump: Jump directly to passages like "John 3:16", "Psalm 23", or "Juan 3:16", or search keywords across the entire Bible offline.
• On-Device Audio Narration: Listen to chapters aloud offline in the selected language using your device's built-in voices, with adjustable speed and verse-by-verse tracking.
• Native Share Sheet & Offline Daily Verse Reminder: Share formatted verses directly to messaging apps and opt into an offline daily morning Scripture reminder.
• Personal Study Journal: Highlight verses in 5 colors, bookmark favorite passages, write personal notes, track your 66- or 73-book reading progress, and export/import local JSON backups—100% private on your device.
• Distraction-Free Typography: Choose Parchment, Ivory, or dark Vespers themes, adjust font size, line spacing, and verse-by-verse or classic book layout, and swipe to turn chapters.
```

### Apple App Store Keywords *(100-char limit — 99 chars)*
```
holy bible,offline bible,bsb,kjv,tagalog,cebuano,ilocano,kapampangan,study bible,parallel,audio,app
```

---

## 3. Ready Graphics in `store-assets/`, `fastlane/` & `assets/`

- `store-assets/icon-playstore-512.png` — **512×512 PNG** (Google Play / Samsung / Huawei App Icon)
- `store-assets/feature-graphic-1024x500.png` — **1024×500 PNG** (Google Play / Galaxy Store Feature Graphic)
- `store-assets/icon-appstore-1024.png` — **1024×1024 Opaque RGB PNG, zero alpha** (Apple App Store Icon)
- `store-assets/screenshots/android-playstore/` — **5 Phone Screenshots (1080×1920 PNG)** for Google Play, Samsung Galaxy Store & Huawei AppGallery
- `store-assets/screenshots/ios-appstore-6.7/` — **5 iPhone 6.7"/6.9" Screenshots (1290×2796 PNG)** for Apple App Store Connect
- `store-assets/screenshots/ios-ipad-12.9/` — **3 iPad / Tablet Screenshots (2048×2732 PNG)** for Apple iPad & Google Play Tablet
- `fastlane/metadata/android/en-US/` — Standard store text, changelogs, icon, banner & `phoneScreenshots/` auto-read by **F-Droid**, **IzzyOnDroid**, and **Google Play Fastlane**
- `assets/` — `icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png` (used automatically by `@capacitor/assets` to generate every Android adaptive icon/mipmap and iOS `AppIcon.appiconset` + splash screen)

---

## 4. Google Play Data Safety & Apple App Privacy Form Answers

| Question | Answer |
|---|---|
| Does your app collect or share ANY user data? | **No — Data Not Collected.** 100% of Scripture texts, full-Bible search, bookmarks, highlights, notes, reading progress, audio TTS, and daily verse reminders run completely locally on the user's device. |
| Account / Login Required? | **No** |
| Ads / Third-Party Analytics / Tracking (`NSPrivacyTracking`) | **None (`false`)** |
| Uses Non-Exempt Encryption (`ITSAppUsesNonExemptEncryption`) | **No (`false`)** |
| Required Apple Privacy Manifest (`PrivacyInfo.xcprivacy`) | Automatically generated by `scripts/configure-native-stores.mjs` (declares `NSPrivacyAccessedAPICategoryUserDefaults`, reason `CA92.1`). |

---

## 5. App Review Notes (Tailored for Apple Guidelines 4.2, 4.3, 4.2.6 & 5.2.1 + Google Play)

Paste this directly into **App Store Connect → App Review Information → Notes** (and Google Play review notes if prompted):

```
The Holy Bible (org.holybible.multilang) is a 100% offline, open-source multi-language Scripture study application with 38 complete public-domain / CC0 / CC BY-SA 4.0 Bible editions across 33 world and Philippine languages (1,232,682 verses) embedded directly inside the application binary.

Native Offline Capabilities (Guideline 4.2):
1. Complete Offline Database: All 38 complete Bibles (including 5 Philippine languages: Tagalog, Cebuano, Kapampangan, Ilocano, Hiligaynon, plus 6 English editions: WEB, BSB 2023, UST Simplified, BBE, KJV, DRB) and full-Bible search work 100% offline in Airplane Mode with zero network access required.
2. Native Device Integrations: On-device Text-to-Speech chapter narration (@capacitor-community/text-to-speech), native OS Share Sheet (@capacitor/share), opt-in offline Daily Verse morning notifications (@capacitor/local-notifications inside the Aa menu), haptic chapter-turn gestures (@capacitor/haptics), and native edge-to-edge system bar theming.
3. No Login, No Ads, No Tracking: Zero user accounts, zero in-app purchases, zero analytics, and zero data collection. All bookmarks, highlights, notes, and reading progress stay locally on-device with local JSON backup export/import.

Licensing & Originality (Guidelines 4.3 & 5.2.1):
- Custom-built open-source codebase (MIT License, https://github.com/joepetetiu/holy-bible-app) with unique 66-book / 73-book canon switching, synchronized side-by-side parallel translation comparison, and rare Philippine regional language coverage.
- All 38 included Bible translations are verified Public Domain / CC0 (37 editions) or CC BY-SA 4.0 (unfoldingWord Simplified Text, properly attributed in LICENSE and the in-app About panel).
```
