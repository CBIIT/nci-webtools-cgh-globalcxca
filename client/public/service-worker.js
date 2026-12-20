// Replaces the service worker that the Create React App build shipped at this address.
// A browser that still has that worker registered gets this file on its next update check:
// it deletes that worker's caches, unregisters itself and reloads the open pages from the network.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Workbox named its caches after the registration's scope; "images" held the PNG files.
      const cacheNames = await caches.keys();
      const ownCacheNames = cacheNames.filter(
        (cacheName) =>
          cacheName === "images" ||
          (cacheName.startsWith("workbox-") && cacheName.endsWith(self.registration.scope))
      );
      await Promise.all(ownCacheNames.map((cacheName) => caches.delete(cacheName)));
      await self.registration.unregister();
      const windowClients = await self.clients.matchAll({ type: "window" });
      windowClients.forEach((client) => client.navigate(client.url));
    })()
  );
});
