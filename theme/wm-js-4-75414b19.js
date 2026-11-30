//<![CDATA[
(function(){
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var LK='wm_later';
function lget(){try{return JSON.parse(localStorage.getItem(LK))||[]}catch(e){return[]}}
function lset(a){try{localStorage.setItem(LK,JSON.stringify(a))}catch(e){}}
var bw=document.createElement('div');bw.className='bmk';
var msg=document.createElement('div');msg.className='bmkmsg';bw.appendChild(msg);
function toast(x){msg.textContent=x;msg.classList.add('show');if(msg._t)clearTimeout(msg._t);msg._t=setTimeout(function(){msg.classList.remove('show')},1800)}
var it=document.querySelector('.pt-item .post-outer');
if(it){
var path=location.pathname;
var mk='wm_mark_'+path,pk='wm_prog_'+path;
var bd=it.querySelector('.post-body');
var te=it.querySelector('.post-title'),ti=(te?te.textContent:document.title).replace(/\s+/g,' ').trim();
function ard(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function mget(){try{return parseInt(localStorage.getItem(mk))||0}catch(e){return 0}}
function pctOf(y){var H=document.documentElement.scrollHeight-window.innerHeight;return H>0?Math.min(100,Math.round(100*y/H)):0}
function mset(y){y=Math.round(y);try{localStorage.setItem(mk,String(y));localStorage.setItem(pk,JSON.stringify({t:ti,p:path,pct:pctOf(y),y:y,u:Date.now()}))}catch(e){}}
var sv=mget();
var pc=document.createElement('div');pc.className='rpct';document.body.appendChild(pc);
var rm=document.createElement('div');rm.className='rmark';document.body.appendChild(rm);
var tEl=null,fEl=null,dEl=null,pEl=null,bdH=0,bdTop=0;
function meas(){if(!bd)return;bdH=bd.offsetHeight;bdTop=bd.getBoundingClientRect().top+(window.pageYOffset||0);if(sv>200){placePin(sv);placeSpot(sv)}}
if(bd){
tEl=document.createElement('div');tEl.className='wmt';tEl.innerHTML='<i></i><b class="wmd" role="button" tabindex="0" aria-label="وقفت هنا: احفظ مكانك" title="وقفت هنا - احفظ مكانك في قراءة لاحقًا"></b>';
pEl=document.createElement('div');pEl.className='wmp';pEl.style.display='none';
bd.appendChild(tEl);bd.appendChild(pEl);fEl=tEl.firstChild;dEl=tEl.lastChild;
meas();window.addEventListener('resize',meas);window.addEventListener('load',meas);setTimeout(meas,1500);
}
function artP(y){if(!bd||!bdH)return 0;var a=bdTop-window.innerHeight*0.4,b=bdTop+bdH-window.innerHeight*0.55;var p=(y-a)/(b-a);return p<0?0:(p>1?1:p)}
var cur=-1,tgt=0,rafId=null;
function render(p){if(fEl)fEl.style.transform='scaleY('+p.toFixed(4)+')';if(dEl)dEl.style.transform='translate3d(0,'+(p*Math.max(bdH,0)).toFixed(1)+'px,0)'}
function tick(){cur+=(tgt-cur)*0.18;if(Math.abs(tgt-cur)<0.001)cur=tgt;render(cur);if(cur===tgt){rafId=null;return}rafId=requestAnimationFrame(tick)}
function poke(){if(rafId===null)rafId=requestAnimationFrame(tick)}
function placeChip(p){pc.textContent=ard(p)+'٪';pc.style.right='calc('+Math.min(p+8,90)+'%)'}
var sm=document.createElement('div');sm.className='spotmark';sm.innerHTML='<span>علامتك هنا</span>';sm.style.display='none';
function placeSpot(y){if(!bd||!sm)return;var yr=artP(y)*bdH;if(!(yr>0))yr=0;if(yr>bdH)yr=bdH;sm.style.top=(yr+6)+'px';sm.style.opacity=0;bd.appendChild(sm);sm.style.display='';requestAnimationFrame(function(){sm.style.opacity=1})}
function placePin(y){if(!pEl)return;var t=artP(y)*bdH;if(!(t>0))t=0;if(t>bdH)t=bdH;pEl.style.display='block';pEl.style.top=(t+6)+'px'}
function placeTick(p){if(p>2){rm.style.display='block';rm.style.right='calc('+p+'% - 5px)'}else{rm.style.display='none'}}
var glId=0;
function cancelGlide(){glId++}
window.addEventListener('wheel',cancelGlide,{passive:true});
window.addEventListener('touchstart',cancelGlide,{passive:true});
function glideTo(y){var id=++glId;var st=window.pageYOffset||0,d=y-st;if(Math.abs(d)<6)return;var t0=null,D=Math.min(1100,450+Math.abs(d)*0.25);
function step(ts){if(id!=glId)return;if(!t0)t0=ts;var k=(ts-t0)/D;if(k>1)k=1;var e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;window.scrollTo(0,Math.round(st+d*e));if(k<1)requestAnimationFrame(step)}
requestAnimationFrame(step)}
function curLineY(){var a=bdTop-window.innerHeight*0.4,b=bdTop+bdH-window.innerHeight*0.55;var y=a+tgt*(b-a);if(!(y>0))y=window.pageYOffset||0;return Math.round(y)}
function saveNow(man){var y=curLineY();mset(y);placeTick(pctOf(y));placeSpot(y);placePin(y);
if(!man)return;
if(dEl){dEl.classList.remove('pop');void dEl.offsetWidth;dEl.classList.add('pop')}
var a=lget(),f=false;for(var i=0;i<a.length;i++)if(a[i].p==path){f=true;break}
if(!f){a.unshift({p:path,t:ti});lset(a)}
toast(f?'تم تحديث علامتك':'اتحفظت في قراءة لاحقًا');badge()}
window.wmSavePlace=function(){var y=curLineY();mset(y);placeTick(pctOf(y));placeSpot(y);placePin(y);toast('اتحفظت علامتك هنا')}
if(dEl){dEl.onclick=function(e){e.stopPropagation();saveNow(true)};
dEl.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();saveNow(true)}}}
placeChip(pctOf(window.pageYOffset||0));tgt=artP(window.pageYOffset||0);cur=tgt;render(tgt);
if(sv>200){meas();placeTick(pctOf(sv));placeSpot(sv);placePin(sv)}
if(sv>500){
var jumped=false;
function doJump(){if(jumped)return;if((window.pageYOffset||0)>80)return;jumped=true;meas();
var c=document.createElement('div');c.className='bmkchip';c.innerHTML='<span>عندك علامة محفوظة</span><button type="button" class="t">كمّل من علامتك</button><button type="button" class="x" aria-label="اقفل">×</button>';
c.querySelector('.t').onclick=function(){glideTo(sv);placeChip(pctOf(sv));setTimeout(function(){if(pEl){pEl.classList.add('hit');setTimeout(function(){pEl.classList.remove('hit')},1600)}},Math.min(1150,500+Math.abs(sv)*0.25));if(c.parentNode)c.remove()};
c.querySelector('.x').onclick=function(){if(c.parentNode)c.remove()};
document.body.appendChild(c);setTimeout(function(){if(c.parentNode)c.remove()},10000)}
if(document.readyState=='complete')setTimeout(doJump,350);else window.addEventListener('load',function(){setTimeout(doJump,350)});
setTimeout(doJump,2600)}
var stm=null;
window.addEventListener('scroll',function(){var y0=window.pageYOffset||0;placeChip(pctOf(y0));tgt=artP(y0);poke();
if(stm)return;stm=setTimeout(function(){stm=null;var y=window.pageYOffset||0;if(y>300){saveNow(false)}},800)},{passive:true});
}
if(document.querySelector('.pt-index')){
var best=null;
try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('wm_prog_')==0){var o=JSON.parse(localStorage.getItem(k));if(o&&o.pct>3&&o.pct<97&&o.p&&o.t&&(!best||(o.u||0)>(best.u||0)))best=o}}}catch(e){}
if(best){var bp=document.querySelector('.blog-posts');
if(bp){var rc=document.createElement('div');rc.className='rcard';
function ard2(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
rc.innerHTML='<div class="rt"><b>كمّل القراءة</b><a href="'+best.p+'">'+esc(best.t)+'</a></div><div class="rbar"><i style="width:'+best.pct+'%"></i></div><span class="rp">'+ard2(best.pct)+'٪</span><a class="rgo" href="'+best.p+'">كمّل</a>';
bp.parentNode.insertBefore(rc,bp)}}
}
var pn=document.createElement('div');pn.className='later-panel';bw.appendChild(pn);
function badge(){var s=lb.querySelector('.n'),n=lget().length;s.textContent=n>99?'99+':String(n);if(n)s.classList.add('show');else s.classList.remove('show')}
function render(){var a=lget(),h='<h4>مكتبتي</h4>';
if(!a.length)h+='<div class="empty">مفيش حاجة في مكتبتك لسه. اضغط «أضف إلى المكتبة» على أي عمل وهتلاقيه هنا</div>';
for(var i=0;i<a.length;i++)h+='<div class="li"><a href="'+a[i].p+'">'+esc(a[i].t)+'</a><button type="button" data-i="'+i+'" aria-label="امسح من القايمة">×</button></div>';
pn.innerHTML=h;
var bs=pn.querySelectorAll('.li button');
for(var j=0;j<bs.length;j++)bs[j].onclick=function(){var a2=lget();a2.splice(+this.getAttribute('data-i'),1);lset(a2);render();badge()}}
var lb=document.createElement('button');lb.className='bmkbtn bmklist';lb.type='button';lb.title='قراءة لاحقًا';lb.setAttribute('aria-label','افتح قائمة قراءة لاحقًا');
lb.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h16M4 10h16M4 15h9"/><path d="M17 14l4 2.5-4 2.5z" fill="currentColor" stroke="none"/></svg><span class="n"></span><span class="wl">المحفوظة</span>';
bw.appendChild(lb);document.body.appendChild(bw);
badge();
lb.onclick=function(e){e.stopPropagation();if(pn.classList.contains('open'))pn.classList.remove('open');else{render();pn.classList.add('open')}};
document.addEventListener('click',function(e){if(pn.classList.contains('open')&&!pn.contains(e.target)&&e.target!=lb)pn.classList.remove('open')});
})();
//]]>
;
//<![CDATA[
(function(){
var it=document.querySelector('.pt-item .post-outer');if(!it)return;
var bw=document.querySelector('.bmk');if(!bw)return;
var lb=bw.querySelector('.bmklist');if(!lb)return;
var msg=bw.querySelector('.bmkmsg');
function showT(x){if(!msg)return;msg.textContent=x;msg.classList.add('show');if(msg._t)clearTimeout(msg._t);msg._t=setTimeout(function(){msg.classList.remove('show')},1800)}
var SV='<svg viewBox="0 0 24 24">';
function mk(html,label){var b=document.createElement('button');b.type='button';b.className='bmkbtn wmcb';b.setAttribute('aria-label',label);b.title=label;b.innerHTML=html+'<span class="wl">'+label+'</span>';return b}
/* colors: cycle themes */
var thB=mk(SV+'><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.4-.7-.4-1.1 0-.9.8-1.6 1.7-1.6H16a5 5 0 0 0 5-5c0-4-4-7.4-9-7.4z"/><circle cx="7.5" cy="11" r="1.1"/><circle cx="10.5" cy="7.2" r="1.1"/><circle cx="15" cy="7.4" r="1.1"/></svg>','اللون');
thB.onclick=function(){var bs=document.querySelectorAll('#palp .wmsw button');if(!bs.length)return;var cur=-1;for(var i=0;i<bs.length;i++)if(bs[i].classList.contains('on')){cur=i;break}var nx=bs[(cur+1)%bs.length];nx.click();showT('اللون: '+nx.getAttribute('aria-label'))};
bw.insertBefore(thB,lb);
/* font size: two direct labeled buttons */
var zmB=mk('<b style="font-size:16px;font-weight:900;line-height:1">أ-</b>','تصغير الخط');zmB.onclick=function(){if(window.wmZoom)wmZoom(-0.1)};bw.insertBefore(zmB,lb);
var zpB=mk('<b style="font-size:16px;font-weight:900;line-height:1">أ+</b>','تكبير الخط');zpB.onclick=function(){if(window.wmZoom)wmZoom(0.1)};bw.insertBefore(zpB,lb);
var svB=mk(SV+'><path d="M6 3h12v18l-6-4-6 4z"/></svg>','احفظ مكانك');
svB.onclick=function(){if(window.wmSavePlace)wmSavePlace()};
bw.insertBefore(svB,lb);
var hmB=document.createElement('a');hmB.className='bmkbtn hmsep';hmB.href='/';hmB.setAttribute('aria-label','الرئيسية');hmB.title='الرئيسية';hmB.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg><span class="wl">الرئيسية</span>';bw.insertBefore(hmB,lb);
var fabW=document.createElement('div');fabW.className='bmk-fabw';
var fab=document.createElement('button');fab.type='button';fab.className='bmkbtn bmk-fab';fab.setAttribute('aria-label','أدواتك');fab.title='أدواتك';
fab.innerHTML='<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 2.5-2.5z"/></svg><span class="wl">الأدوات</span>';
fab.onclick=function(e){e.stopPropagation();bw.classList.toggle('open')};
document.addEventListener('click',function(e){if(!bw.contains(e.target))bw.classList.remove('open')});
var cap=document.createElement('span');cap.className='bmk-cap';cap.textContent='أدواتك هنا';
fabW.appendChild(cap);fabW.appendChild(fab);bw.appendChild(fabW);bw.appendChild(hmB);
})();
//]]>
;
