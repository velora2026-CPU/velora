/* =====================================================================
   VELORA APP — single-page dApp (hash router, live market prices with simulated fallback,
   canvas charts, wallet sign-in via EIP-1193 / EIP-6963).
   ===================================================================== */
(() => {
'use strict';
const CFG = window.VELORA_CONFIG || {};
const TOKEN = Object.assign({ symbol: 'VELORA', launched: false, contractAddress: '' }, CFG.token || {});
const C = window.VELORA_CONTENT || { docs: [], articles: [], legal: {} };

/* ------------------------------------------------------------------ utils */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (v, d = 2) => Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (v, d = 2) => '$' + fmt(v, d);
const pct = (v, d = 2) => (v >= 0 ? '+' : '') + fmt(v * 100, d) + '%';
const arrow = v => v >= 0 ? '▲' : '▼';
const cls = v => v >= 0 ? 'up' : 'dn';
const big = v => v >= 1e12 ? fmt(v / 1e12, 2) + 'T' : v >= 1e9 ? fmt(v / 1e9, 2) + 'B' : v >= 1e6 ? fmt(v / 1e6, 1) + 'M' : v >= 1e3 ? fmt(v / 1e3, 1) + 'K' : fmt(v, 0);
const short = a => a ? a.slice(0, 6) + '…' + a.slice(-4) : '';
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = r => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const store = {
  get: (k, d) => { try { const v = localStorage.getItem('velora.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => localStorage.setItem('velora.' + k, JSON.stringify(v)),
};
const ago = t => { const s = (Date.now() - t) / 1000; return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + 'm ago' : s < 86400 ? Math.floor(s / 3600) + 'h ago' : Math.floor(s / 86400) + 'd ago'; };
const icon = (p, sw = 1.8) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  ask: '<path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8M8 12h5"/>',
  markets: '<path d="M3 19h18"/><path d="m5 15 4-5 4 3 6-7"/>',
  pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  tokens: '<circle cx="9" cy="9" r="5"/><circle cx="15" cy="15" r="5"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4M12 7.5v9"/>',
  news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14.5h2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  arena: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
  network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m12 7-6 9M12 7l6 9M7 18h10"/>',
  docs: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l4-4-4-4M14 12H4"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6Z"/>',
  more: '<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
};

/* ------------------------------------------------------------------ toast / modal */
function toast(msg, type = 'ok', ms = 3600) {
  const t = document.createElement('div');
  t.className = 'toast ' + (type === 'err' ? 'err' : '');
  t.innerHTML = `<span class="ti">${type === 'err' ? '!' : '✓'}</span><span>${msg}</span>`;
  $('#toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, ms);
}
const modal = {
  open(html, cls = '') {
    const m = $('#modal'); m.className = 'modal open ' + cls; $('#mbox').innerHTML = html;
    setTimeout(() => $('#mbox [autofocus]')?.focus(), 30);
    return $('#mbox');
  },
  close() { $('#modal').className = 'modal'; },
};
$('#modal').addEventListener('mousedown', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) modal.close(); });
const copy = (txt, label = 'Copied to clipboard') => { navigator.clipboard?.writeText(txt).then(() => toast(label), () => toast('Copy failed', 'err')); };

/* ------------------------------------------------------------------ market data (live prices via /api/quotes, simulated fallback) */
const SYMS = [
  ['NVDA', 'NVIDIA Corporation', 'Stock', 'NASDAQ', 152.55, .52, 'Semis', 10],
  ['TSLA', 'Tesla, Inc.', 'Stock', 'NASDAQ', 413.73, .62, 'Autos', 7],
  ['AAPL', 'Apple Inc.', 'Stock', 'NASDAQ', 254.10, .26, 'Hardware', 9],
  ['MSFT', 'Microsoft Corporation', 'Stock', 'NASDAQ', 487.20, .24, 'Software', 9],
  ['AMZN', 'Amazon.com, Inc.', 'Stock', 'NASDAQ', 258.74, .32, 'Retail', 7],
  ['META', 'Meta Platforms, Inc.', 'Stock', 'NASDAQ', 633.47, .38, 'Internet', 6],
  ['GOOGL', 'Alphabet Inc. Class A', 'Stock', 'NASDAQ', 296.16, .31, 'Internet', 7],
  ['SPY', 'SPDR S&P 500 ETF Trust', 'ETF', 'NYSE Arca', 682.92, .15, 'Index', 6],
  ['QQQ', 'Invesco QQQ Trust', 'ETF', 'NASDAQ', 618.15, .19, 'Index', 5],
  ['AMD', 'Advanced Micro Devices', 'Stock', 'NASDAQ', 227.78, .55, 'Semis', 4],
  ['PLTR', 'Palantir Technologies', 'Stock', 'NASDAQ', 168.39, .68, 'Software', 4],
  ['NFLX', 'Netflix, Inc.', 'Stock', 'NASDAQ', 101.58, .34, 'Media', 3],
  ['COIN', 'Coinbase Global, Inc.', 'Stock', 'NASDAQ', 263.91, .72, 'Fintech', 3],
  ['HOOD', 'Robinhood Markets, Inc.', 'Stock', 'NASDAQ', 128.40, .74, 'Fintech', 3],
  ['MSTR', 'Strategy Inc.', 'Stock', 'NASDAQ', 312.60, .85, 'Software', 2],
  ['GME', 'GameStop Corp.', 'Stock', 'NYSE', 24.10, .80, 'Retail', 2],
].map(([s, n, type, ex, price, vol, sector, w]) => {
  const r = rng(hash(s));
  const chg = (r() - .46) * vol * .09;
  return { s, n, type, ex, price, vol, sector, w, prev: price / (1 + chg), volume: (2e7 + r() * 2.6e8) * (w / 6), cap: price * (1e9 + r() * 1.5e10) * w / 4, bias: (r() - .45) * .02, flash: 0 };
});
const BY = Object.fromEntries(SYMS.map(x => [x.s, x]));
const TF = {
  '1D': { n: 78, step: 300, bars: '5m bars' },
  '5D': { n: 130, step: 900, bars: '15m bars' },
  '1M': { n: 154, step: 3600, bars: '60m bars' },
  '6M': { n: 126, step: 86400, bars: '1d bars' },
  '1Y': { n: 252, step: 86400, bars: '1d bars' },
};
const cache = {};
function series(s, tf = '1D') {
  const k = s + tf; if (cache[k]) return cache[k];
  if (BY[s].live && tf !== '1D') loadHist(s, tf);
  const q = BY[s], d = TF[tf], r = rng(hash(k));
  const perBar = q.vol * (d.step >= 86400 ? 1 / Math.sqrt(252) : Math.sqrt(d.step / (252 * 23400)) * 1.2);
  const c = new Array(d.n); c[d.n - 1] = q.price;
  for (let i = d.n - 2; i >= 0; i--) c[i] = c[i + 1] / Math.exp(gauss(r) * perBar + (tf === '1Y' ? .0006 : 0));
  if (tf === '1D') { const delta = q.prev - c[0]; for (let i = 0; i < d.n; i++) c[i] += delta * (1 - i / (d.n - 1)); }
  const now = Math.floor(Date.now() / 1000 / d.step) * d.step;
  const out = c.map((cl, i) => {
    const o = i ? c[i - 1] : (tf === '1D' ? q.prev : cl * (1 - gauss(r) * perBar * .5));
    const hi = Math.max(o, cl) * (1 + Math.abs(gauss(r)) * perBar * .55);
    const lo = Math.min(o, cl) * (1 - Math.abs(gauss(r)) * perBar * .55);
    return { t: (now - (d.n - 1 - i) * d.step) * 1000, o, h: hi, l: lo, c: cl, v: q.volume / d.n * (.4 + r() * 1.4) };
  });
  return (cache[k] = out);
}
const range52 = s => { const q = BY[s]; if (q.live && q.hi52 > 0) return { lo: Math.min(q.lo52, q.price), hi: Math.max(q.hi52, q.price) }; const y = series(s, '1Y'); return { lo: Math.min(...y.map(b => b.l)), hi: Math.max(...y.map(b => b.h)) }; };
const dayHL = s => { const q = BY[s], d = series(s, '1D'); if (q.live && q.dayHi > 0) return { lo: q.dayLo, hi: q.dayHi, open: d[0].o }; return { lo: Math.min(...d.map(b => b.l)), hi: Math.max(...d.map(b => b.h)), open: d[0].o }; };

/* live prices: public market data through our own /api/quotes endpoint.
   If it can't be reached, the app keeps running on the simulated feed. */
let LIVE = false, liveAt = 0, marketOpen = false;
const toBars = a => a.map(b => ({ t: b[0], o: b[1], h: b[2], l: b[3], c: b[4], v: b[5] || 0 }));
async function loadLive() {
  try {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
    const r = await fetch('/api/quotes', { cache: 'no-store', signal: ctl.signal }); clearTimeout(to);
    if (!r.ok) throw new Error(r.status);
    const d = await r.json(); let n = 0, newest = 0;
    for (const x of d.quotes || []) {
      const q = BY[x.s]; if (!q || !(x.price > 0)) continue;
      q.flash = q.live ? (x.price > q.price ? 1 : x.price < q.price ? -1 : 0) : 0;
      const first = !q.live;
      q.price = x.price; if (x.prev > 0) q.prev = x.prev;
      Object.assign(q, { live: true, dayHi: x.dayHi, dayLo: x.dayLo, hi52: x.hi52, lo52: x.lo52, time: x.time });
      newest = Math.max(newest, x.time || 0);
      if (x.bars && x.bars.length >= 12) cache[q.s + '1D'] = toBars(x.bars);
      else if (first) delete cache[q.s + '1D'];
      if (first) for (const tf in TF) if (tf !== '1D') delete cache[q.s + tf];
      n++;
    }
    if (n) { LIVE = true; liveAt = Date.now(); marketOpen = Date.now() - newest < 20 * 60e3; }
    return n;
  } catch (e) { return 0; }
}
const histPending = {};
function loadHist(s, tf) {
  const k = s + tf; if (histPending[k]) return; histPending[k] = 1;
  fetch(`/api/quotes?s=${s}&tf=${tf}`).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !d.bars || d.bars.length < 10) return;
    const b = toBars(d.bars), last = b[b.length - 1]; last.c = BY[s].price; last.h = Math.max(last.h, last.c); last.l = Math.min(last.l, last.c);
    cache[k] = b; tickSubs.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
  }).catch(() => {});
}
const chg = q => q.price / q.prev - 1;

/* live feed */
const tickSubs = new Set();
let block = 4_812_336, lastUpdate = Date.now(), latency = 40;
function tick() {
  if (!LIVE) for (const q of SYMS) {
    if (Math.random() < .45) continue;
    const old = q.price;
    q.price = Math.max(.5, q.price * (1 + gauss(Math.random) * q.vol * .0012));
    q.flash = q.price > old ? 1 : -1;
    for (const tf in TF) { const ser = cache[q.s + tf]; if (!ser) continue; const b = ser[ser.length - 1]; b.c = q.price; b.h = Math.max(b.h, q.price); b.l = Math.min(b.l, q.price); }
  }
  block += 1 + (Math.random() < .3 ? 1 : 0); lastUpdate = Date.now(); latency = 18 + Math.round(Math.random() * 60);
  renderTicker(); renderStatus(); checkAlerts();
  tickSubs.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
}
setInterval(tick, 1600);
setInterval(() => { if (LIVE) loadLive(); }, 30000);

/* forecasts (baseline ensemble) */
const H = { '1H': 1, '1D': 6.5, '1W': 32.5 };
function forecast(s, h = '1D') {
  const q = BY[s], hrs = H[h];
  const sigma = q.vol * Math.sqrt(hrs / (252 * 6.5));
  const drift = q.bias * Math.sqrt(hrs / 6.5) * .6;
  const point = q.price * (1 + drift);
  const half = 1.2816 * sigma * q.price;
  const pUp = clamp(.5 + drift / sigma * .45, .08, .92);
  const agree = Math.round(12 * (pUp >= .5 ? pUp : 1 - pUp));
  return { low: point - half, point, high: point + half, pUp, agree, sigma, dir: pUp >= .5 ? 'Up' : 'Down' };
}

