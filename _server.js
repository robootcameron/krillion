// Local preview + multiplayer server for the krillion folder.
// Run:  bun krillion/_server.js
// Env:  PORT (default 47823), HOST (default 127.0.0.1; set 0.0.0.0 for same-Wi-Fi play)
//       KRILLION_Q_MS / KRILLION_R_MS / KRILLION_START_DELAY (for short test rounds)
const root = decodeURIComponent(new URL('.', import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
// Load optional secrets from krillion/.env (KEY=value lines). Real env vars win.
try {
  const envFile = Bun.file(root + '.env');
  if (await envFile.exists()) {
    const txt = await envFile.text();
    for (const line of txt.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (!m) continue;
      let val = m[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
      if (!process.env[m[1]]) process.env[m[1]] = val;
    }
  }
} catch (err) { /* ignore a bad .env */ }
const PORT = Number(process.env.PORT) || 47823;
const HOST = process.env.HOST || '127.0.0.1';
const MAX_PLAYERS = 5;
const Q_MS = Number(process.env.KRILLION_Q_MS || 25000);
const R_MS = Number(process.env.KRILLION_R_MS || 4500);
const START_DELAY = Number(process.env.KRILLION_START_DELAY || 3200);
const PROMPT_COUNT = 7;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const RECONNECT_GRACE_MS = 25000;

const rooms = new Map();   // code -> room
const wsMeta = new Map();  // ws -> { code, playerId }

/* ================= Helpers ================= */
function send(ws, obj) {
  if (!ws) return;
  try { ws.send(JSON.stringify(obj)); } catch (err) { /* socket closed */ }
}
function newCode() {
  for (let tries = 0; tries < 200; tries++) {
    let c = '';
    for (let i = 0; i < 5; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!rooms.has(c)) return c;
  }
  return 'K' + Date.now().toString(36).toUpperCase().slice(-4);
}
function newId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}
function cleanName(raw) {
  const s = String(raw == null ? '' : raw).replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  return s || 'Diver';
}
function uniqueName(room, base) {
  const taken = new Set();
  for (const p of room.players.values()) taken.add(p.name.toLowerCase());
  if (!taken.has(base.toLowerCase())) return base;
  for (let i = 2; i < 100; i++) {
    const suffix = ' ' + i;
    const cand = base.slice(0, 14 - suffix.length) + suffix;
    if (!taken.has(cand.toLowerCase())) return cand;
  }
  return base;
}
function slotMs(room) {
  const tl = room.timeline;
  return tl ? tl.qMs + tl.rMs : 0;
}
function curIndex(room) {
  const tl = room.timeline;
  if (room.phase !== 'playing' || !tl) return -1;
  return Math.max(0, Math.min(tl.total - 1, Math.floor((Date.now() - tl.qStart) / (tl.qMs + tl.rMs))));
}
function publicPlayers(room) {
  const ci = curIndex(room);
  const out = [];
  for (const p of room.players.values()) {
    out.push({
      id: p.id, name: p.name, score: p.score, connected: p.connected,
      host: p.id === room.hostId,
      curDone: ci >= 0 ? !!p.answers[ci] : false
    });
  }
  return out;
}
function stateFor(room, playerId) {
  const p = room.players.get(playerId);
  const out = {
    type: 'state', code: room.code, you: playerId, hostId: room.hostId, phase: room.phase,
    players: publicPlayers(room), timeline: room.phase === 'playing' ? room.timeline : null,
    now: Date.now()
  };
  if (room.phase === 'playing' && p) out.youAnswers = p.answers.map((a) => (a ? { tier: a.tier, pts: a.pts, display: a.display } : null));
  return out;
}
function broadcast(room, msg) {
  for (const p of room.players.values()) {
    if (p.connected && p.ws) send(p.ws, typeof msg === 'function' ? msg(p) : msg);
  }
}
function broadcastState(room) {
  broadcast(room, (p) => stateFor(room, p.id));
}
function clearTimers(room) {
  for (const t of room.timers) clearTimeout(t);
  room.timers = [];
}
function deleteRoom(room) {
  clearTimers(room);
  rooms.delete(room.code);
}
function removePlayer(room, playerId) {
  if (!room.players.has(playerId)) return;
  room.players.delete(playerId);
  if (!room.players.size) { deleteRoom(room); return; }
  if (room.hostId === playerId) room.hostId = room.players.keys().next().value;
  if (room.phase === 'playing') {
    broadcast(room, { type: 'scores', players: publicPlayers(room), now: Date.now() });
  } else {
    broadcastState(room);
  }
}

/* ================= Round ================= */
function startRound(room, promptIds) {
  clearTimers(room);
  for (const p of room.players.values()) { p.score = 0; p.answers = []; }
  const now = Date.now();
  const timeline = { promptIds, qStart: now + START_DELAY, qMs: Q_MS, rMs: R_MS, total: PROMPT_COUNT };
  room.timeline = timeline;
  room.phase = 'playing';
  room.touchedAt = now;
  broadcast(room, { type: 'start', timeline, players: publicPlayers(room), now });

  const slot = Q_MS + R_MS;
  for (let k = 1; k < PROMPT_COUNT; k++) {
    room.timers.push(setTimeout(() => {
      if (room.phase !== 'playing' || room.timeline !== timeline) return;
      broadcast(room, { type: 'scores', players: publicPlayers(room), now: Date.now() });
    }, START_DELAY + k * slot));
  }
  room.timers.push(setTimeout(() => {
    if (room.phase !== 'playing' || room.timeline !== timeline) return;
    // Drop players who left during the round. Fix the host if needed.
    for (const p of [...room.players.values()]) if (!p.connected) room.players.delete(p.id);
    if (!room.players.size) { deleteRoom(room); return; }
    if (!room.players.has(room.hostId)) room.hostId = room.players.keys().next().value;
    room.phase = 'ended';
    room.touchedAt = Date.now();
    broadcast(room, { type: 'ended', players: publicPlayers(room), now: Date.now() });
  }, START_DELAY + PROMPT_COUNT * slot));
}

/* ================= Messages ================= */
function handleMessage(ws, raw) {
  let msg;
  try { msg = JSON.parse(String(raw)); } catch (err) { return; }
  if (!msg || typeof msg.type !== 'string') return;

  if (msg.type === 'ping') {
    send(ws, { type: 'pong', t: msg.t, now: Date.now() });
    return;
  }

  if (msg.type === 'create') {
    const code = newCode();
    const playerId = newId();
    const room = {
      code, hostId: playerId, phase: 'lobby', players: new Map(),
      timeline: null, timers: [], createdAt: Date.now(), touchedAt: Date.now()
    };
    const name = uniqueName(room, cleanName(msg.name));
    room.players.set(playerId, { id: playerId, name, ws, connected: true, score: 0, answers: [] });
    rooms.set(code, room);
    wsMeta.set(ws, { code, playerId });
    send(ws, stateFor(room, playerId));
    return;
  }

  if (msg.type === 'join') {
    const code = String(msg.code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return send(ws, { type: 'error', message: 'No lobby with that code. Check the code and try again.' });
    if (room.phase === 'playing') return send(ws, { type: 'error', message: 'That lobby is in a dive right now. Wait for it to end, then join.' });
    if (room.players.size >= MAX_PLAYERS) return send(ws, { type: 'error', message: 'That lobby is full (max 5 players).' });
    if (room.phase === 'ended') room.phase = 'lobby';
    const playerId = newId();
    const name = uniqueName(room, cleanName(msg.name));
    room.players.set(playerId, { id: playerId, name, ws, connected: true, score: 0, answers: [] });
    room.touchedAt = Date.now();
    wsMeta.set(ws, { code, playerId });
    send(ws, stateFor(room, playerId));
    broadcastState(room);
    return;
  }

  if (msg.type === 'resume') {
    const code = String(msg.code || '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return send(ws, { type: 'error', message: 'That lobby is gone. Create a new lobby or join with a new code.' });
    const p = room.players.get(String(msg.playerId || ''));
    if (!p) return send(ws, { type: 'error', message: 'You are no longer in that lobby. Join again with the code.' });
    if (p.ws && p.ws !== ws) {
      const old = p.ws;
      const om = wsMeta.get(old);
      if (om) om.code = null;
      try { old.close(); } catch (err) { /* ignore */ }
    }
    p.ws = ws;
    p.connected = true;
    wsMeta.set(ws, { code, playerId: p.id });
    room.touchedAt = Date.now();
    send(ws, stateFor(room, p.id));
    if (room.phase === 'playing') broadcast(room, { type: 'scores', players: publicPlayers(room), now: Date.now() });
    else broadcastState(room);
    return;
  }

  if (msg.type === 'leave') {
    const meta = wsMeta.get(ws);
    if (meta && meta.code) {
      wsMeta.set(ws, { code: null, playerId: null });
      const room = rooms.get(meta.code);
      if (room) {
        const p = room.players.get(meta.playerId);
        if (p && p.ws === ws) removePlayer(room, meta.playerId);
      }
    }
    send(ws, { type: 'left' });
    return;
  }

  if (msg.type === 'start') {
    const meta = wsMeta.get(ws);
    const room = meta && rooms.get(meta.code);
    if (!room) return send(ws, { type: 'error', message: 'Join a lobby first.' });
    if (room.hostId !== meta.playerId) return send(ws, { type: 'error', message: 'Only the host can start the dive.' });
    if (room.phase === 'playing') return;
    const ids = Array.isArray(msg.promptIds)
      ? msg.promptIds.slice(0, PROMPT_COUNT).map((x) => String(x == null ? '' : x).slice(0, 40))
      : [];
    if (ids.length !== PROMPT_COUNT || ids.some((x) => !x)) {
      return send(ws, { type: 'error', message: 'Could not start the dive: bad prompt list.' });
    }
    for (const p of [...room.players.values()]) if (!p.connected) room.players.delete(p.id);
    if (!room.players.size) { deleteRoom(room); return; }
    if (!room.players.has(room.hostId)) room.hostId = room.players.keys().next().value;
    startRound(room, ids);
    return;
  }

  if (msg.type === 'answer') {
    const meta = wsMeta.get(ws);
    const room = meta && rooms.get(meta.code);
    if (!room || room.phase !== 'playing' || !room.timeline) return;
    const p = room.players.get(meta.playerId);
    if (!p || p.ws !== ws) return;
    const tl = room.timeline;
    const q = msg.qIndex;
    if (!Number.isInteger(q) || q < 0 || q >= tl.total) return;
    if (p.answers[q]) return;
    const now = Date.now();
    const slot = tl.qMs + tl.rMs;
    const qStart = tl.qStart + q * slot;
    if (now < qStart - 500 || now > qStart + tl.qMs + 1200) return;
    let pts = Number(msg.pts);
    if (!Number.isFinite(pts)) pts = 0;
    pts = Math.max(0, Math.min(100, Math.round(pts)));
    let tier = Number(msg.tier);
    if (!Number.isInteger(tier) || tier < -1 || tier > 5) tier = -1;
    const display = String(msg.display == null ? '' : msg.display).slice(0, 64);
    p.answers[q] = { tier, pts, display };
    p.score += pts;
    room.touchedAt = now;
    broadcast(room, { type: 'scores', players: publicPlayers(room), now });
    return;
  }
}

function handleClose(ws) {
  const meta = wsMeta.get(ws);
  wsMeta.delete(ws);
  if (!meta || !meta.code) return;
  const room = rooms.get(meta.code);
  if (!room) return;
  const p = room.players.get(meta.playerId);
  if (!p || p.ws !== ws) return;
  p.ws = null;
  p.connected = false;
  room.touchedAt = Date.now();
  if (room.phase === 'playing') {
    broadcast(room, { type: 'scores', players: publicPlayers(room), now: Date.now() });
  } else {
    broadcastState(room);
    const code = meta.code, pid = meta.playerId;
    setTimeout(() => {
      const r = rooms.get(code);
      if (!r) return;
      const pl = r.players.get(pid);
      if (pl && !pl.connected) removePlayer(r, pid);
    }, RECONNECT_GRACE_MS);
  }
}

/* ================= AI answer judge ================= */
// Uses a server-side key (never sent to the browser). Groq (free plan, OpenAI-compatible) is the default;
// Gemini with Google Search grounding and OpenAI Responses with web_search work too. If no key is set, /api/grade reports disabled.
const TIER_PTS = [10, 15, 30, 60, 85, 100];
const AI_CACHE_TTL = 24 * 60 * 60 * 1000;
const AI = { provider: null, key: '', model: '', base: '' };
(function initAi() {
  if (process.env.GROQ_API_KEY) {
    AI.provider = 'groq';
    AI.key = process.env.GROQ_API_KEY.trim();
    AI.model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
    AI.base = (process.env.GROQ_API_BASE || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
  } else if (process.env.GEMINI_API_KEY) {
    AI.provider = 'gemini';
    AI.key = process.env.GEMINI_API_KEY.trim();
    AI.model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    AI.base = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/+$/, '');
  } else if (process.env.OPENAI_API_KEY) {
    AI.provider = 'openai';
    AI.key = process.env.OPENAI_API_KEY.trim();
    AI.model = process.env.OPENAI_MODEL || 'gpt-5-mini';
    AI.base = (process.env.OPENAI_API_BASE || 'https://api.openai.com/v1').replace(/\/+$/, '');
  }
})();
const aiCache = new Map();

function aiNorm(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

const AI_SYSTEM = [
  'You are the answer judge for KRILLION, a party guessing game.',
  'Players see a prompt (for example "Name a chemical element") and type one free-text answer.',
  'Use your knowledge to check the facts and how common or rare that answer is as a reply to the prompt.',
  'Decide two things:',
  '1) relevant: is the player answer a valid, real answer to the prompt? Accept unusual, informal, brand, character, translated or specific answers if they truly fit. Reject answers that are wrong, made up, gibberish, too vague ("thing", "stuff"), a different category, or a hateful slur.',
  '2) tier: how rare is this answer among people answering this prompt? Use this 6-tier scale:',
  '   0 = Plankton (10 pts): the most obvious, common answer almost everyone thinks of first.',
  '   1 = Too Clever (15 pts): a famously "obscure" pick that lots of players still choose.',
  '   2 = Schooler (30 pts): a solid, normal, mid-common answer.',
  '   3 = Rare (60 pts): a genuinely uncommon answer.',
  '   4 = Deep Cut (85 pts): true obscurity; very few players would think of it.',
  '   5 = One in a Krillion (100 pts): the rarest, deepest, most impressive valid answer possible.',
  'If relevant is false, set tier to 0 and explain why in reason.',
  'Reply with ONLY one compact JSON object, no markdown and no extra text:',
  '{"relevant":true,"tier":2,"display":"Clean answer name","reason":"short reason, max 12 words"}',
  'display = the answer spelled correctly with normal capitalisation (keep the player wording when valid).',
  'reason = simple English, max 12 words, why it fits or why not and why that tier.'
].join('\n');

function aiUserText(prompt, answer) {
  return 'Prompt: "' + prompt + '"\nPlayer answer: "' + answer + '"\nJudge this answer carefully and reply with the JSON object only.';
}

function extractJson(text) {
  let s = String(text || '').trim();
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '');
  const a = s.indexOf('{');
  const b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(s.slice(a, b + 1)); } catch (err) { return null; }
}

function normalizeAiVerdict(raw, answer) {
  if (!raw || typeof raw !== 'object') return null;
  const relevant = raw.relevant === true || raw.relevant === 'true';
  let tier = Number(raw.tier);
  if (!Number.isFinite(tier)) tier = 0;
  tier = Math.max(0, Math.min(5, Math.round(tier)));
  let display = String(raw.display == null ? '' : raw.display).replace(/\s+/g, ' ').trim().slice(0, 64);
  if (!display) display = answer;
  let reason = String(raw.reason == null ? '' : raw.reason).replace(/\s+/g, ' ').trim().slice(0, 100);
  return { relevant, tier: relevant ? tier : -1, pts: relevant ? TIER_PTS[tier] : 0, display, reason };
}

async function gradeWithGemini(prompt, answer) {
  const url = AI.base + '/models/' + encodeURIComponent(AI.model) + ':generateContent';
  const body = {
    systemInstruction: { parts: [{ text: AI_SYSTEM }] },
    contents: [{ role: 'user', parts: [{ text: aiUserText(prompt, answer) }] }],
    tools: [{ google_search: {} }],
    generationConfig: { temperature: 0.2 }
  };
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': AI.key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(14000)
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const em = data && data.error && data.error.message ? data.error.message : ('HTTP ' + r.status);
    throw new Error('gemini: HTTP ' + r.status + ' ' + em);
  }
  let text = '';
  const cands = data && Array.isArray(data.candidates) ? data.candidates : [];
  for (const c of cands) {
    const parts = (c && c.content && c.content.parts) || [];
    for (const part of parts) if (part && typeof part.text === 'string' && !part.thought) text += part.text;
  }
  return text;
}

async function gradeWithOpenAi(prompt, answer) {
  const body = {
    model: AI.model,
    instructions: AI_SYSTEM,
    input: aiUserText(prompt, answer),
    tools: [{ type: 'web_search' }]
  };
  const r = await fetch(AI.base + '/responses', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + AI.key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(14000)
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const em = data && data.error && data.error.message ? data.error.message : ('HTTP ' + r.status);
    throw new Error('openai: HTTP ' + r.status + ' ' + em);
  }
  if (typeof data.output_text === 'string' && data.output_text) return data.output_text;
  let text = '';
  for (const item of (data && Array.isArray(data.output) ? data.output : [])) {
    if (item && item.type === 'message' && Array.isArray(item.content)) {
      for (const c of item.content) if (c && c.type === 'output_text' && typeof c.text === 'string') text += c.text;
    }
  }
  return text;
}

function aiMessageText(data) {
  const msg = data && data.choices && data.choices[0] && data.choices[0].message;
  if (!msg) return '';
  if (typeof msg.content === 'string') return msg.content;
  if (Array.isArray(msg.content)) return msg.content.map((c) => (c && typeof c.text === 'string' ? c.text : '')).join('');
  return '';
}
async function gradeWithGroq(prompt, answer) {
  const body = {
    model: AI.model,
    messages: [
      { role: 'system', content: AI_SYSTEM },
      { role: 'user', content: aiUserText(prompt, answer) }
    ],
    temperature: 0.2
  };
  const r = await fetch(AI.base + '/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + AI.key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(14000)
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const em = data && data.error && data.error.message ? data.error.message : ('HTTP ' + r.status);
    throw new Error('groq: HTTP ' + r.status + ' ' + em);
  }
  return aiMessageText(data);
}
async function gradeWithAi(prompt, answer) {
  const text = AI.provider === 'gemini' ? await gradeWithGemini(prompt, answer)
    : AI.provider === 'groq' ? await gradeWithGroq(prompt, answer)
    : await gradeWithOpenAi(prompt, answer);
  const verdict = normalizeAiVerdict(extractJson(text), answer);
  if (!verdict) throw new Error('AI reply was not JSON: ' + String(text || '').replace(/\s+/g, ' ').slice(0, 140));
  return verdict;
}

const CORS_ORIGIN = process.env.KRILLION_CORS_ORIGIN || '*';
function corsHeaders() {
  return {
    'access-control-allow-origin': CORS_ORIGIN,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'content-type'
  };
}
function jsonResponse(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }, corsHeaders()) });
}

