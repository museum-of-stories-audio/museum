//<![CDATA[
(function(){try{
var r0=null;
function init(){var r=document.querySelector('.showc .ring');if(!r||r.__wm)return;r.__wm=1;
var A=[].slice.call(r.children).filter(function(a){return a.tagName=='A'});var q=A.length;if(!q)return;
var mq=window.matchMedia('(min-width:641px)');var rot=0,vel=0,go=0,drag=false,sx=0,sr=0,moved=0,lx=0,lt=0,hov=false,on=false,last=0;
var P=A.map(function(a){return parseFloat(a.style.getPropertyValue('--p'))||1});
var host=r.parentNode;
['l','r'].forEach(function(k){var b=document.createElement('button');b.type='button';b.className='rg-a rg-'+k;b.setAttribute('aria-label',k=='l'?'السابق':'التالي');b.textContent=k=='l'?'\u276E':'\u276F';b.addEventListener('click',function(){go+=(k=='l'?1:-1)*360/q});host.appendChild(b)});
function Z(){return parseFloat(getComputedStyle(A[0]).getPropertyValue('--z'))||250}
function paint(){var z=Z();A.forEach(function(a,i){a.style.animation='none';a.style.transform='rotateY('+((P[i]-1)/q*360+rot)+'deg) translateZ('+z+'px) rotateX(-2deg)'})}
function off(){A.forEach(function(a){a.style.animation='';a.style.transform=''});on=false}
function tick(t){requestAnimationFrame(tick);if(!mq.matches){if(on)off();last=t;return}
var dt=Math.min(0.05,(t-last)/1000||0);last=t;on=true;
if(!drag){if(Math.abs(vel)>0.02){rot+=vel*dt;vel*=Math.pow(0.04,dt)}else vel=0;if(Math.abs(go)>0.05){var s=go*Math.min(1,dt*6);rot+=s;go-=s}else if(!hov&&!document.hidden)rot+=9*dt}
paint()}
r.addEventListener('pointerdown',function(e){if(!mq.matches||e.button>0)return;drag=true;moved=0;sx=lx=e.clientX;sr=rot;lt=performance.now();vel=0;go=0;r.classList.add('rg-d')});
window.addEventListener('pointermove',function(e){if(!drag)return;moved=Math.max(moved,Math.abs(e.clientX-sx));rot=sr+(e.clientX-sx)*0.35;var n=performance.now();var d=n-lt;if(d>0){vel=((e.clientX-lx)*0.35)/(d/1000)*0.6+vel*0.4}lx=e.clientX;lt=n});
function up(){if(!drag)return;drag=false;r.classList.remove('rg-d');if(performance.now()-lt>120)vel=0;vel=Math.max(-300,Math.min(300,vel))}
window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
r.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();moved=0}},true);
r.addEventListener('dragstart',function(e){e.preventDefault()});
host.addEventListener('mouseenter',function(){hov=true});host.addEventListener('mouseleave',function(){hov=false});
requestAnimationFrame(function(t){last=t;tick(t)})}
function go2(){var n=0;(function f(){if(document.querySelector('.showc .ring')){init();return}if(++n<40)setTimeout(f,250)})()}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go2);else go2()
}catch(e){}})();
//]]>
;
//<![CDATA[
(function(){
if(document.getElementById('wmdice'))return;
var b=document.createElement('button');b.id='wmdice';b.type='button';b.setAttribute('aria-label','\u0642\u0631\u0627\u0621\u0629 \u0639\u0634\u0648\u0627\u0626\u064a\u0629');b.title='\u0642\u0631\u0627\u0621\u0629 \u0639\u0634\u0648\u0627\u0626\u064a\u0629';
b.innerHTML='<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="8.6" cy="8.6" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.4" cy="8.6" r="1.15" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15.4" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.4" cy="15.4" r="1.15" fill="currentColor" stroke="none"/></svg>';
b.onclick=function(){b.disabled=true;b.style.opacity='.55';
fetch('/feeds/posts/summary?alt=json&max-results=500').then(function(r){return r.json()}).then(function(j){var es=(j.feed&&j.feed.entry)||[],cur=location.pathname,pool=[];if(cur=='/')cur='\u0000';
for(var i=0;i<es.length;i++){var u='';(es[i].link||[]).forEach(function(k){if(k.rel=='alternate')u=k.href});if(u&&u.indexOf(cur)<0)pool.push(u)}
if(!pool.length){location.href='/';return}
location.href=pool[Math.floor(Math.random()*pool.length)]}).catch(function(){b.disabled=false;b.style.opacity='1'})};
var bar=document.createElement('div');bar.id='wmtopx';var st=!!document.querySelector('.pt-item');if(st)bar.appendChild(b);var lg=document.createElement('a');lg.className='wmlg';lg.href='https://museum-of-stories-audio.github.io/museum/';lg.target='_blank';lg.rel='noopener';lg.setAttribute('aria-label','\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644');lg.innerHTML='<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/></svg>';bar.appendChild(lg);var pb=document.createElement('a');pb.className='wmpub';pb.href='https://museum-of-stories-audio.github.io/museum/#/add/fromblog';pb.target='_blank';pb.rel='noopener';pb.textContent='\u0627\u0646\u0634\u0631 \u0645\u0639\u0646\u0627';var tb=document.querySelector('.topbar');if(!tb){document.body.insertBefore(bar,document.body.firstChild);bar.appendChild(lg);bar.appendChild(pb)}else{if(st){var wp=tb.querySelector('.wrap')||tb;tb.classList.add('wmst');wp.appendChild(pb);wp.insertBefore(lg,wp.firstChild);(function pl(n){var k=document.querySelector('.bmk');if(k){k.insertBefore(b,k.firstChild)}else if(n<60)setTimeout(function(){pl(n+1)},250)})(0)}else{tb.classList.add('wmtbx');tb.appendChild(lg);tb.appendChild(pb)}var place=function(){if(st)return;var br=tb.querySelector('.brand');if(!br||!br.offsetHeight)br=tb.querySelector('.wmam');if(!br)return;tb.classList.remove('wmtb2');lg.style.top=pb.style.top=b.style.top='';var r=br.getBoundingClientRect(),t=tb.getBoundingClientRect();if(!r.height)return;var y=r.top-t.top+r.height/2;lg.style.top=y+'px';pb.style.top=y+'px';b.style.top=y+'px';var a=lg.getBoundingClientRect(),c=pb.getBoundingClientRect();var rg=document.createRange();rg.selectNodeContents(br);var tr=rg.getBoundingClientRect();if(!tr.width)tr=r;var hit=function(x){return !(x.right+10<tr.left||x.left-10>tr.right||x.bottom<tr.top||x.top>tr.bottom)};var dd=st?b.getBoundingClientRect():null;if(hit(a)||hit(c)||(dd&&hit(dd))){tb.classList.add('wmtb2');lg.style.top=pb.style.top=b.style.top='24px'}};window.addEventListener('resize',place);window.addEventListener('load',function(){setTimeout(place,300)});setTimeout(place,150);setTimeout(place,1200)}
})();
//]]>
;
//<![CDATA[
(function(){document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('.wmam-t');if(!t)return;e.preventDefault();e.stopImmediatePropagation();var u='/#w-mashour';if(location.pathname=='/'||location.pathname==''){location.hash='#w-mashour'}else{location.href=u}},true)})();
//]]>
;
//<![CDATA[
(function(){
function init(){var lg=document.querySelector('.wmlg');if(!lg||document.getElementById('wmac'))return;
var LS=window.localStorage,P=document.createElement('div');P.id='wmac';document.body.appendChild(P);
var SV={t:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',s:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',b:'<svg viewBox="0 0 24 24"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z"/></svg>',m:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',q:'<svg viewBox="0 0 24 24"><path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/></svg>'};
var defAv=lg.innerHTML;
function st(){var tok=LS.getItem('wm_tok');if(!tok)return null;return{n:LS.getItem('wm_name')||'',u:LS.getItem('wm_avu')||'',e:LS.getItem('wm_av')||'\u{1F4D6}'}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function avh(u){return u.u?'<img src="'+esc(u.u)+'" alt="">':esc(u.e)}
function paint(){var u=st();if(u){lg.classList.add('wmav');lg.innerHTML=avh(u)}else{lg.classList.remove('wmav');lg.innerHTML=defAv}}
function tg(){return{t:document.querySelector('.wmtm'),b:document.querySelector('.bmklist')}}
function build(){var u=st(),T=tg(),h='<div class="u">';
if(u){h+='<span class="av">'+avh(u)+'</span><span class="n">'+esc(u.n||'\u062d\u0633\u0627\u0628\u064a')+'</span><button type="button" class="b" data-a="out">\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062e\u0631\u0648\u062c</button>'}
else{h+='<span class="n">\u0623\u0647\u0644\u064b\u0627 \u0628\u064a\u0643</span><a class="b" href="'+esc(lg.href)+'" target="_blank" rel="noopener">\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644</a>'}
h+='</div><button type="button" class="qn" data-a="q">'+SV.q+'دفتر اقتباساتي</button><div class="g">';
if(T.t)h+='<button type="button" class="i" data-a="t"><span class="c">'+SV.t+'</span>\u0627\u0644\u062b\u064a\u0645</button>';
h+='<button type="button" class="i" data-a="s"><span class="c">'+SV.s+'</span>\u0628\u062d\u062b</button>';
if(T.b)h+='<button type="button" class="i" data-a="b"><span class="c">'+SV.b+'</span>\u0627\u0644\u0645\u062d\u0641\u0648\u0638\u0629</button>';
h+='</div><form class="s" action="/search" method="get"><input name="q" type="search" placeholder="\u0627\u0628\u062d\u062b..."><button type="submit">\u0628\u062d\u062b</button></form>';P.innerHTML=h}
function pos(){var r=lg.getBoundingClientRect(),w=P.offsetWidth,vw=document.documentElement.clientWidth;var l=r.right-w;l=Math.max(12,Math.min(l,vw-w-12));P.style.left=l+'px';P.style.top=(r.bottom+8)+'px'}
function open(){build();P.classList.add('on');pos()}
function close(){P.classList.remove('on')}
lg.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();if(P.classList.contains('on'))close();else open()},true);
P.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a'),T=tg();
if(a=='out'){['wm_cur','wm_tok','wm_uid','wm_rt','wm_exp','wm_name','wm_av','wm_avu'].forEach(function(k){LS.removeItem(k)});location.reload();return}
if(a=='q'){close();if(window.wmQ)window.wmQ.open();return}if(a=='s'){var s=P.querySelector('.s');s.classList.toggle('on');if(s.classList.contains('on')){pos();s.querySelector('input').focus()}return}
close();setTimeout(function(){var x=a=='t'?T.t:a=='b'?T.b:null;if(x)x.click()},60)});
document.addEventListener('click',function(e){if(P.classList.contains('on')&&!P.contains(e.target)&&!lg.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key=='Escape')close()});
window.addEventListener('scroll',function(){if(P.classList.contains('on'))close()},{passive:true});
paint()}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,400)});else setTimeout(init,400);
window.addEventListener('load',function(){setTimeout(init,600)})})();
//]]>
;
//<![CDATA[
(function(){var LS;try{LS=window.localStorage}catch(e){return}
var K='wm_quotes';
function get(){try{return JSON.parse(LS.getItem(K)||'[]')||[]}catch(e){return[]}}
function put(a){try{LS.setItem(K,JSON.stringify(a.slice(0,200)))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function body(){return document.querySelector('.pt-item .post-body')}
function curSel(){var s=window.getSelection();if(!s||!s.rangeCount||s.isCollapsed)return null;var r=s.getRangeAt(0),n=r.commonAncestorContainer,el=n.nodeType==1?n:n.parentElement;if(!el||!el.closest||!el.closest('.pt-item .post-body,.pt-item .wbin,.wk .wbin'))return null;var t=s.toString().replace(/\s+/g,' ').trim();if(t.length<8||t.length>600)return null;return t}
var chip=null,tm=0,pend='';
function mkChip(){if(chip)return chip;chip=document.createElement('button');chip.type='button';chip.className='wmqc';chip.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6"/></svg>\u0627\u062d\u0641\u0638 \u0643\u0627\u0642\u062a\u0628\u0627\u0633';chip.addEventListener('mousedown',function(e){e.preventDefault()});chip.addEventListener('touchstart',function(e){e.preventDefault()},{passive:false});chip.addEventListener('click',function(e){e.preventDefault();save()});document.body.appendChild(chip);return chip}
document.addEventListener('selectionchange',function(){if(!document.querySelector('.pt-item,.wk'))return;clearTimeout(tm);tm=setTimeout(function(){var t=curSel();pend=t||'';if(t){mkChip().classList.add('on');place()}else if(chip)chip.classList.remove('on')},180)});
function place(){if(!chip||!chip.classList.contains('on'))return;try{var s=getSelection();if(!s.rangeCount)return;var rs=s.getRangeAt(0).getClientRects();if(!rs.length)return;var r=rs[rs.length-1],w=chip.offsetWidth||150,h=chip.offsetHeight||38,vw=innerWidth,vh=innerHeight,x=Math.min(Math.max(r.left+r.width/2-w/2,8),vw-w-8),y=r.bottom+36;if(y+h>vh-80){var f=rs[0];y=Math.max(f.top-h-64,70)}chip.style.left=x+'px';chip.style.top=y+'px'}catch(e){}}
addEventListener('scroll',place,{passive:true});
function toast(m,open){var t=document.createElement('div');t.className='wmqt';t.innerHTML='<span>'+m+'</span>'+(open?'<button type="button">\u0627\u0641\u062a\u062d \u0627\u0644\u062f\u0641\u062a\u0631</button>':'');if(open)t.querySelector('button').onclick=function(){t.remove();openN()};document.body.appendChild(t);setTimeout(function(){t.remove()},3200)}
function meta(){var ti=document.querySelector('.pt-item .post-title'),an=document.querySelector('.pt-item .post-author [itemprop="name"]'),au='';try{if(an)au=(window.wmAuth?window.wmAuth(an.textContent).name:an.textContent)||''}catch(e){}if(!au){var sh=document.querySelector('.sthdr');if(sh)au=((sh.innerText||'').split('\n')[0]||'').trim()}return{t:ti?ti.textContent.replace(/\s+/g,' ').trim():document.title,a:String(au).trim(),u:location.pathname}}
function save(){var q=pend||curSel();if(!q)return;var a=get();if(a.some(function(x){return x.q==q&&x.u==location.pathname})){toast('\u0645\u062d\u0641\u0648\u0638\u0629 \u0642\u0628\u0644 \u0643\u062f\u0647',true)}else{var m=meta();a.unshift({q:q,t:m.t,a:m.a,u:m.u,d:Date.now()});put(a);toast('\u0627\u062a\u062d\u0641\u0638 \u0641\u064a \u062f\u0641\u062a\u0631 \u0627\u0644\u0627\u0642\u062a\u0628\u0627\u0633\u0627\u062a',true)}if(chip)chip.classList.remove('on');try{window.getSelection().removeAllRanges()}catch(e){}}
function lines(x,t,w){var ws=t.split(' '),o=[],c='';ws.forEach(function(s){var n=c?c+' '+s:s;if(c&&x.measureText(n).width>w){o.push(c);c=s}else c=n});if(c)o.push(c);return o}
function draw(e){return(document.fonts&&document.fonts.load?document.fonts.load("700 40px Cairo","\u0627").catch(function(){}):Promise.resolve()).then(function(){var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d0b07');g.addColorStop(1,'#070403');x.fillStyle=g;x.fillRect(0,0,W,H);
x.strokeStyle='#b8892e';x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;x.strokeRect(60,60,W-120,H-120);
x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';
x.fillStyle='#e6bb55';x.font="800 46px Cairo, Tahoma, sans-serif";x.fillText('\u0645\u062a\u062d\u0641 \u0627\u0644\u0643\u062a\u0627\u0628\u0629',W/2,170);
x.fillStyle='rgba(230,187,85,.6)';x.fillRect(W/2-90,200,180,3);
x.font="700 150px Georgia, serif";x.fillStyle='rgba(230,187,85,.35)';x.fillText('\u201c',W/2,360);
var sz=58,L;for(;;){x.font='600 '+sz+'px Cairo, Tahoma, sans-serif';L=lines(x,e.q,820);if(L.length*sz*1.75<=640||sz<=34)break;sz-=4}
var lh=sz*1.75,y0=420+(640-L.length*lh)/2+sz;x.fillStyle='#f3e7c9';L.forEach(function(s,i){x.fillText(s,W/2,y0+i*lh)});
x.fillStyle='#e6bb55';x.font="700 42px Cairo, Tahoma, sans-serif";x.fillText('\u00ab'+e.t+'\u00bb',W/2,1120);
if(e.a){x.fillStyle='#d9c9a0';x.font="600 34px Cairo, Tahoma, sans-serif";x.fillText(e.a,W/2,1180)}
x.fillStyle='#8a7a55';x.font="600 28px Cairo, Tahoma, sans-serif";x.fillText('museumofstories.blogspot.com',W/2,1262);
return new Promise(function(r){c.toBlob(r,'image/png')})})}
function share(e,btn){var o=btn.textContent;btn.textContent='...';draw(e).then(function(b){btn.textContent=o;if(!b)return;var f=new File([b],'museum-quote.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'\u0645\u062a\u062d\u0641 \u0627\u0644\u0643\u062a\u0627\u0628\u0629'}).catch(function(){});else{var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='museum-quote.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}}).catch(function(){btn.textContent=o})}
var ov=null;
function render(){var a=get(),l=ov.querySelector('.l');if(!a.length){l.innerHTML='<div class="z">\u0644\u0633\u0647 \u0645\u0641\u064a\u0634 \u0627\u0642\u062a\u0628\u0627\u0633\u0627\u062a.<br>\u062d\u062f\u0651\u062f \u062c\u0645\u0644\u0629 \u062c\u0648\u0647 \u0623\u064a \u0642\u0635\u0629 \u0648\u0627\u0636\u063a\u0637 \u00ab\u0627\u062d\u0641\u0638 \u0643\u0627\u0642\u062a\u0628\u0627\u0633\u00bb.</div>';return}
l.innerHTML=a.map(function(e,i){return '<div class="e" data-i="'+i+'"><p class="q">\u00ab'+esc(e.q)+'\u00bb</p><p class="s"><a href="'+esc(e.u)+'">'+esc(e.t)+'</a>'+(e.a?' \u00b7 '+esc(e.a):'')+'</p><div class="a"><button type="button" class="p" data-k="s">\u0634\u0627\u0631\u0643 \u0643\u0627\u0631\u062a</button><button type="button" data-k="c">\u0646\u0633\u062e</button><button type="button" data-k="d">\u062d\u0630\u0641</button></div></div>'}).join('')}
function openN(){if(!ov){ov=document.createElement('div');ov.id='wmqn';ov.innerHTML='<div class="h"><b>\u062f\u0641\u062a\u0631 \u0627\u0644\u0627\u0642\u062a\u0628\u0627\u0633\u0627\u062a</b><button type="button" aria-label="\u0625\u063a\u0644\u0627\u0642">\u00d7</button></div><div class="l"></div>';document.body.appendChild(ov);ov.querySelector('.h button').onclick=function(){ov.classList.remove('on')};ov.addEventListener('click',function(ev){var b=ev.target.closest('button[data-k]');if(!b)return;var d=b.closest('.e'),i=+d.getAttribute('data-i'),a=get(),e=a[i];if(!e)return;var k=b.getAttribute('data-k');if(k=='d'){a.splice(i,1);put(a);render()}else if(k=='c'){var tx='\u00ab'+e.q+'\u00bb \u2014 '+e.t+(e.a?' \u00b7 '+e.a:'')+'\n'+location.origin+e.u;try{navigator.clipboard.writeText(tx);b.textContent='\u0627\u062a\u0646\u0633\u062e'}catch(x){}}else share(e,b)});document.addEventListener('keydown',function(ev){if(ev.key=='Escape')ov.classList.remove('on')})}render();ov.classList.add('on')}
window.wmQ={open:openN}})();
//]]>
;
//<![CDATA[
(function(){var n=0;function mv(){var w=document.getElementById('wbwrap');if(!w)return false;var pg=w.querySelector('.wbpg');if(!pg)return false;var fm=w.querySelector('.wbctl .wbfm'),fp=w.querySelector('.wbctl .wbfp');if(fm)pg.appendChild(fm);if(fp)pg.appendChild(fp);return !!pg.querySelector('.wbfp')}
(function t(){mv();if(++n<60)setTimeout(t,500)})()})();
//]]>
;
//<![CDATA[
(function(){
var SB='https://injjthjpfjevnlrmezsg.supabase.co/rest/v1',KEY='sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q';
var SEAL='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5"/><ellipse cx="12" cy="8.6" rx="2.7" ry="3.3"/><path d="M12 11.9V19M8.4 14.2h7.2"/></svg>';
var EYE='<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>';
var OPS=[['lang_inconsistent','اللغة مش متناسقة'],['lang_improve','اللغة محتاجة تطوير'],['idea_unclear','الفكرة مش واضحة'],['too_long','طويل أو ممل'],['spelling','فيه أخطاء إملائية'],['style_dull','الأسلوب مش مشوّق'],['weak_plot','البناء أو الحبكة ضعيفين']].map(function(o){return [o[0],o[1],'critic']}).concat([['lang_beautiful','لغة جميلة','praise'],['idea_creative','فكرة مبدعة','praise'],['style_engaging','أسلوب مشوّق','praise'],['plot_strong','حبكة قوية','praise'],['made_cry','أبكاني','praise'],['made_laugh','أضحكني','praise'],['keep_going','كمّل يا مبدع','praise']]);
function opRows(){var c='',p='';OPS.forEach(function(o){var b='<button type="button" data-k="'+o[0]+'">'+o[1]+'</button>';if(o[2]=='praise')p+=b;else c+=b});return '<div class="wmx-r">'+c+'</div><div class="wmx-r wmx-pr">'+p+'</div>'}
try{fetch(SB+'/opinion_types?select=key,label,kind&order=sort',{headers:{apikey:KEY}}).then(function(r){return r.json()}).then(function(a){if(Array.isArray(a)&&a.length>3)OPS=a.map(function(o){return [o.key,o.label,o.kind]})}).catch(function(){})}catch(e){}
function ar(n){try{return Number(n||0).toLocaleString('ar-EG')}catch(e){return ''+n}}
function vid(){var v='';try{v=localStorage.getItem('wm_vid')||''}catch(e){}if(!/^[A-Za-z0-9_-]{16,64}$/.test(v)){v='';var c='abcdefghijklmnopqrstuvwxyz0123456789';for(var i=0;i<28;i++)v+=c.charAt(Math.floor(Math.random()*c.length));try{localStorage.setItem('wm_vid',v)}catch(e){}}return v}
function wkey(){var hk=/^#k-([A-Za-z0-9_-]{1,40})$/.exec(location.hash||'');if(hk&&document.querySelector('.wk #wbwrap'))return 's'+hk[1];var a=document.querySelector('a[href*="/search/label/wmid-"]');if(a){var m=a.href.match(/wmid-(\d+)/);if(m)return 's'+m[1]}var p=location.pathname.match(/^\/(\d{4}\/\d{2}\/[A-Za-z0-9._-]{1,80})\.html$/);return p?'b:'+p[1]:null}
function utok(){var t='',e=0;try{t=localStorage.getItem('wm_tok')||'';e=+localStorage.getItem('wm_exp')||0}catch(x){}if(!t)return '';if(e&&(e<1e12?e*1000:e)<Date.now())return '';return t}
function rpc(n,b,tk){return fetch(SB+'/rpc/'+n,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+(tk||KEY),'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.text().then(function(x){if(!x)return null;try{return JSON.parse(x)}catch(e){return null}})})}
var n=0;
function lay(){var w=document.getElementById('wbwrap'),wb=w&&w.querySelector('.wb'),ctl=w&&w.querySelector('.wbctl'),soc=document.querySelector('.wmsoc');
if(w&&!soc&&w.closest('.wk')){soc=document.createElement('section');soc.className='wmsoc';w.parentNode.insertBefore(soc,w.nextSibling)}
if(!w||!wb||!ctl||!soc)return false;
if(!w.querySelector('.wbtop')){var fm=w.querySelector('.wbfm'),fp=w.querySelector('.wbfp'),g=w.querySelector('.wbgo2');if(!fm||!fp)return false;
var t=document.createElement('div');t.className='wbtop';t.appendChild(fp);['.wbpv','.wbcnt','.wbnx'].forEach(function(s){var e=w.querySelector(s);if(e)t.appendChild(e)});t.appendChild(fm);if(g)w.insertBefore(g,wb);w.insertBefore(t,wb);
w.parentNode.insertBefore(soc,w.nextSibling);w.parentNode.insertBefore(ctl,soc.nextSibling);
if(window.ResizeObserver){new ResizeObserver(function(){if(wb.offsetWidth>0)document.documentElement.style.setProperty('--wbw',wb.offsetWidth+'px')}).observe(wb)}
document.documentElement.style.setProperty('--wbw',wb.offsetWidth+'px');}
var cv=w.querySelector('.wbcover');if(cv&&!cv.querySelector('img')&&!cv.querySelector('.wbcf')){var ti=w.querySelector('.wbrh'),au=document.querySelector('.sthdr .stn'),f=document.createElement('div');f.className='wbcf';var s1=document.createElement('small');s1.textContent='متحف الكتابة';var h2=document.createElement('h2');h2.textContent=ti?ti.textContent:document.title;var s2=document.createElement('span');s2.textContent=au?au.textContent:'';f.appendChild(s1);f.appendChild(h2);f.appendChild(s2);cv.insertBefore(f,cv.firstChild)}
return true}
function stats(){var soc=document.querySelector('.wmsoc'),k=wkey();if(!soc||!k||soc.querySelector('.wmx'))return !!soc;
var V=vid(),x=document.createElement('div');x.className='wmx';
x.innerHTML='<button type="button" class="wmx-s" aria-label="حلوة">'+SEAL+'<span>حلوة</span><b>٠</b></button><button type="button" class="wmx-o">رأيك</button><button type="button" class="wmx-q" aria-label="دفتر الاقتباسات"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>اقتباس</button><button type="button" class="wmx-rc" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg><span>رشّحها</span><b></b></button><div class="wmx-sr"><span class="wmx-sv" role="radiogroup" aria-label="تقييم من ١ لـ ٥">'+[1,2,3,4,5].map(function(n){return '<button type="button" role="radio" aria-checked="false" aria-label="'+ar(n)+' من ٥" data-n="'+n+'"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg></button>'}).join('')+'</span><span class="wmx-sl">بدون تقييمات</span></div><div class="wmx-sm"></div><div class="wmx-p"></div>';
soc.insertBefore(x,soc.firstChild);window.__wmxs=window.__wmxs||0;if(window.MutationObserver){new MutationObserver(function(){var s=document.querySelector('.wmsoc');if(s&&x.parentNode!==s)s.insertBefore(x,s.firstChild)}).observe(soc.parentNode||document.body,{childList:true,subtree:true})}
var sb=x.querySelector('.wmx-s'),sn=sb.querySelector('b'),vv=(function(){var w=document.getElementById('wbwrap'),rt=document.querySelector('.rt'),m=document.createElement('div'),rtx=(rt&&!rt.querySelector('a')&&rt.textContent.trim())||'';if(!rtx){var bi=document.querySelector('.wbin'),wc=bi?(bi.textContent||'').trim().split(/\s+/).length:0;if(wc>20)rtx=ar(Math.max(1,Math.round(wc/180)))+' دقيقة قراءة'}m.className='wmmeta';m.innerHTML=(rtx?'<span>⏱ '+rtx+'</span>':'')+'<span class="wmm-v">'+EYE+'<i>٠</i> مشاهدة</span>';if(w)w.insertBefore(m,w.firstChild);else soc.parentNode.insertBefore(m,soc);return m.querySelector('i')})(),pn=x.querySelector('.wmx-p'),ob=x.querySelector('.wmx-o');
var cnt=0,liked=false,mine={};
var sr=x.querySelector('.wmx-sr'),sl=sr.querySelector('.wmx-sl'),sbt=sr.querySelectorAll('.wmx-sv button'),rcb=x.querySelector('.wmx-rc'),sm=x.querySelector('.wmx-sm'),SO={ratings_count:0,rating_avg:null,my_stars:null,recs:0,recommended:false};
function paintS(){var my=+SO.my_stars||0,av=Math.round(+SO.rating_avg||0),sh=my||av;for(var i=0;i<sbt.length;i++){var on=i<sh;sbt[i].classList.toggle('on',on);sbt[i].classList.toggle('mine',!!my&&on);sbt[i].setAttribute('aria-checked',my===i+1?'true':'false')}var n=+SO.ratings_count||0;sl.textContent=n>0?(+SO.rating_avg).toFixed(1).replace(/\d/g,function(d){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[d]}).replace('.','\u066b')+' من ٥ \u00b7 '+ar(n)+(n==1?' تقييم':' تقييمات')+(my?' \u00b7 تقييمك '+ar(my):''):'بدون تقييمات';var rc=+SO.recs||0;rcb.classList.toggle('on',!!SO.recommended);rcb.setAttribute('aria-pressed',SO.recommended?'true':'false');rcb.querySelector('span').textContent=SO.recommended?'رشّحتها':'رشّحها';rcb.querySelector('b').textContent=rc>0?ar(rc):''}
function loadS(){return rpc('work_social',{p_keys:[k]},utok()).then(function(a){var s=Array.isArray(a)&&a[0];if(s){SO=s;paintS()}}).catch(function(){})}
function needLogin(txt){var lg=document.querySelector('.wmlg');sm.innerHTML=txt+' '+(lg?'<a href="'+lg.href+'" target="_blank" rel="noopener">تسجيل الدخول</a>':'')}
sr.onclick=function(e){var b=e.target.closest&&e.target.closest('button[data-n]');if(!b)return;var tk=utok();if(!tk){needLogin('سجّل دخولك الأول عشان تقيّم.');return}sm.textContent='';var n=+b.getAttribute('data-n'),old=SO,nn=(+SO.my_stars===n)?0:n;SO=Object.assign({},SO,{my_stars:nn||null});paintS();rpc('work_rate',{p_key:k,p_stars:nn},tk).then(function(j){if(j&&(j.code||j.message)){SO=old;paintS();sm.textContent='تعذّر حفظ التقييم، جرّب تسجّل دخول تاني.';return}return loadS()}).catch(function(){SO=old;paintS()})};
rcb.onclick=function(){var tk=utok();if(!tk){needLogin('سجّل دخولك الأول عشان ترشّحها.');return}sm.textContent='';var old=SO,on=!SO.recommended;SO=Object.assign({},SO,{recommended:on,recs:Math.max(0,(+SO.recs||0)+(on?1:-1))});paintS();rpc('work_recommend',{p_key:k,p_on:on},tk).then(function(j){if(j&&(j.code||j.message)){SO=old;paintS();sm.textContent='تعذّر حفظ الترشيح، جرّب تسجّل دخول تاني.';return}return loadS()}).catch(function(){SO=old;paintS()})};
function paint(){sb.classList.toggle('on',liked);sn.textContent=ar(cnt)}
pn.innerHTML=opRows()+'<small>تقدر تختار أكتر من رأي وتلغيه وقت ما تحب. الرأي بيتسجّل باسمك.</small><small class="wmx-m"></small>';
ob.onclick=function(){pn.classList.toggle('open')};x.querySelector('.wmx-q').onclick=function(){if(window.wmQ)window.wmQ.open()};
sb.onclick=function(){liked=!liked;cnt=Math.max(0,cnt+(liked?1:-1));paint();rpc('work_like',{p_key:k,p_vid:V,p_on:liked}).catch(function(){})};
pn.onclick=function(e){var b=e.target.closest&&e.target.closest('button[data-k]');if(!b)return;var tk=utok(),mm=pn.querySelector('.wmx-m');if(!tk){var lg=document.querySelector('.wmlg');mm.innerHTML='سجّل دخولك الأول عشان تبدي رأيك ويظهر اسمك. '+(lg?'<a href="'+lg.href+'" target="_blank" rel="noopener">تسجيل الدخول</a>':'');return}mm.textContent='';var r=b.getAttribute('data-k'),on=!mine[r];mine[r]=on;b.classList.toggle('on',on);rpc('work_opinion',{p_key:k,p_vid:V,p_reason:r,p_on:on},tk).then(function(j){if(j&&(j.code||j.message)){mine[r]=!on;b.classList.toggle('on',!on);mm.textContent='تعذّر حفظ الرأي، جرّب تسجّل دخول تاني.'}}).catch(function(){})};
rpc('work_view',{p_key:k,p_vid:V}).catch(function(){}).then(function(){return rpc('work_stats',{p_keys:[k],p_vid:V},utok())}).then(function(a){var s=a&&a[0];if(!s)return;cnt=s.likes||0;liked=!!s.liked;vv.textContent=ar(s.views);paint();(s.my_opinions||[]).forEach(function(r){mine[r]=true;var b=pn.querySelector('[data-k="'+r+'"]');if(b)b.classList.add('on')})}).catch(function(){}).then(loadS);
var tk0=utok();if(tk0)rpc('work_feedback',{p_keys:[k]},tk0).then(function(rows){if(!Array.isArray(rows)||!rows.length)return;var lab={};OPS.forEach(function(o){lab[o[0]]=o[1]});var f=document.createElement('div');f.className='wmx-f';var h=document.createElement('b');h.textContent='آراء القرّاء (ليك أنت بس)';f.appendChild(h);rows.forEach(function(r){var d=document.createElement('div');var nm=Array.isArray(r.names)?r.names.join('، '):(r.names||'');d.textContent=(lab[r.reason]||r.reason)+' ('+ar(r.n)+')'+(nm?': '+nm:'');f.appendChild(d)});x.appendChild(f)}).catch(function(){});
return true}
function run(){if(!document.getElementById('wbwrap'))return;try{lay()}catch(e){window.__wmxe='lay '+e.message}try{stats()}catch(e){window.__wmxe='st '+e.message}}
var tt;if(window.MutationObserver)new MutationObserver(function(){clearTimeout(tt);tt=setTimeout(run,200)}).observe(document.body,{childList:true,subtree:true});run();setTimeout(run,800);
})();
//]]>
;
//<![CDATA[
(function(){var s=document.createElement('style');s.id='wmdcss';s.textContent="\n#wmd{--g:var(--lime,#e6bb55);width:100%;max-width:760px;margin:0 auto;padding:0 12px 90px;color:var(--txt,#f6ead2);font-family:'Cairo',sans-serif;line-height:1.7;text-align:right}\n#wmd *{box-sizing:border-box}\n#wmd a{color:inherit;text-decoration:none}\n#wmd .dm-bar{position:sticky;top:0;z-index:30;display:flex;gap:8px;align-items:center;padding:8px 2px;background:var(--card,#17110a);border:1px solid var(--line,#4f3b1c);border-radius:999px;margin-top:6px;padding:6px 8px}\n#wmd .dm-bar input{flex:1;min-width:0;background:var(--card,#17110a);border:1px solid var(--line,#4f3b1c);color:inherit;border-radius:999px;padding:8px 14px;font:600 14px 'Cairo',sans-serif}\n#wmd .dm-ib{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--g);background:var(--card,#17110a);color:var(--g);font-size:18px;cursor:pointer}\n#wmd .dm-hero{margin:14px 0;border:1px solid var(--g);border-radius:20px;padding:30px 18px;text-align:center;background:radial-gradient(circle at 50% 0,rgba(230,187,85,.22),transparent 65%),var(--card,#17110a);position:relative;overflow:hidden}\n#wmd .dm-hero h1{margin:0 0 6px;font:900 28px 'Cairo',sans-serif;color:var(--g)}\n#wmd .dm-hero p{margin:0 0 18px;color:var(--mut,#bda985);font-weight:600}\n#wmd .dm-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}\n#wmd .dm-b{display:inline-block;border:1px solid var(--g);color:var(--g);border-radius:999px;padding:10px 22px;font:800 14px 'Cairo',sans-serif;background:transparent;cursor:pointer}\n#wmd .dm-b.p{background:var(--g);color:#1a1206}\n#wmd .dm-sep{height:14px;margin:20px 0 10px;background:linear-gradient(90deg,transparent,var(--g) 44%,transparent 44%,transparent 56%,var(--g) 56%,transparent) center/100% 1px no-repeat;position:relative;opacity:.9}\n#wmd .dm-sep:after{content:'𓂀';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:0 10px;color:var(--g);font-size:14px}\n#wmd h2{margin:0 0 10px;font:800 19px 'Cairo',sans-serif;color:var(--g)}\n#wmd .dm-cnt{display:flex;gap:8px}\n#wmd .dm-cnt div{flex:1;text-align:center;border:1px solid var(--line,#4f3b1c);background:var(--card,#17110a);border-radius:14px;padding:8px 4px}\n#wmd .dm-cnt b{display:block;font:900 22px 'Cairo',sans-serif;color:var(--g)}\n#wmd .dm-cnt span{font-size:12px;color:var(--mut,#bda985)}\n#wmd .dm-q{border:1px solid var(--line,#4f3b1c);border-radius:18px;padding:22px 18px;background:var(--card,#17110a);text-align:center}\n#wmd .dm-q blockquote{margin:0 0 10px;font:700 22px/1.9 'Cairo',sans-serif}\n#wmd .dm-q small{display:block;color:var(--mut,#bda985);margin-bottom:12px}\n#wmd .dm-cont{display:flex;gap:12px;align-items:center;border:1px solid var(--line,#4f3b1c);background:var(--card,#17110a);border-radius:16px;padding:10px}\n#wmd .dm-cont .cv{width:64px;flex:none}\n#wmd .dm-cont .tx{flex:1;min-width:0}\n#wmd .dm-pg{height:6px;border-radius:9px;background:var(--line,#4f3b1c);margin-top:6px;overflow:hidden}\n#wmd .dm-pg i{display:block;height:100%;background:var(--g)}\n#wmd .cv{aspect-ratio:2/3;border-radius:10px;overflow:hidden;position:relative;background:#21180e;box-shadow:0 8px 22px rgba(230,187,85,.18),0 0 0 1px rgba(230,187,85,.35);transition:transform .25s}\n#wmd .cv img{width:100%;height:100%;object-fit:cover;display:block}\n#wmd .cv.f{display:flex;align-items:center;justify-content:center;padding:10px;text-align:center;font:800 14px/1.5 'Cairo',sans-serif;color:var(--g);background:linear-gradient(160deg,hsl(var(--h,30) 45% 14%),#0a0705)}\n#wmd a:active .cv,#wmd .cd:hover .cv{transform:translateY(-3px)}\n#wmd .dm-day{display:flex;gap:14px;border:1px solid var(--g);border-radius:20px;padding:14px;background:var(--card,#17110a)}\n#wmd .dm-day .cv{width:46%;flex:none}\n#wmd .dm-day .tx{flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px}\n#wmd .dm-day h3{margin:0;font:900 20px/1.4 'Cairo',sans-serif}\n#wmd .dm-day p{margin:0;color:var(--mut,#bda985);font-size:14px}\n#wmd .row{display:flex;gap:12px;overflow-x:auto;padding:4px 2px 12px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:none}\n#wmd .row::-webkit-scrollbar,#wmd .dm-wr::-webkit-scrollbar{display:none}\n#wmd .row .cd{flex:none;width:112px;scroll-snap-align:start}\n#wmd #dmRr.row{display:grid;grid-template-columns:repeat(3,1fr);overflow:visible}\n#wmd.dgr .row{display:grid;grid-template-columns:repeat(3,1fr);overflow:visible}\n#wmd.dgr .row .cd{width:auto}\n#wmd .cd .t{font:700 13px/1.4 'Cairo',sans-serif;margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#wmd .cd .a{font-size:11px;color:var(--mut,#bda985)}\n#wmd .dm-wr{display:flex;gap:14px;overflow-x:auto;padding-bottom:10px}\n#wmd .dm-wr a{flex:none;width:84px;text-align:center}\n#wmd .dm-wr img,#wmd .av{width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid var(--g);display:block;margin:0 auto 4px;background:var(--card2,#21180e);font-size:28px;line-height:64px;text-align:center}\n#wmd .dm-wr span{font:700 12px/1.3 'Cairo',sans-serif;display:block}\n#wmd .dm-wr small{font-size:11px;color:var(--mut,#bda985)}\n#wmd .chips{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}\n#wmd .chips button{border:1px solid var(--line,#4f3b1c);background:var(--card,#17110a);color:inherit;border-radius:999px;padding:6px 14px;font:700 13px 'Cairo',sans-serif;cursor:pointer}\n#wmd .chips button.on{border-color:var(--g);color:var(--g)}\n#wmd .dm-pub{display:block;text-align:center;margin:24px 0;padding:16px;border-radius:18px;background:linear-gradient(135deg,var(--g),#b8871f);color:#1a1206!important;font:900 18px 'Cairo',sans-serif;box-shadow:0 8px 26px rgba(230,187,85,.3)}\n#wmd .dm-sr{display:none;width:100%;clear:both;float:none;position:relative;z-index:1}\n#wmd.dsr .dm-sr{display:block}\n#wmd.dsr .dm-main{display:none}\n#wmd .ah{border-radius:20px;overflow:hidden;border:1px solid var(--g);background:var(--card,#17110a);margin-bottom:16px}\n#wmd .ah .cvr{height:130px;background:linear-gradient(135deg,#3b2a10,#0a0705);background-size:cover;background-position:center}\n#wmd .ah .in{padding:0 16px 16px;text-align:center;margin-top:-44px}\n#wmd .ah .in img,#wmd .ah .in .av{width:88px;height:88px;border-radius:50%;border:3px solid var(--g);object-fit:cover;margin:0 auto 6px;display:block;background:var(--card2,#21180e);line-height:82px;font-size:36px;text-align:center}\n#wmd .ah h2{font-size:22px;margin:0}\n#wmd .ah p{margin:4px 0 10px;color:var(--mut,#bda985);font-size:14px}\n#wmd .em{color:var(--mut,#bda985);text-align:center;padding:20px}\nbody:not(.wm-prof) .showc,body:not(.wm-prof) .ctas{display:none!important}\n#wmd{padding-top:6px}\n#wmd .wfeed{display:flex;flex-direction:column;gap:14px;margin-bottom:8px}\n#wmd .fc{border:1px solid var(--line,#4f3b1c);border-radius:18px;background:var(--card,#17110a);padding:14px}\n#wmd .fc .fh{display:flex;gap:10px;align-items:center}\n#wmd .fc .fh img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid var(--g);flex:none}\n#wmd .fc .fan{font-weight:800;color:var(--g)}\n#wmd .fc .fh small{display:block;color:var(--mut,#bda985);font-size:12px}\n#wmd .fc .ft{display:block;font:800 18px 'Cairo',sans-serif;margin:8px 0 4px}\n#wmd .fc .fx{color:var(--mut,#bda985);font-size:14px;margin-bottom:10px}\n#wmd .fc .fcv{width:100%;border-radius:12px;display:block;margin-bottom:10px}\n#wmd .fc .fa{display:flex;gap:10px;align-items:center;flex-wrap:wrap}\n#wmd .fc .btn{display:inline-block;border:1px solid var(--g);color:var(--g);border-radius:999px;padding:8px 22px;font:800 13px 'Cairo',sans-serif;background:transparent}\n#wmd .fc .btn.p{background:var(--g);color:#1a1206}\n#wmd .fc .stl{font-size:13px;color:var(--mut,#bda985)}\n";document.head.appendChild(s)})();
window.wmHome=function(){var TPL="<div class=\"dm-bar\"><button class=\"dm-ib\" id=\"dmS\" aria-label=\"بحث\">⌕</button><input id=\"dmQ\" type=\"search\" placeholder=\"ابحث عن عمل أو كاتب...\"><button class=\"dm-ib\" id=\"dmR\" aria-label=\"اقرأ أي حاجة\">🎲</button><button class=\"dm-ib\" id=\"dmG\" aria-label=\"وضع المكتبة\">▦</button></div>\n<div id=\"dmAuth\"></div>\n<div class=\"dm-sr\" id=\"dmSrch\"><div class=\"chips\" id=\"dmF\"></div><div class=\"row\" id=\"dmRr\"></div></div><div class=\"dm-main\" id=\"dmM\"><div class=\"dsk\"></div><div class=\"dsk\"></div></div>";

var R=document.getElementById('wmd');if(!R)return;R.innerHTML=TPL;var SB='https://injjthjpfjevnlrmezsg.supabase.co',KEY='sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q',ALL=(window.__wA=window.__wA||[]),PROF=(window.__wP=window.__wP||{}),STATS=(window.__wS=window.__wS||{});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
var KN={story:'قصص',novella:'روايات',diwan:'دواوين',poem:'قصائد',article:'مقالات وخواطر',reflection:'مقالات وخواطر',text:'نصوص'};
function H(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function cov(it){return it.cover?'<div class="cv"><img loading="lazy" alt="" src="'+esc(it.cover)+'"></div>':'<div class="cv f" style="--h:'+(20+H(it.title)%40)+'"><span>'+esc(it.title)+'</span></div>'}
function card(it){return'<a class="cd" href="'+esc(it.url)+'" data-k="'+esc(it.key)+'">'+cov(it)+'<div class="t">'+esc(it.title)+'</div><div class="a">'+esc(it.author)+'</div></a>'}
function row(a){return'<div class="row">'+a.map(card).join('')+'</div>'}
var TYPN={story:'قصة',flash:'قصة قصيرة جدًا',novella:'نوفيلا',novel:'رواية',shortnovel:'رواية قصيرة',diwan:'ديوان',poem:'قصيدة',article:'مقالة',reflection:'خاطرة',text:'نص',blog:'تدوينة',diary:'يوميات',memoir:'مذكرات',letter:'رسالة',play:'مسرحية',critique:'نقد أدبي',maqama:'مقامة',tale:'حكاية شعبية',myth:'أسطورة'};
function typL(x){return TYPN[x.typ]||x.kind||'عمل'}
var LIBTYPS=['story','flash','novella','novel','shortnovel'];
function isLib(x){return LIBTYPS.indexOf(x.typ)>-1}
var CMTS=(window.__wC=window.__wC||{});
function fcard(x){var ex=clean(x.text);ex=ex.length>230?ex.slice(0,230)+'…':ex;var au=x.author||'متحف الكتابة';
 var av=x.avatar?'<img loading="lazy" alt="" src="'+esc(x.avatar)+'">':'<img loading="lazy" alt="" src="https://museum-of-stories-audio.github.io/museum/seal.webp">';
 var dt=(x.date||'').slice(0,10);var st=STATS[x.key]||{};var cm=CMTS[x.key]||0;
 return '<article class="fc"><div class="fh">'+av+'<div>'+(x.uid&&x.uid!='blog'?'<a class="fan" href="#a-'+esc(x.uid)+'">'+esc(au)+'</a>':'<span class="fan">'+esc(au)+'</span>')+'<small>'+dt+' · '+esc(typL(x))+' · '+ar(mins(x))+' د</small></div></div><a class="ft" href="'+esc(x.url)+'">'+esc(x.title)+'</a>'+(ex?'<div class="fx">'+esc(ex)+'</div>':'')+((x.cover&&x.cover.indexOf('/museum-covers/')===-1)?'<a href="'+esc(x.url)+'"><img class="fcv" loading="lazy" alt="" src="'+esc(x.cover)+'"></a>':'')+'<div class="fa"><a class="btn p" href="'+esc(x.url)+'">اقرأ</a><span class="stl">♥ '+ar(st.likes||0)+'</span><span class="stl">💬 '+ar(cm)+'</span><span class="stl">👁 '+ar(st.views||0)+'</span></div></article>'}
function clean(t){return String(t||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;|\s+/g,' ').trim()}
function mins(it){return Math.max(1,Math.round(clean(it.text).split(' ').length/180))}
function get(u){return fetch(u).then(function(r){return r.json()})}
function tf(u,o){return new Promise(function(res,rej){var tm=setTimeout(function(){rej(0)},14000);fetch(u,o).then(function(r){clearTimeout(tm);res(r)},function(e){clearTimeout(tm);rej(e)})})}
function load(force){
 var c=null;try{c=JSON.parse(sessionStorage.getItem('wmd5')||'null')}catch(e){}
 if(!force&&c&&Date.now()-c.t<600000)return Promise.resolve(c.d);
 var hd={apikey:KEY,Authorization:'Bearer '+KEY};
 return Promise.all([
  tf(SB+'/rest/v1/published_works?select=id,title,kind,excerpt,cover_url,user_id,author_name,author_avatar_url,published_at&order=published_at.desc&limit=100',{headers:hd}).then(function(r){return r.json()}).catch(function(){return []}),
  tf(SB+'/rest/v1/profiles?select=user_id,display_name,bio,avatar_url,cover_url&limit=100',{headers:hd}).then(function(r){return r.json()}).catch(function(){return []}),
  tf('/feeds/posts/summary?alt=json&max-results=150').then(function(r){return r.json()}).catch(function(){return {feed:{}}})
 ]).then(function(a){var d={w:a[0],p:a[1],f:a[2]};if(!(d.w&&d.w.length)&&!((d.f.feed&&d.f.feed.entry)||[]).length)throw 0;try{sessionStorage.setItem('wmd5',JSON.stringify({t:Date.now(),d:d}))}catch(e){}return d})
}
function build(d){
 (d.p||[]).forEach(function(p){PROF[p.user_id]=p});
 (d.w||[]).forEach(function(w){var k=KN[w.kind]?w.kind:'text';ALL.push({key:'s'+w.id,title:w.title,kind:KN[k],typ:w.kind,author:w.author_name,uid:w.user_id,cover:w.cover_url,text:w.excerpt,url:'/#k-'+w.id,date:w.published_at,avatar:w.author_avatar_url})});
 var E=(d.f.feed&&d.f.feed.entry)||[];
 E.forEach(function(e){var cats=(e.category||[]).map(function(c){return c.term});if(cats.indexOf('wmapp')>-1)return;if(cats.some(function(c){return c.indexOf('wmk-')==0||c.indexOf('wmid-')==0}))return;
  var u=(e.link.filter(function(l){return l.rel=='alternate'})[0]||{}).href||'';var m=u.match(/\/(\d{4}\/\d{2}\/[^\/]+)\.html/);
  var typ=cats.indexOf('نصوص')>-1?'text':cats.indexOf('خواطر')>-1?'reflection':cats.indexOf('شعر')>-1?'poem':cats.indexOf('مقالات')>-1?'article':cats.indexOf('روايات قصيرة')>-1||cats.indexOf('نوفيلات')>-1?'novella':'story';
  var kind={story:'قصص',novella:'روايات',poem:'قصائد',diwan:'دواوين',article:'مقالات وخواطر',reflection:'مقالات وخواطر',text:'نصوص',blog:'مقالات وخواطر',diary:'مقالات وخواطر'}[typ]||'نصوص';
  var th=e['media$thumbnail']&&e['media$thumbnail'].url;if(th)th=th.replace(/\/s\d+(-c)?\//,'/s400/');
  ALL.push({key:m?'b:'+m[1]:u,title:e.title.$t,kind:kind,typ:typ,author:e.author[0].name.$t,uid:'blog',cover:th||'',text:(e.summary&&e.summary.$t)||'',url:u,date:e.published.$t,series:cats[0]})});
 ALL.sort(function(a,b){return new Date(b.date)-new Date(a.date)});
}
function stats(){var keys=ALL.map(function(x){return x.key}).filter(function(k){return k.charAt(0)=='s'||k.slice(0,2)=='b:'});
 var vid='';try{vid=localStorage.getItem('wm_vid')||''}catch(e){}
 try{fetch(SB+'/rest/v1/comments?select=post_id&limit=1000',{headers:{apikey:KEY}}).then(function(r){return r.json()}).then(function(a){(a||[]).forEach(function(c){var m=/^st-(\d+)$/.exec(c.post_id||'');if(m)CMTS['s'+m[1]]=(CMTS['s'+m[1]]||0)+1})}).catch(function(){})}catch(e){}
 return fetch(SB+'/rest/v1/rpc/work_stats',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_keys:keys,p_vid:vid||'demo'})}).then(function(r){return r.json()}).then(function(a){(a||[]).forEach(function(s){STATS[s.work_key]=s})}).catch(function(){})}
function by(k){return ALL.filter(function(x){return x.kind==k})}
function day(a){var d=new Date();return a[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%a.length]}
function firstLine(it){var t=clean(it.text).replace(/^\S+\s/,'');var m=t.match(/[^.،؟!؟…]{30,140}[.،؟!…]?/);return m?m[0].trim():t.slice(0,120)}
function quoteOf(it){var t=clean(it.text);var s=t.split(/[.؟!…]\s*/).filter(function(x){return x.length>35&&x.length<170});return s.length?s[0]:t.slice(0,140)}
function shareImg(q,by){var c=document.createElement('canvas');c.width=1080;c.height=1080;var x=c.getContext('2d');x.fillStyle='#0a0705';x.fillRect(0,0,1080,1080);x.strokeStyle='#e6bb55';x.lineWidth=6;x.strokeRect(40,40,1000,1000);x.fillStyle='#e6bb55';x.textAlign='center';x.direction='rtl';x.font='bold 56px Cairo,sans-serif';x.fillText('متحف الكتابة',540,150);
 x.fillStyle='#f6ead2';x.font='bold 54px Cairo,sans-serif';var w=q.split(' '),ln='',L=[];w.forEach(function(t){var tt=ln?ln+' '+t:t;if(x.measureText(tt).width>820){if(ln)L.push(ln);ln=t}else ln=tt});if(ln)L.push(ln);var bw=String(by||'').split(' '),bl='',BL=[];x.font='34px Cairo,sans-serif';bw.forEach(function(t){var tt=bl?bl+' '+t:t;if(x.measureText(tt).width>880){if(bl)BL.push(bl);bl=t}else bl=tt});if(bl)BL.push(bl);BL=BL.slice(0,2);var LH=84,CY=593,QA=0,QD=0,BD=0;x.font='bold 54px Cairo,sans-serif';L.forEach(function(l){var m=x.measureText(l);QA=Math.max(QA,m.actualBoundingBoxAscent||0);QD=Math.max(QD,m.actualBoundingBoxDescent||0)});if(BL.length){x.font='34px Cairo,sans-serif';BL.forEach(function(l){var m=x.measureText(l);BD=Math.max(BD,m.actualBoundingBoxDescent||0)})}var top=-QA,bot=BL.length?(L.length*LH+70+(BL.length-1)*46+BD):((L.length-1)*LH+QD);var y=Math.max(200,CY-(top+bot)/2);x.fillStyle='#f6ead2';x.font='bold 54px Cairo,sans-serif';L.forEach(function(l){x.fillText(l,540,y,900);y+=LH});if(BL.length){var byY=y+70;x.fillStyle='#bda985';x.font='34px Cairo,sans-serif';BL.forEach(function(l){x.fillText(l,540,byY,940);byY+=46})}
 c.toBlob(function(b){var f=new File([b],'quote.png',{type:'image/png'});function dl(){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='quote.png';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000)}if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).then(function(){},function(e){if(!e||e.name!=='AbortError')dl()});else dl()})}
function home(){
 var n=ALL.length,wr={};ALL.forEach(function(x){wr[x.author]=1});
 var tv=0,tl=0;Object.keys(STATS).forEach(function(k){tv+=STATS[k].views||0;tl+=STATS[k].likes||0});
 var wd=day(ALL.filter(function(x){return x.cover}).length?ALL.filter(function(x){return x.cover}):ALL),qd=day((function(){var f=ALL.filter(function(x){return clean(x.text).length>60&&!/عاشور|متحف الكتابة/.test(x.author||'')&&!(window.wmAuth&&/عاشور|متحف الكتابة/.test(window.wmAuth(x.author).name||''))});return f.length?f:ALL.filter(function(x){return clean(x.text).length>60})})());
 var h='<div class="dm-hero"><h1>متحف الكتابة</h1><p>وما نحن إلا محاكاة لمن سبقونا</p><div class="dm-btns"><a class="dm-b p" href="#" id="dmGo">ابدأ القراءة</a><a class="dm-b" href="https://museum-of-stories-audio.github.io/museum/#/add/fromblog" id="dmPub0">انشر معنا</a></div><div class="dm-btns" style="margin-top:12px"><a class="dm-b" style="padding:6px 16px;font-size:12px" href="/p/blog-page.html">تعرّف على المؤسس</a><a class="dm-b" style="padding:6px 16px;font-size:12px" href="#pubs">تعرّف على الناشرين</a></div></div>';
 h+='<div class="dm-cnt"><div><b>'+ar(n)+'</b><span>عمل</span></div><div><b>'+ar(Object.keys(wr).length)+'</b><span>كاتب</span></div><div><b>'+ar(tv)+'</b><span>قراءة</span></div></div><div class="dm-sep"></div>';
 
 var last=null;try{last=JSON.parse(localStorage.getItem('wmd_last')||'null')}catch(e){}
 if(last){var li=ALL.filter(function(x){return x.key==last.k})[0];if(li)h+='<h2>كمّل من حيث وقفت</h2><a class="dm-cont" href="'+esc(li.url)+'"><div class="cv" style="width:64px;flex:none">'+(li.cover?'<img alt="" src="'+esc(li.cover)+'">':'')+'</div><div class="tx"><b>'+esc(li.title)+'</b><div class="a" style="font-size:12px;color:var(--mut)">'+esc(li.author)+' · '+ar(last.p||5)+'٪</div><div class="dm-pg"><i style="width:'+(last.p||5)+'%"></i></div></div></a><div class="dm-sep"></div>'}
 
 var top=ALL.filter(function(x){return!isLib(x)}).sort(function(a,b){return((STATS[b.key]||{}).views||0)-((STATS[a.key]||{}).views||0)}).slice(0,10);
 h+='<h2 id="dmTop">الأكثر قراءة</h2>'+row(top)+'<div class="dm-sep"></div>';
  var wv='<h2>كتّاب الأسبوع</h2><div class="dm-wr">';
 var cnt={};ALL.forEach(function(x){if(x.uid&&x.uid!='blog')cnt[x.uid]=(cnt[x.uid]||0)+1});
 var ids=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]});
 ids.forEach(function(u){var p=PROF[u]||{display_name:(ALL.filter(function(x){return x.uid==u})[0]||{}).author};wv+='<a href="#a-'+u+'" data-au="'+u+'">'+(p.avatar_url?'<img alt="" loading="lazy" src="'+esc(p.avatar_url)+'">':'<div class="av">'+esc((p.display_name||'ك').charAt(0))+'</div>')+'<span>'+esc(p.display_name)+'</span><small>'+ar(cnt[u])+' عمل</small></a>'});
 var qi=h.indexOf('<h2>كمّل من');if(qi<0)qi=h.indexOf('<h2 id="dmTop">');h=h.slice(0,qi)+wv+'</div><div class="dm-sep"></div>'+h.slice(qi);window.__dgList=null;
 var libw=ALL.filter(isLib),feedw=ALL.filter(function(x){return!isLib(x)});
 if(libw.length)h+='<h2 id="dgh">الأعمال المكتملة</h2><div class="row">'+libw.slice(0,15).map(card).join('')+'</div><div class="dm-sep"></div>';
 h+='<div class="wfeed">'+feedw.slice(0,15).map(fcard).join('')+'</div>';
 h+='<a class="dm-pub" href="https://museum-of-stories-audio.github.io/museum/#/add/fromblog">✒ انشر معنا</a>';
 document.getElementById('dmM').innerHTML=h;
 document.getElementById('dmGo').onclick=function(e){e.preventDefault();document.getElementById('dmTop').scrollIntoView({behavior:'smooth'})};
 
 var _mm=document.getElementById('dmMood');if(_mm)_mm.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(this.children,function(x){x.classList.remove('on')});b.classList.add('on');var re=new RegExp(b.dataset.m);var a=ALL.filter(function(x){return re.test(x.title+' '+x.text)}).slice(0,12);document.getElementById('dmMoodR').innerHTML=a.length?row(a):'<p class="em">مفيش أعمال بالمزاج ده لسه.</p>'}
}
function library(){var nv=ALL.filter(isLib);
 var h='<div class="dm-bar" style="position:static;margin-bottom:10px"><b style="flex:1;font-size:17px;color:var(--g)">المكتبة</b><button type="button" class="dm-ib" id="dmMy" aria-label="مكتبتي" title="مكتبتي">☆</button></div><p class="em" style="padding:0 0 10px;text-align:right">'+ar(nv.length)+' عمل: قصص وقصص قصيرة جدًا ونوفيلا وروايات</p><div class="dgg" id="dgg"></div><div id="dgs" style="height:1px"></div>';
 document.getElementById('dmM').innerHTML=h;
 window.__dgList=nv;setTimeout(function(){window.__dgInit&&window.__dgInit()},60);
 var b=document.getElementById('dmMy');if(b)b.onclick=function(){window.wmLib&&window.wmLib()}}