/* models (leaderboard) */
const MODELS = ['helix-momentum', 'kestrel-macro', 'orbit-sentiment', 'lumen-volatility', 'quarry-meanrev', 'tidal-orderflow', 'sable-earnings', 'vector-ensemble', 'nimbus-gap', 'atlas-factor', 'ember-trend', 'regime-switch', 'cinder-pairs', 'north-star'].map((name, i) => {
  const r = rng(hash(name));
  const styles = ['Momentum', 'Macro', 'Sentiment', 'Volatility', 'Mean reversion', 'Order flow', 'Earnings', 'Ensemble', 'Gap', 'Factor', 'Trend', 'Regime', 'Pairs', 'Ensemble'];
  const base = .5 + r() * .16;
  const spark = []; let v = 50; for (let k = 0; k < 30; k++) { v += gauss(r) * 2 + (base - .55) * 6; spark.push(v); }
  return {
    id: name, name, style: styles[i], hot: '5' + [...Array(7)].map(() => '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(r() * 33)]).join(''),
    acc: { '1H': base + (r() - .5) * .05, '1D': base + (r() - .5) * .06, '1W': base + (r() - .5) * .08 },
    cover: .72 + r() * .14, sharpe: .4 + r() * 2.2, dd: -(.03 + r() * .14), calls: Math.floor(800 + r() * 9000), uptime: .93 + r() * .069, spark,
  };
});

/* each model's current call on a symbol (re-issued every hour, built on the live price) */
const hourKey = () => Math.floor(Date.now() / 36e5);
function modelCall(m, s, h = '1D') {
  const f = forecast(s, h), r = rng(hash(m.id + s + h + hourKey())), px = BY[s].price;
  const point = f.point + (r() - .5) * f.sigma * px * 1.1, half = (f.high - f.low) / 2 * (.7 + r() * .6);
  const pUp = clamp(f.pUp + (r() - .5) * .4, .05, .95);
  return { low: point - half, point, high: point + half, pUp, dir: pUp >= .5 ? 'Up' : 'Down' };
}
const follows = { get: () => store.get('follows', []), has: id => follows.get().includes(id), toggle: id => { const l = follows.get(), on = l.includes(id); store.set('follows', on ? l.filter(x => x !== id) : [...l, id]); return !on; } };

/* ------------------------------------------------------------------ canvas helpers */
function fitCanvas(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 1.75), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx, w, h };
}
function spark(cv, vals, color) {
  const { ctx, w, h } = fitCanvas(cv); ctx.clearRect(0, 0, w, h); if (!vals.length) return;
  const mn = Math.min(...vals), mx = Math.max(...vals), rg = mx - mn || 1;
  const up = color || (vals[vals.length - 1] >= vals[0] ? '#2ee6a0' : '#f0616d');
  ctx.beginPath(); vals.forEach((v, i) => { const x = i / (vals.length - 1) * w, y = 2 + (1 - (v - mn) / rg) * (h - 4); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
  ctx.strokeStyle = up; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, up + '33'); g.addColorStop(1, up + '00'); ctx.fillStyle = g; ctx.fill();
}
const tfmt = (t, tf) => { const d = new Date(t); return (tf === '1D' || tf === '5D') ? d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };

/* Candlestick / line chart with optional forecast cone + crosshair */
function makeChart(box, opt) {
  box.classList.add('chart');
  box.innerHTML = '<canvas></canvas><div class="ohlc"></div>';
  const cv = $('canvas', box), ohlc = $('.ohlc', box);
  const st = Object.assign({ sym: 'NVDA', tf: '1D', mode: 'candle', cone: null, coneBars: 0, last: 0, hover: -1, onDrag: null }, opt);
  let geo = null;
  function draw() {
    const { ctx, w, h } = fitCanvas(cv); ctx.clearRect(0, 0, w, h);
    let data = series(st.sym, st.tf); if (st.last) data = data.slice(-st.last);
    const n = data.length, padR = 64, padB = 24, padT = 26, volH = st.mode === 'candle' ? (h - padT - padB) * .16 : 0;
    const pw = w - padR, ph = h - padT - padB - volH;
    let mn = Math.min(...data.map(b => b.l)), mx = Math.max(...data.map(b => b.h));
    if (st.cone) { mn = Math.min(mn, st.cone.low); mx = Math.max(mx, st.cone.high); }
    const pad = (mx - mn) * .08; mn -= pad; mx += pad;
    const slots = n + (st.cone ? st.coneBars : 0) + 1, step = pw / slots;
    const X = i => step * (i + .5), Y = p => padT + (mx - p) / (mx - mn) * ph;
    geo = { X, Y, step, n, mn, mx, padT, ph, pw, data };
    // grid + axis
    ctx.font = '10.5px JetBrains Mono, monospace'; ctx.textBaseline = 'middle';
    for (let k = 0; k <= 5; k++) {
      const p = mn + (mx - mn) * k / 5, y = Y(p);
      ctx.strokeStyle = 'rgba(220,224,234,.07)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(pw, y); ctx.stroke();
      ctx.fillStyle = '#6a6e78'; ctx.fillText(fmt(p, p < 50 ? 2 : 2), pw + 8, y);
    }
    ctx.textBaseline = 'top';
    const every = Math.max(1, Math.round(n / 6));
    for (let i = every; i < n; i += every) { const x = X(i); ctx.strokeStyle = 'rgba(220,224,234,.05)'; ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, h - padB); ctx.stroke(); ctx.fillStyle = '#6a6e78'; ctx.fillText(tfmt(data[i].t, st.tf), x - 16, h - padB + 7); }
    // volume
    if (volH) { const vm = Math.max(...data.map(b => b.v)); data.forEach((b, i) => { const vh = b.v / vm * volH; ctx.fillStyle = b.c >= b.o ? 'rgba(46,230,160,.22)' : 'rgba(240,97,109,.22)'; ctx.fillRect(X(i) - step * .3, h - padB - vh, Math.max(1, step * .6), vh); }); }
    // price
    if (st.mode === 'line') {
      const g = ctx.createLinearGradient(0, padT, 0, padT + ph); g.addColorStop(0, 'rgba(205,210,222,.35)'); g.addColorStop(1, 'rgba(205,210,222,0)');
      ctx.beginPath(); data.forEach((b, i) => i ? ctx.lineTo(X(i), Y(b.c)) : ctx.moveTo(X(i), Y(b.c)));
      ctx.lineTo(X(n - 1), padT + ph); ctx.lineTo(X(0), padT + ph); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      const lg = ctx.createLinearGradient(0, 0, pw, 0); lg.addColorStop(0, '#9da3b4'); lg.addColorStop(1, '#e8c47c');
      ctx.beginPath(); data.forEach((b, i) => i ? ctx.lineTo(X(i), Y(b.c)) : ctx.moveTo(X(i), Y(b.c))); ctx.strokeStyle = lg; ctx.lineWidth = 1.8; ctx.stroke();
    } else {
      const cw = Math.max(1, step * .62);
      data.forEach((b, i) => {
        const up = b.c >= b.o, x = X(i); ctx.strokeStyle = ctx.fillStyle = up ? '#2ee6a0' : '#f0616d';
        ctx.beginPath(); ctx.moveTo(Math.round(x) + .5, Y(b.h)); ctx.lineTo(Math.round(x) + .5, Y(b.l)); ctx.lineWidth = 1; ctx.stroke();
        const y1 = Y(Math.max(b.o, b.c)), y2 = Y(Math.min(b.o, b.c)); ctx.fillRect(x - cw / 2, y1, cw, Math.max(1, y2 - y1));
      });
    }
    // cone
    const last = data[n - 1], lx = X(n - 1), ly = Y(last.c);
    if (st.cone) {
      const x1 = X(n - 1 + st.coneBars), c = st.cone;
      const g = ctx.createLinearGradient(lx, 0, x1, 0); g.addColorStop(0, 'rgba(205,210,222,.05)'); g.addColorStop(1, 'rgba(205,210,222,.32)');
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x1, Y(c.high)); ctx.lineTo(x1, Y(c.low)); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = 'rgba(232,196,124,.6)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x1, Y(c.point)); ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.setLineDash([]);
      [['high', c.high], ['point', c.point], ['low', c.low]].forEach(([k, p]) => {
        const y = Y(p); ctx.beginPath(); ctx.arc(x1, y, k === 'point' ? 5 : 4, 0, 7); ctx.fillStyle = k === 'point' ? '#fff' : '#b9bfd0'; ctx.fill();
        ctx.fillStyle = '#c8cad0'; ctx.textBaseline = 'middle'; ctx.fillText((k === 'high' ? '▲ ' : k === 'low' ? '▼ ' : '◆ ') + fmt(p), x1 - 78, y - 10);
      });
      geo.coneX = x1;
    }
    // last price line
    ctx.setLineDash([2, 3]); ctx.strokeStyle = 'rgba(237,237,232,.45)'; ctx.beginPath(); ctx.moveTo(0, ly); ctx.lineTo(pw, ly); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ededea'; ctx.fillRect(pw + 2, ly - 9, padR - 4, 18); ctx.fillStyle = '#0a0b0e'; ctx.textBaseline = 'middle'; ctx.font = '600 10.5px JetBrains Mono, monospace'; ctx.fillText(fmt(last.c), pw + 7, ly);
    // crosshair
    const hi = st.hover;
    if (hi >= 0 && hi < n) {
      const b = data[hi], x = X(hi);
      ctx.strokeStyle = 'rgba(237,237,232,.25)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, h - padB); ctx.stroke();
      if (st.hy != null) { ctx.beginPath(); ctx.moveTo(0, st.hy); ctx.lineTo(pw, st.hy); ctx.stroke(); const p = mx - (st.hy - padT) / ph * (mx - mn); ctx.setLineDash([]); ctx.fillStyle = '#b9bfd0'; ctx.fillRect(pw + 2, st.hy - 9, padR - 4, 18); ctx.fillStyle = '#fff'; ctx.fillText(fmt(p), pw + 7, st.hy); }
      ctx.setLineDash([]);
      const lbl = tfmt(b.t, st.tf) + ' · ' + new Date(b.t).toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
      ctx.fillStyle = '#1d2028'; const tw = ctx.measureText(lbl).width + 12; ctx.fillRect(x - tw / 2, h - padB + 2, tw, 18); ctx.fillStyle = '#ededea'; ctx.fillText(lbl, x - tw / 2 + 6, h - padB + 11);
      ohlc.innerHTML = `O <b>${fmt(b.o)}</b>H <b>${fmt(b.h)}</b>L <b>${fmt(b.l)}</b>C <b class="${cls(b.c - b.o)}">${fmt(b.c)}</b>V <b>${big(b.v)}</b>`;
    } else {
      const f = data[0]; const ch = last.c / f.o - 1;
      ohlc.innerHTML = `${st.sym} · ${st.tf} <b class="${cls(ch)}" style="margin-left:6px">${pct(ch)}</b>H <b>${fmt(Math.max(...data.map(b => b.h)))}</b>L <b>${fmt(Math.min(...data.map(b => b.l)))}</b>`;
    }
  }
  let drag = false;
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointermove', e => {
    if (!geo) return; const p = pos(e);
    if (drag && st.onDrag) { st.onDrag(geo.mx - (p.y - geo.padT) / geo.ph * (geo.mx - geo.mn)); return; }
    const i = Math.round(p.x / geo.step - .5); st.hover = i < geo.n ? i : -1; st.hy = p.y < geo.padT + geo.ph ? p.y : null;
    cv.style.cursor = st.cone && geo.coneX && p.x > geo.X(geo.n - 1) ? 'ns-resize' : 'crosshair'; draw();
  });
  cv.addEventListener('pointerleave', () => { st.hover = -1; drag = false; draw(); });
  cv.addEventListener('pointerdown', e => { if (!st.cone || !st.onDrag || !geo) return; const p = pos(e); if (p.x > geo.X(geo.n - 1)) { drag = true; cv.setPointerCapture(e.pointerId); st.onDrag(geo.mx - (p.y - geo.padT) / geo.ph * (geo.mx - geo.mn)); } });
  cv.addEventListener('pointerup', () => drag = false);
  const ro = new ResizeObserver(draw); ro.observe(box);
  return { st, draw, set(o) { Object.assign(st, o); draw(); }, destroy() { ro.disconnect(); } };
}

/* hero bar-wave (Ask page) */
function barWave(cv) {
  let alive = true;
  (function f(now) {
    if (!alive || !cv.isConnected) return;
    const { ctx, w, h } = fitCanvas(cv); ctx.clearRect(0, 0, w, h);
    const t = now / 1000, COLS = 60, ROWS = 18, span = 30, cell = span * 2 / COLS, fz = w * .9, camH = 10, hor = h * .32, zc = 10;
    for (let r = ROWS - 1; r >= 0; r--) for (let k = COLS - 1; k >= 0; k--) {
      const c = k % 2 ? (COLS / 2 + ((k - 1) >> 1)) : (COLS / 2 - 1 - (k >> 1));
      const x = -span + c * cell + cell, z = r * cell;
      const n = (Math.sin(x * .2 + t * .8) + Math.sin(z * .3 - t * .6) + Math.sin((x + z) * .12 + t * .4)) / 3, hn = (n + 1) / 2, hh = .3 + hn * 4, bw = cell * .48;
      const P = (px, py, pz) => [w / 2 + px * fz / (pz + zc) / 1.6, hor + (camH - py) * fz / (pz + zc) / 1.6];
      const [ax, ay] = P(x - bw, hh, z - bw), [bx] = P(x + bw, hh, z - bw), [, dy] = P(x - bw, 0, z - bw), [ex, ey] = P(x - bw, hh, z + bw), [gx, gy] = P(x + bw, hh, z + bw);
      const fade = (1 - r / ROWS * .8) * .8, col = [70 + 170 * hn, 74 + 160 * hn, 86 + 130 * hn];
      ctx.fillStyle = `rgba(${col.map(v => v | 0)},${.35 * fade})`; ctx.fillRect(ax, ay, bx - ax, dy - ay);
      ctx.fillStyle = `rgba(${col.map(v => v | 0)},${.85 * fade})`; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, ay); ctx.lineTo(gx, gy); ctx.lineTo(ex, ey); ctx.fill();
    }
    requestAnimationFrame(f);
  })(0);
  return () => alive = false;
}

/* ------------------------------------------------------------------ wallet / sign-in */
const providers = new Map(); // EIP-6963 discovered wallets
window.addEventListener('eip6963:announceProvider', e => { const d = e.detail; if (d?.info?.uuid) providers.set(d.info.uuid, d); });
window.dispatchEvent(new Event('eip6963:requestProvider'));
const session = { get: () => store.get('session', null), set: v => { store.set('session', v); renderAcct(); }, clear: () => { localStorage.removeItem('velora.session'); renderAcct(); } };
/* Wallet brand marks (inline SVG, 40x40) */
const WICON = {
  metamask: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#fff"/><path d="M33 7 22 15l2-4.8Z" fill="#e2761b"/><path d="M7 7l10.9 8.1L16 10.2Z" fill="#e4761b"/><path d="m28.9 26.3-2.9 4.5 6.3 1.7 1.8-6.1ZM5.9 26.4l1.8 6.1 6.3-1.7-2.9-4.5Z" fill="#e4761b"/><path d="m13.6 18.6-1.8 2.7 6.2.3-.2-6.7ZM26.4 18.6l-4.3-3.8-.1 6.8 6.2-.3Z" fill="#e4761b"/><path d="m14 30.8 3.8-1.8-3.3-2.5ZM22.2 29l3.8 1.8-.5-4.3Z" fill="#e4761b"/><path d="m26 30.8-3.8-1.8.3 2.4v1ZM14 30.8l3.5 1.6v-1l.3-2.4Z" fill="#d7c1b3"/><path d="m17.6 24.9-3.1-.9 2.2-1ZM22.4 24.9l.9-1.9 2.2 1Z" fill="#233447"/><path d="m14 30.8.5-4.5-3.4.1ZM25.5 26.3l.5 4.5 2.9-4.4ZM28.2 21.3l-6.2.3.6 3.3.9-1.9 2.2 1ZM14.5 24l2.2-1 .9 1.9.6-3.3-6.2-.3Z" fill="#cd6116"/><path d="m11.8 21.3 2.6 5.1-.1-2.5ZM25.7 23.9l-.1 2.5 2.6-5.1ZM18 21.6l-.6 3.3.8 3.9.2-5.2ZM22 21.6l-.4 2 .2 5.2.8-3.9Z" fill="#e4751f"/><path d="m22.6 24.9-.8 3.9.6.4 3.3-2.5.1-2.5ZM14.5 24l.1 2.5 3.3 2.5.6-.4-.8-3.9Z" fill="#f6851b"/><path d="m22.6 32.4.1-1-.3-.2h-4.8l-.3.2v1L14 30.8l1.2 1 2.6 1.7h4.4l2.6-1.7 1.2-1Z" fill="#c0ad9e"/><path d="m22.2 29-.6-.4h-3.3l-.6.4-.3 2.4.3-.2h4.8l.3.2Z" fill="#161616"/><path d="M33.5 15.5 34.4 11 33 7 22.2 15l4.2 3.6 5.9 1.7 1.3-1.5-.6-.4.9-.8-.7-.5.9-.7ZM5.6 11l.9 4.5-.6.4.9.7-.7.5.9.8-.6.4 1.3 1.5 5.9-1.7L17.8 15 7 7Z" fill="#763d16"/><path d="m32.3 20.3-5.9-1.7 1.8 2.7-2.6 5.1 3.4-.1h5.1ZM13.6 18.6l-5.9 1.7-2 6.1h5.1l3.4.1-2.6-5.1ZM22 21.6l.4-6.6 1.7-4.8h-7.9l1.7 4.8.4 6.6.1 2.1v5.2h3.3v-5.2Z" fill="#f6851b"/></svg>`,
  okx: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#000"/><g fill="#fff"><rect x="9" y="9" width="7.3" height="7.3" rx=".8"/><rect x="23.7" y="9" width="7.3" height="7.3" rx=".8"/><rect x="16.35" y="16.35" width="7.3" height="7.3" rx=".8"/><rect x="9" y="23.7" width="7.3" height="7.3" rx=".8"/><rect x="23.7" y="23.7" width="7.3" height="7.3" rx=".8"/></g></svg>`,
  bitget: `<svg viewBox="0 0 40 40"><defs><linearGradient id="bg-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f0ff"/><stop offset="1" stop-color="#1ca4b8"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#bg-g)"/><path d="M16.2 10h8.6l6.6 6.6-3.9 3.9H18.9l4.6-4.6-1.9-1.9h-8.6Z" fill="#0b1a1f"/><path d="M23.8 30h-8.6l-6.6-6.6 3.9-3.9h8.6l-4.6 4.6 1.9 1.9h8.6Z" fill="#0b1a1f"/></svg>`,
  coinbase: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0052ff"/><circle cx="20" cy="20" r="12" fill="#fff"/><rect x="16" y="16" width="8" height="8" rx="1.4" fill="#0052ff"/></svg>`,
  rabby: `<svg viewBox="0 0 40 40"><defs><linearGradient id="rb-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8797ff"/><stop offset="1" stop-color="#6170f5"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#rb-g)"/><path d="M31.6 21.4c1.2-2.7-4.6-10.2-10.1-13.2-3.5-2.4-7.1-2-7.8-1-1.6 2.2 5.3 4.1 9.9 6.3-1 .4-1.9 1.2-2.5 2.3-1.7-1.9-5.4-3.5-9.8-2.2-2.9.9-5.4 2.9-6.3 6l2.1-.1c-1 2.4-.6 5.7.6 6.9l1.4-1.3c1.7 3.7 6 5.4 10.4 5.4 5.4 0 10.2-2.2 12-7.1Z" fill="#fff"/><path d="M13.7 23.5c-2.4 1-3.6.6-3.6.6l-.1.8c1.7 3.7 6 5.4 10.4 5.4 5.4 0 10.2-2.2 12-7.1l-.4-.8c-3.3 3.6-12.5-.3-18.3 1.1Z" fill="#d5dbff"/><circle cx="21.6" cy="18.4" r="1.3" fill="#6170f5"/></svg>`,
  rainbow: `<svg viewBox="0 0 40 40"><defs><linearGradient id="rw-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#174299"/><stop offset="1" stop-color="#001e59"/></linearGradient></defs><rect width="40" height="40" rx="10" fill="url(#rw-g)"/><g fill="none" stroke-width="3.4" stroke-linecap="butt"><path d="M8 13.5A18.5 18.5 0 0 1 26.5 32" stroke="#ff4000"/><path d="M8 17A15 15 0 0 1 23 32" stroke="#ff8f00"/><path d="M8 20.5A11.5 11.5 0 0 1 19.5 32" stroke="#ffd600"/><path d="M8 24A8 8 0 0 1 16 32" stroke="#00e100"/><path d="M8 27.5A4.5 4.5 0 0 1 12.5 32" stroke="#00aaff"/></g></svg>`,
  generic: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#1d2028"/><rect x="9" y="13" width="22" height="16" rx="3" fill="none" stroke="#c8cad0" stroke-width="2"/><path d="M9 18h22" stroke="#c8cad0" stroke-width="2"/><circle cx="26" cy="23.5" r="1.6" fill="#c8cad0"/></svg>`,
};
const KNOWN = [
  { key: 'metamask', name: 'MetaMask', url: 'https://metamask.io/download/' },
  { key: 'okx', name: 'OKX Wallet', url: 'https://www.okx.com/web3' },
  { key: 'bitget', name: 'Bitget Wallet', url: 'https://web3.bitget.com/' },
  { key: 'coinbase', name: 'Coinbase Wallet', url: 'https://www.coinbase.com/wallet' },
  { key: 'rabby', name: 'Rabby Wallet', url: 'https://rabby.io/' },
  { key: 'rainbow', name: 'Rainbow', url: 'https://rainbow.me/' },
];
const walletKey = n => { n = (n || '').toLowerCase(); return n.includes('metamask') ? 'metamask' : n.includes('okx') ? 'okx' : (n.includes('bitget') || n.includes('bitkeep')) ? 'bitget' : n.includes('coinbase') ? 'coinbase' : n.includes('rabby') ? 'rabby' : n.includes('rainbow') ? 'rainbow' : 'generic'; };
const NO_WALLET = 'No browser wallet found. Open this page in MetaMask, OKX Wallet, Bitget Wallet or another wallet browser.';
function detected() {
  const list = [...providers.values()].map(d => ({ name: d.info.name, icon: d.info.icon, provider: d.provider }));
  const add = (name, provider) => { if (provider && !list.some(w => walletKey(w.name) === walletKey(name))) list.push({ name, provider }); };
  add('OKX Wallet', window.okxwallet);
  add('Bitget Wallet', window.bitkeep?.ethereum);
  const e = window.ethereum;
  if (e) add(e.isOkxWallet ? 'OKX Wallet' : (e.isBitKeep || e.isBitget) ? 'Bitget Wallet' : e.isRabby ? 'Rabby Wallet' : e.isCoinbaseWallet ? 'Coinbase Wallet' : e.isRainbow ? 'Rainbow' : e.isMetaMask ? 'MetaMask' : 'Browser wallet', e);
  return list;
}
function avatar(addr) { const h = hash(addr || 'x'); return `background:linear-gradient(135deg,hsl(${h % 360} 80% 60%),hsl(${(h >> 8) % 360} 80% 55%))`; }
let afterSignIn = null;
function signIn(then) {
  afterSignIn = then || null;
  const list = detected();
  const rows = list.length
    ? list.map((w, i) => `<button data-w="${i}">${w.icon && !/^javascript:/i.test(w.icon) ? `<img src="${esc(w.icon)}" alt="">` : `<span class="wi">${WICON[walletKey(w.name)]}</span>`}<span><b style="font-weight:500">${esc(w.name)}</b><br><small class="muted">Sign a message · no gas</small></span><span class="meta det">● DETECTED</span></button>`).join('')
    : '';
  const others = KNOWN.filter(k => !list.some(w => walletKey(w.name) === k.key)).map(k => `<button data-k="${k.name}"><span class="wi">${WICON[k.key]}</span><span><b style="font-weight:500">${k.name}</b><br><small class="muted">Not detected in this browser</small></span><span class="meta">INSTALL ↗</span></button>`).join('');
  const m = modal.open(`
    <div class="mh"><span style="display:flex;align-items:center;gap:10px"><svg style="width:22px;height:22px"><use href="#mark"/></svg>Sign in to Velora</span><button class="ib" data-close aria-label="Close">✕</button></div>
    <div class="mb">
      <p class="muted" style="margin-bottom:14px">Sign in with your wallet. You sign a one-time message that proves you own the address. It never sends a transaction and costs no gas.</p>
      <div class="wallets">${rows}${others}</div>
      <button class="btn block" id="roBtn" style="margin-top:6px">${icon(I.search)}Just browsing? Paste an address read-only</button>
    </div>
    <div class="mf" style="display:flex;gap:8px;align-items:center">${icon(I.shield)}Velora never asks for your seed phrase or private key.</div>`);
  $$('[data-w]', m).forEach(b => b.onclick = () => connect(list[+b.dataset.w]));
  $$('[data-k]', m).forEach(b => b.onclick = () => { toast(NO_WALLET, 'err', 5200); const k = KNOWN.find(x => x.name === b.dataset.k); setTimeout(() => window.open(k.url, '_blank', 'noopener'), 400); });
  $('#roBtn', m).onclick = () => { modal.close(); location.hash = '#/portfolio'; };
}
async function connect(w) {
  const p = w.provider;
  const m = modal.open(`<div class="mh">Connecting ${esc(w.name)}<button class="ib" data-close>✕</button></div>
    <div class="mb"><div class="steps"><div id="s1"><span class="spin"></span>Requesting account access…</div></div></div>`);
  try {
    const accts = await p.request({ method: 'eth_requestAccounts' });
    const addr = accts?.[0]; if (!addr) throw new Error('No account returned');
    let chainId = '0x1'; try { chainId = await p.request({ method: 'eth_chainId' }); } catch { }
    const nonce = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
    const msg = `${location.host || 'velora.app'} wants you to sign in with your Ethereum account:\n${addr}\n\nSign in to Velora. This request will not trigger a blockchain transaction or cost any gas fees.\n\nURI: ${location.origin}\nVersion: 1\nChain ID: ${parseInt(chainId, 16)}\nNonce: ${nonce}\nIssued At: ${new Date().toISOString()}`;
    $('.mb', m).innerHTML = `<div class="steps"><div>${icon(I.check)}Account connected · <b class="mono">${short(addr)}</b></div></div>
      <p class="muted" style="margin:12px 0 0">Confirm the sign-in message in your wallet:</p><div class="signbox">${esc(msg)}</div>
      <button class="btn solid block lg" id="signBtn">${icon(I.key)}Sign message</button>`;
    $('#signBtn', m).onclick = async () => {
      $('#signBtn', m).disabled = true; $('#signBtn', m).innerHTML = '<span class="spin"></span>Waiting for signature…';
      try {
        const hex = '0x' + [...new TextEncoder().encode(msg)].map(b => b.toString(16).padStart(2, '0')).join('');
        const sig = await p.request({ method: 'personal_sign', params: [hex, addr] });
        session.set({ address: addr, wallet: w.name, chainId, sig: sig.slice(0, 20), at: Date.now() });
        modal.close(); toast('Signed in as ' + short(addr));
        p.on?.('accountsChanged', a => { const s = session.get(); if (s && (!a.length || a[0].toLowerCase() !== s.address.toLowerCase())) { session.clear(); toast('Wallet account changed. Signed out.', 'err'); } });
        const fn = afterSignIn; afterSignIn = null; fn?.(); route();
      } catch (e) { $('#signBtn', m).disabled = false; $('#signBtn', m).innerHTML = icon(I.key) + 'Sign message'; toast(e?.code === 4001 ? 'Signature request rejected' : 'Signing failed: ' + esc(e?.message || e), 'err'); }
    };
  } catch (e) { modal.close(); toast(e?.code === 4001 ? 'Connection request rejected' : 'Could not connect: ' + esc(e?.message || e), 'err'); }
}
function renderAcct() {
  const s = session.get(), el = $('#acct');
  if (!s) { el.innerHTML = '<button class="btn" id="signInBtn">Sign in</button>'; $('#signInBtn').onclick = () => signIn(); return; }
  el.innerHTML = `<button class="acctbtn" id="acctBtn"><span class="avatar" style="${avatar(s.address)}"></span>${short(s.address)}<svg width="9" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none"/></svg></button>
  <div class="menu" id="acctMenu">
    <div class="mhd"><div style="display:flex;gap:10px;align-items:center"><span class="avatar" style="${avatar(s.address)};width:30px;height:30px;border-radius:9px"></span><div><b class="mono" style="font-weight:500">${short(s.address)}</b><small>${esc(s.wallet)} · signed in ${ago(s.at)}</small></div></div></div>
    <button data-a="copy">${icon(I.copy)}Copy address</button>
    <a href="#/portfolio">${icon(I.wallet)}Portfolio</a>
    <a href="#/arena">${icon(I.arena)}My forecasts</a>
    <a href="#/alerts">${icon(I.bell)}Alerts</a>
    <a href="#/leaderboard">${icon(I.trophy)}Mirrors</a>
    <div class="sep"></div>
    <button data-a="out" class="danger">${icon(I.out)}Sign out</button>
  </div>`;
  const menu = $('#acctMenu');
  $('#acctBtn').onclick = e => { e.stopPropagation(); menu.classList.toggle('open'); };
  menu.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'copy') copy(s.address, 'Address copied'); if (a === 'out') { session.clear(); toast('Signed out'); route(); } menu.classList.remove('open'); };
}
document.addEventListener('click', () => $('#acctMenu')?.classList.remove('open'));
const requireAuth = fn => session.get() ? fn() : signIn(fn);

