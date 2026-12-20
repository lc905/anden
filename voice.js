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
  function stop() { token++; if (synth) synth.cancel(); }
  function say(text, {accent = 'en-US', name = '', rate = .95, second = false} = {}) {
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
  function listen({accent, onPartial, long = false}) {
    return new Promise((res, rej) => {
      if (broken) return rej(new Error('unsupported'));
      stop(); if (active) active.abort();
      const r = active = new SR(); let text = '', timer, over = false;
      r.lang = accent; r.interimResults = true; r.continuous = long; r.maxAlternatives = 1;
      const finish = err => {
        if (over) return; over = true; clearTimeout(timer); if (active === r) active = null;
        err ? rej(new Error(err)) : text.trim() ? res(text.trim()) : rej(new Error('no-speech'));
      };
      const arm = ms => { clearTimeout(timer); timer = setTimeout(() => { try { r.stop(); } catch {} setTimeout(finish, 700); }, ms); };
      r.onresult = e => { text = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' '); onPartial && onPartial(text); arm(long ? 2600 : 1500); };
      r.onerror = e => {
        if (e.error === 'service-not-allowed' || e.error === 'language-not-supported') { broken = true; return finish('unsupported'); }
        if (text) return finish();
        finish(e.error === 'aborted' ? 'aborted' : e.error);
      };
      r.onend = () => finish();
      try { r.start(); arm(9000); } catch { broken = true; finish('unsupported'); }
    });
  }
  const endListen = () => { if (active) try { active.stop(); } catch {} };
  const abort = () => { if (active) try { active.abort(); } catch {} };
  // Grabación local: no sale del teléfono
  let rec = null;
  async function record() {
    const stream = await navigator.mediaDevices.getUserMedia({audio: true});
    const chunks = [], m = rec = new MediaRecorder(stream);
    m.ondataavailable = e => e.data.size && chunks.push(e.data);
    const out = new Promise(r => m.onstop = () => { stream.getTracks().forEach(t => t.stop()); rec = null; r(URL.createObjectURL(new Blob(chunks, {type: m.mimeType}))); });
    m.start(); return {stop: () => { if (m.state !== 'inactive') m.stop(); return out; }};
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
  return {say, stop, list, listen, endListen, abort, record, chime, canListen: () => !broken, canRecord: () => !!(navigator.mediaDevices && window.MediaRecorder)};
})();
