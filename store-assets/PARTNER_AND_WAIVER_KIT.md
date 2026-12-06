# Zero-Cost ($0) Google Play & Apple App Store Publishing Kit

Complete, policy-compliant playbook to publish **The Holy Bible** (`org.holybible.multilang`) on **Google Play Store** and **Apple App Store** with **$0 out of your own pocket** and **$0 Mac hardware required**.

---

## Path A — Co-Publish Under an Existing Partner Organization ($0 for BOTH Stores, Fastest!)

Many **Philippine churches, dioceses, Christian schools/colleges, Bible ministries, and civic nonprofits** already maintain verified **Google Play Console** and **Apple Developer Organization** accounts.

### How to Set It Up Safely (100% Policy-Compliant — Zero Ban Risk)
1. **Never share passwords.** Ask the partner organization to invite your email officially:
   - **Google Play Console:** *Users and permissions → Invite new users* → grant **App Manager / Release Manager** access to *The Holy Bible*.
   - **Apple App Store Connect:** *Users and Access → `+`* → invite your Apple ID with **App Manager** role.
2. **List the Partner Organization as the Publisher/Seller** (satisfies Apple Guidelines **4.2.6** and **5.2.1**).
3. **Bonus Advantage:** Organization Play Console accounts are **exempt** from Google's 12-tester / 14-day closed testing requirement!
4. Paste the **App Review Notes** from `store-assets/STORE_LISTING.md` (and add 1 sentence: *"Submitted officially on behalf of [Organization Name] as our free offline Scripture study resource."*).

### Ready-to-Send Partner Proposal Email / Message

> **Subject:** Free Partnership Proposal: Publishing a 100% Offline 33-Language Holy Bible App (with 5 Philippine Languages)
>
> Dear [Pastor / School Principal / Ministry Director / IT Head],
>
> Greetings of peace!
>
> I have developed a completely free, ad-free, 100% offline **Holy Bible** mobile app (**The Holy Bible**) featuring **38 complete Bible editions across 33 world languages**, including **5 Philippine languages** (Tagalog, Cebuano, Kapampangan, Ilocano, and Hiligaynon) and **6 English translations** (WEB, Berean Standard Bible 2023, UnfoldingWord Simplified Text, Bible in Basic English, KJV, and Douay-Rheims).
>
> **Why I am reaching out:**
> - **100% Free & Offline Forever:** Works in Airplane Mode (ideal for students, rural communities, and islands with limited data), with zero ads, zero tracking, zero login, and zero monetization.
> - **100% Open-Licensed Scriptures:** Every included translation is verified Public Domain, CC0, or CC BY-SA 4.0—zero copyright risk.
> - **Already Built & Ready to Test Right Now:**
>   - Live Web/PWA Preview: https://the-holy-bible.jptiusiargao.workers.dev
>   - Direct Android APK Test Download: https://github.com/joepetetiu/holy-bible-app/releases/latest/download/The-Holy-Bible-Offline-33-Languages.apk
>   - Open-Source Code & Privacy Policy: https://github.com/joepetetiu/holy-bible-app
>
> Because this is a non-commercial ministry and educational resource, I would be honored if **[Organization / School / Church Name]** would adopt and publish it as a free official app under your verified **Google Play Console** and/or **Apple Developer Organization** account.
>
> - I can handle 100% of the technical builds, updates, icons, store descriptions, and privacy manifests via official **Users & Permissions** invitations (no password sharing needed).
> - There is zero cost to your organization, and all credits/branding can proudly list **[Organization Name]** as the publisher.
>
> Would you be open to a quick 10-minute demo or testing the app on your phone?
>
> Warm regards,  
> [Your Name]  
> [Your Contact / Email]

---

## Path B — Official Apple Developer Program Fee Waiver ($0/year for Accredited Schools & Eligible Nonprofits)

