var V='wm-v168',SHELL=['./','index.html','style.css','blog.css','pharaoh.css','shell.css','shell.js','covers-map.json','config.js','app.js','reader.js','content.json','manifest.json','seal.webp','icon-192.png','icon-512.png'];
/* الكاش للعمل دون اتصال فقط.  */
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data=='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!='GET'||r.headers.has('range'))return;var u=new URL(r.url);if(u.origin!=location.origin)return;
/* الكاش أولًا مع تحديث في الخلفية: يفتح التطبيق فورًا حتى مع شبكة بطيئة */
e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(h){var n=fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok&&res.status==200){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)}).catch(function(){})}return res}).catch(function(){return h||Response.error()});if(h){e.waitUntil(n.catch(function(){}));return h}return n}))});
