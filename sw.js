/* Service worker do site: rede primeiro (sempre a versão mais nova); cache só como reserva sem internet.
   Só mexe em arquivos do próprio site; Supabase e CDNs passam direto. Para forçar limpeza geral, mude CACHE. */
var CACHE='s1343-v1';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&res.ok){var c=res.clone();caches.open(CACHE).then(function(x){x.put(r,c);});}
    return res;
  }).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match('/index.html').then(function(i){return i||caches.match('/');}):undefined);});}));
});
