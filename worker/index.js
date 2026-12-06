/**
 * The Holy Bible — Production Cloudflare Worker
 *
 * Serves:
 *   - GET  /api/health          Worker + D1 health & verse totals
 *   - GET  /api/editions        All 35 Bible editions metadata from Cloudflare D1
 *   - GET  /api/books           All 73 canonical Bible books metadata from Cloudflare D1 (?canon=66|73)
 *   - GET  /api/tts             Multi-language audio proxy (33 languages) with Cloudflare Edge Cache
 *   - GET  /api/network-info    Live Cloudflare HTTPS URL info for Android / iPhone PWA modal
 *   - POST /api/sync/create     Create a cryptographically random Cloud Sync code + save initial study data
 *   - GET  /api/sync/:code      Pull user bookmarks, highlights, notes, reading progress, and settings from D1
 *   - PUT  /api/sync/:code      Save / migrate user study data to Cloudflare D1
 *   - DELETE /api/sync/:code    Delete a Cloud Sync profile from Cloudflare D1
 *   - All static assets (Web/PWA + 35 offline Bible bundles, 171.54 MB) via Workers Static Assets (ASSETS)
 */

const ALLOWED_TTS_LANGS = new Set([
  'en', 'tl', 'zh-CN', 'zh-HK', 'yue', 'zh-TW', 'ko', 'ja', 'vi', 'th',
  'id', 'hi', 'ur', 'ar', 'la', 'it', 'es', 'fr', 'pt', 'de', 'nl',
  'no', 'nb', 'sv', 'da', 'pl', 'lt', 'hr', 'ru'
]);

const SYNC_CODE_RE = /^[A-Z0-9-]{8,64}$/;
const MAX_SYNC_PAYLOAD_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap
const SYNC_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Ambiguity-free Crockford-like alphabet

const ALLOWED_CORS_ORIGINS = new Set([
  'capacitor://localhost',
  'ionic://localhost',
  'https://localhost',
  'http://localhost'
]);

function corsHeadersFor(request) {
  const origin = request?.headers?.get('Origin') || '';
  if (ALLOWED_CORS_ORIGINS.has(origin)) {
    return {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
  }
  return {};
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders
    }
  });
}

function generateSyncCode() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const chars = Array.from(bytes, b => SYNC_ALPHABET[b % SYNC_ALPHABET.length]);
  return `BIBLE-${chars.slice(0, 4).join('')}-${chars.slice(4, 8).join('')}-${chars.slice(8, 12).join('')}`;
}

function normalizeSyncCode(raw) {
  return decodeURIComponent(String(raw || '')).trim().toUpperCase();
}

function countStudyItems(payload) {
  if (!payload || typeof payload !== 'object') {
    return { bookmarks: 0, highlights: 0, notes: 0, readChapters: 0 };
  }
  return {
    bookmarks: payload.bookmarks && typeof payload.bookmarks === 'object' ? Object.keys(payload.bookmarks).length : 0,
    highlights: payload.highlights && typeof payload.highlights === 'object' ? Object.keys(payload.highlights).length : 0,
    notes: payload.notes && typeof payload.notes === 'object' ? Object.keys(payload.notes).length : 0,
    readChapters: payload.readChapters && typeof payload.readChapters === 'object' ? Object.keys(payload.readChapters).length : 0
  };
}

function sanitizeStudyPayload(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const source = input.data && typeof input.data === 'object' ? input.data : input;
  const clean = {
    settings: source.settings && typeof source.settings === 'object' ? source.settings : {},
    lastLocation: source.lastLocation && typeof source.lastLocation === 'object' ? source.lastLocation : {},
    bookmarks: source.bookmarks && typeof source.bookmarks === 'object' ? source.bookmarks : {},
    highlights: source.highlights && typeof source.highlights === 'object' ? source.highlights : {},
    notes: source.notes && typeof source.notes === 'object' ? source.notes : {},
    readChapters: source.readChapters && typeof source.readChapters === 'object' ? source.readChapters : {}
  };
  return clean;
}

