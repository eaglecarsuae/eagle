// النسر — opens instantly from the phone; each build replaces the whole shell. Live data always comes from the network
const C = 'eagle-1797520340500', SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './leaflet.js', './leaflet.css'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(u => fetch(u + '?v=1797520340500', { cache: 'reload' }).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch (x) { }
  e.waitUntil(self.registration.showNotification(d.title || 'النسر لتأجير السيارات', { body: d.body || 'توجد تنبيهات جديدة', icon: 'icon-192.png', dir: 'rtl', lang: 'ar', tag: d.tag || 'eagle', renotify: true })); });
self.addEventListener('notificationclick', e => { e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(w => w.length ? w[0].focus() : self.clients.openWindow('./'))); });
