// خدمة عمل محلية: تخزن ملفات المقر لتعمل بدون إنترنت بعد أول تحميل
const CACHE = 'zain-hq-v10';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './assets/zain-logo.svg',
  './js/app.js',
  './js/data.js',
  './js/i18n.js',
  './js/engine.js',
  './js/ai.js',
  './js/scene.js',
  './js/vendor/three/build/three.module.js',
  './js/vendor/three/examples/jsm/controls/OrbitControls.js',
  './js/vendor/three/examples/jsm/environments/RoomEnvironment.js',
  './js/vendor/three/examples/jsm/geometries/RoundedBoxGeometry.js',
  './js/vendor/three/examples/jsm/lights/RectAreaLightUniformsLib.js',
  './js/vendor/three/examples/jsm/math/SimplexNoise.js',
  './js/vendor/three/examples/jsm/postprocessing/EffectComposer.js',
  './js/vendor/three/examples/jsm/postprocessing/GTAOPass.js',
  './js/vendor/three/examples/jsm/postprocessing/MaskPass.js',
  './js/vendor/three/examples/jsm/postprocessing/OutputPass.js',
  './js/vendor/three/examples/jsm/postprocessing/Pass.js',
  './js/vendor/three/examples/jsm/postprocessing/RenderPass.js',
  './js/vendor/three/examples/jsm/postprocessing/ShaderPass.js',
  './js/vendor/three/examples/jsm/postprocessing/UnrealBloomPass.js',
  './js/vendor/three/examples/jsm/shaders/CopyShader.js',
  './js/vendor/three/examples/jsm/shaders/GTAOShader.js',
  './js/vendor/three/examples/jsm/shaders/LuminosityHighPassShader.js',
  './js/vendor/three/examples/jsm/shaders/OutputShader.js',
  './js/vendor/three/examples/jsm/shaders/PoissonDenoiseShader.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // الطلبات الخارجية (مثل مفاتيح الذكاء الاصطناعي) لا تمر من الكاش ولا تُستبدل أبداً
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(event.request, copy)).catch(() => {});
      return res;
    }).catch(() => (event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
