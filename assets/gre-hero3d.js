/* GRE Premium — Hero Glass 3D (cristal joya cian, modo contenedor). Reutilizable. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var canvas=document.getElementById('gl');if(!canvas)return;
  if(reduce||typeof THREE==='undefined'){canvas.style.display='none';return;}
  try{
    var box=function(){return canvas.parentNode;};
    var W=function(){return box().clientWidth||360;},H=function(){return box().clientHeight||360;};
    var scene=new THREE.Scene();
    var camera=new THREE.PerspectiveCamera(42,W()/H(),.1,100);camera.position.set(0,0,5.2);
    var renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(W(),H(),false);renderer.setClearColor(0x000000,0);
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;renderer.outputEncoding=THREE.sRGBEncoding;
    var ec=document.createElement('canvas');ec.width=1024;ec.height=512;var ex=ec.getContext('2d');
    var g=ex.createLinearGradient(0,0,0,512);g.addColorStop(0,'#04122a');g.addColorStop(.4,'#0a5fa0');g.addColorStop(.7,'#0ea0d8');g.addColorStop(1,'#02060f');ex.fillStyle=g;ex.fillRect(0,0,1024,512);
    ex.fillStyle='rgba(180,240,255,.55)';ex.beginPath();ex.arc(300,150,42,0,7);ex.fill();ex.fillStyle='rgba(95,224,255,.5)';ex.beginPath();ex.arc(780,320,34,0,7);ex.fill();
    var envTex=new THREE.CanvasTexture(ec);envTex.mapping=THREE.EquirectangularReflectionMapping;
    var pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromEquirectangular(envTex).texture;
    var mat=new THREE.MeshPhysicalMaterial({transmission:1,thickness:2.6,ior:1.6,roughness:.03,metalness:0,envMapIntensity:1.0,color:new THREE.Color('#23b3ee'),attenuationColor:new THREE.Color('#0050a0'),attenuationDistance:.9,transparent:true});
    var gem=new THREE.Mesh(new THREE.IcosahedronGeometry(1.45,0),mat);scene.add(gem);
    var edges=new THREE.LineSegments(new THREE.EdgesGeometry(gem.geometry),new THREE.LineBasicMaterial({color:new THREE.Color('#5fe0ff'),transparent:true,opacity:.25}));gem.add(edges);
    var N=90,pg=new THREE.BufferGeometry(),pos=new Float32Array(N*3);
    for(var i=0;i<N;i++){var r=2.3+Math.random()*1.8,a=Math.random()*6.28,f=Math.acos(2*Math.random()-1);pos[i*3]=r*Math.sin(f)*Math.cos(a);pos[i*3+1]=r*Math.sin(f)*Math.sin(a);pos[i*3+2]=r*Math.cos(f);}
    pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    var pts=new THREE.Points(pg,new THREE.PointsMaterial({color:new THREE.Color('#5fe0ff'),size:.026,transparent:true,opacity:.6}));scene.add(pts);
    var key=new THREE.PointLight(0x00a5df,1.3,40),fill=new THREE.PointLight(0x0064b1,1.1,40);
    scene.add(key,fill,new THREE.AmbientLight(0x141c30,.3));
    var mx=0,my=0;addEventListener('mousemove',function(e){mx=(e.clientX/innerWidth-.5);my=(e.clientY/innerHeight-.5);},{passive:true});
    var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;});
    var t0=performance.now();
    function frame(now){requestAnimationFrame(frame);if(!run)return;var t=(now-t0)/1000;
      gem.rotation.y=t*.5+mx*.5;gem.rotation.x=t*.18+my*.35;gem.rotation.z=Math.sin(t*.25)*.1;
      gem.scale.setScalar(1+Math.sin(t*1.1)*.025);
      pts.rotation.y=t*.07;pts.rotation.x=t*.03;
      key.position.set(Math.sin(t*.7)*5,Math.cos(t*.5)*4,4);fill.position.set(Math.cos(t*.6)*-5,Math.sin(t*.45)*4,3);
      camera.position.x+=(mx*.4-camera.position.x)*.05;camera.position.y+=(-my*.3-camera.position.y)*.05;camera.lookAt(0,0,0);
      renderer.render(scene,camera);
    }
    requestAnimationFrame(frame);
    function resize(){renderer.setSize(W(),H(),false);camera.aspect=W()/H();camera.updateProjectionMatrix();}
    addEventListener('resize',resize,{passive:true});setTimeout(resize,80);
  }catch(e){canvas.style.display='none';}
})();
