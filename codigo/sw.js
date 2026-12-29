// Guarda la app en el dispositivo para abrirla sin internet.
// La primera vez guarda todos los archivos. Después siempre abre lo guardado, y cuando hay una versión nueva la app avisa.

// <lista> La escribe herramientas/lista-sin-internet.mjs. No la cambies a mano.
const VERSION = '058c72490575';
const ARCHIVOS = [
  'contenido/etapa-1/1-1.js',
  'contenido/etapa-1/1-2.js',
  'contenido/etapa-1/1-3.js',
  'contenido/etapa-1/1-4.js',
  'contenido/etapa-1/1-5.js',
  'contenido/etapa-1/1-6.js',
  'contenido/etapa-1/1-7.js',
  'contenido/etapa-1/1-8.js',
  'contenido/etapa-1/examen.js',
  'contenido/etapa-1/proyecto.js',
  'contenido/ruta.js',
  'contenido/secciones.js',
  'css/base.css',
  'css/etapa.css',
  'css/interactivos.css',
  'css/leccion.css',
  'css/letras.css',
  'css/pantallas.css',
  'css/perfil.css',
  'img/bola.webp',
  'img/cable-recto.webp',
  'img/cable-vuelta.webp',
  'img/esc-corre.webp',
  'img/esc-feliz.webp',
  'img/esc-libre.webp',
  'img/esc-parpadeo.webp',
  'img/esc-susto.webp',
  'img/esc.webp',
  'img/icono-192.png',
  'img/icono-512.png',
  'img/icono-alberca.webp',
  'img/icono-jacaranda.webp',
  'img/icono-limon.webp',
  'img/icono-lleno-512.png',
  'img/icono-mango.webp',
  'img/icono-noche.webp',
  'img/icono-original.webp',
  'img/icono-susto.webp',
  'img/icono-tinta.webp',
  'img/logro-1.webp',
  'img/logro-2.webp',
  'img/logro-3.webp',
  'img/logro-4.webp',
  'img/logro-5.webp',
  'img/logro-6.webp',
  'img/logro-7.webp',
  'img/logro-8.webp',
  'img/mini-base.webp',
  'img/mini-elegida.webp',
  'img/mini-hechas.webp',
  'img/mini-placa.webp',
  'img/mini-porhacer.webp',
  'img/mini-sigue.webp',
  'img/pendiente-1.webp',
  'img/pendiente-2.webp',
  'img/pendiente-3.webp',
  'img/pendiente-4.webp',
  'img/pendiente-5.webp',
  'img/pendiente-6.webp',
  'img/pendiente-7.webp',
  'img/pendiente-8.webp',
  'img/sombra-cable.webp',
  'img/sombra-corre.webp',
  'img/sombra-libre.webp',
  'img/teclas/sw-carcasa.webp',
  'img/teclas/sw-cruz.webp',
  'img/teclas/sw2-carcasa.webp',
  'img/teclas/sw2-cruz.webp',
  'img/teclas/tecla-100.webp',
  'img/teclas/tecla-125.webp',
  'img/teclas/tecla-150.webp',
  'img/teclas/tecla-175.webp',
  'img/teclas/tecla-200.webp',
  'img/teclas/tecla-225.webp',
  'img/teclas/tecla-250.webp',
  'img/teclas/tecla-300.webp',
  'img/teclas/tecla-500.webp',
  'img/teclas/tecla-700.webp',
  'img/teclas/tecla-800.webp',
  'img/widget-dice.webp',
  'img/widget-etapa.webp',
  'img/widget-mini.webp',
  'img/widget-racha.webp',
  'img/widget-reto.webp',
  'img/widget-semana.webp',
  'img/widget-sigue.webp',
  'index.html',
  'js/adivina.js',
  'js/app.js',
  'js/bloques.js',
  'js/casos.js',
  'js/colores.js',
  'js/copia.js',
  'js/dom.js',
  'js/editor.js',
  'js/ejecutor.js',
  'js/estado.js',
  'js/iconos.js',
  'js/instalar.js',
  'js/interactivos/caminata.js',
  'js/interactivos/camino.js',
  'js/interactivos/explora.js',
  'js/interactivos/fila.js',
  'js/interactivos/maquina.js',
  'js/interactivos/pasos-de-esc.js',
  'js/interactivos/traza.js',
  'js/interactivos/vueltas.js',
  'js/pantallas/comun.js',
  'js/pantallas/examen.js',
  'js/pantallas/inicio.js',
  'js/pantallas/leccion.js',
  'js/pantallas/mapa.js',
  'js/pantallas/perfil.js',
  'js/pantallas/personalizar.js',
  'js/pantallas/proyecto.js',
  'js/partida.js',
  'js/piezas.js',
  'js/premium.js',
  'js/reglas.js',
  'js/sonidos.js',
  'js/tema.js',
  'js/widgets.js',
  'letras/figtree.woff2',
  'letras/lexend.woff2',
  'letras/lilita-one.woff2',
  'letras/national-park.woff2',
  'letras/red-hat-mono.woff2',
  'letras/tektur.woff2',
  'letras/zilla-slab.woff2',
  'manifest.webmanifest',
  'privacidad.html'
];
// </lista>

const CAJON = `tecla-${VERSION}`;

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const cajon = await caches.open(CAJON);
    await cajon.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const nombre of await caches.keys()) {
      if (nombre.startsWith('tecla-') && nombre !== CAJON) await caches.delete(nombre);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (ev) => {
  if (ev.data === 'actualizar') self.skipWaiting();
});

self.addEventListener('fetch', (ev) => {
  const { request } = ev;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin === self.location.origin) ev.respondWith(deLaApp(request));
});

async function deLaApp(request) {
  const cajon = await caches.open(CAJON);
  const aLaApp = request.mode === 'navigate' && !new URL(request.url).pathname.endsWith('/privacidad.html');
  const guardado = await cajon.match(aLaApp ? 'index.html' : request, { ignoreSearch: true });
  return guardado ?? fetch(request);
}
