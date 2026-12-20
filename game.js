'use strict';
/* Juego: XP y rangos, misiones, fichas, taquilla, sellos, combos y contrarreloj. Usa S, $, ic, esc… de app.js. */
const RANKS = ['Turista', 'Con mapa en mano', 'Residente', 'De confianza', 'Del barrio', 'Intérprete', 'Londinense', 'Oído fino', 'Pluma afilada', 'Leyenda de la línea'];
const totalXp = () => Object.values(S.xp).reduce((a, b) => a + b, 0);
// nivel n empieza en 50·n·(n-1) XP: 0, 100, 300, 600, 1000…
const xpFor = n => 50 * n * (n - 1);
const lvlOf = xp => Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2);
const rankOf = l => RANKS[Math.min(RANKS.length - 1, Math.floor((l - 1) / 3))];

const MISSIONS = {
  les: ['Completa 2 paradas', 2, 15], ok: ['Acierta 25 ejercicios', 25, 15], speak: ['Di bien 6 frases', 6, 20], ear: ['Acierta 10 ejercicios de escucha', 10, 15],
  combo: ['Encadena 10 aciertos', 10, 20], rush: ['Juega una contrarreloj', 1, 10], write: ['Escribe 8 respuestas correctas', 8, 15]};
function day() {
  const d = dkey();
  if (!S.day || S.day.d !== d) { S.day = {d, n: {}, m: take(Object.keys(MISSIONS), 3), c: {}}; save(); }
  return S.day;
}
const bump = (k, n = 1) => { const t = day(); t.n[k] = (t.n[k] || 0) + n; S.tot[k] = (S.tot[k] || 0) + n; };
const peak = (k, n) => { const t = day(); t.n[k] = Math.max(t.n[k] || 0, n); S.tot[k] = Math.max(S.tot[k] || 0, n); };
const mDone = k => (day().n[k] || 0) >= MISSIONS[k][1];
const ready = () => day().m.filter(k => mDone(k) && !S.day.c[k]).length;

/* billete de reserva: salva los días sin practicar */
function useFreeze() {
  let gap = 1; while (gap <= 4 && !S.xp[dkey(ago(gap))] && !S.frozen[dkey(ago(gap))]) gap++;
  const miss = gap - 1;
  if (!miss || gap > 4 || today() || S.freeze < miss) return;
  for (let i = 1; i <= miss; i++) S.frozen[dkey(ago(i))] = 1;
  S.freeze -= miss; save(); setTimeout(() => toast(miss === 1 ? 'Un billete de reserva ha salvado tu racha.' : miss + ' billetes de reserva han salvado tu racha.'), 600);
}
const boosted = () => S.boost > Date.now();

const STAMPS = [
  ['Primer viaje', 'Completa una parada', () => S.tot.les >= 1], ['Estación propia', 'Completa una estación', () => ALL.some(unitDone)], ['Línea completa', 'Completa las estaciones de un nivel', () => LEVELS.some(l => UNITS[l].every(unitDone))],
  ['Una semana', 'Racha de 7 días', () => S.tot.streak >= 7], ['Un mes', 'Racha de 30 días', () => S.tot.streak >= 30], ['En cadena', '20 aciertos seguidos', () => S.tot.combo >= 20],
  ['Sin miedo', 'Di bien 100 frases', () => S.tot.speak >= 100], ['Oído fino', '200 aciertos de escucha', () => S.tot.ear >= 200], ['Velocidad', '20 puntos en contrarreloj', () => S.best >= 20],
  ['Memoria', '100 palabras afianzadas', () => Object.values(S.srs).filter(c => c.b >= 4).length >= 100], ['Madrugón', 'Practica antes de las 7', () => S.tot.early], ['Sin un fallo', 'Un examen con el 100 %', () => ALL.some(u => (S.done[u.id] || {})[4] === 100)]];