async function handleHealth(env) {
  const result = {
    ok: true,
    platform: 'cloudflare-workers',
    app: 'The Holy Bible',
    d1Connected: false,
    editionsCount: 0,
    booksCount: 0,
    totalVerses: 0,
    timestamp: new Date().toISOString()
  };

  if (env.DB) {
    try {
      const edRow = await env.DB.prepare(
        'SELECT COUNT(*) AS cnt, COALESCE(SUM(total_verses), 0) AS verses FROM bible_editions'
      ).first();
      const bkRow = await env.DB.prepare('SELECT COUNT(*) AS cnt FROM bible_books').first();
      result.d1Connected = true;
      result.editionsCount = Number(edRow?.cnt || 0);
      result.totalVerses = Number(edRow?.verses || 0);
      result.booksCount = Number(bkRow?.cnt || 0);
    } catch (err) {
      console.error(JSON.stringify({ event: 'health_d1_error', error: err instanceof Error ? err.message : String(err) }));
    }
  }

  return jsonResponse(result, 200, { 'Cache-Control': 'no-store' });
}

async function handleEditions(env) {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding is not configured' }, 503);
  }
  const { results } = await env.DB.prepare(
    `SELECT id, lang, lang_label, pill_label, short_code, edition_name, region, dir,
            psalm_system, has_deuterocanon, total_books, total_chapters, total_verses,
            bundle_bytes, bundle_path, updated_at
     FROM bible_editions
     ORDER BY rowid ASC`
  ).all();

  const totalVerses = (results || []).reduce((acc, r) => acc + Number(r.total_verses || 0), 0);
  const totalBytes = (results || []).reduce((acc, r) => acc + Number(r.bundle_bytes || 0), 0);

  return jsonResponse(
    {
      count: (results || []).length,
      totalVerses,
      totalBytes,
      editions: results || []
    },
    200,
    { 'Cache-Control': 'public, max-age=3600' }
  );
}

async function handleBooks(url, env) {
  if (!env.DB) {
    return jsonResponse({ error: 'D1 database binding is not configured' }, 503);
  }
  const canon = url.searchParams.get('canon') === '66' ? '66' : '73';
  const query = canon === '66'
    ? 'SELECT id, ord, name, short_name, testament, section, is_deuterocanon, chapters_standard, chapters_full, intro FROM bible_books WHERE is_deuterocanon = 0 ORDER BY ord ASC'
    : 'SELECT id, ord, name, short_name, testament, section, is_deuterocanon, chapters_standard, chapters_full, intro FROM bible_books ORDER BY ord ASC';
  const { results } = await env.DB.prepare(query).all();

  return jsonResponse(
    {
      canon,
      count: (results || []).length,
      books: results || []
    },
    200,
    { 'Cache-Control': 'public, max-age=3600' }
  );
}

