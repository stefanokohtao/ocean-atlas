/* Il vecchio service worker di Ocean Atlas si toglie da solo e lascia passare la pagina che porta al nuovo indirizzo. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('ocean-atlas-2-') === 0; }).map(function (n) { return caches.delete(n); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll(); })
    .then(function (c) { c.forEach(function (x) { x.navigate('https://stefanokohtao.github.io/atlante-immersioni/'); }); }));
});
