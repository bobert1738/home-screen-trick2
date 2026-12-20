/* Phone-first: always open from the copy saved on the phone. The website is only contacted
   quietly in the background to pick up updates, and is never needed once installed. */
var CACHE='home-trick-gh-v4',FILES=['./','index.html','icons.png','manifest.json','dumbbell-180.png','dumbbell-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(e.request,{ignoreSearch:true}).then(function(hit){
      var net=fetch(e.request,{cache:'no-cache'}).then(function(r){if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(function(){return hit});
      if(hit){e.waitUntil(net);return hit}
      return net;
    });
  }));
});
