/* GIN Real Estate · enhancer de enlaces WhatsApp
   Cada botón abre WhatsApp con el mensaje precargado + el nombre y la URL
   de la página donde navega el usuario, para una interacción más fácil. */
(function(){
  var NUM='5215575091151'; /* +52 55 7509 1151 */
  var DEF='Hola GRE, me interesa activar mi proyecto.';
  function build(a){
    var href=a.getAttribute('href')||'';
    var base=DEF, m=/[?&]text=([^&#]*)/.exec(href);
    if(m){ try{ base=decodeURIComponent(m[1].replace(/\+/g,' ')); }catch(e){ base=DEF; } }
    /* quita cualquier contexto previo para no duplicar */
    base=base.replace(/\s*(—\s*)?(Te escribo desde|Página que estoy viendo|Página)\s*:?[\s\S]*$/i,'').trim()||DEF;
    var t=(document.title||'').replace(/\s*[·|]\s*GIN Real Estate.*$/i,'').trim();
    var ctx='\n\n— Te escribo desde: '+(t||'Sitio GRE')+'\n'+location.href;
    a.setAttribute('href','https://wa.me/'+NUM+'?text='+encodeURIComponent(base+ctx));
  }
  function run(){ document.querySelectorAll('a[href*="wa.me"],a[href*="api.whatsapp.com"]').forEach(build); }
  if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
})();
