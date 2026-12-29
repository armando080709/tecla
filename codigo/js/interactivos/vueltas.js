// Un ciclo for en vivo: cambias dónde empieza, hasta dónde llega y de cuánto en cuánto, y Esc da un salto por vuelta.
import { el, tecla, imagen, igualar } from '../dom.js';
import { codigoFijo } from '../editor.js';
import { conMovimiento } from '../tema.js';
import { sonar } from '../sonidos.js';

const TECLAS = 10;
const enLista = (n) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} y ${n.at(-1)}`);

export function vueltas({ datos = {} }) {
  const v = { desde: 1, hasta: 5, paso: 1, ...datos };
  let hechas = [];
  let corrida = 0; // para cancelar si se cambia algo a media corrida
  let dice = 'Cambia los números y toca Ejecutar.';
  let nodo;

  const repintar = () => { nodo = igualar(nodo, dibujar()); };
  const cambiar = (cual, n, min, max) => {
    v[cual] = Math.max(min, Math.min(max, v[cual] + n));
    corrida++;
    hechas = [];
    dice = 'Toca Ejecutar para ver las vueltas.';
    repintar();
  };

  async function ejecutar() {
    const esta = ++corrida;
    hechas = [];
    dice = 'Esc da un salto por cada vuelta…';
    repintar();
    let i = v.desde;
    for (; i <= v.hasta; i += v.paso) {
      await new Promise((r) => setTimeout(r, conMovimiento() ? 420 : 200));
      if (esta !== corrida || !nodo.isConnected) return;
      hechas = [...hechas, i];
      sonar('tecla');
      repintar();
    }
    dice = hechas.length
      ? `Dio ${hechas.length} ${hechas.length === 1 ? 'vuelta' : 'vueltas'}: i valió ${enLista(hechas)}. Al llegar a ${i} ya no se cumple i <= ${v.hasta} y el ciclo termina.`
      : `No dio ninguna vuelta: ${v.desde} no es menor o igual que ${v.hasta}, así que el ciclo ni empieza.`;
    repintar();
  }

  const perilla = (cual, nombre, min, max) => el('div.perilla', { role: 'group', 'aria-label': nombre },
    el('p.t-nota.claro-suave', null, nombre),
    el('div', null,
      tecla({ forma: 'letra', ancho: 100, num: '-', 'aria-label': `${nombre}, uno menos`, 'aria-disabled': v[cual] <= min && 'true', onclick: () => cambiar(cual, -1, min, max) }),
      el('b', null, String(v[cual])),
      tecla({ forma: 'letra', ancho: 100, num: '+', 'aria-label': `${nombre}, uno más`, 'aria-disabled': v[cual] >= max && 'true', onclick: () => cambiar(cual, 1, min, max) })));

  function dibujar() {
    const en = hechas.at(-1);
    return el('div.placa.vueltas', null,
      codigoFijo(`for (let i = ${v.desde}; i <= ${v.hasta}; i${v.paso === 1 ? '++' : ` += ${v.paso}`}) {\n  saltar(i);\n}`, { numeros: false }),
      el('div.perillas', null, perilla('desde', 'Empieza en', 1, TECLAS), perilla('hasta', 'Llega hasta', 1, TECLAS), perilla('paso', 'Suma', 1, 3)),
      el('div.salto', { style: { '--cols': TECLAS }, role: 'img', 'aria-label': hechas.length ? `Esc pasó por ${enLista(hechas)}` : 'Diez teclas, del 1 al 10' },
        Array.from({ length: TECLAS }, (_, k) => el('div', null,
          el('span', { class: `tecla letra ${en === k + 1 ? 'presionada' : ''}`, dataset: { ancho: 100, tono: en === k + 1 ? 'sigue' : hechas.includes(k + 1) ? 'hecha' : 'porhacer' } }),
          el('span.t-nota', null, String(k + 1)))),
        el('div', { class: `saltarin ${en ? '' : 'fuera'}`, style: { '--x': (en ?? v.desde) - 1 } }, imagen(en ? 'esc.webp' : 'esc-feliz.webp', 'saltarin-cara'))),
      el('div.vueltas-abajo', null, el('p.vueltas-dice', { role: 'status' }, dice), tecla({ ancho: 250, tono: 'sigue', clase: 'ejecutar', num: 'Ejecutar', onclick: ejecutar })));
  }

  nodo = dibujar();
  return { nodo };
}
