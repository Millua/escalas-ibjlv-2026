// Versao 2027: aposenta o cache antigo (que prendia alguns celulares na
// versao anterior e so funcionava em modo anonimo). Limpa todos os caches,
// desregistra o service worker e recarrega as paginas abertas uma vez.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