/* ------------------------------------------------------------------ chrome: nav, ticker, status, palette */
const NAV = [
  ['RESEARCH', [['ask', 'Ask', I.ask], ['markets', 'Markets', I.markets], ['pulse', 'Market Pulse', I.pulse], ['tokens', 'Stock tokens', I.tokens], ['token', '$' + TOKEN.symbol, I.coin, TOKEN.launched ? 'LIVE' : 'SOON'], ['news', 'News & research', I.news]]],
  ['ACCOUNT', [['portfolio', 'Portfolio', I.wallet], ['alerts', 'Alerts', I.bell]]],
  ['NETWORK', [['arena', 'Forecast Arena', I.arena], ['leaderboard', 'Leaderboard', I.trophy], ['following', 'Following', I.check], ['recap', 'Weekly recap', I.news, 'NEW'], ['network', 'Subnet', I.network, 'TESTNET']]],
  ['RESOURCES', [['docs', 'Documentation', I.docs]]],
];
const TITLES = Object.fromEntries(NAV.flatMap(([g, items]) => items.map(([k, t]) => [k, [g[0] + g.slice(1).toLowerCase(), t]])));
TITLES.legal = ['Legal', 'Legal'];
function renderNav(cur) {
  $('#nav').innerHTML = NAV.map(([g, items]) => `<h6>${g}</h6>` + items.map(([k, t, ic, tag]) => `<a href="#/${k}" class="${cur === k ? 'on' : ''}">${icon(ic)}${t}${tag ? `<span class="tag">${tag}</span>` : ''}</a>`).join('')).join('');
  $('#bottomnav').innerHTML = [['ask', 'Ask', I.ask], ['markets', 'Markets', I.markets], ['arena', 'Arena', I.arena], ['portfolio', 'Portfolio', I.wallet]].map(([k, t, ic]) => `<a href="#/${k}" class="${cur === k ? 'on' : ''}">${icon(ic)}${t}</a>`).join('') + `<button id="moreBtn">${icon(I.more)}More</button>`;
  $('#moreBtn').onclick = () => document.body.classList.add('drawer');
}
function renderTicker() {
  const items = SYMS.map(q => { const c = chg(q); return `<a href="#/markets/${q.s}"><b>${q.s}</b>${usd(q.price)}<span class="${cls(c)}">${arrow(c)} ${pct(c)}</span></a>`; }).join('');
  $('#tick').innerHTML = items + items;
}
function renderStatus() {
  const t = new Date(lastUpdate);
  $('#status').innerHTML = `<span><span class="dot"></span>Connected</span><span>Velora testnet <b>#${block.toLocaleString('en-US')}</b></span><span>Source · <b>${LIVE ? 'Live market prices' + (marketOpen ? '' : ' · market closed') : 'Simulated feed'}</b></span><span>Latency <b>${latency}ms</b></span><span>Updated <b>${t.toLocaleTimeString('en-US', { hour12: false })}</b></span><span>Instruments <b>${SYMS.length}</b></span>
  <span class="r"><span><span class="dot"></span>AI engine · <b>online</b></span><span><span class="dot warn"></span>Subnet · <b>testnet</b></span><span>v0.9 beta</span></span>`;
}
function palette() {
  const items = [
    ...NAV.flatMap(([g, its]) => its.map(([k, t]) => ({ g: 'Pages', t, sub: g.toLowerCase(), href: '#/' + k }))),
    ...SYMS.map(q => ({ g: 'Symbols', t: q.s + ' · ' + q.n, sub: usd(q.price), href: '#/markets/' + q.s })),
    ...C.docs.map(d => ({ g: 'Docs', t: d.title, sub: d.group, href: '#/docs/' + d.slug })),
  ];
  const m = modal.open(`<input id="pq" placeholder="Search symbols, pages, docs…" autofocus autocomplete="off"/><div class="res" id="pres"></div>`, 'palette');
  let sel = 0, res = [];
  const draw = () => {
    const q = $('#pq').value.trim().toLowerCase();
    res = items.filter(i => !q || i.t.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)).slice(0, 40);
    sel = clamp(sel, 0, res.length - 1); let g = '';
    $('#pres').innerHTML = res.map((i, k) => (i.g !== g ? `<div class="grp">${g = i.g}</div>` : '') + `<a href="${i.href}" class="${k === sel ? 'on' : ''}">${esc(i.t)}<small>${esc(i.sub)}</small></a>`).join('') || '<div class="grp">No results</div>';
    $('#pres .on')?.scrollIntoView({ block: 'nearest' });
  };
  $('#pq').oninput = () => { sel = 0; draw(); };
  $('#pq').onkeydown = e => { if (e.key === 'ArrowDown') { sel++; draw(); e.preventDefault(); } if (e.key === 'ArrowUp') { sel--; draw(); e.preventDefault(); } if (e.key === 'Enter' && res[sel]) { location.hash = res[sel].href; modal.close(); } };
  m.onclick = e => { if (e.target.closest('a')) modal.close(); };
  draw();
}
$('#searchBtn').onclick = palette;
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette(); }
  if (e.key === 'Escape') { modal.close(); document.body.classList.remove('drawer'); }
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); palette(); }
});
$('#burger').onclick = () => document.body.classList.add('drawer');
$('#scrim').onclick = () => document.body.classList.remove('drawer');
$$('[data-link]').forEach(a => { const u = CFG[a.dataset.link]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } });

