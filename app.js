'use strict';
/* ---------- datos ---------- */
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const INFO = {
  A1: ['Primeros pasos', '#d81e1e', '#fff'], A2: ['Vida cotidiana', '#ffb000', '#16171b'], B1: ['Independencia', '#0a7d3e', '#fff'],
  B2: ['Con soltura', '#0b57c4', '#fff'], C1: ['Dominio', '#7d2a91', '#fff'], C2: ['Como un nativo', '#ff6fa8', '#16171b']};
const STOPS = [['Vocabulario', 'cards'], ['Gramática', 'gap'], ['Escuchar', 'ear'], ['Hablar', 'mic'], ['Examen', 'flag']];
const tidy = s => s.replace(/\s+/g, ' ').replace(/\s+([,.!?;:])/g, '$1').trim();
function parseCourse(txt, lv) {
  const units = [];
  for (const raw of txt.split('\n')) {
    const k = raw[0], p = raw.slice(2).split(' | ').map(tidy), u = units.at(-1);
    if (k === '@') units.push({id: lv + '-' + units.length, lv, t: p[0], g: p[1], v: [], s: [], x: []});
    else if (k === '!') u.tip = raw.slice(2);
    else if (k === 'v') u.v = raw.slice(2).split(';').map(w => { const i = w.indexOf('='); return {en: w.slice(0, i).trim(), es: w.slice(i + 1).trim()}; });
    else if (k === 's') u.s.push(sentence(p[0], p[1]));
    else if (k === 'x') u.x.push({wrong: p[0], right: p[1], why: p[2]});
  }
  return units;
}
function sentence(raw, es) {
  const m = raw.match(/^(.*?)\{([^}]+)\}(.*)$/), opts = m[2].split('|').map(x => x.trim());
  const full = tidy(m[1] + (opts[0] === '-' ? '' : opts[0]) + m[3]);
  return {raw, pre: m[1], post: m[3], opts, es, en: full[0].toUpperCase() + full.slice(1)};
}
const UNITS = Object.fromEntries(LEVELS.map(l => [l, parseCourse(COURSE[l], l)]));
const ALL = LEVELS.flatMap(l => UNITS[l]);
const lines = (d, dlg) => d.split('\n').map(x => { const p = x.split('|'); return dlg ? {who: p[0], en: p[1], es: p[2]} : {en: p[0], es: p[1]}; });
const quiz = q => q.split('\n').map(x => { const p = x.split('|'); return {q: p[0], a: p[1], opts: p.slice(1)}; });

