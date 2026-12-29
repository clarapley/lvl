// Network first, so updates arrive straight away; the cache only covers being offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(caches.open('vicelist').then(c => fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r }).catch(() => c.match(e.request))))
})
