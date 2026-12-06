import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const ALLOWED_TTS_LANGS = new Set([
  'en', 'tl', 'zh-CN', 'zh-HK', 'yue', 'zh-TW', 'ko', 'ja', 'vi', 'th',
  'id', 'hi', 'ur', 'ar', 'la', 'it', 'es', 'fr', 'pt', 'de', 'nl',
  'no', 'nb', 'sv', 'da', 'pl', 'lt', 'hr', 'ru'
]);

const ttsCache = new Map();
const MAX_TTS_CACHE = 200;

function getLanUrls() {
  const ifaces = os.networkInterfaces();
  const ips = [];
  for (const list of Object.values(ifaces)) {
    for (const info of list || []) {
      if (info && info.family === 'IPv4' && !info.internal) {
        ips.push(info.address);
      }
    }
  }
  // Prefer typical Wi-Fi LAN ranges (192.168.x.x, 10.x.x.x) first
  ips.sort((a, b) => {
    const score = ip => ip.startsWith('192.168.1.') || ip.startsWith('192.168.0.') ? 0 : ip.startsWith('192.168.') ? 1 : ip.startsWith('10.') ? 2 : 3;
    return score(a) - score(b);
  });
  return ips.map(ip => `http://${ip}:${PORT}`);
}

async function handleTtsRequest(reqUrl, res) {
  const parsed = new URL(reqUrl, `http://127.0.0.1:${PORT}`);
  const lang = (parsed.searchParams.get('lang') || 'en').trim();
  const text = (parsed.searchParams.get('text') || '').trim().slice(0, 220);

  if (!ALLOWED_TTS_LANGS.has(lang) || !text) {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Invalid TTS language or empty text' }));
    return;
  }

  const cacheKey = `${lang}::${text}`;
  if (ttsCache.has(cacheKey)) {
    const cached = ttsCache.get(cacheKey);
    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': cached.length,
      'Cache-Control': 'public, max-age=3600'
    });
    res.end(cached);
    return;
  }

  try {
    const upstream = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(lang)}&q=${encodeURIComponent(text)}`;
    const upstreamRes = await fetch(upstream, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://translate.google.com/'
      }
    });

    const ct = upstreamRes.headers.get('content-type') || '';
    if (!upstreamRes.ok || !ct.includes('audio')) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: `TTS upstream returned HTTP ${upstreamRes.status}` }));
      return;
    }

    const buf = Buffer.from(await upstreamRes.arrayBuffer());
    if (ttsCache.size >= MAX_TTS_CACHE) {
      const oldestKey = ttsCache.keys().next().value;
      ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, buf);

    res.writeHead(200, {
      'Content-Type': 'audio/mpeg',
      'Content-Length': buf.length,
      'Cache-Control': 'public, max-age=3600'
    });
    res.end(buf);
  } catch (err) {
    res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'TTS service unavailable offline', detail: err.message }));
  }
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || '/';
  const urlPath = rawUrl.split('?')[0];

  if (urlPath === '/api/tts') {
    handleTtsRequest(rawUrl, res);
    return;
  }

  if (urlPath === '/api/network-info') {
    const urls = getLanUrls();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-cache'
    });
    res.end(JSON.stringify({ port: PORT, localUrl: `http://127.0.0.1:${PORT}`, lanUrls: urls }));
    return;
  }

  let relPath = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
  const fullPath = path.resolve(__dirname, '.' + relPath);

  if (!fullPath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(fullPath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  const lanUrls = getLanUrls();
  console.log(`The Holy Bible app running at http://127.0.0.1:${PORT}`);
  if (lanUrls.length) {
    console.log(`Open on Android / iPhone (same Wi-Fi): ${lanUrls.join('  or  ')}`);
  }
});
