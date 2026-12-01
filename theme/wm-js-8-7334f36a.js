//<![CDATA[
(function(){
var SBU='https://injjthjpfjevnlrmezsg.supabase.co',SBK='sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q',APP='https://museum-of-stories-audio.github.io/museum/';
var ch=null,md=null;
function sheet(){
  if(ch)return ch;
  ch=document.createElement('div');ch.id='ahlgs';
  ch.innerHTML='<div class="bx"><b>\u0625\u0632\u0627\u064A \u062A\u062D\u0628 \u062A\u062F\u062E\u0644\u061F</b>'
   +'<button type="button" class="op" data-k="r"><i>\u0642\u0627\u0631\u0626</i><span>\u062F\u062E\u0648\u0644 \u0643\u0642\u0627\u0631\u0626</span><small>\u062A\u0642\u0631\u0623 \u0648\u062A\u0639\u0644\u0651\u0642 \u0648\u062A\u062A\u0641\u0627\u0639\u0644 \u2014 \u0648\u062A\u0641\u0636\u0644 \u062C\u0648\u0647 \u0627\u0644\u0645\u062F\u0648\u0646\u0629.</small></button>'
   +'<a class="op" data-k="p" href="'+APP+'" target="_blank" rel="noopener"><i>\u0643\u0627\u062A\u0628</i><span>\u062F\u062E\u0648\u0644 \u0643\u0643\u0627\u062A\u0628</span><small>\u062D\u0633\u0627\u0628 \u0627\u0644\u0646\u0627\u0634\u0631 \u0628\u064A\u0641\u062A\u062D \u0627\u0644\u062A\u0637\u0628\u064A\u0642: \u062A\u0646\u0634\u0631 \u0648\u062A\u062F\u064A\u0631 \u0623\u0639\u0645\u0627\u0644\u0643 \u0645\u0646 \u0647\u0646\u0627\u0643.</small></a>'
   +'<div class="no">\u0646\u0641\u0633 \u0627\u0644\u062D\u0633\u0627\u0628 \u0628\u064A\u0634\u062A\u063A\u0644 \u0641\u064A \u0627\u0644\u0627\u062A\u0646\u064A\u0646 \u2014 \u0627\u0644\u0641\u0631\u0642 \u0625\u0646 \u0627\u0644\u0642\u0627\u0631\u0626 \u0628\u064A\u0641\u0636\u0644 \u0641\u064A \u0627\u0644\u0645\u062F\u0648\u0646\u0629\u060C \u0648\u0627\u0644\u0646\u0627\u0634\u0631 \u0628\u064A\u0643\u0645\u0651\u0644 \u0641\u064A \u0627\u0644\u062A\u0637\u0628\u064A\u0642.</div>'
   +'<button type="button" class="cx" data-k="x">\u0625\u0644\u063A\u0627\u0621</button></div>';
  document.body.appendChild(ch);
  ch.addEventListener('click',function(e){
    if(e.target===ch){ch.classList.remove('on');return}
    var b=e.target.closest?e.target.closest('[data-k]'):null;if(!b)return;
    var k=b.getAttribute('data-k');
    if(k=='x'){ch.classList.remove('on');return}
    if(k=='r'){ch.classList.remove('on');login();return}
  });
  return ch;
}
function open(){sheet().classList.add('on')}
function post(u,b){return fetch(SBU+u,{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.text().then(function(t){var j=null;try{j=JSON.parse(t)}catch(e){};return{ok:r.ok,j:j}})})}
function setSess(j,em){try{localStorage.setItem('wm_tok',j.access_token);localStorage.setItem('wm_rt',j.refresh_token||'');localStorage.setItem('wm_exp',String(Date.now()+(j.expires_in||3600)*1000));localStorage.setItem('wm_uid',j.user.id);localStorage.setItem('wm_cur',em)}catch(e){}}
function errOf(j){var c=(j&&(j.error_code||j.code||j.error))||'',m=(j&&(j.msg||j.error_description||j.message))||'';
 if(c=='invalid_credentials'||/invalid login/i.test(m))return '\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u0644\u0637.';
 if(c=='email_not_confirmed'||/not confirmed/i.test(m))return '\u0644\u0627\u0632\u0645 \u062A\u0623\u0643\u062F \u0625\u064A\u0645\u064A\u0644\u0643 \u0627\u0644\u0623\u0648\u0644 \u0645\u0646 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u062A\u0623\u0643\u064A\u062F.';
 if(c=='user_already_exists'||/already registered/i.test(m))return '\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u0633\u062C\u0651\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u062C\u0631\u0651\u0628 \u062A\u0633\u062C\u0644 \u0627\u0644\u062F\u062E\u0648\u0644.';
 return m||'\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629\u060C \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.'}
function prof(j,em){var uid=(j.user&&j.user.id)||localStorage.getItem('wm_uid');return fetch(SBU+'/rest/v1/profiles?select=display_name,avatar,avatar_url&user_id=eq.'+uid,{headers:{apikey:SBK,Authorization:'Bearer '+j.access_token}}).then(function(r){return r.json()}).then(function(a){var p=a&&a[0];try{if(p){localStorage.setItem('wm_name',p.display_name||em.split('@')[0]);localStorage.setItem('wm_av',p.avatar||'📖');localStorage.setItem('wm_avu',p.avatar_url||'')}else{localStorage.setItem('wm_name',em.split('@')[0])}}catch(e){}}).catch(function(){})}
function login(){
  if(!md){
    md=document.createElement('div');md.id='ahlgm';
    md.innerHTML='<div class="bx"><b>\u062F\u062E\u0648\u0644 \u0643\u0642\u0627\u0631\u0626</b><p>\u0633\u062C\u0651\u0644 \u0628\u062D\u0633\u0627\u0628 \u0645\u062A\u062D\u0641 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u2014 \u0648\u062A\u0641\u0636\u0644 \u062C\u0648\u0647 \u0627\u0644\u0645\u062F\u0648\u0646\u0629.</p><input id="ahlgm-e" type="email" placeholder="\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A" autocomplete="email"><input id="ahlgm-p" type="password" placeholder="\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631" autocomplete="current-password"><div class="r"><button type="button" class="p" data-k="go">\u062F\u062E\u0648\u0644</button><button type="button" data-k="up">\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F</button></div><div class="m"></div><button type="button" class="x" data-k="c">\u0625\u0644\u063A\u0627\u0621</button></div>';
    document.body.appendChild(md);
    md.addEventListener('click',function(e){
      if(e.target===md){md.classList.remove('on');return}
      var b=e.target.closest?e.target.closest('[data-k]'):null;if(!b)return;
      var k=b.getAttribute('data-k'),em=md.querySelector('#ahlgm-e').value.trim(),pw=md.querySelector('#ahlgm-p').value,m=md.querySelector('.m');
      if(k=='c'){md.classList.remove('on');return}
      if(!em||!pw){m.textContent='\u0627\u0643\u062A\u0628 \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631.';return}
      m.style.color='';m.textContent='...';
      if(k=='go')post('/auth/v1/token?grant_type=password',{email:em,password:pw}).then(function(r){
        if(!r.ok||!r.j||!r.j.access_token){m.textContent=errOf(r.j);return}
        setSess(r.j,em);m.style.color='#8fc98f';m.textContent='\u062A\u0645 \u0627\u0644\u062F\u062E\u0648\u0644\u060C \u0628\u0646\u062D\u0645\u0651\u0644...';prof(r.j,em).then(function(){location.reload()});
      }).catch(function(){m.textContent='\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u060C \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.'});
      else post('/auth/v1/signup',{email:em,password:pw}).then(function(r){
        if(!r.ok){m.textContent=errOf(r.j);return}
        if(r.j&&r.j.access_token){setSess(r.j,em);prof(r.j,em).then(function(){location.reload()});return}
        m.style.color='#8fc98f';m.textContent='\u0627\u062A\u0628\u0639\u062A\u0644\u0643 \u0631\u0633\u0627\u0644\u0629 \u062A\u0623\u0643\u064A\u062F \u0639\u0644\u0649 \u0628\u0631\u064A\u062F\u0643. \u0623\u0643\u062F\u0647\u0627 \u0648\u0627\u0631\u062C\u0639 \u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644.';
      }).catch(function(){m.textContent='\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644\u060C \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A.'});
    });
  }
  md.classList.add('on');
}
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;
  var a=t.closest('a.wmlg');
  if(a&&!a.classList.contains('wmav')){e.preventDefault();e.stopPropagation();open();return}
  var p=t.closest('a[href^="https://museum-of-stories-audio.github.io/museum/"]');
  if(p&&/\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644/.test(p.textContent||'')){e.preventDefault();e.stopPropagation();open();return}
},true);
(function(){
var U='https://injjthjpfjevnlrmezsg.supabase.co',K='sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q';
var H={apikey:K,Authorization:'Bearer '+K};
window.WMAV=window.WMAV||{};
var st=document.createElement('style');
st.textContent='.fbh img.fbav,.fbh .fbav{width:38px;height:38px;border-radius:50%;object-fit:cover;flex:0 0 auto}.byline img.bylav{width:20px;height:20px;border-radius:50%;object-fit:cover;vertical-align:-5px;margin-inline-end:6px}.qav{width:18px;height:18px;border-radius:50%;object-fit:cover;vertical-align:-3px;margin-inline-end:5px}';
document.head.appendChild(st);
function put(n,u){n=String(n||'').replace(/\s+/g,' ').trim();u=String(u||'');if(!n||!u||window.WMAV[n])return;window.WMAV[n]=u}
function paint(){
  var i,els=document.querySelectorAll('.fbh');
  for(i=0;i<els.length;i++){var b=els[i],a=b.querySelector('.fbn');if(!a)continue;
    var n=(a.textContent||'').replace(/\s+/g,' ').trim(),u=window.WMAV[n];if(!u)continue;
    var av=b.querySelector('.fbav');if(!av)continue;
    if(av.tagName==='IMG'&&av.getAttribute('data-av')===u)continue;
    var im=document.createElement('img');im.className='fbav';im.alt='';im.src=u;im.setAttribute('data-av',u);
    av.parentNode.replaceChild(im,av);
  }
  els=document.querySelectorAll('.pfh-row');
  for(i=0;i<els.length;i++){var pr=els[i],pn=pr.querySelector('.pfh-n')||pr.querySelector('a');if(!pn)continue;
    var pnm=(pn.textContent||'').replace(/\s+/g,' ').trim(),pu=window.WMAV[pnm];if(!pu)continue;
    var pav=pr.querySelector('.pfh-av');if(!pav)continue;
    if(pav.tagName==='IMG'&&pav.getAttribute('data-av')===pu)continue;
    var pim=document.createElement('img');pim.className='pfh-av';pim.alt='';pim.src=pu;pim.setAttribute('data-av',pu);
    pav.parentNode.replaceChild(pim,pav);
  }
  els=document.querySelectorAll('.byline');
  for(i=0;i<els.length;i++){var bl=els[i],la=bl.querySelector('a');if(!la||bl.querySelector('.bylav'))continue;
    var nm=(la.textContent||'').replace(/\s+/g,' ').trim(),uu=window.WMAV[nm];if(!uu)continue;
    var im2=document.createElement('img');im2.className='bylav';im2.alt='';im2.src=uu;bl.insertBefore(im2,la);
  }
  els=document.querySelectorAll('#ahqn .e');
  for(i=0;i<els.length;i++){var e=els[i],s=e.querySelector('.s');if(!s||s.querySelector('.qav'))continue;
    var parts=(s.textContent||'').split('\u00B7');if(parts.length<2)continue;
    var an=parts[parts.length-1].trim(),au=window.WMAV[an];if(!au)continue;
    var ch=s.childNodes,j;
    for(j=0;j<ch.length;j++){var t=ch[j];
      if(t.nodeType===3&&t.nodeValue.indexOf(an)>-1){
        t.nodeValue=t.nodeValue.slice(0,t.nodeValue.indexOf(an));
        var im3=document.createElement('img');im3.className='qav';im3.alt='';im3.src=au;
        s.insertBefore(im3,t.nextSibling);break;
      }
    }
  }
}
window.wmAvPaint=paint;
Promise.all([
 fetch(U+'/rest/v1/published_works?select=author_name,author_avatar_url&limit=300',{headers:H}).then(function(r){return r.json()}).catch(function(){return[]}),
 fetch(U+'/rest/v1/profiles?select=display_name,avatar_url&limit=300',{headers:H}).then(function(r){return r.json()}).catch(function(){return[]})
]).then(function(r){
  (r[0]||[]).forEach(function(x){put(x.author_name,x.author_avatar_url)});
  (r[1]||[]).forEach(function(x){put(x.display_name,x.avatar_url)});
  paint();
  var tm=null;
  try{new MutationObserver(function(){if(tm)return;tm=setTimeout(function(){tm=null;paint()},400)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
}).catch(function(){});
})();
(function(){
var B=document.body;
if(B.classList.contains('is-home')||!B.classList.contains('pt-index'))return;
var q='';try{q=new URLSearchParams(location.search).get('q')||''}catch(e){}
var st=document.createElement('style');
st.textContent='body.pt-index:not(.wmh) #wmsk{display:none!important}body.pt-index:not(.wmh) #wmhome,body.pt-index:not(.wmh) .foot{visibility:visible!important}.blog-posts{visibility:visible!important;height:auto!important;overflow:visible!important;animation:none!important}body.pt-index:not(.is-home) .blog-posts{display:block!important}body.pt-index:not(.is-home) .post-outer{display:flex!important;width:auto!important;margin:0 0 14px!important}body.pt-index:not(.is-home) .post-outer .cov{max-height:320px;object-fit:cover;object-position:center top}#ahsrh{margin:14px 2px 6px;padding:12px 14px;border:1px solid rgba(212,175,55,.35);border-radius:14px;background:rgba(0,0,0,.18)}#ahsrh b{display:block;font:900 15px Cairo,sans-serif;color:var(--lime)}#ahsrh small{display:block;margin-top:3px;font:600 12px Cairo,sans-serif;color:var(--mut)}';
document.head.appendChild(st);
B.classList.add('wmh');
var bp=document.querySelector('.blog-posts');
if(bp&&!document.getElementById('ahsrh')){
 var n=bp.querySelectorAll('.post-outer').length;
 var ttl='';try{ttl=(document.title||'').split('|')[0].trim()}catch(e){}
 var head=q?'\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u00AB'+q+'\u00BB':ttl;
 var d=document.createElement('div');d.id='ahsrh';
 d.innerHTML='<b>'+head.replace(/[<>&]/g,'')+'</b><small>'+(n?n+' '+(n==1?'\u0639\u0645\u0644':'\u0623\u0639\u0645\u0627\u0644'):'\u0645\u0641\u064A\u0634 \u0646\u062A\u0627\u0626\u062C \u0644\u0644\u0628\u062D\u062B \u062F\u0647\u060C \u062C\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u062A\u0627\u0646\u064A\u0629.')+'</small>';
 bp.parentNode.insertBefore(d,bp);
}
})();
try{var l0=document.querySelector('.wmlg');if(l0&&!l0.classList.contains('wmav')){l0.setAttribute('title','\u062F\u062E\u0648\u0644');l0.setAttribute('aria-label','\u062F\u062E\u0648\u0644')}}catch(e){}
})();
//]]>
;
//<![CDATA[
(function(){
var CSS='.sthdr span.stav.wmini{width:42px;height:42px;min-width:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(212,175,55,.16);color:#e3c268;font-weight:700;font-size:18px;border:1px solid rgba(212,175,55,.45)}';
function paint(){
 try{
  var M=window.WMAV||{};
  var hs=document.querySelectorAll('.sthdr');
  for(var i=0;i<hs.length;i++){
   var h=hs[i],av=h.querySelector('img.stav'),b=h.querySelector('.stb');
   if(!av||!b)continue;
   var t=(b.textContent||'').trim(),name=null,k;
   for(k in M){if(k.length>2&&t.indexOf(k)===0){name=k;break;}}
   if(name&&M[name]){
     if(av.getAttribute('src')!==M[name])av.setAttribute('src',M[name]);
     av.style.display='';
     var old=h.querySelector('span.stav.wmini');
     if(old&&old.parentNode)old.parentNode.removeChild(old);
     continue;
   }
   var nm=name||t.split('\u00b7')[0].trim();
   var letter=(nm||'').trim().charAt(0)||'\u061F';
   av.style.display='none';
   var sp=h.querySelector('span.stav.wmini');
   if(!sp){sp=document.createElement('span');sp.className='stav wmini';h.insertBefore(sp,av.nextSibling);}
   if(sp.textContent!==letter)sp.textContent=letter;
  }
 }catch(e){}
}
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
paint();
try{new MutationObserver(paint).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
window.wmSthdrPaint=paint;
})();
//]]>
;
//<![CDATA[
(function(){
 var cache={};
 function lsGet(n){try{var o=JSON.parse(localStorage.getItem("wm_lc")||"{}"),v=o[n];if(v&&Date.now()-v[1]<216e5)return v[0]}catch(e){}return null}
 function lsSet(n,c){try{var o=JSON.parse(localStorage.getItem("wm_lc")||"{}");o[n]=[c,Date.now()];localStorage.setItem("wm_lc",JSON.stringify(o))}catch(e){}}
 function toAr(s){return String(s).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
 function fix(){
  var pgs=document.querySelectorAll("a.wmam-gt");for(var q=0;q<pgs.length;q++){if(/^\/p\//.test(pgs[q].getAttribute("href")||"")){if(pgs[q].parentNode)pgs[q].parentNode.style.display="";}}
  var bs=document.querySelectorAll(".wmam-gt b");
  for(var i=0;i<bs.length;i++){(function(b){
    var host=b.parentNode;if(!host||!host.querySelector)return;
    var n2=host.querySelector(".wmam-n2");if(!n2)return;
    var name=(b.textContent||"").trim();if(!name)return;if(!/^[0-9\u0660-\u0669]+$/.test((n2.textContent||"").trim()))return;
    if(cache[name]){if(cache[name]!=="-"&&n2.textContent!==cache[name])n2.textContent=cache[name];return;}cache[name]="-";
    var hit=lsGet(name);if(hit){cache[name]=hit;if(n2)n2.textContent=hit;return;}
    var x=new XMLHttpRequest();
    x.open("GET","/feeds/posts/summary/-/"+encodeURIComponent(name)+"?alt=json&max-results=0");
    x.onload=function(){try{var t=JSON.parse(x.responseText).feed.openSearch$totalResults.$t;if(+t>0){cache[name]=toAr(t);if(n2)n2.textContent=cache[name];lsSet(name,cache[name]);}}catch(e){}};
    x.send();
  })(bs[i])}
 }
 function start(){
  var hosts=document.querySelectorAll(".wmam-b");
  for(var i=0;i<hosts.length;i++){new MutationObserver(function(){fix()}).observe(hosts[i],{childList:true,subtree:true})}
  fix();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(start,1500)});else setTimeout(start,1500);
})();
//]]>
;
