// This address now redirects to https://biosyncare.com/.
// This worker replaces the old BioSynCare Lab worker: it deletes the caches that worker
// kept, unregisters itself and reloads any open page, so a returning visitor reaches the
// redirect instead of a cached copy of the old dashboard.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach((client) => client.navigate(client.url));
  })());
});
