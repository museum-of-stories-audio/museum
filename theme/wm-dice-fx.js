/* متحف الكتابة — مؤثرات زرار العشوائي: 18 مؤثر بتناوب عشوائي بدون تكرار متتالي، يُحمَّل كسولاً عند أول ضغطة */
(function(){
if(window.wmDiceFX)return;
var RM=false;try{RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var CSS=".wmdf-on{position:relative}\n"
+".wmdf-on svg{backface-visibility:visible}\n"
+"@keyframes wmdfRoll{0%{transform:translateX(0) rotate(0)}30%{transform:translateX(-14px) rotate(-260deg)}55%{transform:translateX(10px) rotate(-430deg)}75%{transform:translateX(-4px) rotate(-520deg)}100%{transform:translateX(0) rotate(-540deg)}}\n"
+"@keyframes wmdfSpinB{0%{transform:rotate(0) scale(1)}55%{transform:rotate(720deg) scale(1.14)}72%{transform:rotate(720deg) scale(.92)}86%{transform:rotate(720deg) scale(1.05)}100%{transform:rotate(720deg) scale(1)}}\n"
+"@keyframes wmdfShake{0%,100%{transform:translate(0,0) rotate(0)}15%{transform:translate(-3px,1px) rotate(-8deg)}30%{transform:translate(3px,-2px) rotate(7deg)}45%{transform:translate(-3px,2px) rotate(-6deg)}60%{transform:translate(3px,1px) rotate(6deg)}75%{transform:translate(-2px,-1px) rotate(-4deg)}90%{transform:translate(2px,1px) rotate(3deg)}}\n"
+"@keyframes wmdfFlip{0%{transform:rotateX(0)}60%{transform:rotateX(360deg) translateY(-10px)}80%{transform:rotateX(360deg) translateY(0) scale(.94)}100%{transform:rotateX(360deg) scale(1)}}\n"
+"@keyframes wmdfCube{0%{transform:rotateY(0) rotateX(0)}50%{transform:rotateY(360deg) rotateX(180deg) scale(1.1)}100%{transform:rotateY(720deg) rotateX(360deg)}}\n"
+"@keyframes wmdfWob{0%{transform:rotate(0)}25%{transform:rotate(-18deg)}45%{transform:rotate(14deg) translateY(4px)}62%{transform:rotate(-8deg) translateY(7px)}78%{transform:rotate(5deg) translateY(2px)}100%{transform:rotate(0) translateY(0)}}\n"
+"@keyframes wmdfPulse{0%,100%{box-shadow:0 0 0 0 rgba(217,168,66,0);transform:scale(1)}35%{box-shadow:0 0 22px 6px rgba(217,168,66,.85);transform:scale(1.1)}70%{box-shadow:0 0 10px 2px rgba(217,168,66,.4);transform:scale(.98)}}\n"
+"@keyframes wmdfCard{0%,100%{transform:translate(0,0) rotate(0)}20%{transform:translate(-8px,-4px) rotate(-14deg)}40%{transform:translate(7px,3px) rotate(10deg)}60%{transform:translate(-5px,4px) rotate(-8deg)}80%{transform:translate(4px,-3px) rotate(6deg)}}\n"
+"@keyframes wmdfTrail{0%{opacity:.9;transform:rotate(0)}100%{opacity:0;transform:rotate(720deg)}}\n"
+"@keyframes wmdfRing{0%{opacity:.9;transform:translate(-50%,-50%) scale(.5)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.4)}}\n"
+"@keyframes wmdfFlash{0%{opacity:0}25%{opacity:1}100%{opacity:0}}\n"
+"@keyframes wmdfShim{0%{left:-45%;opacity:1}100%{left:115%;opacity:1}}\n"
+"@keyframes wmdfFly{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}\n"
+".wmdf-on.wmdf-0 svg{animation:wmdfRoll 1.15s cubic-bezier(.3,.5,.3,1)}\n"
+".wmdf-on.wmdf-1 svg{animation:wmdfSpinB 1.25s cubic-bezier(.3,.6,.3,1)}\n"
+".wmdf-on.wmdf-2 svg{animation:wmdfShake .8s linear}\n"
+".wmdf-on.wmdf-3 svg{animation:wmdfFlip 1.1s cubic-bezier(.35,.6,.35,1)}\n"
+".wmdf-on.wmdf-4 svg{animation:wmdfCube 1.3s cubic-bezier(.3,.6,.3,1)}\n"
+".wmdf-on.wmdf-5 svg{animation:wmdfWob 1.1s ease-in-out}\n"
+".wmdf-on.wmdf-6{animation:wmdfPulse 1.1s ease-out}\n"
+".wmdf-on.wmdf-8 svg{animation:wmdfCard .9s ease-in-out}\n"
+".wmdf-on.wmdf-11::before{content:'';position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;background:conic-gradient(from 0deg,transparent 55%,rgba(217,168,66,.95));opacity:0;pointer-events:none;animation:wmdfTrail 1.05s linear}\n"
+".wmdf-on.wmdf-12::before,.wmdf-on.wmdf-12::after{content:'';position:absolute;left:50%;top:50%;width:100%;aspect-ratio:1;border:2px solid rgba(217,168,66,.9);border-radius:50%;opacity:0;pointer-events:none}\n"
+".wmdf-on.wmdf-12::before{animation:wmdfRing 1.1s ease-out}\n"
+".wmdf-on.wmdf-12::after{animation:wmdfRing 1.1s .22s ease-out}\n"
+".wmdf-on.wmdf-14::after{content:'';position:absolute;inset:-30%;background:radial-gradient(circle,rgba(255,217,138,.95),transparent 65%);opacity:0;pointer-events:none;animation:wmdfFlash .55s .75s ease-out}\n"
+".wmdf-on.wmdf-16::before{content:'';position:absolute;top:-15%;bottom:-15%;left:-45%;width:35%;background:linear-gradient(100deg,transparent,rgba(255,235,180,.8),transparent);transform:skewX(-18deg);opacity:0;pointer-events:none;animation:wmdfShim .9s .1s ease-in-out}\n"
+".wmdf-pt{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px;border-radius:50%;background:#d9a842;pointer-events:none;z-index:2;animation:wmdfFly 1s ease-out forwards}\n"
+".wmdf-pt.sand{background:#c9a263;filter:blur(.5px)}\n"
+".wmdf-pt.glyph{background:none;width:auto;height:auto;margin:0;font-size:13px;line-height:1;color:#d9a842;animation-duration:1.1s}\n"
+"html.lt .wmdf-pt{background:#a87618}html.lt .wmdf-pt.glyph{color:#a87618}html.lt .wmdf-pt.sand{background:#b08d4f}\n"
+"@media (prefers-reduced-motion:reduce){.wmdf-on,.wmdf-on svg,.wmdf-on::before,.wmdf-on::after,.wmdf-pt{animation:none!important}}\n";
var st=document.createElement('style');st.id='wmdfxcss';st.textContent=CSS;document.head.appendChild(st);
var GL=['☥','𓂀','𓆣','𓋹','𓅓','𓇳','𓈖','𓊽'];
var N=18,bag=[],last=-1;
function next(){
 if(!bag.length){for(var i=0;i<N;i++)bag.push(i);
  for(var j=bag.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var t=bag[j];bag[j]=bag[k];bag[k]=t}
  if(bag.length>1&&bag[0]===last){var t2=bag[0];bag[0]=bag[1];bag[1]=t2}}
 var v=bag.shift();last=v;return v}
function burst(el,kind){
 if(RM)return;
 var n=kind=='glyph'?10:(kind=='swirl'?16:12);
 for(var i=0;i<n;i++){
  var p=document.createElement('span');
  p.className='wmdf-pt'+(kind=='glyph'?' glyph':'')+(kind=='sand'||kind=='swirl'?' sand':'');
  if(kind=='glyph')p.textContent=GL[i%GL.length];
  var a=Math.random()*Math.PI*2,d=kind=='swirl'?22+Math.random()*20:24+Math.random()*30;
  var dx=Math.cos(a)*d,dy=Math.sin(a)*d;
  if(kind=='swirl')dy-=18;
  p.style.setProperty('--dx',dx+'px');p.style.setProperty('--dy',dy+'px');
  p.style.animationDuration=(0.65+Math.random()*0.5)+'s';
  el.appendChild(p);
  (function(pp){setTimeout(function(){if(pp.parentNode)pp.parentNode.removeChild(pp)},1300)})(p);
 }}
/* تأثيرات الجزيئات: 7 مدار، 9 نقط، 10 شرر، 13 غبار، 15 دوامة، 17 هيروغليفي */
function play(el){
 if(!el||RM)return;
 var n=next();
 var cls='wmdf-'+n;
 el.classList.add('wmdf-on',cls);
 if(n==7||n==10)burst(el,'spark');
 if(n==9)burst(el,'dots');
 if(n==13)setTimeout(function(){burst(el,'sand')},600);
 if(n==15){burst(el,'swirl');setTimeout(function(){burst(el,'swirl')},350)}
 if(n==17)setTimeout(function(){burst(el,'glyph')},450);
 setTimeout(function(){el.classList.remove('wmdf-on',cls)},1500);
}
window.wmDiceFX={play:play};
})();
