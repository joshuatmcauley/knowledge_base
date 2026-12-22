'use strict';
/*
  Pip – a friendly nicotine pouch tracker.
  Everything is stored on this device (localStorage). If you run the bundled
  server.js, it also syncs a copy to your own server so nothing gets lost.
*/

const KEY = 'pip.v1';
const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0);
const round1 = n => Math.round(n * 10) / 10;
const fmtMg = n => String(round1(n || 0)).replace(/\.0$/, '');
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const plural = (n, w, p) => `${n} ${n === 1 ? w : (p || w + 's')}`;

const COLORS = ['#1F9D61', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#14B8A6', '#EF4444', '#64748B'];
const TAGS = ['Coffee', 'After food', 'Work', 'Stress', 'Bored', 'Driving', 'Social', 'Gaming', 'Alcohol', 'Habit'];
const STAGES = ['Seedling', 'Sprout', 'Leafling', 'Budding', 'Blooming', 'Radiant'];
const TIPS = [
  'Sip a glass of cold water, slowly.',
  'Chew some gum or crunch an apple.',
  'Walk around for two minutes.',
  'Text someone, or step outside for fresh air.',
  'Notice the urge, name it, and let it pass like a wave.',
  'Do 10 squats. Seriously, it helps.',
  'Brush your teeth – minty fresh beats a pouch.',
  'Remind yourself why you started cutting down.',
];
const TAP_LINES = [
  'Boop!', 'Hehe, that tickles', "You're doing better than you think.", "Glass of water? I'm having one 💧",
  'Every pouch you skip is a win.', 'Proud of you for tracking honestly.', 'Cravings peak and pass. We can wait it out.',
  'Pat pat. Thank you!', "I'm growing because of you 🌱",
];

/* ------------------------------------------------------------------ icons */
const I = (d, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  wind: I('<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>'),
  chev: I('<path d="m9 6 6 6-6 6"/>'),
  flame: I('<path d="M12 2.5c1.2 3.4 4.6 5 4.6 9.6a4.6 4.6 0 0 1-9.2 0c0-1.9.9-3.3 1.9-4.2.2 1.7 1.1 2.5 2.1 2.5 0-2.9-.5-5.3.6-7.9z"/>', 'fill'),
  home: I('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  chart: I('<path d="M5 20V11M12 20V4M19 20v-6"/>'),
  sprout: I('<path d="M12 21v-9M12 12c0-4.2 3-6.5 7.5-6.5 0 4.2-3 6.5-7.5 6.5zM12 14.5C12 11.4 9.6 9 5.5 9c0 3.1 2.4 5.5 6.5 5.5z"/>'),
  list: I('<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>'),
  sliders: I('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: I('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  trash: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  drop: I('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>', 'fill'),
  heart: I('<path d="M12 20s-7.5-4.6-9-9.3C1.9 7.2 4.2 4 7.5 4c2 0 3.4 1 4.5 2.6C13.1 5 14.5 4 16.5 4 19.8 4 22.1 7.2 21 10.7 19.5 15.4 12 20 12 20z"/>', 'fill'),
  pouch: I('<rect x="5" y="7" width="14" height="10" rx="4"/>'),
  bulb: I('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
  down: I('<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>'),
  up: I('<path d="M12 20V8M6 13l6-6 6 6M5 4h14"/>'),
  clock: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
};

/* ------------------------------------------------------------------ state */
function defaults() {
  return {
    v: 1, updatedAt: 0, onboarded: false, startedAt: Date.now(),
    user: { name: '' }, pet: { name: 'Pip' },
    products: [], defaultProduct: null,
    logs: [], cravings: [], active: null,
    plan: { mode: 'taper', limit: 36, start: null, weeklyPct: 10, floor: 0 },
    baseline: { pouches: 8, mg: 6, price: 0.33 },
    settings: { absorb: 35, pouchMin: 30, trackTime: true, resetHour: 4, currency: '£', theme: 'auto' },
    seenBadges: [], seenLevel: 1,
  };
}
function migrate(o) {
  const d = defaults();
  o = o || {};
  return {
    ...d, ...o,
    user: { ...d.user, ...(o.user || {}) },
    pet: { ...d.pet, ...(o.pet || {}) },
    plan: { ...d.plan, ...(o.plan || {}) },
    baseline: { ...d.baseline, ...(o.baseline || {}) },
    settings: { ...d.settings, ...(o.settings || {}) },
    products: Array.isArray(o.products) ? o.products : [],
    logs: Array.isArray(o.logs) ? o.logs : [],
    cravings: Array.isArray(o.cravings) ? o.cravings : [],
    seenBadges: Array.isArray(o.seenBadges) ? o.seenBadges : [],
  };
}
function loadState() {
  try { const raw = localStorage.getItem(KEY); if (raw) return migrate(JSON.parse(raw)); } catch (e) { /* storage unavailable */ }
  return defaults();
}
function persist() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
function save() { S.updatedAt = Date.now(); persist(); bump(); Sync.push(); }

let S = loadState();
const UI = { view: 'today', range: 7, histDays: 21, lastDay: null, pokes: 0, lastCurve: 0 };

/* ------------------------------------------------------------------ time */
const RH = () => S.settings.resetHour || 0;
const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dayKey = ts => keyOf(new Date(ts - RH() * HOUR));
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return [y, m - 1, d]; };
const dayStart = k => { const [y, m, d] = parseKey(k); return new Date(y, m, d, RH()).getTime(); };
const addDays = (k, n) => { const [y, m, d] = parseKey(k); return keyOf(new Date(y, m, d + n)); };
const daysBetween = (a, b) => { const [y1, m1, d1] = parseKey(a), [y2, m2, d2] = parseKey(b); return Math.round((Date.UTC(y2, m2, d2) - Date.UTC(y1, m1, d1)) / DAY); };
const todayKey = () => dayKey(Date.now());
const fmtTime = ts => { const d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const fmtClock = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + pad(s % 60); };
function fmtDur(ms) {
  ms = Math.max(0, ms); const m = Math.floor(ms / MIN), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d >= 1) return `${d}d ${h % 24}h`;
  if (h >= 1) return `${h}h ${pad(m % 60)}m`;
  return `${m}m`;
}
function dayLabel(k, long) {
  const t = todayKey();
  if (k === t) return 'Today';
  if (k === addDays(t, -1)) return 'Yesterday';
  const [y, m, d] = parseKey(k);
  return new Date(y, m, d).toLocaleDateString('en-GB', long ? { weekday: 'long', day: 'numeric', month: 'short' } : { weekday: 'short', day: 'numeric', month: 'short' });
}
const money = n => (n < 0 ? '-' : '') + S.settings.currency + Math.abs(n || 0).toFixed(2);
const toLocalInput = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
function timeOfDay() { const h = new Date().getHours(); return h >= 5 && h < 10 ? 'morning' : h >= 10 && h < 17 ? 'day' : h >= 17 && h < 21 ? 'evening' : 'night'; }
function ago(ts) { const s = (Date.now() - ts) / 1000; return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + ' min ago' : fmtTime(ts); }

/* ------------------------------------------------------------------ products & plan */
const prod = id => S.products.find(p => p.id === id) || S.products[0];
const defProd = () => prod(S.defaultProduct);
const pricePer = p => p && p.perCan ? (+p.price || 0) / p.perCan : 0;
const baselineMg = () => (+S.baseline.pouches || 0) * (+S.baseline.mg || 0);
const baselineCost = () => (+S.baseline.pouches || 0) * (+S.baseline.price || 0);

function limitFor(k) {
  const p = S.plan;
  if (p.mode === 'track') { const b = baselineMg(); return b > 0 ? b : null; }
  if (p.mode === 'fixed') return +p.limit || null;
  const start = p.start || dayKey(S.startedAt);
  const w = Math.max(0, Math.floor(daysBetween(start, k) / 7));
  return Math.max(+p.floor || 0, Math.round((+p.limit || 0) * Math.pow(1 - (+p.weeklyPct || 0) / 100, w)));
}
function planWeek(k) { const start = S.plan.start || dayKey(S.startedAt); return Math.max(0, Math.floor(daysBetween(start, k) / 7)); }

/* ------------------------------------------------------------------ nicotine model
   Rough one-compartment model: each pouch releases (mg × absorbed%) steadily
   while it's in, and the body clears nicotine with a ~2 hour half-life.     */
function bodyAt(t) {
  const ke = Math.LN2 / 120; // per minute
  const absorb = (+S.settings.absorb || 0) / 100;
  let a = 0;
  for (const l of S.logs) {
    if (l.ts > t || t - l.ts > 16 * HOUR) continue;
    const dur = l.end ? clamp((l.end - l.ts) / MIN, 3, 120) : clamp(+S.settings.pouchMin || 30, 3, 120);
    const D = l.mg * l.count * absorb, R = D / dur, tm = (t - l.ts) / MIN;
    a += tm < dur ? R / ke * (1 - Math.exp(-ke * tm)) : R / ke * (1 - Math.exp(-ke * dur)) * Math.exp(-ke * (tm - dur));
  }
  return a;
}

/* ------------------------------------------------------------------ derived data */
let _ver = 0, _memo = null, _memoVer = -1;
const bump = () => { _ver++; };
const level = xp => Math.max(1, Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2));
const lvlStart = L => 50 * L * (L - 1);
const stageOf = L => clamp(L, 1, 6);

const BADGES = [
  { id: 'first', em: '🌱', name: 'First step', desc: 'Log your first pouch', test: s => s.totalLogs >= 1 },
  { id: 'crave1', em: '🌊', name: 'Wave rider', desc: 'Ride out a craving', test: s => s.beaten >= 1 },
  { id: 'crave10', em: '🏄', name: 'Urge surfer', desc: 'Beat 10 cravings', test: s => s.beaten >= 10, prog: s => [s.beaten, 10] },
  { id: 'crave50', em: '🛡️', name: 'Crave crusher', desc: 'Beat 50 cravings', test: s => s.beaten >= 50, prog: s => [s.beaten, 50] },
  { id: 'day1', em: '🎯', name: 'On target', desc: 'Finish a day within your limit', test: s => s.best >= 1 },
  { id: 'streak3', em: '🔥', name: 'Hat-trick', desc: '3 days in a row within limit', test: s => s.best >= 3, prog: s => [s.streak, 3] },
  { id: 'streak7', em: '⭐', name: 'Week strong', desc: '7 days in a row within limit', test: s => s.best >= 7, prog: s => [s.streak, 7] },
  { id: 'streak14', em: '🌟', name: 'Fortnight', desc: '14 days in a row within limit', test: s => s.best >= 14, prog: s => [s.streak, 14] },
  { id: 'streak30', em: '👑', name: 'Month master', desc: '30 days in a row within limit', test: s => s.best >= 30, prog: s => [s.streak, 30] },
  { id: 'gap4', em: '⏳', name: 'Breather', desc: 'Go 4 hours between pouches', test: s => s.longestGap >= 4 * HOUR },
  { id: 'gap8', em: '🧘', name: 'Zen mode', desc: 'Go 8 hours between pouches', test: s => s.longestGap >= 8 * HOUR },
  { id: 'gap24', em: '🕊️', name: 'Free bird', desc: '24 hours pouch-free', test: s => s.longestGap >= 24 * HOUR },
  { id: 'zero', em: '✨', name: 'Clean slate', desc: 'A whole day with zero pouches', test: s => s.zeroDays >= 1 },
  { id: 'save10', em: '💷', name: 'Pocket money', desc: 'Save {c}10 vs your usual', test: s => s.saved >= 10, prog: s => [Math.max(0, Math.floor(s.saved)), 10] },
  { id: 'save50', em: '💰', name: 'Treat yourself', desc: 'Save {c}50 vs your usual', test: s => s.saved >= 50, prog: s => [Math.max(0, Math.floor(s.saved)), 50] },
  { id: 'down25', em: '📉', name: 'Quarter less', desc: 'A week averaging 25% under your usual', test: s => s.down >= .25 },
  { id: 'down50', em: '🏆', name: 'Half way', desc: 'A week averaging 50% under your usual', test: s => s.down >= .5 },
  { id: 'lvl5', em: '🌸', name: 'In bloom', desc: 'Grow {p} to level 5', lvl: true, test: s => s.level >= 5, prog: s => [s.level, 5] },
];
const badgeDesc = b => b.desc.replace('{c}', S.settings.currency).replace('{p}', S.pet.name);

function data() {
  if (_memoVer === _ver && _memo) return _memo;
  const byDay = new Map();
  const empty = () => ({ mg: 0, pouches: 0, cost: 0, logs: [], cravings: [] });
  for (const l of S.logs) {
    const k = dayKey(l.ts); let e = byDay.get(k); if (!e) byDay.set(k, e = empty());
    e.mg += l.mg * l.count; e.pouches += l.count; e.cost += (l.cost || 0) * l.count; e.logs.push(l);
  }
  for (const c of S.cravings) { const k = dayKey(c.ts); let e = byDay.get(k); if (!e) byDay.set(k, e = empty()); e.cravings.push(c); }
  const day = k => byDay.get(k) || empty();
  const today = todayKey();
  let firstTs = S.startedAt;
  for (const l of S.logs) if (l.ts < firstTs) firstTs = l.ts;
  for (const c of S.cravings) if (c.ts < firstTs) firstTs = c.ts;
  const first = dayKey(firstTs);

  // completed days
  const bMg = baselineMg(), bCost = baselineCost(), bP = +S.baseline.pouches || 0;
  let run = 0, best = 0, xpDays = 0, zeroDays = 0, saved = 0, avoided = 0;
  const n = daysBetween(first, today);
  const completed = [];
  for (let i = 0; i < n; i++) {
    const k = addDays(first, i), t = day(k), lim = limitFor(k);
    const ok = lim != null && t.mg <= lim + 1e-9;
    if (ok) { run++; best = Math.max(best, run); xpDays += 40 + Math.min(40, Math.round(lim - t.mg)); } else run = 0;
    if (t.pouches === 0) { zeroDays++; xpDays += 60; }
    saved += bCost - t.cost; avoided += bP - t.pouches;
    completed.push({ k, ...t, lim });
  }
  // best 7-day reduction vs usual
  let down = 0;
  if (bMg > 0 && completed.length >= 7) {
    for (let i = 6; i < completed.length; i++) {
      const avg = sum(completed.slice(i - 6, i + 1), r => r.mg) / 7;
      down = Math.max(down, 1 - avg / bMg);
    }
  }
  const sorted = [...S.logs].sort((a, b) => a.ts - b.ts);
  let longestGap = 0;
  for (let i = 1; i < sorted.length; i++) longestGap = Math.max(longestGap, sorted[i].ts - (sorted[i - 1].end || sorted[i - 1].ts));
  const last = sorted[sorted.length - 1];
  const lastOut = last ? (last.end || last.ts) : null;
  const beaten = S.cravings.filter(c => c.outcome === 'beaten').length;

  const stats = { totalLogs: S.logs.length, beaten, best, streak: run, longestGap: Math.max(longestGap, lastOut && !S.active ? Date.now() - lastOut : 0), zeroDays, saved, down, level: 1 };
  const unlocked = new Set();
  let badgeXP = 0;
  for (const b of BADGES) if (!b.lvl && b.test(stats)) { unlocked.add(b.id); badgeXP += 25; }
  const xp = xpDays + beaten * 15 + badgeXP;
  const L = level(xp);
  stats.level = L;
  for (const b of BADGES) if (b.lvl && b.test(stats)) unlocked.add(b.id);

  const t = day(today);
  _memo = {
    byDay, day, today, first, completed, t, limit: limitFor(today),
    streak: run, best, xp, level: L, stage: stageOf(L), stats, unlocked, saved, avoided, lastOut, beaten,
  };
  _memoVer = _ver;
  return _memo;
}
const sinceLastNow = d => d.lastOut == null ? null : (S.active ? 0 : Date.now() - d.lastOut);

/* ------------------------------------------------------------------ pet */
function petState(d) {
  const lim = d.limit, ratio = lim ? d.t.mg / lim : 0;
  const since = sinceLastNow(d);
  const h = new Date().getHours();
  const recent = !!S.active || (since != null && since < 20 * MIN);
  let mood;
  if (lim && ratio > 1.25) mood = 'queasy';
  else if (lim && ratio > 1) mood = 'worried';
  else if (lim && ratio >= .8) mood = 'okay';
  else if (since == null || since >= 3 * HOUR) mood = 'thriving';
  else mood = 'happy';
  if (h < 6 && !recent && mood !== 'queasy') mood = 'sleepy';
  return { mood, buzzed: recent && mood !== 'sleepy', stage: d.stage };
}
const MOOD_LABEL = { thriving: 'Thriving', happy: 'Happy', okay: 'Pacing it', worried: 'Over limit', queasy: 'Feeling rough', sleepy: 'Sleepy' };

function petLine(d, ps) {
  const nm = S.user.name ? `, ${S.user.name}` : '';
  const lim = d.limit, left = lim ? Math.max(0, lim - d.t.mg) : null;
  const since = sinceLastNow(d);
  if (ps.mood === 'sleepy') return pick(['Zzz… 💤', '*snore*… good sleep makes cravings easier', 'Zzz… see you in the morning']);
  if (S.active) return pick(['Pouch in… I feel a bit buzzy.', 'Ooh, tingly. Tap “Take it out” when you’re done!']);
  if (ps.mood === 'queasy') return "We're well over today. That's okay – tomorrow's a fresh start 💚";
  if (ps.mood === 'worried') return "We've gone past today's limit. Ride the next craving out with me?";
  if (ps.mood === 'okay') return left > 0 ? `Only ${fmtMg(left)} mg left in today's plan. Let's pace it out.` : "That's today's limit reached. Next craving, let's breathe through it together.";
  if (since == null) return `Hi${nm}! I'm ${S.pet.name}. Log a pouch when you have one and I'll keep track.`;
  if (ps.mood === 'thriving') return d.t.pouches === 0 && since > 6 * HOUR ? `No pouches yet today${nm}! I feel amazing 🌿` : `${fmtDur(since)} pouch-free! I feel so fresh 🌱`;
  return left != null ? `${fmtMg(left)} mg left today. You're doing great${nm}.` : `You're doing great${nm}.`;
}

function petSVG(ps, extra = '') {
  const { mood = 'happy', buzzed = false, stage = 1 } = ps;
  return `<svg class="pet mood-${mood} st-${stage} ${buzzed ? 'buzzed' : ''} ${extra}" viewBox="0 0 200 200" aria-hidden="true">
  <ellipse class="shadow" cx="100" cy="187" rx="52" ry="8"/>
  <g class="bob"><g class="jit">
    <g class="sprout">
      <path class="stem" d="M100 70 C100 58 98 48 100 36"/>
      <g class="s3"><path class="leaf" d="M100 60 C106 53 117 52 122 56 C117 63 106 64 100 60Z"/></g>
      <g class="s2"><path class="leaf l2" d="M99 52 C92 40 76 38 67 44 C73 56 88 58 99 52Z"/><path class="vein" d="M97 51 Q84 46 71 45"/></g>
      <path class="leaf" d="M100 44 C106 30 122 27 131 33 C125 46 110 50 100 44Z"/><path class="vein" d="M102 43 Q115 38 127 34"/>
      <g class="s4"><path class="bud" d="M100 40 C93 34 94 23 100 16 C106 23 107 34 100 40Z"/></g>
      <g class="s5">
        <circle class="petal" cx="100" cy="15" r="7.5"/><circle class="petal alt" cx="110.5" cy="22.6" r="7.5"/>
        <circle class="petal" cx="106.5" cy="34.4" r="7.5"/><circle class="petal alt" cx="93.5" cy="34.4" r="7.5"/>
        <circle class="petal" cx="89.5" cy="22.6" r="7.5"/><circle class="pistil" cx="100" cy="26" r="5.5"/>
      </g>
      <g class="s6">
        <circle class="petal alt" cx="66" cy="40" r="4"/><circle class="petal" cx="72" cy="44" r="4"/><circle class="petal alt" cx="66" cy="48" r="4"/><circle class="pistil" cx="68" cy="44" r="2.6"/>
        <path class="sparkle" d="M128 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/>
      </g>
    </g>
    <ellipse class="feet" cx="71" cy="177" rx="15" ry="8"/><ellipse class="feet" cx="129" cy="177" rx="15" ry="8"/>
    <path class="body" d="M100 66 C142 66 166 96 166 130 C166 160 140 179 100 179 C60 179 34 160 34 130 C34 96 58 66 100 66Z"/>
    <path class="shade" d="M100 66 C142 66 166 96 166 130 C166 160 140 179 100 179 C60 179 34 160 34 130 C34 96 58 66 100 66Z"/>
    <ellipse class="cheek" cx="61" cy="129" rx="10" ry="6"/><ellipse class="cheek" cx="139" cy="129" rx="10" ry="6"/>
    <g class="v brows"><path class="stroke" style="stroke-width:3.5" d="M67 99 L86 94"/><path class="stroke" style="stroke-width:3.5" d="M114 94 L133 99"/></g>
    <g class="v e-open"><ellipse class="eye" cx="78" cy="112" rx="8" ry="10"/><ellipse class="eye" cx="122" cy="112" rx="8" ry="10"/><circle class="glint" cx="81" cy="107.5" r="3"/><circle class="glint" cx="125" cy="107.5" r="3"/></g>
    <g class="v e-happy"><path class="stroke" d="M69 115 Q78 103 87 115"/><path class="stroke" d="M113 115 Q122 103 131 115"/></g>
    <g class="v e-closed"><path class="stroke" d="M69 112 Q78 119 87 112"/><path class="stroke" d="M113 112 Q122 119 131 112"/></g>
    <g class="v e-swirl"><path class="stroke" style="stroke-width:3" d="M78 112 m-2 0 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0 a6 6 0 1 1 12 0"/><path class="stroke" style="stroke-width:3" d="M122 112 m-2 0 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0 a6 6 0 1 1 12 0"/></g>
    <g class="v m-smile"><path class="stroke" d="M89 131 Q100 142 111 131"/></g>
    <g class="v m-big"><path class="mouth-fill" d="M87 128 Q100 150 113 128 Z"/><path class="tongue" d="M93 137.5 Q100 145 107 137.5 Q100 134 93 137.5Z"/></g>
    <g class="v m-flat"><path class="stroke" d="M91 135 L109 135"/></g>
    <g class="v m-wobble"><path class="stroke" d="M87 138 Q93.5 131 100 136 Q106.5 141 113 135"/></g>
    <g class="v m-queasy"><path class="stroke" d="M86 137 q4.7 -5 9.3 0 t9.3 0 t9.3 0"/></g>
    <g class="v m-sleep"><ellipse class="mouth-fill" cx="100" cy="135" rx="4" ry="5"/></g>
    <g class="v sweat-g"><path class="sweat" d="M150 90 q7 10 0 15 q-7 -5 0 -15z"/></g>
  </g></g>
  <g class="v sparkles"><path class="sparkle" d="M28 78 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path class="sparkle" d="M168 92 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4z"/><path class="sparkle" d="M156 40 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>
  <g class="v zzz"><text class="zz" x="140" y="76">z</text><text class="zz" x="140" y="76" style="font-size:22px">z</text><text class="zz" x="140" y="76" style="font-size:26px">Z</text></g>
</svg>`;
}

function stars() {
  let s = '';
  for (let i = 0; i < 16; i++) {
    const x = (i * 61 + 17) % 100, y = (i * 37 + 11) % 55;
    s += `<i style="left:${x}%;top:${y}%;animation-delay:${(i % 5) * .6}s;opacity:${.4 + (i % 3) * .2}"></i>`;
  }
  return `<div class="stars">${s}</div>`;
}

function xpInfo(d) {
  const L = d.level, a = lvlStart(L), b = lvlStart(L + 1);
  return { pct: clamp((d.xp - a) / (b - a) * 100, 0, 100), into: d.xp - a, need: b - a };
}

function petCard(d) {
  const ps = petState(d), tod = timeOfDay(), x = xpInfo(d);
  return `<section class="card habitat t-${tod}">
    <div class="ground"></div>${stars()}
    <div class="pet-row">
      <button class="pet-btn" data-act="poke" aria-label="Pet ${esc(S.pet.name)}">${petSVG(ps)}</button>
      <div class="bubble" data-bubble>${esc(petLine(d, ps))}</div>
    </div>
    <div class="pet-meta">
      <span class="nm">${esc(S.pet.name)}</span>
      <span class="lv">Lv ${d.level} · ${STAGES[d.stage - 1]}</span>
      <div class="xpbar" title="${x.into} / ${x.need} XP"><i style="width:${x.pct}%"></i></div>
      <span class="mood-tag">${ps.buzzed ? 'Buzzing' : MOOD_LABEL[ps.mood]}</span>
    </div>
  </section>`;
}

function pokePet(btn) {
  const svg = $('svg.pet', btn); if (!svg) return;
  svg.classList.remove('poke'); void svg.getBoundingClientRect(); svg.classList.add('poke');
  setTimeout(() => svg.classList.remove('poke'), 600);
  for (let i = 0; i < 3; i++) {
    const h = document.createElement('span');
    h.className = 'float-heart'; h.innerHTML = ICON.heart;
    h.style.left = (40 + Math.random() * 50) + '%'; h.style.top = (20 + Math.random() * 20) + '%';
    h.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px'); h.style.animationDelay = (i * .12) + 's';
    btn.appendChild(h); setTimeout(() => h.remove(), 1600);
  }
  const bub = btn.parentElement && $('[data-bubble]', btn.parentElement.parentElement);
  if (bub) { UI.pokes++; bub.textContent = UI.pokes % 7 === 0 ? `You've booped me ${UI.pokes} times today 😄` : pick(TAP_LINES); bub.style.animation = 'none'; void bub.offsetWidth; bub.style.animation = ''; }
}

/* ------------------------------------------------------------------ charts */
const CH = {};
let chartSeq = 0;
function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}
function barPath(x, y, w, h, r) {
  if (h <= 0.5) return '';
  r = Math.min(r, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}

function curveChart() {
  const id = 'c' + (++chartSeq);
  const now = Date.now(), t0 = now - 21 * HOUR, t1 = now + 3 * HOUR, N = 144;
  const W = 340, H = 150, l = 30, r = 8, tp = 10, b = 22;
  const pts = [];
  for (let i = 0; i <= N; i++) { const t = t0 + (t1 - t0) * i / N; pts.push([t, bodyAt(t)]); }
  const maxY = niceMax(Math.max(2, ...pts.map(p => p[1])) * 1.1);
  const x = t => l + (t - t0) / (t1 - t0) * (W - l - r);
  const y = v => H - b - v / maxY * (H - tp - b);
  const past = pts.filter(p => p[0] <= now).concat([[now, bodyAt(now)]]);
  const fut = [[now, bodyAt(now)]].concat(pts.filter(p => p[0] > now));
  const line = ps => ps.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ',' + y(p[1]).toFixed(1)).join('');
  const area = line(past) + `L${x(now).toFixed(1)},${H - b}L${l},${H - b}Z`;
  let grid = '';
  for (const f of [0, .5, 1]) {
    const v = maxY * f, yy = y(v);
    grid += `<line class="grid" x1="${l}" x2="${W - r}" y1="${yy}" y2="${yy}"/><text class="axis-t" x="${l - 6}" y="${yy + 3.5}" text-anchor="end">${fmtMg(v)}</text>`;
  }
  // hour ticks every 6h
  const s = new Date(t0); s.setMinutes(0, 0, 0); s.setHours(Math.ceil((s.getHours() + (t0 > s.getTime() ? 1 : 0)) / 6) * 6);
  for (let t = s.getTime(); t <= t1; t += 6 * HOUR) {
    const xx = x(t); if (xx < l + 8 || xx > W - r - 8) continue;
    grid += `<text class="axis-t" x="${xx}" y="${H - 6}" text-anchor="middle">${fmtTime(t)}</text>`;
  }
  const marks = S.logs.filter(lg => lg.ts >= t0 && lg.ts <= now).map(lg => `<rect class="tick-m" x="${(x(lg.ts) - 1.5).toFixed(1)}" y="${H - b - 5}" width="3" height="5" rx="1"/>`).join('');
  const cur = bodyAt(now);
  CH[id] = { type: 'curve', t0, t1, W, H, l, r, y };
  return `<div class="chart" data-chart="${id}">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Estimated nicotine in your system over the last day, now about ${fmtMg(cur)} mg">
      ${grid}<path class="area" d="${area}"/><path class="line" d="${line(past)}"/><path class="line future" d="${line(fut)}"/>
      ${marks}
      <line class="now" x1="${x(now)}" x2="${x(now)}" y1="${tp}" y2="${H - b}"/>
      <circle class="nowdot" cx="${x(now)}" cy="${y(cur)}" r="5"/>
      <line class="cross" x1="0" x2="0" y1="${tp}" y2="${H - b}" style="display:none"/><circle class="crossdot" r="4.5" style="display:none"/>
    </svg><div class="tip"></div></div>`;
}

