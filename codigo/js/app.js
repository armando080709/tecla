// Aquí empieza la app: abre pantallas, escucha el teclado y mantiene todo al día.
import { igualar, aviso } from './dom.js';
import { ver, escuchar, seGuarda } from './estado.js';
import { aplicarTema, pintarBarraDelSistema } from './tema.js';
import { vidasAhora, diaDe } from './reglas.js';
import { sonar } from './sonidos.js';
import { anchoGrande } from './piezas.js';
import { guardarParaSinInternet, prepararInstalacion } from './instalar.js';
import { misAjustes, prepararPremium, ponerWidgets } from './premium.js';
import { mapa } from './pantallas/mapa.js';
import { leccion } from './pantallas/leccion.js';
import { examen } from './pantallas/examen.js';
import { proyecto } from './pantallas/proyecto.js';
import { perfil } from './pantallas/perfil.js';
import { personalizar } from './pantallas/personalizar.js';
import { inicio, seccion } from './pantallas/inicio.js';

const app = document.getElementById('app');

// ---------- pantallas ----------

const RUTAS = [
  [/^\/inicio$/, () => inicio],
  [/^\/mapa$/, () => mapa],
  [/^\/leccion\/(\d+\.\d+)$/, leccion],
  [/^\/examen\/(\d+)$/, examen],
  [/^\/proyecto\/(\d+)$/, proyecto],
  [/^\/perfil$/, () => perfil],
  [/^\/personalizar$/, () => personalizar],
  [/^\/seccion\/(animacion|ia)$/, seccion]
];

let actual = null; // { ruta, pantalla, nodo }. De pantalla solo dibujar() es obligatorio.
let turno = 0;
const alturas = new Map(); // dónde se quedó cada pantalla

async function ir() {
  const ruta = location.hash.slice(1) || '/';
  if (ruta === '/') {
    const e = ver();
    location.replace(e.ruta.elegida || Object.keys(e.lecciones).length ? '#/mapa' : '#/inicio');
    return;
  }
  const esta = ++turno;
  let encontrada = null;
  for (const [patron, abrir] of RUTAS) {
    const partes = ruta.match(patron);
    if (partes) {
      encontrada = await abrir(...partes.slice(1).map(decodeURIComponent));
      break;
    }
  }
  if (esta !== turno) return; // mientras cargaba, se fue a otro lado
  if (!encontrada) {
    location.replace('#/mapa');
    return;
  }
  if (actual) {
    alturas.set(actual.ruta, window.scrollY);
    actual.pantalla.alSalir?.();
  }
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  const pantalla = encontrada({ repintar });
  document.body.dataset.fondo = pantalla.fondo;
  const nodo = pantalla.dibujar();
  const primera = !actual;
  actual = { ruta, pantalla, nodo };
  app.replaceChildren(nodo);
  document.title = pantalla.titulo ? `${pantalla.titulo}, Tecla` : 'Tecla';
  pintarBarraDelSistema();
  window.scrollTo(0, alturas.get(ruta) ?? 0);
  if (!primera) document.getElementById('principal')?.focus({ preventScroll: true });
  pantalla.alEntrar?.();
}

/** Vuelve a dibujar la pantalla, tocando solo lo que cambió. */
function repintar() {
  if (!actual) return;
  if (actual.pantalla.alCambiar) actual.pantalla.alCambiar();
  else actual.nodo = igualar(actual.nodo, actual.pantalla.dibujar());
}

window.addEventListener('hashchange', ir);
anchoGrande.addEventListener('change', repintar);

// ---------- lo que cambia solo ----------

let avisado = false;
escuchar(() => {
  aplicarTema(misAjustes());
  ponerWidgets();
  repintar();
  ponerReloj();
  if (!seGuarda() && !avisado) {
    avisado = true;
    aviso('Este navegador no deja guardar tu avance. Si cierras la app, se pierde.', { dura: 9000 });
  }
});

// Las vidas regresan con el tiempo y a medianoche cambia el día de la racha.
let reloj;
function ponerReloj() {
  clearTimeout(reloj);
  const ahora = Date.now();
  const { faltan } = vidasAhora(ver(), ahora);
  const manana = new Date(ahora);
  manana.setHours(24, 0, 1, 0);
  reloj = setTimeout(() => {
    repintar();
    ponerReloj();
  }, Math.min(faltan || Infinity, manana - ahora, 3600000) + 50);
}

// Al cerrar la app o cambiar a otra se guarda lo que acabas de escribir.
const guardarPendiente = () => actual?.pantalla.guardarPendiente?.();
window.addEventListener('pagehide', guardarPendiente);

let dia = diaDe(Date.now());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') {
    guardarPendiente();
    return;
  }
  if (dia !== diaDe(Date.now()) || ver().vidas.desde !== null) {
    dia = diaDe(Date.now());
    repintar();
  }
  ponerReloj();
});

// ---------- teclas: sonido y teclado de verdad ----------

const sePuedeTocar = (ev) => ev.target.closest?.('.tecla:not([aria-disabled="true"], [data-silencio], .casilla *), .juego, .trofeo, .opcion:not([aria-disabled]), .pieza, .puesta:not([aria-disabled]), .esc-boton');

document.addEventListener('pointerdown', (ev) => {
  if (ev.button === 0 && sePuedeTocar(ev)) sonar('tecla');
});

document.addEventListener('keydown', (ev) => {
  if (ev.defaultPrevented || ev.ctrlKey || ev.altKey || ev.metaKey) return;
  if ((ev.key === 'Enter' || ev.key === ' ') && !ev.repeat && sePuedeTocar(ev)) sonar('tecla');
  if (document.querySelector('dialog[open]')) return;
  actual?.pantalla.alTeclear?.(ev);
});

// Después de tocar con el dedo o el ratón se suelta el foco, para que la barra espaciadora siga siendo Continuar.
document.addEventListener('click', (ev) => {
  if (ev.detail > 0) ev.target.closest?.('.leccion button')?.blur();
});

// ---------- arranque ----------

aplicarTema(misAjustes());
prepararInstalacion(repintar);
prepararPremium(() => {
  aplicarTema(misAjustes());
  repintar();
});
ponerReloj();
ir();
navigator.storage?.persist?.();
guardarParaSinInternet();
