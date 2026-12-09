/* reforzan2 · service worker: la web se abre aunque no haya cobertura.
   Al cambiar la web: sube VERSION aquí y el ?v= de main.css y main.js en index.html. */
const VERSION = 'r2-v7';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'pepe/',
  'pepe/img/pepe-800.webp',
  'pepe/img/cuadro.webp',
  'pepe/img/cocina.webp',
  'pepe/img/cargador.webp',
  'pepe/img/local.webp',
  'assets/css/main.css?v=6',
  'assets/js/gsap.min.js',
  'assets/js/ScrollTrigger.min.js',
  'assets/js/main.js?v=5',
  'assets/fonts/aenigma-ldr.ttf',
  'assets/fonts/familjen.woff2',
  'assets/img/favicon.svg',
  'assets/img/icon-192.png',
  'assets/img/icon-512.png',
  'assets/img/tarjetas-720.webp',
  'assets/img/tarjetas-1100.webp',
];

self.addEventListener('install', (e) => {
  /* cache: 'reload' para no copiar archivos viejos de la caché del navegador */
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  /* fuentes e imágenes: primero caché (casi no cambian) */
  if (/\.(ttf|woff2|webp|png|svg)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }))
    );
    return;
  }

  /* HTML, CSS y JS: siempre pregunta al servidor (sin caché del navegador); si no hay red, lo guardado */
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
  );
});
