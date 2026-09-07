// ════════════════════════════════════════════════════════════
//  SERVICE WORKER: e ele que faz o app abrir SEM INTERNET
// ════════════════════════════════════════════════════════════
// Sem isto, o app so abre com sinal, e ela estuda no transporte. Guarda os
// quatro arquivos na primeira visita e serve do cache dali em diante.
//
// A estrategia e "cache primeiro, rede depois": abre instantaneo mesmo com
// 3G ruim, e a rede so entra para atualizar em segundo plano. Como o app nao
// tem dado de servidor (tudo mora no localStorage do aparelho), servir de
// cache nunca mostra informacao velha: a informacao dela nem passa pela rede.

var CACHE = 'fuvest-v1';
var ARQUIVOS = [
  './',
  './index.html',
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
  // Limpa versao antiga: sem isto, uma atualizacao do app conviveria com o
  // cache velho e ela veria a versao de meses atras sem entender por que.
  ev.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(chaves.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (ev) {
  if (ev.request.method !== 'GET') return;
  ev.respondWith(
    caches.match(ev.request).then(function (achou) {
      if (achou) {
        // Atualiza por baixo, para a proxima abertura ja vir nova.
        fetch(ev.request).then(function (r) {
          if (r && r.status === 200) caches.open(CACHE).then(function (c) { c.put(ev.request, r); });
        }).catch(function () {});
        return achou;
      }
      return fetch(ev.request).catch(function () { return caches.match('./index.html'); });
    })
  );
});