async function handleTts(request, url, ctx) {
  const lang = (url.searchParams.get('lang') || 'en').trim();
  const text = (url.searchParams.get('text') || '').trim().slice(0, 220);

  if (!ALLOWED_TTS_LANGS.has(lang) || !text) {
    return jsonResponse({ error: 'Invalid TTS language or empty text' }, 400, { 'Cache-Control': 'no-store' });
  }

  // Serve from Cloudflare Edge Cache when available
  const cache = caches.default;
  const cacheKeyUrl = new URL(url.origin + '/api/tts');
  cacheKeyUrl.searchParams.set('lang', lang);
  cacheKeyUrl.searchParams.set('text', text);
  const cacheKey = new Request(cacheKeyUrl.toString(), { method: 'GET' });

  const cached = await cache.match(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const upstream = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(lang)}&q=${encodeURIComponent(text)}`;
    const upstreamRes = await fetch(upstream, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://translate.google.com/'
      }
    });

    const contentType = upstreamRes.headers.get('content-type') || '';
    if (!upstreamRes.ok || !contentType.includes('audio')) {
      console.error(JSON.stringify({ event: 'tts_upstream_error', lang, status: upstreamRes.status, contentType }));
      return jsonResponse({ error: `TTS upstream returned HTTP ${upstreamRes.status}` }, 502, { 'Cache-Control': 'no-store' });
    }

    const audioResponse = new Response(upstreamRes.body, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff'
      }
    });

    // Populate Cloudflare edge cache asynchronously without blocking response streaming
    ctx.waitUntil(cache.put(cacheKey, audioResponse.clone()));
    return audioResponse;
  } catch (err) {
    console.error(JSON.stringify({ event: 'tts_fetch_failed', lang, error: err instanceof Error ? err.message : String(err) }));
    return jsonResponse({ error: 'TTS service unavailable' }, 503, { 'Cache-Control': 'no-store' });
  }
}

async function handleSyncCreate(request, env) {
  if (!env.DB) {
    return jsonResponse({ error: 'Cloud Sync database is not configured' }, 503, { 'Cache-Control': 'no-store' });
  }

  let bodyText = '';
  try {
    bodyText = await request.text();
  } catch {
    bodyText = '';
  }

  if (bodyText.length > MAX_SYNC_PAYLOAD_BYTES) {
    return jsonResponse({ error: 'Sync payload exceeds 2 MiB limit' }, 413, { 'Cache-Control': 'no-store' });
  }

  let initialPayload = sanitizeStudyPayload({});
  if (bodyText.trim()) {
    try {
      const parsed = JSON.parse(bodyText);
      const cleaned = sanitizeStudyPayload(parsed);
      if (cleaned) initialPayload = cleaned;
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, { 'Cache-Control': 'no-store' });
    }
  }

  const now = Date.now();
  const counts = countStudyItems(initialPayload);
  const serialized = JSON.stringify(initialPayload);

  // Retry on ultra-rare code collision
  let syncCode = '';
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateSyncCode();
    try {
      await env.DB.prepare(
        `INSERT INTO user_study_sync
          (sync_code, payload_json, bookmarks_count, highlights_count, notes_count, read_chapters_count, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(candidate, serialized, counts.bookmarks, counts.highlights, counts.notes, counts.readChapters, now, now)
        .run();
      syncCode = candidate;
      break;
    } catch (err) {
      if (attempt === 4) {
        console.error(JSON.stringify({ event: 'sync_create_failed', error: err instanceof Error ? err.message : String(err) }));
        return jsonResponse({ error: 'Could not allocate sync code' }, 500, { 'Cache-Control': 'no-store' });
      }
    }
  }

  console.log(JSON.stringify({ event: 'sync_created', counts }));
  return jsonResponse({ ok: true, syncCode, updatedAt: now, counts }, 201, { 'Cache-Control': 'no-store' });
}

