// Voz: síntesis (escuchar), reconocimiento (hablar) y grabación para comparar.
const Voice = (() => {
  const synth = window.speechSynthesis;
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|good news|jester|organ|superstar|trinoids|whisper|zarvox|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
  let voices = [], keep = null, token = 0;
  const load = () => { voices = synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)) : []; };
  load(); if (synth) synth.onvoiceschanged = load;
  const score = v => (/premium/i.test(v.name + v.voiceURI) ? 6 : 0) + (/enhanced|natural|siri/i.test(v.name + v.voiceURI) ? 4 : 0) + (/samantha|daniel|ava|serena|kate|google/i.test(v.name) ? 1 : 0);
  function list(accent) {
    if (!voices.length) load();
    return voices.filter(v => v.lang.replace('_', '-') === accent).sort((a, b) => score(b) - score(a));
  }
  function pick(accent, name, second) {
    const l = list(accent), main = l.find(v => v.name === name) || l[0] || voices[0];
    if (!second) return main;
    const other = list(accent === 'en-GB' ? 'en-US' : 'en-GB');
    return l.find(v => v !== main) || other[0] || main;
  }
  // Voces grabadas: audio/<acento>/<clave>.mp3, si el acento tiene clips
  const player = new Audio(); let primed = false, url = '', finishClip = null;
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  // iOS solo deja sonar un reproductor que se haya usado dentro de un toque
  addEventListener('click', () => { if (primed || !Object.keys(window.CLIPS || {}).length) return; primed = true; if (player.src) return; player.src = SILENCE; player.play().catch(() => {}); }, {capture: true});
  function key(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
  async function clip(text, accent, second, rate, my) {
    const set = (window.CLIPS || {})[accent]; if (!set) return false;
    const id = key((second ? 'B|' : 'A|') + text.trim()); if (!set.has(id)) return false;
    try {
      const r = await fetch('audio/' + accent + '/' + id + '.mp3'); if (!r.ok) return false;
      const b = await r.blob(); if (my !== token) return true;
      if (url) URL.revokeObjectURL(url); player.src = url = URL.createObjectURL(b);
      player.preservesPitch = player.webkitPreservesPitch = true; player.defaultPlaybackRate = player.playbackRate = rate < .7 ? .68 : rate / .95;
      await player.play();
      await new Promise(r => { finishClip = r; player.onended = player.onerror = r; }); return true;
    } catch { return my !== token; }
  }
  function stop() { token++; if (synth) synth.cancel(); player.pause(); if (finishClip) { finishClip(); finishClip = null; } }
  async function say(text, o = {}) {
    stop(); const my = token;
    if (!o.name && await clip(text, o.accent || 'en-US', o.second, o.rate || .95, my)) return my === token;
    return my === token ? robot(text, o) : false;
  }
  function robot(text, {accent = 'en-US', name = '', rate = .95, second = false} = {}) {
    return new Promise(res => {
      if (!synth) return res(false);
      stop(); const my = token;
      const u = keep = new SpeechSynthesisUtterance(text);
      const v = pick(accent, name, second);
      if (v) { u.voice = v; u.lang = v.lang.replace('_', '-'); } else u.lang = accent;
      u.rate = rate; if (second) u.pitch = .85;
      let done = false;
      const end = () => { if (done) return; done = true; clearTimeout(t); res(my === token); };
      // iOS a veces no avisa del final: límite de seguridad según la longitud
      const t = setTimeout(end, 2500 + text.length * 130 / rate);
      u.onend = u.onerror = end;
      setTimeout(() => { if (my === token) synth.speak(u); else end(); }, 40);
    });
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let broken = !SR, active = null;
  let closing = null; // el reconocedor anterior tiene que soltar el micrófono antes de abrir otro
  // onReady: el micrófono ya capta. done(texto): true cuando no hace falta esperar más.
  async function listen({accent, onReady, onPartial, done, pause = 900}) {
    if (broken) throw new Error('unsupported');
    stop(); if (active) active.abort();
    if (closing) await Promise.race([closing, new Promise(r => setTimeout(r, 350))]);
    return new Promise((res, rej) => {
      const r = active = new SR(); let text = '', timer, over = false, live = false, freed;
      closing = new Promise(f => freed = f);
      r.lang = accent; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
      const finish = err => {
        if (over) return; over = true; clearTimeout(timer); if (active === r) active = null;
        try { r.abort(); } catch {}
        // se responde ya con lo oído, sin esperar a que el sistema cierre
        text.trim() && err !== 'aborted' ? res(text.trim()) : rej(new Error(err || 'no-speech'));
      };
      const arm = ms => { clearTimeout(timer); timer = setTimeout(finish, ms); };
      const ready = () => { if (live || over) return; live = true; arm(8000); onReady && onReady(); };
      r.onaudiostart = ready; r.onstart = () => setTimeout(ready, 250);
      r.onresult = e => {
        if (over) return; ready();
        text = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); onPartial && onPartial(text);
        if (done && done(text)) return finish(); arm(pause);
      };
      r.onerror = e => {
        if (e.error === 'service-not-allowed' || e.error === 'language-not-supported') { broken = true; return finish('unsupported'); }
        finish(e.error);
      };
      r.onend = () => { freed(); finish(); };
      r.finishNow = finish;
      try { r.start(); arm(9000); } catch { broken = true; freed(); finish('unsupported'); }
    });
  }
  const endListen = () => { if (active) active.finishNow(); };
  const abort = () => { if (active) active.finishNow('aborted'); };
  // Grabación local: no sale del teléfono
  // Se corta sola al callar; resuelve cuando ya está grabando
  async function record(onAuto) {
    const stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, autoGainControl: true}});
    const chunks = [], m = new MediaRecorder(stream); let watch, ctx;
    m.ondataavailable = e => e.data.size && chunks.push(e.data);
    const out = new Promise(r => m.onstop = () => { clearInterval(watch); if (ctx) ctx.close().catch(() => {}); stream.getTracks().forEach(t => t.stop()); r(URL.createObjectURL(new Blob(chunks, {type: m.mimeType}))); });
    const started = new Promise(r => { m.onstart = r; setTimeout(r, 400); });
    m.start(); await started;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
      const an = ctx.createAnalyser(), buf = new Float32Array(an.fftSize); ctx.createMediaStreamSource(stream).connect(an);
      let floor = .01, spoke = 0, last = 0; const t0 = performance.now();
      watch = setInterval(() => {
        an.getFloatTimeDomainData(buf); const v = Math.sqrt(buf.reduce((a, x) => a + x * x, 0) / buf.length), now = performance.now();
        if (v > Math.max(.015, floor * 3)) { spoke++; last = now; } else floor = floor * .95 + v * .05;
        if ((spoke > 3 && now - last > 900) || now - t0 > 15000) { clearInterval(watch); onAuto && onAuto(); }
      }, 50);
    } catch {}
    return {stop: () => { if (m.state !== 'inactive') m.stop(); return out; }};
  }
  let ac;
  function chime(ok) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      (ok ? [659, 880] : [220, 185]).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t);
        g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .25);
      });
    } catch {}
  }
  return {say, stop, key, list, listen, endListen, abort, record, chime, canListen: () => !broken, canRecord: () => !!(navigator.mediaDevices && window.MediaRecorder)};
})();
