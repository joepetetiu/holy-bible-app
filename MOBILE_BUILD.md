# Publishing The Holy Bible to Google Play Store & Apple App Store (100% Offline)

**All 35 Bible editions (33 languages · 1,139,519 verses)** are bundled directly inside the native Android (`.aab` / `.apk`) and iOS (`.ipa`) app package so the app works **100% offline in Airplane Mode** right after installation.

- **Uncompressed embedded Bible data**: `171.54 MB`
- **Compressed inside Play Store `.aab` / App Store `.ipa`**: **`~48.4 MB`** *(well under Google Play's 200 MB base limit and Apple's 200 MB cellular download threshold!)*
- **Zero startup network calls**: `scripts/prepare-mobile.mjs` strips external font links when preparing `www/` for native builds.
- **Live Legal URLs (Already Hosted on Cloudflare)**:
  - Privacy Policy: `https://the-holy-bible.jptiusiargao.workers.dev/privacy.html`
  - Support Page: `https://the-holy-bible.jptiusiargao.workers.dev/support.html`
  - Live Web/PWA App: `https://the-holy-bible.jptiusiargao.workers.dev`

---

## Step 1: Build the Store Binaries (No Mac or Android Studio Needed via GitHub Actions!)

This repo includes a full release workflow at `.github/workflows/build-mobile.yml` that automatically:
1. Bundles **all 35 offline Bible editions** into `www/` (`npm run prepare:www`).
2. Generates every Android adaptive icon, mipmap, splash screen, and iOS `AppIcon.appiconset` from `assets/`.
3. Patches Android to **API 35 (Android 15)** and injects Apple's mandatory **`PrivacyInfo.xcprivacy`** + **`ITSAppUsesNonExemptEncryption = false`** (`scripts/configure-native-stores.mjs`).
4. Builds the **Google Play `.aab`**, installable **Android `.apk`**, and **App Store–ready iOS Xcode workspace**.

### A. One-Time Android Release Keystore (for Google Play Signing)
Run once on any machine with JDK 17+ (`keytool`) to create your permanent Google Play upload key:
```bash
keytool -genkeypair -v -keystore release-keystore.jks -alias holybible -keyalg RSA -keysize 2048 -validity 10000
```
Then base64-encode `release-keystore.jks` and add these 4 repository secrets in **GitHub → Settings → Secrets and variables → Actions**:
- `ANDROID_KEYSTORE_BASE64` — base64 contents of `release-keystore.jks`
- `ANDROID_KEYSTORE_PASSWORD` — keystore password
- `ANDROID_KEY_ALIAS` — `holybible`
- `ANDROID_KEY_PASSWORD` — key password
- *(Optional for iOS)* `APPLE_TEAM_ID` — your 10-character Apple Developer Team ID

*(Keep `release-keystore.jks` backed up safely — never commit it to Git!)*

### B. Run the Cloud Build
1. Push `holy-bible-app` to a GitHub repository.
2. Open **Actions → Build Google Play (.aab) & Apple App Store (iOS) Offline Releases → Run workflow**.
3. Download the artifacts:
   - **`The-Holy-Bible-GooglePlay-AAB-v1.0.0`** → contains signed **`app-release.aab`** (upload directly to Google Play Console!).
   - **`The-Holy-Bible-Android-APK-v1.0.0`** → direct-install `.apk` for testing on Android phones.
   - **`The-Holy-Bible-AppStore-iOS-v1.0.0`** → store-configured Xcode project (open `ios/App/App.xcworkspace` on a Mac → select your Apple Developer Team → **Product → Archive → Distribute App → App Store Connect**).

---

## Step 2: Upload to Google Play Console

1. Create a Google Play Developer account at https://play.google.com/console (one-time $25 fee).
2. Click **Create app** → Name: **The Holy Bible** → Free → App.
3. Paste the ready metadata, Privacy Policy URL, Data Safety answers, and Review Notes from `store-assets/STORE_LISTING.md`.
4. Upload ready graphics from `store-assets/`:
   - App icon: `store-assets/icon-playstore-512.png` (`512×512`)
   - Feature graphic: `store-assets/feature-graphic-1024x500.png` (`1024×500`)
   - Phone & tablet screenshots (at least 2 phone screenshots).
5. Go to **Testing / Production → Create new release** → upload **`app-release.aab`** → **Save → Roll out**.

---

## Step 3: Upload to Apple App Store Connect

1. Enroll in the Apple Developer Program at https://developer.apple.com ($99/year).
2. Open https://appstoreconnect.apple.com → **My Apps → `+` → New App**:
   - Platform: **iOS** · Name: **The Holy Bible** · Bundle ID: **`org.holybible.multilang`** · SKU: `the-holy-bible-offline`.
3. Paste the Subtitle, Description, Keywords, Privacy Policy URL, Support URL, App Privacy answers, and Review Notes from `store-assets/STORE_LISTING.md`.
4. On macOS with Xcode 16+, open `ios/App/App.xcworkspace` (either from the GitHub Actions artifact or built locally via `npm install && npm run ios:init`):
   - Select **Signing & Capabilities** → choose your **Team**.
   - Select **Any iOS Device (arm64)** → **Product → Archive** → **Distribute App → App Store Connect → Upload**.
5. Select the uploaded build in App Store Connect, attach iPhone 6.7" & iPad screenshots, and click **Submit for Review**.

---

## Local Build Commands (Optional — Non-OneDrive Folder Recommended)

Copy `holy-bible-app` to a local non-OneDrive path (e.g., `C:\Projects\holy-bible-app`) before running `npm install`:

```bash
# Android (Google Play .aab)
npm install
npm run android:init
cd android && ./gradlew bundleRelease

# iOS (macOS + Xcode + CocoaPods)
npm install
npm run ios:init
npm run ios:open
```
