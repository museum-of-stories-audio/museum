(function(){try{var F=window.fetch,SU='https://injjthjpfjevnlrmezsg.supabase.co/rest/v1/';window.fetch=function(u,o){try{var url=typeof u==='string'?u:(u&&u.url)||'';if((!o||!o.method||o.method==='GET')&&url.indexOf(SU)===0&&/\/rest\/v1\/(published_works|profiles|opinion_types)\?/.test(url)){var k='wmsb:'+url,c=sessionStorage.getItem(k);if(c){var p=JSON.parse(c);if(Date.now()-p.t<300000)return Promise.resolve(new Response(p.b,{status:200,headers:{'Content-Type':'application/json'}}))}return F.apply(this,arguments).then(function(r){if(r.ok){r.clone().text().then(function(b){try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),b:b}))}catch(e){}})}return r})}}catch(e){}return F.apply(this,arguments)}}catch(e){}})();

;
//<![CDATA[
(function(){try{var m=location.pathname.split('/');if(!(m.length>3&&/^[0-9]{4}$/.test(m[1])&&/^[0-9]{2}$/.test(m[2])))return;var done=0;
function run(){if(done)return;var po=document.querySelector('.post-outer')||document;var tt=po.querySelector('h3.post-title,.post-title');var title=tt?tt.textContent.replace(/\s+/g,' ').trim():'';var b=po.querySelector('.post-body');if(!b||!title)return;
var c=b.cloneNode(true);[].slice.call(c.querySelectorAll('script,style,noscript')).forEach(function(x){x.remove()});var d=c.textContent.replace(/\s+/g,' ').trim();if(d.length<30)return;if(d.length>155)d=d.slice(0,152).replace(/\s+\S*$/,'')+'...';done=1;
var mt=document.querySelector('meta[name=description]');if(!mt){mt=document.createElement('meta');mt.setAttribute('name','description');document.head.appendChild(mt)}mt.setAttribute('content',d);
var im=(window.WMCV&&window.WMCV[location.pathname])||(document.querySelector('meta[itemprop=image]')||{}).content||(document.querySelector('meta[property="og:image"]')||{}).content||'';
var ab=po.querySelector('abbr.published');var dp=ab?(ab.getAttribute('title')||''):'';var au=(document.querySelector('meta[name=author]')||{}).content||'';var u=location.origin+location.pathname;
var o={'@context':'https://schema.org','@type':'BlogPosting','headline':title,'description':d,'inLanguage':'ar','url':u,'mainEntityOfPage':{'@type':'WebPage','@id':u},'author':{'@type':'Person','name':au,'url':location.origin+'/p/blog-page.html'},'publisher':{'@type':'Organization','name':'\u0645\u062a\u062d\u0641 \u0627\u0644\u0643\u062a\u0627\u0628\u0629','logo':{'@type':'ImageObject','url':'https://cdn.jsdelivr.net/gh/museum-of-stories-audio/covers@main/brand/logo-512.png'}}};
if(dp){o.datePublished=dp;o.dateModified=dp}if(im)o.image=[im];
[].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){if(s.id!='wm-ld'&&/BlogPosting/.test(s.textContent)&&!/headline/.test(s.textContent))s.remove()});
var old=document.getElementById('wm-ld');if(old)old.remove();var s=document.createElement('script');s.type='application/ld+json';s.id='wm-ld';s.textContent=JSON.stringify(o);document.head.appendChild(s)}
document.addEventListener('DOMContentLoaded',function(){run();setTimeout(run,1200)});window.addEventListener('load',function(){run();setTimeout(run,2500)});if(document.readyState!='loading')run()}catch(e){}})();
//]]>
;
//<![CDATA[
try{var _t=localStorage.getItem('wm_th')||(localStorage.getItem('wm_theme')=='light'?'paper':'');if(false&&_t&&_t!='gold'){document.documentElement.setAttribute('data-th',_t);if(_t=='paper'||_t=='sepia')document.documentElement.classList.add('lt')}}catch(e){}
//]]>
;
//<![CDATA[
(function(){try{var q=/[?&]pharaoh=(1|0)/.exec(location.search);if(q){if(q[1]=='1')sessionStorage.setItem('wm_ph','1');else sessionStorage.removeItem('wm_ph')}sessionStorage.removeItem('wm_ph');document.documentElement.classList.add('ph')}catch(e){document.documentElement.classList.add('ph')}})();
(function(){try{var LS=window.localStorage;LS.removeItem('wm_th');LS.removeItem('wm_theme');LS.removeItem('wm_tm');LS.removeItem('wm_bg_sp');LS.removeItem('wm_bg_ds')}catch(e){}try{document.documentElement.classList.add('lt','sp');document.documentElement.setAttribute('data-bg','1')}catch(e){}})();

//]]>
;
//<![CDATA[
(function(){var R=document.documentElement,LS;try{LS=window.localStorage}catch(e){return}
try{LS.removeItem('wm_tm');LS.removeItem('wm_bg_sp');LS.removeItem('wm_bg_ds')}catch(e){}
var FL={};function lf(n){if(FL[n])return;FL[n]=1;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+n+'&display=swap';document.head.appendChild(l)}
function cls(){R.classList.remove('wmw','bgold','ds');R.removeAttribute('data-th');R.classList.add('ph','lt','sp');R.setAttribute('data-bg','1');lf('Amiri:wght@400;700')}
window.wmTheme={open:function(){},get:function(){return 'sp'},apply:function(){cls()}};
cls();setTimeout(cls,700);setTimeout(cls,2500)})();

//]]>
;
//<![CDATA[
(function(){try{var q=/[?&]theme=([0-4])(?:&|$)/.exec(location.search);if(q){if(q[1]=='0')sessionStorage.removeItem('wm_bgv');else sessionStorage.setItem('wm_bgv',q[1])}sessionStorage.removeItem('wm_bgv')}catch(e){}})();
//]]>
;
//<![CDATA[
(function(){var n=0,t=setInterval(function(){var r=document.querySelector('.ring');if(r&&window.IntersectionObserver){clearInterval(t);new IntersectionObserver(function(e){r.classList.toggle('pz',!e[0].isIntersecting)}).observe(r)}else if(++n>40)clearInterval(t)},500)})();
//]]>
;
