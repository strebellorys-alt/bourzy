// Ancienne adresse de Bourzy : ce service worker efface l'ancien cache hors ligne,
// se désinstalle, puis recharge les pages ouvertes (qui partent vers bourzy.github.io).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) await caches.delete(k);
      await self.registration.unregister();
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
    })(),
  );
});
