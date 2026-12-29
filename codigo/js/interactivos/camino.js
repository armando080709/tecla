// Toca un número y mira qué camino toma la condición.
import { el, tecla, igualar } from '../dom.js';
import { sonar } from '../sonidos.js';

const CUMPLE = {
  '===': (a, b) => a === b,
  '!==': (a, b) => a !== b,
  '<': (a, b) => a < b,
  '>': (a, b) => a > b,
  '<=': (a, b) => a <= b,
  '>=': (a, b) => a >= b
};

const lineas = (si) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 260 46');
  s.setAttribute('class', 'camino-lineas');
  s.setAttribute('aria-hidden', 'true');
  const izquierda = '<path d="M130 0v16l-12 8H78l-12 8v14" class="IZQ"/>';
  const derecha = '<path d="M130 0v16l12 8h40l12 8v14" class="DER"/>';
  // El camino que se toma se dibuja al último, para que quede encima.
  s.innerHTML = si ? derecha.replace('DER', '') + izquierda.replace('IZQ', 'toma') : izquierda.replace('IZQ', '') + derecha.replace('DER', 'toma');
  return s;
};

export function camino({ datos }) {
  const { valor, signo = '===', inicio = 5, si, no } = datos;
  let elegido = inicio;
  const dibujar = () => {
    const cumple = CUMPLE[signo](elegido, valor);
    return el('div.placa.camino', null,
      el('div.numeros', { role: 'group', 'aria-label': 'Números' }, [7, 8, 9, 4, 5, 6, 1, 2, 3].map((n) => tecla({
        ancho: 100, tono: n === elegido ? 'elegida' : 'porhacer', presionada: n === elegido, num: String(n), 'aria-pressed': String(n === elegido),
        onclick: () => { elegido = n; nodo = igualar(nodo, dibujar()); }
      }))),
      el('div.ramas', { role: 'status' },
        el('p.pregunta', null, `¿${elegido} ${signo} ${valor}?`),
        lineas(cumple),
        el('div.salidas', null,
          el('p', { class: cumple ? 'toma' : '' }, el('b', null, 'Sí'), el('span', null, si)),
          el('p', { class: cumple ? '' : 'toma' }, el('b', null, 'No'), el('span', null, no)))));
  };
  let nodo = dibujar();
  const teclear = (ev) => {
    if (!/^[1-9]$/.test(ev.key)) return false;
    elegido = Number(ev.key);
    nodo = igualar(nodo, dibujar());
    sonar('tecla');
    return true;
  };
  return { nodo, teclear };
}
