# Free ($0) Publishing Guide — The Holy Bible (Android, iPhone & Web)

Publish and share **The Holy Bible** worldwide for **$0 forever**—no Google Play $25 fee and no Apple $99/year fee required.

---

## 1. Already Live Right Now ($0 — Android, iPhone, iPad & PC)

- **Main App**: https://the-holy-bible.jptiusiargao.workers.dev
- **Public Download & QR Code Page**: https://the-holy-bible.jptiusiargao.workers.dev/download.html
- **Printable QR Code PNG**: `icons/qr-download.png` (ready for church slides, flyers, bulletins, and Facebook posts)

**How anyone goes 100% offline in 1 tap (Android & iPhone):**
1. Open the link (or scan the QR code) on Android Chrome or iPhone Safari and install to Home Screen.
2. Tap the phone icon (**📱**) → **Offline Packs** → tap **Save PH + EN Pack** or **Save All 35 Offline**.
3. Every saved Bible works 100% offline in Airplane Mode!

---

## 2. Build a Free Standalone Offline Android `.apk` (All 35 Editions Inside — $0)

You do **not** need Android Studio or a Mac. Free **GitHub Actions** builds your real ~50 MB offline Android `.apk` (with all 35 Bible editions embedded inside!) in the cloud automatically:

### Step A: Create a Free GitHub Account & Repository (2 Minutes)
1. Go to https://github.com/signup and create a free account (or sign in).
2. Click **`+`** (top right) → **New repository**:
   - Repository name: `holy-bible-app`
   - Visibility: **Public** *(Public repositories get unlimited free GitHub Actions build minutes!)*
   - Click **Create repository**.

### Step B: Upload Your `holy-bible-app` Folder
- **Easiest option (no command line needed)**: Install **GitHub Desktop** (https://desktop.github.com), choose **File → Add Local Repository**, pick your `holy-bible-app` folder, commit, and click **Publish repository**.
- *(Or if you install Git for Windows, ask me right here and I will push `holy-bible-app` for you!)*

### Step C: Run the 1-Click Cloud Build & Auto-Publish Free Release
1. In your GitHub repo, open the **Actions** tab.
2. Click **Build Google Play (.aab) & Apple App Store (iOS) Offline Releases** → click **Run workflow** → **Run workflow**.
3. Wait ~5 minutes. When finished:
   - Your **Releases** page (`https://github.com/<your-username>/holy-bible-app/releases/latest`) automatically publishes **`The-Holy-Bible-v1.0.0.apk`** ready for anyone to download for free!
   - Tell me your GitHub username (e.g., `your-username/holy-bible-app`) and I will link the **Download Android .apk** button directly onto `https://the-holy-bible.jptiusiargao.workers.dev/download.html`!

---

## 3. Publish Your Free `.apk` to Official $0 Android App Stores

Once GitHub Actions builds your release-signed `.apk` / `.aab`, you can publish it **totally free ($0 registration)** on these official Android stores using the ready descriptions, icons, and live Privacy Policy URL in `store-assets/STORE_LISTING.md`:

| Free Android Store | Registration Fee | Reach | Portal URL |
|---|---|---|---|
| **Samsung Galaxy Store** | **$0 Free** | All Samsung phones & tablets worldwide | https://seller.samsungapps.com |
| **Huawei AppGallery** | **$0 Free** | All Huawei & Honor phones (huge in PH & Asia) | https://developer.huawei.com |
| **Amazon Appstore** | **$0 Free** | Android phones & Amazon Fire tablets | https://developer.amazon.com/apps-and-games |
| **GitHub Releases + Your Cloudflare Download Page** | **$0 Free** | Direct download link + QR code anywhere | https://the-holy-bible.jptiusiargao.workers.dev/download.html |

> **Tip for Samsung / Huawei / Amazon Stores:** Create a free Android signing keystore once (instructions in `MOBILE_BUILD.md`) and add the 4 GitHub Secrets so GitHub Actions outputs a store-signed release `.apk`!