var KF='الكل',DF=0;
function search(){var q=document.getElementById('dmQ').value.trim();var on=!!q||R.classList.contains('dfl');R.classList.toggle('dsr',on);if(!on)return;
 var kinds=['الكل'].concat(Object.keys(ALL.reduce(function(o,x){o[x.kind]=1;return o},{})));
 document.getElementById('dmF').innerHTML=kinds.map(function(k){return'<button data-k="'+k+'" class="'+(k==KF?'on':'')+'">'+k+'</button>'}).join('')+'<button data-d="1" class="'+(DF==1?'on':'')+'">قصير (≤ ٣ د)</button><button data-d="2" class="'+(DF==2?'on':'')+'">طويل (> ٣ د)</button>';
 var a=ALL.filter(function(x){return(!q||(x.title+' '+x.author+' '+clean(x.text)).indexOf(q)>-1)&&(KF=='الكل'||x.kind==KF)&&(!DF||(DF==1?mins(x)<=3:mins(x)>3))});
 document.getElementById('dmRr').innerHTML=a.length?a.map(card).join(''):'<p class="em">مفيش نتيجة.</p>';document.getElementById('dmRr').className='row'}
function author(u){var p=PROF[u]||{},a=ALL.filter(function(x){return x.uid==u});var nm=p.display_name||(a[0]||{}).author||'';var st=0;a.forEach(function(x){st+=(STATS[x.key]||{}).views||0});
 document.getElementById('dmAuth').innerHTML='<div class="ah"><div class="cvr" style="'+(p.cover_url?'background-image:url('+esc(p.cover_url)+')':'')+'"></div><div class="in">'+(p.avatar_url?'<img alt="" src="'+esc(p.avatar_url)+'">':'<div class="av">'+esc(nm.charAt(0))+'</div>')+'<h2>'+esc(nm)+'</h2><p>'+esc(p.bio||'كاتب في متحف الكتابة')+'</p><div class="dm-cnt"><div><b>'+ar(a.length)+'</b><span>عمل</span></div><div><b>'+ar(st)+'</b><span>قارئ</span></div></div></div></div><div class="row" style="display:grid;grid-template-columns:repeat(3,1fr);overflow:visible">'+a.map(function(x){return card(x).replace('class="cd"','class="cd" style="width:auto"')}).join('')+'</div>';
 document.getElementById('dmM').style.display='none';window.scrollTo(0,0)}
