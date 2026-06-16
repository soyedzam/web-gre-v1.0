/* GIN REAL ESTATE · comportamiento compartido (gre.js) */
(function(){
  var CRM_WEBHOOK_URL='PEGA_AQUI_TU_WEBHOOK_GHL'; /* [VALIDAR] Inbound Webhook GoHighLevel */
  var GA4_ID='G-XXXXXXX'; /* [VALIDAR] */
  function track(n,p){try{if(window.gtag)gtag('event',n,p||{});}catch(e){}}
  window.greTrack=track;

  document.addEventListener('DOMContentLoaded',function(){
    /* header scroll */
    var hdr=document.getElementById('site-header');
    if(hdr){addEventListener('scroll',function(){hdr.classList.toggle('scrolled',scrollY>20);},{passive:true});}
    /* año */
    var yr=document.getElementById('yr'); if(yr)yr.textContent=new Date().getFullYear();
    /* menú móvil */
    var burger=document.getElementById('burger'),panel=document.getElementById('mobilePanel'),mClose=document.getElementById('mobileClose');
    if(burger&&panel){
      function tg(o){panel.classList.toggle('open',o);panel.setAttribute('aria-hidden',!o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';}
      burger.addEventListener('click',function(){tg(true);});
      if(mClose)mClose.addEventListener('click',function(){tg(false);});
      panel.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){tg(false);});});
    }
    /* reveal */
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.14});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
    /* counters */
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target,end=+el.dataset.count,t=0,step=Math.max(1,Math.ceil(end/30));var iv=setInterval(function(){t+=step;if(t>=end){t=end;clearInterval(iv);}el.textContent=t;},28);cio.unobserve(el);}});},{threshold:.5});
    document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});
    /* UTM autofill */
    var p=new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign'].forEach(function(k){document.querySelectorAll('input[name="'+k+'"]').forEach(function(f){f.value=p.get(k)||'';});});
    document.querySelectorAll('input[name="page_url"]').forEach(function(f){f.value=location.href;});
    /* CTA tracking */
    document.querySelectorAll('[data-cta]').forEach(function(el){el.addEventListener('click',function(){var id=el.getAttribute('data-cta');track('cta_click',{cta_id:id});if(id&&id.indexOf('whatsapp')>-1)track('whatsapp_click',{location:id});});});
    /* VSL lazy-load */
    document.querySelectorAll('[data-vsl]').forEach(function(v){
      function play(){var id=v.getAttribute('data-video');if(!id||id.indexOf('VALIDAR')>-1){track('video_play',{state:'placeholder'});return;}v.innerHTML='<iframe src="https://www.youtube.com/embed/'+id+'?autoplay=1&rel=0" title="GRE" allow="autoplay; encrypted-media" allowfullscreen></iframe>';track('video_play',{video_id:id});}
      v.addEventListener('click',play);v.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();play();}});
    });
    /* formularios genéricos -> GHL */
    document.querySelectorAll('form[data-gre-form]').forEach(function(f){
      f.addEventListener('submit',function(ev){ev.preventDefault();
        var ok=true;
        f.querySelectorAll('[required]').forEach(function(el){
          if(el.type==='checkbox'){if(!el.checked){ok=false;el.focus();}}
          else if(el.type==='email'){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim())){ok=false;el.focus();}}
          else if(!el.value.trim()){ok=false;el.focus();}
        });
        if(!ok)return;
        var data={};new FormData(f).forEach(function(v,k){data[k]=v;});
        data.consent='true';
        var radar=f.querySelector('[name="radar_optin"]'); if(radar)data.radar_optin=radar.checked?'true':'false';
        if(CRM_WEBHOOK_URL.indexOf('PEGA_AQUI')===-1){fetch(CRM_WEBHOOK_URL,{method:'POST',mode:'no-cors',body:new URLSearchParams(data)});}
        var src=data.source||'form';
        track('lead_submit',{source:src});
        if(f.getAttribute('data-event'))track(f.getAttribute('data-event'),{source:src});
        if(radar&&radar.checked)track('radar_subscribe',{list:'radar_gre',channel:'email',location:src});
        f.style.display='none';
        var okEl=document.getElementById(f.getAttribute('data-ok')); if(okEl)okEl.style.display='block';
      });
    });
    /* cookie consent (consent mode v2 placeholder) */
    var bar=document.getElementById('cookie');
    if(bar){
      function setC(g){try{if(window.gtag)gtag('consent','update',{ad_storage:g?'granted':'denied',analytics_storage:g?'granted':'denied',ad_user_data:g?'granted':'denied',ad_personalization:g?'granted':'denied'});}catch(e){}bar.classList.remove('show');}
      if(!window.__greConsent)bar.classList.add('show');
      var ac=document.getElementById('cookieAccept'),rj=document.getElementById('cookieReject');
      if(ac)ac.onclick=function(){window.__greConsent='granted';setC(true);track('consent_accept');};
      if(rj)rj.onclick=function(){window.__greConsent='denied';setC(false);};
    }
  });
})();
