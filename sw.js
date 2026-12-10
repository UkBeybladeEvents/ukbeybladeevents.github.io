// Minimal service worker: lets phones install the site as an app.
// It deliberately caches nothing, so the event list is always fresh from the site.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
