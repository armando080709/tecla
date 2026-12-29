// Una función como máquina: tocas un dato, entra, y sale el resultado.
// entradas: [[lo que entra], ...] cada una con sus datos; llama y hace reciben esos datos.
import { el, tecla, igualar, rico } from '../dom.js';
import { codigoFijo } from '../editor.js';
import { enCodigo } from '../casos.js';

export function maquina({ datos }) {
  const { codigo, nombre, entradas, hace, dice } = datos;
  let elegida = 0;
  let nodo;

  function dibujar() {
    const entra = entradas[elegida];
    return el('div.placa.maquina', null,
      codigoFijo(codigo, { numeros: false }),
      el('div', null,
        el('p.t-nota.claro-suave', null, 'Toca lo que quieres meter'),
        el('div.maquina-entradas', { role: 'group', 'aria-label': 'Datos que puedes meter' }, entradas.map((x, i) => tecla({
          ancho: 125, num: x.map(enCodigo).join(', '), tono: i === elegida ? 'elegida' : 'porhacer', presionada: i === elegida, 'aria-pressed': String(i === elegida),
          onclick: () => { elegida = i; nodo = igualar(nodo, dibujar()); }
        })))),
      el('div.maquina-pasa', { role: 'status', dataset: { clave: String(elegida) } },
        el('p.entra', null, el('span.t-nota', null, 'Llamas'), el('b', null, `${nombre}(${entra.map(enCodigo).join(', ')})`)),
        el('p.sale', null, el('span.t-nota', null, 'Regresa'), el('b', null, enCodigo(hace(...entra)))),
        el('p.maquina-dice', null, rico(dice(...entra)))));
  }

  nodo = dibujar();
  return { nodo };
}
