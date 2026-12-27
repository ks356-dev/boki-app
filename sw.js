/**
 * 簿記3級 ステップ学習 - Service Worker (Ver.0.2)
 * ---------------------------------------------------------
 * ・GitHub Pages のサブパス公開（https://<user>.github.io/<repo>/）に対応するため
 *   すべてのアセットを相対パス（./）でキャッシュします。
 * ・オフラインでもアプリ起動・演習・採点・解説・復習が動作します。
 */
const CACHE_NAME = 'boki3-step-v0.2.0';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/data/accounts.js',
  './js/data/questions.js',
  './js/storage.js',
  './js/grading.js',
  './js/pwa.js',
  './js/app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key.indexOf('boki3-step-') === 0 && key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return Promise.resolve();
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') {
    return;
  }

  var requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  // キャッシュ優先＋オンライン時は裏で最新化（Stale-While-Revalidate）
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cachedResponse) {
      var networkPromise = fetch(event.request).then(function (networkResponse) {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          var cloned = networkResponse.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, cloned);
          });
        }
        return networkResponse;
      }).catch(function () {
        return null;
      });

      if (cachedResponse) {
        event.waitUntil(networkPromise);
        return cachedResponse;
      }

      return networkPromise.then(function (networkResponse) {
        if (networkResponse) {
          return networkResponse;
        }
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('オフラインのためリソースを読み込めませんでした。', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});