async function handleSyncByCode(request, rawCode, env) {
  if (!env.DB) {
    return jsonResponse({ error: 'Cloud Sync database is not configured' }, 503, { 'Cache-Control': 'no-store' });
  }

  const syncCode = normalizeSyncCode(rawCode);
  if (!SYNC_CODE_RE.test(syncCode)) {
    return jsonResponse({ error: 'Invalid sync code format (use 8–64 letters, digits, or hyphens)' }, 400, { 'Cache-Control': 'no-store' });
  }

  if (request.method === 'GET') {
    const row = await env.DB.prepare(
      `SELECT sync_code, payload_json, bookmarks_count, highlights_count, notes_count, read_chapters_count, created_at, updated_at
       FROM user_study_sync
       WHERE sync_code = ?`
    )
      .bind(syncCode)
      .first();

    if (!row) {
      return jsonResponse({ error: 'Sync profile not found' }, 404, { 'Cache-Control': 'no-store' });
    }

    let data = {};
    try {
      data = JSON.parse(row.payload_json);
    } catch {
      data = {};
    }

    return jsonResponse(
      {
        ok: true,
        syncCode: row.sync_code,
        data,
        counts: {
          bookmarks: Number(row.bookmarks_count || 0),
          highlights: Number(row.highlights_count || 0),
          notes: Number(row.notes_count || 0),
          readChapters: Number(row.read_chapters_count || 0)
        },
        createdAt: Number(row.created_at || 0),
        updatedAt: Number(row.updated_at || 0)
      },
      200,
      { 'Cache-Control': 'no-store' }
    );
  }

  if (request.method === 'PUT') {
    const bodyText = await request.text();
    if (bodyText.length > MAX_SYNC_PAYLOAD_BYTES) {
      return jsonResponse({ error: 'Sync payload exceeds 2 MiB limit' }, 413, { 'Cache-Control': 'no-store' });
    }

    let parsed;
    try {
      parsed = JSON.parse(bodyText);
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400, { 'Cache-Control': 'no-store' });
    }

    const cleaned = sanitizeStudyPayload(parsed);
    if (!cleaned) {
      return jsonResponse({ error: 'Study payload object required' }, 400, { 'Cache-Control': 'no-store' });
    }

    const now = Date.now();
    const counts = countStudyItems(cleaned);
    const serialized = JSON.stringify(cleaned);

    await env.DB.prepare(
      `INSERT INTO user_study_sync
        (sync_code, payload_json, bookmarks_count, highlights_count, notes_count, read_chapters_count, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(sync_code) DO UPDATE SET
        payload_json = excluded.payload_json,
        bookmarks_count = excluded.bookmarks_count,
        highlights_count = excluded.highlights_count,
        notes_count = excluded.notes_count,
        read_chapters_count = excluded.read_chapters_count,
        updated_at = excluded.updated_at`
    )
      .bind(syncCode, serialized, counts.bookmarks, counts.highlights, counts.notes, counts.readChapters, now, now)
      .run();

    console.log(JSON.stringify({ event: 'sync_updated', counts }));
    return jsonResponse({ ok: true, syncCode, updatedAt: now, counts }, 200, { 'Cache-Control': 'no-store' });
  }

  if (request.method === 'DELETE') {
    await env.DB.prepare('DELETE FROM user_study_sync WHERE sync_code = ?').bind(syncCode).run();
    return jsonResponse({ ok: true, deleted: true, syncCode }, 200, { 'Cache-Control': 'no-store' });
  }

  return jsonResponse({ error: 'Method not allowed' }, 405, { 'Cache-Control': 'no-store' });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    const cors = corsHeadersFor(request);

    const withCors = res => {
      if (!Object.keys(cors).length) return res;
      const out = new Response(res.body, res);
      for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
      return out;
    };

    if (request.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (pathname === '/api/health' && request.method === 'GET') {
        return withCors(await handleHealth(env));
      }

      if (pathname === '/api/editions' && request.method === 'GET') {
        return withCors(await handleEditions(env));
      }

      if (pathname === '/api/books' && request.method === 'GET') {
        return withCors(await handleBooks(url, env));
      }

      if (pathname === '/api/tts' && request.method === 'GET') {
        return withCors(await handleTts(request, url, ctx));
      }

      if (pathname === '/api/network-info' && request.method === 'GET') {
        return withCors(jsonResponse(
          {
            hosted: 'cloudflare',
            cloudUrl: url.origin,
            localUrl: url.origin,
            lanUrls: []
          },
          200,
          { 'Cache-Control': 'no-cache' }
        ));
      }

      if (pathname === '/api/sync/create' && request.method === 'POST') {
        return withCors(await handleSyncCreate(request, env));
      }

      if (pathname.startsWith('/api/sync/')) {
        const rawCode = pathname.slice('/api/sync/'.length);
        return withCors(await handleSyncByCode(request, rawCode, env));
      }

      if (pathname.startsWith('/api/')) {
        return withCors(jsonResponse({ error: 'API route not found' }, 404, { 'Cache-Control': 'no-store' }));
      }

      if (env.ASSETS) {
        return await env.ASSETS.fetch(request);
      }

      return new Response('Not Found', { status: 404 });
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'worker_unhandled_error',
          method: request.method,
          pathname,
          error: err instanceof Error ? err.message : String(err)
        })
      );
      return withCors(jsonResponse({ error: 'Internal server error' }, 500, { 'Cache-Control': 'no-store' }));
    }
  }
};
