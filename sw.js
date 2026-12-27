// Service worker: a script Chrome runs between the app and the internet.
// It keeps a copy of the app files on the phone, so the app opens offline.
//
// Strategy: try the internet first, and use the saved copy if there is no
// answer within 3 seconds. New versions therefore appear on their own.

const CACHE = 'lista-zadan';
const TIMEOUT_MS = 3000;
const FILES = [
  './',
  'index.html',
  'app.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png'
];

// First visit: save every file. If any download fails, installation fails
// and Chrome tries again on a later visit.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Ask the server for the current version and refresh the saved copy.
async function fetchAndSave(request) {
  const response = await fetch(request.url, { cache: 'no-cache' });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const cache = await caches.open(CACHE);
  await cache.put(request.url, response.clone());
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (!request.url.startsWith(self.registration.scope)) return;

  const fromNetwork = fetchAndSave(request);
  // Let a slow download finish in the background after the timeout.
  event.waitUntil(fromNetwork.catch(() => {}));

  event.respondWith((async () => {
    const timeout = new Promise((resolve, reject) => {
      setTimeout(() => reject(new Error('Timeout')), TIMEOUT_MS);
    });
    try {
      return await Promise.race([fromNetwork, timeout]);
    } catch (error) {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(request, { ignoreSearch: true });
      return saved || fromNetwork;
    }
  })());
});
