var V='wm-v32',SHELL=['./','index.html','style.css','blog.css','pharaoh.css','covers-map.json','config.js','app.js','content.json','manifest.json','seal.svg','icon-192.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!='GET')return;var u=new URL(r.url);
if(u.origin!=location.origin)return; /* audio and Supabase go straight to the network */
e.respondWith(caches.match(r).then(function(hit){var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return hit});return hit||net}))});
