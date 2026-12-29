// Toca cada parte y mira para qué sirve. Puede ser un pedazo de código, con las partes entre ⟦ y ⟧, o la ventana de VS Code.
// partes: [[nombre, qué hace], ...] en el mismo orden en que salen
import { el, igualar, rico } from '../dom.js';
import { codigoFijo, renglones } from '../editor.js';

export function explora({ datos }) {
  const { codigo, figura, partes } = datos;
  let elegida = 0;
  let nodo;

  const zona = (i, clase, ...dentro) => el('button', {
    type: 'button', class: `zona ${clase} ${i === elegida ? 'elegida' : ''}`, 'aria-pressed': String(i === elegida), 'aria-label': partes[i][0],
    onclick: () => { elegida = i; nodo = igualar(nodo, dibujar()); }
  }, dentro);

  function enElCodigo() {
    const textos = [...codigo.matchAll(/⟦([^⟧]*)⟧/g)].map((m) => m[1]);
    let i = 0;
    return codigoFijo(codigo.replace(/⟦[^⟧]*⟧/g, '⬚'), {
      numeros: false,
      hueco: () => { const k = i++; return zona(k, 'de-codigo', renglones(textos[k])[0].map(([clase, t]) => (clase ? el('span', { class: clase }, t) : t))); }
    });
  }

  const dibujar = () => el('div.placa.explora', null,
    figura === 'vscode' ? ventanaDeVSCode(zona) : enElCodigo(),
    el('div.explora-dice', { role: 'status' }, el('p.t-fuerte', null, partes[elegida][0]), el('p', null, rico(partes[elegida][1]))));

  nodo = dibujar();
  return { nodo };
}

/** Un dibujo sencillo de la ventana, con sus cinco partes. */
const ventanaDeVSCode = (zona) => el('div.vscode', { role: 'group', 'aria-label': 'Partes de la ventana de VS Code' },
  zona(0, 'v-barra', el('i'), el('i'), el('i'), el('i')),
  zona(1, 'v-explorador', el('b', null, 'Explorador'), el('span', null, 'mi-carpeta'), el('span.dentro', null, 'hola.js')),
  zona(2, 'v-editor', el('b', null, 'hola.js'), el('span.v-codigo', null, 'console.log("Hola");')),
  zona(3, 'v-terminal', el('b', null, 'Terminal'), el('span.v-codigo', null, '> node hola.js'), el('span.v-codigo', null, 'Hola')),
  zona(4, 'v-estado', el('span', null, 'Renglón 1'), el('span', null, 'JavaScript')));
