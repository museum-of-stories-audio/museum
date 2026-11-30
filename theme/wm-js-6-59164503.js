//<![CDATA[
(function(){try{
var I={like:'<svg viewBox="0 0 24 24"><path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zM7 11l4-8c1.5 0 2.5 1.2 2.5 2.6V9h5.2a2 2 0 0 1 2 2.3l-1.1 7a2 2 0 0 1-2 1.7H7"/></svg>',com:'<svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z"/></svg>',sh:'<svg viewBox="0 0 24 24"><path d="M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M16 7l-4-4-4 4M12 3v13"/></svg>',bm:'<svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>'};
var KEY='wmsaved',path=location.pathname;
function sv(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function build(){
var soc=document.querySelector('.wmsoc');if(!soc||soc.querySelector('.wmbar'))return !!soc;
var bar=document.createElement('div');bar.className='wmbar';
bar.innerHTML='<button type="button" data-a="like" aria-label="أعجبني">'+I.like+'</button><button type="button" data-a="com" aria-label="التعليقات">'+I.com+'<span class="wmcn" style="display:none"></span></button><button type="button" data-a="sh" aria-label="مشاركة">'+I.sh+'</button><button type="button" data-a="bm" aria-label="حفظ">'+I.bm+'</button><span class="wmst"><i><b>❤️</b><b>😮</b><b>😢</b></i></span>';
soc.insertBefore(bar,soc.firstChild);
var bm=bar.querySelector('[data-a=bm]');if(sv().indexOf(path)>-1)bm.classList.add('on');
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
if(a=='like'){var k=soc.querySelector('.rxk[data-rx=love]');if(k)k.click();var f=soc.querySelector('.rxk[data-rx=love]');if(f){b.classList.toggle('on')}}
else if(a=='com'){var c=document.getElementById('wmc');var op=soc.classList.toggle('wmo');b.classList.toggle('on',op);if(c&&op){c.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){var f=document.getElementById('wcb')||document.getElementById('wma-e');if(f){try{f.focus({preventScroll:true})}catch(e){f.focus()}var r=f.getBoundingClientRect();if(r.bottom>innerHeight-120||r.top<80)f.scrollIntoView({behavior:'smooth',block:'center'})}},450)}}
else if(a=='sh'){var u=location.href.split('#')[0],t=document.title;if(navigator.share){navigator.share({title:t,url:u}).catch(function(){})}else{var cp=document.getElementById('cpl');if(cp)cp.click()}}
else if(a=='bm'){var l=sv(),i=l.indexOf(path);if(i>-1){l.splice(i,1);b.classList.remove('on')}else{l.push(path);b.classList.add('on')}try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
});
function cnt(){var h=document.querySelector('#wmc h2');var n=bar.querySelector('.wmcn');if(h&&n){var m=h.textContent.match(/[0-9\u0660-\u0669]+/);var z=!m||/^[0\u0660]+$/.test(m[0]);n.textContent=z?'':m[0];n.style.display=z?'none':''}}
cnt();var h=document.querySelector('#wmc');if(h)new MutationObserver(cnt).observe(h,{childList:true,subtree:true,characterData:true});
return true}
var n=0;(function t(){build();if(n++<150)setTimeout(t,n<40?250:1500)})();
}catch(e){}})();
//]]>
;
//<![CDATA[
(function(){try{document.body.classList.add('wbready');}catch(e){}try{
var P=['#d4af37','#e0a458','#d9a38f','#c9b458','#e6c15a'],i=0,r=document.documentElement,cur=[212,175,55];
function h2(h){return[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]}
function themed(){return r.hasAttribute('data-th')||r.classList.contains('lt')}
function clr(){if(themed())r.style.removeProperty('--lime')}
new MutationObserver(clr).observe(r,{attributes:true,attributeFilter:['data-th','class']});
function go(to){var from=cur.slice(),t0=null,D=3000;(function f(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/D);if(themed()){clr();return}cur=[0,1,2].map(function(j){return Math.round(from[j]+(to[j]-from[j])*k)});r.style.setProperty('--lime','rgb('+cur.join(',')+')');if(k<1)requestAnimationFrame(f)})(performance.now())}
setInterval(function(){r.style.removeProperty('--lime');if(1||document.hidden||themed()){clr();return}i=(i+1)%P.length;go(h2(P[i]))},25000);
}catch(e){}})();
//]]>
;
//<![CDATA[
(function(){try{
var host=document.getElementById('wmser');if(!host||host.getAttribute('data-r'))return;host.setAttribute('data-r','1');
var SER=['رحلة للعوالم السبعة','الساعة الملعونة','حكايات لم تُحكى','مذكرات عادل مرسي','بوابة العوالم','من ملفات سرية'];
var CAT=['قصص قصيرة','روايات قصيرة','نصوص','نوفيلات'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(t){var m=t.match(/[0-9\u0660-\u0669]+/);if(!m)return 1e6;return parseInt(m[0].replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632}),10)}
function img(u,w){return window.WMI?WMI(u,w):u}
host.innerHTML='<div class="wsx-l">جاري التحميل…</div>';
function go(es){
var by={};es.forEach(function(e){var href='';(e.link||[]).forEach(function(l){if(l.rel=='alternate')href=l.href.replace(location.origin,'')});
var p={t:e.title.$t,h:href,d:e.published.$t,th:e['media$thumbnail']?e['media$thumbnail'].url:''};(e.category||[]).forEach(function(c){(by[c.term]=by[c.term]||[]).push(p)})});
var CV=window.WMCV||{};
var h='<div class="wsx-h"><h1>السلاسل</h1><p>كل سلسلة بأجزائها، ابدأ من الأول</p></div><div class="wsx-g">';
SER.forEach(function(s){var a=by[s];if(!a||!a.length)return;a.sort(function(x,y){var n=num(x.t)-num(y.t);return n||(x.d<y.d?-1:1)});
var f=a[0],cv=CV[f.h]||f.th;
h+='<section class="wsx-c"><a class="wsx-cv" href="'+esc(f.h)+'">'+(cv?'<img loading="lazy" decoding="async" alt="" src="'+esc(img(cv,360))+'">':'')+'</a><h2>'+esc(s)+'</h2><div class="wsx-n">'+a.length+(a.length>2?' أجزاء':' جزءان')+'</div><a class="wsx-go" href="'+esc(f.h)+'">ابدأ من الأول</a><details><summary>كل الأجزاء</summary><ol>'+a.map(function(p){return'<li><a href="'+esc(p.h)+'">'+esc(p.t)+'</a></li>'}).join('')+'</ol></details></section>'});
h+='</div><div class="wsx-t">تصفّح حسب النوع</div><div class="wsx-k">'+CAT.map(function(c){return'<a href="/search/label/'+encodeURIComponent(c)+'">'+esc(c)+' <b>'+(by[c]?by[c].length:0)+'</b></a>'}).join('')+'</div>';
host.innerHTML=h}
var K='wmsx1',c=null;try{c=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
if(c&&Date.now()-c.t<600000){go(c.e);return}
fetch('/feeds/posts/summary?alt=json&max-results=500').then(function(r){return r.json()}).then(function(j){var es=j.feed.entry||[];try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),e:es.map(function(e){return{title:e.title,link:e.link,published:e.published,category:e.category,'media$thumbnail':e['media$thumbnail']}})}))}catch(x){}go(es)}).catch(function(){host.innerHTML='<div class="wsx-l">تعذّر التحميل</div>'});
}catch(e){}})();
//]]>
;
//<![CDATA[
(function(){if(!document.body.classList.contains('pt-item'))return;var U='/p/blog-page_28.html',n=0;
function add(){var b=document.querySelector('#sthdr .stb');if(b&&!b.querySelector('.wsl')){var a=document.createElement('a');a.className='stlink wsl';a.href=U;a.textContent='\u0643\u0644 \u0627\u0644\u0633\u0644\u0627\u0633\u0644 \u25c2';a.style.marginRight='14px';b.appendChild(a)}
var d=document.getElementById('dr');if(d&&!d.querySelector('.wsl')){var x=document.createElement('a');x.className='wsl';x.href=U;x.textContent='\u0643\u0644 \u0627\u0644\u0633\u0644\u0627\u0633\u0644';var t=d.querySelector('.dt');if(t&&t.nextSibling)d.insertBefore(x,t.nextSibling);else d.appendChild(x)}
if(++n<20&&!(document.querySelector('#sthdr .wsl')&&document.querySelector('#dr .wsl')))setTimeout(add,300)}
add()})();
//]]>
;
//<![CDATA[
(function(){try{
if(!document.body.classList.contains('pt-item'))return;
var SER=['رحلة للعوالم السبعة','الساعة الملعونة','حكايات لم تُحكى','مذكرات عادل مرسي','بوابة العوالم','من ملفات سرية'];
var IDX='/p/blog-page_28.html',me=location.pathname,n=0;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(t){var m=t.match(/[0-9\u0660-\u0669]+/);if(!m)return 1e6;return parseInt(m[0].replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632}),10)}
function build(wrap){
var card=document.createElement('section');card.className='wnp';card.style.display='none';card.innerHTML='<div class="wnp-t">خلّصت الجزء؟</div><div class="wnp-b"></div><a class="wnp-all" href="'+IDX+'">كل السلاسل ◂</a>';
wrap.parentNode.insertBefore(card,wrap.nextSibling);
var body=card.querySelector('.wnp-b');
body.innerHTML='<a class="wnp-go wnp-solo" href="'+IDX+'">اختار قصتك الجاية</a>';
function fill(es){var by={},mine=null;es.forEach(function(e){var h='';(e.link||[]).forEach(function(l){if(l.rel=='alternate')h=l.href.replace(location.origin,'')});var p={t:e.title.$t,h:h,d:e.published.$t,th:e['media$thumbnail']?e['media$thumbnail'].url:''};if(h==me)mine=p;(e.category||[]).forEach(function(c){(by[c.term]=by[c.term]||[]).push(p)})});
if(!mine)return;var s=null;(es.filter(function(e){return 0}),SER).forEach(function(x){if(s)return;var a=by[x];if(a&&a.some(function(p){return p.h==me}))s=x});if(!s)return;
var a=by[s];a.sort(function(x,y){var k=num(x.t)-num(y.t);return k||(x.d<y.d?-1:1)});var i=0;a.forEach(function(p,j){if(p.h==me)i=j});var nx=a[i+1];
if(!nx){card.querySelector('.wnp-t').textContent='ده آخر جزء نزل من «'+s+'»';body.innerHTML='<a class="wnp-go wnp-solo" href="'+IDX+'">اختار قصتك الجاية</a>';return}
var CV=window.WMCV||{},cv=CV[nx.h]||nx.th;card.querySelector('.wnp-t').textContent='كمّل الجزء الجاي من «'+s+'»';
body.innerHTML=(cv?'<a class="wnp-cv" href="'+esc(nx.h)+'"><img loading="lazy" decoding="async" alt="" src="'+esc(window.WMI?WMI(cv,160):cv)+'"></a>':'')+'<div class="wnp-i"><div class="wnp-n">'+esc(nx.t)+'</div><a class="wnp-go" href="'+esc(nx.h)+'">كمّل القراءة</a></div>'}
var K='wmsx1',c=null;try{c=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
if(c&&Date.now()-c.t<600000)fill(c.e);else fetch('/feeds/posts/summary?alt=json&max-results=500').then(function(r){return r.json()}).then(function(j){var es=j.feed.entry||[];try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),e:es.map(function(e){return{title:e.title,link:e.link,published:e.published,category:e.category,'media$thumbnail':e['media$thumbnail']}})}))}catch(x){}fill(es)}).catch(function(){});
var cnt=wrap.querySelector('.wbcnt');
function chk(){var t=cnt?cnt.textContent:'';var m=t.split('/');var on=m.length==2&&m[0].trim()==m[1].trim();card.style.display=on?'block':'none'}
if(cnt){new MutationObserver(chk).observe(cnt,{childList:true,characterData:true,subtree:true});chk()}}
function go(){var w=document.getElementById('wbwrap');if(w&&!document.querySelector('.wnp')){build(w);return}if(++n<30&&!w)setTimeout(go,300)}
go()}catch(e){}})();
//]]>
;
