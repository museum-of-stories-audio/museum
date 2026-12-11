/* متحف الكتابة — offline shell for build 8-mw-k2r7p4t9 */
var V='mw-8k2r7p4t9-v1';
var PAGE='./1-8-mw-k2r7p4t9.html';
var SHELL=[PAGE,'./2-8-mw-k2r7p4t9.json','./4-8-mw-icon-192.png','./5-8-mw-icon-512.png','./6-8-mw-icon-180.png'];
function offPage(){
  var h='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
   +'<meta name="robots" content="noindex,nofollow"><title>متحف الكتابة — أوفلاين</title>'
   +'<style>body{background:#0b0b0b;color:#ececec;font-family:Tahoma,sans-serif;text-align:center;padding:48px 20px;line-height:1.9}'
   +'b{color:#d9a548;font-size:20px;display:block;margin-bottom:10px}p{color:#9b9b9b;font-size:14px}</style></head><body>'
   +'<b>الصفحة دي مش محفوظة</b><p>افتح المتحف من جديد وإنت متصل بالإنترنت مرة واحدة، وبعدها هيشتغل بدون إنترنت.</p>'
   +'<p><a href="'+PAGE+'" style="color:#d9a548">افتح المتحف</a></p></body></html>';
  return new Response(h,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return Promise.all(SHELL.map(function(u){ return c.add(new Request(u,{cache:'reload'})).catch(function(){}) }));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k.indexOf('mw-8k2r7p4t9')===0&&k!==V}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var u=new URL(req.url);
  if(u.origin!==location.origin){
    if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
      e.respondWith(caches.open(V).then(function(c){
        return c.match(req).then(function(m){ return m || fetch(req).then(function(r){ if(r&&r.ok)c.put(req,r.clone()); return r }).catch(function(){ return m }) });
      }));
    }
    return;
  }
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(r){
      if(r&&r.ok){ var cl=r.clone(); caches.open(V).then(function(c){ c.put(req,cl) }) }
      return r;
    }).catch(function(){
      return caches.open(V).then(function(c){
        return c.match(req).then(function(m){ return m || c.match(PAGE) }).then(function(m){ return m || offPage() });
      });
    }));
    return;
  }
  e.respondWith(caches.open(V).then(function(c){
    return c.match(req).then(function(m){ return m || fetch(req).then(function(r){ if(r&&r.ok)c.put(req,r.clone()); return r }) });
  }));
});
