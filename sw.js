// SERVICE WORKER: abre sem internet e, com internet, sempre mostra a versao nova.
// Desde 02/12/2026 (o guia de Quimica substituiu a contagem da Fuvest): REDE PRIMEIRO, cache depois.
// O "cache primeiro" antigo mostrava a versao guardada e so trocava na abertura seguinte; com o conteudo
// do app mudando de vez, ela veria o app velho sem entender. O nome do cache mudou para o navegador
// apagar o antigo na ativacao.

var CACHE = 'guia-v3';
var ARQUIVOS = [
  './',
  './index.html',
  './questoes.js',
  './anatomia.js',
  './genetica.js',
  './estatistica.js',
  './manifest.json',
  './icone-192.png',
  './icone-512.png'
];

self.addEventListener('install', function (ev) {
  ev.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(chaves.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (ev) {
  if (ev.request.method !== 'GET') return;
  ev.respondWith(
    fetch(ev.request).then(function (r) {
      if (r && r.status === 200 && new URL(ev.request.url).origin === location.origin) {
        var copia = r.clone();
        caches.open(CACHE).then(function (c) { c.put(ev.request, copia); });
      }
      return r;
    }).catch(function () {
      return caches.match(ev.request).then(function (achou) { return achou || caches.match('./index.html'); });
    })
  );
});
