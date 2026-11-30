const CACHE_NAME = 'tieng-anh-dau-ra-v40';
const ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/data.js',
  '/data_topic2.js',
  '/data_topic3.js',
  '/data_topic4.js',
  '/data_topic5.js',
  '/data_topic6.js',
  '/data_topic7.js',
  '/data_topic8.js',
  '/data_topic9.js',
  '/data_topic10.js',
  '/data_topic11.js',
  '/data_topic12.js',
  '/data_thacsi1.js',
  '/data_thacsi2.js',
  '/pronunciation.js',
  '/self-intro.html',
  '/manifest.json',
  '/icon.svg',
  '/images/listening_topic1/q1.jpg',
  '/images/listening_topic1/q2.jpg',
  '/images/listening_topic1/q3.jpg',
  '/images/listening_topic1/q4.jpg',
  '/images/listening_topic1/q5.jpg',
  '/images/listening_topic1/q6.jpg',
  '/images/listening_topic1/q7.jpg',
  '/images/listening_topic1/part_b.jpg',
  '/images/listening_topic2/q1.jpg',
  '/images/listening_topic2/q2.jpg',
  '/images/listening_topic2/q3.jpg',
  '/images/listening_topic2/q4.jpg',
  '/images/listening_topic2/q5.jpg',
  '/images/listening_topic2/q6.jpg',
  '/images/listening_topic2/q7.jpg',
  '/images/listening_topic2/part_b.jpg',
  '/images/listening_topic3/q1.jpg',
  '/images/listening_topic3/q2.jpg',
  '/images/listening_topic3/q3.jpg',
  '/images/listening_topic3/q4.jpg',
  '/images/listening_topic3/q5.jpg',
  '/images/listening_topic3/q6.jpg',
  '/images/listening_topic3/q7.jpg',
  '/images/listening_topic3/part_b.jpg',
  '/images/listening_topic4/q1.jpg',
  '/images/listening_topic4/q2.jpg',
  '/images/listening_topic4/q3.jpg',
  '/images/listening_topic4/q4.jpg',
  '/images/listening_topic4/q5.jpg',
  '/images/listening_topic4/q6.jpg',
  '/images/listening_topic4/q7.jpg',
  '/images/listening_topic4/part_b.jpg',
  '/images/listening_topic5/q1.jpg',
  '/images/listening_topic5/q2.jpg',
  '/images/listening_topic5/q3.jpg',
  '/images/listening_topic5/q4.jpg',
  '/images/listening_topic5/q5.jpg',
  '/images/listening_topic5/q6.jpg',
  '/images/listening_topic5/q7.jpg',
  '/images/listening_topic5/part_b.jpg',
  '/images/listening_topic6/q1.jpg',
  '/images/listening_topic6/q2.jpg',
  '/images/listening_topic6/q3.jpg',
  '/images/listening_topic6/q4.jpg',
  '/images/listening_topic6/q5.jpg',
  '/images/listening_topic6/q6.jpg',
  '/images/listening_topic6/q7.jpg',
  '/images/listening_topic6/part_b.jpg',
  '/images/listening_topic7/q1.jpg',
  '/images/listening_topic7/q2.jpg',
  '/images/listening_topic7/q3.jpg',
  '/images/listening_topic7/q4.jpg',
  '/images/listening_topic7/q5.jpg',
  '/images/listening_topic7/q6.jpg',
  '/images/listening_topic7/q7.jpg',
  '/images/listening_topic7/part_b.jpg',
  '/images/listening_topic8/q1.jpg',
  '/images/listening_topic8/q2.jpg',
  '/images/listening_topic8/q3.jpg',
  '/images/listening_topic8/q4.jpg',
  '/images/listening_topic8/q5.jpg',
  '/images/listening_topic8/q6.jpg',
  '/images/listening_topic8/q7.jpg',
  '/images/listening_topic8/part_b.jpg',
  '/images/listening_topic9/q1.jpg',
  '/images/listening_topic9/q2.jpg',
  '/images/listening_topic9/q3.jpg',
  '/images/listening_topic9/q4.jpg',
  '/images/listening_topic9/q5.jpg',
  '/images/listening_topic9/q6.jpg',
  '/images/listening_topic9/q7.jpg',
  '/images/listening_topic9/part_b.jpg',
  '/images/listening_topic10/q1.jpg',
  '/images/listening_topic10/q2.jpg',
  '/images/listening_topic10/q3.jpg',
  '/images/listening_topic10/q4.jpg',
  '/images/listening_topic10/q5.jpg',
  '/images/listening_topic10/q6.jpg',
  '/images/listening_topic10/q7.jpg',
  '/images/listening_topic10/part_b.jpg',
  '/images/listening_topic11/q1.jpg',
  '/images/listening_topic11/q2.jpg',
  '/images/listening_topic11/q3.jpg',
  '/images/listening_topic11/q4.jpg',
  '/images/listening_topic11/q5.jpg',
  '/images/listening_topic11/q6.jpg',
  '/images/listening_topic11/q7.jpg',
  '/images/listening_topic11/part_b.jpg',
  '/images/listening_topic12/q1.jpg',
  '/images/listening_topic12/q2.jpg',
  '/images/listening_topic12/q3.jpg',
  '/images/listening_topic12/q4.jpg',
  '/images/listening_topic12/q5.jpg',
  '/images/listening_topic12/q6.jpg',
  '/images/listening_topic12/q7.jpg',
  '/images/listening_topic12/part_b.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS).catch(function (err) {
        console.warn('SW: cache addAll partial error', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
          .map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  // Navigation (HTML pages): Network-first để cập nhật tính năng mới ngay lập tức
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var resClone = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(e.request, resClone);
        });
        return res;
      }).catch(function () {
        return caches.match(e.request).then(function (cached) {
          return cached || caches.match('/index.html');
        });
      })
    );
    return;
  }

  // Scripts (.js), styles (.css) và images: Network-first để lập tức nhận cập nhật dữ liệu và hình ảnh mới nhất
  var reqUrl = new URL(e.request.url);
  if (reqUrl.pathname.endsWith('.js') || reqUrl.pathname.endsWith('.css') || reqUrl.pathname.startsWith('/images/')) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        if (res && res.status === 200) {
          var resClone = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(e.request, resClone);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(e.request, { ignoreSearch: true });
      })
    );
    return;
  }

  // Tài nguyên tĩnh khác (icon, font...): Cache-first với fallback fetch
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      return cached || fetch(e.request).then(function (res) {
        if (res && res.status === 200) {
          var resClone = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(e.request, resClone);
          });
        }
        return res;
      }).catch(function () { });
    })
  );
});
