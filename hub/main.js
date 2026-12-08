/* ===== SITE SETTINGS: edit here =====
   logo / appLogos: set a path such as images/logos/logo.png (put the files in images/logos/).
   Leave empty to show the text name instead. */
var SITE={name:'Promo Coupon',logo:'',appLogos:{business:'',customer:'',recharge:''},whatsapp:'2349046865170',message:'Hello, I would like to get started with Promo Coupon.'};
(function(){
  var l=document.getElementById('siteLogo');
  if(SITE.logo){l.src=SITE.logo;l.hidden=false;document.getElementById('siteName').hidden=true;}
  document.querySelectorAll('[data-applogo]').forEach(function(i){var s=SITE.appLogos[i.dataset.applogo];if(s){i.src=s;i.hidden=false;}});
  var wa='https://wa.me/'+SITE.whatsapp+'?text='+encodeURIComponent(SITE.message);
  document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa;});
})();
document.querySelectorAll('.vid').forEach(function(v){
  var id=v.dataset.id,t=v.dataset.title,b=document.createElement('button');
  b.type='button';b.setAttribute('aria-label','Play video: '+t);
  b.innerHTML='<span>▶ Play demo<br><small style="font-weight:400;opacity:.8">'+t+'</small></span>';
  b.onclick=function(){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1';
    f.title=t;f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
    v.replaceChildren(f);
  };
  v.appendChild(b);
});
document.querySelectorAll('[data-cta],[data-wa]').forEach(function(a){
  a.addEventListener('click',function(){if(window.gtag){try{gtag('event','cta_click',{cta:a.dataset.cta||'whatsapp'})}catch(e){}}});
});
