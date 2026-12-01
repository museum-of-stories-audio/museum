var V='wm-v137',SHELL=['./','index.html','style.css','blog.css','pharaoh.css','shell.css','shell.js','covers-map.json','config.js','app.js','reader.js','content.json','manifest.json','seal.svg','cover-fallback.svg','icon-192.svg'];
/* الكاش للعمل دون اتصال فقط. الشبكة أولًا دائمًا، فلا تظهر نسخة قديمة إلا إذا انقطع الاتصال أو تأخر أكثر من 4 ثوانٍ */
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!=V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data=='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!='GET'||r.headers.has('range'))return;var u=new URL(r.url);if(u.origin!=location.origin)return;
e.respondWith(new Promise(function(ok){var done=false;function fin(x){if(!done){done=true;clearTimeout(to);ok(x)}}
var to=setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(h){if(h)fin(h)})},4000);
fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok&&res.status==200){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)}).catch(function(){})}fin(res)}).catch(function(){caches.match(r,{ignoreSearch:true}).then(function(h){fin(h||Response.error())})})}))});
