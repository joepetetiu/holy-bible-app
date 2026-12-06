# Free ($0) Publishing Guide — The Holy Bible (v1.0.4 · 33 Languages / 38 Editions)

Publish and distribute **The Holy Bible** worldwide for **$0 forever** across pre-installed Android app stores, F-Droid, Web/PWA, and direct APK — plus zero-out-of-pocket pathways for Google Play and Apple App Store.

---

## 1. Already Live Right Now ($0 — Android, iPhone, iPad & Desktop)

- **Live Offline Web / PWA App:** https://the-holy-bible.jptiusiargao.workers.dev
- **Public Download & Printable QR Page:** https://the-holy-bible.jptiusiargao.workers.dev/download.html
- **Direct 1-Tap Offline Android `.apk` (All 38 Bibles Built In):**  
  https://github.com/joepetetiu/holy-bible-app/releases/latest/download/The-Holy-Bible-Offline-33-Languages.apk
- **Open-Source GitHub Repository (MIT License):** https://github.com/joepetetiu/holy-bible-app
- **Printable QR Code PNG:** `icons/qr-download.png` (ready for church slides, classrooms, bulletins, and social posts)

---

## 2. Generate Your Free Permanent Android Signing Keystore (5 Minutes — Required Once for Stores!)

Before uploading your `.apk` / `.aab` to **Samsung Galaxy Store**, **Huawei AppGallery**, **Amazon Appstore**, or **Google Play**, create your own free permanent Android release keystore once so all future updates keep the same cryptographic signature:

1. Run this command on any PC with Java installed (or ask your assistant to generate it locally — **NEVER commit the `.jks` file to GitHub!**):
   ```bash
   keytool -genkeypair -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias holybible
   ```
2. Convert `release-keystore.jks` to Base64 (PowerShell):
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("release-keystore.jks")) | Set-Clipboard
   ```
3. In GitHub (`https://github.com/joepetetiu/holy-bible-app/settings/secrets/actions`), add 4 Repository Secrets:
   - `ANDROID_KEYSTORE_BASE64` — pasted Base64 text
   - `ANDROID_KEYSTORE_PASSWORD` — keystore password you chose
   - `ANDROID_KEY_ALIAS` — `holybible`
   - `ANDROID_KEY_PASSWORD` — key password you chose
4. Re-run **Actions → Build Free Offline Android (.apk / .aab) & Apple iOS Releases** → GitHub Actions automatically outputs a **store-signed release `.apk` AND `.aab`**!

> **Keep `release-keystore.jks` backed up safely** (USB + encrypted cloud backup). Never lose it or share it publicly.

---

## 3. Publish Today on 4 Real $0 App Stores (Zero Registration Fee!)

All store descriptions, icons (`store-assets/icon-playstore-512.png`), feature graphic (`store-assets/feature-graphic-1024x500.png`), Fastlane metadata (`fastlane/metadata/android/en-US/`), and live Privacy Policy (`https://the-holy-bible.jptiusiargao.workers.dev/privacy.html`) are ready to upload right now:

| Free App Store | Cost | Reach | How to Submit (5–10 Mins Each) |
|---|---|---|---|
| **Samsung Galaxy Store** | **$0 Free** | Pre-installed on every Samsung phone in PH & worldwide | Sign up at https://seller.samsungapps.com → *Add New Application* → upload release-signed `.apk` + copy metadata from `store-assets/STORE_LISTING.md` |
| **Huawei AppGallery** | **$0 Free** | Pre-installed on Huawei/Honor + installable on Android | Sign up at https://developer.huawei.com → *AppGallery Connect* → create Android app `org.holybible.multilang` → upload release `.apk`/`.aab` |
| **F-Droid / IzzyOnDroid** | **$0 Free** | Global open-source Android community (zero trackers) | **Fastest:** Open a free submission issue at https://gitlab.com/IzzyOnDroid/repo/-/issues pointing to `https://github.com/joepetetiu/holy-bible-app` (uses your GitHub Releases signed `.apk` + `fastlane/metadata/` automatically!). **Full F-Droid:** Submit `store-assets/FDROID_METADATA.yml` to `fdroiddata`. |
| **Amazon Appstore** | **$0 Free** | Amazon Fire Tablets & Fire TV | Sign up free at https://developer.amazon.com/apps-and-games → upload release-signed `.apk` |

---

## 4. Publishing on Google Play & Apple App Store for $0 Out-of-Pocket

See **`store-assets/PARTNER_AND_WAIVER_KIT.md`** for:
- **Path A:** Co-publishing under an existing church, school, diocese, or ministry Organization account ($0 for both Google Play & Apple App Store, plus skips Google's 12-tester rule).
- **Path B:** Apple's official **$0/year Developer Program Fee Waiver** for accredited schools/universities worldwide + free D-U-N-S checklist.
- **Path C:** **Zero-Mac** automated iOS `.ipa` upload to App Store Connect via our GitHub Actions workflow.
- **Path D:** Covering Google Play's one-time $25 (~₱1,450) fee via local ministry sponsorship, FaithTech/Indigitous, or Open Collective.