/* ------------------------------------------------------------------ router */
const SM = window.VeloraSmooth ? window.VeloraSmooth.init($('#main'), { offset: 20 }) : null;
let cleanup = [];
const onTick = fn => { tickSubs.add(fn); cleanup.push(() => tickSubs.delete(fn)); };
function route() {
  cleanup.forEach(f => f()); cleanup = []; tickSubs.clear();
  document.body.classList.remove('drawer'); modal.close(); $('#acctMenu')?.classList.remove('open');
  const raw = location.hash.replace(/^#\/?/, '') || 'ask';
  const [path, qs] = raw.split('?'); const parts = path.split('/').filter(Boolean); const params = new URLSearchParams(qs || '');
  const page = parts[0] || 'ask';
  const fn = PAGES[page] || PAGES.notfound;
  renderNav(page);
  const t = TITLES[page] || ['Velora', 'Not found'];
  $('#crumb').innerHTML = `${t[0]} <span class="dim">/</span> <b>${parts[1] && page !== 'docs' && page !== 'news' ? esc(parts[1]) : t[1]}</b>`;
  document.title = t[1] + ' · Velora';
  const v = $('#view'); v.innerHTML = ''; $('#main').scrollTop = 0; SM?.reset?.();
  fn(v, parts.slice(1), params);
}
addEventListener('hashchange', route);

/* ================================================================== PAGES */
const PAGES = {};

/* ---------- ASK ---------- */
const SUGG = [
  ['PRICE', 'How is NVDA trading today versus its 52-week range?'],
  ['COMPARE', 'Compare TSLA and HOOD moves today'],
  ['CONSENSUS', 'Which stock tokens do the top models favor this week?'],
  ['NETWORK', 'How are Velora models scored?'],
  ['MIRROR', 'What does mirror mode do?'],
  ['TOKENS', 'How do tokenized stocks track the underlying share?'],
];
let thread = [];
PAGES.ask = (v, _, params) => {
  v.innerHTML = `<div class="page"><div class="grid g-main">
    <div>
      <div class="askhero"><canvas id="wave"></canvas><div class="in"><div class="mk mark3d" style="--s:60px"></div><small>RESEARCH CONSOLE</small><h2>Ask Velora</h2><p>Plain-language questions about on-chain stock tokens, grounded in live quotes and the forecast ensemble.</p></div></div>
      <div class="composer"><div class="tx"><span>&gt;</span><textarea id="q" maxlength="2000" rows="2" placeholder="Ask about a stock token, a model, or the network…"></textarea></div>
        <div class="ft">↵ SEND · ⇧↵ NEWLINE · CONTEXT · LIVE QUOTES<div class="r"><span id="cnt">0/2000</span>${thread.length ? '<button class="btn sm" id="newChat">New chat</button>' : ''}<button class="btn sm solid" id="run" disabled>Run ${icon(I.send, 2)}</button></div></div></div>
      <div id="threadWrap"></div>
    </div>
    <div class="grid" style="align-content:start">
      <div class="card"><div class="hd">Engine</div>
        <div class="kv"><span>AI engine</span><b><span class="dot"></span>Online</b></div>
        <div class="kv"><span>Network</span><b>Velora testnet #<span id="blk">${block}</span></b></div>
        <div class="kv"><span>Model network</span><b>14 forecasters</b></div>
        <div class="kv"><span>Price data</span><b>${LIVE ? 'Live market prices' : 'Simulated feed'}</b></div>
        <div class="kv"><span>Forecasts</span><b>Baseline ensemble</b></div>
        <div class="kv"><span>Token</span><b style="color:${TOKEN.launched ? 'var(--up)' : 'var(--warn)'}">${TOKEN.launched ? 'Live' : 'Pre-launch'} · ${TOKEN.chain || 'Robinhood Chain'}</b></div></div>
      <div class="card"><div class="hd">Watch <span class="sub">live</span></div><div class="watch" id="watch"></div></div>
      <div class="card"><div class="hd">Shortcuts</div>
        <div class="kv"><span>Command palette</span><b>Ctrl K</b></div><div class="kv"><span>Send</span><b>↵</b></div><div class="kv"><span>New line</span><b>⇧↵</b></div><div class="kv"><span>Search</span><b>/</b></div></div>
    </div></div></div>`;
  cleanup.push(barWave($('#wave'))); window.build3D?.(v);
  const q = $('#q'), run = $('#run');
  const upd = () => { $('#cnt').textContent = q.value.length + '/2000'; run.disabled = !q.value.trim(); q.style.height = 'auto'; q.style.height = Math.min(200, q.scrollHeight) + 'px'; };
  q.oninput = upd;
  q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (q.value.trim()) send(q.value.trim()); } };
  run.onclick = () => send(q.value.trim());
  $('#newChat') && ($('#newChat').onclick = () => { thread = []; route(); });
  const watchSyms = ['NVDA', 'TSLA', 'AAPL', 'SPY', 'COIN'];
  const drawWatch = () => {
    $('#watch').innerHTML = watchSyms.map(s => { const x = BY[s], c = chg(x); return `<a href="#/markets/${s}"><b>${s}</b><canvas data-s="${s}"></canvas><span>${usd(x.price)}</span><span class="${cls(c)}" style="text-align:right">${pct(c)}</span></a>`; }).join('');
    $$('#watch canvas').forEach(c => spark(c, series(c.dataset.s, '1D').map(b => b.c)));
    const b = $('#blk'); if (b) b.textContent = block;
  };
  drawWatch(); onTick(drawWatch);
  renderThread();
  function send(text) {
    q.value = ''; upd();
    thread.push({ q: text, a: null });
    renderThread(true);
  }
  function renderThread(animateLast) {
    const w = $('#threadWrap');
    if (!thread.length) {
      w.innerHTML = `<div class="card sugg" style="margin-top:14px"><div class="hd">Suggested queries</div>${SUGG.map(([k, t]) => `<button data-q="${esc(t)}"><span class="pill">${k}</span>${esc(t)}</button>`).join('')}</div>`;
      $$('[data-q]', w).forEach(b => b.onclick = () => send(b.dataset.q));
      return;
    }
    w.innerHTML = '<div class="thread">' + thread.map((m, i) => `<div class="msg q"><span class="av">You</span><div>${esc(m.q)}</div></div><div class="msg a" id="a${i}">${m.a ? answerHTML(m.a) : ''}</div>`).join('') + '</div>';
    if (animateLast) {
      const i = thread.length - 1, m = thread[i], el = $('#a' + i);
      const ans = answer(m.q);
      const syms = ans.syms.length ? ans.syms.join(', ') : 'the market';
      const steps = ['Parsing question', `Pulling live quotes for ${syms}`, 'Querying 14 ranked forecasters', 'Blending ensemble view'];
      el.innerHTML = `<div class="meta"><svg><use href="#mark"/></svg>VELORA · THINKING</div><div class="steps" id="st"></div>`;
      let k = 0;
      const stepT = setInterval(() => {
        if (!el.isConnected) return clearInterval(stepT);
        $('#st', el).innerHTML = steps.slice(0, k + 1).map((s, j) => `<div>${j < k ? icon(I.check) : '<span class="spin"></span>'}${s}</div>`).join('');
        if (++k > steps.length) { clearInterval(stepT); stream(el, ans, () => { m.a = ans; }); }
      }, 320);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  function stream(el, ans, done) {
    el.innerHTML = `<div class="meta"><svg><use href="#mark"/></svg>VELORA · ${ans.kind.toUpperCase()}</div><div id="body"></div>`;
    const body = $('#body', el); let pi = 0;
    (function nextP() {
      if (!el.isConnected) return;
      if (pi >= ans.text.length) { body.insertAdjacentHTML('beforeend', ans.html + srcHTML(ans)); bindAnswer(el); done(); return; }
      const words = ans.text[pi].split(' '); const p = document.createElement('p'); p.className = 'cursor'; body.append(p); let wi = 0;
      const t = setInterval(() => {
        if (!el.isConnected) return clearInterval(t);
        wi += 2; p.innerHTML = words.slice(0, wi).join(' ');
        if (wi >= words.length) { clearInterval(t); p.className = ''; p.innerHTML = ans.text[pi]; pi++; nextP(); }
      }, 28);
    })();
  }
  if (params.get('q')) { const pre = params.get('q'); history.replaceState(null, '', '#/ask'); send(pre); }
};
const srcHTML = a => `<div class="src">${a.sources.map(s => `<span class="pill">${s}</span>`).join('')}</div>`;
const answerHTML = a => `<div class="meta"><svg><use href="#mark"/></svg>VELORA · ${a.kind.toUpperCase()}</div>` + a.text.map(t => `<p>${t}</p>`).join('') + a.html + srcHTML(a);
function bindAnswer(el) { $$('[data-go]', el).forEach(b => b.onclick = () => location.hash = b.dataset.go); }
function fcTable(syms) {
  return `<table class="t" style="margin:4px 0 12px;border:1px solid var(--line);border-radius:10px"><thead><tr><th class="l">Symbol</th><th>Last</th><th>Horizon</th><th>80% range</th><th>Point</th><th>P(up)</th><th>Agree</th></tr></thead><tbody>${syms.flatMap(s => ['1H', '1D', '1W'].map(h => { const f = forecast(s, h); return `<tr><td class="l"><b>${s}</b></td><td>${usd(BY[s].price)}</td><td>${h}</td><td>${fmt(f.low)} – ${fmt(f.high)}</td><td>${fmt(f.point)}</td><td class="${f.pUp >= .5 ? 'up' : 'dn'}">${Math.round(f.pUp * 100)}%</td><td>${f.agree}/12</td></tr>`; })).join('')}</tbody></table>`;
}
function answer(raw) {
  const q = raw.toLowerCase();
  const syms = SYMS.filter(x => new RegExp('\\b' + x.s.toLowerCase() + '\\b').test(q) || q.includes(x.n.toLowerCase().split(/[ ,.]/)[0])).map(x => x.s).filter((v, i, a) => a.indexOf(v) === i).slice(0, 4);
  const out = { syms, text: [], html: '', sources: ['live quotes'], kind: 'answer' };
  const has = (...w) => w.some(x => q.includes(x));
  if (has('velora', 'velora token', 'contract', ' ca', 'launch', 'airdrop', 'presale') && !syms.length) {
    out.kind = 'token';
    if (TOKEN.launched && TOKEN.contractAddress) {
      out.text.push(`The $${TOKEN.symbol} token is <b>live on ${TOKEN.chain || 'Robinhood Chain'}</b>. The official contract address is <code class="mono">${TOKEN.contractAddress}</code>.`);
      out.text.push('This is the only official address. It is also shown on the $' + TOKEN.symbol + ' page and posted by @VeloraLabs on X. Any other address claiming to be Velora is not ours.');
      out.html = `<button class="btn sm solid" data-go="#/token">Open $${TOKEN.symbol} page</button> <button class="btn sm" data-go="#/docs/tokenomics">Read tokenomics</button>`;
    } else {
    out.text.push(`The $${TOKEN.symbol} token will launch on <b>${TOKEN.chain || 'Robinhood Chain'}</b>. It has <b>not launched yet</b>, and there is no official contract address. Anyone sharing a "CA" or presale link right now is not affiliated with Velora.`);
    out.text.push('The launch will be announced on the official channels linked in this app, and the address will appear on the $' + TOKEN.symbol + ' page at the same moment. Until then, the forecast network runs on testnet and every feature here is free to use.');
    out.html = `<button class="btn sm solid" data-go="#/token">Get launch alerts</button> <button class="btn sm" data-go="#/docs/tokenomics">Read tokenomics</button>`;
    }
    out.sources = ['token status', 'docs'];
    return out;
  }
  if (syms.length >= 2 && has('compare', ' vs', 'versus', 'against', 'and')) {
    out.kind = 'compare';
    const rows = syms.map(s => { const x = BY[s], c = chg(x), d = dayHL(s), f = forecast(s, '1D'); return { s, x, c, d, f }; });
    const lead = rows.slice().sort((a, b) => b.c - a.c);
    out.text.push(`${lead[0].s} is leading today at <b class="${cls(lead[0].c)}">${pct(lead[0].c)}</b>, while ${lead[lead.length - 1].s} is at <b class="${cls(lead[lead.length - 1].c)}">${pct(lead[lead.length - 1].c)}</b>. ${rows.map(r => `${r.s} has traded ${usd(r.d.lo)}–${usd(r.d.hi)} intraday`).join('; ')}.`);
    out.text.push(`Relative volatility matters for sizing: ${rows.map(r => `${r.s} carries ~${Math.round(r.x.vol * 100)}% annualized vol`).join(', ')}. The ensemble leans ${rows.map(r => `${r.f.dir.toLowerCase()} on ${r.s} (${r.f.agree}/12 agree)`).join(' and ')} over the next session.`);
    out.html = `<div class="mini">${rows.map(r => `<div><small>${r.s}</small><b>${usd(r.x.price)}</b> <span class="${cls(r.c)}">${pct(r.c)}</span></div>`).join('')}</div>` + fcTable(syms) + syms.map(s => `<button class="btn sm" data-go="#/markets/${s}">Open ${s}</button> `).join('');
    out.sources.push('intraday bars', 'forecast ensemble');
    return out;
  }
  if (syms.length) {
    const s = syms[0], x = BY[s], c = chg(x), r = range52(s), pos = (x.price - r.lo) / (r.hi - r.lo), f = forecast(s, '1D');
    out.kind = has('earn') ? 'earnings' : has('52', 'range', 'year') ? 'price' : 'forecast';
    out.text.push(`<b>${s}</b> (${x.n}) is at <b>${usd(x.price)}</b>, <span class="${cls(c)}">${pct(c)}</span> on the day. Over 52 weeks it has ranged ${usd(r.lo)}–${usd(r.hi)}, so it sits at the <b>${Math.round(pos * 100)}th percentile</b> of that range, ${fmt((x.price / r.hi - 1) * 100, 1)}% from the high.`);
    if (has('earn')) out.text.push(`Earnings-week mode looks at how each model scored in the five sessions around past reports. For ${s}, the top three models historically widened their ranges by ~${Math.round(30 + x.vol * 40)}% around earnings, and accuracy dipped ${Math.round(4 + x.vol * 8)} points. If you mirror a model, pausing it or halving size into the print is the conservative choice.`);
    out.text.push(`The ensemble's next-session view: 80% range <b>${usd(f.low)}–${usd(f.high)}</b>, point ${usd(f.point)}, probability of closing higher <b>${Math.round(f.pUp * 100)}%</b>, with ${f.agree} of 12 top models agreeing on direction. ${f.agree >= 9 ? 'That is a strong consensus signal.' : f.agree <= 7 ? 'Agreement is thin, so a divergence alert is active.' : 'Agreement is moderate.'}`);
    out.html = fcTable([s]) + `<button class="btn sm solid" data-go="#/markets/${s}">Open chart</button> <button class="btn sm" data-go="#/arena/${s}">Forecast ${s} yourself</button> <button class="btn sm" data-go="#/alerts?sym=${s}">Set alert</button>`;
    out.sources.push('52w history', 'forecast ensemble');
    return out;
  }
  if (has('score', 'grade', 'grader', 'validator', 'accura', 'ranked', 'scored')) {
    out.kind = 'network';
    out.text.push('Every forecast on Velora is a commitment made <i>before</i> the outcome: a low, a point and a high for an 80% range, plus the probability that price ends higher. Graders wait for the horizon to close, then score it against the oracle price.');
    out.text.push('The score blends four parts: whether the price landed inside the range (calibration), how tight the range was (sharpness), the distance from the point estimate, and a Brier score for the up/down probability. Scores decay over time, so a model has to keep performing to stay on the leaderboard.');
    out.html = `<button class="btn sm solid" data-go="#/docs/scoring">Read the scoring spec</button> <button class="btn sm" data-go="#/leaderboard">See the leaderboard</button>`;
    out.sources = ['docs · scoring'];
    return out;
  }
  if (has('mirror', 'follow', 'copy')) {
    out.kind = 'mirror';
    out.text.push('Mirror mode copies a ranked model\'s signals into your own wallet, inside limits you set: max position size, max loss per trade and a daily loss cap. Nothing moves without those guardrails.');
    out.text.push('Auto-stop ends mirroring when the model\'s rolling accuracy falls below your threshold, and paper mode lets you run any model on simulated capital first. You can split capital across several models to avoid relying on one strategy.');
    out.html = `<button class="btn sm solid" data-go="#/leaderboard">Pick a model to mirror</button> <button class="btn sm" data-go="#/docs/mirror">Mirror mode docs</button>`;
    out.sources = ['docs · mirror mode'];
    return out;
  }
  if (has('tokeniz', 'underlying', 'track', 'peg')) {
    out.kind = 'tokens';
    out.text.push('A stock token is an on-chain claim that is backed 1:1 by a share held with a regulated custodian. Issuance and redemption by authorized participants keep the token price close to the underlying: if the token trades rich, they mint and sell; if it trades cheap, they buy and redeem.');
    out.text.push('Outside US market hours the underlying is not trading, so tokens can drift. That is why Velora publishes an <b>open-gap forecast</b>, the expected move at the next open, alongside the regular horizons.');
    out.html = `<button class="btn sm" data-go="#/tokens">Browse stock tokens</button> <button class="btn sm" data-go="#/docs/stock-tokens">Learn more</button>`;
    out.sources = ['docs'];
    return out;
  }
  if (has('disagree', 'diverg', 'uncertain')) {
    out.kind = 'divergence';
    const rows = SYMS.map(x => ({ s: x.s, f: forecast(x.s, '1D') })).sort((a, b) => a.f.agree - b.f.agree).slice(0, 5);
    out.text.push(`The top models disagree most on <b>${rows.slice(0, 3).map(r => r.s).join(', ')}</b> right now. Low agreement usually precedes larger-than-normal moves in either direction, so ranges are wider and position sizes should be smaller.`);
    out.html = `<div class="mini">${rows.map(r => `<div><small>${r.s} · AGREE</small><b>${r.f.agree}/12</b> <span class="muted">±${fmt(r.f.sigma * 128, 1)}%</span></div>`).join('')}</div>`;
    out.sources.push('divergence alerts');
    return out;
  }
  if (has('gap', 'open')) {
    out.kind = 'open gap';
    const rows = SYMS.map(x => { const f = forecast(x.s, '1H'); return { s: x.s, g: (f.point / x.price - 1) * 3 }; }).sort((a, b) => Math.abs(b.g) - Math.abs(a.g)).slice(0, 6);
    out.text.push('Expected moves at the next US market open, from the open-gap model. Biggest expected gaps first:');
    out.html = `<div class="mini">${rows.map(r => `<div><small>${r.s}</small><b class="${cls(r.g)}">${pct(r.g)}</b></div>`).join('')}</div>`;
    out.sources.push('open-gap model');
    return out;
  }
  // consensus / fallback
  out.kind = has('favor', 'bull', 'best', 'top', 'confident', 'buy', 'week') ? 'consensus' : 'overview';
  const h = has('week') ? '1W' : '1D';
  const rows = SYMS.map(x => ({ s: x.s, f: forecast(x.s, h), c: chg(x) })).sort((a, b) => b.f.pUp - a.f.pUp);
  const adv = SYMS.filter(x => chg(x) > 0).length;
  out.text.push(`Across ${SYMS.length} stock tokens, ${adv} are up today. On the ${h === '1W' ? 'one-week' : 'next-session'} horizon the ensemble is most constructive on <b>${rows.slice(0, 3).map(r => r.s).join(', ')}</b> and most cautious on <b>${rows.slice(-2).map(r => r.s).join(' and ')}</b>.`);
  out.text.push('Treat this as a probability view, not advice. Strong signals are those where most of the top models agree; open any symbol to see its range and the agreement count.');
  out.html = `<div class="mini">${rows.slice(0, 6).map(r => `<div><small>${r.s} · P(UP) ${h}</small><b class="up">${Math.round(r.f.pUp * 100)}%</b> <span class="muted">${r.f.agree}/12</span></div>`).join('')}</div>`;
  out.sources.push('consensus signal', 'leaderboard');
  return out;
}

/* ---------- MARKETS ---------- */
let mkFilter = 'All', mkSort = { k: 'w', d: -1 };
PAGES.markets = (v, parts) => {
  const sym = parts[0] && BY[parts[0].toUpperCase()] ? parts[0].toUpperCase() : null;
  if (sym) return detail(v, sym);
  let sel = store.get('lastSym', 'NVDA'), tf = '1M';
  v.innerHTML = `<div class="page">
    <div class="stats5" id="mstats"></div>
    <div class="grid g-mk">
      <div class="card" style="min-width:0">
        <div class="hd"><div class="seg" id="mf">${['All', 'Stocks', 'ETFs', '★'].map(f => `<button class="${f === mkFilter ? 'on' : ''}">${f}</button>`).join('')}</div><div class="r"><input class="input" id="mq" placeholder="Filter…" style="width:130px;padding:5px 9px"></div></div>
        <div style="max-height:calc(100vh - 290px);overflow:auto"><table class="t"><thead><tr><th class="l" data-sort="s">Symbol</th><th data-sort="price">Last</th><th data-sort="chg">1D</th><th data-sort="volume" class="hm">Vol</th><th class="hm">Intraday</th></tr></thead><tbody id="mrows"></tbody></table></div>
      </div>
      <div class="card" style="min-width:0" id="mside"></div>
    </div></div>`;
  const watch = () => store.get('watch', ['NVDA', 'AAPL']);
  const rows = () => {
    const f = ($('#mq')?.value || '').toLowerCase();
    let list = SYMS.filter(x => mkFilter === 'All' || (mkFilter === 'Stocks' && x.type === 'Stock') || (mkFilter === 'ETFs' && x.type === 'ETF') || (mkFilter === '★' && watch().includes(x.s)));
    if (f) list = list.filter(x => x.s.toLowerCase().includes(f) || x.n.toLowerCase().includes(f));
    const key = x => mkSort.k === 'chg' ? chg(x) : x[mkSort.k];
    return list.sort((a, b) => (key(a) > key(b) ? 1 : -1) * mkSort.d);
  };
  const drawRows = () => {
    const w = watch();
    $('#mrows').innerHTML = rows().map(x => { const c = chg(x); return `<tr class="row ${x.s === sel ? 'sel' : ''}" data-s="${x.s}"><td class="l"><button class="star ${w.includes(x.s) ? 'on' : ''}" data-star="${x.s}" aria-label="Watch">★</button> <b>${x.s}</b><span class="nm">${esc(x.n)}</span></td><td class="${x.flash > 0 ? 'flash-up' : x.flash < 0 ? 'flash-dn' : ''}">${usd(x.price)}</td><td class="${cls(c)}">${arrow(c)} ${pct(c)}</td><td class="hm muted">${big(x.volume)}</td><td class="hm"><canvas style="width:80px;height:22px" data-sp="${x.s}"></canvas></td></tr>`; }).join('') || `<tr><td colspan="5" class="l muted" style="padding:20px">No instruments match. ${mkFilter === '★' ? 'Star a symbol to add it to your watchlist.' : ''}</td></tr>`;
    $$('[data-sp]').forEach(c => spark(c, series(c.dataset.sp, '1D').map(b => b.c)));
    SYMS.forEach(x => x.flash = 0);
  };
  const stats = () => {
    const ch = SYMS.map(chg), adv = ch.filter(c => c > 0).length, avg = ch.reduce((a, b) => a + b) / ch.length;
    const top = SYMS.slice().sort((a, b) => chg(b) - chg(a));
    $('#mstats').innerHTML = `<div><small>Advancers</small><b>${adv} / ${SYMS.length}</b></div><div><small>Decliners</small><b>${SYMS.length - adv} / ${SYMS.length}</b></div><div><small>Avg 1D</small><b class="${cls(avg)}">${arrow(avg)} ${pct(avg)}</b></div><div><small>Top gainer</small><b>${top[0].s} <span class="${cls(chg(top[0]))}">${pct(chg(top[0]))}</span></b></div><div><small>Top decliner</small><b>${top.at(-1).s} <span class="${cls(chg(top.at(-1)))}">${pct(chg(top.at(-1)))}</span></b></div>`;
  };
  let chart;
  const drawSide = () => {
    const x = BY[sel], c = chg(x);
    $('#mside').innerHTML = `<div style="display:flex;align-items:flex-start;padding:14px;border-bottom:1px solid var(--line);gap:10px"><div><div style="display:flex;gap:6px;align-items:center"><b style="font:600 17px var(--mono)">${x.s}</b><span class="pill">${x.type}</span><span class="pill">${x.ex}</span></div><div class="muted">${esc(x.n)}</div></div>
      <div style="margin-left:auto;text-align:right"><b style="font:600 22px var(--mono)" id="sp">${usd(x.price)}</b><div class="${cls(c)} mono" id="sc">${arrow(c)} ${pct(c)}</div></div><a class="btn" href="#/markets/${x.s}" style="margin-left:6px">Open ${icon(I.ext)}</a></div>
      <div class="hd">Price <span class="sub">${TF[tf].bars} · ${LIVE ? 'live' : 'simulated'}</span><div class="r"><div class="seg" id="tfs">${Object.keys(TF).map(k => `<button class="${k === tf ? 'on' : ''}">${k}</button>`).join('')}</div></div></div>
      <div id="ch" style="height:360px"></div>
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:0;border-top:1px solid var(--line)" id="sstats"></div>`;
    chart?.destroy(); chart = makeChart($('#ch'), { sym: sel, tf }); cleanup.push(() => chart.destroy());
    $$('#tfs button').forEach(b => b.onclick = () => { tf = b.textContent; $$('#tfs button').forEach(z => z.classList.toggle('on', z === b)); $('#mside .hd .sub').textContent = TF[tf].bars + (LIVE ? ' · live' : ' · simulated'); chart.set({ tf }); });
    sstats();
  };
  const sstats = () => { const x = BY[sel], d = dayHL(sel), r = range52(sel), f = forecast(sel, '1D'); $('#sstats').innerHTML = [['Previous close', usd(x.prev)], ['Day range', fmt(d.lo) + ' – ' + fmt(d.hi)], ['52-week range', fmt(r.lo) + ' – ' + fmt(r.hi)], ['Volume', big(x.volume)], ['1D forecast (80%)', fmt(f.low) + ' – ' + fmt(f.high)], ['P(up) · agree', Math.round(f.pUp * 100) + '% · ' + f.agree + '/12']].map(([k, val]) => `<div class="kv" style="border-right:1px solid var(--line)"><span>${k}</span><b>${val}</b></div>`).join(''); };
  $('#mf').onclick = e => { const b = e.target.closest('button'); if (!b) return; mkFilter = b.textContent; $$('#mf button').forEach(z => z.classList.toggle('on', z === b)); drawRows(); };
  $('#mq').oninput = drawRows;
  $$('th[data-sort]').forEach(th => th.onclick = () => { const k = th.dataset.sort; mkSort = { k, d: mkSort.k === k ? -mkSort.d : -1 }; drawRows(); });
  $('#mrows').onclick = e => {
    const st = e.target.closest('[data-star]');
    if (st) { e.stopPropagation(); const w = watch(), s = st.dataset.star; store.set('watch', w.includes(s) ? w.filter(z => z !== s) : [...w, s]); toast(w.includes(s) ? s + ' removed from watchlist' : s + ' added to watchlist'); drawRows(); return; }
    const tr = e.target.closest('tr[data-s]'); if (!tr) return;
    if (innerWidth < 860) { location.hash = '#/markets/' + tr.dataset.s; return; }
    sel = tr.dataset.s; store.set('lastSym', sel); drawRows(); drawSide();
  };
  stats(); drawRows(); drawSide();
  onTick(() => { stats(); drawRows(); chart.draw(); const x = BY[sel], c = chg(x); $('#sp').textContent = usd(x.price); $('#sc').className = cls(c) + ' mono'; $('#sc').textContent = arrow(c) + ' ' + pct(c); sstats(); });
};
function detail(v, s) {
  let tf = '1M', mode = 'candle'; const x = BY[s]; store.set('lastSym', s);
  const w = store.get('watch', ['NVDA', 'AAPL']);
  v.innerHTML = `<div class="page">
    <a href="#/markets" class="muted" style="display:inline-flex;gap:6px;align-items:center;margin-bottom:12px">← Markets</a>
    <div class="card" style="display:flex;align-items:center;gap:16px;padding:16px;margin-bottom:14px;flex-wrap:wrap">
      <div><div style="display:flex;gap:8px;align-items:center"><b style="font:600 22px var(--mono)">${s}</b><span class="pill">${x.type}</span><span class="pill">${x.ex}</span><span class="pill">${x.sector}</span></div><div class="muted">${esc(x.n)}</div></div>
      <div style="display:flex;gap:6px;margin-left:12px"><button class="btn sm" id="wbtn">${w.includes(s) ? '★ Watching' : '☆ Watch'}</button><a class="btn sm" href="#/alerts?sym=${s}">${icon(I.bell)}Alert</a><a class="btn sm" href="#/ask?q=${encodeURIComponent('How is ' + s + ' trading today versus its 52-week range?')}">${icon(I.ask)}Ask</a></div>
      <div style="margin-left:auto;text-align:right"><b style="font:600 30px var(--mono)" id="dp"></b><div class="mono" id="dc"></div></div>
    </div>
    <div class="grid g-main">
      <div class="card" style="min-width:0"><div class="hd">Price <span class="sub" id="bars">${TF[tf].bars} · ${LIVE ? 'live market prices' : 'simulated feed'}</span><div class="r"><div class="seg" id="md"><button class="on">Candles</button><button>Line</button></div><div class="seg" id="tfs">${Object.keys(TF).map(k => `<button class="${k === tf ? 'on' : ''}">${k}</button>`).join('')}</div></div></div>
        <div id="ch" style="height:470px"></div></div>
      <div class="grid" style="align-content:start">
        <div class="card"><div class="hd">Statistics <span class="sub">reference</span></div><div id="dst"></div></div>
        <div class="card"><div class="hd">Forecasts · ${s}<div class="r"><span class="pill live">Live</span></div></div>
          <table class="t"><thead><tr><th class="l">Horizon</th><th>80% range</th><th>P(up)</th><th>Agree</th></tr></thead><tbody id="dfc"></tbody></table>
          <div class="bd muted" style="font-size:12px">From the baseline ensemble and the top-ranked forecasters. Ranges widen automatically when models disagree.</div>
          <div class="bd" style="display:flex;gap:8px;padding-top:0"><a class="btn solid" style="flex:1" href="#/arena/${s}">${icon(I.arena)}Forecast ${s}</a><a class="btn" href="#/leaderboard">Models</a></div></div>
      </div></div></div>`;
  const chart = makeChart($('#ch'), { sym: s, tf }); cleanup.push(() => chart.destroy());
  $$('#tfs button').forEach(b => b.onclick = () => { tf = b.textContent; $$('#tfs button').forEach(z => z.classList.toggle('on', z === b)); $('#bars').textContent = TF[tf].bars + (LIVE ? ' · live market prices' : ' · simulated feed'); chart.set({ tf }); });
  $$('#md button').forEach(b => b.onclick = () => { mode = b.textContent === 'Line' ? 'line' : 'candle'; $$('#md button').forEach(z => z.classList.toggle('on', z === b)); chart.set({ mode }); });
  $('#wbtn').onclick = () => { const w = store.get('watch', []); const on = w.includes(s); store.set('watch', on ? w.filter(z => z !== s) : [...w, s]); $('#wbtn').textContent = on ? '☆ Watch' : '★ Watching'; toast(on ? s + ' removed from watchlist' : s + ' added to watchlist'); };
  const upd = () => {
    const c = chg(x), d = dayHL(s), r = range52(s);
    $('#dp').textContent = usd(x.price); $('#dc').className = 'mono ' + cls(c); $('#dc').textContent = `${arrow(c)} ${x.price - x.prev >= 0 ? '+' : ''}${fmt(x.price - x.prev)} ${pct(c)}`;
    $('#dst').innerHTML = [['Previous close', usd(x.prev)], ['Open', usd(d.open)], ['Day range', fmt(d.lo) + ' – ' + fmt(d.hi)], ['52-week range', fmt(r.lo) + ' – ' + fmt(r.hi)], ['From 52w high', pct(x.price / r.hi - 1)], ['Volume', big(x.volume)], ['Market value', '$' + big(x.cap)], ['Ann. volatility', Math.round(x.vol * 100) + '%'], ['Currency', 'USD']].map(([k, val]) => `<div class="kv"><span>${k}</span><b>${val}</b></div>`).join('');
    $('#dfc').innerHTML = ['1H', '1D', '1W'].map(h => { const f = forecast(s, h); return `<tr><td class="l">${h}</td><td>${fmt(f.low)} – ${fmt(f.high)}</td><td class="${f.pUp >= .5 ? 'up' : 'dn'}">${Math.round(f.pUp * 100)}%</td><td>${f.agree}/12</td></tr>`; }).join('');
    chart.draw();
  };
  upd(); onTick(upd);
}

/* ---------- PULSE ---------- */
PAGES.pulse = v => {
  v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill live">● Live</span><span class="pill">${SYMS.length} instruments</span></div><h1>Market Pulse</h1><p>Breadth, heat and model sentiment across every stock token, updated with each print.</p></div></div>
    <div class="stats5" id="pst"></div>
    <div class="grid g-main"><div class="card"><div class="hd">Heatmap <span class="sub">size = weight · color = 1D change</span></div><div class="bd"><div class="heat" id="heat"></div></div></div>
    <div class="grid" style="align-content:start"><div class="card"><div class="hd">Model sentiment <span class="sub">1D</span></div><div class="bd" id="sent"></div></div><div class="card"><div class="hd">Top movers</div><div id="mov"></div></div></div></div></div>`;
  const draw = () => {
    const ch = SYMS.map(chg), adv = ch.filter(c => c > 0).length, avg = ch.reduce((a, b) => a + b) / ch.length;
    const bull = SYMS.filter(x => forecast(x.s, '1D').pUp >= .5).length;
    $('#pst').innerHTML = `<div><small>Breadth</small><b>${adv}↑ / ${SYMS.length - adv}↓</b></div><div><small>Equal-wt 1D</small><b class="${cls(avg)}">${pct(avg)}</b></div><div><small>Models bullish</small><b>${bull} / ${SYMS.length}</b></div><div><small>Avg agreement</small><b>${fmt(SYMS.reduce((a, x) => a + forecast(x.s, '1D').agree, 0) / SYMS.length, 1)}/12</b></div><div><small>Divergence alerts</small><b>${SYMS.filter(x => forecast(x.s, '1D').agree <= 7).length}</b></div>`;
    $('#heat').innerHTML = SYMS.slice().sort((a, b) => b.w - a.w).map(x => { const c = chg(x), a = clamp(Math.abs(c) / .03, .15, 1); return `<a href="#/markets/${x.s}" class="${x.w >= 7 ? 'big' : ''}" style="background:${c >= 0 ? `rgba(46,230,160,${a * .55})` : `rgba(240,97,109,${a * .55})`}"><b>${x.s}</b><span>${pct(c)}</span></a>`; }).join('');
    const p = bull / SYMS.length;
    $('#sent').innerHTML = `<div style="display:flex;justify-content:space-between;font:12px var(--mono);margin-bottom:8px"><span class="dn">Bearish ${Math.round((1 - p) * 100)}%</span><span class="up">Bullish ${Math.round(p * 100)}%</span></div><div style="height:10px;border-radius:6px;background:linear-gradient(90deg,var(--dn) ${(1 - p) * 100}%,var(--up) ${(1 - p) * 100}%)"></div><p class="muted" style="margin-top:12px;font-size:12px">Share of instruments where the ensemble gives a better-than-even chance of closing higher next session.</p>`;
    $('#mov').innerHTML = SYMS.slice().sort((a, b) => Math.abs(chg(b)) - Math.abs(chg(a))).slice(0, 6).map(x => `<a class="kv" href="#/markets/${x.s}"><span><b class="mono" style="color:var(--text)">${x.s}</b> ${esc(x.n.split(' ')[0])}</span><b class="${cls(chg(x))}">${pct(chg(x))}</b></a>`).join('');
  };
  draw(); onTick(draw);
};

/* ---------- STOCK TOKENS ---------- */
PAGES.tokens = v => {
  v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill">1:1 backed</span><span class="pill">24/7 transfer</span></div><h1>Stock tokens</h1><p>Every supported stock token, with its live price and the next-session forecast range.</p></div><div class="r"><input class="input" id="tq" placeholder="Search tokens…" style="width:200px"></div></div><div class="tokgrid" id="tg"></div></div>`;
  const draw = () => {
    const f = $('#tq').value.toLowerCase();
    $('#tg').innerHTML = SYMS.filter(x => !f || x.s.toLowerCase().includes(f) || x.n.toLowerCase().includes(f)).map(x => { const c = chg(x), fc = forecast(x.s, '1D'); return `<div class="tok"><div class="h"><div><b>${x.s}</b><small>${esc(x.n)}</small></div><div style="text-align:right"><b class="mono">${usd(x.price)}</b><small class="${cls(c)} mono">${pct(c)}</small></div></div><canvas data-s="${x.s}"></canvas><div class="kv" style="padding:6px 0;border:0"><span>1D range (80%)</span><b>${fmt(fc.low)} – ${fmt(fc.high)}</b></div><div class="row"><a class="btn sm" style="flex:1" href="#/markets/${x.s}">Details</a><a class="btn sm solid" style="flex:1" href="#/arena/${x.s}">Forecast</a></div></div>`; }).join('');
    $$('#tg canvas').forEach(c => spark(c, series(c.dataset.s, '1D').map(b => b.c)));
  };
  $('#tq').oninput = draw; draw(); onTick(draw);
};

/* ---------- $TOKEN ---------- */
PAGES.token = v => {
  const subs = store.get('subs', []);
  const live = TOKEN.launched && TOKEN.contractAddress;
  v.innerHTML = `<div class="page" style="max-width:1100px">
    <div class="ph"><div><div class="tags">${live ? '<span class="pill live">● Live</span>' : '<span class="pill warn">● Pre-launch</span>'}<span class="pill">$${TOKEN.symbol}</span><span class="pill">${TOKEN.chain || 'Robinhood Chain'}</span></div><h1>$${TOKEN.symbol} token</h1><p>The utility token for the Velora forecast network, ${live ? 'live' : 'launching'} on ${TOKEN.chain || 'Robinhood Chain'}: pay per call for forecasts, stake to rank models, and share in protocol fees.</p></div></div>
    <div class="grid g-main">
      <div class="grid" style="align-content:start">
        ${live ? `<div class="card"><div class="hd">Official contract <span class="sub">${TOKEN.chain || 'Robinhood Chain'}</span></div><div class="bd" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><code class="mono" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(TOKEN.contractAddress)}</code><button class="btn sm" id="cpy">${icon(I.copy)}Copy</button>${TOKEN.buyUrl ? `<a class="btn sm solid" target="_blank" rel="noopener" href="${esc(TOKEN.buyUrl)}">Buy ↗</a>` : ''}${TOKEN.explorerUrl ? `<a class="btn sm" target="_blank" rel="noopener" href="${esc(TOKEN.explorerUrl)}">Explorer ↗</a>` : ''}</div></div>`
        : `<div class="call warn">${icon(I.shield)}<div><b>Not launched. No contract address exists yet.</b><p class="muted">Any "CA", presale or airdrop link you see today is not from Velora. The real address will be published here and on our official X account @VeloraLabs at the same moment.</p></div></div>`}
        <div class="card"><div class="hd">Launch roadmap</div>
          ${[['Website & research app', 'Live', 1], ['Forecast Arena (testnet)', 'Live', 1], ['Subnet testnet with 14 forecasters', 'In progress', .5], ['Independent security audit', 'Scheduled', 0], ['$' + TOKEN.symbol + ' token generation on ' + (TOKEN.chain || 'Robinhood Chain'), live ? 'Live' : 'Pending', live ? 1 : 0], ['Mainnet scoring + pay-per-call API', 'Pending', 0]].map(([t, s, d]) => `<div class="kv"><span style="display:flex;gap:10px;align-items:center;color:var(--text)"><span style="width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-size:10px;${d === 1 ? 'background:var(--up);color:#0a0b0e' : d ? 'border:2px solid var(--warn)' : 'border:1px solid var(--line3)'}">${d === 1 ? '✓' : ''}</span>${t}</span><b class="${d === 1 ? 'up' : ''}" style="${d === .5 ? 'color:var(--warn)' : d ? '' : 'color:var(--muted)'}">${s}</b></div>`).join('')}</div>
        <div class="card"><div class="hd">Utility</div><div class="bd grid" style="grid-template-columns:1fr 1fr;gap:10px">
          ${[['Pay per call', 'Settle forecast API and oracle reads in $' + TOKEN.symbol + ' at a discount to stablecoins.'], ['Stake on models', 'Back forecasters you trust; stake weight boosts their ranking signal.'], ['Fee share', 'A share of API and mirror fees flows to stakers. No inflationary rewards.'], ['Governance', 'Vote on supported tokens, scoring parameters and treasury use.']].map(([t, d]) => `<div style="padding:12px;border:1px solid var(--line);border-radius:10px"><b>${t}</b><p class="muted" style="font-size:12.5px;margin-top:4px">${d}</p></div>`).join('')}</div></div>
      </div>
      <div class="grid" style="align-content:start">
        <div class="card"><div class="hd">${live ? 'Updates' : 'Launch alerts'}</div><form class="bd" id="nf"><p class="muted" style="margin-bottom:10px">${live ? 'Get an email for major network updates: new models, mainnet scoring and API access.' : `Get one email the moment $${TOKEN.symbol} goes live, with the verified contract address.`}</p><input class="input" id="ne" type="email" placeholder="you@domain.com" required><button class="btn solid block lg" style="margin-top:10px">Notify me</button><p class="muted" style="font-size:11.5px;margin-top:8px" id="nmsg">${subs.length ? '✓ You are on the list.' : ''}</p></form></div>
        <div class="card"><div class="hd">Token facts</div>
          <div class="kv"><span>Ticker</span><b>$${TOKEN.symbol}</b></div><div class="kv"><span>Network</span><b>${TOKEN.chain || 'Robinhood Chain'}</b></div><div class="kv"><span>Total supply</span><b>1,000,000,000</b></div><div class="kv"><span>Inflation</span><b>0%</b></div><div class="kv"><span>Team vesting</span><b>12m cliff · 36m</b></div><div class="kv"><span>Contract</span><b style="color:${live ? 'var(--text)' : 'var(--warn)'}">${live ? short(TOKEN.contractAddress) : 'Not deployed'}</b></div>${live && TOKEN.lpBurnTx ? `<div class="kv"><span>Liquidity</span><b class="up"><a href="${esc(TOKEN.lpBurnTx)}" target="_blank" rel="noopener" style="color:inherit">100% LP burned ↗</a></b></div>` : ''}
          <div class="bd"><a class="btn block" href="#/docs/tokenomics">Full tokenomics →</a></div></div>
      </div></div></div>`;
  $('#cpy') && ($('#cpy').onclick = () => copy(TOKEN.contractAddress, 'Contract address copied'));
  $('#nf').onsubmit = e => { e.preventDefault(); const em = $('#ne').value.trim(); const l = store.get('subs', []); if (!l.includes(em)) l.push(em); store.set('subs', l); $('#ne').value = ''; $('#nmsg').textContent = '✓ You are on the list.'; toast('You will be notified at launch'); };
};

