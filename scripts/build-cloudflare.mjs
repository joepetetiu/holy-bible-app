/**
 * Build script for Cloudflare Workers + Workers Static Assets + Cloudflare D1.
 *
 * 1. Generates idempotent SQL seed migration: migrations/0002_seed_catalog.sql
 *    (all 35 Bible editions + 73 Bible books metadata for Cloudflare D1).
 * 2. Builds the official Cloudflare Build Output Specification v0 tree at
 *    .cloudflare/output/v0/ so `cf deploy --prebuilt` works with zero local node_modules.
 *
 * Usage:
 *   node scripts/build-cloudflare.mjs [--d1-id=<uuid>] [--account-id=<id>] [--name=<worker-name>] [--clean]
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUTPUT_V0 = path.join(ROOT, '.cloudflare', 'output', 'v0');
const WORKER_DIR = path.join(OUTPUT_V0, 'workers', 'default');
const BUNDLE_DIR = path.join(WORKER_DIR, 'bundle');
const ASSETS_DIR = path.join(WORKER_DIR, 'assets');
const D1_META_PATH = path.join(ROOT, '.cloudflare', 'd1.json');

const ACCOUNT_ID_DEFAULT = '64f8b22a80379bb6122475ad1375ba93';
const WORKER_NAME_DEFAULT = 'the-holy-bible';
const D1_NAME_DEFAULT = 'holy-bible-db';

function parseArg(prefix) {
  const found = process.argv.find(a => a.startsWith(prefix));
  return found ? found.slice(prefix.length).trim() : '';
}

if (process.argv.includes('--clean')) {
  const cfDir = path.join(ROOT, '.cloudflare', 'output');
  if (fs.existsSync(cfDir)) {
    fs.rmSync(cfDir, { recursive: true, force: true });
    console.log(`Cleaned ${cfDir}`);
  }
  process.exit(0);
}

function sqlStr(val) {
  return `'${String(val ?? '').replace(/'/g, "''")}'`;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function loadAppMetadata() {
  const sandbox = { window: {}, console };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const rel of ['js/manifest.js', 'js/i18n.js', 'js/canon.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, sandbox, { filename: rel });
  }
  return sandbox.HolyBible;
}

function generateD1SeedMigration(CB) {
  const now = Date.now();
  const lines = [
    '-- The Holy Bible — Cloudflare D1 Seed Migration (Auto-generated)',
    '-- Seeds all 35 Bible editions and 73 canonical Bible books metadata',
    ''
  ];

  let totalVerses = 0;
  let totalBundleBytes = 0;

  for (const id of CB.TRANSLATION_ORDER) {
    const t = CB.TRANSLATIONS[id];
    const m = CB.MANIFEST[id];
    if (!t || !m) {
      throw new Error(`Missing metadata for edition "${id}"`);
    }
    const bundleFile = path.join(ROOT, 'data', 'bibles', `${id}.js`);
    if (!fs.existsSync(bundleFile)) {
      throw new Error(`Missing Bible bundle: ${bundleFile}`);
    }
    const sizeBytes = fs.statSync(bundleFile).size;
    totalVerses += m.totalVerses;
    totalBundleBytes += sizeBytes;

    lines.push(
      `INSERT OR REPLACE INTO bible_editions (id, lang, lang_label, pill_label, short_code, edition_name, region, dir, psalm_system, has_deuterocanon, total_books, total_chapters, total_verses, bundle_bytes, bundle_path, updated_at) VALUES (${[
        sqlStr(id),
        sqlStr(t.lang),
        sqlStr(t.langLabel),
        sqlStr(t.pillLabel || t.langLabel),
        sqlStr(t.short),
        sqlStr(t.name),
        sqlStr(t.region || 'global'),
        sqlStr(t.dir || 'ltr'),
        sqlStr(t.psalmSystem || 'hebrew'),
        t.hasDeuterocanon ? 1 : 0,
        Number(m.totalBooks || 0),
        Number(m.totalChapters || 0),
        Number(m.totalVerses || 0),
        sizeBytes,
        sqlStr(`/data/bibles/${id}.js`),
        now
      ].join(', ')});`
    );
  }

  lines.push('');

  const webcBooks = CB.MANIFEST.webc?.books || {};
  CB.BOOKS.forEach((b, idx) => {
    const fullCh = webcBooks[b.id]?.chapters || b.chapters || 0;
    let stdCh = b.deuterocanon ? 0 : fullCh;
    if (b.id === 'DAN') stdCh = Math.min(fullCh, 12);
    if (b.id === 'EST') stdCh = Math.min(fullCh, 10);

    lines.push(
      `INSERT OR REPLACE INTO bible_books (id, ord, name, short_name, testament, section, is_deuterocanon, chapters_standard, chapters_full, intro) VALUES (${[
        sqlStr(b.id),
        idx + 1,
        sqlStr(b.name),
        sqlStr(b.short || b.name),
        sqlStr(b.testament),
        sqlStr(b.section || ''),
        b.deuterocanon ? 1 : 0,
        stdCh,
        fullCh,
        sqlStr(b.intro || '')
      ].join(', ')});`
    );
  });

  const seedPath = path.join(ROOT, 'migrations', '0002_seed_catalog.sql');
  fs.mkdirSync(path.dirname(seedPath), { recursive: true });
  fs.writeFileSync(seedPath, lines.join('\n') + '\n', 'utf8');

  return {
    seedPath,
    editionsCount: CB.TRANSLATION_ORDER.length,
    booksCount: CB.BOOKS.length,
    totalVerses,
    totalBundleBytes
  };
}

function resolveD1Id() {
  const fromArg = parseArg('--d1-id=');
  if (fromArg) return fromArg;
  if (process.env.CLOUDFLARE_D1_ID) return process.env.CLOUDFLARE_D1_ID.trim();
  if (fs.existsSync(D1_META_PATH)) {
    try {
      const meta = JSON.parse(fs.readFileSync(D1_META_PATH, 'utf8'));
      if (meta && meta.id) return String(meta.id).trim();
    } catch {}
  }
  return '';
}

function buildOutputTree(accountId, workerName, d1Id) {
  if (fs.existsSync(OUTPUT_V0)) {
    fs.rmSync(OUTPUT_V0, { recursive: true, force: true });
  }
  fs.mkdirSync(BUNDLE_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  // 1. Copy Worker module
  fs.copyFileSync(path.join(ROOT, 'worker', 'index.js'), path.join(BUNDLE_DIR, 'index.js'));

  // 2. Copy Static Assets (Web/PWA shell + Download/Privacy/Support pages + all 35 offline Bible bundles)
  for (const file of ['index.html', 'download.html', 'privacy.html', 'support.html', 'manifest.webmanifest', 'sw.js']) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(ASSETS_DIR, file));
  }
  copyDirRecursive(path.join(ROOT, 'styles'), path.join(ASSETS_DIR, 'styles'));
  copyDirRecursive(path.join(ROOT, 'js'), path.join(ASSETS_DIR, 'js'));
  copyDirRecursive(path.join(ROOT, 'icons'), path.join(ASSETS_DIR, 'icons'));
  copyDirRecursive(path.join(ROOT, 'data', 'bibles'), path.join(ASSETS_DIR, 'data', 'bibles'));

  // 3. Write Workers Static Assets _headers for optimal global CDN caching & security
  const headersContent = [
    '/*',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
    '/sw.js',
    '  Cache-Control: no-cache',
    '',
    '/manifest.webmanifest',
    '  Cache-Control: public, max-age=3600',
    '',
    '/data/bibles/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
    '/icons/*',
    '  Cache-Control: public, max-age=604800',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(ASSETS_DIR, '_headers'), headersContent, 'utf8');

  // 4. Write root config.json (Build Output Specification v0)
  const rootConfig = {
    accountId,
    buildContext: {
      isPreview: false
    }
  };
  fs.writeFileSync(path.join(OUTPUT_V0, 'config.json'), JSON.stringify(rootConfig, null, 2), 'utf8');

  // 5. Write worker.config.json (OutputWorkerSchema v0)
  const d1Binding = {
    type: 'd1',
    name: D1_NAME_DEFAULT
  };
  if (d1Id) {
    d1Binding.id = d1Id;
  }

  const workerConfig = {
    name: workerName,
    compatibilityDate: '2026-09-30',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'none',
      runWorkerFirst: ['/api/*']
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        headSamplingRate: 1
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.1
      }
    },
    env: {
      ASSETS: {
        type: 'assets'
      },
      DB: d1Binding
    },
    manifest: {
      type: 'complete',
      mainModule: 'index.js',
      modules: {
        'index.js': {
          type: 'esm'
        }
      }
    }
  };
  fs.writeFileSync(path.join(WORKER_DIR, 'worker.config.json'), JSON.stringify(workerConfig, null, 2), 'utf8');

  // Count assets & total size
  let assetCount = 0;
  let assetBytes = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p);
      else {
        assetCount++;
        assetBytes += fs.statSync(p).size;
      }
    }
  }
  walk(ASSETS_DIR);
  return { assetCount, assetBytes };
}

const accountId = parseArg('--account-id=') || process.env.CLOUDFLARE_ACCOUNT_ID || ACCOUNT_ID_DEFAULT;
const workerName = parseArg('--name=') || WORKER_NAME_DEFAULT;
const d1Id = resolveD1Id();

const CB = loadAppMetadata();
const seedInfo = generateD1SeedMigration(CB);
const buildInfo = buildOutputTree(accountId, workerName, d1Id);

console.log(`✓ Generated ${path.relative(ROOT, seedInfo.seedPath)} (${seedInfo.editionsCount} editions, ${seedInfo.booksCount} books, ${seedInfo.totalVerses.toLocaleString()} verses).`);
console.log(`✓ Built Cloudflare Build Output v0 at ${path.relative(ROOT, OUTPUT_V0)}`);
console.log(`  Worker: ${workerName} | Account: ${accountId} | D1: ${D1_NAME_DEFAULT}${d1Id ? ` (${d1Id})` : ' (pending ID)'}`);
console.log(`  Static Assets: ${buildInfo.assetCount} files (${(buildInfo.assetBytes / (1024 * 1024)).toFixed(2)} MB)`);
