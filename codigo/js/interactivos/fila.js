// Una lista es una fila de teclas: cada dato tiene su lugar y se cuenta desde 0.
import { el, tecla, igualar, plural } from '../dom.js';
import { enCodigo } from '../casos.js';

const CABEN = 6;

export function fila({ datos }) {
  const { nombre, valores, nuevos } = datos;
  let lista = [...valores];
  let elegida = 0;
  let dice = 'Toca una tecla para pedir ese dato. Fíjate en que la primera es la 0.';
  let nodo;

  const hacer = (fn) => () => { fn(); nodo = igualar(nodo, dibujar()); };
  const siguiente = () => nuevos.find((x) => !lista.includes(x));

  const pedir = (i) => hacer(() => {
    elegida = i;
    dice = i === lista.length - 1 && i > 0 ? `El último lugar es ${i}, aunque hay ${lista.length} datos. Es porque se empieza en 0.` : `En el lugar ${i} está ${enCodigo(lista[i])}.`;
  });
  const agregar = hacer(() => {
    const nuevo = siguiente();
    if (lista.length >= CABEN || !nuevo) {
      dice = 'Aquí ya no cabe otro. En tu programa sí: una lista puede crecer todo lo que quieras.';
      return;
    }
    lista = [...lista, nuevo];
    elegida = lista.length - 1;
    dice = `push puso ${enCodigo(nuevo)} al final, en el lugar ${elegida}.`;
  });
  const quitar = hacer(() => {
    if (lista.length === 1) {
      dice = 'Deja al menos uno. Si quitas todos queda una lista vacía: []';
      return;
    }
    const fuera = lista.at(-1);
    lista = lista.slice(0, -1);
    elegida = Math.min(elegida, lista.length - 1);
    dice = `pop quitó el último, ${enCodigo(fuera)}. Los demás no se mueven.`;
  });

  function dibujar() {
    return el('div.placa.fila-lista', null,
      el('div.fila-teclas', { role: 'group', 'aria-label': `La lista ${nombre}, con ${plural(lista.length, 'dato', 'datos')}` }, lista.map((x, i) => tecla({
        forma: 'mapa', ancho: 150, num: String(i), nom: x, tono: i === elegida ? 'elegida' : 'porhacer', presionada: i === elegida, 'aria-pressed': String(i === elegida), onclick: pedir(i)
      }))),
      el('dl.fila-dice', null,
        el('div', null, el('dt', null, `${nombre}[${elegida}]`), el('dd', null, enCodigo(lista[elegida]))),
        el('div', null, el('dt', null, `${nombre}.length`), el('dd', null, String(lista.length)))),
      el('p.fila-aviso', { role: 'status' }, dice),
      el('div.fila-controles', null,
        tecla({ forma: 'barra', ancho: 250, num: 'push', nom: 'Agregar al final', onclick: agregar }),
        tecla({ forma: 'barra', ancho: 250, num: 'pop', nom: 'Quitar el último', onclick: quitar })));
  }

  nodo = dibujar();
  return {
    nodo,
    teclear: (ev) => {
      const i = /^[0-5]$/.test(ev.key) ? Number(ev.key) : -1;
      if (i < 0 || i >= lista.length) return false;
      pedir(i)();
      return true;
    }
  };
}