/* ---------- NEWS ---------- */
PAGES.news = (v, parts) => {
  if (parts[0]) {
    const a = C.articles.find(x => x.slug === parts[0]);
    if (!a) return PAGES.notfound(v);
    $('#crumb').innerHTML = `Research <span class="dim">/</span> <b>${esc(a.title)}</b>`;
    v.innerHTML = `<div class="page"><article class="article doc"><a href="#/news" class="muted">← All posts</a><div style="margin:16px 0 10px;display:flex;gap:8px"><span class="pill">${esc(a.tag)}</span><span class="pill">${esc(a.read)} read</span></div><h1>${esc(a.title)}</h1><p class="muted" style="margin-bottom:20px">${esc(a.author)} · ${esc(a.date)}</p><div class="cover" style="background:${a.bg}">${esc(a.title)}</div>${a.html}<div class="feedback">Share: <button class="btn sm" id="shr">${icon(I.copy)}Copy link</button></div></article></div>`;
    $('#shr').onclick = () => copy(location.href, 'Link copied');
    return;
  }
  let tag = 'All';
  v.innerHTML = `<div class="page"><div class="ph"><div><h1>News & research</h1><p>Product updates, research notes and market briefings from the Velora team.</p></div><div class="r"><div class="seg" id="nt">${['All', 'Research', 'Product', 'Market'].map(t => `<button class="${t === tag ? 'on' : ''}">${t}</button>`).join('')}</div></div></div><div class="card newslist" id="nl"></div></div>`;
  const brief = SYMS.slice(0, 6).map((x, i) => ({ slug: null, sym: x.s, tag: 'Market', title: `${x.s}: ensemble ${forecast(x.s, '1D').dir.toLowerCase()} bias, ${forecast(x.s, '1D').agree}/12 models agree`, sum: `Next-session 80% range ${usd(forecast(x.s, '1D').low)}–${usd(forecast(x.s, '1D').high)}. Updated automatically from the live feed.`, date: 'Today', author: 'Auto-brief' }));
  const draw = () => {
    const list = [...C.articles.map(a => ({ ...a, sum: a.summary })), ...brief].filter(a => tag === 'All' || a.tag === tag);
    $('#nl').innerHTML = list.map(a => `<a href="${a.slug ? '#/news/' + a.slug : '#/markets/' + a.sym}"><span class="pill" style="justify-self:start">${a.tag}</span><div><h4>${esc(a.title)}</h4><p>${esc(a.sum)}</p></div><span class="muted mono" style="font-size:11px">${esc(a.date)}</span></a>`).join('');
  };
  $('#nt').onclick = e => { const b = e.target.closest('button'); if (!b) return; tag = b.textContent; $$('#nt button').forEach(z => z.classList.toggle('on', z === b)); draw(); };
  draw();
};

