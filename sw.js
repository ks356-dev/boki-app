/**
 * 簿記3級 ステップ学習 - Service Worker (Ver.0.6.2 Staging)
 * ---------------------------------------------------------
 * ・参考書型基礎テキスト（foundation_course.js）および暗記カード拡張メタ（card_meta_v06.js）を含む
 *   全29アセットを事前キャッシュし、オフライン学習に対応。
 */
const CACHE_NAME = 'boki3-step-v0.6.2';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/data/syllabus.js',
  './js/data/accounts.js',
  './js/data/stage2_accounts_add.js',
  './js/data/questions.js',
  './js/data/stage2_journal.js',
  './js/data/flashcards.js',
  './js/data/stage2_cards.js',
  './js/data/calculations.js',
  './js/data/stage2_calc.js',
  './js/data/stage2_lectures.js',
  './js/data/stage2_q2.js',
  './js/data/stage2_q3.js',
  './js/data/stage2_mocks.js',
  './js/data/foundation_course.js',
  './js/data/card_meta_v06.js',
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
  if (event.request.method !== 'GET') return;

  var requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  // テストランナー配下は常に最新を直接取得
  if (requestUrl.pathname.indexOf('/tests/') !== -1) return;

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
        if (networkResponse) return networkResponse;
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
