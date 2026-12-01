//<![CDATA[ 
var wai=document.getElementById('wmauthimg');if(wai)wai.src=window.WMIMG;

//]]>
;
//<![CDATA[
(function(){
var isIdx=document.body.classList.contains('pt-index'),isArc=document.body.classList.contains('pt-archive');
if(!isIdx&&!isArc)return;
var isHome=location.pathname.replace(/\/+$/,'')==='';
function escA(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var LAB='';var lm=location.pathname.match(/\/search\/label\/(.+?)\/?$/);if(lm){try{LAB=decodeURIComponent(lm[1])}catch(e){LAB=lm[1]}}
var AU=(LAB&&window.WMAUTH[LAB])?wmAuth(LAB):wmAuth('');
if(isHome){var pgr=document.querySelector('#blog-pager');if(pgr)pgr.style.display='none'}
else if(0){
var pfh=document.createElement('div');pfh.className='pfh';
pfh.innerHTML="<div class='pfh-cov'></div><div class='pfh-row'>"+wmAv(AU,'pfh-av')+"<a class='pfh-bell' href='https://museum-of-stories-audio.github.io/museum/#/notif' target='_blank' rel='noopener' aria-label='الإشعارات'>🔔<b class='pfh-bn' style='display:none'></b></a></div><div class='pfh-i'><a class='pfh-n' href='"+AU.page+"'>"+escA(AU.name)+"</a><span class='pfh-b'>"+escA(AU.bio)+"</span></div>";
var h2=document.querySelector('h2.sec');
if(h2)h2.parentNode.insertBefore(pfh,h2);else{var m0=document.querySelector('#main')||document.body;m0.parentNode.insertBefore(pfh,m0)}}
var IMG=window.WMIMG;
var cards=[].slice.call(document.querySelectorAll('.blog-posts .post-outer'));
if(!cards.length)return;
for(var ci=0;ci<cards.length;ci++){var c=cards[ci];
if(c.querySelector('.fbh'))continue;
var mt=c.querySelector('.meta2'),dt='';
if(mt&&mt.firstChild&&mt.firstChild.nodeType==3){dt=mt.firstChild.textContent.replace(/^\s+|\s+$/g,'');mt.removeChild(mt.firstChild)}
var fh=document.createElement('div');fh.className='fbh';
var anE=c.querySelector('.post-author [itemprop="name"]');var CA=wmAuth(anE?anE.textContent:'');
fh.innerHTML=wmAv(CA,'fbav')+'<div class="fbi"><a class="fbn" href="'+CA.page+'">'+escA(CA.name)+'</a><span class="fbd"></span></div>';
fh.querySelector('.fbd').textContent=dt?dt+' · 🌐':'🌐';
c.insertBefore(fh,c.firstChild)}
var bp=document.querySelector('.blog-posts');
if(isHome&&bp)bp.style.display='none';
})();
//]]>
;
//<![CDATA[
(function(){
if(!document.body.classList.contains('pt-item'))return;
var po=document.querySelector('.pt-item .post-outer');if(!po)return;
var SBU='https://injjthjpfjevnlrmezsg.supabase.co',SBK='sb_publishable_D-8O_8tb5jj4M01mppyreg_QyCAzd0q',APP='https://museum-of-stories-audio.github.io/museum/';
var RX={like:['👍','أعجبني'],love:['❤️','حبيته'],haha:['😂','هههه'],wow:['😮','مذهل'],sad:['😢','حزين'],angry:['😡','غاضب']};
var LS=localStorage;
function J(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ago(t){var s=(Date.now()-new Date(t))/1000;if(s<60)return 'الآن';if(s<3600)return 'من '+ar(Math.floor(s/60))+' د';if(s<86400)return 'من '+ar(Math.floor(s/3600))+' س';return 'من '+ar(Math.floor(s/86400))+' يوم'}
function uid(){return LS.getItem('wm_uid')}
function setSess(j){LS.setItem('wm_tok',j.access_token);LS.setItem('wm_rt',j.refresh_token||'');LS.setItem('wm_exp',String(Date.now()+(j.expires_in||3600)*1000));LS.setItem('wm_uid',j.user.id)}
var _rtp=null;function ensureTok(){var rt=LS.getItem('wm_rt'),ex=+LS.getItem('wm_exp')||0;if(!rt)return Promise.resolve();if(Date.now()<ex-60000)return Promise.resolve();if(_rtp)return _rtp;_rtp=fetch(SBU+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:rt})}).then(function(r){return r.json()}).then(function(j){if(j.access_token)setSess(j)}).catch(function(){}).then(function(){_rtp=null});return _rtp}
function rq(path,opt){opt=opt||{};return ensureTok().then(function(){opt.headers=Object.assign({apikey:SBK,'Content-Type':'application/json'},opt.headers||{});if(LS.getItem('wm_tok'))opt.headers.Authorization='Bearer '+LS.getItem('wm_tok');return fetch(SBU+path,opt)}).then(function(r){return r.text().then(function(t){var j=null;try{j=JSON.parse(t)}catch(e){}return{ok:r.ok,j:j,s:r.status}})}).catch(function(){return{ok:false,j:null,s:0}})}
function nameFrom(e){var n=String(e||'').split('@')[0].replace(/[^\w؀-ۿ]/g,'').slice(0,30);return n.length<2?'قارئ '+Math.floor(Math.random()*900+100):n}
function avH(p,sz){sz=sz||26;return p&&p.avatar_url?'<span class="cmt-av" style="width:'+sz+'px;height:'+sz+'px"><img src="'+esc(p.avatar_url)+'" alt=""></span>':'<span class="cmt-av" style="width:'+sz+'px;height:'+sz+'px">'+esc((p&&p.avatar)||'📖')+'</span>'}
var path=location.pathname.split('?')[0];
var pid=path.split('/').pop().replace(/\.html$/,'').replace(/_/g,'-');

/* شريط البروفايل */
if(0){
var pfh=document.createElement('div');pfh.className='pfh';
var dt0='';var ms0=po.querySelector('.meta2 span');if(ms0)dt0=(ms0.textContent||'').trim();
var anEl=po.querySelector('.post-author [itemprop="name"]');var anN=anEl?anEl.textContent:'';
var lbs=po.querySelectorAll('.post-labels a, .meta2 a.tag');for(var li=0;li<lbs.length;li++){var lt=(lbs[li].textContent||'').trim();if(window.WMAUTH[lt]){anN=lt;break}}
var AU=wmAuth(anN);
pfh.innerHTML="<div class='pfh-cov'></div><div class='pfh-row'>"+wmAv(AU,'pfh-av')+"<a class='pfh-bell' href='"+APP+"#/notif' target='_blank' rel='noopener' aria-label='الإشعارات'>🔔<b class='pfh-bn' style='display:none'></b></a></div><div class='pfh-i'><a class='pfh-n' href='"+AU.page+"'>"+esc(AU.name)+"</a><span class='pfh-b'>"+esc(AU.bio)+"</span><span class='pfh-d'>"+(dt0?dt0+' · ':'')+"🌐</span></div>";
po.insertBefore(pfh,po.firstChild)}
function bell(){if(!uid())return;rq('/rest/v1/notifications?select=id&read=eq.false&limit=100').then(function(r){var n=(r.j||[]).length,b=document.querySelector('.pfh-bn');if(!b)return;if(n>0){b.textContent=ar(n>99?'99+':n);b.style.display='flex'}else{b.style.display='none'}})}

var bl=po.querySelector('.byline');if(bl)bl.remove()

/* التصنيف تحت العنوان */
var pt=po.querySelector('h3.post-title'),mt=po.querySelector('.meta2');
var tag=mt&&mt.querySelector('a.tag');
if(pt&&tag){var ch=document.createElement('a');ch.className='cchip';var tl=tag.textContent.split('\n').map(function(x){return x.trim()}).filter(function(x){return x&&x!='wmapp'&&!/^wmid-/.test(x)&&!/^wmk-/.test(x)});ch.href=tl.length&&tl.join('\n')!=tag.textContent.trim()?'/search/label/'+encodeURIComponent(tl[0]):tag.getAttribute('href');ch.textContent=tl.length?tl[0]:tag.textContent;pt.parentNode.insertBefore(ch,pt.nextSibling);tag.remove()}

var bd=po.querySelector('.post-body');if(!bd)return;
var soc=document.createElement('section');soc.className='wmsoc';
var anchor=po.querySelector('.share')||bd;anchor.parentNode.insertBefore(soc,anchor.nextSibling);
var mvA=soc;['.qc','.share'].forEach(function(sel){var el=po.querySelector(sel);if(el){mvA.parentNode.insertBefore(el,mvA.nextSibling);mvA=el}});

function authBox(msg){return '<div class="wma"><div class="wma-t">'+(msg||'سجّل دخولك بحساب متحف الكتابة عشان تتفاعل وتعلّق')+'</div><input id="wma-e" type="email" placeholder="البريد الإلكتروني" dir="ltr" autocomplete="email"><input id="wma-p" type="password" placeholder="كلمة السر" dir="ltr" autocomplete="current-password"><div class="wma-b"><button type="button" class="wma-go">دخول</button><button type="button" class="wma-up">حساب جديد</button></div><div class="wma-m"></div><div class="wma-x">نفس حساب تطبيق متحف الكتابة · بالتسجيل أنت توافق على <a href="'+APP+'#/terms" target="_blank" rel="noopener">الشروط</a> و<a href="'+APP+'#/privacy" target="_blank" rel="noopener">الخصوصية</a></div></div>'}

function bindAuth(box,after){
var em=box.querySelector('#wma-e'),pw=box.querySelector('#wma-p'),m=box.querySelector('.wma-m');
function busy(b){box.querySelectorAll('button').forEach(function(x){x.disabled=b})}
function err(j){var c=(j&&(j.error_code||j.code))||'',mm=((j&&(j.msg||j.error_description||j.message))||'')+'';
if(c=='user_already_exists'||/already registered/i.test(mm))return 'الإيميل ده مسجّل قبل كده. جرّب تسجيل الدخول.';
if(c=='invalid_credentials')return 'الإيميل أو كلمة السر غلط.';
if(c=='email_not_confirmed')return 'لازم تأكد إيميلك الأول من رسالة التأكيد.';
if(c=='weak_password'||/weak|least|short/i.test(mm))return 'كلمة السر ضعيفة. ٨ أحرف على الأقل فيها حروف وأرقام.';
if(/rate limit/i.test(mm)||c.indexOf('rate_limit')>-1)return 'محاولات كتير. استنى شوية وجرّب تاني.';
return 'حصلت مشكلة. جرّب تاني.'}
box.querySelector('.wma-go').onclick=function(){var e=em.value.trim(),p=pw.value;if(!e||!p){m.textContent='اكتب الإيميل وكلمة السر';return}busy(true);m.textContent='لحظة…';
rq('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:e,password:p})}).then(function(r){busy(false);if(!r.ok||!r.j||!r.j.access_token){m.textContent=err(r.j);return}setSess(r.j);LS.setItem('wm_cur',e);loadProfile().then(after)})};
box.querySelector('.wma-up').onclick=function(){var e=em.value.trim(),p=pw.value;if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)){m.textContent='اكتب إيميل صحيح';return}if(p.length<8||!/[a-zA-Z؀-ۿ]/.test(p)||!/\d/.test(p)){m.textContent='كلمة السر لازم ٨ أحرف على الأقل وفيها حروف وأرقام';return}busy(true);m.textContent='لحظة…';
rq('/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),{method:'POST',body:JSON.stringify({email:e,password:p})}).then(function(r){busy(false);if(!r.ok){m.textContent=err(r.j);return}if(!r.j||!r.j.access_token){m.style.color='#8fc98f';m.textContent='اتبعتلك رسالة تأكيد على بريدك. أكدها وارجع سجّل دخول.';return}setSess(r.j);LS.setItem('wm_cur',e);LS.setItem('wm_pendname',nameFrom(e));loadProfile().then(after)})}}
function loadProfile(){var u=uid();return rq('/rest/v1/profiles?select=display_name,avatar,avatar_url&user_id=eq.'+u).then(function(r){var p=r.j&&r.j[0];if(p){LS.setItem('wm_name',p.display_name);LS.setItem('wm_av',p.avatar||'📖');LS.setItem('wm_avu',p.avatar_url||'');return}var nm=LS.getItem('wm_pendname')||nameFrom(LS.getItem('wm_cur'));LS.removeItem('wm_pendname');return rq('/rest/v1/profiles',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({user_id:u,display_name:nm})}).then(function(){LS.setItem('wm_name',nm);LS.setItem('wm_av','📖');LS.setItem('wm_avu','')})})}

function render(likes,cm,pm,cl){
var me=uid();
var mineR=null,cnt={};likes.forEach(function(x){var k=RX[x.kind]?x.kind:'like';cnt[k]=(cnt[k]||0)+1;if(x.user_id==me)mineR=k});
var top=Object.keys(cnt).sort(function(x,y){return cnt[y]-cnt[x]}).slice(0,3).map(function(k){return RX[k][0]}).join('');
var h='<div class="rx"><div class="rxs">'+(likes.length?'<span>'+top+'</span> '+ar(likes.length)+' تفاعل':'كن أول من يتفاعل')+(me?'':' · <a href="javascript:void 0" class="rx-l">سجّل دخول للتفاعل</a>')+'</div><div class="rxb">';
Object.keys(RX).forEach(function(k){h+='<button type="button" class="rxk'+(mineR==k?' on':'')+'" data-rx="'+k+'"><span>'+RX[k][0]+'</span><small>'+RX[k][1]+'</small></button>'});
h+='</div></div>';
var top1=cm.filter(function(c){return!c.parent_id}),rep={};cm.filter(function(c){return c.parent_id}).forEach(function(c){(rep[c.parent_id]=rep[c.parent_id]||[]).push(c)});
function one(c,isRep){var p=pm[c.user_id]||{display_name:'قارئ',avatar:'📖'},own=c.user_id==me,ls=cl[c.id]||[],mine=ls.indexOf(me)>=0;
return '<div class="cmt'+(isRep?' rep':'')+'"><div class="cmt-h">'+avH(p,26)+' <b>'+esc(p.display_name)+'</b><small>'+ago(c.created_at)+'</small></div><div class="cmt-b">'+esc(c.body)+'</div><div class="cmt-a"><button type="button" data-cl="'+c.id+'" class="'+(mine?'on':'')+'">'+(mine?'♥':'♡')+' '+(ls.length?ar(ls.length):'')+'</button>'+(me&&!isRep?'<button type="button" data-rp="'+c.id+'">رد</button>':'')+(own?'<button type="button" data-d="'+c.id+'">حذف</button>':'')+'</div><div class="rpbox" id="rb'+c.id+'"></div>'+((rep[c.id]||[]).map(function(r){return one(r,true)}).join(''))+'</div>'}
h+='<div class="wmc" id="wmc"><h2>التعليقات ('+ar(cm.length)+')</h2>';
if(me){var myP={display_name:LS.getItem('wm_name')||'أنا',avatar:LS.getItem('wm_av')||'📖',avatar_url:LS.getItem('wm_avu')};
h+='<div class="wmu">'+avH(myP,22)+' مسجّل كـ <b>'+esc(myP.display_name)+'</b> · <button type="button" id="wm-out">خروج</button></div><div class="wmc-in"><textarea id="wcb" maxlength="1000" placeholder="اكتب تعليقك…"></textarea><button type="button" id="wcs">أضف تعليق</button> <span class="wma-m" id="wcm"></span></div>'}
else h+=authBox();
h+='<div class="wmc-l">'+(top1.length?top1.slice().reverse().map(function(c){return one(c,false)}).join(''):'<div class="wmu">مفيش تعليقات لسه. كن أول من يعلّق ✍️</div>')+'</div></div>';
soc.innerHTML=h;
var q=encodeURIComponent(pid);
soc.querySelectorAll('[data-rx]').forEach(function(b){b.onclick=function(){if(!uid()){var ab=soc.querySelector('.wma');if(ab){ab.scrollIntoView({block:'center'});var e=ab.querySelector('#wma-e');if(e)e.focus()}return}
var k=b.dataset.rx;var p=(mineR==k)?rq('/rest/v1/likes?post_id=eq.'+q+'&user_id=eq.'+uid(),{method:'DELETE'}):mineR?rq('/rest/v1/likes?post_id=eq.'+q+'&user_id=eq.'+uid(),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({kind:k})}):rq('/rest/v1/likes',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({post_id:pid,user_id:uid(),kind:k})});
p.then(loadSoc)}});
var rl=soc.querySelector('.rx-l');if(rl)rl.onclick=function(){var ab=soc.querySelector('.wma');if(ab){ab.scrollIntoView({block:'center'});var e=ab.querySelector('#wma-e');if(e)e.focus()}};
var ab=soc.querySelector('.wma');if(ab)bindAuth(ab,loadSoc);
var out=soc.querySelector('#wm-out');if(out)out.onclick=function(){['wm_cur','wm_tok','wm_uid','wm_rt','wm_exp','wm_name','wm_av','wm_avu'].forEach(function(k){LS.removeItem(k)});loadSoc();bell()};
function postC(t,parent,m,btn){if(!t){m.textContent='اكتب حاجة الأول';return}btn.disabled=true;var o={post_id:pid,user_id:uid(),body:t};if(parent)o.parent_id=+parent;
rq('/rest/v1/comments',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(o)}).then(function(r){if(!r.ok){m.textContent='تعذر النشر';btn.disabled=false;return}loadSoc()})}
var cs=soc.querySelector('#wcs');if(cs)cs.onclick=function(){postC(soc.querySelector('#wcb').value.trim(),0,soc.querySelector('#wcm'),cs)};
soc.querySelectorAll('[data-rp]').forEach(function(b){b.onclick=function(){var bx=document.getElementById('rb'+b.dataset.rp);if(!bx)return;if(bx.innerHTML){bx.innerHTML='';return}
bx.innerHTML='<div class="wmc-in"><textarea maxlength="1000" placeholder="اكتب ردك…"></textarea><button type="button">ارسل الرد</button> <span class="wma-m"></span></div>';
var ta=bx.querySelector('textarea'),bt=bx.querySelector('button'),ms=bx.querySelector('.wma-m');ta.focus();bt.onclick=function(){postC(ta.value.trim(),b.dataset.rp,ms,bt)}}});
soc.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){rq('/rest/v1/comments?id=eq.'+b.dataset.d,{method:'DELETE'}).then(loadSoc)}});
soc.querySelectorAll('[data-cl]').forEach(function(b){b.onclick=function(){if(!uid())return;var c=b.dataset.cl,m=(cl[c]||[]).indexOf(uid())>=0;
(m?rq('/rest/v1/comment_likes?comment_id=eq.'+c+'&user_id=eq.'+uid(),{method:'DELETE'}):rq('/rest/v1/comment_likes',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({comment_id:+c,user_id:uid()})})).then(loadSoc)}})}