Apple waives the **$99/year** Apple Developer Program membership fee for eligible legal entities distributing **only free apps**:
- **Portal:** https://developer.apple.com/support/membership-fee-waiver/
- **Who Qualifies in the Philippines:**
  - **Accredited Educational Institutions (Worldwide Eligibility):** Any officially accredited school, college, or university in the Philippines can enroll as an Organization and request the fee waiver.
  - **Nonprofits / Government Entities:** Check availability during enrollment (Apple's general nonprofit/gov waiver list varies by region; the fee-waiver checkbox appears during Organization enrollment if supported for your entity type).

### Step-by-Step Checklist
1. **Request a Free D-U-N-S Number ($0):**
   - Look up or request your institution's free 9-digit D-U-N-S Number via Apple's free D-U-N-S lookup portal: https://developer.apple.com/enroll/duns-lookup/
   - Standard processing is **100% free** (typically 2–4 weeks in the Philippines — decline any paid "expedited" upsell offers).
   - Ensure the legal name and street address match your official school/SEC/DepEd/CHED registration exactly.
2. **Create an Organization Apple Account** using an official institutional email (e.g., `admin@yourschool.edu.ph`).
3. **Enroll as an Organization** at https://developer.apple.com/programs/enroll/:
   - Choose **Accredited Educational Institution** (or Nonprofit / Government).
   - Enter your D-U-N-S Number and authorized legal signatory contact (Apple will place a brief verification call to confirm authority).
   - Check **"Request a Membership Fee Waiver"** — confirm you will distribute **only free apps** with no Paid Applications Agreement.
4. **Once Approved ($0/year):** Use the Zero-Mac GitHub Actions CI upload below to publish straight from Windows!

---

## Path C — Zero-Mac Automated Apple App Store Connect Upload (From Windows via GitHub Actions!)

You do **NOT** need to buy a MacBook to publish to the Apple App Store. Our workflow `.github/workflows/build-mobile.yml` already runs free `macos-15` Xcode builds and supports automatic signed `.ipa` export + **App Store Connect / TestFlight upload** when you add these GitHub Repository Secrets (`Settings → Secrets and variables → Actions`):

| GitHub Secret | Where to Get It (In Browser on Windows — No Mac Needed!) |
|---|---|
| `APPLE_TEAM_ID` | Apple Developer Portal → **Membership Details** → 10-character Team ID |
| `APPSTORE_ISSUER_ID` | App Store Connect → **Users and Access → Integrations → App Store Connect API** |
| `APPSTORE_API_KEY_ID` | Same page → click **`+`** to create a Key (**App Manager** role) → copy Key ID |
| `APPSTORE_API_PRIVATE_KEY` | Download the `.p8` file once → paste full file contents (including `BEGIN/END PRIVATE KEY`) |
| `APPLE_CERT_P12_BASE64` | Base64 of your Apple Distribution `.p12` certificate *(generated via free OpenSSL on Windows + Apple Developer Portal CSR upload)* |
| `APPLE_CERT_PASSWORD` | Password you set when exporting the `.p12` certificate |
| `APPLE_PROVISIONING_PROFILE_BASE64` | Base64 of your App Store Distribution `.mobileprovision` for `org.holybible.multilang` (downloaded from Apple Developer Portal → Profiles) |

Once those secrets are set, run **Actions → Build Free Offline Android & Apple iOS Releases → Run workflow** — GitHub Actions automatically archives the signed `.ipa` and uploads it directly to **App Store Connect / TestFlight**!

---

## Path D — Covering Google Play's One-Time $25 Fee With $0 Out-of-Pocket

Google Play never waives its one-time **$25 USD (~₱1,450)** lifetime registration fee for new accounts. If you are opening your own Play Console account instead of co-publishing (Path A), here are legitimate ways to fund the one-time $25 without spending personal funds:

1. **Local Church / School Ministry Sponsorship:** Share the live app (`https://the-holy-bible.jptiusiargao.workers.dev`) and ask a church, parish, or alumni group to sponsor the one-time ₱1,450 Google Play registration so the app remains free forever.
2. **Faith-Tech Communities:** Post your working live demo & GitHub repo in **FaithTech** (https://faithtech.com) or **Indigitous** (https://indigitous.org) — Christian tech communities that actively help ship free Scripture apps.
3. **Open Collective / GitHub Sponsors:** Your repository now has an MIT `LICENSE` and public documentation — you can enable GitHub Sponsors or Open Collective ($0 setup) with a transparent $25 Play Store milestone goal.
4. **Personal Account 12-Tester Tip:** If using a Personal Play Console account, remember Google requires **12 testers opted into a Closed Test for 14 continuous days** (easy to organize with church/school/teacher friends who install the Play Store test link!). Organization accounts with a free D-U-N-S number skip this 12-tester gate completely.
