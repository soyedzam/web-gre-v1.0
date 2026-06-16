/* GRE Premium — comportamientos compartidos (header, menú, reveal, tracking, SW) */
(function(){
  function track(n,p){try{if(window.gtag)gtag('event',n,p||{});}catch(e){}}
  window.greTrack=track;
  var hdr=document.getElementById('hdr');
  if(hdr){addEventListener('scroll',function(){hdr.classList.toggle('scrolled',scrollY>20);},{passive:true});}
  var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
  var burger=document.getElementById('burger'),panel=document.getElementById('mpanel'),mclose=document.getElementById('mclose');
  function menu(o){if(!panel)return;panel.classList.toggle('open',o);panel.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':'';}
  if(burger)burger.onclick=function(){menu(true);};
  if(mclose)mclose.onclick=function(){menu(false);};
  if(panel)panel.querySelectorAll('a').forEach(function(a){a.onclick=function(){menu(false);};});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  document.querySelectorAll('[data-cta]').forEach(function(el){el.addEventListener('click',function(){var id=el.getAttribute('data-cta');track('cta_click',{cta_id:id});if(id&&id.indexOf('whatsapp')>-1)track('whatsapp_click',{location:id});});});
  if("serviceWorker" in navigator){addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
})();