function loadSoc(){
var q=encodeURIComponent(pid);
soc.innerHTML='<div class="wmu">جارٍ تحميل التفاعل والتعليقات…</div>';
Promise.all([rq('/rest/v1/likes?select=user_id,kind&post_id=eq.'+q),rq('/rest/v1/comments?select=id,user_id,body,hidden,parent_id,created_at&post_id=eq.'+q+'&hidden=eq.false&order=created_at.asc&limit=300')]).then(function(a){
var likes=(a[0].ok&&a[0].j)||[],cm=(a[1].ok&&a[1].j)||[];
if(!a[0].ok&&!a[1].ok){soc.innerHTML='<div class="wmu">التفاعل غير متاح حاليًا. جرّب تحديث الصفحة.</div>';return}
var ids=Array.from(new Set(cm.map(function(c){return c.user_id})));
var cids=cm.map(function(c){return c.id});
Promise.all([ids.length?rq('/rest/v1/profiles?select=user_id,display_name,avatar,avatar_url&user_id=in.('+ids.join(',')+')'):Promise.resolve({j:[]}),cids.length?rq('/rest/v1/comment_likes?select=comment_id,user_id&comment_id=in.('+cids.join(',')+')'):Promise.resolve({j:[]})]).then(function(b){
var pm={};((b[0]&&b[0].j)||[]).forEach(function(p){pm[p.user_id]=p});
var cl={};((b[1]&&b[1].j)||[]).forEach(function(x){(cl[x.comment_id]=cl[x.comment_id]||[]).push(x.user_id)});
render(likes,cm,pm,cl)})})}
loadSoc();bell();

})();
//]]>
;
