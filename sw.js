/* عند أي تعديل على ملفات البرنامج غيّر رقم الإصدار هنا حتى يوصل التحديث للمستخدمين */
const VERSION = '4.1.0';
const CORE = 'nahj-core-' + VERSION;
const HADID = 'nahj-hadid-1';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/logo.svg',
  './assets/zain-logo.svg',
  './css/fonts.css',
  './css/styles.css',
  './data/abduh.js',
  './data/custom.js',
  './data/dibaj-index.js',
  './data/guide.js',
  './data/iraqi.js',
  './data/irab.js',
  './data/khui-index.js',
  './data/libix.js',
  './data/maytham-index.js',
  './data/merits.js',
  './data/ui.js',
  './data/en.js',
  './data/extra.js',
  './data/hadid-index.js',
  './data/names.js',
  './data/text.js',
  './fonts/amiri-arabic-400-normal.woff2',
  './fonts/amiri-arabic-700-normal.woff2',
  './fonts/amiri-latin-400-normal.woff2',
  './fonts/amiri-latin-700-normal.woff2',
  './fonts/cairo-arabic-400-normal.woff2',
  './fonts/cairo-arabic-600-normal.woff2',
  './fonts/cairo-arabic-700-normal.woff2',
  './fonts/cairo-latin-400-normal.woff2',
  './fonts/cairo-latin-600-normal.woff2',
  './fonts/cairo-latin-700-normal.woff2',
  './fonts/tajawal-arabic-400-normal.woff2',
  './fonts/tajawal-arabic-700-normal.woff2',
  './fonts/tajawal-latin-400-normal.woff2',
  './fonts/tajawal-latin-700-normal.woff2',
  './js/app.js',
  './js/boot.js',
  './js/core.js',
  './js/desk.js',
  './js/export.js',
  './js/find.js',
  './js/lang.js',
  './js/shelf.js',
  './js/icons.js',
  './js/manage.js',
  './js/plus.js',
  './js/xlsx-lite.js'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CORE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('nahj-') && x !== CORE && x !== HADID).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/data\/(hadid|dibaj|maytham|khui|lib)\//.test(u.pathname)) {
    e.respondWith(caches.open(HADID).then((c) => c.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then((m) => m || fetch(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((m) => m || fetch(e.request)));
});
