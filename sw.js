/* ═══════════════════════════════════════════════════════
   Linda Kura — Parallel Vote Tabulation | Service Worker v2.2
═══════════════════════════════════════════════════════ */

const CACHE_NAME  = 'linda-kura-v22';
const OFFLINE_URL = './index.html';

const PRECACHE = [
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = event.request.url;

  // Always go to network for Firebase & Google APIs
  if (
    url.includes('firebaseio.com')      ||
    url.includes('firebase.google.com') ||
    url.includes('googleapis.com')      ||
    url.includes('gstatic.com')         ||
    url.includes('firebaseapp.com')
  ) {
    return; // Let browser handle it — do NOT call event.respondWith()
  }

  // Network-first for CDN scripts / fonts
  if (
    url.includes('jsdelivr.net')         ||
    url.includes('unpkg.com')            ||
    url.includes('cdnjs.cloudflare.com') ||
    url.includes('fonts.googleapis.com') ||
    url.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      fetch(event.request)
        .then(resp => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => caches.match(event.request).then(r => r || Response.error()))
    );
    return;
  }

  // Network-first for app shell (navigation requests) — ensures updates land immediately
  if (
    event.request.mode === 'navigate' ||
    url.endsWith('index.html')        ||
    url.endsWith('manifest.json')
  ) {
    event.respondWith(
      fetch(event.request)
        .then(resp => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          }
          return resp;
        })
        .catch(() => caches.match(event.request).then(r => r || caches.match('./index.html').then(r2 => r2 || Response.error())))
    );
    return;
  }

  // Default: network first, fall back to cache
  event.respondWith(
    fetch(event.request)
      .then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request).then(r => r || Response.error()))
  );
});
