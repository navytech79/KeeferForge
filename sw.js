/* Offline support.
   The app's own files: try the network first so updates arrive, and fall back
   to the saved copy without signal. Thumbnails: saved copy first. Videos are
   never stored, because they are large and phones request them in pieces. */
const CACHE = 'keeferforge-1';
const SHELL = ['./', 'index.html', 'app.js', 'core.json', 'written.json', 'body.json', 'foods.json', 'manifest.webmanifest', 'icon-192.png'];

// Save the app's files when it is first opened
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); });

// Remove saved copies left by older versions (only this app's)
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('keeferforge-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.mp4')) return;   // leave these to the browser
  const save = res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return res; };
  if (url.pathname.endsWith('.jpg')) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(save)));
  // "no-cache" asks the site whether each file has changed, instead of trusting the browser's own copy for 10 minutes.
  // Page loads must be requested by address, because browsers don't allow changing the settings on those
  else e.respondWith(fetch(e.request.mode === 'navigate' ? url.href : e.request, {cache:'no-cache'}).then(save).catch(() => caches.match(e.request, {ignoreSearch: true}).then(hit => hit || Response.error())));
});
