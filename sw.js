const CACHE_NAME = 'russian-dict-v1';
const ASSETS = [
  './',
  './russian.html',
  './manifest.json'
  // فایل JSON را اینجا اضافه نکردیم چون حجیم است و بهتر است توسط کاربر لود شود
];

// نصب و کش کردن فایل‌های اصلی
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// فعال‌سازی و پاک کردن کش‌های قدیمی
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
});

// استراتژی پاسخگویی: اول کش، بعد شبکه (برای فایل‌های آفلاین)
self.addEventListener('fetch', (e) => {
  // اگر درخواست مربوط به API آنلاین بود، کش نکن
  if (e.request.url.includes('dictionaryapi.dev')) return;

  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});