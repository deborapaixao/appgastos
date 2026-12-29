const V = 'gastos-11', ARQ = ['./', 'index.html', 'estilo.css', 'app.js', 'config.js', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'avatar-debora.png', 'avatar-bryan.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(ARQ)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('gastos-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
// Busca a versão nova primeiro; sem internet, usa a guardada. A planilha nunca passa por aqui.
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(V).then((x) => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))); });
