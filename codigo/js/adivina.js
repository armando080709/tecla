// El juego del proyecto: Esc piensa un número y contesta con el programa de la persona.
import { el, tecla, dibujo, imagen, igualar } from './dom.js';
import { abrirPartida } from './partida.js';
import { sonar } from './sonidos.js';

const TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'borrar', '0', 'enter'];
const CIFRAS_MAX = 4;

/** alAcabar(gano) avisa cuando una partida llega al final. */
export function adivina({ alAcabar } = {}) {
  let partida = null;     // el programa corriendo
  let codigo = null;
  let fase = 'apagado';   // apagado | jugando | gano | perdio | fallo
  let numero = '';        // lo que se va escribiendo
  let dice = '';
  let va = {};            // lo último que contó el programa: intentos, maximo, reinicia
  let jugadas = [];       // [número, respuesta], la más nueva arriba
  let ocupado = false;
  let viejo = false;      // el código cambió y aquí sigue corriendo el de antes
  let nodo;

  function empezar(r, callado) {
    ocupado = false;
    numero = '';
    if (r.error) {
      fase = callado ? 'apagado' : 'fallo';
      dice = 'Así no puedo jugar. Arregla el error y ejecuta tu programa otra vez.';
    } else {
      va = r;
      fase = 'jugando';
      dice = 'Estoy pensando en un número. ¿Cuál es?';
    }
    pintar();
  }

  /** Corre un programa para jugarlo. callado: si tiene un error, no dice nada. */
  async function abrir(nuevo, { callado = false } = {}) {
    cerrar();
    codigo = nuevo;
    viejo = false;
    jugadas = [];
    const esta = abrirPartida(nuevo, (texto) => { jugadas = [[null, texto], ...jugadas]; });
    partida = esta;
    const r = await esta.lista;
    if (esta === partida) empezar(r, callado);
  }

  function cerrar() {
    partida?.cerrar();
    partida = null;
  }

  async function decir() {
    if (!numero || ocupado) return;
    const n = Number(numero);
    const esta = partida;
    numero = '';
    ocupado = true;
    const r = await esta.jugar(n);
    if (esta !== partida) return;
    ocupado = false;
    if (r.error) {
      fase = 'fallo';
      dice = `Con el ${n} hay un error. ${r.error.mensaje}`;
      sonar('mal');
    } else {
      va = r;
      dice = r.texto?.trim() ? r.texto : 'Tu función no regresó nada';
      jugadas = [[n, dice], ...jugadas];
      const seAcabo = r.maximo !== null && r.intentos !== null && r.intentos >= r.maximo;
      if (r.gano || seAcabo) {
        fase = r.gano ? 'gano' : 'perdio';
        sonar(r.gano ? 'final' : 'mal');
      }
    }
    pintar();
    if (fase === 'gano' || fase === 'perdio') alAcabar?.(r.gano);
  }

  async function otra() {
    if (!va.reinicia) {
      abrir(codigo);
      return;
    }
    const esta = partida;
    jugadas = [];
    const r = await esta.otra();
    if (esta === partida) empezar(r);
  }

  function tocar(cual) {
    if (fase !== 'jugando') return;
    if (cual === 'enter') decir();
    else if (cual === 'borrar') numero = numero.slice(0, -1);
    else if (numero.length < CIFRAS_MAX) numero = numero === '0' ? cual : numero + cual;
    pintar();
  }

  const NOMBRES = { borrar: 'Borrar', enter: 'Decir este número' };
  const teclaDe = (t) => tecla({
    forma: 'letra', ancho: 100, tono: t === 'enter' ? 'sigue' : 'porhacer', dataset: { cifra: t }, 'aria-label': NOMBRES[t], onclick: () => tocar(t),
    num: NOMBRES[t] ? undefined : t
  }, NOMBRES[t] && dibujo(t));

  const cuenta = () => (va.intentos === null || !va.maximo ? null : `Intentos: ${va.intentos} de ${va.maximo}`);

  const armar = () => el('section.placa.adivina', { 'aria-label': 'Tu juego' }, el('div', { class: `adivina-dentro ${fase}` },
    el('div.adivina-esc', null,
      imagen({ gano: 'esc-feliz.webp', perdio: 'esc-susto.webp', fallo: 'esc-susto.webp' }[fase] ?? 'esc.webp', 'adivina-cara'),
      el('p.adivina-dice', { role: 'status' }, fase === 'apagado' ? 'Ejecuta tu programa y aquí lo juegas.' : dice)),
    fase === 'jugando' && el('div.adivina-tablero', null,
      el('p', { class: `adivina-numero ${numero ? '' : 'nada'}`, 'aria-label': 'Tu número' }, numero || '?'),
      el('div.adivina-teclas', { role: 'group', 'aria-label': 'Números' }, TECLAS.map(teclaDe))),
    (fase === 'gano' || fase === 'perdio') && el('div.adivina-tablero', null, tecla({ ancho: 250, tono: 'sigue', clase: 'adivina-otra', num: 'Otra partida', onclick: otra })),
    (jugadas.length > 0 || viejo) && el('div.adivina-lado', null,
      viejo && el('p.t-nota.claro-suave', null, 'Cambiaste tu programa. Ejecútalo para jugar la versión nueva.'),
      fase !== 'apagado' && cuenta() && el('p.t-nota.claro-suave', null, cuenta()),
      jugadas.length > 0 && el('ol.jugadas', { 'aria-label': 'Lo que has dicho' }, jugadas.map(([n, texto]) => (n === null ? el('li.mostro', null, texto) : el('li', null, el('b', null, String(n)), el('span', null, texto))))))));

  const pintar = () => { nodo = igualar(nodo, armar()); };
  nodo = armar();

  return {
    get nodo() { return nodo; },
    abrir,
    cerrar,
    /** Avisa si el código en pantalla ya no es el que se está jugando. */
    comparar(actual) {
      const cambio = codigo !== null && actual !== codigo;
      if (cambio === viejo) return;
      viejo = cambio;
      pintar();
    },
    /** Los números, Borrar y Enter del teclado de verdad. */
    teclear(ev) {
      if (fase !== 'jugando' || !nodo.isConnected) return false;
      const cual = /^\d$/.test(ev.key) ? ev.key : numero && { Backspace: 'borrar', Enter: 'enter' }[ev.key];
      if (!cual) return false;
      if (!ev.repeat) sonar('tecla');
      tocar(cual);
      const k = nodo.querySelector(`[data-cifra="${cual}"]`);
      k?.classList.add('hundida');
      setTimeout(() => k?.classList.remove('hundida'), 120);
      return true;
    }
  };
}