/* ================= Wikipedia fallback (when the AI limit is reached) ================= */
const WIKI_STOP = new Set(('name names a an the of with in on at to for and or that this give me one some any type kind thing things someone something you can your find list maybe not but is are be as by from its it').split(' '));
const WIKI_API_BASE = process.env.WIKI_API_BASE || 'https://en.wikipedia.org/w/api.php';
function wikiWords(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
}
function isAiLimitError(err) {
  const m = String(err && err.message || err);
  return /\b429\b|rate.?limit|too many requests|quota|exceeded|limit reached/i.test(m);
}
async function wikiFetch(url) {
  return fetch(url, {
    headers: { accept: 'application/json', 'user-agent': 'KrillionFanGame/1.0 (local dev)' },
    signal: AbortSignal.timeout(8000)
  });
}
async function gradeWithWikipedia(prompt, answer) {
  const ansWords = wikiWords(answer);
  if (!ansWords.length || String(answer).trim().length < 2) return null;
  const kw = wikiWords(prompt).filter((w) => w.length >= 3 && !WIKI_STOP.has(w)).slice(0, 8);
  if (!kw.length) return null;
  const kwAlias = { movie: 'film', movies: 'film', film: 'movie', films: 'movie' };
  const api = WIKI_API_BASE;
  const url = api + '?action=query&generator=search&gsrsearch=' + encodeURIComponent(answer) + '&gsrlimit=5&prop=extracts|categories&exintro=1&explaintext=1&cllimit=20&format=json&formatversion=2';
  let d = null, lastErr = null;
  for (let i = 0; i < 2 && !d; i++) {
    try {
      const r = await wikiFetch(url);
      if (r.ok) { d = await r.json().catch(() => null); break; }
      lastErr = new Error('wikipedia search: HTTP ' + r.status);
      if (r.status < 500 && r.status !== 429) break;
    } catch (err) { lastErr = err; }
  }
  if (!d) throw lastErr || new Error('wikipedia search failed');
  const pages = d && d.query && Array.isArray(d.query.pages) ? d.query.pages.slice() : [];
  pages.sort((a, b) => (Number(a && a.index) || 999) - (Number(b && b.index) || 999));
  const reject = { relevant: false, tier: -1, pts: 0, display: answer, reason: 'Not found as an answer on Wikipedia.' };
  for (const page of pages) {
    if (!page || !page.title) continue;
    const titleWords = wikiWords(page.title);
    if (!titleWords.length) continue;
    const titleMatch = titleWords.every((w) => ansWords.includes(w)) || ansWords.every((w) => titleWords.includes(w));
    if (!titleMatch) continue;
    let text = String(page.title || '') + ' ' + String(page.extract || '');
    for (const c of (Array.isArray(page.categories) ? page.categories : [])) text += ' ' + String(c && c.title || '');
    const hay = new Set(wikiWords(text));
    if (!kw.some((w) => hay.has(w) || (kwAlias[w] && hay.has(kwAlias[w])))) continue;
    const display = String(page.title).replace(/\s*\([^)]*\)\s*$/, '').trim() || answer;
    return { relevant: true, tier: 2, pts: 30, display: display, reason: 'Checked on Wikipedia (AI limit reached).' };
  }
  return reject;
}
async function handleGrade(req) {
  if (req.method === 'GET') {
    return jsonResponse({ ok: true, enabled: !!AI.provider, provider: AI.provider || null, model: AI.model || null });
  }
  if (req.method !== 'POST') return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
  let body;
  try { body = await req.json(); } catch (err) { return jsonResponse({ ok: false, error: 'Bad request.' }, 400); }
  const promptId = String(body && body.promptId || '').slice(0, 40);
  const prompt = String(body && body.prompt || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const answer = String(body && body.answer || '').replace(/\s+/g, ' ').trim().slice(0, 64);
  if (!prompt || !answer) return jsonResponse({ ok: false, error: 'Missing prompt or answer.' }, 400);
  if (!AI.provider) {
    return jsonResponse({ ok: false, disabled: true, error: 'AI check is off. Add GROQ_API_KEY, GEMINI_API_KEY or OPENAI_API_KEY to the server.' }, 503);
  }
  const key = promptId + '|' + aiNorm(answer);
  const hit = aiCache.get(key);
  if (hit && Date.now() - hit.ts < AI_CACHE_TTL) return jsonResponse(Object.assign({ ok: true, cached: true }, hit.result));
  try {
    const result = await gradeWithAi(prompt, answer);
    if (aiCache.size > 800) { const first = aiCache.keys().next().value; aiCache.delete(first); }
    aiCache.set(key, { ts: Date.now(), result });
    return jsonResponse(Object.assign({ ok: true, cached: false }, result));
  } catch (err) {
    if (isAiLimitError(err)) {
      try {
        const verdict = await gradeWithWikipedia(prompt, answer);
        if (verdict) return jsonResponse(Object.assign({ ok: true, cached: false, fallback: 'wikipedia' }, verdict));
      } catch (e2) { console.log('[wiki] error: ' + (e2 && e2.message || e2)); }
    }
    console.log('[ai] error: ' + (err && err.message || err));
    return jsonResponse({ ok: false, error: 'AI check failed. Try again.' }, 502);
  }
}

/* ================= HTTP + WebSocket ================= */
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const server = Bun.serve({
  hostname: HOST,
  port: PORT,
  idleTimeout: 255,
  async fetch(req, srv) {
    const u = new URL(req.url);
    if (u.pathname === '/api/grade' || u.pathname.endsWith('/api/grade')) {
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders() });
      return handleGrade(req);
    }
    if (u.pathname === '/ws') {
      if (srv.upgrade(req)) return;
      return new Response('websocket upgrade failed', { status: 400 });
    }
    let p = decodeURIComponent(u.pathname);
    if (p === '/') p = '/index.html';
    const ext = p.slice(p.lastIndexOf('.'));
    let file = Bun.file(root + p);
    if (!(await file.exists())) {
      // Friendly fallback for /krillion/... paths when hosted under a sub-path.
      const idx = p.indexOf('/krillion/');
      if (idx >= 0) file = Bun.file(root + p.slice(idx + '/krillion'.length));
      if (!(await file.exists())) return new Response('not found', { status: 404 });
    }
    return new Response(file, { headers: { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'no-store' } });
  },
  websocket: {
    open(ws) { wsMeta.set(ws, { code: null, playerId: null }); },
    message(ws, message) { handleMessage(ws, message); },
    close(ws) { handleClose(ws); }
  }
});

// Drop old empty rooms every minute.
setInterval(() => {
  const now = Date.now();
  for (const room of [...rooms.values()]) {
    let connected = 0;
    for (const p of room.players.values()) if (p.connected) connected++;
    if (!connected && now - room.touchedAt > 10 * 60 * 1000) deleteRoom(room);
    else if (room.phase !== 'playing' && room.players.size === 0) deleteRoom(room);
  }
}, 60000);

console.log('serving krillion on http://' + HOST + ':' + PORT + ' (multiplayer lobby: /ws, max ' + MAX_PLAYERS + ' players)');
console.log('AI answer judge: ' + (AI.provider ? AI.provider + ' / ' + AI.model : 'OFF - set GROQ_API_KEY (free), GEMINI_API_KEY or OPENAI_API_KEY to turn it on'));