/* items: [{v, label, cls, tip, lim}] */
function barsChart(items, { H = 170, showLimit = false, shade = false, aria = '' } = {}) {
  const id = 'c' + (++chartSeq);
  const W = 340, l = 30, r = 6, tp = 12, b = 22;
  const n = items.length;
  const maxV = niceMax(Math.max(1, ...items.map(it => Math.max(it.v, showLimit && it.lim ? it.lim : 0))) * 1.05);
  const band = (W - l - r) / n, bw = Math.min(28, Math.max(3, band - 2));
  const y = v => H - b - v / maxV * (H - tp - b);
  let g = '';
  for (const f of [0, .5, 1]) { const v = maxV * f, yy = y(v); g += `<line class="grid" x1="${l}" x2="${W - r}" y1="${yy}" y2="${yy}"/><text class="axis-t" x="${l - 6}" y="${yy + 3.5}" text-anchor="end">${fmtMg(v)}</text>`; }
  const vmax = Math.max(...items.map(it => it.v), 0.0001);
  items.forEach((it, i) => {
    const cx = l + band * i + band / 2, x0 = cx - bw / 2, yy = y(it.v);
    const op = shade ? ` style="opacity:${(.3 + .7 * it.v / vmax).toFixed(2)}"` : '';
    g += `<path class="bar ${it.cls || ''}" d="${barPath(x0, yy, bw, H - b - yy, 4)}"${op}/>`;
    if (it.label) g += `<text class="axis-t" x="${cx}" y="${H - 6}" text-anchor="middle">${it.label}</text>`;
  });
  if (showLimit) {
    let d = '', prev = null;
    items.forEach((it, i) => {
      if (it.lim == null) { prev = null; return; }
      const x0 = l + band * i, x1 = x0 + band, yy = y(it.lim).toFixed(1);
      d += (prev == null ? `M${x0},${yy}` : `L${x0},${yy}`) + `L${x1},${yy}`; prev = yy;
    });
    if (d) g += `<path class="limit" d="${d}"/>`;
  }
  CH[id] = { type: 'bars', items, W, H, l, r, band, y };
  return `<div class="chart" data-chart="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}">${g}<rect class="hit" x="${l}" y="0" width="${W - l - r}" height="${H}"/></svg><div class="tip"></div></div>`;
}

