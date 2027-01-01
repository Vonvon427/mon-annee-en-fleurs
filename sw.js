const C = 'annee-17';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'config.js', 'icon-512.png'])).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
/* toucher un rappel ouvre le planner à la bonne page */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = new URL('./#' + (e.notification.data?.go || 'aujourdhui'), self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window' }).then(async L => { const c = L[0]; if (!c) return clients.openWindow(u); await c.focus(); return c.navigate(u).catch(() => {}); }));
});