window.wmAuthor=author;function route(){var m=location.hash.match(/^#a-(.+)/);if(m){author(m[1])}else{document.getElementById('dmAuth').innerHTML='';document.getElementById('dmM').style.display=''}}
document.getElementById('dmQ').addEventListener('input',search);
document.getElementById('dmS').onclick=function(){document.getElementById('dmQ').focus()};
document.getElementById('dmG').onclick=function(){R.classList.toggle('dgr');this.style.background=R.classList.contains('dgr')?'var(--g)':'';this.style.color=R.classList.contains('dgr')?'#1a1206':''};
document.getElementById('dmR').onclick=function(){var it=ALL[Math.floor(Math.random()*ALL.length)];if(it)location.href=it.url};
document.getElementById('dmF').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.k)KF=b.dataset.k;if(b.dataset.d)DF=DF==b.dataset.d?0:+b.dataset.d;R.classList.toggle('dfl',!(KF=='الكل'&&!DF));search()};
R.addEventListener('click',function(e){var a=e.target.closest('a[data-k]');if(a)try{localStorage.setItem('wmd_last',JSON.stringify({k:a.dataset.k,p:8}))}catch(x){}});
var LCK='wmd6';
function lcGet(){try{var c=JSON.parse(localStorage.getItem(LCK)||'null');if(c&&c.d&&c.d.w&&Date.now()-c.t<21600000)return c}catch(e){}return null}
function lcSet(d){try{var s={};Object.keys(STATS).forEach(function(k){s[k]={work_key:k,views:STATS[k].views||0,likes:STATS[k].likes||0}});localStorage.setItem(LCK,JSON.stringify({t:Date.now(),d:d,s:s}))}catch(e){}}
function sig(d){try{return(d.w||[]).map(function(x){return x.id+':'+x.title}).join('|')+'#'+((d.f.feed&&d.f.feed.entry)||[]).map(function(e){return e.id.$t}).join('|')+'#'+(d.p||[]).length}catch(e){return''}}
function fresh(C){return load(true).then(function(d){var ch=sig(d)!=sig(C.d);if(ch){ALL.length=0;build(d)}return stats().then(function(){lcSet(d);if(ch&&!location.hash&&(window.pageYOffset||0)<40&&document.getElementById('wmd')){try{window.wmHome()}catch(e){}}})}).catch(function(){})}
var C0=ALL.length?null:lcGet(),D0=null;
(ALL.length?Promise.resolve():C0?Promise.resolve().then(function(){build(C0.d);Object.keys(C0.s||{}).forEach(function(k){STATS[k]=C0.s[k]})}):load().then(function(d){D0=d;build(d);return Promise.race([stats(),new Promise(function(r){setTimeout(r,1500)})])})).then(function(){if(!document.getElementById('dmM'))return;if(location.hash=='#lib'){library()}else{home()}route();if(C0)fresh(C0);else if(D0)lcSet(D0)}).catch(function(e){document.getElementById('dmM').innerHTML='<p class="em">تعذّر التحميل، جرّب تاني.</p>'});
setTimeout(function(){var m=document.getElementById('dmM');if(m&&m.querySelector('.dsk'))m.innerHTML='<p class="em">الشبكة بطيئة أو الخدمة مش متاحة دلوقتي — جرّب تحديث الصفحة.</p>'},20000);

};
if(window.__wmq&&document.getElementById('wmd')){window.__wmq=0;try{window.wmHome()}catch(e){}}
//]]>
;