function bindCharts(root) {
  $$('.chart', root).forEach(el => {
    const c = CH[el.dataset.chart]; if (!c) return;
    const svg = $('svg', el), tip = $('.tip', el);
    const place = (px, py, rect) => { tip.style.left = clamp(px, 50, rect.width - 50) + 'px'; tip.style.top = Math.max(py - 8, 24) + 'px'; tip.classList.add('show'); };
    let hideT;
    const hide = () => { tip.classList.remove('show'); if (c.type === 'curve') { $('.cross', svg).style.display = 'none'; $('.crossdot', svg).style.display = 'none'; } $$('.bar', svg).forEach(b => b.classList.remove('dim')); };
    const move = e => {
      clearTimeout(hideT);
      const rect = svg.getBoundingClientRect(), sx = (e.clientX - rect.left) / rect.width * c.W;
      if (c.type === 'curve') {
        const xx = clamp(sx, c.l, c.W - c.r), t = c.t0 + (xx - c.l) / (c.W - c.l - c.r) * (c.t1 - c.t0), v = bodyAt(t), yy = c.y(v);
        const cr = $('.cross', svg), dot = $('.crossdot', svg);
        cr.setAttribute('x1', xx); cr.setAttribute('x2', xx); cr.style.display = '';
        dot.setAttribute('cx', xx); dot.setAttribute('cy', yy); dot.style.display = '';
        tip.innerHTML = `≈ ${fmtMg(v)} mg<small>${t > Date.now() + MIN ? 'heading to, ' : ''}${fmtTime(t)}</small>`;
        place(xx / c.W * rect.width, yy / c.H * rect.height, rect);
      } else {
        const i = clamp(Math.floor((sx - c.l) / c.band), 0, c.items.length - 1), it = c.items[i];
        $$('.bar', svg).forEach((b, j) => b.classList.toggle('dim', j !== i));
        tip.innerHTML = it.tip || fmtMg(it.v);
        place((c.l + c.band * (i + .5)) / c.W * rect.width, c.y(it.v) / c.H * rect.height, rect);
      }
    };
    svg.addEventListener('pointerdown', move);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    svg.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') hideT = setTimeout(hide, 2200); });
  });
}

/* ------------------------------------------------------------------ shared bits */
function ring(mg, lim, status) {
  const R = 62, C = 2 * Math.PI * R, frac = lim ? clamp(mg / lim, 0, 1) : 0;
  const label = { ok: 'On track', warn: 'Near limit', bad: 'Over limit' }[status];
  return `<div class="ring ${status}">
    <svg viewBox="0 0 160 160" aria-hidden="true"><circle class="trk" cx="80" cy="80" r="${R}"/>
    <circle class="prog" cx="80" cy="80" r="${R}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${(C * (1 - frac)).toFixed(1)}" transform="rotate(-90 80 80)"/></svg>
    <div class="ring-c"><b>${fmtMg(mg)}<small>mg</small></b>
    <span>${lim ? (mg > lim ? `${fmtMg(mg - lim)} over ${fmtMg(lim)}` : `of ${fmtMg(lim)} mg`) : 'today'}</span>
    ${lim ? `<span class="pill ${status}">${label}</span>` : ''}</div></div>`;
}
const statusOf = (mg, lim) => !lim ? 'ok' : mg > lim ? 'bad' : mg / lim >= .8 ? 'warn' : 'ok';

function entryList(logs, cravings) {
  const items = [...logs.map(l => ({ k: 'l', ts: l.ts, l })), ...cravings.map(c => ({ k: 'c', ts: c.ts, c }))].sort((a, b) => b.ts - a.ts);
  if (!items.length) return '';
  return `<ul class="loglist">${items.map(it => {
    if (it.k === 'c') {
      const c = it.c, beat = c.outcome === 'beaten';
      return `<li><span class="ic ${beat ? 'c-beat' : 'c-gave'}">${beat ? ICON.check : ICON.wind}</span><span class="t">${fmtTime(c.ts)}</span>
        <span class="grow"><div class="nm">${beat ? 'Craving beaten' : 'Craving'}</div><div class="sub">${beat ? '+15 XP' : 'Gave in – that’s okay'}${c.trigger ? ' · ' + esc(c.trigger) : ''}</div></span>
        <button class="info" data-act="delcrave" data-id="${c.id}" aria-label="Delete craving">×</button></li>`;
    }
    const l = it.l, p = S.products.find(x => x.id === l.productId), color = p ? p.color : '#94A3B8';
    const dur = l.end ? Math.round((l.end - l.ts) / MIN) + ' min' : (S.active === l.id ? 'in now' : '');
    const sub = [dur, ...(l.tags || [])].filter(Boolean).join(' · ') || (l.note ? esc(l.note) : '');
    return `<li data-act="editlog" data-id="${l.id}" style="cursor:pointer"><span class="ic" style="background:${color}22;color:${color}">${ICON.pouch}</span><span class="t">${fmtTime(l.ts)}</span>
      <span class="grow"><div class="nm">${esc(l.name || (p && p.name) || 'Pouch')}${l.count > 1 ? ' ×' + l.count : ''}</div><div class="sub">${esc(sub) || '&nbsp;'}</div></span>
      <span class="mg">${fmtMg(l.mg * l.count)} mg</span></li>`;
  }).join('')}</ul>`;
}

