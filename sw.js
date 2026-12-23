const V = 'campo-0026857da6', A = ['./', 'conheca.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(A.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('campo-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.endsWith('/conheca.html')) {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r; return r; }).catch(() => caches.match('conheca.html')));
    return;
  }
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' && !e.request.url.includes('conheca') ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
