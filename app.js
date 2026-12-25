/* Luyện thi AI Thực chiến: ứng dụng một trang, không cần build. */
(() => {
'use strict';

/* ---------- hằng số ---------- */
const CD_URL = 'https://hieubui2409.github.io/ai20k-exam-prep/';
const CD_REPO = 'https://github.com/hieubui2409/ai20k-exam-prep';
const KEY = 'luyen-thi-ai-v1';
const L = 'ABCDEFGH';
const ML = ['A', 'B', 'C', 'D'];
const MODS = {
  A: {name: 'Toán & Tư duy định lượng', short: 'Toán', n60: 9, n30: 5},
  B: {name: 'Lập trình & Xử lý dữ liệu', short: 'Lập trình', n60: 18, n30: 9},
  C: {name: 'Kiến thức AI & Sản phẩm AI', short: 'AI & sản phẩm', n60: 22, n30: 11},
  D: {name: 'Logic, Đạo đức & Hành vi', short: 'Logic & đạo đức', n60: 11, n30: 5}
};
const LV = {1: 'Nhận biết', 2: 'Thông hiểu', 3: 'Vận dụng', 4: 'Vận dụng cao'};
const LVMAP = {'nhan-biet': 1, 'thong-hieu': 2, 'van-dung': 3, 'van-dung-cao': 4};
const GM = {toan: 'A', code: 'B', ai: 'C', logic: 'D'};
const PLAN = [
  ['Làm 1 đề trộn 60 câu để đo trình độ', 'Chưa cần ôn trước. Xem điểm từng module để biết chỗ yếu.'],
  ['Module C (37%): ML, LLM, RAG, MLOps', 'Đọc sổ tay kiến thức rồi luyện 40 câu module C.'],
  ['Module B (30%): Python, pandas, NumPy, SQL', 'Chú ý các câu đoán kết quả code và SQL JOIN.'],
  ['Làm 2 đề ĐGNL cộng đồng, chữa kỹ từng câu sai', 'Đọc phần lời giải chi tiết, không chỉ xem đáp án.'],
  ['Module A và D: công thức, logic, luật dữ liệu', 'Bayes, phân phối chuẩn, Big-O, phản đảo, nguyên tắc dữ liệu cá nhân.'],
  ['Xoá sạch danh sách câu sai, làm đề cuối', 'Mỗi câu sai cần làm đúng 2 lần mới rời danh sách.']
];

/* ---------- tiện ích ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmtN = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
const pctTxt = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(arr, r = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function todayLocal() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function parseDay(s) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function dayStr(d) { return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
function mmss(ms) { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }

/* ---------- markdown an toàn cho đề cộng đồng ---------- */
function protectMath(src) {
  const store = [];
  const s = String(src || '').replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$(?![\s$])[^$\n]+?\$/g, m => { store.push(m); return 'XQMATHQX' + (store.length - 1) + 'XQENDQX'; });
  return {s, back: h => h.replace(/XQMATHQX(\d+)XQENDQX/g, (_, i) => esc(store[+i]))};
}
function clean(h) {
  if (!window.DOMPurify) return null;
  return window.DOMPurify.sanitize(h);
}
function md(src) {
  if (!src) return '';
  const p = protectMath(src);
  let h;
  if (window.marked && window.DOMPurify) {
    h = p.back(window.marked.parse(p.s, {gfm: true, breaks: false, async: false}));
    h = clean(h);
  } else {
    h = '<p style="white-space:pre-wrap">' + esc(src) + '</p>';
  }
  return h.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
}
function mdi(src) {
  if (!src) return '';
  const p = protectMath(src);
  if (window.marked && window.DOMPurify) return clean(p.back(window.marked.parseInline(p.s, {gfm: true, async: false})));
  return esc(src);
}
const T = (q, f) => q.fmt === 'md' ? md(q[f]) : (q[f] || '');
const TI = (q, s) => q.fmt === 'md' ? mdi(s) : (s || '');

/* ---------- ngân hàng câu hỏi ---------- */
const KT = window.KT || {topics: []};
const TOPICS = {};
KT.topics.forEach(t => { TOPICS[t.key] = Object.assign({src: 'mine'}, t); });
let BANK = [];
let BYID = {};
let CDX = [];
let cd = {state: 'idle', bytes: 0, err: '', saved: 0};

function reindex() { BYID = {}; BANK.forEach(q => { BYID[q.id] = q; }); }
function addMine() {
  const raw = [].concat(window.BANK_A || [], window.BANK_B || [], window.BANK_C || [], window.BANK_D || [], window.BANK_TL || [], window.BANK_CT || []);
  raw.forEach(q => {
    const t = TOPICS[q.t] || {};
    BANK.push(Object.assign({src: 'mine', fmt: 'html', lv: 2, type: 'mcq', pts: 1}, q, {id: 'M-' + q.id, m: q.m || t.m || 'C'}));
  });
  reindex();
}
function normCD(e, q) {
  const m = e.kind === 'full' ? q.module : GM[e.group];
  if (!MODS[m]) return null;
  const n = {
    id: q.id, src: 'cd', fmt: 'md', m, t: e.kind === 'full' ? 'cd-full-' + m : 'cd-' + e.id,
    lv: LVMAP[q.level] || 2, pts: +q.points || 1, q: q.prompt, k: q.explanation, d: q.long, ref: q.ref, exam: e.id
  };
  if (q.type === 'mcq') {
    const opts = q.options || [];
    n.type = 'mcq';
    n.o = opts.map(o => o.text);
    n.a = opts.findIndex(o => o.key === q.answer);
    n.w = opts.map(o => o.key === q.answer ? null : ((q.distractors || {})[o.key] || null));
    if (n.a < 0) return null;
  } else if (q.type === 'numeric') {
    n.type = 'num'; n.ans = +q.value; n.tol = +q.tol || 0; n.unit = q.unit || ''; n.mist = q.mistakes || null;
  } else if (q.type === 'output') {
    n.type = 'out'; n.ans = String(q.value); n.acc = (q.accept || []).map(String); n.ic = !!q.ignore_case; n.mist = q.mistakes || null;
  } else if (q.type === 'essay' || q.type === 'code') {
    n.type = 'essay'; n.code = q.type === 'code'; n.model = q.model_answer || ''; n.rub = (q.rubric || []).map(r => ({c: r.criterion, p: +r.points || 1}));
    if (n.code && n.model && !/```/.test(n.model)) n.model = '```python\n' + n.model + '\n```';
  } else return null;
  return n;
}
function parseExams(text) {
  const at = text.indexOf('const EXAMS=');
  if (at < 0) throw new Error('Không tìm thấy dữ liệu đề');
  const start = text.indexOf('[', at);
  let depth = 0, inS = false, bs = false, end = -1;
  for (let j = start; j < text.length; j++) {
    const c = text.charCodeAt(j);
    if (inS) { if (bs) bs = false; else if (c === 92) bs = true; else if (c === 34) inS = false; continue; }
    if (c === 34) inS = true;
    else if (c === 91 || c === 123) depth++;
    else if (c === 93 || c === 125) { depth--; if (depth === 0) { end = j; break; } }
  }
  if (end < 0) throw new Error('Dữ liệu đề không đầy đủ');
  return JSON.parse(text.slice(start, end + 1));
}
function ingest(exams) {
  const out = [];
  CDX = [];
  ML.forEach(m => { TOPICS['cd-full-' + m] = {key: 'cd-full-' + m, m, name: 'ĐGNL cộng đồng · ' + MODS[m].short, src: 'cd'}; });
  exams.forEach(e => {
    const ids = [];
    (e.questions || []).forEach(q => { const n = normCD(e, q); if (n) { out.push(n); ids.push(n.id); } });
    if (e.kind === 'topic') TOPICS['cd-' + e.id] = {key: 'cd-' + e.id, m: GM[e.group], name: e.code + ' · ' + e.title, src: 'cd'};
    const mods = {};
    ids.forEach(id => { const q = out.find(x => x.id === id); mods[q.m] = (mods[q.m] || 0) + 1; });
    CDX.push({id: e.id, code: e.code, title: e.title, kind: e.kind, group: e.group, min: e.duration_minutes || (e.kind === 'full' ? 90 : 45), total: e.total_points || 100, ids, mods, desc: e.desc || ''});
  });
  BANK = BANK.filter(q => q.src !== 'cd').concat(out);
  reindex();
}
async function readText(r) {
  if (!r.body || !r.body.getReader || !window.TextDecoder) return r.text();
  const reader = r.body.getReader(), dec = new TextDecoder();
  let s = '', last = 0;
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    cd.bytes += value.length;
    s += dec.decode(value, {stream: true});
    if (Date.now() - last > 150) { last = Date.now(); paintCdStatus(); }
  }
  return s + dec.decode();
}
async function loadCD(force) {
  if (cd.state === 'loading') return;
  cd = {state: 'loading', bytes: 0, err: '', saved: 0};
  paintCdStatus();
  let cache = null, text = null;
  try { if (window.caches) cache = await caches.open('ai20k-v1'); } catch (e) { cache = null; }
  try {
    const savedAt = +(lsGet('cdSaved') || 0);
    if (cache && !force) {
      const hit = await cache.match(CD_URL);
      if (hit && Date.now() - savedAt < 86400000) { text = await hit.text(); cd.saved = savedAt; }
    }
    if (!text) {
      const r = await fetch(CD_URL, {cache: 'no-cache'});
      if (!r.ok) throw new Error('HTTP ' + r.status);
      text = await readText(r);
      if (cache) { try { await cache.put(CD_URL, new Response(text, {headers: {'content-type': 'text/html; charset=utf-8'}})); lsSet('cdSaved', String(Date.now())); cd.saved = Date.now(); } catch (e) { /* bộ nhớ đầy */ } }
    }
    ingest(parseExams(text));
    cd.state = 'ok';
  } catch (e) {
    if (cache && !text) {
      try { const hit = await cache.match(CD_URL); if (hit) { ingest(parseExams(await hit.text())); cd.state = 'ok'; cd.saved = +(lsGet('cdSaved') || 0); } } catch (e2) { /* bỏ qua */ }
    }
    if (cd.state !== 'ok') { cd.state = 'error'; cd.err = e && e.message || 'lỗi mạng'; }
  }
  render({keep: true});
}
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* riêng tư */ } }

/* ---------- trạng thái ---------- */
const fresh = () => ({st: {}, wrong: {}, hist: [], exam: null, prac: null, examDate: '2026-12-26', plan: {}, essay: {}, pf: {src: 'all', mods: [], topics: [], mode: 'new', n: 20}, rf: 'all'});
let S = fresh();
function save() { lsSet(KEY, JSON.stringify(S)); }
function boot(d) {
  let saved = null;
  try { saved = JSON.parse(lsGet(KEY) || 'null'); } catch (e) { saved = null; }
  S = Object.assign(fresh(), (d && d.st) ? d : (saved || {}));
  S.pf = Object.assign(fresh().pf, S.pf || {});
  addMine();
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => S);
  bind();
  route();
  loadCD(false);
  setInterval(tick, 1000);
}

/* ---------- chấm điểm ---------- */
function nums(raw) {
  let s = String(raw == null ? '' : raw).trim().replace(/\s/g, '').replace(/[−–]/g, '-');
  if (!s) return [];
  const pct = /%$/.test(s);
  if (pct) s = s.slice(0, -1);
  const out = [];
  let m = /^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/.exec(s);
  if (m) { const b = +m[2].replace(',', '.'); if (b) out.push(+m[1].replace(',', '.') / b); }
  else if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) { out.push(+s.replace(/[.,]/g, '')); if (!/[.,].*[.,]/.test(s)) out.push(+s.replace(',', '.')); }
  else { const t = s.replace(',', '.'); if (/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(t)) out.push(+t); }
  return out.map(v => ({v, pct}));
}
function numOk(q, raw) {
  const ans = [].concat(q.ans), tol = (+q.tol || 0) + 1e-9;
  return nums(raw).some(({v, pct}) => {
    const c = [v];
    if (q.unit === '%') c.push(v * 100); else if (pct) c.push(v / 100);
    return c.some(x => ans.some(a => Math.abs(x - a) <= tol));
  });
}
function outOk(q, raw) {
  const n1 = s => { let t = String(s == null ? '' : s).trim().replace(/[“”"]/g, "'").replace(/\s+/g, ' '); return q.ic ? t.toLowerCase() : t; };
  const n2 = s => n1(s).replace(/\s/g, '');
  const v = String(raw == null ? '' : raw);
  if (!v.trim()) return false;
  return [q.ans].concat(q.acc || []).some(a => n1(a) === n1(v) || n2(a) === n2(v));
}
function isRight(q, v) {
  if (!q) return false;
  if (q.type === 'mcq') return v === q.a;
  if (q.type === 'num') return numOk(q, v);
  if (q.type === 'out') return outOk(q, v);
  return false;
}
const blank = (q, v) => q.type === 'mcq' ? v === undefined || v === null : !String(v == null ? '' : v).trim();
function record(q, right) {
  const s = S.st[q.id] || {n: 0, c: 0};
  s.n++; if (right) s.c++; s.t = Date.now();
  S.st[q.id] = s;
  if (!right) S.wrong[q.id] = 2;
  else if (S.wrong[q.id]) { S.wrong[q.id]--; if (S.wrong[q.id] <= 0) delete S.wrong[q.id]; }
}
function rubScore(q, marks) { return (q.rub || []).reduce((s, r, k) => s + ((marks || [])[k] ? r.p : 0), 0); }
function rubMax(q) { return (q.rub || []).reduce((s, r) => s + r.p, 0); }

/* ---------- tạo đề ---------- */
const autoPool = () => BANK.filter(q => q.type !== 'essay');
function makeMix(n, seed) {
  seed = seed || (1000 + Math.floor(Math.random() * 9000));
  const r = rng(seed * 7919 + n);
  const ids = [], ord = {};
  ML.forEach(m => {
    const want = n === 60 ? MODS[m].n60 : MODS[m].n30;
    const groups = {};
    shuffle(autoPool().filter(q => q.m === m), r).forEach(q => { (groups[q.t] = groups[q.t] || []).push(q); });
    const keys = shuffle(Object.keys(groups).sort(), r);
    const pick = [];
    while (pick.length < want && keys.some(k => groups[k].length)) {
      for (const k of keys) { if (groups[k].length && pick.length < want) pick.push(groups[k].shift()); }
    }
    pick.forEach(q => { ids.push(q.id); if (q.type === 'mcq') ord[q.id] = shuffle(q.o.map((_, i) => i), r); });
  });
  return {kind: 'mix', code: 'TRON' + n + '-' + seed, title: n === 60 ? 'Đề trộn 60 câu' : 'Đề nhanh 30 câu', ids, ord, min: n === 60 ? 90 : 45, total: ids.length, usePts: false};
}
function makeCD(eid, seed) {
  const e = CDX.find(x => x.id === eid);
  if (!e) return null;
  seed = seed === 0 ? 0 : (seed || (1000 + Math.floor(Math.random() * 9000)));
  const r = rng(seed * 104729 + eid.length);
  const ids = [], ord = {};
  const byMod = {};
  e.ids.forEach(id => { const q = BYID[id]; const k = e.kind === 'full' ? q.m : id.split('-')[1][0]; (byMod[k] = byMod[k] || []).push(q); });
  Object.keys(byMod).sort().forEach(k => {
    (seed === 0 ? byMod[k] : shuffle(byMod[k], r)).forEach(q => {
      ids.push(q.id);
      if (q.type === 'mcq') ord[q.id] = seed === 0 ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i), r);
    });
  });
  const total = ids.reduce((s, id) => s + BYID[id].pts, 0);
  return {kind: 'cd', eid, code: eid + '-' + String(seed).padStart(4, '0'), title: e.code + ' · ' + e.title, ids, ord, min: e.min, total, usePts: true};
}
function startExam(ex) {
  if (!ex || !ex.ids.length) { alertBox('Chưa có đủ câu hỏi để tạo đề. Hãy chờ tải xong đề cộng đồng.'); return; }
  S.exam = Object.assign(ex, {ans: {}, flag: {}, rub: {}, i: 0, start: Date.now(), deadline: Date.now() + ex.min * 60000, done: false, used: 0});
  S.rf = 'all';
  save();
  go('#thi', true);
}
function openByCode(raw) {
  const s = String(raw || '').trim().toUpperCase();
  let m = /^TRON(60|30)-(\d{1,6})$/.exec(s);
  if (m) return startExam(makeMix(+m[1], +m[2]));
  m = /^([A-Z]\d{2})-(\d{1,6})$/.exec(s);
  if (m && CDX.find(e => e.id === m[1])) return startExam(makeCD(m[1], +m[2]));
  alertBox('Mã đề không hợp lệ hoặc đề cộng đồng chưa tải xong. Ví dụ: TRON60-4821 hoặc E01-4821.');
}
function examScore(ex) {
  let got = 0, max = 0;
  const mods = {};
  ex.ids.forEach(id => {
    const q = BYID[id];
    if (!q) return;
    const p = ex.usePts ? q.pts : 1;
    let g = 0;
    if (q.type === 'essay') g = rubMax(q) ? rubScore(q, ex.rub[id]) / rubMax(q) * p : 0;
    else g = isRight(q, ex.ans[id]) ? p : 0;
    got += g; max += p;
    const mm = mods[q.m] = mods[q.m] || [0, 0];
    mm[0] += g; mm[1] += p;
  });
  return {got, max, pct: max ? got / max * 100 : 0, mods};
}
function submitExam() {
  const ex = S.exam;
  if (!ex || ex.done) return;
  ex.done = true;
  ex.used = Math.min(ex.min * 60000, Date.now() - ex.start);
  ex.ids.forEach(id => { const q = BYID[id]; if (q && q.type !== 'essay' && !blank(q, ex.ans[id])) record(q, isRight(q, ex.ans[id])); });
  const sc = examScore(ex);
  const t = todayLocal();
  S.hist.unshift({code: ex.code, title: ex.title, pct: sc.pct, got: sc.got, max: sc.max, n: ex.ids.length, used: ex.used, date: dayStr(t), mods: sc.mods});
  S.hist = S.hist.slice(0, 30);
  save();
  closeSheet();
  render();
  scrollTo(0, 0);
}
function syncHist() {
  const ex = S.exam;
  if (!ex || !ex.done || !S.hist[0] || S.hist[0].code !== ex.code) return;
  const sc = examScore(ex);
  Object.assign(S.hist[0], {pct: sc.pct, got: sc.got, mods: sc.mods});
}

/* ---------- luyện tập ---------- */
function startPractice(o) {
  let pool;
  if (o.ids) pool = o.ids.map(id => BYID[id]).filter(Boolean);
  else {
    pool = BANK.filter(q => q.type !== 'essay' && (o.src === 'all' || q.src === o.src) && (!o.mods.length || o.mods.includes(q.m)) && (!o.topics.length || o.topics.includes(q.t)));
    if (o.mode === 'wrong') pool = pool.filter(q => S.wrong[q.id]);
    pool = shuffle(pool);
    if (o.mode === 'new') pool.sort((a, b) => (S.st[a.id] ? 1 : 0) - (S.st[b.id] ? 1 : 0));
    pool = pool.slice(0, o.n);
  }
  if (!pool.length) { alertBox(o.mode === 'wrong' ? 'Không có câu sai nào trong phạm vi đã chọn.' : 'Không có câu hỏi phù hợp. Hãy chọn thêm module hoặc chủ đề.'); return; }
  const prac = {ids: pool.map(q => q.id), i: 0, ord: {}, ans: {}, rev: {}, label: o.label || 'Luyện tập', ct: !!o.ct, done: false};
  pool.forEach(q => { if (q.type === 'mcq') prac.ord[q.id] = shuffle(q.o.map((_, i) => i)); });
  S.prac = prac;
  save();
  go('#luyen', true);
}

/* ---------- hiển thị câu hỏi ---------- */
const topicName = q => (TOPICS[q.t] || {}).name || '';
function fmtAns(q) {
  const v = String(q.ans).replace('.', ',');
  return v + (q.unit ? ' ' + esc(q.unit) : '') + (q.tol ? ' <span class="muted small">(sai số cho phép ±' + String(q.tol).replace('.', ',') + ')</span>' : '');
}
function optsHtml(q, perm, val, reveal) {
  return '<div class="opts" role="radiogroup">' + perm.map((oi, pos) => {
    const c = ['opt'];
    if (val === oi) c.push('sel');
    if (reveal && oi === q.a) c.push('key');
    if (reveal && val === oi && oi !== q.a) c.push('miss');
    return `<button type="button" class="${c.join(' ')}" data-act="opt" data-oi="${oi}" role="radio" aria-checked="${val === oi}"${reveal ? ' disabled' : ''}><b>${L[pos]}</b><span>${TI(q, q.o[oi])}</span></button>`;
  }).join('') + '</div>';
}
function explainHtml(q, o) {
  let head;
  if (q.type === 'mcq') head = 'Đáp án ' + L[o.perm.indexOf(q.a)];
  else if (q.type === 'num') head = 'Đáp án: ' + fmtAns(q);
  else if (q.type === 'out') head = 'Kết quả đúng: <code>' + esc(q.ans) + '</code>';
  else head = 'Đáp án mẫu và barem';
  const bad = q.type !== 'essay' && !isRight(q, o.val);
  let why = '';
  if (q.type === 'mcq' && q.w) why = o.perm.map((oi, pos) => oi !== q.a && q.w[oi] ? `<li><b>${L[pos]}</b> sai: ${TI(q, q.w[oi])}</li>` : '').join('');
  if (q.mist) why = q.mist.map(m => `<li><b>${esc(String(m.value))}</b>: ${TI(q, m.why)}</li>`).join('');
  let essay = '';
  if (q.type === 'essay') {
    const marks = o.marks || [];
    essay = `<div class="d" style="padding:0">${T(q, 'model')}</div><p style="margin:14px 0 4px"><strong>Tự chấm theo barem</strong> <span class="muted small">(tick ý bạn đạt: ${fmtN(rubScore(q, marks))}/${fmtN(rubMax(q))} điểm)</span></p><div class="rub">` +
      (q.rub || []).map((r, k) => `<label><input type="checkbox" data-rub="${k}"${marks[k] ? ' checked' : ''}><span>${TI(q, r.c)} <span class="muted small">(${fmtN(r.p)}đ)</span></span></label>`).join('') + '</div>';
  }
  const src = q.src === 'cd' ? `<p class="small muted" style="margin-top:10px">Câu hỏi từ <a href="${CD_URL}" target="_blank" rel="noopener">AI20K Exam Prep</a> (cộng đồng, tác giả hieubui2409).</p>` : '';
  return `<div class="ex${bad ? ' bad' : ''}"><p class="k"><strong>${head}</strong></p>${q.k ? `<div class="kx">${T(q, 'k')}</div>` : ''}${why ? `<ul class="why">${why}</ul>` : ''}${essay}` +
    (q.d ? `<details${o.open === false ? '' : ' open'}><summary>${q.dt || 'Lời giải chi tiết'}</summary><div class="d">${T(q, 'd')}</div></details>` : '') +
    (q.ref ? `<p class="small muted" style="margin:10px 0 0">Đọc thêm: ${TI(q, q.ref)}</p>` : '') + src + '</div>';
}
function qHtml(q, o) {
  const right = o.reveal && q.type !== 'essay' ? isRight(q, o.val) : null;
  let res = '';
  if (o.reveal && q.type !== 'essay') res = `<span class="res">${right ? 'Đúng' : blank(q, o.val) ? 'Chưa làm' : 'Sai'}${o.pts ? ' · ' + (right ? '+' + fmtN(o.pts) : '0') : ''}</span>`;
  if (o.reveal && q.type === 'essay') res = `<span class="res">Tự chấm ${fmtN(rubScore(q, o.marks))}/${fmtN(rubMax(q))}</span>`;
  const meta = `<div class="qmeta"><span class="n">Câu ${o.n}${o.total ? '/' + o.total : ''}</span><span>Module ${q.m} · ${esc(topicName(q))}</span><span class="lv">${LV[q.lv] || ''}</span>${o.pts && !o.reveal ? `<span>${fmtN(o.pts)} điểm</span>` : ''}${res}` +
    (o.mode === 'exam' && !o.reveal ? `<button type="button" class="flagb${o.flag ? ' on' : ''}" data-act="flag">${o.flag ? 'Đã đánh dấu' : 'Đánh dấu'}</button>` : '') + '</div>';
  let body = '';
  if (q.type === 'mcq') body = optsHtml(q, o.perm, o.val, o.reveal);
  else if (q.type === 'num' || q.type === 'out') {
    body = `<div class="num${o.reveal ? (right ? ' ok' : ' bad') : ''}"><input id="ansin" data-qid="${q.id}" ${q.type === 'num' ? 'inputmode="decimal"' : 'autocapitalize="off" spellcheck="false"'} autocorrect="off" enterkeyhint="done" autocomplete="off" placeholder="${q.type === 'num' ? 'Nhập số' : 'Nhập kết quả in ra'}" value="${esc(o.val || '')}"${o.reveal ? ' disabled' : ''} aria-label="Câu trả lời">${q.unit ? `<span>${esc(q.unit)}</span>` : ''}</div>`;
    if (q.type === 'num' && !o.reveal) body += '<p class="small muted" style="margin:8px 0 0">Có thể nhập 0,75 · 0.75 · 75% · 3/4.</p>';
    if (o.mode === 'prac' && !o.reveal) body += '<div class="row" style="margin-top:12px"><button type="button" class="btn dark" data-act="check">Kiểm tra</button></div>';
  } else {
    body = `<textarea id="ansin" data-qid="${q.id}" class="ans${q.code ? ' code' : ''}" spellcheck="${q.code ? 'false' : 'true'}" autocapitalize="${q.code ? 'off' : 'sentences'}" autocorrect="off" placeholder="${q.code ? 'Viết code của bạn…' : 'Viết câu trả lời của bạn…'}" aria-label="Bài làm"${o.reveal ? ' readonly' : ''}>${esc(o.val || '')}</textarea>`;
    if (o.mode === 'prac' && !o.reveal) body += '<div class="row" style="margin-top:12px"><button type="button" class="btn dark" data-act="check">Xem đáp án mẫu</button></div>';
  }
  const cls = o.reveal && q.type !== 'essay' ? (right ? ' right' : ' wrong') : '';
  return `<article class="qcard${cls}" data-id="${esc(q.id)}">${meta}<div class="qtext">${T(q, 'q')}</div>${body}${o.reveal ? explainHtml(q, o) : ''}</article>`;
}

/* ---------- định tuyến ---------- */
let curRoute = null;
function go(h, force) { if (location.hash === h || (h === '#' && !location.hash)) { if (force) { render(); scrollTo(0, 0); } } else location.hash = h; }
function route() { render(); }
function render(opt) {
  opt = opt || {};
  const h = (location.hash || '#').slice(1);
  const view = $('#view');
  const y = window.scrollY;
  let html, tab = 'home';
  document.body.classList.remove('exam');
  if (h === 'luyen') { html = vPractice(); tab = 'luyen'; }
  else if (h === 'cap-toc') { html = vCram(); tab = 'luyen'; }
  else if (h === 'tu-luan') { html = vEssayList(); tab = 'luyen'; }
  else if (h.startsWith('tl-')) { html = vEssay(h.slice(3)); tab = 'luyen'; }
  else if (h === 'thi') { html = vExamRoute(); tab = 'thi'; }
  else if (h === 'kien-thuc') { html = vKnow(); tab = 'kien-thuc'; }
  else if (h.startsWith('kt-')) { html = vTopic(h.slice(3)); tab = 'kien-thuc'; }
  else if (h === 'cau-sai') { html = vWrong(); tab = 'cau-sai'; }
  else html = vHome();
  view.innerHTML = html;
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  const wn = Object.keys(S.wrong).filter(id => BYID[id]).length;
  const wb = $('#wrongBadge');
  wb.hidden = !wn; wb.textContent = wn > 99 ? '99+' : wn;
  post(view);
  if (opt.keep || curRoute === h) scrollTo(0, y); else scrollTo(0, 0);
  curRoute = h;
  tick();
}
function post(el) {
  $$('a[href^="http"]', el).forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  math(el);
  mermaidIn(el);
}
function math(el) {
  if (!window.renderMathInElement) return;
  try {
    window.renderMathInElement(el, {
      delimiters: [{left: '$$', right: '$$', display: true}, {left: '\\[', right: '\\]', display: true}, {left: '\\(', right: '\\)', display: false}, {left: '$', right: '$', display: false}],
      throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input']
    });
  } catch (e) { /* để nguyên văn bản */ }
  fitMath(el);
}
/* công thức rộng hơn màn hình: thu nhỏ vừa khung, quá 30% thì vẫn cho vuốt ngang */
function fitMath(el) {
  $$('.katex-display', el).forEach(d => {
    d.style.fontSize = '';
    const w = d.clientWidth, s = d.scrollWidth;
    if (w && s > w + 1) d.style.fontSize = Math.max(70, Math.floor(w / s * 98)) + '%';
  });
}
let mermaidP = null;
function mermaidIn(el) {
  const codes = $$('code.language-mermaid', el).filter(c => !c.closest('details:not([open])'));
  if (!codes.length) return;
  codes.forEach(c => { const d = document.createElement('div'); d.className = 'mermaid'; d.textContent = c.textContent; c.parentElement.replaceWith(d); });
  if (!mermaidP) {
    mermaidP = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/mermaid/10.9.1/mermaid.min.js';
      s.onload = () => { const dark = getComputedStyle(document.documentElement).colorScheme === 'dark'; window.mermaid.initialize({startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict', fontFamily: 'Be Vietnam Pro, sans-serif'}); ok(); };
      s.onerror = no;
      document.head.appendChild(s);
    });
  }
  mermaidP.then(() => window.mermaid.run({nodes: $$('.mermaid:not([data-processed])', el)})).catch(() => { $$('.mermaid', el).forEach(d => { d.style.whiteSpace = 'pre-wrap'; d.style.fontFamily = 'monospace'; }); });
}

/* ---------- trang tổng quan ---------- */
function cdStatusHtml() {
  if (cd.state === 'ok') return `<p class="small muted" id="cdst">Đã tải ${CDX.length} đề, ${BANK.filter(q => q.src === 'cd').length} câu từ <a href="${CD_URL}">AI20K Exam Prep</a> (cộng đồng). <button type="button" class="linkb" data-act="cd-reload">Tải lại</button></p>`;
  if (cd.state === 'loading') return `<p class="small muted" id="cdst">Đang tải đề cộng đồng AI20K… ${cd.bytes ? (cd.bytes / 1048576).toFixed(1) + ' MB' : ''}</p>`;
  if (cd.state === 'error') return `<div class="card small" id="cdst"><b>Chưa tải được đề cộng đồng AI20K.</b><p class="muted" style="margin:4px 0 10px">Đang dùng ${BANK.length} câu do Claude soạn. Nếu bạn mở trang này trong claude.ai, kết nối ra ngoài bị chặn: hãy mở bản deploy trên GitHub Pages để có thêm 720 câu. (${esc(cd.err)})</p><button type="button" class="btn sm" data-act="cd-reload">Thử lại</button></div>`;
  return '<p class="small muted" id="cdst"></p>';
}
function paintCdStatus() { const el = $('#cdst'); if (el) { el.outerHTML = cdStatusHtml(); } }
function modStats() {
  const r = {};
  ML.forEach(m => { r[m] = {seen: 0, c: 0, n: 0, total: BANK.filter(q => q.m === m && q.type !== 'essay').length}; });
  Object.keys(S.st).forEach(id => { const q = BYID[id]; if (!q || !r[q.m]) return; const s = S.st[id]; r[q.m].seen++; r[q.m].c += s.c; r[q.m].n += s.n; });
  return r;
}
function barHtml(label, val, max, txt, cls) {
  return `<div class="bar ${cls || ''}"><span>${label}</span><em>${txt}</em><i><b style="width:${max ? Math.min(100, val / max * 100) : 0}%"></b></i></div>`;
}
function vHome() {
  const exd = parseDay(S.examDate);
  const days = exd ? Math.round((exd - todayLocal()) / 86400000) : null;
  const ms = modStats();
  const seen = ML.reduce((s, m) => s + ms[m].seen, 0), totalQ = ML.reduce((s, m) => s + ms[m].total, 0);
  const att = ML.reduce((s, m) => s + ms[m].n, 0), cor = ML.reduce((s, m) => s + ms[m].c, 0);
  const best = S.hist.length ? Math.max.apply(null, S.hist.map(h => h.pct)) : null;
  const wn = Object.keys(S.wrong).filter(id => BYID[id]).length;
  let resume = '';
  if (S.exam && !S.exam.done) resume += `<div class="resume"><div><b>Đang làm dở: ${esc(S.exam.title)}</b><div class="small muted">Còn ${mmss(S.exam.deadline - Date.now())} · mã ${esc(S.exam.code)}</div></div><a class="btn sm pri" href="#thi">Tiếp tục</a></div>`;
  if (S.prac && !S.prac.done) resume += `<div class="resume"><div><b>Đang luyện: ${esc(S.prac.label)}</b><div class="small muted">Câu ${S.prac.i + 1}/${S.prac.ids.length}</div></div><a class="btn sm" href="#luyen">Tiếp tục</a></div>`;
  const weakest = ML.filter(m => ms[m].n >= 5).sort((a, b) => ms[a].c / ms[a].n - ms[b].c / ms[b].n)[0];
  return `
  <section class="hero">
    <div>
      <div class="num">${days === null ? '–' : Math.max(0, days)}</div>
      <p>${days === null ? 'Chọn ngày thi' : days > 0 ? 'ngày nữa đến kỳ thi (' + dayStr(exd) + ')' : days === 0 ? 'Hôm nay là ngày thi. Bình tĩnh, đọc kỹ đề.' : 'Kỳ thi đã qua'}</p>
      <label for="examDate">Ngày thi của bạn</label>
      <input type="date" id="examDate" value="${esc(S.examDate)}">
    </div>
    <div class="hstat">
      <div><b>${seen}<span style="font-size:15px;color:var(--bandmut)">/${totalQ}</span></b><span>câu đã làm</span></div>
      <div><b>${att ? Math.round(cor / att * 100) + '%' : '–'}</b><span>tỉ lệ đúng</span></div>
      <div><b>${S.hist.length}</b><span>đề thi thử</span></div>
      <div><b>${best === null ? '–' : fmtN(best)}</b><span>điểm cao nhất /100</span></div>
    </div>
  </section>
  ${resume}
  <a class="titem" href="#cap-toc" style="margin-bottom:14px"><div><b>Ôn cấp tốc 40 câu</b><div class="small muted">Không tính giờ · mỗi câu kèm công thức và lý thuyết</div></div><span>${cramDone()}/${cramIds().length} ›</span></a>
  <div class="ctas">
    <button type="button" class="cta hot" data-act="mix60"><b>Thi thử 60 câu</b><span>90 phút · đúng tỉ trọng 4 module</span></button>
    <a class="cta" href="#luyen"><b>Luyện theo chủ đề</b><span>Biết đúng sai ngay, có lời giải</span></a>
    <a class="cta" href="#cau-sai"><b>Ôn câu sai</b><span>${wn ? wn + ' câu cần làm lại' : 'Chưa có câu sai'}</span></a>
    <a class="cta" href="#kien-thuc"><b>Sổ tay kiến thức</b><span>Công thức và bẫy hay gặp</span></a>
  </div>
  ${cdStatusHtml()}
  <div class="sec"><h2>Độ chính xác theo module</h2><span class="muted small">Tỉ trọng đề: B 30% · C 37%</span></div>
  <div class="card"><div class="bars">${ML.map(m => { const s = ms[m]; const acc = s.n ? s.c / s.n : 0; return barHtml(`<b>${m}.</b> ${MODS[m].name}`, acc, 1, s.n ? Math.round(acc * 100) + '% · ' + s.seen + '/' + s.total + ' câu' : 'chưa làm', s.n >= 5 ? (acc < 0.6 ? 'weak' : acc >= 0.8 ? 'good' : '') : ''); }).join('')}</div>
  ${weakest ? `<p class="small" style="margin:14px 0 0">Yếu nhất: <b>Module ${weakest}</b>. <button type="button" class="linkb" data-act="prac-mod" data-m="${weakest}">Luyện 20 câu module ${weakest}</button></p>` : '<p class="small muted" style="margin:14px 0 0">Làm vài câu để thấy module nào cần ôn.</p>'}</div>
  <div class="sec"><h2>Kế hoạch ôn trước ngày thi</h2></div>
  <div class="card plan">${PLAN.map((p, i) => `<label class="${S.plan[i] ? 'done' : ''}"><input type="checkbox" data-plan="${i}"${S.plan[i] ? ' checked' : ''}><div><b>${p[0]}</b><span>${p[1]}</span></div></label>`).join('')}</div>
  ${S.hist.length ? `<div class="sec"><h2>Lịch sử thi thử</h2></div><div class="card hist">${S.hist.slice(0, 8).map(h => `<div><span><b>${fmtN(h.pct)}</b> <span class="muted small">/100</span></span><span class="muted small" style="text-align:right">${esc(h.date)}</span><span class="small">${esc(h.title)} · ${esc(h.code)}</span><span class="muted small" style="text-align:right">${Math.round(h.used / 60000)} phút</span></div>`).join('')}</div>` : ''}
  <p class="foot">Đề do Claude soạn kết hợp đề cộng đồng <a href="${CD_URL}">AI20K Exam Prep</a> (<a href="${CD_REPO}">nguồn</a>). Không phải đề thi chính thức. Tiến độ lưu trên trình duyệt của máy này.</p>`;
}

/* ---------- thi thử ---------- */
function vExamRoute() {
  const ex = S.exam;
  if (ex && !ex.done) return vExam();
  if (ex && ex.done && S.showResult !== false) return vResult();
  return vExamPick();
}
function vExamPick() {
  const full = CDX.filter(e => e.kind === 'full'), topic = CDX.filter(e => e.kind === 'topic');
  const best = code => { const hs = S.hist.filter(h => h.code.startsWith(code + '-')); return hs.length ? Math.max.apply(null, hs.map(h => h.pct)) : null; };
  const card = e => { const b = best(e.id); return `<div class="card"><div class="qmeta" style="margin:0 0 4px"><span class="n">${esc(e.code)}</span><span>${e.ids.length} câu · ${e.min} phút</span>${b === null ? '' : `<span class="res" style="color:var(--ok)">Cao nhất ${fmtN(b)}</span>`}</div><h3 style="margin:2px 0 6px">${esc(e.title)}</h3><p class="small muted">${ML.filter(m => e.mods[m]).map(m => (e.kind === 'full' ? 'Module ' + m : MODS[m].short) + ': ' + e.mods[m]).join(' · ')}</p><button type="button" class="btn sm dark" data-act="cdx" data-id="${e.id}">Làm đề</button></div>`; };
  return `
  <h1>Thi thử</h1>
  <p class="muted">Tính giờ như thi thật, nộp bài mới xem đáp án. Mỗi lượt câu hỏi và đáp án được trộn, kèm mã đề để mở lại đúng đề đó.</p>
  <div class="card"><h3>Đề trộn theo tỉ trọng đề thật</h3><p class="small muted">Lấy ngẫu nhiên từ toàn bộ ngân hàng (${autoPool().length} câu tự chấm), rải đều chủ đề. Module A 15% · B 30% · C 37% · D 18%.</p>
    <div class="row"><button type="button" class="btn pri" data-act="mix60">60 câu · 90 phút</button><button type="button" class="btn" data-act="mix30">30 câu · 45 phút</button></div></div>
  <div class="card"><h3>Mở lại theo mã đề</h3><div class="num" style="margin-top:6px"><input id="codein" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="VD: TRON60-4821" aria-label="Mã đề" style="font-size:17px"><button type="button" class="btn sm dark" data-act="open-code">Mở</button></div></div>
  ${cd.state === 'ok' ? `<div class="sec"><h2>Đề ĐGNL cộng đồng</h2><span class="muted small">60 câu · 90 phút · tính điểm theo barem gốc</span></div>${full.map(card).join('')}
  <div class="sec"><h2>Chuyên đề cộng đồng</h2><span class="muted small">30 câu · 45 phút</span></div>${topic.map(card).join('')}` : cdStatusHtml()}`;
}
function vExam() {
  const ex = S.exam;
  document.body.classList.add('exam');
  const id = ex.ids[ex.i], q = BYID[id];
  if (!q) return `<div class="empty"><b>Đang chờ tải đề cộng đồng…</b>Đề này cần dữ liệu AI20K. ${cd.state === 'error' ? 'Không tải được: ' + esc(cd.err) : ''}</div><div class="row"><button type="button" class="btn" data-act="quit-exam">Huỷ đề</button></div>`;
  const done = ex.ids.filter(k => BYID[k] && !blank(BYID[k], ex.ans[k])).length;
  const last = ex.i === ex.ids.length - 1;
  return `<div class="eprog"><b style="width:${done / ex.ids.length * 100}%"></b></div>` +
    qHtml(q, {n: ex.i + 1, total: ex.ids.length, perm: ex.ord[id] || [], val: ex.ans[id], reveal: false, mode: 'exam', flag: ex.flag[id], pts: ex.usePts ? q.pts : 0}) +
    `<p class="small muted" style="text-align:center">${esc(ex.title)} · mã <b>${esc(ex.code)}</b> · đã làm ${done}/${ex.ids.length}<br>Vuốt ngang để chuyển câu.</p>
    <div class="ebar"><button type="button" class="btn" data-act="prev"${ex.i === 0 ? ' disabled' : ''}>‹ Trước</button><button type="button" class="btn dark" data-act="pal" aria-label="Bảng câu hỏi">${ex.i + 1}/${ex.ids.length} ▦</button><button type="button" class="btn${last ? ' pri' : ''}" data-act="${last ? 'ask-submit' : 'next'}">${last ? 'Nộp bài' : 'Sau ›'}</button></div>`;
}
function palHtml(ex, reveal) {
  const groups = {};
  ex.ids.forEach((id, i) => { const q = BYID[id]; const k = q ? q.m : '?'; (groups[k] = groups[k] || []).push([id, i]); });
  return Object.keys(groups).sort().map(k => `<h3>${MODS[k] ? 'Module ' + k + ' · ' + MODS[k].name : 'Khác'}</h3><div class="palg">` + groups[k].map(([id, i]) => {
    const q = BYID[id];
    let c = '';
    if (reveal) c = q && (q.type === 'essay' ? rubScore(q, ex.rub[id]) >= rubMax(q) / 2 : isRight(q, ex.ans[id])) ? 'ok' : 'bad';
    else { if (q && !blank(q, ex.ans[id])) c = 'a'; if (ex.flag[id]) c += ' f'; if (i === ex.i) c += ' cur'; }
    return `<button type="button" class="${c}" data-act="goq" data-i="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`;
  }).join('') + '</div>').join('');
}
function openPal() {
  const ex = S.exam;
  const left = ex.ids.filter(k => BYID[k] && blank(BYID[k], ex.ans[k])).length;
  const fl = Object.keys(ex.flag).filter(k => ex.flag[k]).length;
  openSheet(`<div class="pal"><h2 style="margin:0">Bảng câu hỏi</h2><p class="small muted" style="margin:4px 0 0">Còn ${left} câu chưa làm · ${fl} câu đánh dấu · còn ${mmss(ex.deadline - Date.now())}</p>${palHtml(ex, false)}
  <div class="legend"><span>Ô đen: đã làm</span><span>Chấm vàng: đánh dấu</span><span>Viền đỏ: câu hiện tại</span></div>
  <div class="row" style="margin-top:16px"><button type="button" class="btn" data-act="close-sheet">Đóng</button><button type="button" class="btn pri" data-act="ask-submit">Nộp bài</button></div>
  <button type="button" class="linkb" style="margin-top:14px" data-act="quit-exam">Huỷ đề này</button></div>`);
}
function vResult() {
  const ex = S.exam;
  const sc = examScore(ex);
  const rightN = ex.ids.filter(id => BYID[id] && BYID[id].type !== 'essay' && isRight(BYID[id], ex.ans[id])).length;
  const autoN = ex.ids.filter(id => BYID[id] && BYID[id].type !== 'essay').length;
  const hasEssay = ex.ids.some(id => BYID[id] && BYID[id].type === 'essay');
  const tstat = {};
  ex.ids.forEach(id => { const q = BYID[id]; if (!q || q.type === 'essay') return; const t = tstat[q.t] = tstat[q.t] || [0, 0]; t[1]++; if (isRight(q, ex.ans[id])) t[0]++; });
  const weakT = Object.keys(tstat).filter(t => tstat[t][1] >= 2 && tstat[t][0] / tstat[t][1] < 0.6).sort((a, b) => tstat[a][0] / tstat[a][1] - tstat[b][0] / tstat[b][1]);
  const filt = S.rf || 'all';
  const list = ex.ids.map((id, i) => [id, i]).filter(([id]) => {
    const q = BYID[id]; if (!q) return false;
    if (filt === 'wrong') return q.type === 'essay' ? rubScore(q, ex.rub[id]) < rubMax(q) : !isRight(q, ex.ans[id]);
    if (filt === 'flag') return ex.flag[id];
    return true;
  });
  const v = sc.pct >= 85 ? 'Rất vững, giữ phong độ.' : sc.pct >= 70 ? 'Khá tốt. Chữa các câu sai để lên 85+.' : sc.pct >= 50 ? 'Đạt mức trung bình, còn nhiều lỗ hổng.' : 'Cần ôn lại nền tảng trước khi thi thử tiếp.';
  return `
  <section class="score">
    <div class="big">${fmtN(sc.pct)}<small> / 100</small></div>
    <p>${v} Đúng ${rightN}/${autoN} câu tự chấm · ${Math.round(ex.used / 60000)} phút · ${esc(ex.title)} · mã ${esc(ex.code)}${hasEssay ? '. Tick barem ở các câu tự luận để cộng điểm.' : ''}</p>
    <div class="bars">${ML.filter(m => sc.mods[m]).map(m => barHtml('<b>' + m + '.</b> ' + MODS[m].name, sc.mods[m][0], sc.mods[m][1], fmtN(sc.mods[m][0]) + '/' + fmtN(sc.mods[m][1]), sc.mods[m][0] / sc.mods[m][1] < 0.6 ? 'weak' : '')).join('')}</div>
  </section>
  ${weakT.length ? `<div class="card"><h3>Chủ đề cần ôn ngay</h3>${weakT.slice(0, 5).map(t => `<div class="bar weak" style="margin:10px 0"><span>${esc((TOPICS[t] || {}).name || t)}</span><em>${tstat[t][0]}/${tstat[t][1]}</em><i><b style="width:${tstat[t][0] / tstat[t][1] * 100}%"></b></i></div>`).join('')}<div class="row" style="margin-top:12px"><button type="button" class="btn dark" data-act="prac-topics" data-t="${esc(weakT.slice(0, 5).join(','))}">Luyện 20 câu các chủ đề này</button></div></div>` : ''}
  <div class="row" style="margin-bottom:8px"><button type="button" class="btn pri" data-act="new-exam">Làm đề khác</button><a class="btn" href="#cau-sai">Ôn câu sai</a></div>
  <div class="sec"><h2>Chữa bài</h2></div>
  <div class="seg">${[['all', 'Tất cả'], ['wrong', 'Câu sai'], ['flag', 'Đánh dấu']].map(([k, n]) => `<button type="button" class="${filt === k ? 'on' : ''}" data-act="rf" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="card" style="padding:12px 14px"><div class="pal">${palHtml(ex, true)}</div></div>
  ${list.length ? list.map(([id, i]) => { const q = BYID[id]; return qHtml(q, {n: i + 1, total: ex.ids.length, perm: ex.ord[id] || [], val: ex.ans[id], reveal: true, mode: 'review', marks: ex.rub[id], pts: ex.usePts ? q.pts : 0, open: false}); }).join('') : '<div class="empty"><b>Không có câu nào</b>Bộ lọc này đang trống.</div>'}`;
}

/* ---------- luyện tập ---------- */
function topicsFor(mods, src) {
  return Object.values(TOPICS).filter(t => (!mods.length || mods.includes(t.m)) && (src === 'all' || t.src === src) && BANK.some(q => q.t === t.key && q.type !== 'essay'));
}
function vPractice() {
  const p = S.prac;
  if (p && !p.done) return vPracSession();
  if (p && p.done) return vPracDone();
  const f = S.pf;
  const tps = topicsFor(f.mods, f.src);
  const pool = BANK.filter(q => q.type !== 'essay' && (f.src === 'all' || q.src === f.src) && (!f.mods.length || f.mods.includes(q.m)) && (!f.topics.length || f.topics.includes(q.t)));
  const wn = pool.filter(q => S.wrong[q.id]).length, nn = pool.filter(q => !S.st[q.id]).length;
  return `
  <h1>Luyện tập</h1>
  <p class="muted">Chọn xong là biết đúng sai, kèm lời giải chi tiết. Câu sai tự vào danh sách ôn lại.</p>
  <div class="card">
    <h3>Nguồn câu hỏi</h3>
    <div class="seg">${[['all', 'Tất cả'], ['mine', 'Claude soạn'], ['cd', 'Cộng đồng']].map(([k, n]) => `<button type="button" class="${f.src === k ? 'on' : ''}" data-act="pf" data-k="src" data-v="${k}"${k === 'cd' && cd.state !== 'ok' ? ' disabled' : ''}>${n}</button>`).join('')}</div>
    <h3>Module</h3>
    <div class="chips">${ML.map(m => `<button type="button" class="chip${f.mods.includes(m) ? ' on' : ''}" data-act="pmod" data-m="${m}">${m} · ${MODS[m].short}</button>`).join('')}</div>
    <h3>Chủ đề <span class="muted small" style="font-weight:400">(bỏ trống = tất cả)</span></h3>
    <div class="chips">${tps.map(t => `<button type="button" class="chip${f.topics.includes(t.key) ? ' on' : ''}" data-act="ptop" data-t="${esc(t.key)}">${esc(t.name)}</button>`).join('') || '<span class="muted small">Chọn module để lọc chủ đề.</span>'}</div>
    <h3>Cách chọn câu</h3>
    <div class="seg">${[['new', 'Câu mới trước'], ['wrong', 'Câu sai (' + wn + ')'], ['rand', 'Ngẫu nhiên']].map(([k, n]) => `<button type="button" class="${f.mode === k ? 'on' : ''}" data-act="pf" data-k="mode" data-v="${k}">${n}</button>`).join('')}</div>
    <h3>Số câu</h3>
    <div class="seg">${[10, 20, 40].map(n => `<button type="button" class="${f.n === n ? 'on' : ''}" data-act="pf" data-k="n" data-v="${n}">${n} câu</button>`).join('')}</div>
    <p class="small muted">Phạm vi đang chọn: ${pool.length} câu · ${nn} câu chưa làm.</p>
    <button type="button" class="btn pri wide" data-act="start-prac">Bắt đầu luyện</button>
  </div>
  <a class="titem" href="#tu-luan"><div><b>Tự luận và code</b><div class="small muted">Viết bài, xem đáp án mẫu, tự chấm theo barem</div></div><span>${BANK.filter(q => q.type === 'essay').length} bài ›</span></a>
  ${cdStatusHtml()}`;
}
const cramIds = m => (window.BANK_CT || []).map(q => 'M-' + q.id).filter(id => BYID[id] && (!m || BYID[id].m === m));
const cramDone = m => cramIds(m).filter(id => S.st[id]).length;
function vCram() {
  const all = cramIds(), dn = cramDone(), left = all.filter(id => !S.st[id]);
  const p = S.prac, live = p && p.ct && !p.done;
  return `<a class="back" href="#luyen">‹ Luyện tập</a><h1>Ôn cấp tốc trước ngày thi</h1>
  <p class="muted">${all.length} câu bao quát kiến thức hay gặp, xếp theo thứ tự nên ôn. <b>Không tính giờ.</b> Trả lời xong mỗi câu sẽ hiện công thức cần nhớ, lý thuyết và cách giải từng bước.</p>
  <div class="card"><div class="bars">${['C', 'B', 'A', 'D'].map(m => { const n = cramIds(m).length, k = cramDone(m); return barHtml(`<b>${m}.</b> ${MODS[m].name}`, k, n, k + '/' + n + ' câu', ''); }).join('')}</div>
  <div class="row" style="margin-top:16px">${live ? `<a class="btn pri" href="#luyen">Làm tiếp câu ${p.i + 1}/${p.ids.length}</a>` : left.length ? `<button type="button" class="btn pri" data-act="cram" data-v="left">${dn ? 'Làm ' + left.length + ' câu còn lại' : 'Bắt đầu'}</button>` : ''}${dn ? `<button type="button" class="btn" data-act="cram" data-v="all">Làm lại từ đầu</button>` : ''}</div></div>
  <div class="sec"><h2>Ôn riêng từng module</h2></div>
  <div class="tlist">${['C', 'B', 'A', 'D'].map(m => `<button type="button" class="titem" style="width:100%;text-align:left" data-act="cram" data-v="${m}"><b>Module ${m} · ${MODS[m].short}</b><span>${cramIds(m).length} câu ›</span></button>`).join('')}</div>
  <p class="small muted" style="margin-top:14px">Tiến độ tự lưu trên máy này, thoát ra vào lại vẫn làm tiếp được. Câu sai tự vào mục Câu sai.</p>`;
}
function vPracSession() {
  const p = S.prac, id = p.ids[p.i], q = BYID[id];
  if (!q) { return `<div class="empty"><b>Đang chờ dữ liệu</b>Câu hỏi này thuộc đề cộng đồng chưa tải xong.</div><div class="row"><button type="button" class="btn" data-act="pquit">Kết thúc phiên</button></div>`; }
  const rev = !!p.rev[id];
  const ok = p.ids.filter(k => p.rev[k] && BYID[k] && isRight(BYID[k], p.ans[k])).length, dn = p.ids.filter(k => p.rev[k]).length;
  return `<div class="qmeta" style="margin-bottom:8px"><span class="n">${esc(p.label)}</span><span>Đúng ${ok}/${dn}</span><button type="button" class="flagb" style="margin-left:auto" data-act="pquit">Kết thúc</button></div>
  <div class="eprog"><b style="width:${dn / p.ids.length * 100}%"></b></div>` +
  qHtml(q, {n: p.i + 1, total: p.ids.length, perm: p.ord[id] || [], val: p.ans[id], reveal: rev, mode: 'prac', marks: (S.essay[id] || {}).rub}) +
  (rev || p.i ? `<div class="row" style="margin-bottom:10px">${p.i ? '<button type="button" class="btn" data-act="pprev">‹ Câu trước</button>' : ''}${rev ? `<button type="button" class="btn pri" data-act="pnext">${p.i === p.ids.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo ›'}</button>` : ''}</div>` : '');
}
function vPracDone() {
  const p = S.prac;
  const ok = p.ids.filter(k => BYID[k] && isRight(BYID[k], p.ans[k])).length;
  const wrongIds = p.ids.filter(k => BYID[k] && p.rev[k] && !isRight(BYID[k], p.ans[k]));
  return `<section class="score"><div class="big">${ok}<small> / ${p.ids.length} đúng</small></div><p>${esc(p.label)} · ${pctTxt(ok, p.ids.length)}</p></section>
  <div class="row" style="margin-bottom:12px">${wrongIds.length ? `<button type="button" class="btn pri" data-act="prac-ids" data-ids="${esc(wrongIds.join(','))}">Làm lại ${wrongIds.length} câu sai</button>` : ''}${p.ct ? '<a class="btn dark" href="#cap-toc">Về bộ cấp tốc</a>' : '<button type="button" class="btn dark" data-act="prac-again">Luyện tiếp</button>'}<button type="button" class="btn" data-act="prac-setup">Đổi chủ đề</button></div>
  ${wrongIds.map(id => { const q = BYID[id]; return qHtml(q, {n: p.ids.indexOf(id) + 1, total: p.ids.length, perm: p.ord[id] || [], val: p.ans[id], reveal: true, mode: 'review', open: false}); }).join('')}`;
}

/* ---------- tự luận ---------- */
function vEssayList() {
  const es = BANK.filter(q => q.type === 'essay');
  return `<a class="back" href="#luyen">‹ Luyện tập</a><h1>Tự luận và code</h1><p class="muted">Viết bài như thi thật rồi so với đáp án mẫu. Tick từng ý trong barem để tự chấm.</p>` +
    ML.map(m => { const xs = es.filter(q => q.m === m); return xs.length ? `<div class="sec"><h2>Module ${m}</h2><span class="muted small">${MODS[m].name}</span></div><div class="tlist">${xs.map(q => { const e = S.essay[q.id]; const sc = e && e.rev ? fmtN(rubScore(q, e.rub)) + '/' + fmtN(rubMax(q)) : e && e.text ? 'đang viết' : (q.code ? 'code' : 'tự luận'); return `<a class="titem" href="#tl-${esc(q.id)}"><div><b>${esc(stripTxt(q.q).slice(0, 90))}…</b><div class="small muted">${esc(topicName(q))}${q.src === 'cd' ? ' · cộng đồng' : ''}</div></div><span>${sc}</span></a>`; }).join('')}</div>` : ''; }).join('');
}
function stripTxt(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/[`*#$\\]/g, '').replace(/\s+/g, ' ').trim(); }
function vEssay(id) {
  const q = BYID[id];
  if (!q) return `<a class="back" href="#tu-luan">‹ Tự luận</a><div class="empty"><b>Không tìm thấy bài</b>${cd.state === 'loading' ? 'Đang tải đề cộng đồng…' : ''}</div>`;
  const e = S.essay[id] || {};
  return `<a class="back" href="#tu-luan">‹ Tự luận và code</a>` + qHtml(q, {n: 1, perm: [], val: e.text, reveal: !!e.rev, mode: 'essay', marks: e.rub}) +
    (e.rev ? '' : '<div class="row"><button type="button" class="btn pri wide" data-act="essay-rev">Nộp và xem đáp án mẫu</button></div>') +
    (e.rev ? '<div class="row"><button type="button" class="btn" data-act="essay-reset">Viết lại bài này</button></div>' : '');
}

/* ---------- kiến thức ---------- */
function topicAcc(key) {
  let n = 0, c = 0, seen = 0, tot = 0;
  BANK.forEach(q => { if (q.t !== key || q.type === 'essay') return; tot++; const s = S.st[q.id]; if (s) { seen++; n += s.n; c += s.c; } });
  return {n, c, seen, tot};
}
function vKnow() {
  const mine = KT.topics;
  return `<h1>Sổ tay kiến thức</h1><p class="muted">Tóm tắt công thức, cách giải nhanh và bẫy hay gặp cho từng chủ đề. Đọc xong bấm luyện ngay chủ đề đó.</p>` +
    ML.map(m => `<div class="sec"><h2>Module ${m}</h2><span class="muted small">${MODS[m].name}</span></div><div class="tlist">` +
      mine.filter(t => t.m === m).map(t => { const a = topicAcc(t.key); const weak = a.n >= 3 && a.c / a.n < 0.6; return `<a class="titem" href="#kt-${t.key}"><b>${esc(t.name)}</b><span class="${weak ? 'weak' : ''}">${a.n ? Math.round(a.c / a.n * 100) + '% đúng' : a.tot + ' câu'} ›</span></a>`; }).join('') + '</div>').join('');
}
function vTopic(key) {
  const t = TOPICS[key];
  if (!t || !t.html) return '<a class="back" href="#kien-thuc">‹ Kiến thức</a><div class="empty"><b>Không có chủ đề này</b></div>';
  const a = topicAcc(key);
  const rel = (t.cd || []).map(k => TOPICS[k]).filter(Boolean);
  return `<a class="back" href="#kien-thuc">‹ Sổ tay kiến thức</a><h1>${esc(t.name)}</h1><p class="muted small">Module ${t.m} · ${MODS[t.m].name}${a.n ? ' · bạn đúng ' + Math.round(a.c / a.n * 100) + '%' : ''}</p>
  <div class="card note">${t.html}</div>
  <div class="row"><button type="button" class="btn pri" data-act="prac-topics" data-t="${esc([key].concat(rel.map(r => r.key)).join(','))}">Luyện 10 câu chủ đề này</button></div>
  ${rel.length ? `<p class="small muted" style="margin-top:10px">Gồm cả câu từ: ${rel.map(r => esc(r.name)).join(', ')}.</p>` : ''}`;
}

/* ---------- câu sai ---------- */
function vWrong() {
  const ids = Object.keys(S.wrong).filter(id => BYID[id]);
  if (!ids.length) return `<h1>Câu sai</h1><div class="empty"><b>Chưa có câu sai nào</b>Câu làm sai khi luyện hoặc thi thử sẽ vào đây. Mỗi câu phải làm đúng 2 lần mới rời danh sách.</div><div class="row"><a class="btn pri" href="#luyen">Đi luyện tập</a></div>`;
  const by = {};
  ids.forEach(id => { const q = BYID[id]; (by[q.t] = by[q.t] || []).push(id); });
  const keys = Object.keys(by).sort((a, b) => by[b].length - by[a].length);
  return `<h1>Câu sai</h1><p class="muted">${ids.length} câu cần làm lại. Mỗi câu phải làm đúng 2 lần mới rời danh sách.</p>
  <div class="row" style="margin-bottom:14px"><button type="button" class="btn pri" data-act="prac-ids" data-ids="${esc(shuffle(ids).slice(0, 40).join(','))}">Làm lại ${Math.min(40, ids.length)} câu sai</button></div>
  <div class="tlist">${keys.map(k => `<button type="button" class="titem" style="width:100%;text-align:left" data-act="prac-ids" data-ids="${esc(by[k].join(','))}"><div><b>${esc((TOPICS[k] || {}).name || k)}</b><div class="small muted">Module ${BYID[by[k][0]].m}</div></div><span class="weak">${by[k].length} câu ›</span></button>`).join('')}</div>
  <p style="margin-top:20px"><button type="button" class="linkb" data-act="wrong-clear">Xoá toàn bộ danh sách câu sai</button></p>`;
}

/* ---------- hộp thoại, bảng trượt ---------- */
let dlgFn = null;
function confirmBox(text, ok, fn) { $('#dlgT').textContent = text; $('#dlgOk').textContent = ok; $('#dlgOk').hidden = false; dlgFn = fn; $('#dlg').hidden = false; $('#dlgOk').focus(); }
function alertBox(text) { $('#dlgT').textContent = text; $('#dlgOk').hidden = true; dlgFn = null; $('#dlg').hidden = false; }
function closeDlg() { $('#dlg').hidden = true; dlgFn = null; }
function openSheet(html) { const s = $('#sheet'); s.innerHTML = `<div class="in"><div class="grab"></div>${html}</div>`; s.hidden = false; document.documentElement.style.overflow = 'hidden'; }
function closeSheet() { const s = $('#sheet'); s.hidden = true; s.innerHTML = ''; document.documentElement.style.overflow = ''; }

/* ---------- đồng hồ ---------- */
function tick() {
  const el = $('#topinfo');
  const ex = S.exam;
  if (ex && !ex.done && location.hash === '#thi') {
    const left = ex.deadline - Date.now();
    if (left <= 0) { submitExam(); return; }
    el.innerHTML = `<b class="${left < 300000 ? 'low' : ''}">${mmss(left)}</b>`;
    return;
  }
  const exd = parseDay(S.examDate);
  const days = exd ? Math.round((exd - todayLocal()) / 86400000) : null;
  el.textContent = ex && !ex.done ? 'Đề đang làm: ' + mmss(ex.deadline - Date.now()) : days !== null && days >= 0 ? (days ? 'Còn ' + days + ' ngày' : 'Hôm nay thi') : '';
  if (ex && !ex.done && ex.deadline - Date.now() <= 0) submitExam();
}

/* ---------- sự kiện ---------- */
function curQ() {
  const h = location.hash;
  if (h === '#thi' && S.exam && !S.exam.done) return {box: S.exam, id: S.exam.ids[S.exam.i], kind: 'exam'};
  if (h === '#luyen' && S.prac && !S.prac.done) return {box: S.prac, id: S.prac.ids[S.prac.i], kind: 'prac'};
  if (h.startsWith('#tl-')) return {id: h.slice(4), kind: 'essay'};
  return null;
}
function revealPrac() {
  const c = curQ(); if (!c || c.kind !== 'prac') return;
  const q = BYID[c.id]; if (!q || c.box.rev[c.id]) return;
  if (q.type !== 'essay' && blank(q, c.box.ans[c.id])) { alertBox('Bạn chưa nhập câu trả lời.'); return; }
  c.box.rev[c.id] = true;
  if (q.type !== 'essay') record(q, isRight(q, c.box.ans[c.id]));
  save(); render({keep: true});
}
function act(a, b) {
  const ex = S.exam;
  switch (a) {
    case 'opt': {
      const c = curQ(); if (!c || c.kind === 'essay') return;
      const oi = +b.dataset.oi;
      if (c.kind === 'exam') { c.box.ans[c.id] = oi; save(); render({keep: true}); }
      else if (!c.box.rev[c.id]) { c.box.ans[c.id] = oi; revealPrac(); }
      return;
    }
    case 'check': revealPrac(); return;
    case 'flag': ex.flag[ex.ids[ex.i]] = !ex.flag[ex.ids[ex.i]]; save(); render({keep: true}); return;
    case 'prev': if (ex.i > 0) { ex.i--; save(); render(); scrollTo(0, 0); } return;
    case 'next': if (ex.i < ex.ids.length - 1) { ex.i++; save(); render(); scrollTo(0, 0); } return;
    case 'pal': openPal(); return;
    case 'goq': {
      const i = +b.dataset.i;
      if (ex.done) {
        const sel = `.qcard[data-id="${CSS.escape(ex.ids[i])}"]`;
        if (!$(sel)) { S.rf = 'all'; save(); render({keep: true}); }
        const el = $(sel); if (el) el.scrollIntoView();
        return;
      }
      ex.i = i; save(); closeSheet(); render(); scrollTo(0, 0); return;
    }
    case 'close-sheet': closeSheet(); return;
    case 'ask-submit': { const left = ex.ids.filter(k => BYID[k] && blank(BYID[k], ex.ans[k])).length; confirmBox(left ? `Còn ${left} câu chưa làm. Vẫn nộp bài?` : 'Bạn đã làm hết. Nộp bài để chấm điểm?', 'Nộp bài', submitExam); return; }
    case 'quit-exam': confirmBox('Huỷ đề đang làm? Bài làm của đề này sẽ mất.', 'Huỷ đề', () => { S.exam = null; save(); closeSheet(); go('#thi', true); }); return;
    case 'new-exam': S.showResult = false; S.exam = null; save(); render(); scrollTo(0, 0); return;
    case 'mix60': case 'mix30': {
      const n = a === 'mix60' ? 60 : 30;
      const run = () => startExam(makeMix(n));
      if (ex && !ex.done) confirmBox('Bạn đang làm dở một đề. Bỏ đề đó để bắt đầu đề mới?', 'Bắt đầu đề mới', run); else run();
      return;
    }
    case 'cdx': { const run = () => startExam(makeCD(b.dataset.id)); if (ex && !ex.done) confirmBox('Bạn đang làm dở một đề. Bỏ đề đó để bắt đầu đề mới?', 'Bắt đầu đề mới', run); else run(); return; }
    case 'open-code': openByCode(($('#codein') || {}).value); return;
    case 'rf': S.rf = b.dataset.v; save(); render({keep: true}); return;
    case 'pf': { const k = b.dataset.k; S.pf[k] = k === 'n' ? +b.dataset.v : b.dataset.v; if (k === 'src') S.pf.topics = []; save(); render({keep: true}); return; }
    case 'pmod': { const m = b.dataset.m, ms = S.pf.mods; S.pf.mods = ms.includes(m) ? ms.filter(x => x !== m) : ms.concat(m); S.pf.topics = S.pf.topics.filter(t => TOPICS[t] && (!S.pf.mods.length || S.pf.mods.includes(TOPICS[t].m))); save(); render({keep: true}); return; }
    case 'ptop': { const t = b.dataset.t, ts = S.pf.topics; S.pf.topics = ts.includes(t) ? ts.filter(x => x !== t) : ts.concat(t); save(); render({keep: true}); return; }
    case 'start-prac': { const f = S.pf; const lab = f.topics.length === 1 ? (TOPICS[f.topics[0]] || {}).name : f.mods.length ? 'Module ' + f.mods.join(', ') : 'Tất cả module'; startPractice(Object.assign({}, f, {label: lab})); return; }
    case 'prac-mod': startPractice({src: 'all', mods: [b.dataset.m], topics: [], mode: 'new', n: 20, label: 'Module ' + b.dataset.m}); return;
    case 'prac-topics': { const ts = b.dataset.t.split(','); startPractice({src: 'all', mods: [], topics: ts, mode: 'new', n: ts.length > 1 && location.hash === '#thi' ? 20 : 10, label: (TOPICS[ts[0]] || {}).name || 'Chủ đề'}); return; }
    case 'prac-ids': startPractice({ids: shuffle(b.dataset.ids.split(',')), label: 'Ôn câu sai'}); return;
    case 'prac-again': { const f = S.pf; startPractice(Object.assign({}, f, {label: S.prac ? S.prac.label : 'Luyện tập'})); return; }
    case 'prac-setup': S.prac = null; save(); render(); return;
    case 'pprev': if (S.prac.i > 0) { S.prac.i--; save(); render(); scrollTo(0, 0); } return;
    case 'cram': {
      const v = b.dataset.v;
      const ids = v === 'all' ? cramIds() : v === 'left' ? cramIds().filter(id => !S.st[id]) : cramIds(v);
      const run = () => startPractice({ids, ct: true, label: 'Ôn cấp tốc' + (MODS[v] ? ' · Module ' + v : '')});
      if (S.prac && !S.prac.done) confirmBox('Bạn đang luyện dở một bộ câu. Kết thúc bộ đó để bắt đầu bộ mới?', 'Bắt đầu bộ mới', run); else run();
      return;
    }
    case 'pnext': { const p = S.prac; if (p.i < p.ids.length - 1) p.i++; else p.done = true; save(); render(); scrollTo(0, 0); return; }
    case 'pquit': S.prac.done = true; save(); render(); return;
    case 'essay-rev': { const id = location.hash.slice(4); const e = S.essay[id] = S.essay[id] || {}; e.rev = true; save(); render({keep: true}); return; }
    case 'essay-reset': { const id = location.hash.slice(4); delete S.essay[id]; save(); render(); return; }
    case 'wrong-clear': confirmBox('Xoá toàn bộ danh sách câu sai? Thống kê đúng/sai vẫn được giữ.', 'Xoá danh sách', () => { S.wrong = {}; save(); render(); }); return;
    case 'cd-reload': loadCD(true); return;
    case 'dlg-no': closeDlg(); return;
    case 'dlg-ok': { const f = dlgFn; closeDlg(); if (f) f(); return; }
  }
}
function bind() {
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b && !b.disabled) { e.preventDefault(); act(b.dataset.act, b); return; }
    if (e.target.id === 'sheet') closeSheet();
    if (e.target.id === 'dlg') closeDlg();
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'ansin') {
      const c = curQ(); if (!c) return;
      if (c.kind === 'essay') { const s = S.essay[c.id] = S.essay[c.id] || {}; s.text = t.value; }
      else if (!(c.kind === 'prac' && c.box.rev[c.id])) c.box.ans[c.id] = t.value;
      save();
      if (c.kind === 'exam') { const ex = S.exam; const done = ex.ids.filter(k => BYID[k] && !blank(BYID[k], ex.ans[k])).length; const bar = $('.eprog b'); if (bar) bar.style.width = (done / ex.ids.length * 100) + '%'; }
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'examDate') { S.examDate = t.value; save(); render({keep: true}); }
    else if (t.dataset.plan !== undefined) { S.plan[t.dataset.plan] = t.checked; save(); render({keep: true}); }
    else if (t.dataset.rub !== undefined) {
      const card = t.closest('.qcard'); const id = card && card.dataset.id; const q = BYID[id]; if (!q) return;
      const k = +t.dataset.rub;
      let marks;
      if (location.hash === '#thi' && S.exam && S.exam.done) { marks = S.exam.rub[id] = S.exam.rub[id] || []; marks[k] = t.checked; syncHist(); }
      else { const s = S.essay[id] = S.essay[id] || {}; marks = s.rub = s.rub || []; marks[k] = t.checked; }
      save(); render({keep: true});
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#dlg').hidden) closeDlg(); else if (!$('#sheet').hidden) closeSheet(); return; }
    if (e.key === 'Enter' && e.target.id === 'ansin' && e.target.tagName === 'INPUT') { e.preventDefault(); e.target.blur(); const c = curQ(); if (c && c.kind === 'prac') revealPrac(); return; }
    if (e.target.id === 'codein' && e.key === 'Enter') { openByCode(e.target.value); return; }
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const c = curQ();
    if (c && c.kind === 'exam') { if (e.key === 'ArrowRight') act('next'); else if (e.key === 'ArrowLeft') act('prev'); }
  });
  document.addEventListener('focusin', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'checkbox' && e.target.type !== 'date') document.body.classList.add('kb'); });
  document.addEventListener('focusout', () => setTimeout(() => { const a = document.activeElement; if (!a || !/INPUT|TEXTAREA/.test(a.tagName)) document.body.classList.remove('kb'); }, 60));
  document.addEventListener('toggle', e => { if (e.target.tagName === 'DETAILS' && e.target.open) { math(e.target); mermaidIn(e.target); } }, true);
  let sx = 0, sy = 0, st = 0, ok = false;
  document.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); ok = !e.target.closest('pre,.tw,.katex-display,textarea,input,.sheet,.mermaid'); }, {passive: true});
  document.addEventListener('touchend', e => {
    if (!ok) return;
    const c = curQ(); if (!c || c.kind !== 'exam') return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Date.now() - st < 600 && Math.abs(dx) > 70 && Math.abs(dy) < 45) act(dx < 0 ? 'next' : 'prev');
  }, {passive: true});
  addEventListener('hashchange', () => { S.showResult = true; closeSheet(); route(); });
  addEventListener('resize', () => fitMath(document));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
  addEventListener('load', () => math(document.body));
  addEventListener('claude:export', e => {
    const rows = BANK.filter(q => q.src === 'mine').map(q => ({'Mã': q.id, 'Module': q.m, 'Chủ đề': topicName(q), 'Câu hỏi': stripTxt(q.q), 'Đáp án': q.type === 'mcq' ? stripTxt(q.o[q.a]) : q.type === 'essay' ? '' : String(q.ans), 'Bạn đã làm': S.st[q.id] ? S.st[q.id].c + '/' + S.st[q.id].n + ' đúng' : ''}));
    e.detail.setRows('#view', rows);
  });
}

/* ---------- khởi động ---------- */
const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data ? hot.data : {});
})();