/* ------------------------------------------------------------------ views */
function vToday() {
  const d = data(), p = defProd(), lim = d.limit, t = d.t;
  const status = statusOf(t.mg, lim), since = sinceLastNow(d);
  const hr = new Date().getHours();
  const greet = hr < 5 ? 'Up late' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const act = S.active && S.logs.find(l => l.id === S.active);
  return `
  <header class="top">
    <div><div class="eyebrow">${greet}${S.user.name ? ', ' + esc(S.user.name) : ''}</div><h1>Today</h1></div>
    <button class="chip streak" data-go="pip" aria-label="${d.streak} day streak">${ICON.flame}<b>${d.streak}</b><span>day streak</span></button>
  </header>
  ${petCard(d)}
  <section class="card stats">
    ${ring(t.mg, lim, status)}
    <div class="stat-col">
      <div class="mini"><span class="lbl">Since last pouch</span><b data-live="since">${since == null ? '–' : S.active ? 'In now' : fmtDur(since)}</b></div>
      <div class="mini"><span class="lbl">In your system <i class="est">est.</i></span><b data-live="body">${fmtMg(bodyAt(Date.now()))} mg</b></div>
      <div class="mini"><span class="lbl">Pouches · spent</span><b>${t.pouches} · ${money(t.cost)}</b></div>
    </div>
  </section>
  ${act ? `<section class="card active-pouch"><span class="pulse"></span><span class="grow"><span class="lbl">Pouch in · ${esc(act.name)}</span><b data-live="active">${fmtClock(Date.now() - act.ts)}</b></span><button class="btn" data-act="out">Take it out</button></section>` : ''}
  <section class="actions">
    <button class="btn-log" data-act="log">${ICON.plus}<span>Pouch in</span></button>
    <button class="btn-crave" data-act="crave">${ICON.wind}<span>Craving</span></button>
  </section>
  <button class="prodpick" data-act="logsheet"><span class="dot" style="background:${p ? p.color : '#999'}"></span><span class="grow">${p ? `${esc(p.name)} · ${fmtMg(p.mg)} mg` : 'Pick a product'} <span class="muted">· more options</span></span>${ICON.chev}</button>
  <section class="card">
    <div class="card-h"><h3>Nicotine level <i class="est">estimate</i></h3><button class="info" data-act="about-curve" aria-label="How this is worked out">?</button></div>
    <div data-curve>${curveChart()}</div>
  </section>
  ${planCard(d)}
  <section class="card">
    <div class="card-h"><h3>Today's log</h3><span class="muted small">${plural(t.pouches, 'pouch', 'pouches')}${t.cravings.length ? ' · ' + plural(t.cravings.filter(c => c.outcome === 'beaten').length, 'craving') + ' beaten' : ''}</span></div>
    ${entryList(t.logs, t.cravings) || `<p class="empty">Nothing logged yet today. Tap <b>Pouch in</b> when you have one – honesty is what makes this work.</p>`}
  </section>`;
}

function planCard(d) {
  const p = S.plan, pp = defProd(), per = pp ? pp.mg : 6;
  const pouchesEq = mg => Math.max(0, Math.floor(mg / per + 1e-9));
  if (p.mode === 'track') {
    return `<section class="card"><div class="card-h"><h3>Your plan</h3><span class="pill neutral">Just tracking</span></div>
      <p class="muted" style="margin:0">Comparing against your usual ${fmtMg(baselineMg())} mg a day. When you're ready, set a gentle cut-down plan in <a class="link" data-go="settings" href="#">Settings</a>.</p></section>`;
  }
  if (p.mode === 'fixed') {
    return `<section class="card"><div class="card-h"><h3>Your plan</h3><span class="pill neutral">Daily limit</span></div>
      <div class="plan-row"><span class="big">${fmtMg(p.limit)} mg</span><span class="muted">a day · about ${plural(pouchesEq(p.limit), 'pouch', 'pouches')} of ${esc(pp ? pp.name : '')}</span></div></section>`;
  }
  const w = planWeek(d.today), cur = limitFor(d.today), next = limitFor(addDays(d.today, 7 - (daysBetween(p.start || dayKey(S.startedAt), d.today) % 7)));
  const start = p.start || dayKey(S.startedAt);
  const weeks = [];
  for (let i = Math.max(0, w - 3); i < Math.max(0, w - 3) + 9; i++) weeks.push({ i, lim: limitFor(addDays(start, i * 7)) });
  const top = Math.max(...weeks.map(x => x.lim), 1);
  return `<section class="card">
    <div class="card-h"><h3>Cut-down plan</h3><span class="pill ok">Week ${w + 1}</span></div>
    <div class="plan-row"><span class="big">${fmtMg(cur)} mg</span><span class="muted">a day this week · about ${plural(pouchesEq(cur), 'pouch', 'pouches')}${next < cur ? `<br>Next week: ${fmtMg(next)} mg` : cur <= (+p.floor || 0) ? '<br>You’ve reached your target 🎉' : ''}</span></div>
    <div class="plan-steps" aria-hidden="true">${weeks.map(x => `<i class="${x.i === w ? 'now' : x.i < w ? 'past' : ''}" style="height:${Math.max(8, x.lim / top * 100)}%"></i>`).join('')}</div>
  </section>`;
}

function vInsights() {
  const d = data(), N = UI.range, today = d.today;
  const keys = []; for (let i = N - 1; i >= 0; i--) keys.push(addDays(today, -i));
  const rows = keys.map(k => ({ k, ...d.day(k), lim: k >= d.first ? limitFor(k) : null, pre: k < d.first }));
  const tracked = rows.filter(r => !r.pre);
  const done = tracked.filter(r => r.k !== today);
  const base = done.length ? done : tracked;
  const avgMg = base.length ? sum(base, r => r.mg) / base.length : 0;
  const avgP = base.length ? sum(base, r => r.pouches) / base.length : 0;
  const prevKeys = []; for (let i = 2 * N - 1; i >= N; i--) prevKeys.push(addDays(today, -i));
  const prev = prevKeys.filter(k => k >= d.first).map(k => d.day(k));
  const prevAvg = prev.length ? sum(prev, r => r.mg) / prev.length : null;
  const change = prevAvg ? (avgMg - prevAvg) / prevAvg : null;
  const spent = sum(tracked, r => r.cost);
  const crav = tracked.flatMap(r => r.cravings), beaten = crav.filter(c => c.outcome === 'beaten').length;
  const within = done.filter(r => r.lim != null && r.mg <= r.lim).length;
  const bMg = baselineMg();
  const vsUsual = bMg ? 1 - avgMg / bMg : null;

  // hour of day
  const hours = new Array(24).fill(0);
  const logsR = tracked.flatMap(r => r.logs);
  for (const l of logsR) hours[new Date(l.ts).getHours()] += l.count;
  const daysN = Math.max(1, tracked.length);
  const peakH = hours.indexOf(Math.max(...hours));
  // triggers
  const tagC = {}; for (const l of logsR) for (const tg of (l.tags || [])) tagC[tg] = (tagC[tg] || 0) + l.count;
  const tagList = Object.entries(tagC).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const tagMax = tagList.length ? tagList[0][1] : 1;
  // products
  const prodC = {}; for (const l of logsR) { const nm = l.name || 'Pouch'; prodC[nm] = (prodC[nm] || 0) + l.mg * l.count; }
  const prodList = Object.entries(prodC).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const prodMax = prodList.length ? prodList[0][1] : 1;
  const durs = logsR.filter(l => l.end).map(l => (l.end - l.ts) / MIN);
  const avgDur = durs.length ? sum(durs, x => x) / durs.length : null;

  const fmtDelta = (c, invert) => {
    if (c == null || !isFinite(c)) return '<div class="delta flat">No earlier data yet</div>';
    const good = invert ? c > 0 : c < 0, pct = Math.round(Math.abs(c) * 100);
    if (pct === 0) return '<div class="delta flat">Same as before</div>';
    return `<div class="delta ${good ? 'good' : 'badd'}">${c < 0 ? '▼' : '▲'} ${pct}% vs prev ${N} days</div>`;
  };
  const insights = [];
  if (change != null && change < -0.03) insights.push(`You're down <b>${Math.round(-change * 100)}%</b> on the previous ${N} days. ${S.pet.name} is proud of you.`);
  if (vsUsual != null && vsUsual > 0.05) insights.push(`That's <b>${Math.round(vsUsual * 100)}% less</b> than your usual before you started.`);
  if (logsR.length >= 5) insights.push(`Your busiest hour is <b>${pad(peakH)}:00–${pad((peakH + 1) % 24)}:00</b>. A craving plan for then could help.`);
  if (tagList.length) insights.push(`Most pouches come with <b>${esc(tagList[0][0].toLowerCase())}</b>.`);

  const bars = rows.map((r, i) => {
    const [y, m, dd] = parseKey(r.k), dt = new Date(y, m, dd);
    const label = N <= 7 ? dt.toLocaleDateString('en-GB', { weekday: 'narrow' }) : (i % 5 === (N - 1) % 5 ? String(dd) : '');
    const over = r.lim != null && r.mg > r.lim;
    return { v: r.mg, lim: r.lim, label, cls: (over ? 'over' : '') + (r.k === today ? ' partial' : ''),
      tip: `${fmtMg(r.mg)} mg · ${plural(r.pouches, 'pouch', 'pouches')}<small>${dayLabel(r.k)}${r.lim != null ? (over ? ' · over limit' : ' · within limit') : ''}${r.k === today ? ' (so far)' : ''}</small>` };
  });
  const hourItems = hours.map((h, i) => ({ v: h / daysN, label: i % 6 === 0 ? pad(i) : '', tip: `${fmtMg(h / daysN)} a day<small>${pad(i)}:00–${pad((i + 1) % 24)}:00</small>` }));

  return `
  <header class="top"><div><div class="eyebrow">How it's going</div><h1>Insights</h1></div></header>
  <div class="seg" style="margin-bottom:14px">${[7, 30].map(n => `<button class="${N === n ? 'on' : ''}" data-act="range" data-n="${n}">${n} days</button>`).join('')}</div>
  ${insights.length ? `<div class="callout">${ICON.bulb}<div>${insights.slice(0, 2).join(' ')}</div></div>` : ''}
  <div class="tiles">
    <div class="tile"><div class="lbl">Avg nicotine / day</div><div class="val">${fmtMg(avgMg)}<small>mg</small></div>${fmtDelta(change)}</div>
    <div class="tile"><div class="lbl">Avg pouches / day</div><div class="val">${fmtMg(avgP)}</div><div class="delta flat">${bMg ? `Usual: ${fmtMg(S.baseline.pouches)}` : '&nbsp;'}</div></div>
    <div class="tile"><div class="lbl">Days within limit</div><div class="val">${within}<small>/ ${done.length}</small></div><div class="delta flat">Best streak: ${plural(d.best, 'day')}</div></div>
    <div class="tile"><div class="lbl">Cravings beaten</div><div class="val">${beaten}<small>/ ${crav.length}</small></div><div class="delta flat">${crav.length ? Math.round(beaten / crav.length * 100) + '% success' : 'Try the Craving button'}</div></div>
    <div class="tile"><div class="lbl">Spent</div><div class="val">${money(spent)}</div><div class="delta flat">${N} days</div></div>
    <div class="tile"><div class="lbl">Saved so far</div><div class="val">${money(Math.max(0, d.saved))}</div><div class="delta ${d.avoided > 0 ? 'good' : 'flat'}">${d.avoided > 0 ? plural(Math.round(d.avoided), 'pouch', 'pouches') + ' avoided' : 'vs your usual'}</div></div>
  </div>
  <section class="card">
    <div class="card-h"><h3>Nicotine per day</h3><span class="muted small">mg</span></div>
    ${barsChart(bars, { showLimit: true, aria: `Milligrams of nicotine per day over the last ${N} days` })}
    <div class="legend"><span><i class="sw" style="background:var(--accent)"></i>Within limit</span><span><i class="sw" style="background:var(--bad)"></i>Over limit</span><span><i class="dash"></i>Your limit</span></div>
  </section>
  <section class="card">
    <div class="card-h"><h3>When you pouch</h3><span class="muted small">avg pouches per day, by hour</span></div>
    ${logsR.length ? barsChart(hourItems, { H: 130, shade: true, aria: 'Average pouches by hour of day' }) : '<p class="empty">Log a few pouches to see your pattern.</p>'}
  </section>
  <section class="card">
    <div class="card-h"><h3>Triggers</h3><span class="muted small">pouches</span></div>
    ${tagList.length ? `<div class="hbars">${tagList.map(([k, v]) => `<div class="hbar"><span class="nm">${esc(k)}</span><span class="tr"><i style="width:${v / tagMax * 100}%"></i></span><span class="n">${v}</span></div>`).join('')}</div>` : '<p class="empty">Add tags like “Coffee” or “Stress” when you log, and your triggers show up here.</p>'}
  </section>
  ${prodList.length ? `<section class="card"><div class="card-h"><h3>By product</h3><span class="muted small">mg</span></div><div class="hbars">${prodList.map(([k, v]) => `<div class="hbar"><span class="nm">${esc(k)}</span><span class="tr"><i style="width:${v / prodMax * 100}%"></i></span><span class="n">${fmtMg(v)}</span></div>`).join('')}</div>
    ${avgDur ? `<p class="hint">Average time per pouch: ${Math.round(avgDur)} min</p>` : ''}</section>` : ''}`;
}

