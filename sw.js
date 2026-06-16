/* GIN Real Estate · service worker */
var CACHE='gre-v1';
var CORE=['/','/index.html','/assets/gre.css','/assets/gre.js','/assets/logo-mark.png','/404.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE).catch(function(){});}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE;}).map(function(x){return caches.delete(x);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).catch(function(){return caches.match(r).then(function(m){return m||caches.match('/404.html');});}));return;}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp);});return res;}).catch(function(){return m;});}));
});