function newStamps() {
  const n = STAMPS.filter(([t, , f]) => !S.stamps[t] && f()); n.forEach(([t]) => { S.stamps[t] = dkey(); S.coins += 25; }); return n.map(x => x[0]);
}
/* cierre de cualquier actividad: XP, subida de nivel y sellos */
function award(base) {
  const a = lvlOf(totalXp()), xp = base * (boosted() ? 2 : 1); addXp(xp);
  const h = new Date().getHours(); if (h >= 4 && h < 7) S.tot.early = 1;
  S.tot.streak = Math.max(S.tot.streak || 0, streak());
  const b = lvlOf(totalXp()), up = b > a; if (up) S.coins += 20 * (b - a);
  const st = newStamps(); save();
  return {xp, html: (up ? `<p class="prize"><b>Subes al nivel ${b}: ${rankOf(b)}</b>+${20 * (b - a)} fichas</p>` : '') + st.map(t => `<p class="prize"><b>Sello nuevo: ${t}</b>+25 fichas</p>`).join('') + (ready() ? '<p class="prize"><b>Misión cumplida</b>Recoge tus fichas en Premios</p>' : ''), party: up || st.length};
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'party';
  c.innerHTML = [...Array(36)].map((_, i) => `<i style="left:${rnd(100)}%;background:${INFO[LEVELS[i % 6]][1]};animation-delay:${rnd(500)}ms;animation-duration:${1500 + rnd(1200)}ms"></i>`).join('');
  stage.append(c); setTimeout(() => c.remove(), 3400);
}

/* expresión del día */
const SAYINGS = ALL.filter(u => /^(Idioms|Discourse|Phrasal|Cultural|Understatement)/.test(u.g)).flatMap(u => u.v);
const saying = () => { const d = new Date(); return SAYINGS[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY) * 17 % SAYINGS.length]; };
function premios() {
 const xp = totalXp(), l = lvlOf(xp), a = xpFor(l), b = xpFor(l + 1), t = day();
  return head('Premios') + `<div class="pad prem"><div class="card"><h2>Nivel ${l}: ${rankOf(l)}</h2><div class="meter"><i style="width:${(xp - a) / (b - a) * 100}%"></i></div><p class="soft small">${xp} XP. Faltan ${b - xp} para el nivel ${l + 1}.</p></div>
  <div class="card"><h2>Misiones de hoy</h2>${t.m.map(k => { const [n, g, c] = MISSIONS[k], v = Math.min(g, t.n[k] || 0); return `<div class="mis"><div class="grow"><b>${n}</b><div class="meter"><i style="width:${v / g * 100}%"></i></div><small class="soft">${v} de ${g}</small></div>${t.c[k] ? `<span class="soft">Cobrada</span>` : `<button class="pay" data-claim="${k}" ${v < g ? 'disabled' : ''}>+${c}${ic('coin')}</button>`}</div>`; }).join('')}</div>
  <div class="card"><div class="row"><h2 class="grow">Taquilla</h2><b class="row" style="gap:6px">${S.coins}${ic('coin')}</b></div>
  <div class="mis"><div class="grow"><b>Billete de reserva</b><br><small class="soft">Salva tu racha un día que no practiques. Tienes ${S.freeze} de 3.</small></div><button class="pay" data-buy="freeze" ${S.coins < 50 || S.freeze > 2 ? 'disabled' : ''}>50${ic('coin')}</button></div>
  <div class="mis"><div class="grow"><b>Doble XP</b><br><small class="soft">${boosted() ? 'Activo. Quedan ' + Math.ceil((S.boost - Date.now()) / 6e4) + ' minutos.' : 'Todo vale el doble durante 15 minutos.'}</small></div><button class="pay" data-buy="boost" ${S.coins < 40 || boosted() ? 'disabled' : ''}>40${ic('coin')}</button></div></div>
  <div class="card"><h2>Sellos</h2><p class="soft small">${Object.keys(S.stamps).length} de ${STAMPS.length}</p><div class="stamps">${STAMPS.map(([n, d], i) => `<div class="${S.stamps[n] ? 'got' : ''}" style="--c:${INFO[LEVELS[i % 6]][1]};--o:${INFO[LEVELS[i % 6]][2]}"><i>${S.stamps[n] ? ic('check') : ''}</i><b>${n}</b><small>${d}</small></div>`).join('')}</div></div></div>`;
}
function claim(k) { if (!mDone(k) || S.day.c[k]) return; S.day.c[k] = 1; S.coins += MISSIONS[k][2]; save(); if (S.sound) Voice.chime(true); render(); }
function buy(k) {
  const p = k === 'freeze' ? 50 : 40; if (S.coins < p) return;
  S.coins -= p; if (k === 'freeze') S.freeze++; else S.boost = Date.now() + 9e5; save(); render(); toast(k === 'freeze' ? 'Billete guardado' : 'Doble XP activado');
}