function vPip() {
  const d = data(), ps = petState(d), x = xpInfo(d);
  const st = d.stats;
  return `
  <header class="top"><div><div class="eyebrow">Your companion</div><h1>${esc(S.pet.name)}</h1></div><button class="chip" data-act="rename">Rename</button></header>
  <section class="card habitat t-${timeOfDay()} pip-hero">
    <div class="ground"></div>${stars()}
    <div style="position:relative;z-index:1">
      <button class="pet-btn" data-act="poke" aria-label="Pet ${esc(S.pet.name)}">${petSVG(ps)}</button>
      <div class="nm">Level ${d.level} · ${STAGES[d.stage - 1]}</div>
      <div class="stage">${MOOD_LABEL[ps.mood]}</div>
      <div class="xpline"><span>${x.into} XP</span><div class="xpbar"><i style="width:${x.pct}%"></i></div><span>${x.need} XP</span></div>
      <div class="bubble" data-bubble>${esc(petLine(d, ps))}</div>
    </div>
  </section>
  <section class="card">
    <div class="card-h"><h3>Growth</h3><span class="muted small">${d.xp} XP total</span></div>
    <div class="growth">${STAGES.map((s, i) => `<div class="g ${i + 1 <= d.stage ? 'on' : 'lock'}"><div class="mini-pet">${petSVG({ mood: 'happy', stage: i + 1 })}</div>${s}<br>Lv ${i + 1}</div>`).join('')}</div>
  </section>
  <section class="card">
    <h3 style="margin-bottom:6px">How ${esc(S.pet.name)} grows</h3>
    <ul class="howto">
      <li>Finish a day within your limit<b>+40 XP</b></li>
      <li>Bonus for every mg under your limit<b>up to +40</b></li>
      <li>Ride out a craving<b>+15 XP</b></li>
      <li>A whole day with no pouches<b>+60 XP</b></li>
      <li>Unlock a badge<b>+25 XP</b></li>
    </ul>
    <p class="hint">${esc(S.pet.name)}'s mood follows today: pace yourself and they're happy, go over and they feel it too.</p>
  </section>
  <section class="card">
    <div class="card-h"><h3>Badges</h3><span class="muted small">${d.unlocked.size} / ${BADGES.length}</span></div>
    <div class="badges">${BADGES.map(b => {
      const got = d.unlocked.has(b.id), pr = !got && b.prog ? b.prog(st) : null;
      return `<div class="badge ${got ? 'got' : 'locked'}"><div class="em">${b.em}</div><div class="bn">${esc(b.name)}</div><div class="bd">${esc(badgeDesc(b))}</div>${pr ? `<div class="prog"><i style="width:${clamp(pr[0] / pr[1] * 100, 0, 100)}%"></i></div>` : ''}</div>`;
    }).join('')}</div>
  </section>`;
}

function vHistory() {
  const d = data();
  const keys = [...d.byDay.keys()].sort().reverse();
  const shown = keys.slice(0, UI.histDays);
  return `
  <header class="top"><div><div class="eyebrow">Everything you've logged</div><h1>History</h1></div><button class="chip" data-act="addpast">${ICON.plus}Add</button></header>
  ${shown.length ? shown.map(k => {
    const t = d.day(k), lim = limitFor(k), st = statusOf(t.mg, lim);
    return `<section class="card daygrp"><div class="card-h"><h3>${dayLabel(k, true)}</h3><span>${lim ? `<span class="pill ${st}">${fmtMg(t.mg)} / ${fmtMg(lim)} mg</span>` : `<small>${fmtMg(t.mg)} mg</small>`}</span></div>
      <div class="muted small" style="margin-bottom:4px">${plural(t.pouches, 'pouch', 'pouches')} · ${money(t.cost)}${t.cravings.length ? ' · ' + plural(t.cravings.filter(c => c.outcome === 'beaten').length, 'craving') + ' beaten' : ''}</div>
      ${entryList(t.logs, t.cravings)}</section>`;
  }).join('') : '<section class="card"><p class="empty">No history yet. Your logs will show up here.</p></section>'}
  ${keys.length > shown.length ? `<button class="btn block" data-act="more">Show older days</button>` : ''}`;
}

