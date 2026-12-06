/**
 * Post-sync native store configuration patcher for Google Play Store & Apple App Store.
 *
 * Run after `npx cap add android/ios && npx cap sync`:
 *   node scripts/configure-native-stores.mjs --platform=android
 *   node scripts/configure-native-stores.mjs --platform=ios
 *   node scripts/configure-native-stores.mjs --platform=all
 *
 * Environment overrides (optional):
 *   APP_VERSION_NAME=1.0.0
 *   APP_VERSION_CODE=1
 *   APPLE_TEAM_ID=XXXXXXXXXX
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const platformArg = (process.argv.find(a => a.startsWith('--platform=')) || '--platform=all').slice('--platform='.length);
const VERSION_NAME = process.env.APP_VERSION_NAME || '1.0.0';
const VERSION_CODE = Number(process.env.APP_VERSION_CODE || 1);
const APPLE_TEAM_ID = (process.env.APPLE_TEAM_ID || '').trim();

function configureAndroid() {
  const androidDir = path.join(ROOT, 'android');
  if (!fs.existsSync(androidDir)) {
    console.log('ℹ android/ directory not found yet (run `npx cap add android` first). Skipping Android patch.');
    return;
  }

  // 1. Update android/variables.gradle to target Android 15 (API 35) — required by Google Play
  const varsPath = path.join(androidDir, 'variables.gradle');
  if (fs.existsSync(varsPath)) {
    let vars = fs.readFileSync(varsPath, 'utf8');
    vars = vars
      .replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 24')
      .replace(/compileSdkVersion\s*=\s*\d+/, 'compileSdkVersion = 35')
      .replace(/targetSdkVersion\s*=\s*\d+/, 'targetSdkVersion = 35');
    fs.writeFileSync(varsPath, vars, 'utf8');
    console.log('✓ Updated android/variables.gradle (minSdk=24, compileSdk=35, targetSdk=35)');
  }

  // 2. Patch android/app/build.gradle for release versionCode/versionName + Play Store keystore signing
  const appGradlePath = path.join(androidDir, 'app', 'build.gradle');
  if (fs.existsSync(appGradlePath)) {
    let gradle = fs.readFileSync(appGradlePath, 'utf8');
    gradle = gradle
      .replace(/versionCode\s+\d+/, `versionCode ${VERSION_CODE}`)
      .replace(/versionName\s+"[^"]*"/, `versionName "${VERSION_NAME}"`);

    if (!gradle.includes('keystoreProperties')) {
      const signingBlock = `
    def keystorePropertiesFile = rootProject.file("keystore.properties")
    def keystoreProperties = new Properties()
    if (keystorePropertiesFile.exists()) {
        keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
    }

    signingConfigs {
        release {
            if (keystorePropertiesFile.exists()) {
                storeFile file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
            }
        }
    }

    buildTypes {
        release {
            if (keystorePropertiesFile.exists()) {
                signingConfig signingConfigs.release
            }`;
      gradle = gradle.replace(/buildTypes\s*\{\s*release\s*\{/, signingBlock);
    }

    fs.writeFileSync(appGradlePath, gradle, 'utf8');
    console.log(`✓ Configured android/app/build.gradle (v${VERSION_NAME} / code ${VERSION_CODE} + release signing support)`);
  }

  // 3. Patch AndroidManifest.xml (strict HTTPS + Android 13+ local notification permission)
  const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
  if (fs.existsSync(manifestPath)) {
    let manifest = fs.readFileSync(manifestPath, 'utf8');
    if (!manifest.includes('android:usesCleartextTraffic')) {
      manifest = manifest.replace('<application', '<application\n        android:usesCleartextTraffic="false"');
    }
    if (!manifest.includes('android.permission.POST_NOTIFICATIONS')) {
      manifest = manifest.replace(
        '</manifest>',
        '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>'
      );
    }
    fs.writeFileSync(manifestPath, manifest, 'utf8');
    console.log('✓ Verified android/app/src/main/AndroidManifest.xml (usesCleartextTraffic=false, POST_NOTIFICATIONS)');
  }

  // 4. Patch MainActivity.java for Android 10–15+ edge-to-edge safe system bar insets & dynamic theme bar coloring
  const mainActivityPath = path.join(
    androidDir, 'app', 'src', 'main', 'java', 'org', 'holybible', 'multilang', 'MainActivity.java'
  );
  if (fs.existsSync(path.dirname(mainActivityPath))) {
    const mainActivityJava = `package org.holybible.multilang;

import android.annotation.SuppressLint;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @SuppressLint("AddJavascriptInterface")
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        applySystemBarAppearance("#FBF8F1", true);

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            webView.addJavascriptInterface(new SystemBarBridge(), "HolyBibleNative");

            // Keep WebView cleanly inset below the status bar / display cutout and above the navigation bar & keyboard
            ViewCompat.setOnApplyWindowInsetsListener(webView, (v, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars()
                        | WindowInsetsCompat.Type.displayCutout()
                        | WindowInsetsCompat.Type.ime()
                );
                ViewGroup.LayoutParams lp = v.getLayoutParams();
                if (lp instanceof ViewGroup.MarginLayoutParams) {
                    ViewGroup.MarginLayoutParams mlp = (ViewGroup.MarginLayoutParams) lp;
                    if (mlp.leftMargin != bars.left || mlp.topMargin != bars.top
                        || mlp.rightMargin != bars.right || mlp.bottomMargin != bars.bottom) {
                        mlp.setMargins(bars.left, bars.top, bars.right, bars.bottom);
                        v.setLayoutParams(mlp);
                    }
                }
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(webView);
        }
    }

    @SuppressWarnings("deprecation")
    private void applySystemBarAppearance(String colorHex, boolean lightBars) {
        runOnUiThread(() -> {
            try {
                int color = Color.parseColor(colorHex);
                Window window = getWindow();
                View decor = window.getDecorView();
                decor.setBackgroundColor(color);

                View content = findViewById(android.R.id.content);
                if (content != null) {
                    content.setBackgroundColor(color);
                }
                if (this.bridge != null && this.bridge.getWebView() != null) {
                    View parent = (View) this.bridge.getWebView().getParent();
                    if (parent != null) {
                        parent.setBackgroundColor(color);
                    }
                }

                window.setStatusBarColor(color);
                window.setNavigationBarColor(color);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    window.setNavigationBarContrastEnforced(false);
                }

                WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decor);
                if (controller != null) {
                    controller.setAppearanceLightStatusBars(lightBars);
                    controller.setAppearanceLightNavigationBars(lightBars);
                }
            } catch (Exception ignored) {
            }
        });
    }

    private class SystemBarBridge {
        @JavascriptInterface
        public void setSystemBars(String colorHex, boolean lightBars) {
            applySystemBarAppearance(colorHex, lightBars);
        }
    }
}
`;
    fs.writeFileSync(mainActivityPath, mainActivityJava, 'utf8');
    console.log('✓ Patched MainActivity.java with Android 10–15+ edge-to-edge WindowInsets & dynamic system bar theme bridge');
  }
}

function configureIos() {
  const iosAppDir = path.join(ROOT, 'ios', 'App', 'App');
  if (!fs.existsSync(iosAppDir)) {
    console.log('ℹ ios/App/App directory not found yet (run `npx cap add ios` first). Skipping iOS patch.');
    return;
  }

  // 1. Write mandatory Apple Privacy Manifest (PrivacyInfo.xcprivacy — required since May 2024)
  const privacyManifest = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>NSPrivacyTracking</key>
  <false/>
  <key>NSPrivacyTrackingDomains</key>
  <array/>
  <key>NSPrivacyCollectedDataTypes</key>
  <array/>
  <key>NSPrivacyAccessedAPITypes</key>
  <array>
    <dict>
      <key>NSPrivacyAccessedAPIType</key>
      <string>NSPrivacyAccessedAPICategoryUserDefaults</string>
      <key>NSPrivacyAccessedAPITypeReasons</key>
      <array>
        <string>CA92.1</string>
      </array>
    </dict>
  </array>
</dict>
</plist>
`;
  fs.writeFileSync(path.join(iosAppDir, 'PrivacyInfo.xcprivacy'), privacyManifest, 'utf8');
  console.log('✓ Created mandatory Apple PrivacyInfo.xcprivacy manifest');

  // 2. Patch Info.plist (Export Compliance ITSAppUsesNonExemptEncryption=false + Display Name + Version)
  const infoPlistPath = path.join(iosAppDir, 'Info.plist');
  if (fs.existsSync(infoPlistPath)) {
    let plist = fs.readFileSync(infoPlistPath, 'utf8');

    const ensureKey = (key, valueXml) => {
      const re = new RegExp(`<key>${key}</key>\\s*<[^>]+>(?:[^<]*</[^>]+>)?`, 'm');
      if (re.test(plist)) {
        plist = plist.replace(re, `<key>${key}</key>\n\t${valueXml}`);
      } else {
        plist = plist.replace('</dict>\n</plist>', `\t<key>${key}</key>\n\t${valueXml}\n</dict>\n</plist>`);
      }
    };

    ensureKey('CFBundleDisplayName', '<string>The Holy Bible</string>');
    ensureKey('CFBundleShortVersionString', `<string>${VERSION_NAME}</string>`);
    ensureKey('CFBundleVersion', `<string>${VERSION_CODE}</string>`);
    ensureKey('ITSAppUsesNonExemptEncryption', '<false/>');

    fs.writeFileSync(infoPlistPath, plist, 'utf8');
    console.log(`✓ Patched ios/App/App/Info.plist (v${VERSION_NAME} / build ${VERSION_CODE}, ITSAppUsesNonExemptEncryption=false)`);
  }

  // 3. Ensure PrivacyInfo.xcprivacy is included in Xcode project Resources build phase
  const pbxPath = path.join(ROOT, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
  if (fs.existsSync(pbxPath)) {
    let pbx = fs.readFileSync(pbxPath, 'utf8');
    if (!pbx.includes('PrivacyInfo.xcprivacy')) {
      const fileRefId = 'AABBCCDD1122334455667701';
      const buildFileId = 'AABBCCDD1122334455667702';

      pbx = pbx.replace(
        '/* Begin PBXBuildFile section */',
        `/* Begin PBXBuildFile section */\n\t\t${buildFileId} /* PrivacyInfo.xcprivacy in Resources */ = {isa = PBXBuildFile; fileRef = ${fileRefId} /* PrivacyInfo.xcprivacy */; };`
      );
      pbx = pbx.replace(
        '/* Begin PBXFileReference section */',
        `/* Begin PBXFileReference section */\n\t\t${fileRefId} /* PrivacyInfo.xcprivacy */ = {isa = PBXFileReference; lastKnownFileType = text.xml; path = PrivacyInfo.xcprivacy; sourceTree = "<group>"; };`
      );
      pbx = pbx.replace(
        /(Info\.plist \*\/,)/,
        `$1\n\t\t\t\t${fileRefId} /* PrivacyInfo.xcprivacy */,`
      );
      pbx = pbx.replace(
        /(isa = PBXResourcesBuildPhase;[\s\S]*?files = \()/,
        `$1\n\t\t\t\t${buildFileId} /* PrivacyInfo.xcprivacy in Resources */,`
      );
      fs.writeFileSync(pbxPath, pbx, 'utf8');
      console.log('✓ Registered PrivacyInfo.xcprivacy inside App.xcodeproj Resources build phase');
    }
  }

  // 4. Write ExportOptions.plist template for App Store Connect IPA export
  const exportPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>app-store-connect</string>
  <key>signingStyle</key>
  <string>automatic</string>
  <key>uploadSymbols</key>
  <true/>
${APPLE_TEAM_ID ? `  <key>teamID</key>\n  <string>${APPLE_TEAM_ID}</string>\n` : ''}</dict>
</plist>
`;
  fs.writeFileSync(path.join(ROOT, 'ios', 'App', 'ExportOptions.plist'), exportPlist, 'utf8');
  console.log('✓ Generated ios/App/ExportOptions.plist for App Store Connect / TestFlight');
}

if (platformArg === 'android' || platformArg === 'all') configureAndroid();
if (platformArg === 'ios' || platformArg === 'all') configureIos();