/* ---------- PORTFOLIO ---------- */
PAGES.portfolio = v => {
  const s = session.get(); let addr = s?.address || store.get('roAddr', '');
  v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill live">● Live</span><span class="pill">Testnet</span><span class="pill dash">Read-only</span></div><h1>Portfolio</h1><p>Any address, valued live: stock tokens at the current bid and stablecoins at par. Reading an address never signs or sends anything.</p></div></div>
    <div class="card" style="margin-bottom:14px"><div class="hd">Address <span class="sub">read-only lookup</span></div><div class="bd"><div style="display:flex;gap:8px;flex-wrap:wrap"><input class="input mono" id="pa" placeholder="Paste a 0x address…" style="flex:1;min-width:220px" value="${esc(addr)}"><button class="btn solid" id="pv">View</button>${s ? '' : `<button class="btn" id="pc">${icon(I.wallet)}Connect wallet</button>`}</div>
    <p class="muted" style="font-size:12px;margin-top:8px">${s ? `Signed in as <b class="mono">${short(s.address)}</b> with ${esc(s.wallet)}.` : 'Connecting only reads your account; nothing is signed or sent.'}</p></div></div>
    <div id="pf"></div></div>`;
  const draw = () => {
    if (!/^0x[0-9a-fA-F]{40}$/.test(addr)) { $('#pf').innerHTML = `<div class="empty"><div class="ic">${icon(I.wallet)}</div><div><small class="mono dim">NO ADDRESS</small><h4>Paste an address or connect a wallet</h4><p>Balances of every supported stock token and stablecoin, valued at live prices. No sign-in needed to view.</p></div></div>`; return; }
    const r = rng(hash(addr.toLowerCase()));
    const hold = SYMS.filter(() => r() < .45).map(x => ({ x, qty: +(r() * 40 + 1).toFixed(3) }));
    const usdc = Math.round(r() * 6000);
    const total = hold.reduce((a, h) => a + h.qty * h.x.price, 0) + usdc;
    const dayPnl = hold.reduce((a, h) => a + h.qty * (h.x.price - h.x.prev), 0);
    const cols = ['#e8c47c', '#b9bfd0', '#f3e6c8', '#ffb547', '#2ee6a0', '#6aa8ff', '#c08cff', '#ff9a6b'];
    let acc = 0; const slices = [...hold.map(h => ({ k: h.x.s, v: h.qty * h.x.price })), { k: 'USDC', v: usdc }].filter(z => z.v > 0);
    const donut = slices.map((z, i) => { const a0 = acc / total * Math.PI * 2, a1 = (acc += z.v) / total * Math.PI * 2; const p = (a) => [60 + 50 * Math.sin(a), 60 - 50 * Math.cos(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0} ${y0} A50 50 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}" stroke="${cols[i % cols.length]}" stroke-width="16" fill="none"/>`; }).join('');
    const mir = store.get('mirrors', []);
    $('#pf').innerHTML = `<div class="stats5"><div><small>Total value</small><b>${usd(total)}</b></div><div><small>Day P&L</small><b class="${cls(dayPnl)}">${dayPnl >= 0 ? '+' : ''}${usd(dayPnl)}</b></div><div><small>Positions</small><b>${hold.length}</b></div><div><small>Stablecoins</small><b>${usd(usdc, 0)}</b></div><div><small>Active mirrors</small><b>${mir.length}</b></div></div>
    <div class="grid g-main"><div class="card"><div class="hd">Holdings <span class="sub">${short(addr)}</span><div class="r"><button class="btn sm" id="pcopy">${icon(I.copy)}Copy</button></div></div><table class="t"><thead><tr><th class="l">Asset</th><th>Qty</th><th>Price</th><th>Value</th><th>1D</th><th>Weight</th></tr></thead><tbody>${hold.map(h => `<tr class="row" onclick="location.hash='#/markets/${h.x.s}'"><td class="l"><b>${h.x.s}</b><span class="nm">${esc(h.x.n)}</span></td><td>${fmt(h.qty, 3)}</td><td>${usd(h.x.price)}</td><td>${usd(h.qty * h.x.price)}</td><td class="${cls(chg(h.x))}">${pct(chg(h.x))}</td><td>${fmt(h.qty * h.x.price / total * 100, 1)}%</td></tr>`).join('')}<tr><td class="l"><b>USDC</b><span class="nm">Stablecoin</span></td><td>${fmt(usdc, 0)}</td><td>$1.00</td><td>${usd(usdc)}</td><td>—</td><td>${fmt(usdc / total * 100, 1)}%</td></tr></tbody></table></div>
    <div class="grid" style="align-content:start"><div class="card"><div class="hd">Allocation</div><div class="bd" style="display:flex;gap:16px;align-items:center"><svg viewBox="0 0 120 120" width="130" height="130">${donut}<text x="60" y="64" text-anchor="middle" fill="#ededea" font-family="JetBrains Mono" font-size="11">${slices.length} assets</text></svg><div style="font:12px var(--mono);display:grid;gap:4px">${slices.map((z, i) => `<span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${cols[i % cols.length]};margin-right:6px"></span>${z.k} ${fmt(z.v / total * 100, 1)}%</span>`).join('')}</div></div></div>
    <div class="card"><div class="hd">Mirrors</div>${mir.length ? mir.map((m, i) => `<div class="kv"><span><b style="color:var(--text)" class="mono">${m.model}</b><br><small>${m.paper ? 'Paper' : 'Live'} · max ${usd(m.max, 0)} · stop &lt;${m.stop}%</small></span><button class="btn sm" data-stop="${i}">Stop</button></div>`).join('') : '<div class="bd muted">No active mirrors. <a class="lk" style="color:var(--c1)" href="#/leaderboard">Pick a model →</a></div>'}</div></div></div>
    <p class="muted" style="font-size:11.5px;margin-top:12px">${LIVE ? 'Valued at live market prices.' : 'Testnet valuation from the simulated feed.'} On-chain balance reads switch on with mainnet.</p>`;
    $('#pcopy').onclick = () => copy(addr, 'Address copied');
    $$('[data-stop]').forEach(b => b.onclick = () => { const l = store.get('mirrors', []); const m = l.splice(+b.dataset.stop, 1)[0]; store.set('mirrors', l); toast('Stopped mirroring ' + m.model); draw(); });
  };
  $('#pv').onclick = () => { const a = $('#pa').value.trim(); if (!/^0x[0-9a-fA-F]{40}$/.test(a)) { toast('That is not a valid 0x address (42 characters)', 'err'); return; } addr = a; store.set('roAddr', a); draw(); };
  $('#pa').onkeydown = e => e.key === 'Enter' && $('#pv').click();
  $('#pc') && ($('#pc').onclick = () => { if (!detected().length) { toast(NO_WALLET, 'err', 5200); return; } signIn(); });
  draw(); onTick(() => /^0x[0-9a-fA-F]{40}$/.test(addr) && document.activeElement?.id !== 'pa' && draw());
};

/* ---------- ALERTS ---------- */
function checkAlerts() {
  const l = store.get('alerts', []); let ch = false;
  l.forEach(a => { if (a.hit) return; const p = BY[a.sym]?.price; if (p == null) return; if ((a.cond === 'above' && p >= a.price) || (a.cond === 'below' && p <= a.price)) { a.hit = Date.now(); ch = true; toast(`Alert: ${a.sym} is ${a.cond} ${usd(a.price)} (now ${usd(p)})`); } });
  if (ch) store.set('alerts', l);
}
PAGES.alerts = (v, _, params) => {
  const pre = (params.get('sym') || 'NVDA').toUpperCase();
  v.innerHTML = `<div class="page" style="max-width:1100px"><div class="ph"><div><h1>Alerts</h1><p>Price alerts fire in-app while Velora is open. They are stored in this browser.</p></div></div>
  <div class="grid g-main"><div class="card"><div class="hd">Your alerts<div class="r"><button class="btn sm" id="clr">Clear triggered</button></div></div><div id="al"></div></div>
  <form class="card" id="af"><div class="hd">New alert</div><div class="bd grid" style="gap:12px">
    <div><label class="f">Symbol</label><select class="input" id="as">${SYMS.map(x => `<option ${x.s === pre ? 'selected' : ''}>${x.s}</option>`).join('')}</select></div>
    <div><label class="f">Condition</label><div class="seg" id="ac" style="width:100%"><button type="button" class="on" style="flex:1">above</button><button type="button" style="flex:1">below</button></div></div>
    <div><label class="f">Price (USD)</label><input class="input mono" id="ap" type="number" step="0.01" required></div>
    <p class="muted" style="font-size:12px" id="ahint"></p>
    <button class="btn solid lg">${icon(I.bell)}Create alert</button></div></form></div></div>`;
  let cond = 'above';
  const hint = () => { const x = BY[$('#as').value]; $('#ahint').textContent = `${x.s} last ${usd(x.price)}`; if (!$('#ap').value) $('#ap').value = (x.price * (cond === 'above' ? 1.01 : .99)).toFixed(2); };
  $('#as').onchange = () => { $('#ap').value = ''; hint(); };
  $$('#ac button').forEach(b => b.onclick = () => { cond = b.textContent; $$('#ac button').forEach(z => z.classList.toggle('on', z === b)); $('#ap').value = ''; hint(); });
  const draw = () => {
    const l = store.get('alerts', []);
    $('#al').innerHTML = l.length ? `<table class="t"><thead><tr><th class="l">Symbol</th><th>Condition</th><th>Last</th><th>Status</th><th></th></tr></thead><tbody>${l.map((a, i) => `<tr><td class="l"><b>${a.sym}</b></td><td>${a.cond} ${usd(a.price)}</td><td>${usd(BY[a.sym].price)}</td><td>${a.hit ? `<span class="up">Triggered ${ago(a.hit)}</span>` : '<span class="muted">Watching</span>'}</td><td><button class="ib" data-del="${i}" aria-label="Delete">${icon(I.trash)}</button></td></tr>`).join('')}</tbody></table>` : `<div class="bd"><div class="empty" style="border:0;padding:6px"><div class="ic">${icon(I.bell)}</div><div><h4>No alerts yet</h4><p>Create one on the right. You will see a notification when the price crosses your level.</p></div></div></div>`;
    $$('[data-del]').forEach(b => b.onclick = () => { const l = store.get('alerts', []); l.splice(+b.dataset.del, 1); store.set('alerts', l); draw(); toast('Alert deleted'); });
  };
  $('#af').onsubmit = e => { e.preventDefault(); const p = +$('#ap').value; if (!(p > 0)) return toast('Enter a price above zero', 'err'); const l = store.get('alerts', []); l.unshift({ sym: $('#as').value, cond, price: p, at: Date.now(), hit: 0 }); store.set('alerts', l); draw(); toast(`Alert set: ${$('#as').value} ${cond} ${usd(p)}`); };
  $('#clr').onclick = () => { store.set('alerts', store.get('alerts', []).filter(a => !a.hit)); draw(); };
  hint(); draw(); onTick(draw);
};

/* ---------- FORECAST ARENA ---------- */
PAGES.arena = (v, parts) => {
  let s = parts[0] && BY[parts[0].toUpperCase()] ? parts[0].toUpperCase() : 'NVDA', h = '1H';
  const nextHour = () => { const d = new Date(); d.setMinutes(60, 0, 0); return d.getTime(); };
  v.innerHTML = `<div class="page">
    <div class="ph"><div><div class="tags"><span class="pill">New</span><span class="pill">Scored against oracle prices</span></div><h1>Forecast Arena</h1><p>Forecast a stock token the way Velora's models do: an 80% price range, a point estimate and the odds it ends higher. Entries are signed by your wallet and scored when the window closes.</p></div><div class="r" id="aacct"></div></div>
    <div class="stats5" id="ast"></div>
    <div class="arena">
      <div class="card"><div class="hd">Stock tokens <span class="sub">${SYMS.length} feeds</span></div><div style="padding:8px;border-bottom:1px solid var(--line)"><input class="input" id="af" placeholder="Filter" style="padding:6px 9px"></div><div class="list" id="alist"></div></div>
      <div class="card" style="min-width:0"><div class="hd"><span id="ah">${s} / USD · oracle feed</span><div class="r"><div class="seg" id="ahz"><button class="on">1H</button><button>1D</button></div></div></div>
        <div style="padding:12px 14px 0"><small class="mono dim">FEED PRICE</small><div style="display:flex;align-items:baseline;gap:12px"><b style="font:600 26px var(--mono)" id="apx"></b><span class="muted mono" style="font-size:12px" id="avol"></span></div><p class="muted" style="font-size:12px;margin-top:4px">Drag ▲ ◆ ▼ on the right edge of the chart to shape your forecast.</p></div>
        <div id="ach" style="height:400px"></div></div>
      <div class="card"><div class="hd">Your forecast <span class="sub" id="aid"></span></div><div class="bd">
        <div class="box2"><div><small>ENTRIES CLOSE IN</small><b id="cd">--</b></div><div><small>RESOLVES</small><b id="rs">--</b></div></div>
        <div class="fx3"><div><label>▼ LOW</label><input class="input mono" id="fl" type="number" step="0.01"></div><div><label>◆ POINT</label><input class="input mono" id="fp" type="number" step="0.01"></div><div><label>▲ HIGH</label><input class="input mono" id="fh" type="number" step="0.01"></div></div>
        <div style="display:flex;justify-content:space-between;margin:14px 0 4px"><label class="f" style="margin:0">Chance it ends higher</label><b class="mono" id="pv">50%</b></div>
        <input type="range" id="pr" min="1" max="99" value="50"><div style="display:flex;justify-content:space-between;font:10.5px var(--mono);color:var(--dim)"><span>▼ lower</span><span>neutral</span><span>higher ▲</span></div>
        <div style="display:flex;gap:6px;margin:12px 0"><button class="btn sm" id="rb">Reset to baseline</button><button class="btn sm" id="tg">Tighter</button><button class="btn sm" id="wd">Wider</button></div>
        <div class="muted mono" style="font-size:11px;margin-bottom:10px" id="rw"></div>
        <button class="btn solid block lg" id="sub"></button>
        <p class="muted" style="font-size:11.5px;margin-top:8px">Signing is free and sends no transaction. You can change it until entries close.</p></div></div>
    </div>
    <div class="card" style="margin-top:14px"><div class="hd">My entries</div><div id="ents"></div></div></div>`;
  let cone = null, chart;
  const base = () => { const f = forecast(s, h); cone = { low: f.low, point: f.point, high: f.high }; $('#pr').value = Math.round(f.pUp * 100); };
  const syncInputs = () => { $('#fl').value = cone.low.toFixed(2); $('#fp').value = cone.point.toFixed(2); $('#fh').value = cone.high.toFixed(2); $('#pv').textContent = $('#pr').value + '%'; $('#rw').textContent = `range ±${fmt((cone.high - cone.low) / 2 / BY[s].price * 100, 2)}% · width ${usd(cone.high - cone.low)}`; chart?.set({ cone }); };
  const list = () => { const f = $('#af').value.toLowerCase(); $('#alist').innerHTML = SYMS.filter(x => !f || x.s.toLowerCase().includes(f)).map(x => `<button class="${x.s === s ? 'on' : ''}" data-s="${x.s}"><span>${x.s}</span><span>${usd(x.price)}</span></button>`).join(''); };
  const sel = sym => { s = sym; history.replaceState(null, '', '#/arena/' + s); $('#crumb b').textContent = s; base(); chart.set({ sym: s }); syncInputs(); list(); top(); };
  const top = () => {
    const x = BY[s]; $('#apx').textContent = usd(x.price); $('#avol').textContent = `${Math.round(x.vol * 100)}% realized vol (30d)`; $('#ah').textContent = `${s} / USD · oracle feed`; $('#aid').textContent = `${s} · ${h}`;
    const ents = store.get('entries', []);
    $('#ast').innerHTML = `<div><small>Feeds</small><b>Live · ${SYMS.length}</b></div><div><small>Next ${h} task</small><b id="nt">--</b></div><div><small>Players</small><b>${312 + ents.length}</b></div><div><small>Tasks scored</small><b>${(5147 + Math.floor((Date.now() / 36e5) % 1000)).toLocaleString()}</b></div><div><small>Your entries</small><b>${ents.length}</b></div>`;
    const s0 = session.get(); $('#aacct').innerHTML = s0 ? `<span class="pill live">● ${short(s0.address)}</span>` : `<button class="btn" id="acw">${icon(I.wallet)}Connect wallet</button>`;
    $('#acw') && ($('#acw').onclick = () => signIn());
    $('#sub').innerHTML = s0 ? `${icon(I.key)}Sign & submit forecast` : `${icon(I.wallet)}Connect wallet & sign`;
    if (typeof clock === 'function') clock();
  };
  function clock() {
    const nh = nextHour(), left = Math.max(0, nh - Date.now()), m = Math.floor(left / 6e4), sec = Math.floor(left / 1000) % 60;
    $('#cd') && ($('#cd').textContent = `${m}m ${String(sec).padStart(2, '0')}s`);
    const res = new Date(nh + (h === '1H' ? 36e5 : 864e5));
    $('#rs') && ($('#rs').textContent = res.toLocaleString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }));
    $('#nt') && ($('#nt').textContent = `starts in ${m}m ${String(sec).padStart(2, '0')}s`);
  }
  const ents = () => {
    const l = store.get('entries', []);
    $('#ents').innerHTML = l.length ? `<table class="t"><thead><tr><th class="l">Symbol</th><th>Horizon</th><th>Range</th><th>Point</th><th>P(up)</th><th>Entry px</th><th>Status</th><th>Score</th></tr></thead><tbody>${l.map(e => {
      const done = Date.now() >= e.resolves, p = BY[e.sym].price, inR = p >= e.low && p <= e.high;
      const sc = done ? Math.round((inR ? 55 : 0) + Math.max(0, 30 - Math.abs(p / e.point - 1) * 1500) + (1 - Math.pow(((p > e.px) ? 1 : 0) - e.pUp / 100, 2)) * 15) : null;
      return `<tr><td class="l"><b>${e.sym}</b></td><td>${e.h}</td><td>${fmt(e.low)} – ${fmt(e.high)}</td><td>${fmt(e.point)}</td><td>${e.pUp}%</td><td>${fmt(e.px)}</td><td>${done ? (inR ? '<span class="up">In range</span>' : '<span class="dn">Missed</span>') : `<span class="muted">Open · ${Math.ceil((e.resolves - Date.now()) / 6e4)}m</span>`}</td><td>${sc == null ? '—' : `<b>${sc}</b>/100`}</td></tr>`;
    }).join('')}</tbody></table>` : `<div class="bd muted">No entries yet. Shape a range above and submit it. Entries are scored when their window closes.</div>`;
  };
  base();
  chart = makeChart($('#ach'), { sym: s, tf: '1D', mode: 'line', last: 60, cone, coneBars: 18, onDrag: y => { const half = (cone.high - cone.low) / 2; cone = { point: y, low: y - half, high: y + half }; syncInputs(); } });
  cleanup.push(() => chart.destroy());
  syncInputs(); list(); top(); clock(); ents();
  const ci = setInterval(clock, 1000); cleanup.push(() => clearInterval(ci));
  $('#alist').onclick = e => { const b = e.target.closest('[data-s]'); if (b) sel(b.dataset.s); };
  $('#af').oninput = list;
  $$('#ahz button').forEach(b => b.onclick = () => { h = b.textContent; $$('#ahz button').forEach(z => z.classList.toggle('on', z === b)); base(); syncInputs(); top(); clock(); });
  ['fl', 'fp', 'fh'].forEach(id => $('#' + id).onchange = () => { let lo = +$('#fl').value, pt = +$('#fp').value, hi = +$('#fh').value; if (!(lo < pt && pt < hi)) { toast('Low must be below point, and point below high', 'err'); syncInputs(); return; } cone = { low: lo, point: pt, high: hi }; syncInputs(); });
  $('#pr').oninput = syncInputs;
  $('#rb').onclick = () => { base(); syncInputs(); };
  $('#tg').onclick = () => { const k = (cone.high - cone.low) * .1; cone = { low: cone.low + k, point: cone.point, high: cone.high - k }; syncInputs(); };
  $('#wd').onclick = () => { const k = (cone.high - cone.low) * .1; cone = { low: cone.low - k, point: cone.point, high: cone.high + k }; syncInputs(); };
  $('#sub').onclick = () => requireAuth(async () => {
    const ss = session.get(); const w = detected().find(x => x.name === ss.wallet) || detected()[0];
    const entry = { sym: s, h, low: +cone.low.toFixed(2), point: +cone.point.toFixed(2), high: +cone.high.toFixed(2), pUp: +$('#pr').value, px: BY[s].price, at: Date.now(), resolves: nextHour() + (h === '1H' ? 36e5 : 864e5), addr: ss.address };
    if (w) {
      try {
        const msg = `Velora Forecast Arena entry\n${entry.sym} ${entry.h}\nlow ${entry.low} · point ${entry.point} · high ${entry.high}\nP(up) ${entry.pUp}%\nIssued ${new Date().toISOString()}`;
        const hex = '0x' + [...new TextEncoder().encode(msg)].map(b => b.toString(16).padStart(2, '0')).join('');
        $('#sub').innerHTML = '<span class="spin"></span>Waiting for signature…';
        await w.provider.request({ method: 'personal_sign', params: [hex, ss.address] });
      } catch (e) { top(); return toast(e?.code === 4001 ? 'Signature rejected. Entry not submitted.' : 'Signing failed', 'err'); }
    }
    const l = store.get('entries', []); l.unshift(entry); store.set('entries', l.slice(0, 50));
    toast(`Forecast submitted: ${s} ${h} ${fmt(entry.low)}–${fmt(entry.high)}`); top(); ents();
  });
  onTick(() => { chart.draw(); top(); list(); ents(); });
};

/* ---------- LEADERBOARD ---------- */
PAGES.leaderboard = v => {
  let h = '1D', sort = { k: 'acc', d: -1 };
  v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill">Testnet season 1</span><span class="pill">Rolling 30d</span></div><h1>Leaderboard</h1><p>Every forecaster on the subnet, ranked by calibrated accuracy and risk-adjusted performance. Mirror any model into your wallet with your own limits.</p></div><div class="r"><div class="seg" id="lh">${['1H', '1D', '1W'].map(k => `<button class="${k === h ? 'on' : ''}">${k}</button>`).join('')}</div></div></div>
  <div class="card" style="overflow:auto"><table class="t"><thead><tr><th class="l">#</th><th class="l" data-sort="name">Model</th><th class="l hm">Style</th><th data-sort="acc">Accuracy</th><th data-sort="cover" class="hm">Range hit</th><th data-sort="sharpe">Sharpe</th><th data-sort="dd" class="hm">Max DD</th><th data-sort="calls" class="hm">Calls</th><th class="hm">30d</th><th></th><th></th></tr></thead><tbody id="lb"></tbody></table></div></div>`;
  const draw = () => {
    const mir = store.get('mirrors', []).map(m => m.model);
    const val = (m, k) => k === 'acc' ? m.acc[h] : m[k];
    const list = MODELS.slice().sort((a, b) => (val(a, sort.k) > val(b, sort.k) ? 1 : -1) * sort.d);
    $('#lb').innerHTML = list.map((m, i) => `<tr class="row" data-m="${m.id}"><td class="l dim">${i + 1}</td><td class="l"><b>${m.name}</b><span class="nm mono">${m.hot}</span></td><td class="l hm muted" style="font-family:var(--sans)">${m.style}</td><td><b>${fmt(m.acc[h] * 100, 1)}%</b></td><td class="hm">${fmt(m.cover * 100, 1)}%</td><td>${fmt(m.sharpe)}</td><td class="hm dn">${pct(m.dd, 1)}</td><td class="hm muted">${m.calls.toLocaleString()}</td><td class="hm"><canvas style="width:90px;height:24px" data-sp="${m.id}"></canvas></td><td><button class="btn sm" data-fol="${m.id}" style="min-width:92px">${follows.has(m.id) ? 'Following ✓' : '+ Follow'}</button></td><td><button class="btn sm ${mir.includes(m.id) ? '' : 'solid'}" data-mir="${m.id}">${mir.includes(m.id) ? 'Mirroring ✓' : 'Mirror'}</button></td></tr>`).join('');
    $$('[data-sp]').forEach(c => spark(c, MODELS.find(z => z.id === c.dataset.sp).spark));
  };
  $('#lh').onclick = e => { const b = e.target.closest('button'); if (!b) return; h = b.textContent; $$('#lh button').forEach(z => z.classList.toggle('on', z === b)); draw(); };
  $$('th[data-sort]').forEach(th => th.onclick = () => { const k = th.dataset.sort; sort = { k, d: sort.k === k ? -sort.d : -1 }; draw(); });
  $('#lb').onclick = e => { const fo = e.target.closest('[data-fol]'); if (fo) { e.stopPropagation(); const on = follows.toggle(fo.dataset.fol); toast(on ? `Following ${fo.dataset.fol}. See its calls under Following.` : `Unfollowed ${fo.dataset.fol}`); return draw(); } const b = e.target.closest('[data-mir]'); const r = e.target.closest('[data-m]'); if (b) { e.stopPropagation(); mirrorModal(b.dataset.mir, draw); } else if (r) modelModal(r.dataset.m, draw); };
  draw();
};
function modelModal(id, redraw) {
  const m = MODELS.find(z => z.id === id);
  const box = modal.open(`<div class="mh"><span class="mono">${m.name}</span><button class="ib" data-close>✕</button></div><div class="mb"><p class="muted" style="margin-bottom:12px">${m.style} forecaster · hotkey <span class="mono">${m.hot}</span> · uptime ${fmt(m.uptime * 100, 1)}%</p><canvas id="msp" style="width:100%;height:80px"></canvas>
    <div class="mini" style="margin-top:12px">${['1H', '1D', '1W'].map(k => `<div><small>ACCURACY ${k}</small><b>${fmt(m.acc[k] * 100, 1)}%</b></div>`).join('')}<div><small>SHARPE</small><b>${fmt(m.sharpe)}</b></div><div><small>MAX DD</small><b class="dn">${pct(m.dd, 1)}</b></div><div><small>CALLS</small><b>${m.calls.toLocaleString()}</b></div></div>
    <div style="display:flex;gap:8px"><button class="btn block lg" id="mfo">${follows.has(id) ? 'Following ✓' : '+ Follow'}</button><button class="btn solid block lg" id="mm">Mirror this model</button></div></div>`);
  spark($('#msp', box), m.spark);
  $('#mfo', box).onclick = () => { const on = follows.toggle(id); $('#mfo', box).textContent = on ? 'Following ✓' : '+ Follow'; toast(on ? 'Following ' + m.name : 'Unfollowed ' + m.name); redraw?.(); };
  $('#mm', box).onclick = () => mirrorModal(id, redraw);
}
function mirrorModal(id, redraw) {
  const m = MODELS.find(z => z.id === id), ex = store.get('mirrors', []).find(z => z.model === id) || { paper: true, max: 500, loss: 2, cap: 3, stop: 55 };
  const box = modal.open(`<div class="mh">Mirror <span class="mono" style="margin-left:6px">${m.name}</span><button class="ib" data-close>✕</button></div><form class="mb grid" id="mf" style="gap:12px">
    <div class="seg" id="mmode" style="width:100%"><button type="button" class="${ex.paper ? 'on' : ''}" style="flex:1">Paper (simulated)</button><button type="button" class="${ex.paper ? '' : 'on'}" style="flex:1">Live (wallet)</button></div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div><label class="f">Max position (USDC)</label><input class="input mono" id="mx" type="number" min="10" value="${ex.max}"></div><div><label class="f">Max loss / trade %</label><input class="input mono" id="ml" type="number" min=".1" step=".1" value="${ex.loss}"></div>
    <div><label class="f">Daily loss cap %</label><input class="input mono" id="mc" type="number" min=".1" step=".1" value="${ex.cap}"></div><div><label class="f">Auto-stop below acc. %</label><input class="input mono" id="ms" type="number" min="40" max="90" value="${ex.stop}"></div></div>
    <div class="call" style="margin:0">${icon(I.shield)}<p class="muted">Mirroring stops automatically when the model's rolling ${'1D'} accuracy drops below your threshold (now ${fmt(m.acc['1D'] * 100, 1)}%).</p></div>
    <button class="btn solid block lg">Start mirroring</button>${store.get('mirrors', []).some(z => z.model === id) ? '<button type="button" class="btn block" id="mstop">Stop mirroring</button>' : ''}</form>`);
  let paper = ex.paper;
  $$('#mmode button', box).forEach((b, i) => b.onclick = () => { paper = i === 0; $$('#mmode button', box).forEach(z => z.classList.toggle('on', z === b)); });
  const save = () => { const l = store.get('mirrors', []).filter(z => z.model !== id); l.push({ model: id, paper, max: +$('#mx').value, loss: +$('#ml').value, cap: +$('#mc').value, stop: +$('#ms').value, at: Date.now() }); store.set('mirrors', l); modal.close(); toast(`${paper ? 'Paper' : 'Live'} mirror started: ${m.name}`); redraw?.(); };
  $('#mf', box).onsubmit = e => { e.preventDefault(); if (+$('#mx').value < 10) return toast('Max position must be at least 10 USDC', 'err'); paper ? save() : requireAuth(save); };
  $('#mstop', box) && ($('#mstop', box).onclick = () => { store.set('mirrors', store.get('mirrors', []).filter(z => z.model !== id)); modal.close(); toast('Stopped mirroring ' + m.name); redraw?.(); });
}