function vSettings() {
  const p = S.plan;
  const seg = (path, opts, cur) => `<div class="seg" data-seg="${path}">${opts.map(([v, l]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" data-act="seg" data-path="${path}" data-val="${v}">${l}</button>`).join('')}</div>`;
  const num = (path, val, step = 'any') => `<input type="number" inputmode="decimal" step="${step}" min="0" data-set="${path}" data-num value="${esc(val)}">`;
  return `
  <header class="top"><div><div class="eyebrow">Make it yours</div><h1>Settings</h1></div></header>
  <section class="card form">
    <h3>You & ${esc(S.pet.name)}</h3>
    <label class="row"><span>Your name</span><input data-set="user.name" value="${esc(S.user.name)}" placeholder="Optional" maxlength="24"></label>
    <label class="row"><span>Pet's name</span><input data-set="pet.name" value="${esc(S.pet.name)}" maxlength="16"></label>
  </section>
  <section class="card form">
    <div class="card-h"><h3>Your pouches</h3><button class="link" data-act="addprod">+ Add</button></div>
    ${S.products.map(pr => `<button class="prod-row" data-act="editprod" data-id="${pr.id}"><span class="dot" style="background:${pr.color}"></span><span class="grow"><b>${esc(pr.name)}</b><small>${fmtMg(pr.mg)} mg · ${money(+pr.price || 0)} for ${pr.perCan}</small></span>${pr.id === S.defaultProduct ? '<span class="pill ok">Default</span>' : ''}${ICON.chev}</button>`).join('')}
  </section>
  <section class="card form">
    <h3>Your plan</h3>
    ${seg('plan.mode', [['taper', 'Cut down'], ['fixed', 'Daily limit'], ['track', 'Just track']], p.mode)}
    ${p.mode === 'taper' ? `
      <label class="row"><span>Starting limit (mg/day)</span>${num('plan.limit', p.limit, 1)}</label>
      <label class="row"><span>Cut each week by (%)</span>${num('plan.weeklyPct', p.weeklyPct, 1)}</label>
      <label class="row"><span>Stop at (mg/day)</span>${num('plan.floor', p.floor, 1)}</label>
      <label class="row"><span>Plan started</span><input type="date" data-set="plan.start" value="${esc(p.start || dayKey(S.startedAt))}"></label>`
    : p.mode === 'fixed' ? `<label class="row"><span>Daily limit (mg)</span>${num('plan.limit', p.limit, 1)}</label>` : ''}
    <p class="hint" data-planpreview>${planPreview()}</p>
  </section>
  <section class="card form">
    <h3>Before you started</h3>
    <label class="row"><span>Pouches a day</span>${num('baseline.pouches', S.baseline.pouches)}</label>
    <label class="row"><span>mg per pouch</span>${num('baseline.mg', S.baseline.mg)}</label>
    <label class="row"><span>Cost per pouch (${esc(S.settings.currency)})</span>${num('baseline.price', round1(S.baseline.price * 10) / 10 === S.baseline.price ? S.baseline.price : (+S.baseline.price).toFixed(3))}</label>
    <p class="hint">Used for the “saved” and “avoided” numbers.</p>
  </section>
  <section class="card form">
    <h3>Tracking</h3>
    <label class="row"><span>Time each pouch</span><input type="checkbox" class="switch" data-set="settings.trackTime" ${S.settings.trackTime ? 'checked' : ''}></label>
    <label class="row"><span>Typical pouch time (min)</span>${num('settings.pouchMin', S.settings.pouchMin, 1)}</label>
    <label class="row"><span>New day starts at</span><select data-set="settings.resetHour" data-num>${[0, 1, 2, 3, 4, 5, 6].map(h => `<option value="${h}" ${+S.settings.resetHour === h ? 'selected' : ''}>${pad(h)}:00</option>`).join('')}</select></label>
    <label class="row"><span>Absorbed into blood (%)</span>${num('settings.absorb', S.settings.absorb, 1)}</label>
    <label class="row"><span>Currency symbol</span><input data-set="settings.currency" value="${esc(S.settings.currency)}" maxlength="3"></label>
    <label class="row"><span>Appearance</span><select data-set="settings.theme">${[['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<option value="${v}" ${S.settings.theme === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  </section>
  <section class="card form">
    <h3>Your data</h3>
    <p class="hint" style="margin-top:4px">${Sync.enabled && Sync.err ? '⚠️ Couldn’t save just now – copy a backup to be safe.' : Sync.enabled ? `✅ ${Sync.mode === 'db' ? 'Saved to your Claude account' : 'Backed up to your server'}${Sync.last ? ' · ' + ago(Sync.last) : ''}.` : inClaude() ? 'Saved on this device only for now – copy a backup now and then.' : 'Stored on this phone only. Export a backup now and then (or run the included server to sync automatically).'}</p>
    <div class="btn-row">${inClaude() ? `<button class="btn" data-act="copy">${ICON.down}Copy backup</button>` : `<button class="btn" data-act="export">${ICON.down}Export</button>`}<button class="btn" data-act="import">${ICON.up}Import</button></div>
    <button class="btn block" data-act="paste" style="margin-bottom:10px">Restore from pasted text</button>
    <button class="btn block danger" data-act="reset">${ICON.trash}Erase everything</button>
  </section>
  <p class="foot">Pip gives rough estimates to help you spot patterns – it isn't medical advice. Your GP or local stop smoking service can help with nicotine pouches too.<br><br>Made for you 💚</p>`;
}

function planPreview() {
  const p = S.plan, t = todayKey(), pp = defProd();
  if (p.mode === 'track') return `No limit – ${S.pet.name} compares each day to your usual ${fmtMg(baselineMg())} mg.`;
  if (p.mode === 'fixed') return `About ${plural(Math.floor((+p.limit || 0) / (pp ? pp.mg : 6)), 'pouch', 'pouches')} a day of ${esc(pp ? pp.name : 'your default')}.`;
  const now = limitFor(t), in4 = limitFor(addDays(t, 28));
  let weeksToFloor = null;
  if ((+p.weeklyPct || 0) > 0) {
    const start = p.start || dayKey(S.startedAt);
    for (let w = 0; w < 260; w++) { if (limitFor(addDays(start, w * 7)) <= (+p.floor || 0)) { weeksToFloor = w; break; } }
  }
  return `This week: <b>${fmtMg(now)} mg</b> · in 4 weeks: <b>${fmtMg(in4)} mg</b>${weeksToFloor != null ? ` · reaches ${fmtMg(p.floor)} mg in week ${weeksToFloor + 1}` : ''}.`;
}

/* ------------------------------------------------------------------ render */
function applyTheme() {
  const t = S.settings.theme, root = document.documentElement;
  if (t === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', t);
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  root.classList.toggle('is-dark', dark);
}
function renderTabs() {
  const tabs = [['today', 'Today', ICON.home], ['insights', 'Insights', ICON.chart], ['pip', S.pet.name.slice(0, 10) || 'Pip', ICON.sprout], ['history', 'History', ICON.list], ['settings', 'Settings', ICON.sliders]];
  $('#tabs').innerHTML = `<div class="wrap">${tabs.map(([id, l, ic]) => `<button class="${UI.view === id ? 'on' : ''}" data-go="${id}" aria-current="${UI.view === id ? 'page' : 'false'}">${ic}<span>${esc(l)}</span></button>`).join('')}</div>`;
}
function render(opts = {}) {
  bump(); applyTheme();
  for (const k in CH) delete CH[k];
  const app = $('#app');
  const v = UI.view;
  app.classList.toggle('noanim', !opts.anim);
  app.innerHTML = v === 'today' ? vToday() : v === 'insights' ? vInsights() : v === 'pip' ? vPip() : v === 'history' ? vHistory() : vSettings();
  if (opts.anim) { app.style.animation = 'none'; void app.offsetWidth; app.style.animation = ''; }
  renderTabs();
  bindCharts(app);
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.ring .prog[data-off]', app).forEach(c => c.setAttribute('stroke-dashoffset', c.dataset.off))));
  UI.lastCurve = Date.now();
}
function go(view) {
  if (UI.view === view) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  UI.view = view; render({ anim: true }); window.scrollTo(0, 0);
}

/* ------------------------------------------------------------------ actions */
function newLog(p, ts, count = 1, tags = [], note = '') {
  return { id: uid(), ts, end: null, productId: p.id, name: p.name, mg: +p.mg, cost: pricePer(p), count, tags, note };
}
function closeActive(at) {
  if (!S.active) return null;
  const l = S.logs.find(x => x.id === S.active);
  S.active = null;
  if (!l) return null;
  l.end = clamp(at, l.ts + MIN, l.ts + 120 * MIN);
  return l;
}
function quickLog() {
  const p = defProd(); if (!p) return onboarding();
  closeActive(Date.now());
  const l = newLog(p, Date.now());
  S.logs.push(l);
  if (S.settings.trackTime) S.active = l.id;
  save(); render(); afterChange();
  const d = data(), lim = d.limit;
  const msg = lim && d.t.mg > lim ? `Logged. That's ${fmtMg(d.t.mg - lim)} mg over today's limit.` : `Logged ${p.name} · ${fmtMg(p.mg)} mg`;
  toast(msg, 'Undo', () => {
    S.logs = S.logs.filter(x => x.id !== l.id); if (S.active === l.id) S.active = null;
    save(); render();
  });
}
function takeOut() {
  const l = closeActive(Date.now());
  save(); render();
  if (l) toast(`Pouch out after ${Math.max(1, Math.round((l.end - l.ts) / MIN))} min`);
}
let lastUnlockCheck = 0;
function afterChange(silent) {
  const d = data();
  const fresh = [...d.unlocked].filter(id => !S.seenBadges.includes(id));
  const lvlUp = d.level > (S.seenLevel || 1);
  if (!fresh.length && !lvlUp) return;
  S.seenBadges = [...new Set([...S.seenBadges, ...d.unlocked])];
  const prevLevel = S.seenLevel || 1;
  S.seenLevel = Math.max(prevLevel, d.level);
  persist(); Sync.push();
  if (silent) return;
  setTimeout(() => {
    if (lvlUp) celebrateSheet('🌱', `${S.pet.name} grew to level ${d.level}!`, d.stage > stageOf(prevLevel) ? `Now a ${STAGES[d.stage - 1]}. Look at those leaves!` : 'Keep it up – the next stage is getting close.', true);
    else { const b = BADGES.find(x => x.id === fresh[0]); celebrateSheet(b.em, `Badge unlocked: ${b.name}`, badgeDesc(b) + (fresh.length > 1 ? ` (+${fresh.length - 1} more)` : '') + ' · +25 XP'); }
  }, 450);
}

/* ------------------------------------------------------------------ sheets */
function sheet(html, onMount) {
  const root = $('#sheetRoot');
  root.classList.remove('open'); root.innerHTML = '';
  root.innerHTML = `<div class="backdrop"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  $('.backdrop', root).onclick = () => closeSheet();
  const sh = $('.sheet', root);
  onMount && onMount(sh);
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('open')));
  return sh;
}
function closeSheet() {
  const root = $('#sheetRoot');
  if (!root.innerHTML) return;
  root.classList.remove('open');
  const html = root.innerHTML;
  setTimeout(() => { if (!root.classList.contains('open') && root.innerHTML === html) root.innerHTML = ''; }, 320);
}
function confirmSheet(title, body, ok = 'Confirm', danger = false) {
  return new Promise(res => {
    sheet(`<h2>${esc(title)}</h2><p class="muted" style="margin-top:-6px">${body}</p><div class="foot-btns">
      <button class="btn-primary" data-r="1" ${danger ? 'style="background:var(--bad)"' : ''}>${esc(ok)}</button><button class="btn-ghost" data-r="0">Cancel</button></div>`,
      sh => $$('[data-r]', sh).forEach(b => b.onclick = () => { closeSheet(); res(b.dataset.r === '1'); }));
  });
}
function celebrateSheet(em, title, body, withPet) {
  const d = data();
  sheet(`<div class="celebrate">${withPet ? `<div class="pet-btn">${petSVG({ mood: 'thriving', stage: d.stage })}</div>` : `<div class="em">${em}</div>`}
    <h2>${esc(title)}</h2><p>${esc(body)}</p><button class="btn-primary" data-close>Yay!</button></div>`, sh => { $('[data-close]', sh).onclick = closeSheet; });
  confetti();
}

function logSheet(existing, preset = {}) {
  if (!S.products.length) return onboarding();
  const isNew = !existing;
  const base = existing || { ts: Date.now(), productId: defProd().id, count: 1, tags: preset.tags || [], note: '', end: null };
  const st = { pid: base.productId, count: base.count, tags: new Set(base.tags || []), ts: base.ts, dur: base.end ? Math.round((base.end - base.ts) / MIN) : '', note: base.note || '', setDefault: false };
  const html = `<h2>${isNew ? 'Log a pouch' : 'Edit pouch'}</h2>
    <div class="sec"><span class="lab">Product</span><div class="chips" data-prods>${S.products.map(p => `<button data-pid="${p.id}" class="${p.id === st.pid ? 'on' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)} · ${fmtMg(p.mg)} mg</button>`).join('')}<button data-act="addprod-inline">+ New</button></div></div>
    <div class="sec" style="display:flex;align-items:center;justify-content:space-between;gap:12px"><span class="lab" style="margin:0">How many at once</span>
      <div class="stepper"><button data-step="-1" aria-label="Fewer">−</button><b data-count>${st.count}</b><button data-step="1" aria-label="More">+</button></div></div>
    <div class="sec"><span class="lab">When</span>
      ${isNew ? `<div class="chips" style="margin-bottom:10px">${[['Now', 0], ['5m ago', 5], ['15m ago', 15], ['30m ago', 30], ['1h ago', 60]].map(([l, m]) => `<button data-ago="${m}" class="${m === 0 ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
      <div class="field" style="margin:0"><input type="datetime-local" data-ts value="${toLocalInput(st.ts)}"></div></div>
    <div class="sec" data-dursec ${isNew ? 'style="display:none"' : ''}><div class="field" style="margin:0"><span>Minutes in (optional)</span><input type="number" inputmode="numeric" min="1" max="120" data-dur value="${st.dur}" placeholder="${S.settings.pouchMin}"></div></div>
    <div class="sec"><span class="lab">What was going on? (optional)</span><div class="chips" data-tags>${TAGS.map(t => `<button data-tag="${t}" class="${st.tags.has(t) ? 'on' : ''}">${t}</button>`).join('')}</div></div>
    <div class="sec"><div class="field" style="margin:0"><input data-note placeholder="Note (optional)" value="${esc(st.note)}" maxlength="80"></div></div>
    <div class="foot-btns"><button class="btn-primary" data-save>${isNew ? 'Log it' : 'Save'}</button>${isNew ? '' : `<button class="btn block danger" data-del>${ICON.trash}Delete</button>`}</div>`;
  sheet(html, sh => {
    const tsIn = $('[data-ts]', sh), durSec = $('[data-dursec]', sh);
    $$('[data-pid]', sh).forEach(b => b.onclick = () => { st.pid = b.dataset.pid; $$('[data-pid]', sh).forEach(x => x.classList.toggle('on', x === b)); });
    $$('[data-step]', sh).forEach(b => b.onclick = () => { st.count = clamp(st.count + +b.dataset.step, 1, 5); $('[data-count]', sh).textContent = st.count; });
    $$('[data-ago]', sh).forEach(b => b.onclick = () => {
      st.ts = Date.now() - +b.dataset.ago * MIN; tsIn.value = toLocalInput(st.ts);
      $$('[data-ago]', sh).forEach(x => x.classList.toggle('on', x === b));
      durSec.style.display = +b.dataset.ago > 0 || !S.settings.trackTime ? '' : 'none';
    });
    tsIn.onchange = () => { const v = new Date(tsIn.value).getTime(); if (!isNaN(v)) { st.ts = v; $$('[data-ago]', sh).forEach(x => x.classList.remove('on')); durSec.style.display = ''; } };
    $$('[data-tag]', sh).forEach(b => b.onclick = () => { const t = b.dataset.tag; st.tags.has(t) ? st.tags.delete(t) : st.tags.add(t); b.classList.toggle('on'); });
    $('[data-save]', sh).onclick = () => {
      const p = prod(st.pid), dur = +$('[data-dur]', sh).value || 0, note = $('[data-note]', sh).value.trim();
      if (st.ts > Date.now() + 5 * MIN) { toast("That's in the future 🙂"); return; }
      if (isNew) {
        const isNow = Math.abs(Date.now() - st.ts) < 2 * MIN;
        if (isNow) closeActive(Date.now());
        const l = newLog(p, st.ts, st.count, [...st.tags], note);
        if (dur) l.end = l.ts + clamp(dur, 1, 120) * MIN;
        else if (isNow && S.settings.trackTime) S.active = l.id;
        S.logs.push(l);
        toast(`Logged ${plural(st.count, 'pouch', 'pouches')} · ${fmtMg(p.mg * st.count)} mg`);
      } else {
        const l = S.logs.find(x => x.id === existing.id); if (!l) return closeSheet();
        if (l.productId !== p.id) Object.assign(l, { productId: p.id, name: p.name, mg: +p.mg, cost: pricePer(p) });
        Object.assign(l, { ts: st.ts, count: st.count, tags: [...st.tags], note });
        if (dur) { l.end = l.ts + clamp(dur, 1, 120) * MIN; if (S.active === l.id) S.active = null; }
        else if (S.active !== l.id) l.end = null;
      }
      save(); closeSheet(); render(); afterChange();
    };
    const del = $('[data-del]', sh);
    if (del) del.onclick = async () => {
      closeSheet();
      if (await confirmSheet('Delete this pouch?', `${fmtTime(existing.ts)} · ${esc(existing.name)} · ${fmtMg(existing.mg * existing.count)} mg`, 'Delete', true)) {
        S.logs = S.logs.filter(x => x.id !== existing.id); if (S.active === existing.id) S.active = null;
        save(); render();
      }
    };
  });
}

function productSheet(existing, then) {
  const isNew = !existing;
  const st = existing ? { ...existing } : { id: uid(), name: '', mg: 6, price: 6.5, perCan: 20, color: COLORS[S.products.length % COLORS.length] };
  let isDef = S.defaultProduct === st.id || !S.products.length;
  sheet(`<h2>${isNew ? 'Add a product' : 'Edit product'}</h2>
    <label class="field"><span>Name</span><input data-f="name" value="${esc(st.name)}" placeholder="e.g. Zyn Cool Mint" maxlength="30"></label>
    <div class="field-row">
      <label class="field"><span>Nicotine per pouch (mg)</span><input type="number" inputmode="decimal" step="any" data-f="mg" value="${st.mg}"></label>
      <label class="field"><span>Pouches per can</span><input type="number" inputmode="numeric" data-f="perCan" value="${st.perCan}"></label>
    </div>
    <label class="field"><span>Price per can (${esc(S.settings.currency)})</span><input type="number" inputmode="decimal" step="any" data-f="price" value="${st.price}"></label>
    <div class="sec"><span class="lab">Colour</span><div class="swatches">${COLORS.map(c => `<button data-c="${c}" style="background:${c}" class="${c === st.color ? 'on' : ''}" aria-label="Colour"></button>`).join('')}</div></div>
    <label class="form" style="display:block"><span class="row" style="border:0"><span>Use as default</span><input type="checkbox" class="switch" data-def ${isDef ? 'checked' : ''}></span></label>
    <div class="foot-btns"><button class="btn-primary" data-save>Save</button>${!isNew && S.products.length > 1 ? `<button class="btn block danger" data-del>${ICON.trash}Delete product</button>` : ''}</div>`,
  sh => {
    $$('[data-c]', sh).forEach(b => b.onclick = () => { st.color = b.dataset.c; $$('[data-c]', sh).forEach(x => x.classList.toggle('on', x === b)); });
    $('[data-save]', sh).onclick = () => {
      const f = k => $(`[data-f=${k}]`, sh).value;
      st.name = f('name').trim() || 'My pouches'; st.mg = Math.max(0, +f('mg') || 0); st.perCan = Math.max(1, Math.round(+f('perCan') || 20)); st.price = Math.max(0, +f('price') || 0);
      if (isNew) S.products.push(st); else Object.assign(S.products.find(p => p.id === st.id), st);
      if ($('[data-def]', sh).checked || S.products.length === 1) S.defaultProduct = st.id;
      save(); closeSheet(); render();
      then && setTimeout(then, 350);
    };
    const del = $('[data-del]', sh);
    if (del) del.onclick = async () => {
      closeSheet();
      if (await confirmSheet(`Delete ${st.name}?`, 'Past logs keep their numbers – it just won’t be offered any more.', 'Delete', true)) {
        S.products = S.products.filter(p => p.id !== st.id);
        if (S.defaultProduct === st.id) S.defaultProduct = S.products[0] && S.products[0].id;
        save(); render();
      }
    };
  });
}

function renameSheet() {
  sheet(`<h2>Rename your companion</h2><label class="field"><span>Name</span><input data-n value="${esc(S.pet.name)}" maxlength="16"></label>
    <div class="foot-btns"><button class="btn-primary" data-save>Save</button></div>`, sh => {
    $('[data-save]', sh).onclick = () => { S.pet.name = $('[data-n]', sh).value.trim() || 'Pip'; save(); closeSheet(); render(); };
  });
}

function aboutCurve() {
  sheet(`<h2>How the estimate works</h2>
    <p class="muted" style="margin-top:-4px">Each pouch is assumed to release about <b>${S.settings.absorb}%</b> of its nicotine into your blood while it's in (≈${S.settings.pouchMin} min unless you time it). Your body then clears nicotine with a half-life of roughly <b>2 hours</b>.</p>
    <p class="muted">Real absorption varies a lot by product, how long you keep it in, and your body – so treat this as a rough picture of peaks and dips, not a measurement. You can change the % in Settings.</p>
    <div class="foot-btns"><button class="btn-primary" data-close>Got it</button></div>`, sh => { $('[data-close]', sh).onclick = closeSheet; });
}

/* ------------------------------------------------------------------ craving mode */
function cravingMode() {
  const d = data(), total = 180e3, start = Date.now();
  let trig = null, finished = false;
  const C = 2 * Math.PI * 118;
  const el = document.createElement('div');
  el.className = 'crave';
  el.innerHTML = `<button class="x" data-c="close" aria-label="Close">${ICON.x}</button>
    <div data-live-area style="display:flex;flex-direction:column;align-items:center;width:100%;flex:1">
      <h2>Ride it out</h2><p class="lead">Urges peak and fade within a few minutes. Breathe with ${esc(S.pet.name)} until the ring fills.</p>
      <div class="breath"><div class="halo"></div>
        <svg class="cring" viewBox="0 0 250 250"><circle class="trk" cx="125" cy="125" r="118"/><circle class="prog" cx="125" cy="125" r="118" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 125 125)"/></svg>
        <div class="pet-wrap">${petSVG({ mood: 'happy', stage: d.stage })}</div></div>
      <div class="phase" data-phase>Breathe in</div><div class="timer" data-timer>3:00 left</div>
      <div class="ctip" data-tip>${pick(TIPS)}</div>
      <div class="trig"><div class="lab">What set it off?</div><div class="chips">${TAGS.slice(0, 8).map(t => `<button data-t="${t}">${t}</button>`).join('')}</div></div>
      <div class="cbtns"><button class="btn-ghost" data-c="gave">I had one</button><button class="btn-primary" data-c="beat">It passed 💪</button></div>
    </div>`;
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.add('open'));
  const phases = ['Breathe in…', 'Hold…', 'Breathe out…', 'Hold…'];
  let ph = 0;
  const phaseT = setInterval(() => { ph = (ph + 1) % 4; const p = $('[data-phase]', el); if (p) p.textContent = phases[ph]; }, 4000);
  $('[data-phase]', el).textContent = phases[0];
  const tipT = setInterval(() => { const t = $('[data-tip]', el); if (!t) return; t.style.opacity = 0; setTimeout(() => { t.textContent = pick(TIPS); t.style.opacity = 1; }, 300); }, 15000);
  const timerT = setInterval(() => {
    const left = total - (Date.now() - start);
    const prog = $('.cring .prog', el), tm = $('[data-timer]', el);
    if (prog) prog.setAttribute('stroke-dashoffset', (C * clamp(left / total, 0, 1)).toFixed(1));
    if (tm) tm.textContent = left > 0 ? `${fmtClock(left)} left` : 'You did it!';
    if (left <= 0) finish('beaten');
  }, 250);
  const cleanup = () => { clearInterval(phaseT); clearInterval(tipT); clearInterval(timerT); };
  const close = () => { cleanup(); el.classList.remove('open'); document.body.style.overflow = ''; setTimeout(() => el.remove(), 320); };
  function finish(outcome) {
    if (finished) return; finished = true; cleanup();
    S.cravings.push({ id: uid(), ts: start, outcome, trigger: trig, secs: Math.round((Date.now() - start) / 1000) });
    save();
    if (outcome === 'gave') { close(); render(); setTimeout(() => logSheet(null, { tags: trig ? [trig] : [] }), 350); return; }
    const d2 = data();
    $('[data-live-area]', el).innerHTML = `<div class="done">
      <div class="pet-btn">${petSVG({ mood: 'thriving', stage: d2.stage })}<span class="droplet">${ICON.drop}</span><span class="xp-pop" style="animation-delay:.9s">+15 XP</span></div>
      <h2>You rode it out!</h2><p>${pick(['That urge is gone and you didn’t need a pouch. Massive.', 'Every craving you beat makes the next one weaker.', `${S.pet.name} got a drink of water and feels great 💧`])}</p>
      <button class="btn-primary" data-c="close">Back to today</button></div>`;
    confetti();
    render();
    setTimeout(() => afterChange(), 600);
  }
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-t]');
    if (t) { trig = trig === t.dataset.t ? null : t.dataset.t; $$('[data-t]', el).forEach(b => b.classList.toggle('on', b.dataset.t === trig)); return; }
    const c = e.target.closest('[data-c]'); if (!c) return;
    if (c.dataset.c === 'close') close();
    else if (c.dataset.c === 'beat') finish('beaten');
    else if (c.dataset.c === 'gave') finish('gave');
  });
}

/* ------------------------------------------------------------------ onboarding */
function onboarding() {
  const st = { step: 0, name: S.user.name || '', pet: S.pet.name || 'Pip', pname: '', mg: 6, price: 6.5, perCan: 20, per: 8, mode: 'taper' };
  const el = document.createElement('div'); el.className = 'onb';
  document.body.appendChild(el);
  const draw = () => {
    const dots = `<div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i === st.step ? 'on' : ''}"></i>`).join('')}</div>`;
    const bMg = st.per * st.mg, weekCost = st.per * 7 * (st.price / Math.max(1, st.perCan));
    let body = '';
    if (st.step === 0) body = `<div class="hero-pet">${petSVG({ mood: 'thriving', stage: 1 })}</div>
      <h1>Hi! I'm your new pouch buddy.</h1><p class="lead">Log your pouches, see exactly how much nicotine you're taking, and I'll grow as you cut down. No judgement, ever.</p>
      <label class="field"><span>What should I call you?</span><input data-k="name" value="${esc(st.name)}" placeholder="Your name (optional)" maxlength="24"></label>
      <label class="field"><span>And what's my name?</span><input data-k="pet" value="${esc(st.pet)}" maxlength="16"></label>`;
    else if (st.step === 1) body = `<h1>What do you use?</h1><p class="lead">You can add more products later.</p>
      <label class="field"><span>Product name</span><input data-k="pname" value="${esc(st.pname)}" placeholder="e.g. Zyn Cool Mint" maxlength="30"></label>
      <div class="field"><span>Nicotine per pouch</span><div class="chips">${[3, 6, 10, 15].map(m => `<button data-mg="${m}" class="${st.mg === m ? 'on' : ''}">${m} mg</button>`).join('')}<input type="number" inputmode="decimal" step="any" data-k="mg" value="${st.mg}" style="width:90px;text-align:center" aria-label="Custom mg"></div></div>
      <div class="field-row"><label class="field"><span>Price per can (£)</span><input type="number" inputmode="decimal" step="any" data-k="price" value="${st.price}"></label>
      <label class="field"><span>Pouches per can</span><input type="number" inputmode="numeric" data-k="perCan" value="${st.perCan}"></label></div>
      <p class="hint">Check the can for the mg per pouch – it's usually printed on the lid or side.</p>`;
    else if (st.step === 2) body = `<h1>How many a day, usually?</h1><p class="lead">Be honest – it's just between us.</p>
      <div class="bigstep"><button data-per="-1">−</button><b>${st.per}</b><button data-per="1">+</button></div>
      <div class="center-hint">≈ ${fmtMg(bMg)} mg nicotine a day · ${S.settings.currency}${weekCost.toFixed(2)} a week</div>
      ${[['taper', '📉', 'Cut down gradually', 'Your daily limit eases down 10% each week. Slow and steady.'], ['fixed', '🎯', 'Set a daily limit', 'Pick a number and stick under it.'], ['track', '👀', 'Just track for now', 'See your real numbers first, decide later.']]
        .map(([v, em, t, s]) => `<button class="choice ${st.mode === v ? 'on' : ''}" data-mode="${v}"><span class="em">${em}</span><span><b>${t}</b><small>${s}</small></span></button>`).join('')}`;
    else body = `<div class="hero-pet">${petSVG({ mood: 'thriving', stage: 2 })}</div>
      <h1>You're all set${st.name ? ', ' + esc(st.name) : ''}!</h1>
      <p class="lead">${st.mode === 'taper' ? `This week's limit is <b>${fmtMg(bMg)} mg</b> a day, then it gently drops each week.` : st.mode === 'fixed' ? `Your daily limit is <b>${fmtMg(Math.round(bMg * .75))} mg</b> – about a quarter less than usual. Change it any time.` : 'We\'ll just watch the numbers for now.'}</p>
      <ul class="howto" style="margin-bottom:10px"><li>Tap <b style="color:inherit">Pouch in</b> each time you have one</li><li>Hit <b style="color:inherit">Craving</b> to breathe through an urge</li><li>Add me to your Home Screen for one-tap logging</li></ul>`;
    el.innerHTML = `<div class="inner"><div class="step">${dots}${body}<div class="next">
      <button class="btn-primary" data-next>${st.step === 3 ? "Let's go 🌱" : 'Next'}</button>
      ${st.step > 0 ? '<button class="btn-ghost" data-back style="margin-top:10px;background:transparent">Back</button>' : ''}</div></div></div>`;
  };
  const readInputs = () => $$('[data-k]', el).forEach(i => { st[i.dataset.k] = i.type === 'number' ? Math.max(0, +i.value || 0) : i.value.trim(); });
  el.addEventListener('click', e => {
    const t = e.target;
    const mg = t.closest('[data-mg]'), per = t.closest('[data-per]'), mode = t.closest('[data-mode]');
    if (mg) { readInputs(); st.mg = +mg.dataset.mg; draw(); }
    else if (per) { st.per = clamp(st.per + +per.dataset.per, 0, 40); draw(); }
    else if (mode) { st.mode = mode.dataset.mode; draw(); }
    else if (t.closest('[data-back]')) { readInputs(); st.step--; draw(); }
    else if (t.closest('[data-next]')) {
      readInputs();
      if (st.step < 3) { st.step++; draw(); el.scrollTo(0, 0); return; }
      const p = { id: uid(), name: st.pname || 'My pouches', mg: st.mg || 6, price: st.price, perCan: Math.max(1, Math.round(st.perCan || 20)), color: COLORS[0] };
      S.user.name = st.name; S.pet.name = st.pet || 'Pip';
      S.products = [p, ...S.products.filter(x => x.id !== p.id)]; S.defaultProduct = p.id;
      S.baseline = { pouches: st.per, mg: p.mg, price: pricePer(p) };
      const bMg = st.per * p.mg;
      S.plan = st.mode === 'taper' ? { mode: 'taper', limit: bMg, start: todayKey(), weeklyPct: 10, floor: 0 }
        : st.mode === 'fixed' ? { mode: 'fixed', limit: Math.round(bMg * .75), start: null, weeklyPct: 10, floor: 0 }
        : { mode: 'track', limit: bMg, start: null, weeklyPct: 10, floor: 0 };
      S.onboarded = true; if (!S.logs.length) S.startedAt = Date.now();
      save(); el.remove(); UI.view = 'today'; render({ anim: true });
    }
  });
  el.addEventListener('input', e => { if (e.target.dataset.k === 'mg') { st.mg = +e.target.value || 0; $$('[data-mg]', el).forEach(b => b.classList.toggle('on', +b.dataset.mg === st.mg)); } });
  draw();
}

/* ------------------------------------------------------------------ data import / export */
async function exportData() {
  const json = JSON.stringify(S, null, 1), name = `pip-backup-${todayKey()}.json`;
  try {
    const file = new File([json], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Pip backup' }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast('Backup downloaded');
}
function importData() {
  const inp = $('#importFile');
  inp.value = '';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      if (!obj || !Array.isArray(obj.logs)) throw new Error('bad');
      await restoreObj(obj);
    } catch (e) { toast("That file doesn't look like a Pip backup"); }
  };
  inp.click();
}
async function restoreObj(obj) {
  if (!await confirmSheet('Restore this backup?', `It has ${obj.logs.length} pouches logged. This replaces what's here now.`, 'Restore')) return;
  S = migrate(obj); S.onboarded = true; save(); afterChange(true); render({ anim: true }); toast('Backup restored 🌱');
}
async function copyBackup() {
  const json = JSON.stringify(S);
  try { await navigator.clipboard.writeText(json); toast('Backup copied – paste it somewhere safe'); }
  catch (e) {
    sheet(`<h2>Copy your backup</h2><p class="muted" style="margin-top:-6px">Your phone blocked automatic copying. Press and hold in the box, Select All, then Copy.</p><label class="field"><textarea data-t rows="6" readonly>${esc(json)}</textarea></label><div class="foot-btns"><button class="btn-primary" data-close>Done</button></div>`,
      sh => { $('[data-close]', sh).onclick = closeSheet; $('[data-t]', sh).onfocus = ev => ev.target.select(); });
  }
}
function pasteSheet() {
  sheet(`<h2>Restore from pasted text</h2><label class="field"><span>Paste your backup here</span><textarea data-t rows="6" placeholder="{ ... }"></textarea></label><div class="foot-btns"><button class="btn-primary" data-save>Restore</button></div>`, sh => {
    $('[data-save]', sh).onclick = async () => {
      let obj; try { obj = JSON.parse($('[data-t]', sh).value); if (!obj || !Array.isArray(obj.logs)) throw new Error('bad'); } catch (e) { toast("That doesn't look like a Pip backup"); return; }
      closeSheet(); await restoreObj(obj);
    };
  });
}
async function resetAll() {
  if (!await confirmSheet('Erase everything?', 'All pouches, cravings, badges and settings on this phone will be deleted. Export a backup first if you might want them.', 'Erase', true)) return;
  S = defaults(); S.updatedAt = Date.now(); persist(); bump(); Sync.push(true, true);
  UI.view = 'today'; render(); onboarding();
}

/* ------------------------------------------------------------------ toast & confetti */
let toastT;
function toast(msg, actionLabel, onAction) {
  const root = $('#toastRoot');
  clearTimeout(toastT);
  root.innerHTML = `<div class="toast" role="status"><span>${esc(msg)}</span>${actionLabel ? `<button>${esc(actionLabel)}</button>` : ''}</div>`;
  const t = $('.toast', root);
  if (actionLabel) $('button', t).onclick = () => { onAction(); t.classList.add('out'); setTimeout(() => t.remove(), 250); };
  toastT = setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 250); }, actionLabel ? 5000 : 2600);
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#3DD68C', '#FFD25C', '#FF8FAB', '#7CC4FF', '#B794F6', '#FF9D5C'];
  let h = '';
  for (let i = 0; i < 46; i++) h += `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;--d:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--delay:${(Math.random() * .3).toFixed(2)}s"></i>`;
  box.innerHTML = h; document.body.appendChild(box); setTimeout(() => box.remove(), 3400);
}

