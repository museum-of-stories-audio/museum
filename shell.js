/* Shared page shell: one header card + card/banner treatment for every page except the reader. */
(function(){
var ICON={home:'M3 11l9-8 9 8 M5 10v11h5v-7h4v7h5V10',chev:'M14 6l-6 6 6 6',warn:'M12 4 3 20h18z M12 10v4 M12 17.2v.3'};
function ic(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[k]+'"/></svg>'}
var NAMES={'':'متحف الكتابة',feed:'متحف الكتابة',lib:'المكتبة',cats:'القاعات',quotes:'دفتر اقتباساتي',mine:'مكتبتي',post:'نشر عمل',search:'بحث',about:'عن متحف الكتابة',settings:'الإعدادات',rights:'حقوق الملكية',writer:'متحف الكتابة',terms:'الشروط',privacy:'الخصوصية',founder:'المؤسس',publishers:'الناشرون',review:'المراجعة',add:'إضافة محتوى',login:'تسجيل الدخول',join:'إنشاء حساب',w:'العمل',author:'الكاتب',profile:'الملف الشخصي',reset:'تعيين كلمة السر'};
var EMPTY=/فارغ|لا يوجد|لا توجد|لم تبدأ|اكتب حرفين|ليس لديك|لا نتائج|بعد\.?$/;
var t=0,mo=null,app0=null;
function seg(){return (location.hash.replace(/^#\/?/,'').split('/')[0]||'').split('?')[0]}
function skip(app){var s=seg();if(s===''||s==='feed')return true;return s==='read'||s==='r'||document.body.classList.contains('rdread')||document.body.classList.contains('rd-wel')||!!app.querySelector('.up-head,.rd-wl')}
function apply(){
 var app=document.getElementById('app');if(!app)return;
 if(skip(app)){if(mo)mo.disconnect();app.classList.remove('wm-pg');var o=app.querySelector(':scope > .wm-shell');if(o)o.remove();if(mo)mo.observe(app0,{childList:true,subtree:true});return}
 if(mo)mo.disconnect();
 try{
  app.classList.add('wm-pg');
  var sh=app.querySelector(':scope > .wm-shell');
  if(!sh){
   var s=seg(),title=NAMES[s]||'متحف الكتابة';
   var h=app.querySelector('.rd-h, h1, h2');
   if(h&&!h.closest('.wm-shell')&&(h.textContent||'').trim().length>0&&(h.textContent||'').trim().length<60&&!h.closest('article,.rd-p,.cmt,.hero')){title=h.textContent.trim();h.classList.add('wm-dup')}
   sh=document.createElement('div');sh.className='wm-shell';
   sh.innerHTML='<a class="wm-home" href="#/" aria-label="الرئيسية">'+ic('home')+ic('chev')+'</a><h1 class="wm-t"></h1>';
   sh.querySelector('.wm-t').textContent=title;
   app.insertBefore(sh,app.firstChild);
  }
  /* empty-state banners */
  app.querySelectorAll('p.note, .note').forEach(function(p){
   if(p.dataset.wmE||p.children.length>1||p.closest('.wm-shell,.up'))return;
   var tx=(p.textContent||'').trim();
   if(tx.length>0&&tx.length<140&&EMPTY.test(tx)&&!p.querySelector('a,button')){p.dataset.wmE='1';p.classList.add('wm-empty');p.insertAdjacentHTML('afterbegin',ic('warn'))}
  });
 }finally{if(mo)mo.observe(app0,{childList:true,subtree:true})}
}
function sched(){clearTimeout(t);t=setTimeout(apply,30)}
function start(){
 var app=document.getElementById('app');if(!app)return;
 app0=app;mo=new MutationObserver(sched);mo.observe(app,{childList:true,subtree:true});
 window.addEventListener('hashchange',function(){setTimeout(apply,60)});
 apply();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
