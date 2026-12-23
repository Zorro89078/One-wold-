var C='oneworld-2',F=['./','index.html','manifest.json','icon-192-1.png','icon-512-1.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(function(a){if(a.ok){var k=a.clone();caches.open(C).then(function(c){c.put(r,k)})}return a}).catch(function(){return caches.match(r,{ignoreSearch:true})}))});