/* ---------- estado ---------- */
const KEY = 'anden1';
const fresh = () => ({v: 1, ready: false, level: 'A1', goal: 40, xp: {}, done: {}, srs: {}, skills: {}, seen: {}, miss: [], accent: 'en-US', voice: '', rate: .95, sound: true, key: '', coins: 0, freeze: 1, frozen: {}, boost: 0, stamps: {}, tot: {}, best: 0, day: null});
let S = fresh();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('No se ha podido guardar el progreso en este dispositivo.'); } };
const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const today = () => S.xp[dkey()] || 0;
function streak() { let n = 0, i = today() ? 0 : 1; for (;; i++) { const k = dkey(ago(i)); if (S.xp[k]) n++; else if (!S.frozen[k]) return n; } }
const addXp = n => { S.xp[dkey()] = today() + n; };
const DAY = 864e5, GAPS = [0, 1, 2, 4, 8, 16, 35, 70];
function srsPut(id, card, ok) {
  const c = S.srs[id] || (S.srs[id] = {...card, b: 0, d: 0});
  c.b = ok ? Math.min(c.b + 1, GAPS.length - 1) : 0;
  const t = new Date(); t.setHours(4, 0, 0, 0);
  c.d = ok ? +t + GAPS[c.b] * DAY : Date.now();
}
const due = () => Object.entries(S.srs).filter(([, c]) => c.d <= Date.now()).sort((a, b) => a[1].d - b[1].d);
const unitDone = u => !!(S.done[u.id] || {})[4];
const nextUnit = l => UNITS[l].find(u => !unitDone(u));
const nextStop = u => { const d = S.done[u.id] || {}; const i = [0, 1, 2, 3, 4].findIndex(n => !d[n]); return i < 0 ? 4 : i; };

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), stage = $('#stage');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const take = (a, n) => shuffle(a).slice(0, n);
const PATHS = {
  map: '<path d="M6 3v18M6 6h9a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h9"/>', grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  loop: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  ear: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>', mic: '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
  book: '<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14"/>', pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>', keys: '<path d="M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8"/>',
  cards: '<path d="M4 7h11v13H4zM8 7V4h12v13h-5"/>', gap: '<path d="M3 17h4M17 17h4M9 17h6M9 13h6"/>', flag: '<path d="M5 21V4h13l-3 4 3 4H5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 13l5 5 9-11"/>',
  down: '<path d="M6 9l6 6 6-6"/>', back: '<path d="M15 5l-7 7 7 7"/>', play: '<path d="M7 4l13 8-13 8z"/>', stop: '<path d="M6 6h12v12H6z"/>', send: '<path d="M12 20V5M5 12l7-7 7 7"/>', gift: '<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-5-5-2-4 1 0 2 2 2 4 0-2 1-4 2-4 3-1 3 4-2 4"/>', bolt: '<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>', fire: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3 2-4 1 2 2 2 2 2 1-3 0-6 2-9z"/>', spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>', alert: '<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>'};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }
const speakOpt = o => ({accent: S.accent, name: S.voice, rate: S.rate, ...o});
const say = (t, o) => Voice.say(t.replace(/\(=.*?\)/g, ''), speakOpt(o));
function tint(l) {
  const [, c, o] = INFO[l], r = document.documentElement.style;
  r.setProperty('--line', c); r.setProperty('--on', o); $('meta[name=theme-color]').content = c;
}

/* comparación de textos */
const CON = {"i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "he's": 'he is', "she's": 'she is', "that's": 'that is', "what's": 'what is', "there's": 'there is', "where's": 'where is', "let's": 'let us', "can't": 'cannot', 'can not': 'cannot', "won't": 'will not', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "shouldn't": 'should not', "wouldn't": 'would not', "couldn't": 'could not', "mustn't": 'must not', "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will', "they'll": 'they will', "i've": 'i have', "we've": 'we have', "you've": 'you have', "they've": 'they have', "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would'};
const NUM = {zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100};
const HOMO = {their: 'there', too: 'to', '2': 'to', hear: 'here', wear: 'where', our: 'hour', knew: 'new', know: 'no', right: 'write', sea: 'see', buy: 'by', bye: 'by', four: 'for', '4': 'for', ate: '8', won: '1', read: 'red', weather: 'whether', its: 'it is', meet: 'meat', week: 'weak', piece: 'peace', whole: 'hole', wood: 'would', sun: 'son', colour: 'color', favourite: 'favorite', neighbour: 'neighbor', practise: 'practice', realised: 'realized', realise: 'realize', programme: 'program'};
const plain = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/\(=.*?\)/g, '').replace(/[-–—/]/g, ' ').replace(/[^a-z0-9'£ ]/g, '').replace(/\s+/g, ' ').trim();
const norm = s => plain(s).split(' ').map(w => CON[w] || w).join(' ').replace(/can not/g, 'cannot').replace(/'/g, '');
const sound = w => { w = String(NUM[w] ?? w); return HOMO[w] || w; };
function lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
// marca qué palabras del original aparecen, en orden, en lo dicho o escrito
function align(target, got, spoken) {
  const words = target.split(/\s+/), f = w => norm(w).split(' ').map(spoken ? sound : x => x).join(' '), a = words.map(f);
  const b = norm(got).split(' ').map(spoken ? sound : x => x).join(' ').split(' ');
  const A = []; a.forEach((w, i) => w && w.split(' ').forEach(p => A.push([p, i])));
  const L = Array.from({length: A.length + 1}, () => Array(b.length + 1).fill(0));
  for (let i = A.length; i--;) for (let j = b.length; j--;) L[i][j] = A[i][0] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Set(), tot = {}, got2 = {};
  for (let i = 0, j = 0; i < A.length && j < b.length;) if (A[i][0] === b[j]) { hit.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  A.forEach(([, w], i) => { tot[w] = (tot[w] || 0) + 1; if (hit.has(i)) got2[w] = (got2[w] || 0) + 1; });
  return {ratio: A.length ? hit.size / A.length : 0, html: words.map((w, i) => `<span class="${!tot[i] || got2[i] === tot[i] ? 'w-ok' : 'w-no'}">${esc(w)}</span>`).join(' ')};
}

/* ---------- inteligencia artificial (opcional, con clave propia) ---------- */
const str = {type: 'string'}, obj = p => ({type: 'object', properties: p, required: Object.keys(p), additionalProperties: false}), arr = i => ({type: 'array', items: i});
async function ai(system, messages, schema) {
  let r;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', {method: 'POST',
      headers: {'content-type': 'application/json', 'x-api-key': S.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'},
      body: JSON.stringify({model: 'claude-opus-5-5', max_tokens: 8000, system, messages, output_config: {effort: 'low', format: {type: 'json_schema', schema}}})});
  } catch { throw Error('Sin conexión. Comprueba internet y vuelve a intentarlo.'); }
  if (!r.ok) {
    const m = ((await r.json().catch(() => ({}))).error || {}).message || '';
    throw Error(r.status === 401 ? 'La clave no es válida. Revísala en Perfil.' : /credit/i.test(m) ? 'La cuenta de la clave no tiene saldo.' : r.status === 429 ? 'Demasiadas peticiones. Espera un minuto.' : 'El profesor no responde ahora (error ' + r.status + '). Inténtalo de nuevo.');
  }
  const j = await r.json(), t = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  if (j.stop_reason === 'refusal' || !t) throw Error('El profesor no puede responder a eso. Prueba con otra frase.');
  try { return JSON.parse(t); } catch { throw Error('La respuesta llegó incompleta. Inténtalo de nuevo.'); }
}

/* ---------- ejercicios ---------- */
const meanings = (w, key, lv) => { const pool = UNITS[lv].flatMap(u => u.v).filter(x => x.en !== w.en && x.es !== w.es); return shuffle([w[key], ...take([...new Set(pool.map(x => x[key]))], 3)]); };
const wid = w => 'w:' + w.en + '|' + w.es;
const E = {
  pairs: ws => ({k: 'pairs', ws, sk: 'Vocabulario'}),
  en: (w, lv) => ({k: 'pick', task: '¿Qué significa?', big: w.en, say: w.en, auto: 1, opts: meanings(w, 'es', lv), a: w.es, w, sk: 'Vocabulario'}),
  es: (w, lv) => ({k: 'pick', task: '¿Cómo se dice?', big: w.es, opts: meanings(w, 'en', lv), a: w.en, sayOpt: 1, after: w.en, w, sk: 'Vocabulario'}),
  hear: (w, lv) => ({k: 'pick', task: 'Escucha y elige el significado', ear: w.en, opts: meanings(w, 'es', lv), a: w.es, shown: w.en + ' = ' + w.es, w, sk: 'Escuchar'}),
  type: w => ({k: 'type', task: 'Escríbelo en inglés', big: w.es, a: w.en, w, sk: 'Escribir'}),
  gap: s => ({k: 'gap', s, sk: 'Gramática'}),
  build: (s, u) => ({k: 'build', task: 'Traduce la frase', big: s.es, a: s.en, words: bank(s, u), sk: 'Gramática'}),
  hbuild: (s, u) => ({k: 'build', task: 'Escucha y ordena', ear: s.en, a: s.en, es: s.es, words: bank(s, u), sk: 'Escuchar'}),
  dict: (en, es) => ({k: 'dict', a: en, es, sk: 'Dictado'}),
  speak: (en, es) => ({k: 'speak', a: en, es, sk: 'Hablar'}),
  fix: x => ({k: 'pick', task: '¿Cuál es correcta?', note: (x.wrong.match(/\(=(.*?)\)/) || [])[1], opts: shuffle([x.wrong.replace(/\s*\(=.*?\)/, ''), x.right]), a: x.right, after: x.right, why: x.why, sk: 'Gramática'}),
  tip: u => ({k: 'tip', u})
};
const bare = w => w.replace(/^[«"“]+|[.,!?;:»"”]+$/g, '');
function bank(s, u) {
  const own = s.en.split(' ').map(bare).filter(Boolean), low = own.map(w => w.toLowerCase());
  const extra = [...new Set([...s.opts.slice(1), ...u.s.flatMap(x => x.en.split(' ').map(bare))].filter(w => w && w !== '-' && !w.includes(' ') && !low.includes(w.toLowerCase()) && !/^[A-Z]/.test(w)))].slice(0, 3);
  return shuffle([...own, ...extra]);
}
function lesson(u, n) {
  const v = shuffle(u.v), s = shuffle(u.s), l = u.lv, short = [...s].sort((a, b) => a.en.length - b.en.length);
  if (n === 0) return [E.pairs(v.slice(0, 5)), ...v.slice(0, 5).map(w => E.en(w, l)), E.pairs(v.slice(5, 10)), ...v.slice(5, 9).map(w => E.es(w, l)), ...v.slice(9).map(w => E.en(w, l)), ...v.slice(0, 4).map(E.type)];
  if (n === 1) return [E.tip(u), ...s.slice(0, 4).map(E.gap), ...u.x.map(E.fix), ...s.slice(4).map(E.gap), ...short.slice(0, 3).map(x => E.build(x, u))];
  if (n === 2) return [...v.slice(0, 4).map(w => E.hear(w, l)), ...s.slice(0, 3).map(x => E.hbuild(x, u)), ...s.slice(3).map(x => E.dict(x.en, x.es))];
  if (n === 3) return [...v.slice(0, 3).map(w => E.speak(w.en, w.es)), ...short.map(x => E.speak(x.en, x.es))];
  return shuffle([...v.slice(0, 3).map(E.type), ...v.slice(3, 6).map(w => E.es(w, l)), ...s.slice(0, 3).map(E.gap), ...s.slice(3, 5).map(x => E.build(x, u)), ...s.slice(5, 7).map(x => E.dict(x.en, x.es)), ...take(u.x, 1).map(E.fix), E.speak(s[2].en, s[2].es)]);
}

/* ---------- sesión ---------- */
let R = null; // sesión en curso
function openStage(html) { stage.hidden = false; stage.innerHTML = html; document.body.style.overflow = 'hidden'; fitStage(); }
function closeStage() { if (G) { clearInterval(G.t); G = null; } R = null; Chat = null; P = null; dropRec(); playTok++; Voice.stop(); Voice.abort(); stage.hidden = true; stage.innerHTML = ''; document.body.style.overflow = ''; render(); }
function fitStage() { const v = window.visualViewport; if (v) { stage.style.setProperty('--vh', v.height + 'px'); stage.style.top = v.offsetTop + 'px'; } }
if (window.visualViewport) { visualViewport.addEventListener('resize', fitStage); visualViewport.addEventListener('scroll', fitStage); }
const barHtml = t => `<div class="bar"><button class="icb" data-a="close" aria-label="Cerrar">${ic('x')}</button><h2 class="grow">${esc(t)}</h2></div>`;
function run(items, opt = {}) {
  if (!items.length) return toast('Todavía no hay ejercicios aquí.');
  R = {q: [...items], i: 0, n: items.length, ok: 0, tot: 0, retry: 0, ...opt};
  openStage(`<div class="ses"><div class="bar"><button class="icb" data-a="close" aria-label="Salir">${ic('x')}</button><div class="track"><i style="width:0"></i></div><b class="combo" aria-hidden="true"></b></div><div class="body"></div><div class="foot"></div></div>`);
  show();
}
const setFoot = (h, c = '') => { const f = $('.foot', stage); f.className = 'foot ' + c; f.innerHTML = h; };
const checkBtn = (dis = true) => `<button class="btn" data-a="check" ${dis ? 'disabled' : ''}>Comprobar</button>`;
const earBtns = `<div class="ear"><button data-a="hear" aria-label="Escuchar">${ic('ear')}</button><button class="slow" data-a="slow">Lento</button></div>`;
function show() {
  const it = R.q[R.i], b = $('.body', stage); R.sel = null; R.locked = false; Voice.abort(); dropRec();
  $('.track i', stage).style.width = Math.min(100, R.i / R.q.length * 100) + '%'; b.scrollTop = 0;
  const T = t => `<h2 class="task">${t}</h2>`, big = t => `<p class="q">${esc(t)}</p>`;
  if (it.k === 'tip') {
    b.innerHTML = T(esc(it.u.t)) + `<p class="soft">${esc(it.u.g)}</p><div class="tip">${it.u.tip}</div><h3>Ejemplos</h3><div>${it.u.s.slice(0, 3).map(s => `<button class="ln" data-say="${esc(s.en)}"><span>${esc(s.en)}</span><em>${esc(s.es)}</em></button>`).join('')}</div>`;
    return setFoot('<button class="btn" data-a="next">Empezar</button>');
  }
  if (it.k === 'pick') {
    const head = it.ear ? earBtns : it.big ? `<div class="row">${it.say ? `<button class="icb" data-a="hear" aria-label="Escuchar">${ic('ear')}</button>` : ''}${big(it.big)}</div>` : '';
    b.innerHTML = T(esc(it.task)) + (it.note ? `<p class="soft">Quieres decir: ${esc(it.note)}</p>` : '') + head + `<div class="opts">${it.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    setFoot(checkBtn()); if (it.ear || it.auto) say(it.ear || it.say);
  }
  if (it.k === 'gap') {
    it.o2 = it.o2 || shuffle(it.s.opts);
    b.innerHTML = T('Cubre el hueco') + `<p class="q">${esc(it.s.pre)}<span class="gapw">&nbsp;</span>${esc(it.s.post)}</p><p class="soft">${esc(it.s.es)}</p><div class="opts">${it.o2.map((o, i) => `<button class="opt" data-o="${i}">${o === '-' ? 'nada' : esc(o)}</button>`).join('')}</div>`;
    setFoot(checkBtn());
  }
  if (it.k === 'type') {
    const hint = it.a.split(' ').map(w => w[0] + ' _'.repeat(w.length - 1)).join('   ');
    b.innerHTML = T(it.task) + big(it.big) + `<p class="soft" aria-label="Empieza por ${esc(it.a[0])}">${esc(hint)}</p>` + input('Escribe en inglés'); setFoot(checkBtn()); focusIn();
  }
  if (it.k === 'dict') { b.innerHTML = T('Escribe lo que oyes') + earBtns + `<textarea class="in" rows="2" placeholder="Escribe la frase" ${noauto}></textarea>`; setFoot(checkBtn()); say(it.a); }
  if (it.k === 'build') {
    R.sel = []; b.innerHTML = T(it.task) + (it.ear ? earBtns : big(it.big)) + `<div class="slot" aria-label="Tu frase"></div><div class="bank">${it.words.map((w, i) => `<button class="tok" data-w="${i}">${esc(w)}</button>`).join('')}</div>`;
    setFoot(checkBtn()); if (it.ear) say(it.ear);
  }
  if (it.k === 'pairs') {
    R.left = it.ws.length; R.bad = 0;
    const L = shuffle(it.ws), Q = shuffle(it.ws);
    b.innerHTML = T('Une las parejas') + `<div class="pairs">${L.map((w, i) => `<button class="opt" data-p="${it.ws.indexOf(w)}" data-side="en">${esc(w.en)}</button><button class="opt" data-p="${it.ws.indexOf(Q[i])}" data-side="es">${esc(Q[i].es)}</button>`).join('')}</div>`; setFoot('');
  }
  if (it.k === 'speak') {
    b.innerHTML = T('Dilo en voz alta') + `<div class="row"><button class="icb" data-a="hear" aria-label="Escuchar">${ic('ear')}</button><p class="q" id="target">${esc(it.a)}</p></div><p class="soft">${esc(it.es)}</p><div class="grow"></div><div id="talk"></div>`;
    setFoot('<button class="btn ghost" data-a="skip">Ahora no puedo hablar</button>'); talkUi(); say(it.a);
  }
}
const noauto = 'autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" lang="en"';
const input = ph => `<input class="in" type="text" placeholder="${ph}" ${noauto}>`;
const focusIn = () => { const i = $('.in', stage); if (i) i.focus({preventScroll: true}); };
function talkUi(msg) {
  const t = $('#talk'); if (!t) return;
  t.innerHTML = Voice.canListen()
    ? `<button class="mic" data-a="talk" aria-label="Hablar">${ic('mic')}</button><p class="center soft" id="heard" style="margin-top:16px">${esc(msg || 'Toca el micrófono y habla')}</p>`
    : Voice.canRecord() ? `<button class="mic" data-a="rec" aria-label="Grabar">${ic('mic')}</button><p class="center soft" id="heard" style="margin-top:16px">${esc(msg || 'Grábate y compara tu voz con el original')}</p><div id="cmp"></div>`
    : `<p class="center soft">Aquí no hay acceso al micrófono. Repite la frase en voz alta y continúa.</p>`;
}
// pinta en verde, mientras se habla, las palabras ya reconocidas
const live = (target, got) => align(target, got, true).html.replace(/w-no/g, '');
async function talk() {
  const m = $('.mic', stage); if (m.classList.contains('live') || m.classList.contains('wait')) return Voice.endListen();
  const it = R.q[R.i], me = R, tg = $('#target'); m.classList.add('wait'); $('#heard').textContent = 'Un momento…'; tg.textContent = it.a;
  try {
    const got = await Voice.listen({accent: S.accent, onReady: () => { if (!m.isConnected) return; m.classList.replace('wait', 'live'); $('#heard').textContent = 'Habla ahora'; },
      onPartial: t => { if (!m.isConnected) return; $('#heard').textContent = t; tg.innerHTML = live(it.a, t); }, done: t => align(it.a, t, true).ratio === 1});
    if (R !== me || R.q[R.i] !== it) return;
    const al = align(it.a, got, true); tg.innerHTML = al.html; m.classList.remove('live', 'wait'); R.tries = (R.tries || 0) + 1;
    const ok = al.ratio >= .75;
    if (!ok && R.tries < 3) { talkUi('He entendido: «' + got + '». Prueba otra vez.'); return; }
    R.tries = 0; result(ok, {title: ok ? (al.ratio > .97 ? 'Se te entiende perfectamente' : 'Se te entiende bien') : 'Esta cuesta: volverá a salir', extra: 'He entendido: «' + got + '»', noAns: true});
  } catch (e) {
    if (R !== me || R.q[R.i] !== it || e.message === 'aborted') return;
    talkUi(e.message === 'no-speech' ? 'No he oído nada. Prueba otra vez, más cerca.' : e.message === 'not-allowed' ? 'El micrófono está bloqueado. Actívalo en Ajustes del iPhone.' : undefined);
  }
}
let rec = null, recBusy = false;
const dropRec = () => { if (rec) { rec.stop(); rec = null; } };
async function recordUi() {
  const m = $('.mic', stage), it = R && R.q[R.i]; if (!m || recBusy) return; recBusy = true;
  try {
    if (rec) {
      const r = rec; rec = null; m.classList.remove('live'); $('#heard').textContent = 'Así has sonado'; it.url = await r.stop(); if (!m.isConnected) return;
      $('#cmp').innerHTML = `<div class="stack" style="margin-top:14px"><div class="row"><button class="btn ghost" data-a="hear">Original</button><button class="btn ghost" data-a="mine">Tu voz</button></div><div class="row"><button class="btn ghost" data-a="self0">Repetir</button><button class="btn line" data-a="self1">Suena bien</button></div></div>`;
      A.mine(); return;
    }
    Voice.stop(); $('#cmp').innerHTML = ''; m.classList.add('wait'); $('#heard').textContent = 'Un momento…';
    const r = await Voice.record(() => { if (rec === r) recordUi(); }); if (!m.isConnected) { r.stop(); return; }
    rec = r; m.classList.replace('wait', 'live'); $('#heard').textContent = 'Habla ahora. Para sola cuando callas';
  } catch { m.classList.remove('wait'); const h = $('#heard'); if (h) h.textContent = 'El micrófono está bloqueado. Actívalo en Ajustes del iPhone.'; } finally { recBusy = false; }
}
function check() {
  const it = R.q[R.i]; if (R.locked) return;
  if (it.k === 'pick' || it.k === 'gap') {
    if (R.sel === null) return;
    const opts = it.k === 'gap' ? it.o2 : it.opts, a = it.k === 'gap' ? it.s.opts[0] : it.a, ok = opts[R.sel] === a;
    $$('.opt', stage).forEach((b, i) => { if (opts[i] === a) b.classList.add('good'); else if (i === R.sel) b.classList.add('bad'); });
    if (it.k === 'gap') { $('.gapw', stage).textContent = a === '-' ? 'nada' : a; say(it.s.en); return result(ok, {ans: it.s.en}); }
    if (it.after) say(it.after);
    return result(ok, {ans: it.shown || it.a, extra: it.why});
  }
  const val = it.k === 'build' ? R.sel.map(i => it.words[i]).join(' ') : $('.in', stage).value;
  if (!val.trim()) return;
  const t = norm(it.a), g = norm(val), d = lev(t, g), ok = t === g || (it.k !== 'build' && d <= Math.floor(t.length / 12)) , exact = t === g;
  if (document.activeElement) document.activeElement.blur();
  say(it.a);
  result(ok, {title: ok && !exact ? 'Casi perfecto: fíjate en la ortografía' : '', ansHtml: ok && exact ? '' : it.k === 'dict' ? align(it.a, val).html : esc(it.a), extra: it.es, given: val});
}
const PRAISE = ['Correcto', 'Muy bien', 'Exacto', 'Así se dice', 'Perfecto'];
function result(ok, {title, ans, ansHtml, extra, noAns, given} = {}) {
  const it = R.q[R.i]; R.locked = true; R.last = {it, given}; if (S.sound) Voice.chime(ok);
  if (!R.test) {
    R.combo = ok ? (R.combo || 0) + 1 : 0; R.maxc = Math.max(R.maxc || 0, R.combo);
    if (ok) { peak('combo', R.combo); bump('ok'); if (it.sk === 'Hablar') bump('speak'); if (it.sk === 'Escuchar' || it.sk === 'Dictado') bump('ear'); if (it.k === 'type' || it.k === 'dict') bump('write'); }
    if (ok && R.combo >= 5 && R.combo % 5 === 0) { title = R.combo + ' seguidos: +5 XP'; R.bonus = (R.bonus || 0) + 5; }
  }
  const cb = $('.combo', stage); if (cb && !R.test) cb.textContent = R.combo > 1 ? R.combo + '×' : '';
  if (!it.again) { R.tot++; if (ok) R.ok++; const k = S.skills[it.sk] = S.skills[it.sk] || [0, 0]; k[1]++; if (ok) k[0]++; }
  if (it.w && !R.test) { if (!it.again || !ok) srsPut(wid(it.w), {en: it.w.en, es: it.w.es, lv: R.lv || 'A1'}, ok); }
  if (it.k === 'gap' && !R.test) { const id = 's:' + it.s.raw; if (!ok || S.srs[id]) srsPut(id, {raw: it.s.raw, es: it.s.es}, ok); }
  if (!ok && !R.test) { R.q.push({...it, again: 1, o2: null}); if (it.k !== 'pairs') { S.miss = S.miss.filter(m => m.a !== (it.a || it.s.en)); S.miss.unshift({a: it.a || it.s.en, it: {...it, url: undefined, again: undefined}}); S.miss.length = Math.min(S.miss.length, 60); } }
  if (ok && R.clean) S.miss = S.miss.filter(m => m.a !== (it.a || it.s?.en));
  save();
  if (R.test) return R.test(ok);
  const h = ansHtml ?? (ok && it.k !== 'gap' ? '' : esc(ans || ''));
  setFoot(`<h3 class="fb"><i>${ic(ok ? 'check' : 'x')}</i>${esc(title || (ok ? PRAISE[rnd(PRAISE.length)] : 'La respuesta era'))}</h3>${h && !noAns ? `<p class="ans">${h}</p>` : ''}${extra ? `<p>${esc(extra)}</p>` : ''}${!ok && S.key && !noAns ? '<button class="link" data-a="why">Explícamelo</button>' : ''}<button class="btn" data-a="next">Continuar</button>`, ok ? 'ok' : 'no');
}
async function explain(btn) {
  const me = R, {it, given} = R.last; btn.textContent = 'Pensando…'; btn.disabled = true;
  try {
    const r = await ai('Eres profesora de inglés para hispanohablantes. Explica en español, en 2 o 3 frases claras y sin saludos, por qué la respuesta correcta es esa.', [{role: 'user', content: JSON.stringify({correcta: it.a || it.s.en, respuesta_dada: given || (R.sel !== null && (it.o2 || it.opts || [])[R.sel]) || '', espanol: it.es || it.big || it.s?.es})}], obj({explicacion: str}));
    if (R === me) btn.outerHTML = `<p>${esc(r.explicacion)}</p>`;
  } catch (e) { btn.textContent = 'Explícamelo'; btn.disabled = false; toast(e.message); }
}
function next() {
  Voice.stop(); R.tries = 0; R.i++;
  if (R.i < R.q.length) return show();
  const pct = R.tot ? Math.round(R.ok / R.tot * 100) : 100, pass = !R.exam || pct >= 80;
  if (R.done) R.done(pct, pass); if (pass) bump('les'); const won = award(10 + R.ok + (R.bonus || 0)), xp = won.xp, first = streak(); $('.track i', stage).style.width = '100%';
  const b = $('.body', stage); b.classList.add('end');
  b.innerHTML = `<h1>${pass ? (R.exam ? 'Estación completada' : 'Parada completada') : 'Casi llegas'}</h1><p class="soft">${pass ? esc(R.msg || 'Buen trabajo. Lo aprendido volverá a salir en tus repasos.') : 'Para completar la estación necesitas un 80 %. Repasa la gramática y vuelve a intentarlo.'}</p><div class="nums"><div><b>${pct} %</b>aciertos</div><div><b>+${xp}</b>XP</div><div><b>${first}</b>${first === 1 ? 'día' : 'días'}</div></div>${won.html}`;
  if (won.party || (R.exam && pass)) confetti();
  const nx = R.next && pass ? R.next() : null; R.nx = nx;
  setFoot((nx ? `<button class="btn line" data-a="nx">${esc(nx[0])}</button>` : '') + `<button class="btn ${nx ? 'ghost' : ''}" data-a="close">Terminar</button>`);
}
function startStop(u, n) {
  tint(u.lv);
  run(lesson(u, n), {lv: u.lv, exam: n === 4, done: (p, ok) => { if (ok) (S.done[u.id] = S.done[u.id] || {})[n] = Math.max(p, (S.done[u.id] || {})[n] || 0); },
    next: () => { if (n < 4) return ['Siguiente: ' + STOPS[n + 1][0], () => startStop(u, n + 1)]; const m = nextUnit(u.lv) || (UNITS[LEVELS[LEVELS.indexOf(u.lv) + 1]] || [])[0]; return m && ['Próxima estación: ' + m.t, () => { S.level = m.lv; save(); unitPage(m); }]; }});
}

/* ---------- pantallas ---------- */
let tab = 'ruta', plv = S.level;
const TABS = [['ruta', 'Aprender', 'map'], ['practicar', 'Practicar', 'grid'], ['hablar', 'Hablar', 'chat'], ['premios', 'Premios', 'gift'], ['perfil', 'Perfil', 'user']];
const standalone = () => navigator.standalone || matchMedia('(display-mode:standalone)').matches;
function render() {
  if (!S.ready) { $('#tabs').hidden = true; return welcome(); }
  tint(S.level); const bad = {practicar: due().length, premios: ready()}, on = tab === 'repasar' ? 'practicar' : tab;
  $('#tabs').hidden = false; $('#tabs').innerHTML = TABS.map(([k, t, i]) => `<button data-tab="${k}" ${k === on ? 'aria-current="page"' : ''}><span>${ic(i)}</span>${t}${bad[k] ? `<i aria-label="${bad[k]} pendientes">${bad[k] > 99 ? '99+' : bad[k]}</i>` : ''}</button>`).join('');
  app.innerHTML = {ruta, practicar, hablar, repasar, premios, perfil}[tab]();
  if (tab === 'ruta') { const c = $('.now', app); if (c && c.offsetParent) scrollTo(0, Math.max(0, c.getBoundingClientRect().top + scrollY - innerHeight * .45)); }
}
const head = (t, p) => `<header class="field"><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</header>`;

/* hoja inferior */
let sheetFrom = null;
function sheet(html) {
  closeSheet(); sheetFrom = document.activeElement; const s = document.createElement('div'); s.id = 'sheet';
  s.innerHTML = `<button class="shade" data-a="unsheet" aria-label="Cerrar"></button><div role="dialog" aria-modal="true" tabindex="-1">${html}</div>`;
  document.body.append(s); s.lastChild.focus({preventScroll: true});
}
function closeSheet() { const s = $('#sheet'); if (!s) return; s.remove(); if (sheetFrom && sheetFrom.isConnected) sheetFrom.focus({preventScroll: true}); sheetFrom = null; }
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
const NODE_TXT = ['12 palabras nuevas con sonido', 'La regla, con ejemplos y práctica', 'Comprensión y dictado', 'Di las frases en voz alta', 'Con un 80 % completas la estación'];
function nodeSheet(id, n) {
  const u = ALL.find(x => x.id === id), sc = (S.done[id] || {})[n];
  sheet(`<h2>${STOPS[n][0]}</h2><p>${esc(u.t)}. ${NODE_TXT[n]}.</p>${sc ? `<p class="soft">Tu mejor resultado: ${sc} %</p>` : ''}<button class="btn line" data-stop="${id}|${n}">${sc ? 'Repetir' : 'Empezar'}</button>`);
}
// cada fila elige la voz y la hace sonar en el mismo toque
const SAMPLE = 'This is how I sound. Shall we begin?';
let vTok = 0;
function voiceSheet() {
  const vs = [['', 'Natural', 'Recomendada'], ...Voice.list(S.accent).map(v => [v.name, v.name, 'Voz del iPhone'])];
  sheet(`<h2>Elige una voz</h2><p class="soft">Toca una para oírla. Queda elegida la última que toques.</p><ul class="list lv">${vs.map(([k, t, d]) => `<li><button data-voice="${esc(k)}" aria-pressed="${k === S.voice}"><span class="sq">${ic('play')}</span><span class="grow"><b>${esc(t)}</b><small>${d}</small></span><span class="tickv">${ic('check')}</span></button></li>`).join('')}</ul><button class="btn" data-a="unsheet">Listo</button>`);
}
async function pickVoice(b) {
  const my = ++vTok, all = $$('#sheet [data-voice]'), reset = () => all.forEach(x => { $('.sq', x).innerHTML = ic('play'); });
  S.voice = b.dataset.voice; save(); all.forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); $('.sq', b).innerHTML = ic('ear');
  const row = $('.setb span:last-child', app); if (row) row.innerHTML = esc(S.voice || 'Natural') + ic('down');
  await say(SAMPLE); if (my === vTok) reset();
}
function levelSheet() {
  sheet(`<h2>Elige tu nivel</h2><ul class="list lv">${LEVELS.map(x => { const d = UNITS[x].filter(unitDone).length; return `<li><button data-level="${x}" aria-pressed="${x === S.level}" style="--line:${INFO[x][1]};--on:${INFO[x][2]}"><span class="sq">${x}</span><span class="grow"><b>${INFO[x][0]}</b><small>${d} de ${UNITS[x].length} estaciones</small></span>${x === S.level ? ic('check') : ''}</button></li>`; }).join('')}</ul>`);
}
// recorrido de cada estación: cinco paradas en curva, unidas por la línea
const CURVE = [0, -62, -84, -44, 18], STEP = 120;
function track(flip, upto) {
  const pt = CURVE.map((x, i) => [150 + x * flip, 52 + i * STEP]);
  const seg = n => pt.slice(1, n + 1).reduce((s, [x, y], i) => s + `C${pt[i][0]} ${pt[i][1] + 60} ${x} ${y - 60} ${x} ${y}`, 'M' + pt[0].join(' '));
  return `<svg class="rail" width="300" height="${STEP * 5}" viewBox="0 0 300 ${STEP * 5}" aria-hidden="true"><path d="${seg(4)}"/>${upto > 0 ? `<path class="on" d="${seg(Math.min(4, upto))}"/>` : ''}</svg>`;
}
function ruta() {
  const l = S.level, u = nextUnit(l), g = Math.min(100, today() / S.goal * 100), st = streak(), cur = UNITS[l].indexOf(u), up = LEVELS[LEVELS.indexOf(l) + 1];
  return `<header class="topbar"><div><button data-a="levels" aria-label="Nivel ${l}. Cambiar de nivel"><b class="badge">${l}</b>${ic('down')}</button><button data-tab="premios" aria-label="Racha: ${st} días">${ic('fire')}${st}</button><button data-tab="premios" aria-label="${S.coins} fichas">${ic('coin')}${S.coins}</button><button data-tab="perfil" aria-label="${today()} de ${S.goal} XP hoy">${ic('bolt')}${today()}/${S.goal}</button></div><div class="goal"><i style="width:${g}%"></i></div></header>
  ${UNITS[l].map((x, k) => { const d = S.done[x.id] || {}, dn = unitDone(x), at = dn ? 5 : x === u ? nextStop(x) : -1, f = k % 2 ? -1 : 1;
    return `<section class="unit ${at < 0 ? 'later' : ''}"><div class="ban"><div><small>Estación ${k + 1}</small><h2>${esc(x.t)}</h2></div><button data-unit="${x.id}" aria-label="Guía de ${esc(x.t)}">${ic('book')}</button></div><div class="nodes ${f < 0 ? 'flip' : ''}">${track(f, at)}${STOPS.map(([t, i], n) => { const now = n === at, ok = d[n]; return `<button class="node ${ok ? 'done' : ''} ${now ? 'now' : ''}" data-node="${x.id}|${n}" style="left:calc(50% + ${CURVE[n] * f}px);top:${n * STEP + 14}px" aria-label="${t}, ${esc(x.t)}${ok ? ', completada' : ''}">${now ? `<em>${Object.keys(d).length ? 'Seguir' : 'Empezar'}</em>` : ''}${ic(ok && n < 4 ? 'check' : i)}<span>${t}</span></button>`; }).join('')}</div></section>`; }).join('')}
  ${cur < 0 ? `<div class="pad stack center" style="padding-top:20px"><h2>Línea ${l} completada</h2>${up ? `<button class="btn line" data-level="${up}">Pasar a ${up}</button>` : ''}</div>` : ''}`;
}
function unitPage(u) {
  tint(u.lv); const n = nextStop(u);
  openStage(`<div class="ses">${barHtml('Guía')}<div class="body" style="padding-inline:0"><div class="pad"><h1>${esc(u.t)}</h1><p class="soft">${esc(u.g)}</p></div><div class="pad stack"><h2>La regla</h2><div class="tip">${u.tip}</div><h2>Errores típicos</h2>${u.x.map(x => `<div><p class="w-no" style="text-decoration:line-through">${esc(x.wrong)}</p><p><b>${esc(x.right)}</b></p><p class="soft small">${esc(x.why)}</p></div>`).join('')}<h2>Palabras</h2><div>${u.v.map(w => `<button class="ln" data-say="${esc(w.en)}"><span>${esc(w.en)}</span><em>${esc(w.es)}</em></button>`).join('')}</div></div></div><div class="foot"><button class="btn line" data-stop="${u.id}|${n}">${unitDone(u) ? 'Repetir el examen' : 'Empezar: ' + STOPS[n][0]}</button></div></div>`);
}
const li = (act, icon, t, s, on = 1) => `<li><button data-a="${act}"><span class="sq ${on ? '' : 'off'}">${ic(icon)}</span><span class="grow"><b>${esc(t)}</b><small>${esc(s)}</small></span></button></li>`;
const chips = () => `<div class="chips" role="group" aria-label="Nivel">${LEVELS.map(l => `<button data-plv="${l}" aria-pressed="${l === plv}" style="--c:${INFO[l][1]};--o:${INFO[l][2]}">${l}</button>`).join('')}</div>`;
const tile = (act, icon, t, s, c, on = 1) => `<button class="tile" data-a="${act}" style="--t:${c}"><span class="sq ${on ? '' : 'off'}">${ic(icon)}</span><b>${t}</b><small>${s}</small></button>`;
function practicar() {
  tint(plv); const n = due().length, [red, yel, gre, blu, pur, pin] = LEVELS.map(l => INFO[l][1]), s = saying();
  return head('Practicar') + `<div class="pad stack" style="margin-bottom:26px"><button class="hero" ${n ? 'data-a="review"' : 'data-tab="repasar"'}><span class="sq">${ic('loop')}</span><span class="grow"><b>Repaso de hoy</b><small>${n ? n + (n === 1 ? ' tarjeta te espera' : ' tarjetas te esperan') : 'Nada pendiente'}</small></span></button>
  <button class="link" data-tab="repasar" style="justify-self:start">Ver repasos y mis fallos</button></div>` + chips() + `<div class="tiles">${[
    tile('rush', 'bolt', 'Contrarreloj', S.best ? 'Récord: ' + S.best : '60 segundos', red), tile('p-dial', 'ear', 'Escuchar', 'Diálogos', blu), tile('p-speak', 'mic', 'Pronunciar', 'Repite frases', gre), tile('p-dict', 'keys', 'Dictado', 'Escribe lo que oyes', pur),
    tile('p-read', 'book', 'Leer', 'Textos cortos', yel), tile('p-write', 'pen', 'Escribir', 'Redacciones', pin), tile('p-voc', 'cards', 'Vocabulario', 'Palabras mezcladas', gre), tile('p-gram', 'gap', 'Gramática', 'Huecos y frases', blu),
    tile('p-snd', 'alert', 'Sonidos', 'Los 12 difíciles', red), tile('p-err', 'x', 'Errores típicos', 'Trampas del español', pur), tile('p-ai', 'spark', 'A medida', S.key ? 'Elige tú el tema' : 'Con profesor IA', yel, S.key)].join('')}</div>
  <button class="saying" data-say="${esc(s.en)}">${ic('ear')}<span><small>Expresión del día</small><b>${esc(s.en)}</b><small>${esc(s.es)}</small></span></button>`;
}
function hablar() {
  tint(plv); const ds = DIALOGUES.filter(d => d.l === plv), sc = SCENES.filter(s => s.l === plv);
  return head('Hablar', 'Conversaciones del nivel que elijas.') + chips() + `<h2 class="sec">Interpreta un papel</h2><ul class="list">${ds.map(d => `<li><button data-role="${DIALOGUES.indexOf(d)}"><span class="sq">${ic('mic')}</span><span><b>${esc(d.t)}</b><small>La app hace de una persona y tú de la otra</small></span></button></li>`).join('')}</ul><h2 class="sec">Conversa con el profesor IA</h2>${S.key ? '' : '<div class="note"><p>Conversación abierta: responde a lo que digas y corrige tus errores. Se activa en Perfil con una clave de Anthropic.</p><button class="link" data-tab="perfil" style="justify-self:start">Ir a Perfil</button></div>'}<ul class="list">${sc.map(s => `<li><button data-scene="${SCENES.indexOf(s)}"><span class="sq ${S.key ? '' : 'off'}">${ic('chat')}</span><span><b>${esc(s.t)}</b><small>${esc(s.o)}</small></span></button></li>`).join('')}</ul>`;
}
function repasar() {
  const n = due().length, tot = Object.keys(S.srs).length, solid = Object.values(S.srs).filter(c => c.b >= 4).length;
  return head('Repasar', 'Cada palabra vuelve justo antes de que la olvides.') + `<div class="pad stack" style="margin-bottom:30px"><div class="nums" style="justify-content:flex-start"><div><b>${n}</b>para hoy</div><div><b>${tot}</b>en estudio</div><div><b>${solid}</b>afianzadas</div></div>${n ? `<button class="btn line" data-a="review">Repasar ${Math.min(n, 20)}</button>` : `<p class="soft">${tot ? 'Nada pendiente por ahora. Mañana habrá más.' : 'Completa una parada de vocabulario y tus palabras aparecerán aquí.'}</p>`}</div><h2 class="sec">Mis fallos</h2><ul class="list">${S.miss.length ? li('misses', 'loop', 'Practicar mis fallos', S.miss.length + (S.miss.length === 1 ? ' ejercicio' : ' ejercicios') + '. Al acertarlos desaparecen.') : '<li class="soft" style="padding:12px 0">Aún no has fallado nada.</li>'}</ul>`;
}
function perfil() {
  const days = [...Array(7).keys()].map(i => ago(6 - i)), mx = Math.max(S.goal, ...days.map(d => S.xp[dkey(d)] || 0)), tot = Object.values(S.xp).reduce((a, b) => a + b, 0);
  const sk = ['Vocabulario', 'Gramática', 'Escuchar', 'Dictado', 'Hablar', 'Leer', 'Escribir'];
  return head('Perfil', `Nivel ${lvlOf(tot)}, ${rankOf(lvlOf(tot))}. ${tot} XP, ${ALL.filter(unitDone).length} de ${ALL.length} estaciones`) + `<h2 class="sec" style="margin-bottom:12px">Esta semana</h2><div class="week">${days.map(d => { const x = S.xp[dkey(d)] || 0; return `<div>${x || ''}<i style="height:${x / mx * 70}%"></i>${'DLMXJVS'[d.getDay()]}</div>`; }).join('')}</div>
  <h2 class="sec" style="margin-bottom:12px">Aciertos por destreza</h2>${sk.map(k => { const v = S.skills[k], p = v ? Math.round(v[0] / v[1] * 100) : 0; return `<div class="skill"><div><span>${k}</span><span class="soft">${v ? p + ' %' : 'sin datos'}</span></div><p><i style="width:${p}%"></i></p></div>`; }).join('')}
  <h2 class="sec" style="margin:22px 0 8px">Ajustes</h2><div class="set">
  <label>Acento<select data-set="accent"><option value="en-US" ${S.accent === 'en-US' ? 'selected' : ''}>Estadounidense</option><option value="en-GB" ${S.accent === 'en-GB' ? 'selected' : ''}>Británico</option></select></label>
  <button class="setb" data-a="voices"><span>Voz</span><span>${esc(S.voice || 'Natural')}${ic('down')}</span></button>
  <label>Velocidad<select data-set="rate">${[[.75, 'Pausada'], [.95, 'Normal'], [1.1, 'Nativa']].map(([v, t]) => `<option value="${v}" ${v == S.rate ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
  <label>Objetivo diario<select data-set="goal">${[20, 40, 80, 120].map(v => `<option value="${v}" ${v == S.goal ? 'selected' : ''}>${v} XP</option>`).join('')}</select></label>
  <label>Sonidos<input type="checkbox" data-set="sound" ${S.sound ? 'checked' : ''}></label></div>
  <p class="note">La voz natural está grabada para todo el curso. La primera vez que suena cada frase necesita conexión; después queda guardada. El profesor IA y las lecciones a medida usan la voz del iPhone.</p>
  <h2 class="sec">Profesor IA</h2><div class="note"><p>${S.key ? 'Activado. La clave está guardada solo en este dispositivo.' : 'Conversación libre, corrección de redacciones y lecciones a medida. Usa una clave de la API de Anthropic, que se paga aparte según el uso. Se guarda solo en este dispositivo y lo que escribas o digas al profesor se envía a Anthropic.'}</p>${S.key ? '<button class="btn ghost" data-a="delkey">Quitar la clave</button>' : `<input class="in" id="key" type="password" placeholder="Pega aquí la clave" autocomplete="off" aria-label="Clave de Anthropic"><button class="btn" data-a="setkey">Activar profesor</button>`}</div>
  <h2 class="sec">Progreso</h2><div class="pad stack"><button class="btn ghost" data-a="test">Repetir la prueba de nivel</button><button class="btn ghost" data-a="export">Copiar mi progreso</button><button class="btn ghost" data-a="import">Recuperar progreso copiado</button><button class="btn ghost" data-a="reset">Borrar todo el progreso</button></div>`;
}
function welcome() {
  tint('A1');
  const ios = /iPhone|iPad/.test(navigator.userAgent) && !standalone();
  app.innerHTML = `<header class="field" style="padding-bottom:40px"><p class="word" style="margin-bottom:56px">Andén</p><h1 style="font-size:46px">Tu línea directa al inglés</h1><p style="margin-top:14px;font-size:19px">Seis niveles, de la primera palabra al humor británico. Lee, escucha, habla y escribe un poco cada día.</p></header>
  ${ios ? '<div class="note"><h3>Primero, instálala</h3><p>En Safari toca Compartir y luego «Añadir a pantalla de inicio». Ábrela desde ahí: así funciona sin conexión y no pierdes el progreso.</p></div>' : ''}
  <div class="pad stack"><button class="btn line" data-a="test">Hacer la prueba de nivel</button><button class="btn ghost" data-a="zero">Empezar desde cero</button><p class="soft small center">La prueba tiene entre 4 y 24 preguntas.</p></div>`;
}
function placement() {
  const qs = l => take(UNITS[l].flatMap(u => u.s), 4).map(E.gap); let li_ = 0, good = 0, n = 0;
  const end = l => { S.level = plv = l; S.ready = true; tab = 'ruta'; save(); tint(l); const b = $('.body', stage); b.classList.add('end'); $('.track i', stage).style.width = '100%';
    b.innerHTML = `<p class="soft">Tu línea es la</p><h1 style="font-size:96px;color:var(--line)">${l}</h1><h2>${INFO[l][0]}</h2><p class="soft">Puedes cambiar de nivel cuando quieras desde arriba, en Aprender.</p>`; setFoot('<button class="btn line" data-a="close">Ver mi ruta</button>'); };
  run(qs('A1'), {test: ok => {
    n++; if (ok) good++;
    setTimeout(() => {
      if (!R) return;
      if (n === 4) { if (good < 3) return end(LEVELS[li_]); li_++; if (li_ > 5) return end('C2'); R.q.push(...qs(LEVELS[li_])); n = good = 0; }
      R.i++; show(); $('.track i', stage).style.width = R.i / 24 * 100 + '%';
    }, 900);
  }});
}

/* ---------- textos y diálogos ---------- */
let P = null, playTok = 0;
function picker(title, items, attr) {
  openStage(`<div class="ses">${barHtml(title)}<div class="body" style="padding-inline:0"><ul class="list">${items.map(([i, t, s, done]) => `<li><button data-${attr}="${i}"><span class="sq ${done ? '' : 'off'}">${ic(done ? 'check' : 'play')}</span><span><b>${esc(t)}</b><small>${esc(s)}</small></span></button></li>`).join('')}</ul></div></div>`);
}
function reader(kind, idx) {
  const src = (kind === 'd' ? DIALOGUES : READINGS)[idx]; tint(src.l);
  P = {kind, idx, src, ls: lines(src.d, kind === 'd'), hide: kind === 'd', open: new Set()};
  openStage(`<div class="ses">${barHtml(src.t)}<div class="body"><p class="soft">${kind === 'd' ? 'Escucha primero sin leer. Luego descubre el texto y toca una frase para ver la traducción.' : 'Toca una frase para oírla y ver la traducción.'}</p><div id="lns"></div></div><div class="foot"></div></div>`); drawLines();
}
function drawLines(on = -1) {
  $('#lns').innerHTML = P.ls.map((l, i) => `<button class="ln ${P.hide ? 'hid' : ''} ${i === on ? 'on' : ''}" data-ln="${i}">${l.who ? `<b class="soft">${l.who}. </b>` : ''}<span>${esc(l.en)}</span>${P.open.has(i) && !P.hide ? `<em>${esc(l.es)}</em>` : ''}</button>`).join('');
  setFoot(`<div class="row"><button class="btn ghost" data-a="playall">${ic(P.playing ? 'stop' : 'play')}${P.playing ? 'Parar' : 'Escuchar todo'}</button><button class="btn ghost" data-a="hide">${P.hide ? 'Ver texto' : 'Ocultar'}</button></div><button class="btn line" data-a="quiz">Responder preguntas</button>`);
}
async function playAll() {
  if (P.playing) { P.playing = false; playTok++; Voice.stop(); return drawLines(); }
  const my = ++playTok, me = P; P.playing = true;
  for (let i = 0; i < P.ls.length && my === playTok; i++) { drawLines(i); const e = $('.ln.on', stage); if (e) e.scrollIntoView({block: 'nearest'}); await say(P.ls[i].en, {second: P.ls[i].who === 'B'}); }
  if (my === playTok && P === me && $('#lns')) { P.playing = false; drawLines(); }
}
function startQuiz() {
  const {src, kind} = P, sk = kind === 'd' ? 'Escuchar' : 'Leer'; playTok++; Voice.stop();
  run(quiz(src.q).map(q => ({k: 'pick', task: 'Responde', big: q.q, opts: shuffle(q.opts), a: q.a, sk})), {done: () => { S.seen[src.t] = 1; }});
}
/* interpretar un papel */
function rolePlay(i) {
  const src = DIALOGUES[i]; tint(src.l); P = {src, ls: lines(src.d, true), at: 0, me: 'B', role: true};
  openStage(`<div class="ses">${barHtml(src.t)}<div class="body"><div class="chat" id="log"></div></div><div class="foot"></div></div>`);
  setFoot('<p class="center soft">¿Quién quieres ser?</p><button class="btn line" data-me="A">Quien empieza la conversación</button><button class="btn ghost" data-me="B">Quien responde</button>');
}
async function roleStep() {
  const l = P.ls[P.at], me = P, log = $('#log');
  if (!l) { S.seen['r' + P.src.t] = 1; const won = award(15); setFoot('<h3>Conversación terminada: +' + won.xp + ' XP</h3>' + won.html + '<button class="btn" data-a="swap">Cambiar de papel</button><button class="btn ghost" data-a="close">Terminar</button>', 'ok'); return; }
  const bub = (c, h) => { log.insertAdjacentHTML('beforeend', `<div class="msg ${c}">${h}</div>`); const b = $('.body', stage); b.scrollTop = b.scrollHeight; };
  if (l.who !== P.me) {
    setFoot('<p class="center soft">Escucha…</p>'); bub('a', `<span>${esc(l.en)}</span><small class="soft">${esc(l.es)}</small>`);
    await say(l.en, {second: l.who === 'B'}); if (P !== me || !$('#log')) return; P.at++; return roleStep();
  }
  setFoot(`<p class="soft">Te toca. Di en inglés:</p><p class="ans" id="target">${esc(l.en)}</p><p class="soft">${esc(l.es)}</p><div class="row"><button class="btn ghost" data-a="rhear">${ic('ear')}Oír</button>${Voice.canListen() ? `<button class="mic sm" data-a="rtalk" aria-label="Hablar">${ic('mic')}</button>` : ''}<button class="btn ghost" data-a="rnext">${Voice.canListen() ? 'Saltar' : 'Ya lo he dicho'}</button></div><p class="small soft" id="heard"></p>`);
}
async function roleTalk() {
  const m = $('.mic', stage), l = P.ls[P.at], me = P; if (m.matches('.live,.wait')) return Voice.endListen(); m.classList.add('wait'); $('#heard').textContent = 'Un momento…';
  try {
    const got = await Voice.listen({accent: S.accent, onReady: () => { if (m.isConnected) { m.classList.replace('wait', 'live'); $('#heard').textContent = 'Habla ahora'; } }, onPartial: t => { if (m.isConnected) { $('#heard').textContent = t; $('#target').innerHTML = live(l.en, t); } }, done: t => align(l.en, t, true).ratio === 1}); if (P !== me || !m.isConnected) return;
    const al = align(l.en, got, true), k = S.skills.Hablar = S.skills.Hablar || [0, 0]; k[1]++; m.classList.remove('live', 'wait'); $('#target').innerHTML = al.html;
    if (al.ratio >= .65) { k[0]++; bump('speak'); save(); if (S.sound) Voice.chime(true); setTimeout(() => P === me && m.isConnected && roleNext(), 350); } else $('#heard').textContent = 'He entendido: «' + got + '». Prueba otra vez o salta.';
  } catch (e) { if (P !== me || e.message === 'aborted') return; if (!m.isConnected) return; if (e.message === 'unsupported') return roleStep(); m.classList.remove('live', 'wait'); $('#heard').textContent = e.message === 'not-allowed' ? 'El micrófono está bloqueado. Actívalo en Ajustes del iPhone.' : 'No he oído nada. Prueba otra vez.'; }
}
function roleNext() { Voice.stop(); Voice.abort(); $('#log').insertAdjacentHTML('beforeend', `<div class="msg b">${esc(P.ls[P.at].en)}</div>`); P.at++; roleStep(); }

/* ---------- conversación con IA ---------- */
let Chat = null;
const needKey = () => { if (S.key) return true; toast('Activa primero el profesor IA en Perfil.'); return false; };
function openChat(i) {
  if (!needKey()) return; const s = SCENES[i]; tint(s.l); Chat = {s, h: [{who: 'a', t: s.o}], busy: false, turns: 0};
  openStage(`<div class="ses">${barHtml(s.t)}<div class="body"><div class="chat" id="log"></div></div><div class="compose"><textarea class="in" id="say" rows="1" placeholder="Tu mensaje" aria-label="Escribe en inglés" lang="en"></textarea>${Voice.canListen() ? `<button class="mic sm" data-a="ctalk" aria-label="Hablar">${ic('mic')}</button>` : ''}<button class="mic sm" data-a="csend" style="background:var(--ink);color:var(--bg)" aria-label="Enviar">${ic('send')}</button></div></div>`);
  drawChat(); say(s.o);
}
function drawChat() {
  $('#log').innerHTML = Chat.h.map((m, i) => m.who === 'a' ? `<button class="msg a" data-cs="${i}"><span>${esc(m.t)}</span>${m.es && m.open ? `<small class="soft">${esc(m.es)}</small>` : ''}</button>` : `<div class="msg b">${esc(m.t)}</div>${m.fix ? `<div class="fix"><b>${esc(m.fix)}</b><br>${esc(m.why)}</div>` : ''}`).join('') + (Chat.busy ? '<div class="msg a soft">Escribiendo…</div>' : '');
  const b = $('.body', stage); b.scrollTop = b.scrollHeight;
}
async function sendChat(text) {
  text = (text || '').trim(); if (!text || !Chat || Chat.busy) return; const c = Chat, u = {who: 'b', t: text}; c.h.push(u); c.busy = true; $('#say').value = ''; drawChat();
  const sys = `You are ${c.s.r}, in a role-play with a Spanish-speaking learner of English at CEFR level ${c.s.l}. Scenario: ${c.s.g} Stay in character. Use vocabulary and grammar suitable for ${c.s.l}, at most 3 short sentences, and normally end with a question so the learner keeps talking. Learner messages may come from speech recognition: ignore punctuation and capitalisation.
Fields: reply = your in-character answer in English. es = natural Spanish translation of reply. fix = if the learner's last message has a real mistake or sounds unnatural, the full corrected version in English; otherwise an empty string. why = a one-sentence explanation in Spanish of that correction; otherwise an empty string.`;
  const msgs = [{role: 'user', content: '(The scene begins.)'}, ...c.h.slice(-24).map(m => ({role: m.who === 'a' ? 'assistant' : 'user', content: m.t}))];
  if (msgs[1].role === 'user') msgs.shift();
  try {
    const r = await ai(sys, msgs, obj({reply: str, es: str, fix: str, why: str})); if (Chat !== c) return;
    u.fix = r.fix && norm(r.fix) !== norm(text) ? r.fix : ''; u.why = r.why; c.h.push({who: 'a', t: r.reply, es: r.es}); c.turns++; award(3); bump('speak');
    const k = S.skills.Hablar = S.skills.Hablar || [0, 0]; k[1]++; if (!u.fix) k[0]++; save(); c.busy = false; drawChat(); say(r.reply);
  } catch (e) { if (Chat !== c) return; c.busy = false; c.h.pop(); drawChat(); $('#say').value = text; toast(e.message); }
}
async function chatTalk() {
  const m = $('[data-a=ctalk]', stage), c = Chat; if (m.matches('.live,.wait')) return Voice.endListen(); m.classList.add('wait');
  try { const t = await Voice.listen({accent: S.accent, pause: 1600, onReady: () => m.classList.replace('wait', 'live'), onPartial: t => { const i = $('#say'); if (i) i.value = t; }}); if (Chat === c) { m.classList.remove('live', 'wait'); sendChat(t); } }
  catch (e) { if (Chat !== c) return; m.classList.remove('live', 'wait'); if (e.message === 'unsupported') { m.remove(); toast('Aquí no hay reconocimiento de voz. Usa el micrófono del teclado.'); } else if (e.message !== 'aborted') toast(e.message === 'not-allowed' ? 'El micrófono está bloqueado. Actívalo en Ajustes.' : 'No he oído nada. Prueba otra vez.'); }
}

/* ---------- escribir ---------- */
function writer(i) {
  const p = PROMPTS[i]; tint(p.l); P = {w: p};
  openStage(`<div class="ses">${barHtml(p.t)}<div class="body"><p class="q" style="font-size:21px">${esc(p.p)}</p><textarea class="in" id="txt" style="min-height:200px" placeholder="Escribe en inglés" lang="en">${esc((S.drafts || {})[p.t] || '')}</textarea><p class="soft small" id="wc">0 palabras</p><div id="out" class="stack"></div></div><div class="foot"></div></div>`);
  setFoot(`${S.key ? '<button class="btn line" data-a="correct">Corregir mi texto</button>' : ''}<button class="btn ghost" data-a="model">Comparar con un modelo</button>`); count();
}
const count = () => { const n = $('#txt').value.trim().split(/\s+/).filter(Boolean).length; $('#wc').textContent = n + (n === 1 ? ' palabra' : ' palabras'); };
const wroteXp = () => { if (P.paid) return; P.paid = 1; S.seen['w' + P.w.t] = 1; toast('+' + award(15).xp + ' XP'); };
async function correct(b) {
  const t = $('#txt').value.trim(), me = P; if (t.split(/\s+/).length < 8) return toast('Escribe al menos un par de frases.'); b.disabled = true; b.textContent = 'Corrigiendo…';
  try {
    const r = await ai(`Eres una profesora de inglés exigente y cercana. La alumna es hispanohablante, nivel ${me.w.l}. Corrige su texto. Campos: nivel = nivel MCER que demuestra; nota = entero de 0 a 10; bien = una frase en español sobre algo concreto que hace bien; corregido = el texto corregido en inglés, conservando su voz; errores = los más importantes, máximo 6, con mal, bien y por_que en español.`,
      [{role: 'user', content: JSON.stringify({tarea: me.w.p, texto: t})}], obj({nivel: str, nota: {type: 'integer'}, bien: str, corregido: str, errores: arr(obj({mal: str, bien: str, por_que: str}))}));
    if (P !== me) return; wroteXp(); const k = S.skills.Escribir = S.skills.Escribir || [0, 0]; k[0] += r.nota; k[1] += 10; save();
    $('#out').innerHTML = `<h2>${esc(r.nota)} de 10, nivel ${esc(r.nivel)}</h2><p>${esc(r.bien)}</p><div class="tip">${esc(r.corregido)}</div>${r.errores.map(e => `<div><p class="w-no" style="text-decoration:line-through">${esc(e.mal)}</p><p><b>${esc(e.bien)}</b></p><p class="soft small">${esc(e.por_que)}</p></div>`).join('')}`; $('#out').scrollIntoView({block: 'start'});
  } catch (e) { toast(e.message); } if (P === me && b.isConnected) { b.disabled = false; b.textContent = 'Corregir mi texto'; }
}
async function custom(topic, b) {
  b.disabled = true; b.textContent = 'Preparando la lección…'; const lv = plv;
  try {
    const r = await ai(`Create an English lesson for a Spanish speaker at CEFR ${lv}. titulo: short Spanish title. regla: 2-3 plain sentences in Spanish about one grammar or usage point relevant to the topic. palabras: exactly 12 useful items (en, es). frases: exactly 7 natural sentences; each gives antes (text before the gap), correcta (the missing word), despues (text after the gap, with punctuation), falsas (3 clearly wrong alternatives, never acceptable in context) and es (Spanish translation). errores: exactly 2 typical Spanish-speaker mistakes (mal, bien, por_que in Spanish).`,
      [{role: 'user', content: 'Topic: ' + topic}], obj({titulo: str, regla: str, palabras: arr(obj({en: str, es: str})), frases: arr(obj({antes: str, correcta: str, despues: str, falsas: arr(str), es: str})), errores: arr(obj({mal: str, bien: str, por_que: str}))}));
    if (!b.isConnected) return; const clean = s => s.replace(/[{}|]/g, '');
    const u = {id: 'ai', lv, t: r.titulo, g: topic, tip: esc(r.regla), v: r.palabras, s: r.frases.map(f => sentence(`${clean(f.antes)} {${[f.correcta, ...f.falsas].map(clean).join('|')}} ${clean(f.despues)}`, f.es)), x: r.errores.map(e => ({wrong: e.mal, right: e.bien, why: e.por_que}))};
    const s = u.s; run([E.tip(u), E.pairs(u.v.slice(0, 5)), ...u.v.slice(5, 9).map(w => E.es(w, lv)), ...s.slice(0, 3).map(E.gap), ...u.x.map(E.fix), ...s.slice(3, 5).map(x => E.dict(x.en, x.es)), ...s.slice(5, 7).map(x => E.speak(x.en, x.es)), ...u.v.slice(9).map(E.type)], {lv});
  } catch (e) { toast(e.message); if (b.isConnected) { b.disabled = false; b.textContent = 'Preparar lección'; } }
}
function soundPage(i) {
  const s = SOUNDS[i]; P = {snd: s};
  openStage(`<div class="ses">${barHtml(s.t)}<div class="body"><p class="soft">${esc(s.s)}</p><div class="tip">${s.tip}</div><h3>Toca y compara</h3><div class="pairs">${s.p.split(';').flatMap(p => p.split(' ')).map(w => `<button class="opt" data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div></div><div class="foot"><button class="btn line" data-a="sndgo">Entrenar</button></div></div>`);
}
function soundRun() {
  const s = P.snd, ps = s.p.split(';').map(p => p.split(' '));
  run([...shuffle(ps).map(p => { const a = p[rnd(2)]; return {k: 'pick', task: '¿Qué palabra oyes?', ear: a, opts: p, a, sk: 'Escuchar'}; }), ...s.f.split(';').map(f => E.speak(f, 'Fíjate en el sonido ' + s.s))], {done: () => { S.seen['p' + s.t] = 1; }, msg: 'Repite este sonido varios días: la boca también tiene memoria.'});
}
function dialog(html) { openStage(`<div class="ses">${barHtml('')}<div class="body">${html}</div></div>`); }

/* ---------- acciones ---------- */
const pool = l => UNITS[l], ps = l => pool(l).flatMap(u => u.s.map(s => [s, u]));
const A = {
  levels: () => levelSheet(), voices: () => voiceSheet(), unsheet: () => { closeSheet(); Voice.stop(); }, rush: () => rush(),
  close: closeStage, next, check, skip: () => { R.tries = 0; next(); }, hear: () => { const it = R.q[R.i]; say(it.ear || it.say || it.a); }, slow: () => { const it = R.q[R.i]; say(it.ear || it.a, {rate: .55}); },
  talk, rec: recordUi, mine: () => { Voice.stop(); new Audio(R.q[R.i].url).play().catch(() => toast('No se puede reproducir la grabación.')); }, self0: () => { talkUi(); }, self1: () => result(true, {title: 'Anotado', noAns: true}),
  why: b => explain(b), nx: () => { const f = R.nx[1]; R = null; f(); },
  go: () => { const u = nextUnit(S.level); startStop(u, nextStop(u)); },
  zero: () => { S.ready = true; S.level = plv = 'A1'; save(); scrollTo(0, 0); render(); }, test: placement,
  review: () => run(due().slice(0, 20).map(([, c]) => { if (c.raw) return E.gap(sentence(c.raw, c.es)); const w = {en: c.en, es: c.es}; return c.b >= 2 ? E.type(w) : [E.en, E.es, E.hear][rnd(3)](w, c.lv || 'A1'); }), {msg: 'Memoria al día.'}),
  misses: () => run(S.miss.slice(0, 15).map(m => ({...m.it})), {clean: true}),
  'p-dial': () => picker('Escuchar', DIALOGUES.map((d, i) => [i, d.t, 'Nivel ' + d.l, S.seen[d.t], d.l]).filter(x => x[4] === plv), 'dial'),
  'p-read': () => picker('Leer', READINGS.map((d, i) => [i, d.t, 'Nivel ' + d.l, S.seen[d.t], d.l]).sort((a, b) => (b[4] === plv) - (a[4] === plv)), 'read'),
  'p-snd': () => picker('Pronunciación', SOUNDS.map((s, i) => [i, s.t, s.s, S.seen['p' + s.t]]), 'snd'),
  'p-write': () => picker('Escribir', PROMPTS.map((p, i) => [i, p.t, 'Nivel ' + p.l, S.seen['w' + p.t], p.l]).filter(x => x[4] === plv), 'write'),
  'p-dict': () => run(take(ps(plv), 8).map(([s]) => E.dict(s.en, s.es)), {lv: plv}),
  'p-speak': () => run(take(ps(plv), 8).map(([s]) => E.speak(s.en, s.es)), {lv: plv}),
  'p-gram': () => run(take(ps(plv), 12).map(([s, u], i) => i % 3 === 2 ? E.build(s, u) : E.gap(s)), {lv: plv}),
  'p-voc': () => { const v = take(pool(plv).flatMap(u => u.v), 14); run([E.pairs(v.slice(0, 5)), ...v.slice(5, 8).map(w => E.en(w, plv)), ...v.slice(8, 11).map(w => E.es(w, plv)), ...v.slice(11).map(E.type)], {lv: plv}); },
  'p-err': () => run(take(pool(plv).flatMap(u => u.x), 12).map(E.fix), {lv: plv}),
  'p-ai': () => { if (needKey()) dialog(`<h1>Lección a medida</h1><p class="soft">Nivel ${plv}. Escribe un tema: tu trabajo, una afición, un viaje.</p><input class="in" id="topic" placeholder="Por ejemplo: hablar con mi jefa" maxlength="120"><button class="btn line" data-a="make">Preparar lección</button>`); },
  make: b => { const t = $('#topic').value.trim(); t ? custom(t, b) : toast('Escribe un tema.'); },
  playall: playAll, hide: () => { P.hide = !P.hide; drawLines(); }, quiz: startQuiz,
  rhear: () => say(P.ls[P.at].en, {second: P.me === 'B'}), rtalk: roleTalk, rnext: () => roleNext(), swap: () => { P.me = P.me === 'A' ? 'B' : 'A'; P.at = 0; $('#log').innerHTML = ''; roleStep(); },
  ctalk: chatTalk, csend: () => sendChat($('#say').value), correct, model: () => { if ($('#txt').value.trim().split(/\s+/).length < 8) return toast('Escribe primero tu versión.'); wroteXp(); $('#out').innerHTML = `<h2>Un modelo</h2><div class="tip">${esc(P.w.m)}</div><p class="soft">Compara: ¿qué expresiones podrías usar en tu texto?</p>`; $('#out').scrollIntoView({block: 'start'}); },
  sndgo: soundRun,
  setkey: () => { const k = $('#key').value.trim(); if (!/^sk-ant-/.test(k)) return toast('La clave de Anthropic empieza por sk-ant-'); S.key = k; save(); render(); toast('Profesor IA activado'); }, delkey: () => { S.key = ''; save(); render(); },
  export: async () => { const t = JSON.stringify({...S, key: ''}); try { await navigator.clipboard.writeText(t); toast('Progreso copiado. Pégalo en Notas para guardarlo.'); } catch { dialog(`<h1>Tu progreso</h1><textarea class="in" readonly style="min-height:260px">${esc(t)}</textarea>`); } },
  import: () => dialog('<h1>Recuperar progreso</h1><p class="soft">Pega el texto que copiaste. Sustituye al progreso actual.</p><textarea class="in" id="imp"></textarea><button class="btn" data-a="imp">Recuperar</button>'),
  imp: () => { try { const d = JSON.parse($('#imp').value); if (d.v !== 1 || typeof d.xp !== 'object' || !UNITS[d.level]) throw 0; S = {...fresh(), ...d, key: S.key}; plv = S.level; save(); closeStage(); toast('Progreso recuperado'); } catch { toast('Ese texto no es un progreso de Andén.'); } },
  reset: () => dialog('<h1>¿Borrar todo el progreso?</h1><p>Se pierden XP, fichas, estaciones y repasos. No se puede deshacer.</p><button class="btn" style="background:var(--no);color:#fff" data-a="wipe">Borrar todo</button><button class="btn ghost" data-a="close">Conservar mi progreso</button>'),
  wipe: () => { S = fresh(); plv = 'A1'; tab = 'ruta'; save(); closeStage(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.voice !== undefined) return pickVoice(b);
  if (d.node) { const [id, n] = d.node.split('|'); return nodeSheet(id, +n); }
  if (d.stop || d.level) closeSheet();
  if (d.a) return A[d.a](b);
  if (d.claim) return claim(d.claim); if (d.buy) return buy(d.buy); if (d.r) return rushTap(b);
  if (d.tab) { tab = d.tab; scrollTo(0, 0); if (!stage.hidden) closeStage(); else render(); return; }
  if (d.level) { S.level = plv = d.level; save(); scrollTo(0, 0); return render(); }
  if (d.plv) { const x = $('.chips').scrollLeft; plv = d.plv; render(); $('.chips').scrollLeft = x; return; }
  if (d.unit) return unitPage(ALL.find(u => u.id === d.unit));
  if (d.stop) { const [id, n] = d.stop.split('|'); return startStop(ALL.find(u => u.id === id), +n); }
  if (d.say) return say(d.say);
  if (d.dial) return reader('d', +d.dial); if (d.read) return reader('r', +d.read); if (d.snd) return soundPage(+d.snd); if (d.write) return writer(+d.write);
  if (d.role) return rolePlay(+d.role); if (d.scene) return openChat(+d.scene); if (d.me) { P.me = d.me; return roleStep(); }
  if (d.cs) { const m = Chat.h[d.cs]; m.open = !m.open; drawChat(); return say(m.t); }
  if (d.ln) { if (P.playing) { P.playing = false; playTok++; } const i = +d.ln; if (!P.hide) P.open.has(i) ? P.open.delete(i) : P.open.add(i); drawLines(i); return say(P.ls[i].en, {second: P.ls[i].who === 'B'}); }
  if (!R || R.locked) return; const it = R.q[R.i];
  if (d.o) { R.sel = +d.o; $$('.opt', stage).forEach(x => x.classList.toggle('sel', x === b)); if (it.k === 'gap') $('.gapw', stage).textContent = b.textContent; if (it.sayOpt) say(it.opts[R.sel]); if (R.test) return check(); $('[data-a=check]', stage).disabled = false; }
  if (d.w) { R.sel.push(+d.w); say(it.words[+d.w]); drawBuild(it); } if (d.u) { R.sel.splice(+d.u, 1); drawBuild(it); }
  if (d.p) pairTap(b, it);
});
function drawBuild(it) {
  $('.slot', stage).innerHTML = R.sel.map((w, i) => `<button class="tok" data-u="${i}">${esc(it.words[w])}</button>`).join('');
  $$('.bank .tok', stage).forEach((t, i) => t.classList.toggle('used', R.sel.includes(i))); $('[data-a=check]', stage).disabled = !R.sel.length;
}
function pairTap(b, it) {
  if (b.classList.contains('gone')) return; const s = $('.pairs .sel', stage), d = b.dataset; if (d.side === 'en') say(it.ws[d.p].en);
  if (!s || s.dataset.side === d.side) { if (s) s.classList.remove('sel'); if (s !== b) b.classList.add('sel'); return; }
  s.classList.remove('sel');
  if (s.dataset.p === d.p) { [s, b].forEach(x => x.classList.add('gone')); if (!--R.left) result(R.bad < 3, {title: R.bad ? R.bad + (R.bad === 1 ? ' fallo' : ' fallos') : 'Sin fallos', noAns: true}); }
  else { R.bad++; [s, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 500); }); }
}
document.addEventListener('input', e => {
  if (e.target.id === 'txt') { count(); (S.drafts = S.drafts || {})[P.w.t] = e.target.value; save(); }
  const c = $('[data-a=check]', stage); if (c && e.target.classList.contains('in')) c.disabled = !e.target.value.trim();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.isComposing || stage.hidden) return; const t = e.target;
  if (t.id === 'say' && !e.shiftKey) { e.preventDefault(); return sendChat(t.value); }
  if (t.id === 'txt' || t.id === 'imp' || t.id === 'say') return;
  if (t.classList.contains('in') && R && !R.locked) { e.preventDefault(); check(); }
});
document.addEventListener('change', e => {
  const k = e.target.dataset.set; if (!k) return;
  S[k] = e.target.type === 'checkbox' ? e.target.checked : k === 'rate' || k === 'goal' ? +e.target.value : e.target.value;
  if (k === 'accent') { S.voice = ''; render(); } save(); if (['accent', 'voice', 'rate'].includes(k)) say(SAMPLE);
});
