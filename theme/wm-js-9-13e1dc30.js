//<![CDATA[

(function(){
var KN={story:'قصة',novella:'نوفيلا',novel:'رواية',shortnovel:'رواية قصيرة',flash:'قصة قصيرة جدًا',diwan:'ديوان',poem:'قصيدة',article:'مقالة',reflection:'خاطرة',text:'نص'};
var BK={'قصص':'قصة','روايات':'رواية','دواوين':'ديوان','مقالات وخواطر':'مقالة','نصوص':'نص'};
var STAR='<svg viewBox="0 0 24 24"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z"/></svg>';
function lp(w){return url(w.url).replace(/^https?:\/\/[^\/]+/,'')}
function ll(){try{return JSON.parse(localStorage.getItem('wm_later'))||[]}catch(e){return[]}}
function hs(w){var p=lp(w);return ll().some(function(x){return x.p==p})}
var SAVE='wm_demo_saved',shown=0,PAGE=10,io=null;
function sv(){try{return JSON.parse(localStorage.getItem(SAVE)||'[]')}catch(e){return[]}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ph(w){return '<div class="dgp"><img src="https://museum-of-stories-audio.github.io/museum/seal.webp" alt=""><b>'+esc(w.title)+'</b></div>'}
function url(u){return u&&u.charAt(0)=='/'?'https://museumofstories.blogspot.com'+u:u}
window.__dgph=function(i){return ph(window.__wA[i])};
function card(w,i){var cv=w.cover?'<img loading="lazy" decoding="async" alt="" src="'+esc(w.cover)+'" onerror="this.parentNode.innerHTML=window.__dgph('+i+')">':ph(w),on=hs(w),u=esc(url(w.url));
 return '<div class="dgc"><a class="dgv" href="'+u+'">'+cv+'<span class="dgb">'+esc((w.typ&&KN[w.typ])||BK[w.kind]||'عمل')+'</span><span class="dgl"><img src="https://museum-of-stories-audio.github.io/museum/seal.webp" alt=""></span></a><div class="dgs2" aria-hidden="true">'+STAR+STAR+STAR+STAR+STAR+'</div><div class="dgt">'+esc(w.title)+'</div><div class="dga">'+esc(w.author||'متحف الكتابة')+'</div><div class="dgx"><a href="'+u+'">اقرأ الآن</a><button type="button" data-k="'+esc(w.key)+'" data-p="'+esc(lp(w))+'" data-t="'+esc(w.title)+'" class="'+(on?'on':'')+'">'+(on?'في المكتبة ✓':'أضف إلى المكتبة')+'</button></div></div>'}
function more(){var g=document.getElementById('dgg'),A=window.__dgList||window.__wA||[];if(!g)return;var e=Math.min(A.length,shown+Math.max(PAGE,shown));if(shown>=e)return;var h='';for(var i=shown;i<e;i++)h+=card(A[i],i);g.insertAdjacentHTML('beforeend',h);shown=e}
window.__dgCard=card;
if(document.getElementById('dgh')&&!document.querySelector('#wmd .row .dgc')&&window.wmHome){try{window.wmHome()}catch(e){}}
window.__dgInit=function(){var g=document.getElementById('dgg');if(!g){return}shown=0;g.innerHTML='';more();if(io)io.disconnect();io=new IntersectionObserver(function(en){if(en[0].isIntersecting)more()},{rootMargin:'600px'});io.observe(document.getElementById('dgs'))};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.dgx button[data-k]');if(!b)return;var p=b.getAttribute('data-p'),t=b.getAttribute('data-t'),l=ll(),i=-1;l.forEach(function(x,n){if(x.p==p)i=n});if(i>-1)l.splice(i,1);else l.unshift({p:p,t:t});try{localStorage.setItem('wm_later',JSON.stringify(l))}catch(x){}var on=i<0;b.classList.toggle('on',on);b.textContent=on?'في المكتبة ✓':'أضف إلى المكتبة';var nb=document.querySelector('.bmk .bmklist .n');if(nb){nb.textContent=l.length>99?'99+':String(l.length);nb.classList.toggle('show',l.length>0)}});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#ahlib');if(!a)return;e.preventDefault();e.stopPropagation();location.hash='#lib';window.scrollTo(0,0)},true);
window.wmLib=function(){var s=document.getElementById('wmlib');if(s){s.remove();return}
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
s=document.createElement('div');s.id='wmlib';s.setAttribute('dir','rtl');
function draw(){var l=ll(),h='<h4>مكتبتي</h4>';if(!l.length)h+='<div class="e">مفيش حاجة في مكتبتك لسه. اضغط «أضف إلى المكتبة» على أي عمل وهتلاقيه هنا.</div>';
l.forEach(function(x,i){h+='<div class="i"><a href="'+esc(x.p)+'">'+esc(x.t)+'</a><button type="button" data-i="'+i+'" aria-label="امسح من المكتبة">×</button></div>'});s.innerHTML=h;
[].forEach.call(s.querySelectorAll('button'),function(b){b.onclick=function(ev){ev.stopPropagation();var l2=ll();l2.splice(+b.getAttribute('data-i'),1);try{localStorage.setItem('wm_later',JSON.stringify(l2))}catch(x){}draw();var g=document.querySelector('#dgg button[data-p="'+x2(l[+b.getAttribute('data-i')].p)+'"]');if(g){g.classList.remove('on');g.textContent='أضف إلى المكتبة'}}})}
function x2(p){return String(p).replace(/"/g,'\\"')}
draw();document.body.appendChild(s);
setTimeout(function(){document.addEventListener('click',function f(ev){if(!s.contains(ev.target)){s.remove();document.removeEventListener('click',f)}})},0)};
})();

//]]>
;
//<![CDATA[
(function(){var n=0,t=setInterval(function(){var tr=document.querySelector('#ahh .tr'),ds=document.querySelectorAll('#ahh .dots i');if(++n>80){clearInterval(t);return}if(!tr||!ds.length)return;clearInterval(t);
var hold=0,go=function(i){var c=tr.children[i];if(c)tr.scrollTo({left:c.offsetLeft-(tr.clientWidth-c.clientWidth)/2+(tr.dir=='rtl'||getComputedStyle(tr).direction=='rtl'?0:0),behavior:'smooth'})};
[].forEach.call(ds,function(d,i){d.style.cursor='pointer';d.addEventListener('click',function(){hold=Date.now()+15000;go(i)})});
['touchstart','pointerdown','wheel'].forEach(function(ev){tr.addEventListener(ev,function(){hold=Date.now()+15000},{passive:true})});
setInterval(function(){if(document.hidden||Date.now()<hold)return;var cur=0;[].forEach.call(ds,function(d,i){if(d.classList.contains('on'))cur=i});go((cur+1)%ds.length)},6500)},250)})();
//]]>
;
//<![CDATA[
(function(){var m=location.hash.match(/^#a-([\w-]+)$/);if(!m)return;var n=0,t=setInterval(function(){var a=document.querySelector('.dm-wr a[data-au="'+m[1]+'"]');if(++n>60){clearInterval(t);return}if(!a)return;clearInterval(t);a.click()},300)})();
//]]>
;
