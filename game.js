/* KRILLION (fan-made) · game logic, scene renderer and 8-bit sound
 * A study of krillion.io in the pixel-3D style of fairways.world. Not affiliated with either.
 */
(function () {
  'use strict';

  const BANK = window.KRILLION_BANK;
  const BACKEND_BASE = typeof window.KRILLION_BACKEND === 'string' ? window.KRILLION_BACKEND.trim().replace(/\/+$/, '') : '';
  const STATIC_ONLY = !BACKEND_BASE && (location.hostname.endsWith('.github.io') || location.protocol === 'file:');
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  /* ================= Constants ================= */
  const TIERS = [
    { name: 'Plankton',   pts: 10,  color: '#8fa3c4', emoji: '🫧', blurb: 'The answer everyone blurts out.', depth: 0.08 },
    { name: 'Too Clever', pts: 15,  color: '#ff9f43', emoji: '🤡', blurb: 'A famously “obscure” pick. Everyone reaches for it.', depth: 0.18 },
    { name: 'Schooler',   pts: 30,  color: '#4de3ff', emoji: '🐟', blurb: 'Solid — swims with the school.', depth: 0.36 },
    { name: 'Rare',       pts: 60,  color: '#ff5252', emoji: '🦑', blurb: 'Genuinely uncommon. Nice pull.', depth: 0.6 },
    { name: 'Deep Cut',   pts: 85,  color: '#9d7bff', emoji: '🏮', blurb: 'True obscurity. Few go this deep.', depth: 0.82 },
    { name: 'One in a Krillion', pts: 100, color: '#ffd166', emoji: '🌟', blurb: 'The designated gem. Trench floor.', depth: 0.97 }
  ];

  const ZONES = [
    { name: 'The Sunlight Zone', banner: 'THE SUNLIGHT ZONE', sub: '0 – 200 m', from: 0, to: 200 },
    { name: 'The Twilight Zone', banner: 'THE TWILIGHT ZONE', sub: '200 – 1,000 m', from: 200, to: 1000 },
    { name: 'The Midnight Zone', banner: 'THE MIDNIGHT ZONE', sub: '1,000 – 4,000 m', from: 1000, to: 4000 },
    { name: 'The Abyssal Zone', banner: 'THE ABYSSAL ZONE', sub: '4,000 – 6,000 m', from: 4000, to: 6000 },
    { name: 'The Hadal Zone', banner: 'THE HADAL ZONE', sub: '6,000 – 7,000 m', from: 6000, to: 1e9 }
  ];

  const MARKERS = [
    { m: 120, t: 'light begins to fade' },
    { m: 200, t: 'most sunlight stops here' },
    { m: 332, t: 'deepest scuba dive ever', d: '332 m' },
    { m: 500, t: 'emperor penguins dive this deep' },
    { m: 670, t: 'pressure: 67x the surface' },
    { m: 780, t: 'siphonophore drift zone' },
    { m: 1000, t: 'THE MIDNIGHT ZONE', zone: true },
    { m: 1300, t: 'anglerfish territory' },
    { m: 2000, t: 'sperm whales hunt below here' },
    { m: 2300, t: 'giant squid territory' },
    { m: 2700, t: 'sperm whales duel giant squid here' },
    { m: 3000, t: 'colossal squid eyes: football-sized' },
    { m: 3300, t: 'the water is 2°C and utterly black' },
    { m: 3800, t: 'the Titanic rests here', d: '3,800 m', major: true },
    { m: 4000, t: 'THE ABYSSAL ZONE', zone: true },
    { m: 4400, t: 'cusk eels patrol the plain' },
    { m: 5000, t: 'the abyssal plain stretches out' },
    { m: 5500, t: 'deeper than most submarines survive' },
    { m: 6000, t: 'THE HADAL ZONE', zone: true },
    { m: 6400, t: 'named for Hades. fitting.' },
    { m: 7000, t: 'the trench floor', d: '7,000 m', zone: true, major: true }
  ];

  const WATER = [
    [0,    '#3ea8d8', '#0f5c98'],
    [60,   '#2a8ec6', '#0d4f8a'],
    [200,  '#16699f', '#083566'],
    [600,  '#0a3a6b', '#051c3f'],
    [1000, '#062a52', '#03142e'],
    [2000, '#041b38', '#020c1d'],
    [3000, '#031226', '#010812'],
    [4000, '#020c1b', '#01050d'],
    [6000, '#010812', '#000308'],
    [7000, '#010610', '#000205']
  ];

  const DAY_ONE = new Date(2026, 6, 15); // 15 July 2026 = Daily Dive #1
  const DAY_MS = 86400000;
  const SAVE_KEY = 'krillion-fan-save-v1';

  /* ================= Small helpers ================= */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWith(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function dayNumFor(d) { return Math.round((startOfDay(d) - DAY_ONE) / DAY_MS) + 1; }
  function dateForDay(n) { const d = new Date(DAY_ONE); d.setDate(d.getDate() + n - 1); return d; }
  function todayDayNum() { return Math.max(1, dayNumFor(new Date())); }
  function dateLabel(d) {
    const s = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    return s.replace(',', '');
  }
  function zoneIndex(m) { return m < 200 ? 0 : m < 1000 ? 1 : m < 4000 ? 2 : m < 6000 ? 3 : 4; }
  function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function promptById(id) { return BANK.prompts.find((p) => p.id === id) || null; }
  function packById(id) { return BANK.packs.find((p) => p.id === id) || null; }

  /* ================= Answer matching ================= */
  const SPELL_FIX = {
    mt: 'mount', grey: 'gray', tyre: 'tire', kerb: 'curb', storey: 'story',
    jewellery: 'jewelry', pyjamas: 'pajamas', plough: 'plow', mould: 'mold', moult: 'molt',
    smoulder: 'smolder', aluminium: 'aluminum', sulphur: 'sulfur', ageing: 'aging', manoeuvre: 'maneuver',
    colour: 'color', favourite: 'favorite', flavour: 'flavor', behaviour: 'behavior', neighbour: 'neighbor',
    harbour: 'harbor', armour: 'armor', rumour: 'rumor', humour: 'humor', labour: 'labor', odour: 'odor',
    vapour: 'vapor', splendour: 'splendor', tumour: 'tumor', valour: 'valor', vigour: 'vigor',
    saviour: 'savior', endeavour: 'endeavor', centre: 'center', metre: 'meter', theatre: 'theater',
    litre: 'liter', fibre: 'fiber', calibre: 'caliber', sombre: 'somber', spectre: 'specter',
    sabre: 'saber', lustre: 'luster', meagre: 'meager', ochre: 'ocher', sepulchre: 'sepulcher',
    doughnut: 'donut', yoghurt: 'yogurt', barbeque: 'barbecue', storeys: 'story'
  };
  const DROP_WORDS = { the: 1, a: 1, an: 1 };
  function normWords(input) {
    let x = String(input).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    x = x.replace(/&/g, ' and ').replace(/['\u2019`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    let words = x.split(' ').filter(Boolean);
    words = words.filter((w) => !DROP_WORDS[w]);
    for (let i = 0; i < words.length; i++) {
      let w = words[i];
      if (w.length > 3 && w.endsWith('ies')) w = w.slice(0, -3) + 'y';
      else if (w.length > 3 && /(ses|xes|zes|ches|shes|oes)$/.test(w)) w = w.slice(0, -2);
      else if (w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1);
      words[i] = SPELL_FIX[w] || w;
    }
    return words;
  }
  // Key for exact lookups: word order does not matter ("rex t" = "t rex").
  function normKey(input) {
    const w = normWords(input);
    return (w.length > 1 ? w.slice().sort() : w).join(' ');
  }
  function plainKey(input) { return normWords(input).join(' '); }
  const indexCache = new Map();
  function buildIndex(prompt) {
    let idx = indexCache.get(prompt);
    if (idx) return idx;
    const map = new Map();
    const entries = [];
    prompt.tiers.forEach((tier, t) => {
      tier.forEach((item) => {
        const names = Array.isArray(item) ? item : [item];
        const display = names[0];
        names.forEach((nm) => {
          const w = normWords(nm);
          if (!w.length) return;
          const k = (w.length > 1 ? w.slice().sort() : w).join(' ');
          if (map.has(k)) return;
          const e = { tier: t, display: display, norm: k, plain: w.join(' ') };
          map.set(k, e);
          entries.push(e);
        });
      });
    });
    idx = { map: map, entries: entries };
    indexCache.set(prompt, idx);
    return idx;
  }
  // Edit distance that counts a swapped letter pair ("titanuim") as one slip.
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev2 = null;
    let prev = new Array(n + 1), cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, prev2[j - 2] + 1);
        }
        cur[j] = v;
      }
      prev2 = prev;
      prev = cur;
      cur = new Array(n + 1);
    }
    return prev[n];
  }
  function findKey(idx, k) {
    const hit = idx.map.get(k);
    if (hit) return hit;
    const words = k.split(' ');
    if (words.indexOf('mount') >= 0) {
      if (words.length > 1) {
        const h = idx.map.get(words.filter((w) => w !== 'mount').join(' '));
        if (h) return h;
      }
    } else {
      const h = idx.map.get(words.concat('mount').sort().join(' '));
      if (h) return h;
    }
    return null;
  }
  // How many letters may be wrong before a guess is no longer trusted.
  function typoLimit(len) {
    if (len <= 5) return 1;
    if (len <= 8) return 2;
    return 3;
  }
  function lookupAnswer(prompt, input) {
    const idx = buildIndex(prompt);
    const k = normKey(input);
    if (!k || k.length < 2) return null;
    const hit = findKey(idx, k);
    if (hit) return { tier: hit.tier, display: hit.display };
    const kt = k.split(' ');
    const kp = plainKey(input);
    let best = null, second = null;
    const offer = (s, e) => {
      if (best && best.e.display === e.display && best.e.tier === e.tier) return;
      if (!best || s < best.s || (s === best.s && e.tier < best.e.tier)) {
        if (best) second = best;
        best = { s: s, e: e };
      } else if ((!second || s < second.s) && !(second && second.e.display === e.display && second.e.tier === e.tier)) {
        second = { s: s, e: e };
      }
    };
    for (const e of idx.entries) {
      if (e.norm === k) continue;
      // 1) Cut-off word: "spoo" -> Spoon, "brocc" -> Broccoli.
      if (k.length >= 3 && e.norm.startsWith(k) && k.length / e.norm.length >= 0.6) {
        offer(0.4 + (e.norm.length - k.length) * 0.05, e);
        continue;
      }
      // 2) One word of a longer answer: "chocolate" -> Hot chocolate.
      if (kt.length === 1 && k.length >= 4 && e.norm.length > k.length && e.norm.indexOf(k) >= 0 && k.length / e.norm.length >= 0.62) {
        offer(0.6, e);
        continue;
      }
      // 3) Typo or swapped letters: "titanum", "titanuim", "bannana".
      const lim = Math.min(typoLimit(k.length), typoLimit(e.norm.length));
      if (Math.abs(e.norm.length - k.length) <= lim) {
        let d = lev(k, e.norm);
        if (kp !== k) d = Math.min(d, lev(kp, e.norm));
        if (e.plain !== e.norm) {
          d = Math.min(d, lev(k, e.plain));
          if (kp !== k) d = Math.min(d, lev(kp, e.plain));
        }
        if (d <= lim) offer(d, e);
      }
    }
    if (!best) {
      // Nothing close. Offer a soft guess only when a word in an answer starts with the text.
      if (k.length >= 3) {
        for (const e of idx.entries) {
          const ws = e.norm.split(' ');
          for (let i = 0; i < ws.length; i++) {
            if (ws[i].startsWith(k)) { offer(1.5 - (k.length / ws[i].length) * 0.2, e); break; }
          }
        }
      }
      if (!best) return null;
      return { none: true, suggestion: best.e };
    }
    // Auto-correct when the guess is strong. Very short words need a clear winner.
    const short = k.length <= 3;
    if (best.s > 0.9 && (short ? (second && second.s <= best.s) : best.s > typoLimit(k.length))) {
      return { none: true, suggestion: best.e };
    }
    return { tier: best.e.tier, display: best.e.display, fixed: true };
  }

  /* ================= Save data ================= */
  function defaultSave() {
    return {
      sound: true,
      days: {},
      archive: {},
      stats: { rounds: 0, dailies: 0, streak: 0, lastDailyDay: 0, bestDepth: 0, bestDaily: 0, tierCounts: [0, 0, 0, 0, 0, 0] }
    };
  }
  function loadSave() {
    const base = defaultSave();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      const merged = Object.assign(base, data);
      merged.stats = Object.assign(base.stats, data.stats || {});
      if (!Array.isArray(merged.stats.tierCounts) || merged.stats.tierCounts.length !== 6) merged.stats.tierCounts = [0, 0, 0, 0, 0, 0];
      if (!merged.days) merged.days = {};
      if (!merged.archive) merged.archive = {};
      return merged;
    } catch (err) {
      return base;
    }
  }
  let save = loadSave();
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (err) { /* private mode */ } }

  /* ================= 8-bit sound synth ================= */
  const Sound = (function () {
    let ac = null;
    function ctx() {
      if (!save.sound) return null;
      try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        return ac;
      } catch (err) { return null; }
    }
    function tone(freq, dur, opt) {
      const c = ctx();
      if (!c) return;
      const o = opt || {};
      const t0 = c.currentTime + (o.delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = o.type || 'square';
      osc.frequency.setValueAtTime(freq, t0);
      if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(24, o.slide), t0 + dur);
      const vol = o.vol || 0.04;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    }
    function seq(freqs, step, dur, opt) {
      freqs.forEach((f, i) => tone(f, dur, Object.assign({}, opt || {}, { delay: i * step })));
    }
    return {
      unlock: function () { ctx(); },
      click: function () { tone(620, 0.05, { vol: 0.03 }); },
      beep: function (hi) { tone(hi ? 660 : 440, 0.07, { type: 'triangle', vol: 0.05 }); },
      go: function () { seq([523, 784], 0.07, 0.09, { vol: 0.045 }); },
      tick: function () { tone(920, 0.045, { vol: 0.035 }); },
      bad: function () { tone(165, 0.11, { type: 'sawtooth', vol: 0.04 }); tone(140, 0.14, { type: 'sawtooth', vol: 0.04, delay: 0.13 }); },
      dive: function () { tone(520, 0.55, { type: 'triangle', vol: 0.05, slide: 110 }); tone(260, 0.5, { type: 'sine', vol: 0.04, slide: 70, delay: 0.05 }); },
      zone: function () { tone(110, 0.5, { type: 'sine', vol: 0.06, slide: 82 }); tone(165, 0.45, { type: 'triangle', vol: 0.03, delay: 0.06 }); },
      tier: function (t) {
        const steps = [0, 4, 7, 12, 16, 19, 24];
        const n = Math.min(7, t + 2);
        for (let i = 0; i < n; i++) {
          tone(392 * Math.pow(2, steps[i] / 12), 0.12, { vol: 0.045, delay: i * 0.065 });
        }
        if (t >= 4) tone(1568, 0.3, { type: 'triangle', vol: 0.03, delay: n * 0.065 });
      },
      timeout: function () { tone(330, 0.16, { type: 'triangle', slide: 220, vol: 0.05 }); tone(220, 0.26, { type: 'triangle', slide: 110, vol: 0.05, delay: 0.17 }); },
      complete: function () {
        seq([523, 659, 784, 1047, 784, 1047, 1319], 0.095, 0.16, { vol: 0.05 });
        seq([131, 131, 165, 196], 0.19, 0.3, { type: 'triangle', vol: 0.05 });
      }
    };
  })();

  /* ================= Element refs ================= */
  const canvas = $('#scene');
  const ctx = canvas.getContext('2d');
  const body = document.body;
  const landingEl = $('#landing');
  const gameEl = $('#game');
  const modal = $('#modal');
  const modalBody = $('#modalBody');
  const toastEl = $('#toast');
  const soundBtn = $('#soundBtn');
  const menuBtn = $('#menuBtn');
  const homeBtn = $('#homeBtn');
  const dailyBtn = $('#dailyBtn');
  const dailyNote = $('#dailyNote');
  const diveChip = $('#diveChip');
  const nextDiveEl = $('#nextDive');
  const krillBubble = $('#krillBubble');
  const modeLabel = $('#modeLabel');
  const depthValEl = $('#depthVal');
  const zoneNameEl = $('#zoneName');
  const scoreValEl = $('#scoreVal');
  const scoreFillEl = $('#scoreFill');
  const promptCardEl = $('#promptCard');
  const dockEl = $('#dock');
  const qCountCard = $('#qCountCard');
  const ambEl = $('#ambient');
  const pipsEl = $('#pips');
  const ladderEl = $('#resLadder');
  const rulerEl = $('#ruler');
  const rulerTrack = $('#rulerTrack');
  const rulerCaret = $('#rulerCaret');
  const zoneBanner = $('#zoneBanner');
  const qCount = $('#qCount');
  const qCat = $('#qCat');
  const qText = $('#qText');
  const qPreview = $('#qPreview');
  const previewNum = $('#previewNum');
  const answerForm = $('#answerForm');
  const answerInput = $('#answerInput');
  const submitBtn = $('#submitBtn');
  const timerWrap = $('#timerWrap');
  const timerBar = $('#timerBar');
  const timerNum = $('#timerNum');
  const qMsg = $('#qMsg');
  const qResult = $('#qResult');
  const resTier = $('#resTier');
  const resPts = $('#resPts');
  const resAnswer = $('#resAnswer');
  const resBlurb = $('#resBlurb');
  const resGain = $('#resGain');
  const resTotal = $('#resTotal');
  const continueBtn = $('#continueBtn');
  const mpNext = $('#mpNext');
  const mpBar = $('#mpBar');
  const lobbyEl = $('#lobby');
  const mpEntry = $('#mpEntry');
  const mpRoom = $('#mpRoom');
  const mpName = $('#mpName');
  const mpCode = $('#mpCode');
  const mpEntryMsg = $('#mpEntryMsg');
  const mpRoomMsg = $('#mpRoomMsg');
  const mpRoomCode = $('#mpRoomCode');
  const mpRoomKicker = $('#mpRoomKicker');
  const mpListHead = $('#mpListHead');
  const mpCount = $('#mpCount');
  const mpPlayers = $('#mpPlayers');
  const mpStart = $('#mpStart');
  const mpWait = $('#mpWait');
  const mpLeaveBtn = $('#mpLeave');
  const mpBack = $('#mpBack');
  const mpCreate = $('#mpCreate');
  const mpJoinForm = $('#mpJoinForm');
  const mpCopyCode = $('#mpCopyCode');
  const mpBtn = $('#mpBtn');

  let modalOpen = false;
  let modalKind = '';
  let game = null;
  let toastTimer = 0;

  function showToast(text) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1900);
  }

  function openModal(kind, html) {
    modalKind = kind;
    modalBody.innerHTML = html;
    modal.hidden = false;
    modalOpen = true;
    const closeBtn = $('.modal-close', modal);
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modalOpen) return;
    modal.hidden = true;
    modalOpen = false;
    modalKind = '';
    const wasDone = game && game.phase === 'done';
    modalBody.innerHTML = '';
    if (wasDone) { leaveToLanding(); }
    else if (game && game.phase === 'answer') { setTimeout(() => answerInput.focus(), 30); }
  }

  /* ================= Panels ================= */
  function panelWrap(kicker, title, inner) {
    return '<div class="panel"><p class="panel-kicker">' + kicker + '</p><h2 class="panel-title">' + title + '</h2>' + inner + '</div>';
  }

  function tierTableRows() {
    return TIERS.map((t) =>
      '<div class="tier-row"><span class="tier-chip" style="--tc:' + t.color + '">' + t.name + '</span>' +
      '<span class="tp">' + t.pts + ' pts</span><span class="td">' + (t.pts * 10) + ' m deeper</span></div>'
    ).join('');
  }

  function openPanel(name) {
    Sound.click();
    if (name === 'how') {
      openModal('how', panelWrap('THE RULES', 'How to play KRILLION',
        '<p><b>KRILLION</b> is a guessing game from the deep. Each dive has 7 prompts. You get 25 seconds per prompt and one answer.</p>' +
        '<ul>' +
        '<li><b>Read the prompt.</b> You see it for 3 seconds before you can type.</li>' +
        '<li><b>Type one answer.</b> There is no list to choose from. Any answer that fits counts.</li>' +
        '<li><b>Rarer answers score more.</b> Every answer sits in one of 6 tiers, from 10 to 100 points.</li>' +
        '<li><b>Every point sinks you 10 metres.</b> 700 points is 7,000 metres: the trench floor.</li>' +
        '<li><b>Not in the card?</b> An AI with web search can judge the answer and score how rare it is. If the server has no AI key, try another answer.</li>' +
        '<li><b>Out of time?</b> The current takes that prompt. You get 0 points for it.</li>' +
        '<li><b>One dive per day.</b> The Daily Dive is the same for everyone and changes at midnight. Missed a day? Play it from the archive.</li>' +
        '</ul>' +
        '<h3>The answer cards</h3>' +
        '<p>Matching ignores capitals, accents, punctuation, a leading “the” and a plural “s”. A small typo is forgiven when the answer is clear.</p>' +
        '<p>If an answer is not in the card, the game can ask an AI that searches the web. The AI checks if the answer fits the prompt and how rare it is. Only the prompt and your answer are sent to the AI, and repeated answers are cached on the server. This needs an API key on the server; without one, only the local card is used.</p>' +
        '<h3>Ways to play</h3>' +
        '<p><b>Daily Dive:</b> 7 prompts, same for everyone, once a day.<br><b>Free play ∞:</b> random prompts, as many rounds as you like. It never touches your daily or your streak.<br><b>Archive ⟲:</b> play any past dive for practice.<br><b>Packs:</b> 7 prompts from one theme.<br><b>Dive with friends:</b> up to 5 players share a join code, get the same prompts at the same time, and watch a live lobby roster. Each diver answers on their own screen.</p>' +
        '<div class="btn-row"><button class="btn btn-primary" data-act="go-daily-from-panel">▼ BEGIN DESCENT ▼</button><button class="btn" data-act="open-tiers">RARITY TIERS</button><button class="btn" data-act="open-zones">THE ZONES</button></div>'
      ));
    } else if (name === 'tiers') {
      openModal('tiers', panelWrap('UNDER THE HOOD', 'The six rarity tiers',
        '<p>Every recognised answer sits in one of six tiers. The tier decides the points and the depth. Tiers are set by the editor, not by live player counts.</p>' +
        '<div class="tier-row"><span class="dim">Tier</span><span class="tp">Points</span><span class="td">Depth gained</span></div>' +
        tierTableRows() +
        '<p class="dim" style="margin-top:14px">“The pick that feels clever? The school thought of it too.”</p>' +
        '<div class="btn-row"><button class="btn btn-primary" data-act="go-daily-from-panel">▼ BEGIN DESCENT ▼</button></div>'
      ));
    } else if (name === 'about') {
      openModal('about', panelWrap('ABOUT', 'About this fan copy',
        '<p>This is a <b>fan-made study</b> of <b>krillion.io</b>, built in the pixel-3D, synth-sound style of <b>fairways.world</b>. It is not affiliated with or endorsed by either site.</p>' +
        '<p>All prompts and answer cards are written locally for this copy. They live in <code>answers.js</code>, so you can edit them.</p>' +
        '<h3>Sound</h3><p>Every sound is made live in your browser with an 8-bit style synthesiser. No audio files.</p>' +
        '<h3>Your data</h3><p>Results, streak and settings stay in this browser only (local storage). Nothing is sent anywhere.</p>' +
        '<h3>Progress</h3><p>Dives: ' + save.stats.rounds + ' · Streak: ' + save.stats.streak + ' · Best depth: ' + fmt(save.stats.bestDepth) + ' m</p>' +
        '<div class="btn-row"><button class="btn" data-act="open-menu">MENU</button><button class="btn" data-act="wipe" style="border-color:rgba(255,107,122,.5);color:#ffb3bc">ERASE SAVED PROGRESS</button></div>'
      ));
    } else if (name === 'zones') {
      openZonesPanel();
    } else if (name === 'stats') {
      openStatsPanel();
    } else if (name === 'menu') {
      openMenu();
    }
  }

  function openZonesPanel() {
    const marks = MARKERS.filter((m) => m.zone || m.major).map((m) => '<li>' + esc(m.t) + ' <span class="dim">· ' + fmt(m.m) + ' m</span></li>').join('');
    const zones = ZONES.map((z, i) => '<div class="tier-row"><span class="tier-chip" style="--tc:' + ['#8fe3ff', '#58b6ff', '#7b8cff', '#a58bff', '#ffd166'][i] + '">' + z.banner.replace('THE ', '') + '</span><span class="tp">' + z.sub + '</span><span class="td">' + (['Sunlight reaches here.', 'Light fades. Glow takes over.', 'Utterly black. Bioluminescence only.', 'The plain. Cold and vast.', 'The trench. 7,000 m is the floor.'][i]) + '</span></div>').join('');
    openModal('zones', panelWrap('THE WATER COLUMN', 'The zones of the dive',
      '<p>Depth is your score in metres: <b>1 point = 10 m</b>. A perfect 700-point dive reaches 7,000 m.</p>' + zones +
      '<h3>Depth markers</h3><ul>' + marks + '</ul>' +
      '<div class="btn-row"><button class="btn btn-primary" data-act="go-daily-from-panel">▼ BEGIN DESCENT ▼</button></div>'
    ));
  }

  function openStatsPanel() {
    const st = save.stats;
    const totalTiers = st.tierCounts.reduce((a, b) => a + b, 0) || 1;
    const bars = TIERS.map((t, i) => {
      const n = st.tierCounts[i] || 0;
      const pct = Math.round((n / totalTiers) * 100);
      return '<div class="tier-bar"><span class="tier-chip" style="--tc:' + t.color + ';min-width:82px;text-align:center">' + t.name + '</span>' +
        '<div class="tb-track"><div class="tb-fill" style="--tc:' + t.color + ';width:' + pct + '%"></div></div><span class="tb-n">' + n + '</span></div>';
    }).join('');
    openModal('stats', panelWrap('YOUR LOGBOOK', 'Dive stats',
      '<div class="stats-grid">' +
      '<div class="stat-box"><b>' + st.streak + '</b><span>day streak</span></div>' +
      '<div class="stat-box"><b>' + st.dailies + '</b><span>daily dives done</span></div>' +
      '<div class="stat-box"><b>' + st.rounds + '</b><span>rounds played</span></div>' +
      '<div class="stat-box"><b>' + fmt(st.bestDepth) + ' m</b><span>deepest dive</span></div>' +
      '<div class="stat-box"><b>' + fmt(st.bestDaily) + ' m</b><span>best daily</span></div>' +
      '</div>' +
      '<h3>Answers by tier</h3>' + bars +
      '<div class="btn-row"><button class="btn" data-act="open-archive">ARCHIVE ⟲</button><button class="btn" data-act="go-free-from-panel">FREE PLAY ∞</button></div>'
    ));
  }

  function openMenu() {
    Sound.click();
    const html = panelWrap('KRILLION', 'Menu',
      '<div class="menu-list">' +
      '<button class="menu-item" data-act="go-home">Home <small>back to the surface</small></button>' +
      '<button class="menu-item" data-act="go-daily-from-panel">Daily Dive <small>today’s 7 prompts</small></button>' +
      (STATIC_ONLY ? '' : '<button class="menu-item" data-act="open-mp">Play with friends <small>lobby · join code · max 5</small></button>') +
      '<button class="menu-item" data-act="go-free-from-panel">Free Play ∞ <small>random, unlimited</small></button>' +
      '<button class="menu-item" data-act="open-archive">Archive ⟲ <small>past dives</small></button>' +
      '<button class="menu-item" data-act="open-packs">Packs <small>play by theme</small></button>' +
      '<button class="menu-item" data-act="open-how">How to play <small>rules in one minute</small></button>' +
      '<button class="menu-item" data-act="open-tiers">Rarity tiers <small>10 to 100 points</small></button>' +
      '<button class="menu-item" data-act="open-zones">The zones <small>0 to 7,000 m</small></button>' +
      '<button class="menu-item" data-act="open-stats">Stats <small>streak and logbook</small></button>' +
      '<button class="menu-item" data-act="toggle-sound">Sound <small>' + (save.sound ? 'on' : 'off') + '</small></button>' +
      '<button class="menu-item" data-act="open-about">About <small>fan-made copy</small></button>' +
      '</div>'
    );
    openModal('menu', html);
  }

  function promptsForDay(dayNum) {
    const seed = (0x4b52494c ^ Math.imul(dayNum, 2654435761)) >>> 0;
    return shuffleWith(BANK.prompts, mulberry32(seed)).slice(0, 7);
  }
  function promptsForPack(packId) {
    const pool = BANK.prompts.filter((p) => p.pack === packId);
    return shuffleWith(pool, Math.random).slice(0, 7);
  }
  function promptsForFree() {
    return shuffleWith(BANK.prompts, Math.random).slice(0, 7);
  }

  const PACK_COLORS = ['#6fe3c8', '#ffd166', '#58b6ff', '#a58bff', '#ff9a5c', '#ff7a9c'];

  function openArchive() {
    Sound.click();
    const today = todayDayNum();
    let tiles = '';
    for (let d = today; d >= 1; d--) {
      const done = save.days[d];
      const arc = save.archive[d];
      const dt = dateForDay(d);
      const isToday = d === today;
      let tag = '';
      let cls = 'tile';
      if (isToday && done) { tag = 'VIEW SCORECARD'; cls += ' done today'; }
      else if (isToday) { tag = 'TODAY'; cls += ' today'; }
      else if (done) { tag = '✓ ' + fmt(done.score * 10) + ' m'; cls += ' done'; }
      else if (arc) { tag = 'BEST ' + fmt(arc.score * 10) + ' m'; cls += ' done'; }
      tiles += '<button class="' + cls + '" data-act="play-archive" data-day="' + d + '">' +
        '<b>#' + d + '</b>' + dateLabel(dt) +
        (tag ? '<span class="tile-tag">' + tag + '</span>' : '<small>not played · play ▸</small>') +
        '</button>';
    }
    openModal('archive', panelWrap('ARCHIVE ⟲', 'Every dive so far',
      '<p>Daily Dive #1 was on 15 July 2026. Every day has its own 7 prompts, fixed by the date. Archive dives are for practice: they never change your streak.</p>' +
      '<div class="grid-cards">' + tiles + '</div>'
    ));
    const grid = modalBody.querySelector('.grid-cards');
    if (grid) grid.scrollIntoView({ block: 'nearest' });
  }

  function openPacks() {
    Sound.click();
    const tiles = BANK.packs.map((pk, i) => {
      const n = BANK.prompts.filter((p) => p.pack === pk.id).length;
      return '<button class="tile pack-tile" style="--pc:' + PACK_COLORS[i % PACK_COLORS.length] + '" data-act="play-pack" data-pack="' + pk.id + '">' +
        '<b>' + esc(pk.name) + '</b>' + esc(pk.blurb) +
        '<small>' + n + ' prompts · play 7 ▸</small></button>';
    }).join('');
    openModal('packs', panelWrap('THEMED PACKS', 'Pick a world, dive in',
      '<p>Every pack has a pool of prompts. A pack round takes 7 at random, shuffled. Free and unlimited: it never touches your daily dive or streak.</p>' +
      '<div class="grid-cards">' + tiles + '</div>'
    ));
  }

  function updateLanding() {
    const today = todayDayNum();
    const done = save.days[today];
    diveChip.textContent = 'dive #' + today;
    if (done) {
      dailyBtn.textContent = 'VIEW TODAY’S SCORECARD';
      dailyNote.hidden = false;
      dailyNote.textContent = 'dive complete · ' + fmt(done.score * 10) + ' m · ' + done.score + ' pts — a new dive opens at midnight';
    } else {
      dailyBtn.textContent = '▼ BEGIN DESCENT ▼';
      dailyNote.hidden = true;
    }
    updateSoundBtn();
  }

  function updateNextDive() {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    let s = Math.max(0, Math.floor((next - now) / 1000));
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    const pad = (x) => String(x).padStart(2, '0');
    nextDiveEl.textContent = 'next dive in ' + pad(h) + 'h ' + pad(m) + 'm ' + pad(s) + 's';
  }

  function updateSoundBtn() {
    soundBtn.classList.toggle('off', !save.sound);
    soundBtn.setAttribute('aria-pressed', String(!!save.sound));
    soundBtn.title = save.sound ? 'Sound on' : 'Sound off';
  }
  function toggleSound() {
    save.sound = !save.sound;
    persist();
    updateSoundBtn();
    if (save.sound) { Sound.unlock(); Sound.click(); }
    if (modalOpen && modalKind === 'menu') openMenu();
    showToast(save.sound ? 'SOUND ON ♪' : 'SOUND OFF');
  }

  function titleInfoForZone(depth) {
    const zi = zoneIndex(depth);
    return { name: ZONES[zi].name, banner: ZONES[zi].banner };
  }

  /* ================= Round flow ================= */
  function setScreen(name) {
    body.dataset.screen = name;
    landingEl.hidden = name !== 'landing';
    gameEl.hidden = name !== 'game';
    lobbyEl.hidden = name !== 'lobby';
  }

  function buildPips() {
    pipsEl.innerHTML = game.prompts.map(() => '<span class="pip"></span>').join('');
  }
  function setPip(i, tier) {
    const pip = pipsEl.children[i];
    if (!pip) return;
    if (tier < 0) pip.className = 'pip skip';
    else {
      pip.className = 'pip on';
      pip.style.setProperty('--c', TIERS[tier].color);
    }
  }
  function updateHudDepth(m) {
    depthValEl.textContent = fmt(m);
    zoneNameEl.textContent = titleInfoForZone(m).name;
  }
  function updateScoreHud() {
    const score = game ? game.score : 0;
    scoreValEl.textContent = String(score);
    if (scoreFillEl) scoreFillEl.style.transform = 'scaleX(' + clamp(score / 700, 0, 1).toFixed(4) + ')';
  }
  function setLadder(tier) {
    if (!ladderEl) return;
    for (let i = 0; i < ladderEl.children.length; i++) {
      const seg = ladderEl.children[i];
      seg.className = 'res-step' + (i === tier ? ' on' : '') + (tier >= 0 && i < tier ? ' passed' : '');
      seg.style.setProperty('--tc', TIERS[i].color);
    }
  }
  function clearLadder() {
    if (!ladderEl) return;
    for (let i = 0; i < ladderEl.children.length; i++) ladderEl.children[i].className = 'res-step';
  }

  function startRound(mode, opts) {
    Sound.unlock();
    mpQuitIfJoined();
    if (mpBar) mpBar.hidden = true;
    if (mpNext) mpNext.hidden = true;
    const o = opts || {};
    let prompts, label;
    if (mode === 'daily') { prompts = promptsForDay(o.dayNum); label = 'DAILY DIVE #' + o.dayNum; }
    else if (mode === 'archive') { prompts = promptsForDay(o.dayNum); label = 'ARCHIVE · DIVE #' + o.dayNum; }
    else if (mode === 'pack') {
      const pk = packById(o.packId);
      prompts = promptsForPack(o.packId);
      label = 'PACK · ' + (pk ? pk.name.toUpperCase() : 'THEMED');
    } else { prompts = promptsForFree(); label = 'FREE PLAY ∞'; }
    const newGame = {
      mode: mode, label: label, dayNum: o.dayNum || null, packId: o.packId || null,
      prompts: prompts, qIndex: 0, results: [], score: 0, depth: 0,
      phase: 'idle', previewLeft: 0, timeLeft: 25
    };
    game = null;
    closeModalSilent();
    scene.reset();
    game = newGame;
    setScreen('game');
    modeLabel.textContent = label;
    updateScoreHud();
    buildPips();
    updateHudDepth(0);
    startQuestion();
  }

  function startQuestion() {
    const p = game.prompts[game.qIndex];
    const pk = packById(p.pack);
    qCount.textContent = 'PROMPT ' + (game.qIndex + 1) + ' OF ' + game.prompts.length;
    if (qCountCard) qCountCard.textContent = qCount.textContent;
    qCat.textContent = pk ? pk.name.toUpperCase() : '';
    qText.textContent = p.q;
    qMsg.textContent = '';
    qMsg.classList.remove('thinking');
    game.phase = 'preview';
    game.previewLeft = 3;
    game.timeLeft = 25;
    qPreview.hidden = false;
    previewNum.textContent = '3';
    answerForm.hidden = true;
    timerWrap.hidden = true;
    timerWrap.classList.remove('low');
    qResult.hidden = true;
    continueBtn.hidden = true;
    answerInput.value = '';
    answerInput.disabled = false;
    if (submitBtn) submitBtn.disabled = false;
    answerInput.classList.remove('shake');
    promptCardEl.hidden = false;
    dockEl.hidden = false;
    gameEl.classList.remove('reveal');
    if (pipsEl) for (let i = 0; i < pipsEl.children.length; i++) {
      if (i === game.qIndex) pipsEl.children[i].className = 'pip cur';
    }
  }

  function beginAnswer() {
    if (!game || game.phase !== 'preview') return;
    game.phase = 'answer';
    game.timeLeft = 25;
    qPreview.hidden = true;
    answerForm.hidden = false;
    timerWrap.hidden = false;
    timerBar.style.transform = 'scaleX(1)';
    timerNum.textContent = '25';
    Sound.go();
    setTimeout(() => { if (game && game.phase === 'answer' && !modalOpen) answerInput.focus(); }, 20);
  }

  let aiCheckSeq = 0;
  let aiOffNoticed = false;
  let aiAvailable = null;
  let aiOffReason = '';
  function setAiBusy(busy) {
    if (submitBtn) submitBtn.disabled = !!busy;
    answerInput.disabled = !!busy;
  }
  function probeAi() {
    if (STATIC_ONLY) { aiAvailable = false; aiOffReason = 'static'; return; }
    fetch(BACKEND_BASE + '/api/grade', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.ok) { aiAvailable = !!d.enabled; aiOffReason = d.enabled ? '' : 'key'; }
        else { aiAvailable = false; aiOffReason = 'key'; }
      })
      .catch(function () { aiAvailable = false; aiOffReason = 'server'; });
  }
  function requestAiCheck(raw, suggestion) {
    if (!game || game.phase !== 'answer' || game.aiPending) return;
    if (STATIC_ONLY) { wrongAnswer('Not on the card yet. Try another answer.', suggestion); return; }
    if (aiAvailable === false) {
      if (aiOffReason === 'key' && !aiOffNoticed) { aiOffNoticed = true; showToast('AI CHECK IS OFF \u00b7 NO API KEY ON SERVER'); }
      wrongAnswer('Not on the card yet. Try another answer.', suggestion);
      return;
    }
    const qIdx = game.qIndex;
    const prompt = game.prompts[qIdx];
    const seq = ++aiCheckSeq;
    game.aiPending = true;
    setAiBusy(true);
    qMsg.textContent = '\u2726 AI is checking \u201c' + raw + '\u201d\u2026';
    qMsg.classList.add('thinking');
    fetch(BACKEND_BASE + '/api/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ promptId: prompt.id, prompt: prompt.q, answer: raw })
    }).then(function (r) {
      return r.json().then(function (data) { return { status: r.status, data: data }; }, function () { return { status: r.status, data: null }; });
    }).then(function (out) {
      if (seq !== aiCheckSeq || !game || game.phase !== 'answer' || game.qIndex !== qIdx) return;
      game.aiPending = false;
      setAiBusy(false);
      qMsg.classList.remove('thinking');
      const data = out.data || {};
      if (out.status === 200 && data.ok) {
        if (data.relevant) {
          applyAnswer({ given: raw, tier: data.tier, pts: data.pts, fixed: false, display: data.display || raw, ai: true, reason: data.reason || '' });
        } else {
          const why = data.reason ? 'AI check: ' + data.reason : 'AI check: that answer does not fit.';
          wrongAnswer(why + ' Try another answer.', suggestion);
        }
        return;
      }
      if (data.disabled) {
        if (!aiOffNoticed) { aiOffNoticed = true; showToast('AI CHECK IS OFF \u00b7 NO API KEY ON SERVER'); }
      } else if (out.status !== 503) {
        showToast('AI CHECK FAILED \u00b7 TRY AGAIN');
      }
      wrongAnswer('Not on the card yet. Try another answer.', suggestion);
    }).catch(function () {
      if (seq !== aiCheckSeq || !game || game.phase !== 'answer' || game.qIndex !== qIdx) return;
      game.aiPending = false;
      setAiBusy(false);
      qMsg.classList.remove('thinking');
      wrongAnswer('Could not reach the AI check. Try another answer.', suggestion);
    });
  }

  function wrongAnswer(msg, suggestion) {
    Sound.bad();
    qMsg.classList.remove('thinking');
    qMsg.innerHTML = esc(msg) + (suggestion
      ? ' <button type="button" class="suggest-btn" data-suggest="' + esc(suggestion.display) + '">USE “' + esc(suggestion.display) + '” ▸</button>'
      : '');
    answerInput.classList.remove('shake');
    void answerInput.offsetWidth;
    answerInput.classList.add('shake');
    answerInput.select();
  }

  function onSubmit(ev) {
    ev.preventDefault();
    if (!game || game.phase !== 'answer' || modalOpen || game.aiPending) return;
    const raw = answerInput.value.trim().replace(/\s+/g, ' ');
    if (!raw) return;
    const prompt = game.prompts[game.qIndex];
    const res = lookupAnswer(prompt, raw);
    if (res && !res.none) {
      applyAnswer({ given: raw, tier: res.tier, pts: TIERS[res.tier].pts, fixed: !!res.fixed, display: res.display });
      return;
    }
    requestAiCheck(raw, res && res.suggestion ? res.suggestion : null);
  }

  function applyAnswer(result) {
    if (!game || game.phase !== 'answer') return;
    game.phase = 'result';
    aiCheckSeq++;
    game.aiPending = false;
    setAiBusy(false);
    const prompt = game.prompts[game.qIndex];
    const t = result.tier;
    const pts = result.pts;
    const fixedDisplay = result.fixed && result.display && normKey(result.display) !== normKey(result.given) ? result.display : null;
    const aiDisplay = result.ai ? (result.display || result.given) : null;
    const shown = aiDisplay || fixedDisplay || result.given;
    game.results[game.qIndex] = { id: prompt.id, q: prompt.q, given: result.given, fixed: fixedDisplay, tier: t, pts: pts, ai: !!result.ai, aiDisplay: aiDisplay, aiReason: result.ai ? (result.reason || '') : '' };
    game.score += pts;
    updateScoreHud();
    setPip(game.qIndex, t);
    answerForm.hidden = true;
    timerWrap.hidden = true;
    qMsg.textContent = '';
    qMsg.classList.remove('thinking');
    promptCardEl.hidden = true;
    dockEl.hidden = true;
    gameEl.classList.add('reveal');
    const tier = TIERS[t];
    resTier.textContent = tier.name;
    resTier.style.setProperty('--tc', tier.color);
    resPts.textContent = '+' + pts + ' pts';
    qResult.style.setProperty('--tc', tier.color);
    setLadder(t);
    let note = '';
    if (fixedDisplay) note = '<div class="tfix">\u270e auto-corrected \u201c' + esc(result.given) + '\u201d</div>';
    else if (result.ai) note = '<div class="tfix ai">\u2726 AI-checked' + (result.reason ? ' \u00b7 ' + esc(result.reason) : '') + '</div>';
    resAnswer.innerHTML = '\u201c<b>' + esc(shown) + '</b>\u201d' + note;
    resBlurb.textContent = tier.blurb;
    resGain.textContent = 'sink ' + fmt(pts * 10) + ' m';
    resTotal.textContent = 'depth ' + fmt(game.score * 10) + ' m';
    qResult.hidden = false;
    if (game.mp) {
      continueBtn.hidden = true;
      mpNext.hidden = false;
      mpNext.textContent = game.qIndex >= game.prompts.length - 1 ? 'final results soon…' : 'next prompt soon…';
      mpSendAnswer(game.qIndex, pts, t, shown);
    } else {
      continueBtn.hidden = false;
      continueBtn.textContent = game.qIndex >= game.prompts.length - 1 ? 'SEE SCORECARD ▼' : 'DESCEND ▼';
      continueBtn.focus();
    }
    if (pts > 0) {
      Sound.tier(t);
      Sound.dive();
      scene.diveTo(game.score * 10);
      if (t >= 4) scene.hop();
    }
  }

  function timeUp() {
    if (!game || (game.phase !== 'answer' && !(game.mp && game.phase === 'mp-setup'))) return;
    game.phase = 'result';
    aiCheckSeq++;
    game.aiPending = false;
    setAiBusy(false);
    const prompt = game.prompts[game.qIndex];
    game.results[game.qIndex] = { id: prompt.id, q: prompt.q, given: null, tier: -1, pts: 0 };
    setPip(game.qIndex, -1);
    Sound.timeout();
    answerForm.hidden = true;
    timerWrap.hidden = true;
    qMsg.textContent = '';
    qMsg.classList.remove('thinking');
    promptCardEl.hidden = true;
    dockEl.hidden = true;
    gameEl.classList.add('reveal');
    resTier.textContent = 'Out of time';
    resTier.style.setProperty('--tc', '#8a9bb0');
    qResult.style.setProperty('--tc', '#8a9bb0');
    setLadder(-1);
    resPts.textContent = '+0 pts';
    resAnswer.innerHTML = '<b>The current swept it away.</b>';
    resBlurb.textContent = 'No answer in 25 seconds. You get 0 m for this prompt.';
    resGain.textContent = 'sink 0 m';
    resTotal.textContent = 'depth ' + fmt(game.score * 10) + ' m';
    qResult.hidden = false;
    if (game.mp) {
      continueBtn.hidden = true;
      mpNext.hidden = false;
      mpNext.textContent = game.qIndex >= game.prompts.length - 1 ? 'final results soon…' : 'next prompt soon…';
      mpSendAnswer(game.qIndex, 0, -1, '');
    } else {
      continueBtn.hidden = false;
      continueBtn.textContent = game.qIndex >= game.prompts.length - 1 ? 'SEE SCORECARD ▼' : 'DESCEND ▼';
      continueBtn.focus();
    }
  }

  function continueRound() {
    if (!game || game.phase !== 'result' || game.mp) return;
    Sound.click();
    if (game.qIndex >= game.prompts.length - 1) { finishRound(); return; }
    game.qIndex++;
    startQuestion();
  }

  function finishRound() {
    if (!game || game.phase === 'done') return;
    game.phase = 'done';
    game.depth = game.score * 10;
    const st = save.stats;
    st.rounds = (st.rounds || 0) + 1;
    st.bestDepth = Math.max(st.bestDepth || 0, game.depth);
    game.results.forEach((r) => { if (r.tier >= 0) st.tierCounts[r.tier] = (st.tierCounts[r.tier] || 0) + 1; });
    const today = todayDayNum();
    let practice = false;
    const record = { score: game.score, depth: game.depth, ts: Date.now(), results: game.results.map((r) => [r.id, r.given, r.tier, r.pts, r.fixed || 0, r.ai ? 1 : 0, r.aiDisplay || 0]) };
    if (game.mode === 'daily' && game.dayNum === today) {
      save.days[today] = record;
      st.dailies = (st.dailies || 0) + 1;
      st.bestDaily = Math.max(st.bestDaily || 0, game.depth);
      if (st.lastDailyDay === today - 1) st.streak = (st.streak || 0) + 1;
      else if (st.lastDailyDay !== today) st.streak = 1;
      st.lastDailyDay = today;
    } else if (game.mode === 'archive') {
      practice = true;
      const prev = save.archive[game.dayNum];
      if (!prev || record.score > prev.score) save.archive[game.dayNum] = record;
    } else {
      practice = true;
    }
    persist();
    Sound.complete();
    scene.diveTo(game.depth);
    openScorecard({
      mode: game.mode, dayNum: game.dayNum, packId: game.packId,
      score: game.score, depth: game.depth, results: game.results,
      practice: practice, isToday: game.mode === 'daily' && game.dayNum === today,
      savedView: false
    });
  }

  /* ================= Scorecard ================= */
  function verdictFor(score) {
    if (score >= 450) return 'One in a krillion. Trench dweller. Absurd.';
    if (score >= 351) return 'Deep cut. Seriously deep dive.';
    if (score >= 251) return 'Rare. Below the thermocline. Nice.';
    if (score >= 151) return 'Schooler. Swimming with the school.';
    return 'Plankton. Plenty of ocean left down there.';
  }
  function percentileFor(score) {
    // Fan estimate only: this copy has no live player data. Assume a bell curve (mean 280, sd 150).
    const z = (score - 280) / 150;
    const cdf = 1 / (1 + Math.exp(-1.702 * z));
    return clamp(Math.round(cdf * 100), 1, 99);
  }
  function curveSVG(score) {
    const W = 560, H = 140, L = 18, R = 18, axisY = 100, top = 12;
    const X = function (v) { return L + (v / 700) * (W - L - R); };
    const g = function (v) { return Math.exp(-Math.pow((v - 280) / 150, 2) / 2); };
    let d = '';
    for (let i = 0; i <= 70; i++) {
      const v = i * 10;
      const y = axisY - g(v) * (axisY - top) * 0.92;
      d += (i ? ' L' : 'M') + X(v).toFixed(1) + ' ' + y.toFixed(1);
    }
    let ticks = '';
    for (let v = 0; v <= 700; v += 100) {
      ticks += '<line x1="' + X(v).toFixed(1) + '" y1="' + axisY + '" x2="' + X(v).toFixed(1) + '" y2="' + (axisY + 5) + '" stroke="#7d93b8" stroke-width="1"/>' +
        '<text x="' + X(v).toFixed(1) + '" y="' + (axisY + 19) + '" text-anchor="middle" fill="#7d93b8" font-size="13" font-family="VT323, monospace">' + v + '</text>';
    }
    const yx = X(score).toFixed(1);
    const yv = (axisY - g(score) * (axisY - top) * 0.92).toFixed(1);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Score curve with your mark">' +
      '<path d="' + d + ' L' + X(700).toFixed(1) + ' ' + axisY + ' L' + X(0).toFixed(1) + ' ' + axisY + ' Z" fill="rgba(77,227,255,0.12)"/>' +
      '<path d="' + d + '" fill="none" stroke="#4de3ff" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<line x1="' + L + '" y1="' + axisY + '" x2="' + (W - R) + '" y2="' + axisY + '" stroke="#1b3050" stroke-width="1.5"/>' +
      ticks +
      '<line x1="' + yx + '" y1="' + yv + '" x2="' + yx + '" y2="' + axisY + '" stroke="#ff5d8f" stroke-width="2"/>' +
      '<circle cx="' + yx + '" cy="' + yv + '" r="4" fill="#ff5d8f"/>' +
      '<text x="' + yx + '" y="' + (axisY + 35) + '" text-anchor="middle" fill="#ff5d8f" font-size="14" font-family="VT323, monospace">YOU</text>' +
      '</svg>';
  }
  function diveLogHTML(results) {
    const fish = '<svg viewBox="0 0 14 9" width="15" height="10" aria-hidden="true"><rect x="2" y="2" width="8" height="5" fill="currentColor"/><rect x="0" y="1" width="2" height="7" fill="currentColor"/><rect x="10" y="3" width="2" height="3" fill="currentColor"/><rect x="4" y="1" width="4" height="1" fill="currentColor"/><rect x="4" y="7" width="4" height="1" fill="currentColor"/></svg>';
    const cols = results.map(function (r, i) {
      const t = r.tier;
      const tc = t >= 0 ? TIERS[t].color : '#3d4f6e';
      const pct = t >= 0 ? Math.round(TIERS[t].depth * 100) : 4;
      const ico = t >= 0 ? fish : '<span class="miss-mark">—</span>';
      return '<div class="log-col" title="' + esc((r.q || '') + ' · ' + (t >= 0 ? TIERS[t].name : 'Out of time')) + '">' +
        '<i class="log-stem" style="height:' + pct + '%;background:linear-gradient(180deg,' + tc + ',rgba(27,48,80,.25))"></i>' +
        '<span class="log-ico" style="bottom:' + pct + '%;color:' + tc + '">' + ico + '</span>' +
        '<span class="log-n">' + (i + 1) + '</span></div>';
    }).join('');
    let ticks = '';
    [25, 50, 75, 100].forEach(function (v) {
      ticks += '<span class="log-tick" style="bottom:calc(24px + (100% - 50px) * ' + (v / 100) + ')">-' + v + '</span>';
    });
    return '<div class="dive-log">' + ticks + '<div class="log-plot">' + cols + '</div></div>';
  }
  function recordToResults(record) {
    return (record.results || []).map((r) => ({
      id: r[0], q: (promptById(r[0]) || {}).q || '', given: r[1], tier: r[2], pts: r[3], fixed: r[4] || null, ai: !!r[5], aiDisplay: r[6] || null
    }));
  }
  function shareText(data) {
    const today = todayDayNum();
    let head = 'KRILLION';
    if (data.mode === 'daily') head += ' · Daily Dive #' + (data.dayNum || today);
    else if (data.mode === 'archive') head += ' · Archive #' + data.dayNum;
    else if (data.mode === 'pack') { const pk = packById(data.packId); head += ' · ' + (pk ? pk.name : 'Pack'); }
    else head += ' · Free Play';
    const squares = data.results.map((r) => (r.tier >= 0 ? TIERS[r.tier].emoji : '⬛')).join('');
    const zi = zoneIndex(data.depth);
    return head + '\n' + squares + '\n' + fmt(data.depth) + ' m · ' + data.score + ' pts · ' + ZONES[zi].banner.toLowerCase();
  }
  function answerCardHTML(res, index) {
    const prompt = promptById(res.id);
    const you = res.given ? esc(res.given) + (res.fixed ? ' \u270e ' + esc(res.fixed) : '') + (res.ai ? ' \u2726 AI' : '') : '—';
    const tierName = res.tier >= 0 ? TIERS[res.tier].name : 'Out of time';
    if (!prompt) {
      return '<details class="acard"><summary><span>' + (index + 1) + '. ' + esc(res.q) + '</span><span class="ac-you">you: ' + you + ' · ' + tierName + '</span></summary><div class="ac-body"><p class="dim">This prompt is no longer in the answer bank.</p></div></details>';
    }
    const askedSrc = res.fixed || res.aiDisplay || res.given;
    const asked = askedSrc ? normKey(askedSrc) : '';
    const rows = prompt.tiers.map((tier, t) => {
      const names = tier.map((item) => {
        const arr = Array.isArray(item) ? item : [item];
        const isYou = asked && arr.some((nm) => normKey(nm) === asked);
        return isYou ? '<mark>' + esc(arr[0]) + '</mark>' : esc(arr[0]);
      }).join(' · ');
      return '<div class="ac-row"><span class="tier-chip" style="--tc:' + TIERS[t].color + '">' + TIERS[t].name + '</span><span class="ac-names">' + names + '</span></div>';
    }).join('');
    const aiRow = res.ai ? '<div class="ac-row ai-row"><span class="tier-chip" style="--tc:' + (res.tier >= 0 ? TIERS[res.tier].color : '#8a9bb0') + '">\u2726 AI</span><span class="ac-names">AI web check accepted \u201c' + esc(res.aiDisplay || res.given || '') + '\u201d' + (res.aiReason ? ' \u00b7 ' + esc(res.aiReason) : '') + '. Not in the local card yet.</span></div>' : '';
    return '<details class="acard"><summary><span>' + (index + 1) + '. ' + esc(prompt.q) + '</span><span class="ac-you">you: ' + you + ' · ' + tierName + '</span></summary>' +
      '<div class="ac-body"><div class="ac-head"><span>ANSWER CARD</span><span>·</span><span>' + prompt.tiers.reduce((a, t) => a + t.length, 0) + ' accepted answers</span></div>' + rows + aiRow + '</div></details>';
  }

  function openScorecard(data) {
    const results = data.results;
    const zi = zoneIndex(data.depth);
    let kicker = 'DIVE COMPLETE';
    if (data.mode === 'daily') kicker = 'DAILY DIVE #' + (data.dayNum || todayDayNum()) + ' · ' + dateLabel(dateForDay(data.dayNum || todayDayNum())).toUpperCase();
    else if (data.mode === 'archive') kicker = 'ARCHIVE · DIVE #' + data.dayNum + ' · ' + dateLabel(dateForDay(data.dayNum)).toUpperCase();
    else if (data.mode === 'pack') { const pk = packById(data.packId); kicker = 'PACK · ' + (pk ? pk.name.toUpperCase() : 'THEMED'); }
    else kicker = 'FREE PLAY ∞';
    const rows = results.map((r, i) => {
      const tc = r.tier >= 0 ? TIERS[r.tier].color : '#8a9bb0';
      const chip = r.tier >= 0
        ? '<span class="tier-chip" style="--tc:' + TIERS[r.tier].color + '">' + TIERS[r.tier].name + '</span>'
        : '<span class="tier-chip" style="--tc:#8a9bb0">Out of time</span>';
      const said = r.given ? '<b>' + esc(r.given) + '</b>' + (r.fixed ? ' <span class="sc-fix">\u270e ' + esc(r.fixed) + '</span>' : '') + (r.ai ? ' <span class="sc-ai">\u2726 AI' + (r.aiDisplay && r.aiDisplay !== r.given ? ': ' + esc(r.aiDisplay) : '') + '</span>' : '') : '<b>—</b>';
      return '<div class="sc-row" style="--tc:' + tc + '"><div><div class="sc-q"><span class="sc-num">' + (i + 1) + '</span>' + esc(r.q) + '</div><div class="sc-a">you said: ' + said + '</div></div>' +
        '<div class="sc-r">' + chip + '<span class="sc-pts' + (r.pts ? '' : ' zero') + '">+' + r.pts + '</span></div></div>';
    }).join('');
    const share = shareText(data);
    let note = '';
    if (data.practice) note = '<p class="dim" style="margin-top:10px">Practice dive. It does not change your daily dive or streak.</p>';
    const st = save.stats;
    let streakLine = '';
    if (data.isToday && !data.savedView) streakLine = '<p class="score-streak">Streak: ' + st.streak + ' day' + (st.streak === 1 ? '' : 's') + ' · Daily dives: ' + st.dailies + '</p>';

    let buttons = '';
    if (data.mode === 'free') buttons += '<button class="btn btn-primary" data-act="go-free">ANOTHER ROUND ▸</button>';
    else if (data.mode === 'pack') buttons += '<button class="btn btn-primary" data-act="play-pack" data-pack="' + esc(data.packId || '') + '">PLAY THIS PACK AGAIN ▸</button>';
    else if (data.mode === 'archive') buttons += '<button class="btn btn-primary" data-act="open-archive">ANOTHER ARCHIVE DIVE ⟲</button>';
    else if (data.mode === 'daily') buttons += '<button class="btn" data-act="go-free">FREE PLAY ∞</button>';
    if (data.mode !== 'archive' && data.mode !== 'daily') buttons += '<button class="btn" data-act="open-archive">ARCHIVE ⟲</button>';
    buttons += '<button class="btn" data-act="go-home">HOME</button>';

    const cards = results.map(answerCardHTML).join('');
    const pct = percentileFor(data.score);
    const headKicker = kicker.indexOf('COMPLETE') >= 0 ? kicker : kicker + ' · COMPLETE';
    const html =
      '<div class="panel sc">' +
      '<div class="sc-top"><span class="sc-brand">KRILLION</span><span class="panel-kicker">' + headKicker + '</span></div>' +
      '<div class="score-hero">' +
      '<div class="score-row"><span class="score-big">' + data.score + '</span><span class="score-depth-sm">-' + fmt(data.depth) + 'm</span></div>' +
      '<div class="score-curve">' + curveSVG(data.score) + '</div>' +
      '<p class="score-pct">BETTER THAN ' + pct + '% OF TODAY’S PLAYERS</p>' +
      '<span class="score-est">fan estimate · no live player data</span>' +
      '<p class="score-verdict">' + verdictFor(data.score) + '</p>' +
      '<p class="score-zone">' + ZONES[zi].name + ' · ' + fmt(data.depth) + ' m</p>' + streakLine + note +
      '</div>' +
      '<div class="log-head"><span>DIVE LOG</span><span>DEEPER = RARER</span></div>' +
      diveLogHTML(results) +
      '<div class="sc-rows">' + rows + '</div>' +
      '<h3>Share your dive (no spoilers)</h3>' +
      '<div class="share-box" id="shareBox">' + esc(share) + '</div>' +
      '<div class="btn-row">' +
      '<button class="btn btn-primary" data-act="copy-share">COPY RESULT</button>' + buttons +
      '</div>' +
      '<h3>Answer cards</h3>' +
      '<p class="dim" style="font-size:17px">Every accepted answer, grouped by rarity. Your pick is highlighted. Open a card to study it.</p>' +
      cards +
      '</div>';
    openModal('scorecard', html);
    const panel = modal.querySelector('.modal-panel');
    if (panel) panel.scrollTop = 0;
  }

  function copyShare() {
    const box = document.getElementById('shareBox');
    if (!box) return;
    const text = box.textContent;
    const done = () => showToast('RESULT COPIED');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      done();
    } catch (err) { showToast('COPY FAILED'); }
  }

  /* ================= Multiplayer ================= */
  const MP_KEY = 'krillion-mp-session';
  const MP_NAME_KEY = 'krillion-mp-name';
  const MP_MAX = 5;
  const MP = {
    ws: null, code: null, playerId: null, name: '', joined: false, busy: false,
    hostId: null, players: [], phase: 'lobby', timeline: null,
    offset: 0, synced: false, qShown: -1, resumeAnswers: null,
    hb: 0, reconnectTimer: 0, leaving: false, resuming: false, connSeq: 0,
    lastPreviewSec: -1, lastTickSec: -1
  };

  function mpStoredName() { try { return localStorage.getItem(MP_NAME_KEY) || ''; } catch (err) { return ''; } }
  function mpSaveName(n) { try { localStorage.setItem(MP_NAME_KEY, n); } catch (err) { /* ignore */ } }
  function mpSaveSession() {
    if (!MP.code || !MP.playerId) return;
    try { sessionStorage.setItem(MP_KEY, JSON.stringify({ code: MP.code, playerId: MP.playerId, name: MP.name })); } catch (err) { /* ignore */ }
  }
  function mpClearSession() { try { sessionStorage.removeItem(MP_KEY); } catch (err) { /* ignore */ } }
  function mpReadSession() {
    try { return JSON.parse(sessionStorage.getItem(MP_KEY) || 'null'); } catch (err) { return null; }
  }
  function mpNow() { return Date.now() + MP.offset; }
  function mpSend(obj) {
    const ws = MP.ws;
    if (!ws || ws.readyState !== 1) return false;
    try { ws.send(JSON.stringify(obj)); return true; } catch (err) { return false; }
  }
  function mpPing() { mpSend({ type: 'ping', t: Date.now() }); }
  function mpDropSocket() {
    clearInterval(MP.hb); MP.hb = 0;
    clearTimeout(MP.reconnectTimer); MP.reconnectTimer = 0;
    MP.connSeq = (MP.connSeq || 0) + 1;
    const ws = MP.ws;
    MP.ws = null;
    if (ws) {
      ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null;
      try { ws.close(); } catch (err) { /* ignore */ }
    }
  }
  function mpProbeHttp() {
    return fetch((BACKEND_BASE || '') + '/api/mp', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return !!(j && j.ok && j.transport === 'http'); })
      .catch(function () { return false; });
  }
  // HTTP-polling transport for static hosts with a Worker backend (Freebuff Sites).
  function mpConnectHttp(cb, seq) {
    let closed = false, opened = false, pollTimer = 0;
    function emit(m) {
      if (closed || !sock.onmessage) return;
      if (m && m.type === 'state' && m.phase === 'ended' && MP.phase === 'playing') {
        m = { type: 'ended', players: m.players, now: m.now };
      }
      sock.onmessage({ data: JSON.stringify(m) });
    }
    function stop(notify) {
      if (closed) return;
      closed = true;
      clearTimeout(pollTimer); pollTimer = 0;
      sock.readyState = 3;
      if (notify && sock.onclose) sock.onclose({});
    }
    const sock = {
      readyState: 0, onopen: null, onmessage: null, onclose: null, onerror: null,
      send: function (raw) {
        if (closed) return;
        let msg;
        try { msg = JSON.parse(raw); } catch (err) { return; }
        if (!msg || typeof msg.type !== 'string') return;
        if (msg.type === 'ping') return;
        const body = JSON.stringify({ msg: msg, code: MP.code, playerId: MP.playerId });
        fetch((BACKEND_BASE || '') + '/api/mp', { method: 'POST', headers: { 'content-type': 'application/json' }, body: body, cache: 'no-store' })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (closed) return;
            const msgs = (data && data.messages) || [];
            for (let i = 0; i < msgs.length; i++) { if (msgs[i] && msgs[i].now) { MP.offset = msgs[i].now - Date.now(); MP.synced = true; } }
            for (let i = 0; i < msgs.length; i++) emit(msgs[i]);
            if (opened) schedulePoll(350);
          })
          .catch(function () { if (opened && !closed) schedulePoll(1200); });
      },
      close: function () { stop(false); }
    };
    sock.onmessage = function (ev) {
      if (MP.ws !== sock) return;
      let msg;
      try { msg = JSON.parse(ev.data); } catch (err) { return; }
      mpOnMessage(msg);
    };
    sock.onclose = function () {
      if (MP.ws !== sock) return;
      clearInterval(MP.hb); MP.hb = 0;
      MP.ws = null;
      if (MP.leaving) return;
      if (MP.joined) {
        mpShowMsg('Connection lost. Reconnecting…');
        clearTimeout(MP.reconnectTimer);
        MP.reconnectTimer = setTimeout(function () {
          if (!MP.joined || MP.ws) return;
          mpConnect(function (ok) {
            if (!ok) return;
            mpSend({ type: 'resume', code: MP.code, playerId: MP.playerId });
          });
        }, 1800);
      }
    };
    sock.onerror = function () {};
    function schedulePoll(ms) {
      clearTimeout(pollTimer);
      pollTimer = setTimeout(pollOnce, ms);
      MP.hb = pollTimer;
    }
    function pollOnce() {
      if (closed) return;
      if (!MP.code || !MP.playerId) { schedulePoll(500); return; }
      const q = '?code=' + encodeURIComponent(MP.code) + '&playerId=' + encodeURIComponent(MP.playerId);
      fetch((BACKEND_BASE || '') + '/api/mp' + q, { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (closed) return;
          const msgs = (data && data.messages) || [];
          for (let i = 0; i < msgs.length; i++) { if (msgs[i] && msgs[i].now) { MP.offset = msgs[i].now - Date.now(); MP.synced = true; } }
          for (let i = 0; i < msgs.length; i++) emit(msgs[i]);
          if (data && data.gone) { stop(true); return; }
          schedulePoll(900);
        })
        .catch(function () { if (!closed) schedulePoll(1500); });
    }
    MP.ws = sock;
    fetch((BACKEND_BASE || '') + '/api/mp', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (closed || seq !== MP.connSeq) { stop(false); return; }
        if (!(j && j.ok && j.transport === 'http')) { stop(false); if (cb) cb(false); return; }
        opened = true;
        sock.readyState = 1;
        MP.hb = 0;
        if (sock.onopen) sock.onopen({});
        if (cb) cb(true);
        schedulePoll(900);
      })
      .catch(function () {
        if (closed) return;
        stop(false);
        if (cb) cb(false);
      });
  }
  function mpConnect(cb) {
    mpDropSocket();
    MP.leaving = false;
    const seq = MP.connSeq;
    const force = String(window.KRILLION_TRANSPORT || '').toLowerCase();
    if (force === 'ws') { mpConnectWs(cb); return; }
    if (force === 'http') { mpConnectHttp(cb, seq); return; }
    mpProbeHttp().then(function (okHttp) {
      if (seq !== MP.connSeq) return;
      if (okHttp) mpConnectHttp(cb, seq);
      else mpConnectWs(cb);
    });
  }
  function mpConnectWs(cb) {
    let ws;
    let wsUrl;
    if (BACKEND_BASE) wsUrl = BACKEND_BASE.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:') + '/ws';
    else wsUrl = (location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + location.host + '/ws';
    try { ws = new WebSocket(wsUrl); }
    catch (err) { if (cb) cb(false); return; }
    MP.ws = ws;
    let opened = false;
    let done = false;
    ws.onopen = function () {
      if (MP.ws !== ws) return;
      opened = true;
      mpPing();
      clearInterval(MP.hb);
      MP.hb = setInterval(mpPing, 20000);
      if (cb && !done) { done = true; cb(true); }
    };
    ws.onmessage = function (ev) {
      if (MP.ws !== ws) return;
      let msg;
      try { msg = JSON.parse(ev.data); } catch (err) { return; }
      mpOnMessage(msg);
    };
    ws.onclose = function () {
      if (MP.ws !== ws) return;
      clearInterval(MP.hb); MP.hb = 0;
      MP.ws = null;
      if (!opened) {
        if (cb && !done) { done = true; cb(false); }
        if (MP.resuming && !MP.joined) { mpResumeFailed('Could not reach the game server.'); return; }
      }
      if (MP.leaving) return;
      if (MP.joined) {
        if (opened) mpShowMsg('Connection lost. Reconnecting…');
        clearTimeout(MP.reconnectTimer);
        MP.reconnectTimer = setTimeout(function () {
          if (!MP.joined || MP.ws) return;
          mpConnect(function (ok) {
            if (!ok) return;
            mpSend({ type: 'resume', code: MP.code, playerId: MP.playerId });
          });
        }, 1800);
      }
    };
    ws.onerror = function () {};
  }
  function mpShowMsg(text) {
    text = text || '';
    if (mpRoom && !mpRoom.hidden) { mpRoomMsg.textContent = text; return; }
    if (mpEntry && !mpEntry.hidden) { mpEntryMsg.textContent = text; return; }
    if (text) showToast(text.toUpperCase());
  }
  function mpEntryBusy(busy) {
    MP.busy = !!busy;
    [mpName, mpCode, mpCreate, mpJoinForm.querySelector('button')].forEach(function (el) { if (el) el.disabled = !!busy; });
  }
  function mpShowEntry() {
    mpEntry.hidden = false;
    mpRoom.hidden = true;
    mpEntryMsg.textContent = '';
    mpRoomMsg.textContent = '';
    mpEntryBusy(false);
  }
  function cleanClientName(raw) {
    const s = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 14);
    return s || 'Diver';
  }
  function openMultiplayer() {
    Sound.click();
    if (STATIC_ONLY) { showToast('MULTIPLAYER NEEDS THE GAME SERVER'); return; }
    closeModalSilent();
    mpEntryBusy(false);
    if (MP.joined) {
      mpEntry.hidden = true;
      mpRoom.hidden = false;
      mpRenderRoom();
    } else {
      mpShowEntry();
      const stored = mpStoredName();
      if (stored && !mpName.value) mpName.value = stored;
    }
    setScreen('lobby');
    setTimeout(function () {
      if (mpEntry.hidden) return;
      if (mpName.value) mpCode.focus(); else mpName.focus();
    }, 40);
  }
  function mpMenuOpen() {
    Sound.click();
    if (STATIC_ONLY) { showToast('MULTIPLAYER NEEDS THE GAME SERVER'); return; }
    if (MP.joined) {
      if (game && game.mp) {
        if (!window.confirm('Leave the multiplayer dive? Your score in this dive will be lost.')) return;
        mpLeave();
        openMultiplayer();
        return;
      }
      closeModalSilent();
      mpEntry.hidden = true;
      mpRoom.hidden = false;
      mpRenderRoom();
      setScreen('lobby');
      return;
    }
    if (game && game.phase !== 'done') {
      if (!window.confirm('Leave this dive? Progress in this dive will be lost.')) return;
      closeModalSilent();
      game = null;
    } else {
      closeModalSilent();
    }
    openMultiplayer();
  }
  function mpResetLocal() {
    MP.leaving = true;
    mpDropSocket();
    MP.joined = false; MP.busy = false; MP.code = null; MP.playerId = null; MP.hostId = null;
    MP.players = []; MP.phase = 'lobby'; MP.timeline = null; MP.qShown = -1;
    MP.offset = 0; MP.synced = false; MP.resumeAnswers = null; MP.resuming = false;
    mpClearSession();
    if (mpBar) mpBar.hidden = true;
    if (mpNext) mpNext.hidden = true;
  }
  function mpQuitIfJoined() {
    if (!MP.joined) return;
    mpSend({ type: 'leave' });
    mpResetLocal();
  }
  function mpLeave() {
    if (MP.joined) mpSend({ type: 'leave' });
    mpResetLocal();
    if (game && game.mp) game = null;
    closeModalSilent();
    leaveToLanding();
    mpEntry.hidden = false;
    mpRoom.hidden = true;
  }
  function mpCreateRoom() {
    if (MP.busy) return;
    const name = cleanClientName(mpName.value);
    mpSaveName(name);
    mpName.value = name;
    MP.name = name;
    mpEntryMsg.textContent = 'Creating lobby…';
    mpEntryBusy(true);
    mpConnect(function (ok) {
      if (!ok) { mpEntryMsg.textContent = 'Could not reach the game server.'; mpEntryBusy(false); return; }
      mpSend({ type: 'create', name: name });
    });
  }
  function mpJoinRoom(ev) {
    if (ev) ev.preventDefault();
    if (MP.busy) return;
    const code = mpCode.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 4) { mpEntryMsg.textContent = 'Type the 5-letter join code.'; mpCode.focus(); return; }
    const name = cleanClientName(mpName.value);
    mpSaveName(name);
    mpName.value = name;
    MP.name = name;
    mpEntryMsg.textContent = 'Joining ' + code + '…';
    mpEntryBusy(true);
    mpConnect(function (ok) {
      if (!ok) { mpEntryMsg.textContent = 'Could not reach the game server.'; mpEntryBusy(false); return; }
      mpSend({ type: 'join', code: code, name: name });
    });
  }
  function mpTypingCode() {
    mpCode.value = mpCode.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  }

  function mpOnMessage(msg) {
    if (!msg || typeof msg.type !== 'string') return;
    if (msg.type === 'pong') {
      const rtt = Math.max(0, Date.now() - msg.t);
      if (!MP.synced) { MP.offset = msg.now - Date.now() + rtt / 2; MP.synced = true; }
      else MP.offset += ((msg.now + rtt / 2) - (Date.now() + MP.offset)) * 0.3;
      return;
    }
    if (msg.type === 'error') {
      if (!MP.joined) {
        mpEntryBusy(false);
        if (MP.resuming) { mpResumeFailed(msg.message || 'Could not rejoin that lobby.'); return; }
        if (!mpRoom.hidden) { mpRoomMsg.textContent = msg.message || 'Something went wrong.'; return; }
        mpEntryMsg.textContent = msg.message || 'Something went wrong.';
        return;
      }
      mpShowMsg(msg.message || 'Something went wrong.');
      return;
    }
    if (msg.type === 'state') { mpOnState(msg); return; }
    if (msg.type === 'start') { mpOnStart(msg); return; }
    if (msg.type === 'scores') {
      if (Array.isArray(msg.players)) MP.players = msg.players;
      if (msg.now && !MP.synced) { MP.offset = msg.now - Date.now(); MP.synced = true; }
      if (game && game.mp) updateMpBar();
      else if (!mpRoom.hidden) mpRenderRoom();
      return;
    }
    if (msg.type === 'ended') { mpOnEnded(msg); return; }
  }

  function mpOnState(msg) {
    if (!MP.synced && msg.now) { MP.offset = msg.now - Date.now(); MP.synced = true; }
    if (!MP.joined) {
      MP.joined = true;
      MP.resuming = false;
      mpEntryBusy(false);
    }
    MP.code = msg.code || MP.code;
    MP.playerId = msg.you || MP.playerId;
    MP.hostId = msg.hostId;
    MP.players = msg.players || [];
    MP.phase = msg.phase || 'lobby';
    mpSaveSession();
    if (MP.phase === 'playing' && msg.timeline) {
      if (!game || !game.mp || !MP.timeline || MP.timeline.qStart !== msg.timeline.qStart) {
        mpStartRound(msg.timeline, msg.youAnswers || null);
      } else {
        updateMpBar();
      }
      return;
    }
    if (game && game.mp) {
      game = null;
      gameEl.classList.remove('reveal');
      closeModalSilent();
    }
    MP.timeline = null;
    MP.qShown = -1;
    if (mpBar) mpBar.hidden = true;
    if (mpNext) mpNext.hidden = true;
    setScreen('lobby');
    mpEntry.hidden = true;
    mpRoom.hidden = false;
    mpRenderRoom();
  }

  function mpOnStart(msg) {
    if (!MP.synced && msg.now) { MP.offset = msg.now - Date.now(); MP.synced = true; }
    MP.phase = 'playing';
    MP.players = msg.players || MP.players;
    mpShowMsg('');
    mpStartRound(msg.timeline, null);
  }

  function mpOnEnded(msg) {
    if (!MP.synced && msg.now) { MP.offset = msg.now - Date.now(); MP.synced = true; }
    MP.phase = 'ended';
    MP.players = msg.players || MP.players;
    MP.timeline = null;
    MP.qShown = -1;
    if (game && game.mp) {
      const last = game;
      last.phase = 'done';
      last.depth = last.score * 10;
      if (last.score > 0) scene.diveTo(last.depth);
      Sound.complete();
      game = null;
    }
    if (mpNext) mpNext.hidden = true;
    if (mpBar) mpBar.hidden = true;
    gameEl.classList.remove('reveal');
    closeModalSilent();
    setScreen('lobby');
    mpEntry.hidden = true;
    mpRoom.hidden = false;
    mpRoomMsg.textContent = '';
    mpRenderRoom();
  }

  function mpRenderRoom() {
    mpEntry.hidden = true;
    mpRoom.hidden = false;
    const ended = MP.phase === 'ended';
    const isHost = MP.hostId === MP.playerId;
    mpRoomCode.textContent = MP.code || '-----';
    mpRoomKicker.textContent = ended ? 'DIVE COMPLETE · FINAL STANDINGS' : 'LOBBY · INVITE UP TO 5 DIVERS';
    if (mpListHead) mpListHead.textContent = ended ? 'FINAL STANDINGS' : 'DIVERS IN LOBBY';
    const list = (MP.players || []).slice();
    if (ended) list.sort(function (a, b) { return (b.score - a.score) || (a.id === MP.hostId ? -1 : 1); });
    mpCount.textContent = list.length + ' / ' + MP_MAX;
    const medals = ['🥇', '🥈', '🥉'];
    let html = list.map(function (p, i) {
      const you = p.id === MP.playerId;
      const tags = (p.host ? '<span class="mp-tag host">HOST</span>' : '') +
        (you ? '<span class="mp-tag you">YOU</span>' : '') +
        (!p.connected ? '<span class="mp-tag off">RECONNECTING…</span>' : '');
      if (ended) {
        return '<li class="mp-player' + (you ? ' self' : '') + (p.connected ? '' : ' off') + '">' +
          '<span class="mp-rank">' + (i < 3 ? medals[i] : '#' + (i + 1)) + '</span>' +
          '<span class="mp-pname">' + esc(p.name) + tags + '</span>' +
          '<span class="mp-pscore">' + p.score + ' pts <small>· ' + fmt(p.score * 10) + ' m</small></span></li>';
      }
      return '<li class="mp-player' + (you ? ' self' : '') + (p.connected ? '' : ' off') + '">' +
        '<span class="mp-dot" aria-hidden="true"></span>' +
        '<span class="mp-pname">' + esc(p.name) + tags + '</span>' +
        '<span class="mp-pstate">' + (p.connected ? 'IN LOBBY' : 'RECONNECTING…') + '</span></li>';
    }).join('');
    if (!ended && list.length < MP_MAX) {
      const open = MP_MAX - list.length;
      html += '<li class="mp-empty">waiting for more divers · ' + open + ' spot' + (open === 1 ? '' : 's') + ' open</li>';
    }
    mpPlayers.innerHTML = html;
    mpStart.hidden = !isHost;
    mpStart.textContent = ended ? 'DIVE AGAIN ▼' : 'START DIVE ▼';
    mpWait.hidden = isHost;
    mpWait.textContent = ended ? 'WAITING FOR HOST TO START AGAIN…' : 'WAITING FOR HOST TO START…';
  }

  function mpHostStart() {
    if (!MP.joined || MP.hostId !== MP.playerId) return;
    const ids = promptsForDay(todayDayNum()).map(function (p) { return p.id; });
    mpRoomMsg.textContent = '';
    if (!mpSend({ type: 'start', promptIds: ids })) mpShowMsg('Not connected. Wait a moment and try again.');
  }
  function mpCopyCodeText() {
    const code = MP.code || '';
    if (!code) return;
    const done = function () { showToast('CODE COPIED · ' + code); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { fallbackCopy(code, done); });
    else fallbackCopy(code, done);
  }
  function mpStartRound(timeline, resumeAnswers) {
    const prompts = timeline.promptIds.map(function (id) {
      return promptById(id) || { id: id, pack: '', q: '(prompt missing from answer bank)', tiers: [] };
    });
    MP.timeline = timeline;
    MP.qShown = -1;
    MP.resumeAnswers = resumeAnswers || null;
    MP.lastPreviewSec = -1;
    MP.lastTickSec = -1;
    const own = (MP.players || []).filter(function (p) { return p.id === MP.playerId; })[0];
    const g = {
      mode: 'multi', label: 'MULTIPLAYER DIVE', dayNum: null, packId: null,
      prompts: prompts, qIndex: 0, results: [], score: own ? own.score : 0, depth: 0,
      phase: 'mp-setup', previewLeft: 0, timeLeft: 25, mp: true
    };
    game = null;
    closeModalSilent();
    scene.reset();
    game = g;
    setScreen('game');
    modeLabel.textContent = g.label;
    updateScoreHud();
    buildPips();
    updateHudDepth(g.score * 10);
    if (resumeAnswers) {
      const slot = timeline.qMs + timeline.rMs;
      for (let i = 0; i < resumeAnswers.length && i < prompts.length; i++) {
        const a = resumeAnswers[i];
        if (a) {
          setPip(i, a.tier);
          g.results[i] = { id: prompts[i].id, q: prompts[i].q, given: '—', tier: a.tier, pts: a.pts };
        } else if (mpNow() > timeline.qStart + i * slot + timeline.qMs) {
          setPip(i, -1);
        }
      }
    }
    mpBar.hidden = false;
    mpNext.hidden = true;
    updateMpBar();
  }
  function mpShowPrompt(i) {
    MP.qShown = i;
    game.qIndex = i;
    const p = game.prompts[i];
    game.results[i] = { id: p.id, q: p.q, given: null, tier: -1, pts: 0 };
    const pk = packById(p.pack);
    qCount.textContent = 'PROMPT ' + (i + 1) + ' OF ' + game.prompts.length;
    if (qCountCard) qCountCard.textContent = qCount.textContent;
    qCat.textContent = pk ? pk.name.toUpperCase() : '';
    qText.textContent = p.q;
    qMsg.textContent = '';
    qMsg.classList.remove('thinking');
    game.phase = 'mp-setup';
    game.timeLeft = (MP.timeline ? MP.timeline.qMs : 25000) / 1000;
    qPreview.hidden = false;
    previewNum.textContent = '3';
    answerForm.hidden = true;
    timerWrap.hidden = true;
    timerWrap.classList.remove('low');
    qResult.hidden = true;
    mpNext.hidden = true;
    continueBtn.hidden = true;
    answerInput.value = '';
    answerInput.disabled = false;
    if (submitBtn) submitBtn.disabled = false;
    aiCheckSeq++;
    answerInput.classList.remove('shake');
    promptCardEl.hidden = false;
    dockEl.hidden = false;
    gameEl.classList.remove('reveal');
    if (pipsEl && pipsEl.children[i]) {
      const pipEl = pipsEl.children[i];
      if (!pipEl.classList.contains('on') && !pipEl.classList.contains('skip')) pipEl.className = 'pip cur';
      else pipEl.classList.add('cur');
    }
    updateMpBar();
  }
  function mpShowResumeResult(a) {
    if (!game || !game.mp) return;
    game.phase = 'result';
    const t = a.tier;
    const pts = a.pts || 0;
    const prompt = game.prompts[game.qIndex];
    game.results[game.qIndex] = { id: prompt.id, q: prompt.q, given: a.display || '—', fixed: null, tier: t, pts: pts };
    answerForm.hidden = true;
    timerWrap.hidden = true;
    qMsg.textContent = '';
    qMsg.classList.remove('thinking');
    promptCardEl.hidden = true;
    dockEl.hidden = true;
    gameEl.classList.add('reveal');
    if (t >= 0) {
      const tier = TIERS[t];
      resTier.textContent = tier.name;
      resTier.style.setProperty('--tc', tier.color);
      qResult.style.setProperty('--tc', tier.color);
      setLadder(t);
      resPts.textContent = '+' + pts + ' pts';
      resAnswer.innerHTML = '\u201c<b>' + esc(a.display || '…') + '</b>\u201d';
      resBlurb.textContent = tier.blurb;
      resGain.textContent = 'sink ' + fmt(pts * 10) + ' m';
    } else {
      resTier.textContent = 'Out of time';
      resTier.style.setProperty('--tc', '#8a9bb0');
      qResult.style.setProperty('--tc', '#8a9bb0');
      setLadder(-1);
      resPts.textContent = '+0 pts';
      resAnswer.innerHTML = '<b>The current swept it away.</b>';
      resBlurb.textContent = 'No answer in 25 seconds. You get 0 m for this prompt.';
      resGain.textContent = 'sink 0 m';
    }
    resTotal.textContent = 'depth ' + fmt(game.score * 10) + ' m';
    qResult.hidden = false;
    continueBtn.hidden = true;
    mpNext.hidden = false;
    mpNext.textContent = game.qIndex >= game.prompts.length - 1 ? 'final results soon…' : 'next prompt soon…';
  }
  function mpBeginAnswer() {
    if (!game || !game.mp) return;
    if (MP.resumeAnswers && MP.resumeAnswers[game.qIndex]) { mpShowResumeResult(MP.resumeAnswers[game.qIndex]); return; }
    game.phase = 'answer';
    qPreview.hidden = true;
    answerForm.hidden = false;
    timerWrap.hidden = false;
    timerBar.style.transform = 'scaleX(1)';
    timerNum.textContent = String(Math.round((MP.timeline ? MP.timeline.qMs : 25000) / 1000));
    MP.lastTickSec = -1;
    Sound.go();
    setTimeout(function () { if (game && game.mp && game.phase === 'answer' && !modalOpen) answerInput.focus(); }, 20);
  }
  function updateMpGame() {
    if (!game || !game.mp || !MP.timeline) return;
    const tl = MP.timeline;
    const now = mpNow();
    const slot = tl.qMs + tl.rMs;
    const total = tl.total || tl.promptIds.length;
    const elapsed = now - tl.qStart;
    if (elapsed < 0) {
      if (MP.qShown !== 0) mpShowPrompt(0);
      if (game.phase === 'mp-setup') {
        const sec = Math.max(1, Math.ceil(-elapsed / 1000));
        previewNum.textContent = String(sec);
        if (MP.lastPreviewSec !== sec) {
          if (MP.lastPreviewSec > 0 && sec <= 3) Sound.beep(false);
          MP.lastPreviewSec = sec;
        }
      }
      return;
    }
    const ci = Math.floor(elapsed / slot);
    if (ci >= total) return;
    if (ci !== MP.qShown) {
      mpShowPrompt(ci);
      MP.lastTickSec = -1;
    }
    const inSlot = elapsed - ci * slot;
    if (inSlot < tl.qMs) {
      if (game.phase === 'mp-setup') {
        if (MP.resumeAnswers && MP.resumeAnswers[ci]) mpShowResumeResult(MP.resumeAnswers[ci]);
        else mpBeginAnswer();
      }
      if (game.phase !== 'answer') return;
      const left = Math.max(0, (tl.qMs - inSlot) / 1000);
      game.timeLeft = left;
      const sec = Math.max(0, Math.ceil(left));
      if (sec !== MP.lastTickSec) {
        if (MP.lastTickSec > 0 && sec <= 5 && sec > 0) Sound.tick();
        MP.lastTickSec = sec;
      }
      timerBar.style.transform = 'scaleX(' + clamp(left / (tl.qMs / 1000), 0, 1).toFixed(4) + ')';
      timerNum.textContent = String(sec);
      timerWrap.classList.toggle('low', left <= 12);
      if (left <= 0) timeUp();
    } else {
      if (game.phase === 'answer' || game.phase === 'mp-setup') {
        if (MP.resumeAnswers && MP.resumeAnswers[ci]) mpShowResumeResult(MP.resumeAnswers[ci]);
        else timeUp();
      }
      const leftR = Math.max(0, (slot - inSlot) / 1000);
      const rs = Math.max(1, Math.ceil(leftR));
      mpNext.hidden = false;
      mpNext.textContent = (ci >= total - 1 ? 'final results in ' : 'next prompt in ') + rs + '…';
    }
  }
  function mpSendAnswer(qIndex, pts, tier, display) {
    mpSend({ type: 'answer', qIndex: qIndex, pts: pts, tier: tier, display: display || '' });
    const own = (MP.players || []).filter(function (p) { return p.id === MP.playerId; })[0];
    if (own) {
      own.score = game ? game.score : own.score + pts;
      own.curDone = true;
    }
    updateMpBar();
  }
  function updateMpBar() {
    if (!mpBar || !game || !game.mp) return;
    const list = MP.players || [];
    mpBar.innerHTML = list.map(function (p) {
      const you = p.id === MP.playerId;
      return '<span class="mp-chip' + (you ? ' you' : '') + (p.connected ? '' : ' off') + '">' +
        '<span class="mp-chip-name">' + esc(p.name) + '</span>' +
        '<b>' + p.score + '</b>' + (p.curDone ? '<i class="mp-check" aria-label="answered">✓</i>' : '') + '</span>';
    }).join('');
  }
  function mpResumeFailed(message) {
    mpResetLocal();
    leaveToLanding();
    showToast(message || 'COULD NOT REJOIN LOBBY');
  }
  function mpTryResume() {
    const sess = mpReadSession();
    if (!sess || !sess.code || !sess.playerId) return;
    MP.code = sess.code;
    MP.playerId = sess.playerId;
    MP.name = sess.name || mpStoredName() || 'Diver';
    MP.resuming = true;
    mpEntry.hidden = true;
    mpRoom.hidden = false;
    mpRoomKicker.textContent = 'RECONNECTING TO LOBBY…';
    mpRoomCode.textContent = sess.code;
    mpPlayers.innerHTML = '';
    mpCount.textContent = '… / 5';
    mpStart.hidden = true;
    mpWait.hidden = false;
    mpLeaveBtn.hidden = false;
    mpRoomMsg.textContent = '';
    setScreen('lobby');
    mpConnect(function (ok) {
      if (!ok) { mpResumeFailed('Could not reach the game server.'); return; }
      mpSend({ type: 'resume', code: sess.code, playerId: sess.playerId });
    });
  }

  function leaveToLanding() {
    aiCheckSeq++;
    if (submitBtn) submitBtn.disabled = false;
    game = null;
    if (mpBar) mpBar.hidden = true;
    if (mpNext) mpNext.hidden = true;
    MP.timeline = null;
    gameEl.classList.remove('reveal');
    setScreen('landing');
    zoneBanner.classList.remove('show');
    scene.diveTo(0, 0.9);
    updateLanding();
    updateNextDive();
  }

  function goHome() {
    if (game && game.phase !== 'done') {
      const q = game.mp ? 'Leave the multiplayer dive? Your score in this dive will be lost.' : 'Leave this dive? Progress in this dive will be lost.';
      if (!window.confirm(q)) return;
    }
    Sound.click();
    closeModalSilent();
    if (MP.joined) { mpLeave(); return; }
    leaveToLanding();
  }
  function closeModalSilent() {
    modal.hidden = true;
    modalOpen = false;
    modalKind = '';
    modalBody.innerHTML = '';
  }

  function startDaily() {
    mpQuitIfJoined();
    const today = todayDayNum();
    if (save.days[today]) { showSavedScorecard(today); return; }
    startRound('daily', { dayNum: today });
  }
  function showSavedScorecard(day) {
    const rec = save.days[day];
    if (!rec) return;
    openScorecard({
      mode: 'daily', dayNum: day, score: rec.score, depth: rec.depth,
      results: recordToResults(rec), practice: false, isToday: day === todayDayNum(), savedView: true
    });
  }
  function playArchive(day) {
    const today = todayDayNum();
    if (day === today) {
      if (save.days[today]) { showSavedScorecard(today); return; }
      startRound('daily', { dayNum: today });
      return;
    }
    startRound('archive', { dayNum: day });
  }

  /* ================= Scene: state and helpers ================= */
  const scene = {
    W: 360, H: 220, ax: 144, ay: 101, pxPerM: 0.24, K: 1,
    cam: 0, dive: null, lastZone: 0, hopAt: 0, lastDm: -1
  };
  let bannerTimer = 0;

  function R(x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function glow(x, y, r, rgb, a) {
    if (a <= 0.001 || r <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a.toFixed(3) + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.3);
    ctx.fill();
  }

  const hexCache = {};
  function hexRgb(hex) {
    if (hexCache[hex]) return hexCache[hex];
    const n = parseInt(hex.slice(1), 16);
    const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    hexCache[hex] = rgb;
    return rgb;
  }
  function lerpColor(a, b, k) {
    const ca = hexRgb(a), cb = hexRgb(b);
    return 'rgb(' + Math.round(ca[0] + (cb[0] - ca[0]) * k) + ',' + Math.round(ca[1] + (cb[1] - ca[1]) * k) + ',' + Math.round(ca[2] + (cb[2] - ca[2]) * k) + ')';
  }
  function waterColor(depth, row) {
    const d = Math.max(0, depth);
    let i = 0;
    while (i < WATER.length - 2 && d > WATER[i + 1][0]) i++;
    const a = WATER[i], b = WATER[i + 1];
    const k = clamp((d - a[0]) / (b[0] - a[0]), 0, 1);
    return lerpColor(a[1 + row], b[1 + row], k);
  }

  function buildRuler() {
    let rt = '';
    for (let m = 0; m <= 7000; m += 50) {
      const top = (m * scene.K).toFixed(1) + 'px';
      if (m % 100 === 0) rt += '<span class="rlabel" data-m="' + m + '" style="top:' + top + '">' + (m === 0 ? '0m' : '-' + fmt(m) + 'm') + '</span>';
      else rt += '<span class="rtick" data-m="' + m + '" style="top:' + top + '"></span>';
    }
    rulerTrack.innerHTML = rt;
    if (!ambEl) return;
    let leftNext = true;
    ambEl.innerHTML = MARKERS.map(function (mk) {
      const major = !!(mk.zone || mk.major);
      let side;
      if (major) side = 'L';
      else { side = leftNext ? 'L' : 'R'; leftNext = !leftNext; }
      let body = esc(mk.t);
      if (mk.d) body += ' — ' + esc(mk.d.replace(' ', ''));
      const inner = side === 'L'
        ? '<span class="dash">── </span>' + body
        : body + '<span class="dash"> ──</span>';
      return '<div class="amb ' + side + (major ? ' major' : ' minor') + '" data-m="' + mk.m + '" style="top:' + (mk.m * scene.K) + 'px">' + inner + '</div>';
    }).join('');
  }

  function resizeScene() {
    const w = window.innerWidth, h = window.innerHeight;
    const H = clamp(Math.round(360 * h / w), 220, 860);
    const W = Math.round(H * w / h);
    scene.W = W; scene.H = H;
    canvas.width = W; canvas.height = H;
    scene.ay = Math.round(H * 0.30);
    scene.ax = Math.round(W * 0.16);
    scene.pxPerM = 0.24 * (H / 220);
    scene.K = scene.pxPerM * (h / H);
    rulerCaret.style.top = ((scene.ay / H) * h) + 'px';
    for (const el of rulerTrack.children) el.style.top = (Number(el.dataset.m) * scene.K) + 'px';
    if (ambEl) for (const el of ambEl.children) el.style.top = (Number(el.dataset.m) * scene.K) + 'px';
    if (krillBubble) krillBubble.style.left = 'calc(16% + 44px)';
    scene.lastDm = -1;
  }

  scene.reset = function () {
    scene.cam = 0; scene.dive = null; scene.lastZone = 0; scene.hopAt = 0; scene.lastDm = -1;
    zoneBanner.classList.remove('show');
    clearTimeout(bannerTimer);
  };
  scene.diveTo = function (target, dur) {
    if (Math.abs(target - scene.cam) < 1) { scene.dive = null; return; }
    const d = dur || clamp(0.9 + Math.abs(target - scene.cam) * 0.0014, 1.0, 2.3);
    scene.dive = { from: scene.cam, to: target, start: performance.now(), dur: d * 1000 };
  };
  scene.hop = function () { scene.hopAt = performance.now(); };

  function showZoneBanner(zi) {
    zoneBanner.innerHTML = ZONES[zi].banner + '<small>' + ZONES[zi].sub + '</small>';
    zoneBanner.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function () { zoneBanner.classList.remove('show'); }, 2800);
    Sound.zone();
  }

  function updateScene(now) {
    if (scene.dive) {
      const d = scene.dive;
      const k = clamp((now - d.start) / d.dur, 0, 1);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scene.cam = d.from + (d.to - d.from) * e;
      if (k >= 1) { scene.cam = d.to; scene.dive = null; }
    }
    const zi = zoneIndex(scene.cam);
    if (zi !== scene.lastZone) {
      if (game && zi > scene.lastZone && !modalOpen) showZoneBanner(zi);
      scene.lastZone = zi;
    }
    const dm = Math.round(scene.cam);
    if (dm !== scene.lastDm) {
      scene.lastDm = dm;
      depthValEl.textContent = fmt(dm);
      zoneNameEl.textContent = ZONES[zoneIndex(scene.cam)].name;
    }
    if (body.dataset.screen === 'game') {
      const ry = (scene.ay / scene.H) * window.innerHeight - scene.cam * scene.K;
      rulerTrack.style.transform = 'translate3d(0,' + ry + 'px,0)';
      if (ambEl) ambEl.style.transform = 'translate3d(0,' + ry + 'px,0)';
    }
  }

  /* ================= Scene: drawing ================= */
  const CLOUDS = [
    { x: 0.06, y: 0.34, w: 32, sp: 0.8 }, { x: 0.40, y: 0.20, w: 22, sp: 0.5 },
    { x: 0.66, y: 0.50, w: 26, sp: 1.1 }, { x: 0.88, y: 0.30, w: 20, sp: 0.7 }
  ];
  function drawPixelCloud(x, y, w, a) {
    const c = 'rgba(246,252,255,' + a + ')';
    const sh = 'rgba(196,226,242,' + a + ')';
    R(x + 5, y - 4, w - 14, 4, c);
    R(x + 2, y - 2, w - 4, 3, c);
    R(x, y + 1, w, 3, c);
    R(x + w - 9, y - 6, 8, 4, c);
    R(x + 9, y - 6, 6, 3, c);
    R(x + 2, y + 4, w - 8, 2, sh);
  }

  function drawSkyAndSurface(t, surfY, W, H) {
    const skyH = Math.min(H, Math.ceil(surfY));
    if (skyH > 0) {
      const sg = ctx.createLinearGradient(0, 0, 0, surfY);
      sg.addColorStop(0, '#8ecbe6');
      sg.addColorStop(0.55, '#bfe6f5');
      sg.addColorStop(1, '#e6f6fb');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, skyH);
      for (let i = 0; i < 5; i++) {
        const y = Math.round(surfY * (0.16 + i * 0.17));
        R(0, y, W, 1, 'rgba(255,255,255,' + (0.10 + i * 0.03).toFixed(2) + ')');
      }
      const sunX = Math.round(W * 0.80), sunY = Math.round(surfY * 0.40);
      glow(sunX, sunY, 30, '255,232,150', 0.32);
      glow(sunX, sunY, 18, '255,238,170', 0.35);
      for (let dy = -10; dy <= 10; dy += 2) {
        const hw = Math.round(Math.sqrt(Math.max(0, 121 - dy * dy)));
        if (hw > 0) R(sunX - hw, sunY + dy, hw * 2, 2, '#ffe27a');
      }
      for (let dy = -6; dy <= 4; dy += 2) {
        const hw = Math.round(Math.sqrt(Math.max(0, 36 - dy * dy)));
        if (hw > 0) R(sunX - 3 - hw, sunY - 3 + dy, hw * 2, 2, '#fff3bd');
      }
      for (const c of CLOUDS) {
        const span = W + 80;
        const cx = Math.round((((c.x * span + t * c.sp) % span) + span) % span - 60);
        drawPixelCloud(cx, Math.round(surfY * c.y), c.w, 0.9);
      }
      if (surfY > 26) {
        const bx = Math.round(W * 0.27), wob = Math.round(Math.sin(t * 1.4) * 1);
        const by = Math.round(surfY) + wob;
        const hull = '#0d2238', hull2 = '#0a1a2c';
        R(bx, by - 5, 34, 5, hull); R(bx + 3, by - 2, 28, 2, hull2);
        R(bx + 6, by - 11, 14, 6, hull); R(bx + 9, by - 9, 3, 3, '#bfe6f5'); R(bx + 14, by - 9, 3, 3, '#bfe6f5');
        R(bx + 20, by - 14, 2, 9, hull);
        R(bx + 22, by - 15, 9, 6, '#ff5d8f'); R(bx + 22, by - 12, 6, 1, '#ff8fb2');
        R(bx - 2, by - 7, 4, 2, hull);
      }
    }
    const wy0 = Math.round(surfY);
    R(0, wy0, W, 2, '#1f6f9c');
    for (let x = 0; x < W; x += 6) {
      const wy = wy0 + Math.round(Math.sin(x * 0.07 + t * 1.7) * 1.2 + Math.sin(x * 0.031 - t * 1.2) * 1.0);
      R(x, wy, 6, 2, 'rgba(214,246,255,0.85)');
      R(x, wy + 2, 6, 3, 'rgba(120,210,240,0.30)');
      if ((x * 7 + Math.floor(t * 4)) % 54 < 6) R(x + 2, wy - 1, 2, 1, '#ffffff');
    }
    for (let i = 0; i < 5; i++) {
      const cy = wy0 + 9 + i * 6;
      const cx = Math.round(((i * 73 + t * (4 + i * 1.2)) % (W + 30)) - 15);
      R(cx, cy, 12 - i, 1, 'rgba(190,240,255,' + (0.18 - i * 0.028).toFixed(3) + ')');
    }
  }

  function drawRays(t, surfY, H, W, cam) {
    const fade = clamp(1 - cam / 420, 0, 1);
    if (fade <= 0.02) return;
    const len = Math.min(H - surfY + 20, (H - surfY) * 0.95 + 30);
    for (let i = 0; i < 5; i++) {
      const x0 = W * 0.50 + i * Math.max(16, W * 0.06) + Math.sin(t * 0.3 + i * 1.7) * 5;
      const wd = 6 + (i % 3) * 2;
      const alpha = (0.05 + 0.025 * Math.sin(t * 0.5 + i)) * fade;
      ctx.fillStyle = 'rgba(175,238,255,' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.moveTo(x0, surfY); ctx.lineTo(x0 + wd, surfY);
      ctx.lineTo(x0 - 26 - len * 0.14, surfY + len); ctx.lineTo(x0 - 40 - len * 0.14, surfY + len);
      ctx.closePath(); ctx.fill();
    }
  }

  const particles = (function () {
    const rnd = mulberry32(0x5ea);
    const list = [];
    for (let i = 0; i < 120; i++) {
      list.push({ m: rnd() * 7150, x: rnd() * 400, sz: rnd() < 0.28 ? 2 : 1, ph: rnd() * 6.28, drift: (rnd() - 0.5) * 0.5, glow: Math.floor(rnd() * 4) });
    }
    return list;
  })();
  const GLOW_COLS = ['#7ff5ff', '#8dffcf', '#ffe08a', '#ff9ad5'];

  function drawParticles(t, sy, cam, W, H) {
    ctx.save();
    for (const p of particles) {
      const y = sy(p.m);
      if (y < -2 || y > H + 2) continue;
      const x = ((p.x + t * p.drift + Math.sin(t * 0.35 + p.ph) * 4) % W + W) % W;
      if (p.m < 260) {
        ctx.fillStyle = 'rgba(220,246,255,0.5)';
        ctx.globalAlpha = 0.55 + 0.25 * Math.sin(t * 0.9 + p.ph);
      } else if (p.m < 1000) {
        ctx.fillStyle = 'rgba(160,225,255,0.55)';
        ctx.globalAlpha = 0.5 + 0.25 * Math.sin(t * 1.1 + p.ph);
      } else {
        ctx.fillStyle = GLOW_COLS[p.glow];
        ctx.globalAlpha = p.m < 3400 ? 0.3 + 0.3 * Math.sin(t * 1.6 + p.ph) : 0.5 + 0.35 * Math.sin(t * 1.4 + p.ph);
      }
      ctx.fillRect(Math.round(x), Math.round(y), p.sz, p.sz);
    }
    ctx.restore();
  }

  const bubbles = (function () {
    const rnd = mulberry32(77);
    const list = [];
    for (let i = 0; i < 22; i++) {
      list.push({ x: rnd(), off: rnd() * 300, spd: 6 + rnd() * 14, ph: rnd() * 6.28, sz: rnd() < 0.3 ? 3 : (rnd() < 0.6 ? 2 : 1) });
    }
    return list;
  })();

  function drawBubbles(t, W, H) {
    ctx.save();
    const span = H + 40;
    for (const b of bubbles) {
      const y = (((b.off - t * b.spd) % span) + span) % span - 20;
      const x = Math.round(b.x * W + Math.sin(t * 1.4 + b.ph) * 4);
      if (b.sz <= 1) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#cdf3ff';
        ctx.fillRect(x, Math.round(y), 1, 1);
      } else {
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#cdf3ff';
        ctx.fillRect(x, Math.round(y), b.sz, b.sz);
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x, Math.round(y), 1, 1);
      }
    }
    ctx.restore();
  }

  function drawDiver(t, now, ax, ay) {
    let hop = 0;
    if (scene.hopAt) {
      const k = (now - scene.hopAt) / 460;
      if (k < 1) hop = Math.sin(k * Math.PI) * 12;
      else scene.hopAt = 0;
    }
    const bob = Math.round(Math.sin(t * 2.2) * 2);
    const kx = ax, ky = ay + bob - Math.round(hop);
    const deep = scene.cam > 220;

    if (deep) {
      for (let i = 0; i < 7; i++) {
        R(kx + 4 - i * 2, ky + 8 + i * 5, 6 + i * 5, 6, 'rgba(150,242,255,' + (0.045 - i * 0.004).toFixed(3) + ')');
      }
    }

    if (scene.dive) {
      ctx.save();
      ctx.fillStyle = 'rgba(215,247,255,0.75)';
      for (let i = 0; i < 14; i++) {
        const ph = ((t * 1.8 + i * 0.37) % 1);
        const bx = kx - 8 + Math.sin(i * 3.1 + ph * 5) * 8 - ph * 6;
        const by = ky - 8 - ph * 46;
        ctx.globalAlpha = 0.7 * (1 - ph);
        ctx.fillRect(Math.round(bx), Math.round(by), i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1);
      }
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = '#cdf3ff';
      for (let i = 0; i < 5; i++) {
        const sx = kx - 30 + i * 13, syy = ky - 22 - ((t * 90 + i * 23) % 30);
        ctx.fillRect(Math.round(sx), Math.round(syy), 1, 6);
      }
      ctx.restore();
    }

    // soft pink glow around the krill
    glow(kx, ky, 15, '255,93,143', 0.16);
    // legs
    R(kx - 6, ky + 3, 2, 3, '#ff3b5c'); R(kx - 2, ky + 4, 2, 2, '#ff3b5c'); R(kx + 2, ky + 3, 2, 3, '#ff3b5c');
    // tail fan
    R(kx - 15, ky - 3, 4, 3, '#ff6f8a'); R(kx - 18, ky - 5, 2, 2, '#ff8fa6'); R(kx - 18, ky + 1, 2, 2, '#ff8fa6');
    // curled body segments
    R(kx - 12, ky - 1, 5, 6, '#ff3b5c'); R(kx - 8, ky - 4, 5, 8, '#ff4d6d'); R(kx - 3, ky - 5, 6, 8, '#ff3b5c');
    R(kx - 10, ky + 2, 11, 1, '#ffb3c1');
    // antennae
    R(kx + 4, ky - 8, 4, 1, '#ff9db0'); R(kx + 8, ky - 9, 3, 1, '#ff9db0'); R(kx + 6, ky - 10, 1, 2, '#ff9db0');
    // eye
    R(kx + 2, ky - 3, 3, 3, '#fff0f3'); R(kx + 3, ky - 2, 1, 1, '#201018');
    R(kx + 5, ky - 11, 2, 2, 'rgba(255,255,255,0.75)');
    if (hop > 2) {
      R(kx - 14, ky - 14, 2, 2, '#ffd166'); R(kx + 12, ky - 18, 2, 2, '#5ef2e0'); R(kx - 2, ky - 20, 2, 2, '#ffd166');
    }
  }

  /* ================= Scene: scenery and creatures ================= */
  const KELP = [
    { m: 98, side: 0, h: 44, ph: 0.3 }, { m: 128, side: 0, h: 62, ph: 2.1 }, { m: 150, side: 0, h: 48, ph: 4.0 },
    { m: 112, side: 1, h: 54, ph: 1.2 }, { m: 142, side: 1, h: 72, ph: 3.2 }, { m: 178, side: 1, h: 46, ph: 5.1 }
  ];
  const SCHOOLS = [
    { m: 44, x: 0, dir: 1, speed: 7, color: '#c4efff', n: 10, spread: 14, size: 4 },
    { m: 86, x: 190, dir: -1, speed: 5, color: '#ffd98a', n: 8, spread: 12, size: 4 },
    { m: 150, x: 70, dir: 1, speed: 4, color: '#ff9f7a', n: 6, spread: 10, size: 3 },
    { m: 410, x: 90, dir: -1, speed: 5, color: '#3f89b8', n: 10, spread: 18, size: 5 },
    { m: 640, x: 30, dir: 1, speed: 4, color: '#2a6a96', n: 8, spread: 14, size: 5 }
  ];
  const JELLIES = [
    { m: 770, x: 0.22, ph: 0, c: '150,235,255' },
    { m: 835, x: 0.74, ph: 1.9, c: '255,170,225' },
    { m: 905, x: 0.46, ph: 3.3, c: '150,255,215' }
  ];
  const WHALES = [
    { m: 960, dir: 1, speed: 6, ph: 0.2 },
    { m: 2160, dir: -1, speed: 4, ph: 2.4 }
  ];

  function drawKelp(k, t, sy, W, H) {
    const baseY = sy(k.m);
    if (baseY < -80 || baseY > H + 40) return;
    const waterTop = sy(0) + 3;
    for (let s = 0; s < k.h; s += 6) {
      const kk = s / 6;
      const sway = Math.round(Math.sin(t * 1.05 + k.ph + kk * 0.45) * (0.9 + kk * 0.42));
      const x = k.side === 0 ? 8 + kk * 0.7 + sway : W - 12 - kk * 0.7 + sway;
      const y = baseY - s;
      if (y < waterTop) break;
      R(x, y, 4, 6, kk % 2 ? '#0f7565' : '#0c6154');
      if (kk % 2 === 1) R(x + 4, y + 2, 3, 1, '#22a48b');
      else R(x - 3, y + 2, 3, 1, '#22a48b');
      if (kk % 3 === 0) R(x + (kk % 2 ? 3 : 1), y, 1, 2, '#37c2a4');
    }
  }

  function drawReef(t, sy, W, H) {
    const y = sy(176);
    if (y < -40 || y > H + 30) return;
    R(0, y, 44, 14, '#0a3350'); R(6, y - 8, 28, 8, '#0c3d5c'); R(14, y - 14, 14, 6, '#0a334f');
    R(10, y - 20, 2, 6, '#ff7a8a'); R(7, y - 20, 8, 2, '#ff7a8a');
    R(22, y - 19, 2, 5, '#ffd166'); R(19, y - 19, 8, 2, '#ffd166');
    R(34, y - 8, 2, 6, '#6ee7d8'); R(31, y - 8, 8, 2, '#6ee7d8'); R(40, y - 5, 3, 5, '#7a6bff');
    const drift = Math.round((t * 9) % 9);
    R(16 + Math.sin(t * 2) * 1.5, y - 25 - drift, 1, 2, 'rgba(210,245,255,0.7)');
    R(18, y - 30 - ((t * 7) % 10), 1, 1, 'rgba(210,245,255,0.5)');
    const rx = W - 58;
    R(rx + 14, y, 44, 14, '#0a3350'); R(rx + 24, y - 8, 28, 8, '#0c3d5c'); R(rx + 36, y - 14, 14, 6, '#0a334f');
    R(rx + 24, y - 20, 2, 6, '#ffb07a'); R(rx + 21, y - 20, 8, 2, '#ffb07a');
    R(rx + 40, y - 20, 2, 6, '#5ef2e0'); R(rx + 37, y - 20, 8, 2, '#5ef2e0');
    R(rx + 16, y - 8, 3, 6, '#ff7a8a'); R(rx + 15, y - 12, 5, 2, '#ff7a8a');
  }

  function drawSchool(sc, t, sy, W, H) {
    const y0 = sy(sc.m);
    if (y0 < -40 || y0 > H + 40) return;
    const span = W + 90;
    const gx = Math.round(((sc.x + t * sc.speed * sc.dir) % span + span) % span - 45);
    const d = sc.dir;
    for (let i = 0; i < sc.n; i++) {
      const col = i % 5, row = Math.floor(i / 5);
      const fx = gx + (col * 10 + (row % 2) * 5) * d;
      const fy = Math.round(y0 + row * 7 - sc.spread * 0.4 + Math.sin(t * 2.5 + i * 1.3) * 1.2);
      R(fx, fy, sc.size, 2, sc.color);
      R(d > 0 ? fx - 1 : fx + sc.size, fy, 1, 2, sc.color);
      R(fx + (d > 0 ? 1 : sc.size - 2), fy - 1, 2, 1, sc.color);
      if (sc.size >= 4) R(d > 0 ? fx + sc.size - 2 : fx + 1, fy, 1, 1, '#03101c');
    }
  }

  function drawJelly(j, t, sy, W, H) {
    const y = sy(j.m);
    if (y < -40 || y > H + 40) return;
    const x = Math.round(W * j.x + Math.sin(t * 0.5 + j.ph) * 10);
    const pulse = Math.sin(t * 2.1 + j.ph);
    const bw = Math.round(10 + pulse * 1.5);
    const glow = 0.16 + 0.06 * pulse;
    ctx.fillStyle = 'rgba(' + j.c + ',' + glow.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(x, y - 3, bw + 5, Math.PI, 0); ctx.fill();
    R(x - bw / 2, y - 5, bw, 2, 'rgba(' + j.c + ',0.72)');
    R(x - bw / 2 + 1, y - 3, bw - 2, 2, 'rgba(' + j.c + ',0.6)');
    R(x - bw / 2 + 2, y - 1, bw - 4, 1, 'rgba(' + j.c + ',0.45)');
    R(x - 2, y - 10, 4, 2, 'rgba(' + j.c + ',0.5)');
    for (let k = 0; k < 5; k++) {
      const tx = x - 5 + k * 2.4 + Math.sin(t * 1.2 + j.ph + k * 0.8) * 2.5;
      for (let s = 0; s < 16; s += 3) {
        R(tx + Math.sin(t * 1.4 + s * 0.4 + k) * 1.4, y + s, 1, 2, 'rgba(' + j.c + ',' + (0.55 - s * 0.02).toFixed(2) + ')');
      }
    }
  }

  function drawWhale(t, sy, W, H, spec) {
    const y = sy(spec.m) + Math.round(Math.sin(t * 0.7 + spec.ph) * 3);
    if (y < -70 || y > H + 70) return;
    const span = W + 170;
    const wx = Math.round(((t * spec.speed + spec.ph * 90) % span + span) % span - 85);
    const base = '#061a2e', light = '#12395a', belly = '#0b2740';
    ctx.save();
    if (spec.dir < 0) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    R(wx - 10, y - 3, 64, 13, base);
    R(wx + 2, y - 9, 34, 10, base);
    R(wx + 26, y - 11, 22, 8, base);
    R(wx + 44, y - 9, 9, 12, base);
    R(wx - 4, y + 6, 50, 4, belly);
    R(wx - 26, y + 1, 18, 7, base);
    R(wx - 36, y - 7, 4, 10, base); R(wx - 40, y - 10, 4, 8, base);
    R(wx - 36, y + 9, 4, 8, base); R(wx - 40, y + 8, 4, 7, base);
    R(wx + 22, y + 5, 10, 3, '#1a4560');
    R(wx + 48, y - 2, 2, 2, '#bfeaff');
    R(wx + 50, y + 3, 8, 1, light);
    R(wx + 8, y - 11, 6, 2, light); R(wx + 20, y - 12, 5, 2, light); R(wx + 34, y - 12, 8, 2, light);
    ctx.restore();
  }

  const ANGLERS = [
    { m: 1320, x: 0.24, s: 1, ph: 0.3 },
    { m: 1560, x: 0.72, s: -1, ph: 2.2 },
    { m: 1760, x: 0.36, s: 1, ph: 4.1 }
  ];
  const SQUIDS = [
    { m: 2320, x: 0.27, ph: 0.4 },
    { m: 2620, x: 0.67, ph: 2.6 }
  ];
  const EELS = [
    { m: 4410, x: 0.2, ph: 0.3 }, { m: 4450, x: 0.58, ph: 1.6 },
    { m: 4640, x: 0.82, ph: 2.8 }, { m: 4720, x: 0.34, ph: 4.4 }
  ];

  function drawAngler(a, t, sy, W, H) {
    let y = sy(a.m);
    if (y < -40 || y > H + 40) return;
    y += Math.round(Math.sin(t * 1.2 + a.ph) * 2);
    const x = Math.round(W * a.x + Math.sin(t * 0.45 + a.ph) * 8);
    const c = '#050d18', edge = '#15283c';
    ctx.save();
    ctx.translate(x, y);
    if (a.s < 0) ctx.scale(-1, 1);
    R(-12, -4, 16, 10, c); R(-15, -1, 4, 5, c);
    R(-5, 5, 3, 3, c); R(3, 5, 3, 3, c);
    R(3, -3, 6, 7, c); R(7, 0, 4, 4, c);
    R(8, 1, 1, 2, '#d8f4ff'); R(10, 1, 1, 2, '#d8f4ff'); R(7, 2, 1, 2, '#d8f4ff');
    R(2, -3, 2, 2, '#7ff5ff');
    R(-1, -8, 1, 5, edge); R(-2, -10, 3, 2, edge);
    const pulse = 0.65 + 0.35 * Math.sin(t * 2.4 + a.ph);
    glow(-4, -9, 10, '255,226,122', 0.4 * pulse);
    R(-5, -10, 2, 2, '#ffe27a');
    ctx.restore();
  }

  function drawSquid(s, t, sy, W, H) {
    let y = sy(s.m);
    if (y < -50 || y > H + 50) return;
    y += Math.round(Math.sin(t * 0.9 + s.ph) * 3);
    const x = Math.round(W * s.x + Math.sin(t * 0.4 + s.ph) * 8);
    const c = '#071b2b', c2 = '#0e3047';
    R(x - 4, y - 16, 8, 14, c); R(x - 3, y - 19, 6, 4, c); R(x - 5, y - 8, 10, 5, c);
    R(x - 8, y - 17, 3, 5, c); R(x + 5, y - 17, 3, 5, c);
    R(x - 3, y - 4, 2, 2, '#c8fff4'); R(x + 1, y - 4, 2, 2, '#c8fff4');
    for (let k = 0; k < 6; k++) {
      const bx = x - 5 + k * 2;
      for (let q = 0; q < 7; q++) {
        const tx = bx + Math.round(Math.sin(t * 1.25 + q * 0.55 + k * 0.9 + s.ph) * 3);
        R(tx, y + 1 + q * 3, 1, 3, q % 2 ? c : c2);
      }
    }
  }

  function drawColossalEye(t, sy, W, H) {
    const y = sy(3080);
    if (y < -60 || y > H + 60) return;
    const x = Math.round(W * 0.64), r = 24;
    const a = 0.6 + 0.4 * Math.sin(t * 0.8);
    ctx.save();
    glow(x, y, r + 22, '143,232,255', 0.34 * a);
    ctx.globalAlpha = 0.3 * a;
    ctx.fillStyle = '#1d5a78';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
    ctx.globalAlpha = 0.55 * a;
    ctx.fillStyle = '#04121e';
    ctx.beginPath(); ctx.ellipse(x, y, 5, r - 4, 0, 0, 6.3); ctx.fill();
    ctx.globalAlpha = 0.3 * a;
    ctx.fillStyle = '#bff7ff';
    ctx.beginPath(); ctx.arc(x - 9, y - 8, 3, 0, 6.3); ctx.fill();
    ctx.restore();
  }

  function drawTitanic(t, sy, W, H) {
    const y0 = sy(3800);
    if (y0 < -70 || y0 > H + 70) return;
    const x0 = Math.round(W * 0.18);
    glow(x0 + 44, y0 - 2, 80, '140,225,255', 0.15 + 0.05 * Math.sin(t * 1.7));
    for (let i = 0; i < 17; i++) {
      const sx = x0 + i * 6;
      const syy = y0 - Math.round(i * 0.34) + (i > 11 ? Math.round((i - 11) * 0.9) : 0);
      R(sx, syy, 6, 10, '#040d18');
      R(sx, syy, 6, 2, '#0c2032');
      if (i > 2 && i < 10) R(sx + 1, syy - 3, 4, 3, '#061422');
      if (i === 5) R(sx + 2, syy - 12, 2, 9, '#050f1c');
      if (i === 8) R(sx + 2, syy - 13, 1, 11, '#061422');
      if (i === 2 || i === 4 || i === 7 || i === 9 || i === 12) {
        const fl = 0.45 + 0.4 * Math.sin(t * 2.2 + i * 1.3);
        R(sx + 2, syy + 4, 1, 1, 'rgba(255,207,122,' + fl.toFixed(2) + ')');
      }
    }
    R(x0 - 4, y0 + 1, 4, 7, '#040d18');
    const ry = y0 + 18 + Math.round(Math.sin(t * 1.1) * 2);
    R(x0 + 34, ry, 2, 2, '#ffe6a8'); R(x0 + 40, ry, 2, 2, '#ffe6a8');
    R(x0 + 36, ry + 1, 2, 2, '#2a4a66');
  }

  function drawEel(e, t, sy, W, H) {
    const y0 = sy(e.m);
    if (y0 < -60 || y0 > H + 60) return;
    const x = Math.round(W * e.x);
    for (let k = 0; k < 15; k++) {
      const wob = Math.round(Math.sin(t * 1.2 + k * 0.5 + e.ph) * 3);
      R(x + wob, y0 - k * 2.4, 2, 3, k % 3 === 0 ? '#4c829c' : '#33637c');
      if (k % 4 === 1) R(x + wob + 2, y0 - k * 2.4, 1, 1, '#7fb9cf');
    }
    R(x + Math.round(Math.sin(t * 1.2 + e.ph) * 3) - 1, y0 - 37, 1, 1, '#bfe9f7');
  }

  function terrainM(x, ax) {
    const dx = Math.abs(x - ax);
    const reach = scene.W * 0.30;
    const t01 = clamp(1 - dx / reach, 0, 1);
    const bowl = t01 * t01 * (3 - 2 * t01);
    const ridge = Math.sin(x * 0.11) * 10 + Math.sin(x * 0.27 + 1.3) * 6;
    return 5900 + ridge * (1 - bowl) + bowl * 1140;
  }

  function drawTerrain(t, sy, ax, W, H) {
    if (sy(5900) > H + 30) return;
    for (let x = 0; x < W; x += 2) {
      const m = terrainM(x + 1, ax);
      const y = Math.round(sy(m));
      if (y > H) continue;
      if (y < -4) { R(x, 0, 2, H, '#020a13'); continue; }
      R(x, y, 2, H - y, m > 6400 ? '#020910' : '#04101c');
      R(x, y, 2, 1, m > 6700 ? '#0e2a3e' : '#143850');
      if ((x * 7 + Math.round(m)) % 23 === 0 && y + 7 < H) R(x, y + 6, 2, 1, '#0a2236');
    }
    drawTrenchDetails(t, sy, ax, W, H);
  }

  function drawTrenchDetails(t, sy, ax, W, H) {
    // tube worms on the plain
    const wormXs = [0.05, 0.11, 0.9, 0.95];
    for (const f of wormXs) {
      const x = Math.round(W * f);
      const ym = Math.round(sy(terrainM(x, ax)));
      if (ym < -10 || ym > H + 10) continue;
      R(x, ym - 5, 1, 5, '#d98fa2'); R(x - 1, ym - 7, 3, 2, '#ff6b7a');
      R(x + 4, ym - 4, 1, 4, '#d98fa2'); R(x + 3, ym - 6, 3, 2, '#ff8a94');
      R(x + 9, ym - 3, 1, 3, '#d98fa2'); R(x + 8, ym - 5, 3, 2, '#ff6b7a');
    }
    // hydrothermal vents in the trench
    if (t > 0) {
      const vents = [[ax - 44, 6930], [ax + 38, 6990]];
      for (const v of vents) {
        const y = sy(v[1]);
        if (y < -10 || y > H + 10) continue;
        const pulse = 0.55 + 0.45 * Math.sin(t * 3 + v[0]);
        glow(v[0], y - 5, 16, '255,150,80', 0.42 * pulse);
        R(v[0] - 2, y - 4, 5, 10, '#0a1c2c');
        R(v[0] - 1, y - 6, 2, 2, 'rgba(255,154,77,' + (0.5 + 0.5 * pulse).toFixed(2) + ')');
        for (let k = 0; k < 3; k++) {
          const ph = (t * 0.7 + k * 0.33) % 1;
          R(v[0] + Math.sin(k * 2 + ph * 5) * 3, y - 8 - ph * 18, 1, 1, 'rgba(255,190,120,' + (1 - ph).toFixed(2) + ')');
        }
      }
    }
    // glowing trench floor
    const fy = sy(7040);
    if (fy < H + 30) {
      const pulse = 0.6 + 0.4 * Math.sin(t * 2);
      glow(ax, fy - 8, 50, '110,242,255', 0.24 * pulse);
      R(ax - 12, fy - 5, 5, 6, '#123a52'); R(ax - 6, fy - 9, 4, 10, '#1a5670'); R(ax + 1, fy - 6, 5, 7, '#123a52'); R(ax + 8, fy - 4, 4, 5, '#16465e');
      R(ax - 6, fy - 9, 1, 2, 'rgba(180,255,250,' + (0.5 + 0.5 * pulse).toFixed(2) + ')');
      R(ax + 2, fy - 6, 1, 2, 'rgba(180,255,250,' + (0.4 + 0.4 * pulse).toFixed(2) + ')');
    }
  }

  function drawCreatures(t, sy, cam, W, H) {
    if (cam < 420) { drawReef(t, sy, W, H); for (const k of KELP) drawKelp(k, t, sy, W, H); }
    for (const sc of SCHOOLS) drawSchool(sc, t, sy, W, H);
    for (const j of JELLIES) drawJelly(j, t, sy, W, H);
    for (const w of WHALES) drawWhale(t, sy, W, H, w);
    for (const a of ANGLERS) drawAngler(a, t, sy, W, H);
    for (const s of SQUIDS) drawSquid(s, t, sy, W, H);
    drawColossalEye(t, sy, W, H);
    drawTitanic(t, sy, W, H);
    for (const e of EELS) drawEel(e, t, sy, W, H);
    drawTerrain(t, sy, scene.ax, W, H);
  }

  function drawScene(now) {
    const t = now / 1000;
    const W = scene.W, H = scene.H, S = scene.pxPerM, ay = scene.ay;
    const landing = !game;
    const cam = landing ? 0 : scene.cam;
    const surf = landing ? Math.round(H * 0.57) : ay;
    const sy = function (m) { return surf + (m - cam) * S; };
    if (landing) {
      const g0 = ctx.createLinearGradient(0, surf, 0, H);
      g0.addColorStop(0, '#2f8cc0');
      g0.addColorStop(0.35, '#145f93');
      g0.addColorStop(1, '#082c4d');
      ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    } else {
      const topD = Math.max(0, cam - ay / S);
      const botD = cam + (H - ay) / S;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, waterColor(topD, 0));
      g.addColorStop(0.55, waterColor((topD + botD) / 2, 0));
      g.addColorStop(1, waterColor(botD, 1));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    ctx.globalAlpha = 1;

    const surfY = sy(0);
    if (surfY > -6) drawSkyAndSurface(t, surfY, W, H);
    if (surfY > -20) drawRays(t, surfY, H, W, cam);

    drawCreatures(t, sy, cam, W, H);
    drawParticles(t, sy, cam, W, H);
    drawBubbles(t, W, H);
    if (landing) {
      drawDiver(t, now, Math.round(W * 0.16), Math.round(surf + (H - surf) * 0.32));
    } else {
      drawDiver(t, now, scene.ax, Math.round(H * 0.68));
    }
  }

  /* ================= Main loop ================= */
  function updateGame(dt) {
    if (!game) return;
    if (game.mp) { updateMpGame(); return; }
    if (game.phase === 'preview') {
      const before = Math.ceil(game.previewLeft);
      game.previewLeft -= dt;
      const now = Math.ceil(game.previewLeft);
      if (now !== before && now > 0) Sound.beep(false);
      if (game.previewLeft <= 0) beginAnswer();
      else previewNum.textContent = String(Math.max(1, now));
    } else if (game.phase === 'answer') {
      const before = Math.ceil(game.timeLeft);
      game.timeLeft -= dt;
      const sec = Math.max(0, Math.ceil(game.timeLeft));
      if (sec !== before && sec <= 5 && sec > 0) Sound.tick();
      timerBar.style.transform = 'scaleX(' + clamp(game.timeLeft / 25, 0, 1).toFixed(4) + ')';
      timerNum.textContent = String(sec);
      timerWrap.classList.toggle('low', game.timeLeft <= 12);
      if (game.timeLeft <= 0) timeUp();
    }
  }

  let lastFrame = performance.now();
  function frame(now) {
    const dt = Math.min(0.06, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    if (!modalOpen) updateGame(dt);
    updateScene(now);
    drawScene(now);
    requestAnimationFrame(frame);
  }

  /* ================= Actions and events ================= */
  function handleClick(ev) {
    const closer = ev.target.closest('[data-close]');
    if (closer) { closeModal(); return; }
    const actBtn = ev.target.closest('[data-act]');
    if (!actBtn) return;
    const act = actBtn.dataset.act;
    Sound.unlock();
    if (act === 'go-daily-from-panel') { closeModalSilent(); Sound.click(); startDaily(); }
    else if (act === 'go-free' || act === 'go-free-from-panel') { closeModalSilent(); Sound.click(); startRound('free'); }
    else if (act === 'open-archive') openArchive();
    else if (act === 'open-packs') openPacks();
    else if (act === 'open-how') openPanel('how');
    else if (act === 'open-tiers') openPanel('tiers');
    else if (act === 'open-zones') openPanel('zones');
    else if (act === 'open-about') openPanel('about');
    else if (act === 'open-stats') openPanel('stats');
    else if (act === 'open-menu') openMenu();
    else if (act === 'toggle-sound') toggleSound();
    else if (act === 'play-pack') { closeModalSilent(); Sound.click(); startRound('pack', { packId: actBtn.dataset.pack }); }
    else if (act === 'play-archive') { const day = Number(actBtn.dataset.day); closeModalSilent(); Sound.click(); playArchive(day); }
    else if (act === 'go-home') goHome();
    else if (act === 'copy-share') copyShare();
    else if (act === 'open-mp') mpMenuOpen();
    else if (act === 'wipe') {
      if (window.confirm('Erase all saved progress, streak and stats in this browser?')) {
        try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
        save = defaultSave();
        persist();
        const wasGame = !!game;
        closeModalSilent();
        if (wasGame) leaveToLanding(); else { updateLanding(); }
        showToast('SAVED PROGRESS ERASED');
      }
    }
  }

  function init() {
    resizeScene();
    buildRuler();
    updateSoundBtn();
    updateLanding();
    updateNextDive();
    setInterval(updateNextDive, 1000);
    body.dataset.screen = 'landing';
    if (STATIC_ONLY && mpBtn) mpBtn.hidden = true;

    window.addEventListener('resize', resizeScene);
    answerForm.addEventListener('submit', onSubmit);
    continueBtn.addEventListener('click', continueRound);
    mpBtn.addEventListener('click', function () { Sound.unlock(); openMultiplayer(); });
    mpCreate.addEventListener('click', function () { Sound.unlock(); mpCreateRoom(); });
    mpJoinForm.addEventListener('submit', mpJoinRoom);
    mpCode.addEventListener('input', mpTypingCode);
    mpName.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      if (mpCode.value.trim()) mpJoinForm.requestSubmit(); else mpCreate.focus();
    });
    mpBack.addEventListener('click', function () { Sound.click(); mpResetLocal(); setScreen('landing'); updateLanding(); });
    mpLeaveBtn.addEventListener('click', function () { Sound.click(); mpLeave(); });
    mpStart.addEventListener('click', function () { Sound.unlock(); Sound.click(); mpHostStart(); });
    mpCopyCode.addEventListener('click', function () { Sound.click(); mpCopyCodeText(); });
    qMsg.addEventListener('click', function (ev) {
      const b = ev.target.closest('[data-suggest]');
      if (!b || !game || game.phase !== 'answer' || modalOpen) return;
      answerInput.value = b.dataset.suggest;
      answerForm.requestSubmit();
    });
    modal.addEventListener('click', handleClick);

    soundBtn.addEventListener('click', toggleSound);
    menuBtn.addEventListener('click', function () {
      Sound.unlock();
      if (modalOpen) closeModal(); else openMenu();
    });
    dailyBtn.addEventListener('click', function () { Sound.unlock(); Sound.click(); updateNextDive(); startDaily(); });
    $('#freeBtn').addEventListener('click', function () { Sound.unlock(); Sound.click(); startRound('free'); });
    $('#archiveBtn').addEventListener('click', openArchive);
    $('#packsBtn').addEventListener('click', openPacks);
    $('#howBtn').addEventListener('click', function () { openPanel('how'); });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modalOpen) { closeModal(); return; }
      if (ev.key === 'Enter' && !modalOpen && game && game.phase === 'result' && !game.mp) {
        ev.preventDefault();
        continueRound();
      }
    });
    document.addEventListener('visibilitychange', function () {
      lastFrame = performance.now();
    });
    window.addEventListener('pointerdown', function () { Sound.unlock(); }, { once: true });

    mpName.value = mpStoredName();
    probeAi();
    mpTryResume();
    requestAnimationFrame(function (t) { lastFrame = t; requestAnimationFrame(frame); });
  }

  // Small debug hook (used by tests and handy in the console).
  window.__krill = {
    state: function () { return game; },
    advance: function (dt) { if (!modalOpen) updateGame(dt); updateScene(performance.now()); },
    peek: function (cam) { scene.cam = cam; scene.dive = null; updateScene(performance.now()); drawScene(performance.now()); },
    lookup: lookupAnswer,
    norm: normKey,
    mp: function () { return { joined: MP.joined, code: MP.code, playerId: MP.playerId, hostId: MP.hostId, phase: MP.phase, players: MP.players, timeline: MP.timeline, offset: MP.offset }; }
  };

  init();
})();
