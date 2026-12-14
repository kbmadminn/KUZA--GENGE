var CACHE = 'kuza-genge-v1';
var FILES = ['./', './index.html', './manifest.json'];
self.addEventListener('install', function(e){
e.waitUntil(caches.open(CACHE).then(function(cache){ return cache.addAll(FILES); }));
self.skipWaiting();
});
self.addEventListener('activate', function(e){
e.waitUntil(caches.keys().then(function(keys){
return Promise.all(keys.map(function(k){ if(k !== CACHE) return caches.delete(k); }));
}));
self.clients.claim();
});
self.addEventListener('fetch', function(e){
e.respondWith(
caches.match(e.request).then(function(res){
return res || fetch(e.request).then(function(net){
return caches.open(CACHE).then(function(cache){
try{ cache.put(e.request, net.clone()); }catch(err){}
return net;
});
}).catch(function(){ return caches.match('./index.html'); });
})
);
});
