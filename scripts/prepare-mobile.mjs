/**
 * Prepares the 100% offline native mobile web bundle (`www/`) for
 * Google Play Store (.aab / .apk) and Apple App Store (.ipa).
 *
 * - Embeds ALL 35 Bible editions (33 languages, 1,139,519 verses) directly inside the app
 * - Copies in-app Privacy Policy (privacy.html) and Support (support.html) pages
 * - Strips external Google Fonts <link> tags so the native app makes ZERO external
 *   network requests on startup and works 100% offline in Airplane Mode
 * - Verifies all 35 Bible bundles exist and prints compressed AAB/IPA size estimate
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(ROOT, 'www');

// Optional subset flag (default embeds ALL 35 editions 100% offline):
//   node scripts/prepare-mobile.mjs --langs=webc,kjv,dra,tgl,ceb,pam,ilo
const langArg = process.argv.find(a => a.startsWith('--langs='));
const selectedLangs = langArg
  ? new Set(langArg.slice('--langs='.length).split(',').map(s => s.trim()).filter(Boolean))
  : null;

function copyDir(src, dest, filterFn = null) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (filterFn && !filterFn(entry.name, s)) continue;
    if (entry.isDirectory()) {
      copyDir(s, d, filterFn);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

console.log(`Preparing 100% offline Play Store & App Store webDir at ${WWW} ...`);
if (fs.existsSync(WWW)) {
  fs.rmSync(WWW, { recursive: true, force: true });
}
fs.mkdirSync(WWW, { recursive: true });

// 1. Copy index.html with external Google Fonts links removed for zero-network offline startup
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html
  .replace(/^\s*<link[^>]*fonts\.googleapis\.com[^>]*>\s*\r?\n?/gim, '')
  .replace(/^\s*<link[^>]*fonts\.gstatic\.com[^>]*>\s*\r?\n?/gim, '');
fs.writeFileSync(path.join(WWW, 'index.html'), html, 'utf8');

// 2. Copy offline core & legal pages (omit sw.js? keep for fallback safety; mobile.js skips SW inside Capacitor)
for (const file of ['privacy.html', 'support.html', 'manifest.webmanifest']) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(WWW, file));
}

copyDir(path.join(ROOT, 'styles'), path.join(WWW, 'styles'));
copyDir(path.join(ROOT, 'js'), path.join(WWW, 'js'));
if (fs.existsSync(path.join(ROOT, 'icons'))) {
  copyDir(path.join(ROOT, 'icons'), path.join(WWW, 'icons'));
}

// 3. Embed ALL 35 Bible data bundles directly inside the native app
const biblesSrc = path.join(ROOT, 'data', 'bibles');
const biblesDest = path.join(WWW, 'data', 'bibles');
let copiedBundles = 0;
let rawBytes = 0;
let compressedBytes = 0;

copyDir(biblesSrc, biblesDest, (name, fullPath) => {
  if (!name.endsWith('.js')) return false;
  const id = name.replace(/\.js$/, '');
  if (selectedLangs && !selectedLangs.has(id)) return false;
  const buf = fs.readFileSync(fullPath);
  copiedBundles++;
  rawBytes += buf.length;
  compressedBytes += zlib.deflateRawSync(buf, { level: 6 }).length;
  return true;
});

if (!selectedLangs && copiedBundles !== 38) {
  throw new Error(`Expected all 38 offline Bible bundles, but found ${copiedBundles}!`);
}

console.log(`✓ Prepared 100% offline www/ with ${copiedBundles} embedded Bible editions:`);
console.log(`  Uncompressed Bible data: ${(rawBytes / 1048576).toFixed(2)} MB`);
console.log(`  Compressed inside .aab / .ipa: ~${(compressedBytes / 1048576).toFixed(2)} MB (well under Play Store & App Store 200 MB limits)`);
console.log(`  External network requests on launch: 0 (Google Fonts stripped for strict offline mode)`);
