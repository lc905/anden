// Sube VERSION con cada cambio para que el iPhone descargue la versión nueva.
const VERSION = 'anden-5', AUDIO = 'audio-1';
const FILES = ['./','index.html','app.css','app.js','game.js','boot.js','voice.js','audio/clips.js','content-a.js','content-b.js','content-c.js','media.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('anden-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Los clips de voz se guardan la primera vez que suenan
  if (/\/audio\/.+\.mp3$/.test(new URL(e.request.url).pathname)) return e.respondWith(caches.open(AUDIO).then(c => c.match(e.request.url).then(r => r || fetch(e.request).then(n => { if (n.status === 200) c.put(e.request.url, n.clone()); return n; }))));
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r => r || fetch(e.request)));
});
