const C = 'tlk-dealer-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c =>
    c.addAll(['./', 'index.html', 'manifest.json', 'icon.svg'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))));
});
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(C).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch:true}))
  );
});
