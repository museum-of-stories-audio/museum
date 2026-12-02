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
(function(){try{var t=localStorage.getItem('wm_tm');localStorage.removeItem('wm_th');localStorage.removeItem('wm_theme');if(t&&!/^(sp|ds)$/.test(t)){localStorage.removeItem('wm_tm');t=null}var ef=(t=='ds')?'ds':'sp';if(ef=='sp')document.documentElement.classList.add('lt','sp');if(ef=='ds')document.documentElement.classList.add('ds');var _sv=localStorage.getItem('wm_bg_'+ef)||'1';if(ef=='sp'&&_sv!='1'){_sv='1';try{localStorage.setItem('wm_bg_sp','1')}catch(e2){}}document.documentElement.setAttribute('data-bg',_sv)}catch(e){}})();

//]]>
;
//<![CDATA[
(function(){var R=document.documentElement,LS;try{LS=window.localStorage}catch(e){return}
var TM=[['sp','\u0633\u064a\u0628\u064a\u0627 \u0641\u0631\u0639\u0648\u0646\u064a','#f1e4c8','#8a5a14'],['ds','\u0635\u062d\u0631\u0627\u0621 \u0641\u0631\u0639\u0648\u0646\u064a\u0629','#2e1f10','#f2c27a']];
var BGS={"sp": [["بردي", "linear-gradient(135deg,#f4e8c8,#d9bf86)"]], "ds": [["غروب الأهرامات", "linear-gradient(135deg,#4b2a6b,#f6a15a)"], ["ظهيرة الصحراء", "linear-gradient(135deg,#173f66,#d9b980)"], ["ليل الصحراء", "linear-gradient(135deg,#050816,#10234a)"]]};;
function bgn(e){var L=BGS[e]||[];if(!L.length)return '';try{var v=LS.getItem('wm_bg_'+e)||'1';if(+v<1||+v>L.length){v='1';LS.setItem('wm_bg_'+e,'1')}return v}catch(x){return '1'}}
function get(){try{var v=LS.getItem('wm_tm');if(v&&!/^(sp|ds)$/.test(v)){LS.removeItem('wm_tm');v=null}return v||'sp'}catch(e){return 'sp'}}
function mark(){var c=get();var p=document.querySelectorAll('#wmtmp button[data-v]');for(var j=0;j<p.length;j++)p[j].classList.toggle('on',p[j].getAttribute('data-v')==c);var bl=document.getElementById('wmbgl');if(bl){var L=BGS[c]||BGS.sp,cu=bgn(c),h='';for(var k=0;k<L.length;k++)h+='<button type="button" data-b="'+(k+1)+'"'+(cu==String(k+1)?' class="on"':'')+'><i style="background:'+L[k][1]+'"></i><span>'+L[k][0]+'</span><b>\u2713</b></button>';if(bl.__h!==h){bl.__h=h;bl.innerHTML=h}}}
var on=false;var FL={};function lf(n){if(FL[n])return;FL[n]=1;var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+n+'&display=swap';document.head.appendChild(l)}
function cls(v){R.classList.remove('rt','lt','wmw','bgold','sp','ds');R.removeAttribute('data-th');R.classList.add('ph');if(v!='sp'&&v!='ds')v='sp';if(v=='sp'){R.classList.add('lt','sp');lf('Amiri:wght@400;700')}else{R.classList.add('ds');lf('Reem+Kufi')}R.setAttribute('data-bg',bgn(v))}
function apply(v,save){if(v!='sp'&&v!='ds')v='sp';if(save){try{LS.setItem('wm_tm',v)}catch(e){}}cls(v);mark()}
var m=location.pathname.split('/');if(m.length>3&&/^[0-9]{4}$/.test(m[1])&&/^[0-9]{2}$/.test(m[2]))on=true;
apply(get(),0);
function pk(){var p=document.getElementById('wmtmp');if(p)return p;p=document.createElement('div');p.id='wmtmp';var h='<h4>\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u062b\u064a\u0645</h4>';for(var i=0;i<TM.length;i++)h+='<button type="button" data-v="'+TM[i][0]+'"><i style="background:'+TM[i][2]+';border-color:'+TM[i][3]+'"></i><span>'+TM[i][1]+'</span><b>\u2713</b></button>';h+='<h4>\u0627\u0644\u062e\u0644\u0641\u064a\u0629</h4><div id="wmbgl"></div>';p.innerHTML=h;p.onclick=function(e){var q=e.target.closest?e.target.closest('button[data-b]'):null;if(q){var ee=get();try{LS.setItem('wm_bg_'+ee,q.getAttribute('data-b'))}catch(x){}R.setAttribute('data-bg',q.getAttribute('data-b'));mark();return}var b=e.target.closest?e.target.closest('button[data-v]'):null;if(b){apply(b.getAttribute('data-v'),1);p.classList.remove('on')}};document.body.appendChild(p);return p}
function tog(){var p=pk(),k=document.querySelector('.bmk');var o=p.classList.contains('on');if(o){p.classList.remove('on');return}var bh=k?k.getBoundingClientRect().height:60;p.style.bottom=Math.round(bh+8)+'px';mark();p.classList.add('on')}
document.addEventListener('click',function(e){var p=document.getElementById('wmtmp');if(p&&p.classList.contains('on')&&!(e.target.closest&&(e.target.closest('#wmtmp')||e.target.closest('.wmtm'))))p.classList.remove('on')});
window.wmTheme={open:tog,get:get,apply:apply};function bind(){var k=document.querySelector('.bmk');if(!k)return;var t=k.querySelector('.wmtm');
if(!t){t=document.createElement('button');t.type='button';t.className='bmkbtn wmtm';t.setAttribute('aria-label','\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u062b\u064a\u0645');t.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></svg><span class="wl">\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u062b\u064a\u0645</span>';t.addEventListener('click',function(e){e.stopPropagation();tog()});k.appendChild(t)}mark()}
function sync(){var b=document.body;if(!b)return;var rd=b.classList.contains('wm-rd')||b.classList.contains('pt-item');if(rd&&!on){on=true;apply(get(),0)}else if(!rd&&on){on=false;apply(get(),0);var p=document.getElementById('wmtmp');if(p)p.classList.remove('on')}bind()}
function init(){if(on){setTimeout(function(){apply(get(),0)},700);setTimeout(function(){apply(get(),0)},2500)}sync();new MutationObserver(function(){sync()}).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true,subtree:true})}
if(document.body)init();else document.addEventListener('DOMContentLoaded',init)})();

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
