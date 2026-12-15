var CACHE = 'kuza-genge-v3';
var FILES = ['./', './index.html', './manifest.json', './icon.png', './genge.jpg'];
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k !== CACHE) return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e){
  if(e.request.url.includes('index.html') || e.request.mode === 'navigate'){
    e.respondWith(
      fetch(e.request).then(function(net){
        if(net && net.status === 200){
          var copy = net.clone();
          caches.open(CACHE).then(function(cache){ cache.put('./index.html', copy); });
        }
        return net;
      }).catch(function(){ return caches.match('./index.html'); })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function(res){
      return res || fetch(e.request).then(function(net){
        if(net && net.status === 200){
          var copy = net.clone();
          caches.open(CACHE).then(function(cache){ cache.put(e.request, copy); });
        }
        return net;
      });
    })
  );
});
