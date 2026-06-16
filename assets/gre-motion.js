/* GRE Motion System — progreso de scroll + grano + cursor magnético (aditivo, idempotente) */
(function(){
  if(document.getElementById('greProg'))return;
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var prog=document.createElement('div');prog.className='gre-prog';prog.id='greProg';document.body.appendChild(prog);
  var grain=document.createElement('div');grain.className='gre-grain';document.body.appendChild(grain);
  addEventListener('scroll',function(){var h=document.documentElement;var d=(h.scrollHeight-h.clientHeight)||1;prog.style.width=(h.scrollTop/d*100)+'%';},{passive:true});
  if(!rm && matchMedia('(hover:hover) and (pointer:fine)').matches){
    var c=document.createElement('div');c.className='gre-cursor';document.body.appendChild(c);
    var x=0,y=0,tx=0,ty=0;
    addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;},{passive:true});
    (function loop(){x+=(tx-x)*.2;y+=(ty-y)*.2;c.style.left=x+'px';c.style.top=y+'px';requestAnimationFrame(loop);})();
    document.addEventListener('mouseover',function(e){if(e.target.closest&&e.target.closest('a,button')){c.classList.add('lg');}});
    document.addEventListener('mouseout',function(e){if(e.target.closest&&e.target.closest('a,button')){c.classList.remove('lg');}});
  }
})();
