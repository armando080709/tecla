// Lo que comparten la lección, el examen y el proyecto: salir, el avance, la tecla grande de abajo y el teclado de verdad.
import { el, tecla, teclita, imagen, dibujo, aviso } from '../dom.js';
import { anchoGrande, conTeclado } from '../piezas.js';
import { conMovimiento } from '../tema.js';
import { sonar } from '../sonidos.js';

export const alMapa = () => { location.hash = '#/mapa'; };

export const botonSalir = (cara, de, onclick = alMapa) => el('button.esc-boton.salir', { type: 'button', 'aria-label': `Salir ${de}`, onclick },
  imagen(cara, 'salir-cara'), anchoGrande.matches && el('span.t-nota', null, 'Salir'));

/** Una teclita por paso. */
export const avance = (tonos, dice) => el('div.avance', { role: 'img', 'aria-label': dice },
  el('span.avance-teclas', null, tonos.map((t) => teclita(t))), anchoGrande.matches && el('span.t-nota.t-suave', null, dice));

/** La tecla grande de abajo. Sin nada que hacer, se esconde. */
export function pieGrande(que) {
  if (!que || que.puede) pedido?.remove(); // ya no falta nada
  if (!que) return el('footer.leccion-pie', { hidden: true });
  const barra = conTeclado() && anchoGrande.matches;
  return el('footer.leccion-pie', null, el('div.placa.pie-placa', null, tecla({
    forma: barra ? 'barra' : 'accion', ancho: 800, anchoTel: 500, clase: 'continuar', tono: que.puede ? 'sigue' : 'porhacer',
    num: que.num, nom: barra ? 'Barra espaciadora' : undefined, onclick: que.hacer
  })));
}

/** Dice qué falta y lo enseña en la pantalla. */
let pedido;
export function pedir({ pide, nodo }) {
  pedido = aviso(pide);
  nodo.scrollIntoView({ block: 'center', behavior: conMovimiento() ? 'smooth' : 'instant' });
  nodo.classList.remove('falta-esto');
  void nodo.offsetWidth; // para que la animación empiece otra vez
  nodo.classList.add('falta-esto');
}

/** Esc pone otra cara un momento. */
export function caraDeEsc(pintar) {
  let cara = 'esc.webp';
  let reloj;
  for (const otra of ['esc-feliz.webp', 'esc-susto.webp']) new Image().src = `img/${otra}`; // para que ya estén cuando se usen
  return {
    ver: () => cara,
    poner(cual) {
      cara = cual;
      clearTimeout(reloj);
      reloj = setTimeout(() => {
        cara = 'esc.webp';
        pintar();
      }, 1600);
    },
    soltar: () => clearTimeout(reloj)
  };
}

/** El teclado de verdad: Escape sale, la barra espaciadora y Enter son la tecla grande, y lo demás es para lo que haya en pantalla. */
export const teclear = ({ pie, continuar, salir = alMapa, vivos = () => [], antes }) => (ev) => {
  const donde = ev.target;
  if (donde.matches?.('input, textarea, select')) {
    if (ev.key === 'Escape') {
      ev.preventDefault();
      donde.blur();
    }
    return;
  }
  if (ev.key === 'Escape') {
    ev.preventDefault();
    salir();
    return;
  }
  const enTecla = donde.closest?.('button, a, summary');
  if (!enTecla && antes?.(ev)) {
    ev.preventDefault();
    return;
  }
  if ((ev.key === ' ' || ev.key === 'Enter') && !enTecla) {
    const k = pie.querySelector('.tecla');
    if (!k) return;
    ev.preventDefault();
    if (ev.repeat) return;
    sonar('tecla');
    continuar(); // antes de hundirla: al volver a dibujar se quitaría
    k.classList.add('hundida');
    setTimeout(() => k.classList.remove('hundida'), 120);
    return;
  }
  for (const b of vivos()) {
    if (b.teclear?.(ev)) {
      ev.preventDefault();
      return;
    }
  }
};

// ---------- al terminar ----------

export const premio = (figura, que, detalle) => el('li', null, figura, el('div', null, el('b', null, que), el('span', null, detalle)));

export const premioMonedas = (n, detalle) => premio(dibujo('moneda'), `${n} monedas más`, detalle);

export const premioRacha = (r) => premio(imagen('esc-feliz.webp', 'premio-esc'), r.despues === 1 ? 'Primer día de racha' : `${r.despues} días seguidos`, r.nueva ? 'El cable ganó una vuelta' : 'Hoy ya habías cumplido');