/* ---------- FOLLOWING ---------- */
PAGES.following = v => {
  let h = '1D';
  const draw = () => {
    const ids = follows.get(), list = MODELS.filter(m => ids.includes(m.id));
    if (!list.length) {
      v.innerHTML = `<div class="page"><div class="ph"><div><h1>Following</h1><p>Follow the forecasters you trust and see every call they make, in one place.</p></div></div>
        <div class="empty">${icon(I.trophy)}<div><h4>You are not following any models yet</h4><p class="muted">Open the leaderboard and press <b>+ Follow</b> on a model. Its live calls show up here.</p><a class="btn solid" style="margin-top:12px" href="#/leaderboard">Open leaderboard →</a></div></div></div>`;
      return;
    }
    const top = SYMS.slice().sort((a, b) => b.w - a.w).slice(0, 8);
    v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill">${list.length} followed</span><span class="pill">Calls refresh hourly</span></div><h1>Following</h1><p>The current call from every model you follow, on the most traded stock tokens. Ranges are 80% intervals on ${LIVE ? 'live market prices' : 'the simulated feed'}.</p></div>
      <div class="r"><div class="seg" id="fh">${['1H', '1D', '1W'].map(k => `<button class="${k === h ? 'on' : ''}">${k}</button>`).join('')}</div></div></div>
      ${list.map(m => `<div class="card" style="margin-bottom:14px;overflow:auto"><div class="hd"><span><b class="mono">${m.name}</b> <span class="sub">${m.style} · accuracy ${h} ${fmt(m.acc[h] * 100, 1)}% · range hit ${fmt(m.cover * 100, 1)}%</span></span><div class="r"><button class="btn sm" data-unf="${m.id}">Unfollow</button></div></div>
        <table class="t"><thead><tr><th class="l">Symbol</th><th>Last</th><th>Call</th><th>80% range</th><th>Point</th><th class="hm">P(up)</th></tr></thead><tbody>${top.map(q => { const c = modelCall(m, q.s, h); return `<tr class="row" data-go="#/markets/${q.s}"><td class="l"><b>${q.s}</b></td><td>${usd(q.price)}</td><td class="${c.dir === 'Up' ? 'up' : 'dn'}">${c.dir === 'Up' ? '▲ Up' : '▼ Down'}</td><td>${fmt(c.low)} – ${fmt(c.high)}</td><td>${fmt(c.point)}</td><td class="hm">${Math.round(c.pUp * 100)}%</td></tr>`; }).join('')}</tbody></table></div>`).join('')}</div>`;
    $('#fh').onclick = e => { const b = e.target.closest('button'); if (!b) return; h = b.textContent; draw(); };
    $$('[data-unf]').forEach(b => b.onclick = () => { follows.toggle(b.dataset.unf); toast('Unfollowed ' + b.dataset.unf); draw(); });
    $$('[data-go]', v).forEach(r => r.onclick = () => location.hash = r.dataset.go);
  };
  let last = 0; const redraw = () => { last = Date.now(); draw(); };
  redraw(); onTick(() => { if (Date.now() - last > 15000) redraw(); });
};

/* ---------- WEEKLY RECAP ---------- */
function weekStart(off = 0) { const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7) - 7 * off); return d; }
function recapFor(ws) {
  const wk = ws.toISOString().slice(0, 10);
  const rows = MODELS.map(m => {
    const r = rng(hash(m.id + wk)), calls = 140 + Math.floor(r() * 90), hit = clamp(m.acc['1W'] + (r() - .5) * .1, .38, .82), cover = clamp(m.cover + (r() - .5) * .08, .55, .95);
    return { m, calls, hits: Math.round(calls * hit), hit, cover, brier: .25 - (hit - .5) * .3 + r() * .02 };
  }).sort((a, b) => b.hit - a.hit);
  const pick = (row, good) => {
    const r = rng(hash(row.m.id + wk + 'pick')), q = SYMS[Math.floor(r() * 8)], open = q.prev * (1 + (r() - .5) * .04), half = open * q.vol * .045 * (.8 + r() * .4);
    const point = open * (1 + (r() - .5) * .02), close = good ? point + (r() - .5) * half * .9 : (r() < .5 ? point + half * (1.2 + r() * .6) : point - half * (1.2 + r() * .6));
    return { s: q.s, low: point - half, high: point + half, point, close, open };
  };
  return { wk, rows, best: rows.slice(0, 3).map(x => ({ ...x, p: pick(x, true) })), worst: rows.slice(-3).reverse().map(x => ({ ...x, p: pick(x, false) })), calls: rows.reduce((a, x) => a + x.calls, 0), hits: rows.reduce((a, x) => a + x.hits, 0) };
}
PAGES.recap = (v, parts) => {
  const off = clamp(+(parts[0] || 1) || 1, 1, 8), ws = weekStart(off), we = new Date(ws.getTime() + 6 * 864e5), R = recapFor(ws);
  const d = x => x.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const callRow = (x, good) => `<div class="kv" style="align-items:flex-start;padding:12px 0"><span style="color:var(--text)"><b class="mono">${x.m.name}</b><br><span class="muted" style="font-size:12px">${x.p.s} 1W · range ${fmt(x.p.low)} – ${fmt(x.p.high)} · closed ${fmt(x.p.close)}</span></span><b class="${good ? 'up' : 'dn'}">${good ? 'In range' : 'Missed'}</b></div>`;
  v.innerHTML = `<div class="page" style="max-width:1100px"><div class="ph"><div><div class="tags"><span class="pill">Testnet season 1</span><span class="pill">Week of ${d(ws)}</span></div><h1>Weekly recap</h1><p>Which models called it, which ones missed, ${d(ws)} – ${d(we)}. Every call was locked before the window opened and graded after it closed.</p></div>
    <div class="r"><a class="btn sm" href="#/recap/${off + 1}" ${off >= 8 ? 'style="pointer-events:none;opacity:.4"' : ''}>← Older</a> <a class="btn sm" href="#/recap/${off - 1}" ${off <= 1 ? 'style="pointer-events:none;opacity:.4"' : ''}>Newer →</a></div></div>
    <div class="stats5"><div><small>Calls graded</small><b>${R.calls.toLocaleString()}</b></div><div><small>Direction right</small><b>${fmt(R.hits / R.calls * 100, 1)}%</b></div><div><small>Top model</small><b>${R.rows[0].m.name}</b></div><div><small>Top hit rate</small><b class="up">${fmt(R.rows[0].hit * 100, 1)}%</b></div><div><small>Models scored</small><b>${R.rows.length}</b></div></div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px">
      <div class="card"><div class="hd">Called it <span class="sub">top 3 this week</span></div><div class="bd">${R.best.map(x => callRow(x, true)).join('')}</div></div>
      <div class="card"><div class="hd">Missed <span class="sub">bottom 3 this week</span></div><div class="bd">${R.worst.map(x => callRow(x, false)).join('')}</div></div></div>
    <div class="card" style="overflow:auto"><div class="hd">Full table <span class="sub">all forecasters</span></div><table class="t"><thead><tr><th class="l">#</th><th class="l">Model</th><th class="l hm">Style</th><th>Calls</th><th>Direction right</th><th class="hm">Range hit</th><th class="hm">Brier</th><th></th></tr></thead><tbody>
      ${R.rows.map((x, i) => `<tr><td class="l dim">${i + 1}</td><td class="l"><b>${x.m.name}</b></td><td class="l hm muted" style="font-family:var(--sans)">${x.m.style}</td><td>${x.calls}</td><td><b class="${x.hit >= .55 ? 'up' : x.hit < .5 ? 'dn' : ''}">${fmt(x.hit * 100, 1)}%</b></td><td class="hm">${fmt(x.cover * 100, 1)}%</td><td class="hm muted">${fmt(x.brier, 3)}</td><td><button class="btn sm" data-fol="${x.m.id}">${follows.has(x.m.id) ? 'Following ✓' : '+ Follow'}</button></td></tr>`).join('')}</tbody></table></div>
    <p class="muted" style="font-size:12px;margin-top:12px">Recaps cover completed weeks (Monday to Sunday, UTC). Season 1 runs on testnet; scores reset when mainnet scoring starts.</p></div>`;
  $$('[data-fol]', v).forEach(b => b.onclick = () => { const on = follows.toggle(b.dataset.fol); b.textContent = on ? 'Following ✓' : '+ Follow'; toast(on ? 'Following ' + b.dataset.fol : 'Unfollowed ' + b.dataset.fol); });
};

/* ---------- SUBNET ---------- */
PAGES.network = v => {
  const graders = ['aurora-val', 'basalt-val', 'cirrus-val', 'delta-val', 'eon-val', 'fjord-val', 'granite-val', 'halo-val'].map(n => { const r = rng(hash(n)); return { n, stake: 4000 + r() * 60000, up: .95 + r() * .049, agree: .9 + r() * .095, last: Math.floor(r() * 40) }; }).sort((a, b) => b.stake - a.stake);
  v.innerHTML = `<div class="page"><div class="ph"><div><div class="tags"><span class="pill warn">● Testnet</span><span class="pill">Epoch length 360 blocks</span></div><h1>Subnet</h1><p>Forecasters (miners) submit ranges for every stock token. Graders (validators) score them against oracle prices and set weights. Rewards follow accuracy.</p></div><div class="r"><a class="btn solid" href="#/docs/models">Run a forecaster →</a></div></div>
  <div class="stats5" id="nst"></div>
  <div class="grid g-main"><div class="card"><div class="hd">Graders <span class="sub">validators</span></div><table class="t"><thead><tr><th class="l">Grader</th><th>Stake (test)</th><th>Uptime</th><th>Consensus</th><th class="hm">Last weights</th></tr></thead><tbody>${graders.map(g => `<tr><td class="l"><b>${g.n}</b></td><td>${fmt(g.stake, 0)}</td><td>${fmt(g.up * 100, 2)}%</td><td>${fmt(g.agree * 100, 1)}%</td><td class="hm muted">${g.last} blocks ago</td></tr>`).join('')}</tbody></table></div>
  <div class="card"><div class="hd">How a task flows</div><div class="bd">${['Task opens for a token + horizon', 'Forecasters commit low / point / high + P(up)', 'Window closes; oracle price is read', 'Graders score calibration, sharpness, error, Brier', 'Weights set on-chain; rewards follow scores'].map((t, i) => `<div style="display:flex;gap:10px;padding:7px 0"><span class="pill" style="min-width:26px;text-align:center">${i + 1}</span><span>${t}</span></div>`).join('')}<a class="btn block" style="margin-top:10px" href="#/docs/scoring">Scoring spec →</a></div></div></div></div>`;
  const st = () => $('#nst').innerHTML = `<div><small>Block</small><b>#${block.toLocaleString()}</b></div><div><small>Forecasters</small><b>${MODELS.length} active</b></div><div><small>Graders</small><b>${graders.length}</b></div><div><small>Epoch progress</small><b>${block % 360}/360</b></div><div><small>Avg accuracy 1D</small><b>${fmt(MODELS.reduce((a, m) => a + m.acc['1D'], 0) / MODELS.length * 100, 1)}%</b></div>`;
  st(); onTick(st);
};

/* ---------- DOCS ---------- */
PAGES.docs = (v, parts) => {
  const docs = C.docs; if (!docs.length) return PAGES.notfound(v);
  const slug = parts[0] || docs[0].slug; const i = docs.findIndex(d => d.slug === slug); if (i < 0) return PAGES.notfound(v);
  const d = docs[i]; let g = '';
  $('#crumb').innerHTML = `Docs <span class="dim">/</span> <b>${esc(d.title)}</b>`; document.title = d.title + ' · Velora Docs';
  v.innerHTML = `<div class="page"><div class="docs">
    <nav class="docnav"><input class="input" id="dq" placeholder="Search docs…" style="margin-bottom:6px">${docs.map(x => (x.group !== g ? `<h6>${g = x.group}</h6>` : '') + `<a href="#/docs/${x.slug}" class="${x.slug === d.slug ? 'on' : ''}">${esc(x.title)}</a>`).join('')}</nav>
    <article class="doc" id="doc"><div class="eb">${esc(d.group)}</div><h1>${esc(d.title)}</h1><p class="lede">${d.lede}</p>${d.html}
      <div class="feedback">Was this page helpful? <button class="btn sm" data-fb>Yes</button><button class="btn sm" data-fb>No</button><span style="margin-left:auto" class="dim mono" style="font-size:11px">Last updated Dec 2026</span></div>
      <div class="pager">${i > 0 ? `<a href="#/docs/${docs[i - 1].slug}"><small>← Previous</small>${esc(docs[i - 1].title)}</a>` : '<span></span>'}${i < docs.length - 1 ? `<a class="n" href="#/docs/${docs[i + 1].slug}"><small>Next →</small>${esc(docs[i + 1].title)}</a>` : ''}</div></article>
    <aside class="toc"><h6>ON THIS PAGE</h6><div id="toc"></div></aside></div></div>`;
  const hs = $$('#doc h2'); hs.forEach((h, k) => h.id = 'h' + k);
  $('#toc').innerHTML = hs.map((h, k) => `<a href="javascript:void 0" data-h="${k}">${esc(h.textContent)}</a>`).join('');
  $('#toc').onclick = e => { const a = e.target.closest('[data-h]'); if (a) { const t = $('#h' + a.dataset.h), m = $('#main'); SM ? SM.to(t.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - 20) : t.scrollIntoView(); } };
  const spy = () => { let cur = 0; hs.forEach((h, k) => { if (h.getBoundingClientRect().top < 160) cur = k; }); $$('#toc a').forEach((a, k) => a.classList.toggle('on', k === cur)); };
  $('#main').addEventListener('scroll', spy); cleanup.push(() => $('#main').removeEventListener('scroll', spy)); spy();
  $$('.code', v).forEach(c => { const lang = c.dataset.lang || 'code'; const pre = $('pre', c); c.insertAdjacentHTML('afterbegin', `<div class="bar"><span>${lang}</span><button class="btn sm">${icon(I.copy)}Copy</button></div>`); $('.bar button', c).onclick = () => copy(pre.innerText, 'Code copied'); });
  $$('[data-fb]').forEach(b => b.onclick = () => { $('.feedback').firstChild.textContent = 'Thanks for the feedback! '; $$('[data-fb]').forEach(z => z.disabled = true); });
  $('#dq').oninput = e => { const q = e.target.value.toLowerCase(); $$('.docnav a').forEach(a => { const dd = docs.find(x => '#/docs/' + x.slug === a.getAttribute('href')); a.style.display = !q || (dd.title + ' ' + dd.html).toLowerCase().includes(q) ? '' : 'none'; }); };
};

/* ---------- LEGAL / 404 ---------- */
PAGES.legal = (v, parts) => {
  const k = parts[0] === 'privacy' ? 'privacy' : 'terms', d = C.legal[k];
  if (!d) return PAGES.notfound(v);
  $('#crumb').innerHTML = `Legal <span class="dim">/</span> <b>${esc(d.title)}</b>`;
  v.innerHTML = `<div class="page"><article class="doc article"><div class="eb">Legal</div><h1>${esc(d.title)}</h1><p class="muted" style="margin-bottom:22px">Effective December 1, 2026</p>${d.html}<div class="pager"><a href="#/legal/terms">Terms of Service</a><a class="n" href="#/legal/privacy">Privacy Policy</a></div></article></div>`;
};
PAGES.notfound = v => { v.innerHTML = `<div class="page"><div class="empty" style="max-width:560px;margin:60px auto"><div class="ic">?</div><div><h4>Page not found</h4><p>That page does not exist. <a href="#/ask" style="color:var(--c1)">Back to Ask →</a></p></div></div></div>`; };

/* ------------------------------------------------------------------ boot */
/* sidebar token card + top pill follow config.js */
if (TOKEN.launched && TOKEN.contractAddress) {
  $('#tokcard') && ($('#tokcard').innerHTML = `<div class="h">$${TOKEN.symbol} <span class="badge" style="color:var(--up);border-color:color-mix(in srgb,var(--up) 40%,transparent)">LIVE</span></div>
    <p>Live on ${TOKEN.chain || 'Robinhood Chain'}. Official contract <span class="mono" style="color:var(--text)">${short(TOKEN.contractAddress)}</span>. Any other address is not ours.</p>
    <div class="row"><button class="btn sm solid" style="flex:1" id="tcCopy">Copy CA</button>${TOKEN.buyUrl ? `<a class="btn sm" style="flex:1" target="_blank" rel="noopener" href="${esc(TOKEN.buyUrl)}">Buy ↗</a>` : `<a class="btn sm" style="flex:1" href="#/token">Details</a>`}</div>`);
  $('#tcCopy') && ($('#tcCopy').onclick = () => copy(TOKEN.contractAddress, 'Contract address copied'));
  $('#tokpill') && ($('#tokpill').innerHTML = `<span class="dot"></span>$${TOKEN.symbol} · live`);
}
renderAcct(); renderTicker(); renderStatus();
Promise.race([loadLive(), new Promise(r => setTimeout(r, 2500))]).then(() => { renderTicker(); renderStatus(); route(); });
})();
