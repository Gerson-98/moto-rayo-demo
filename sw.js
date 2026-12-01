const CACHE_NAME = 'moto-rayo-v4';

const ARCHIVOS_ESTATICOS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/sha256.js',
  './js/db.js',
  './js/auth.js',
  './js/responsable.js',
  './js/demo-datos.js',
  './js/app.js',
  './js/inicio.js',
  './js/productos.js',
  './js/impresora-ble.js',
  './js/aviso-respaldo.js',
  './js/venta.js',
  './js/barra-ticket.js',
  './js/reportes.js',
  './js/usuarios.js',
  './js/caja.js',
  './js/clientes.js',
  './js/respaldo.js',
  './js/registrar-sw.js',
  './pages/inicio.html',
  './pages/productos.html',
  './pages/venta.html',
  './pages/reportes.html',
  './pages/usuarios.html',
  './pages/caja.html',
  './pages/clientes.html',
  './pages/gastos.html',
  './pages/respaldo.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/logo.svg',
  './creditos.html',
  './img/productos/aceite-4t.webp',
  './img/productos/amortiguador.webp',
  './img/productos/bateria.webp',
  './img/productos/bujia-iridio.webp',
  './img/productos/bujia.webp',
  './img/productos/cadena-428.webp',
  './img/productos/casco-cross.webp',
  './img/productos/casco-retro.webp',
  './img/productos/disco-delantero.webp',
  './img/productos/disco-trasero.webp',
  './img/productos/escape.webp',
  './img/productos/espejo-cromado.webp',
  './img/productos/espejo-negro.webp',
  './img/productos/faro-led.webp',
  './img/productos/filtro-aceite.webp',
  './img/productos/filtro-aire.webp',
  './img/productos/foco-h4.webp',
  './img/productos/guantes-cuero.webp',
  './img/productos/guantes-racing.webp',
  './img/productos/guantes-touring.webp',
  './img/productos/kit-arrastre.webp',
  './img/productos/llanta-delantera.webp',
  './img/productos/llanta-mixta.webp',
  './img/productos/llanta-trasera.webp',
  './img/productos/lubricante-cadena.webp',
  './img/productos/manubrio.webp',
  './img/productos/palancas.webp',
  './img/productos/pastillas-delanteras.webp',
  './img/productos/pastillas-traseras.webp',
  './img/productos/stop-trasero.webp',
  './img/productos/tubo-neumatico.webp',
  './img/productos/zapatas-traseras.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        // cache: 'reload' obliga a pedir cada archivo a la red y no al
        // caché HTTP del navegador (GitHub Pages lo deja 10 min), para que
        // la versión nueva nunca se guarde con archivos viejos.
        return Promise.allSettled(
          ARCHIVOS_ESTATICOS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
        );
      })
      // Se activa en cuanto termina de instalar, sin esperar a que iOS suelte
      // la app anterior (a veces la mantiene viva aunque se cierre desde
      // multitarea y la actualización quedaba "en espera" por días).
      // NO se usa clients.claim(): esa combinación sí podía romper una
      // navegación a mitad de camino. Las páginas ya abiertas siguen con su
      // código hasta la siguiente navegación, y desde ahí todo es la versión
      // nueva.
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nombres) => {
      return Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((respuestaCache) => {
      if (respuestaCache) return respuestaCache;

      return fetch(request, { cache: 'no-store' })
        .then((respuestaRed) => {
          // Solo se cachean respuestas 200 completas: una 304 (sin cuerpo)
          // guardada en caché rompería cualquier carga futura de esa URL.
          if (respuestaRed.ok && respuestaRed.status === 200) {
            const copia = respuestaRed.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copia))
            );
          }
          return respuestaRed;
        })
        .catch(() => {
          return new Response('', { status: 504, statusText: 'Sin conexión y sin caché disponible' });
        });
    })
  );
});