/* contrarreloj: 60 segundos de vocabulario */
let G = null;
function rush() {
  tint(plv); Voice.stop(); const ws = UNITS[plv].flatMap(u => u.v);
  if (G) clearInterval(G.t); G = {ws, s: 0, row: 0, end: Date.now() + 60000, miss: []};
  openStage(`<div class="ses"><div class="bar"><button class="icb" data-a="close" aria-label="Salir">${ic('x')}</button><b class="grow" id="rs">0</b><b id="rt">60</b><span style="width:8px"></span></div><div class="body" id="rb"></div></div>`);
  G.t = setInterval(() => { const l = Math.ceil((G.end - Date.now()) / 1000); if (l <= 0) return rushEnd(); $('#rt').textContent = l; }, 200); rushNext();
}
function rushNext() {
  const w = G.ws[rnd(G.ws.length)]; if (w === G.w) return rushNext(); G.w = w; G.lock = false;
  const en = rnd(2), k = en ? 'es' : 'en', o = take([...new Set(G.ws.filter(x => x.es !== w.es && x.en !== w.en).map(x => x[k]))], 2); G.o = shuffle([w[k], ...o]); G.a = w[k];
  $('#rb').innerHTML = `<p class="q center" style="font-size:34px;margin:8vh 0 4vh">${esc(en ? w.en : w.es)}</p><div class="opts">${G.o.map((x, i) => `<button class="opt center" data-r="${i}">${esc(x)}</button>`).join('')}</div>`;
}
function rushTap(b) {
  if (!G || G.lock) return; G.lock = true; const ok = G.o[b.dataset.r] === G.a, g = G; b.classList.add(ok ? 'good' : 'bad');
  if (ok) { G.row++; G.s += G.row >= 5 ? 2 : 1; } else { G.row = 0; G.miss.push(G.w); $$('.opt', stage)[G.o.indexOf(G.a)].classList.add('good'); }
  if (S.sound) Voice.chime(ok); $('#rs').textContent = G.s + (G.row >= 5 ? ' · doble' : '');
  setTimeout(() => G === g && rushNext(), ok ? 160 : 900);
}
function rushEnd() {
  const g = G; clearInterval(g.t); G = null; const rec = g.s > S.best; if (rec) S.best = g.s; bump('rush');
  [...new Set(g.miss)].forEach(w => srsPut(wid(w), {en: w.en, es: w.es, lv: plv}, false));
  const a = award(5 + Math.min(30, g.s));
  openStage(`<div class="ses"><div class="body end"><h1>${rec ? 'Nuevo récord' : 'Tiempo'}</h1><div class="nums"><div><b>${g.s}</b>puntos</div><div><b>+${a.xp}</b>XP</div><div><b>${S.best}</b>récord</div></div>${a.html}${g.miss.length ? '<p class="soft">Las palabras falladas están en Repasar.</p>' : ''}</div><div class="foot"><button class="btn line" data-a="rush">Otra vez</button><button class="btn ghost" data-a="close">Terminar</button></div></div>`);
  if (rec || a.party) confetti();
}
