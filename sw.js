const CACHE_NAME = 'khalis-lillah-v24'; // تحديث لـ v12
const STATIC_ASSETS = [
  './app-bridge.js',
  './deen.css',
  './fonts.css',
  './fonts/amiri-arabic-400-normal.woff2',
  './fonts/amiri-arabic-700-normal.woff2',
  './fonts/amiri-extra-400-normal.woff2',
  './fonts/amiri-extra-700-normal.woff2',
  './fonts/amiri-latin-400-normal.woff2',
  './fonts/amiri-latin-700-normal.woff2',
  './fonts/amiri-latin-ext-400-normal.woff2',
  './fonts/amiri-latin-ext-700-normal.woff2',
  './fonts/cairo-arabic-400-normal.woff2',
  './fonts/cairo-arabic-600-normal.woff2',
  './fonts/cairo-arabic-700-normal.woff2',
  './fonts/cairo-extra-400-normal.woff2',
  './fonts/cairo-extra-600-normal.woff2',
  './fonts/cairo-extra-700-normal.woff2',
  './fonts/cairo-latin-400-normal.woff2',
  './fonts/cairo-latin-600-normal.woff2',
  './fonts/cairo-latin-700-normal.woff2',
  './fonts/cairo-latin-ext-400-normal.woff2',
  './fonts/cairo-latin-ext-600-normal.woff2',
  './fonts/cairo-latin-ext-700-normal.woff2',
  './fonts/readex-pro-arabic-300-normal.woff2',
  './fonts/readex-pro-arabic-400-normal.woff2',
  './fonts/readex-pro-arabic-500-normal.woff2',
  './fonts/readex-pro-arabic-600-normal.woff2',
  './fonts/readex-pro-arabic-700-normal.woff2',
  './fonts/readex-pro-extra-300-normal.woff2',
  './fonts/readex-pro-extra-400-normal.woff2',
  './fonts/readex-pro-extra-500-normal.woff2',
  './fonts/readex-pro-extra-600-normal.woff2',
  './fonts/readex-pro-extra-700-normal.woff2',
  './fonts/readex-pro-latin-300-normal.woff2',
  './fonts/readex-pro-latin-400-normal.woff2',
  './fonts/readex-pro-latin-500-normal.woff2',
  './fonts/readex-pro-latin-600-normal.woff2',
  './fonts/readex-pro-latin-700-normal.woff2',
  './fonts/readex-pro-latin-ext-300-normal.woff2',
  './fonts/readex-pro-latin-ext-400-normal.woff2',
  './fonts/readex-pro-latin-ext-500-normal.woff2',
  './fonts/readex-pro-latin-ext-600-normal.woff2',
  './fonts/readex-pro-latin-ext-700-normal.woff2',
  './fonts/readex-pro-vietnamese-300-normal.woff2',
  './fonts/readex-pro-vietnamese-400-normal.woff2',
  './fonts/readex-pro-vietnamese-500-normal.woff2',
  './fonts/readex-pro-vietnamese-600-normal.woff2',
  './fonts/readex-pro-vietnamese-700-normal.woff2',
  './ruqya.html',
  './skin.css',
  './',
  './index.html',
  './page1.html',
  './index1.html',
  './azkar.html',
  './radio.html',
  './ebtehalat.html',
  './manifest.json',
  './theme.css',
  './prayer.html',
  './fx.js',
  './hadeth.html',
  './moorning.html',
  './night.html',
  './noom.html',
  './salah.html',
  './icon-192.png',
  './icon-512.png',
  './mushaf.html',
  './widget.html' // ضفنا ملف الودجت هنا
];

// تثبيت الملفات الأساسية
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// تفعيل وتنظيف الكاش القديم مع حماية ملفات الصوت المستقبلية
self.addEventListener('activate', (event) => {
  const KEEPLIST = [CACHE_NAME, 'mushaf-cache', 'adhan-cache']; 
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (!KEEPLIST.includes(key)) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// التعامل مع الطلبات (Fetch)
self.addEventListener('fetch', (event) => {
  const url = event.request.url;

  // خطوط المصحف تتحفظ للقراءة بدون نت
  if (url.includes('verses.quran.foundation/fonts')) {
    event.respondWith(caches.open('mushaf-cache').then(c => c.match(event.request).then(h => h || fetch(event.request).then(r => { if (r.ok) c.put(event.request, r.clone()); return r; }))));
    return;
  }

  // استثناء الراديو والصوتيات من الكاش
  if (
    url.includes('radiojar.com') || 
    url.includes('stream') || 
    url.includes('icecast') || 
    url.endsWith('.mp3') || 
    url.includes('mp3quran.net')
  ) {
    return; 
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        const isImage = event.request.destination === 'image' || 
                        url.match(/\.(jpg|jpeg|png|gif|webp|svg)$|^https:\/\/static\.surah\.com/);
        if (isImage && networkResponse.status === 200) {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        }
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('./index.html');
      });
    })
  );
});