/* ------------------------------------------------------------------ sync with your own server (optional) */
const inClaude = () => !!(window.claude && typeof window.claude.use === 'function');
const Sync = {
  enabled: false, mode: '', last: 0, t: null, ref: null, busy: false, dirty: false, err: '',
  async init() {
    if (location.protocol === 'file:') return;
    if (inClaude()) return this.initDb();
    return this.initServer();
  },
  /* Inside Claude: keep a private copy in the artifact's own storage */
  async initDb() {
    try {
      if (!this.ref) {
        const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
        const id = user && await user.id();
        if (!db || !id) return;
        this.ref = db.doc('data/users/' + id + '/pip');
      }
      let snap;
      for (let i = 0; i < 4; i++) {
        snap = await this.ref.get();
        if (!snap.metadata.fromCache) break;
        await new Promise(r => setTimeout(r, 1500));
      }
      if (snap.metadata.fromCache) return; // couldn't confirm what's stored – don't overwrite anything
      this.mode = 'db'; this.enabled = true;
      this.adopt(snap.exists ? snap.data() : null);
    } catch (e) { /* storage unavailable – stays on this device */ }
  },
  /* Self-hosted: the bundled server.js */
  async initServer() {
    try {
      const r = await fetch('api/data', { cache: 'no-store' });
      const ct = r.headers.get('content-type') || '';
      if (r.status === 204) { this.mode = 'server'; this.enabled = true; if (S.onboarded) this.push(true); return; }
      if (!r.ok || !ct.includes('application/json')) return;
      const remote = await r.json();
      this.mode = 'server'; this.enabled = true;
      this.adopt(remote);
    } catch (e) { /* no server – that's fine */ }
  },
  adopt(remote) {
    this.last = Date.now();
    if (remote && remote.v && (remote.updatedAt || 0) > (S.updatedAt || 0)) {
      S = migrate(JSON.parse(JSON.stringify(remote))); persist(); bump(); afterChange(true);
      $$('.onb').forEach(x => x.remove());
      if (S.onboarded) render(); else onboarding();
    } else if ((S.updatedAt || 0) > ((remote && remote.updatedAt) || 0) || (!remote && S.onboarded)) this.push(true);
    if (UI.view === 'settings') render();
  },
  push(now, force) {
    if (!this.enabled || (!S.onboarded && !force)) return;
    clearTimeout(this.t);
    this.t = setTimeout(() => this.flush(), now ? 0 : 800);
  },
  async flush() {
    if (this.busy) { this.dirty = true; return; }
    this.busy = true;
    try {
      if (this.mode === 'db') await this.ref.set(JSON.parse(JSON.stringify(S)));
      else { const r = await fetch('api/data', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(S) }); if (!r.ok) throw new Error('save'); }
      this.last = Date.now(); this.err = '';
    } catch (e) { this.err = (e && e.code) || 'offline'; }
    this.busy = false;
    if (this.dirty) { this.dirty = false; this.push(); }
  },
};

