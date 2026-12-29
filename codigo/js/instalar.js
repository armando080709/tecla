// Instalar la app, guardarla para usarla sin internet y avisar cuando hay una versión nueva.
import { aviso, android } from './dom.js';

let pregunta = null; // lo que da el navegador cuando la app se puede instalar
let alCambiar = () => {};

export const sePuedeInstalar = () => pregunta !== null;

export async function instalar() {
  const p = pregunta;
  if (!p) return;
  p.prompt();
  const { outcome } = await p.userChoice;
  if (outcome === 'accepted') pregunta = null;
  alCambiar();
}

export function prepararInstalacion(repintar) {
  alCambiar = repintar;
  window.addEventListener('beforeinstallprompt', (ev) => {
    ev.preventDefault();
    pregunta = ev;
    alCambiar();
  });
  window.addEventListener('appinstalled', () => {
    pregunta = null;
    alCambiar();
    aviso('Tecla ya está instalada. Búscala junto a tus otras apps.', { dura: 7000 });
  });
}

const CADA = 60 * 60 * 1000;

export async function guardarParaSinInternet() {
  if (window.top !== window || android()) return;
  const sw = navigator.serviceWorker;
  if (!sw) return;

  // La primera vez la app queda guardada sin recargar. Después, si cambia, es porque se tocó Actualizar.
  let guardada = Boolean(sw.controller);
  let recargando = false;
  sw.addEventListener('controllerchange', () => {
    if (!guardada) { guardada = true; return; }
    if (recargando) return;
    recargando = true;
    location.reload();
  });

  let registro;
  try {
    registro = await sw.register('sw.js');
  } catch {
    return; // Sin esto la app funciona igual, solo que necesita internet (o el servidor) para abrir.
  }
  const avisar = () => {
    if (!registro.waiting || !sw.controller) return;
    aviso('Hay una versión nueva de Tecla.', { accion: 'Actualizar', alTocar: () => registro.waiting?.postMessage('actualizar') });
  };
  avisar();
  registro.addEventListener('updatefound', () => {
    const nuevo = registro.installing;
    nuevo?.addEventListener('statechange', () => nuevo.state === 'installed' && avisar());
  });

  let ultima = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || Date.now() - ultima < CADA) return;
    ultima = Date.now();
    registro.update().catch(() => {});
  });
}
