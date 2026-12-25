// Consultation hors ligne. Réseau d'abord pour la page, cache d'abord pour les fichiers versionnés.
const CACHE = 'agora-v3'
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.add('./')).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  const keep = (r) => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))) } return r }
  e.respondWith(
    e.request.mode === 'navigate'
      ? fetch(e.request).then(keep).catch(() => caches.match(e.request).then((r) => r || caches.match('./')))
      : caches.match(e.request).then((r) => r || fetch(e.request).then(keep)),
  )
})
