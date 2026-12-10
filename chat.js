// Fungsi serverless Vercel: perantara antara halaman Eduverse dan Gemini API.
// Kunci API hanya ada di environment variable server (GEMINI_API_KEY), tidak pernah dikirim ke browser.

const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';
const ALLOWED = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);

const SYSTEM =
  'Kamu adalah asisten belajar Eduverse.id untuk pelajar Indonesia. ' +
  'Jawab dalam bahasa Indonesia yang jelas dan ringkas, jelaskan bertahap dari dasar, dan beri contoh bila perlu. ' +
  'Jangan mengarang fakta; jika tidak yakin, katakan terus terang. ' +
  'Hanya bahas topik belajar dan pengetahuan umum yang aman untuk pelajar.';

// Pembatas laju sederhana per alamat IP (hanya berlaku per instance serverless).
// Untuk perlindungan yang kuat, tambahkan juga aturan Rate Limiting di Cloudflare (lihat README).
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 15;
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function cleanHistory(raw) {
  const out = [];
  (Array.isArray(raw) ? raw : []).slice(-8).forEach(h => {
    const role = h && h.role === 'model' ? 'model' : 'user';
    const text = String((h && h.text) || '').slice(0, 1000).trim();
    if (!text) return;
    if (!out.length && role !== 'user') return;
    if (out.length && out[out.length - 1].role === role) out[out.length - 1].parts[0].text += '\n' + text;
    else out.push({ role, parts: [{ text }] });
  });
  if (out.length && out[out.length - 1].role === 'user') out.pop();
  return out;
}

module.exports = async (req, res) => {
  const origin = req.headers.origin || '';
  if (origin && ALLOWED.length) {
    if (!ALLOWED.includes(origin)) return res.status(403).json({ error: 'origin' });
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') {
    // Pemeriksaan status untuk halaman: hanya memberi tahu apakah kunci sudah dipasang, tanpa membocorkan apa pun.
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ configured: Boolean(process.env.GEMINI_API_KEY) });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'not_configured' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || '?';
  if (limited(ip)) return res.status(429).json({ error: 'rate' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'json' }); }
  }
  body = body || {};
  const message = String(body.message || '').trim().slice(0, 500);
  if (!message) return res.status(400).json({ error: 'empty' });
  const context = String(body.context || '').slice(0, 3000);

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM + (context ? '\n\nKonteks dari materi Eduverse:\n' + context : '') }] },
        contents: [...cleanHistory(body.history), { role: 'user', parts: [{ text: message }] }],
        generationConfig: { maxOutputTokens: 1200 },
      }),
    });
    if (!r.ok) return res.status(r.status === 429 ? 429 : 502).json({ error: 'upstream', status: r.status });
    const j = await r.json();
    const c = j.candidates && j.candidates[0];
    const text = c && c.content && c.content.parts ? c.content.parts.map(p => p.text || '').join('') : '';
    if (!text) return res.status(502).json({ error: j.promptFeedback && j.promptFeedback.blockReason ? 'blocked' : 'empty_reply' });
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ text });
  } catch {
    return res.status(502).json({ error: 'network' });
  }
};
