// The game has moved. Whoever still has it kept here gets rid of it, so that the way to the new address is free. Saved games stay.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('rts-')) await caches.delete(name);
  await self.registration.unregister();
})()));