/* ------------------------------------------------------------------ events */
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]');
  if (!a || a.closest('.crave') || a.closest('.onb')) return;
  const id = a.dataset.id;
  switch (a.dataset.act) {
    case 'log': quickLog(); break;
    case 'logsheet': logSheet(null); break;
    case 'addpast': logSheet(null); break;
    case 'editlog': { const l = S.logs.find(x => x.id === id); if (l) logSheet(l); break; }
    case 'delcrave':
      confirmSheet('Remove this craving?', 'It will be taken off your history and XP.', 'Remove', true).then(ok => { if (ok) { S.cravings = S.cravings.filter(c => c.id !== id); save(); render(); } });
      break;
    case 'out': takeOut(); break;
    case 'crave': cravingMode(); break;
    case 'poke': pokePet(a); break;
    case 'range': UI.range = +a.dataset.n; render(); break;
    case 'more': UI.histDays += 21; render(); break;
    case 'rename': renameSheet(); break;
    case 'addprod': productSheet(null); break;
    case 'addprod-inline': closeSheet(); setTimeout(() => productSheet(null, () => logSheet(null)), 330); break;
    case 'editprod': productSheet(S.products.find(p => p.id === id)); break;
    case 'about-curve': aboutCurve(); break;
    case 'export': exportData(); break;
    case 'copy': copyBackup(); break;
    case 'paste': pasteSheet(); break;
    case 'import': importData(); break;
    case 'reset': resetAll(); break;
    case 'seg': {
      setPath(a.dataset.path, a.dataset.val);
      if (a.dataset.path === 'plan.mode' && a.dataset.val === 'taper' && !S.plan.start) S.plan.start = todayKey();
      save(); render(); break;
    }
  }
});
function setPath(path, val) {
  const parts = path.split('.'); let o = S;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
  o[parts[parts.length - 1]] = val;
}
document.addEventListener('change', e => {
  const el = e.target.closest('[data-set]'); if (!el || el.closest('.sheet')) return;
  let v = el.type === 'checkbox' ? el.checked : el.value;
  if (el.hasAttribute('data-num')) { v = Math.max(0, parseFloat(v)); if (isNaN(v)) return; }
  if (el.dataset.set === 'plan.weeklyPct') v = clamp(v, 0, 90);
  if (el.dataset.set === 'settings.absorb') v = clamp(v, 1, 100);
  if (el.dataset.set === 'pet.name' && !String(v).trim()) v = 'Pip';
  setPath(el.dataset.set, typeof v === 'string' ? v.trim() : v);
  save();
  if (el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'date') render();
  else { const pv = $('[data-planpreview]'); if (pv) pv.innerHTML = planPreview(); if (el.dataset.set === 'pet.name') renderTabs(); }
});

/* live updates every second, light re-render every few minutes */
function tick() {
  const now = Date.now();
  if (S.active) {
    const l = S.logs.find(x => x.id === S.active);
    if (!l) S.active = null;
    else if (now - l.ts > 120 * MIN) { l.end = l.ts + (+S.settings.pouchMin || 30) * MIN; S.active = null; save(); render(); return; }
  }
  const tk = todayKey();
  if (UI.lastDay && tk !== UI.lastDay) { UI.lastDay = tk; render(); afterChange(); return; }
  UI.lastDay = tk;
  if (UI.view !== 'today' || document.hidden) return;
  if ($('#sheetRoot').innerHTML || $('.crave') || $('.onb')) return;
  const d = data();
  const since = sinceLastNow(d);
  $$('[data-live=since]').forEach(el => { el.textContent = since == null ? '–' : S.active ? 'In now' : fmtDur(since); });
  const act = S.active && S.logs.find(l => l.id === S.active);
  if (act) $$('[data-live=active]').forEach(el => { el.textContent = fmtClock(now - act.ts); });
  if (now - UI.lastCurve > 60e3) {
    UI.lastCurve = now;
    $$('[data-live=body]').forEach(el => { el.textContent = fmtMg(bodyAt(now)) + ' mg'; });
    const box = $('[data-curve]'); if (box) { box.innerHTML = curveChart(); bindCharts(box); }
  }
}

document.addEventListener('visibilitychange', () => { if (!document.hidden) { Sync.init(); render(); } });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ------------------------------------------------------------------ boot */
(function boot() {
  applyTheme();
  UI.lastDay = todayKey();
  render({ anim: true });
  if (!S.onboarded) onboarding();
  setInterval(tick, 1000);
  Sync.init();
  try {
    if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  } catch (e) { /* not allowed here */ }
})();
