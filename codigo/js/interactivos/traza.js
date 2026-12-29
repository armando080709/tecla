// Corre un programa un renglón a la vez y enseña qué guarda cada variable.
// pasos: [{ r: renglón, cajas: { nombre: valor }, sale: 'lo que muestra', dice: 'qué pasó' }]
// Una caja con null desaparece (por ejemplo, el dato de una función que ya terminó).
import { el, tecla, igualar, rico } from '../dom.js';
import { renglones } from '../editor.js';
import { enCodigo } from '../casos.js';
import { sonar } from '../sonidos.js';

/** Lo que guarda cada variable después de esos pasos. */
const cajasDe = (dados) => Object.entries(Object.assign({}, ...dados.map((p) => p.cajas))).filter(([, v]) => v !== null);

export function traza({ datos }, ctx) {
  const { codigo, pasos, obligatorio } = datos;
  const lineas = renglones(codigo);
  const maximo = Math.max(1, ...pasos.map((_, i) => cajasDe(pasos.slice(0, i + 1)).length));
  const renglonesDeSalida = Math.max(1, pasos.flatMap((p) => p.sale ?? []).length);
  let va = 0; // cuántos pasos se han dado
  let listo = Boolean(ctx.guardado?.bien);
  let nodo;

  function ir(n) {
    va = Math.max(0, Math.min(pasos.length, n));
    if (va === pasos.length && !listo) {
      listo = true;
      ctx.guardar({ bien: true });
      ctx.cambioListo();
    }
    nodo = igualar(nodo, dibujar());
  }

  function dibujar() {
    const dados = pasos.slice(0, va);
    const ahora = dados.at(-1);
    const cajas = cajasDe(dados);
    const salida = dados.flatMap((p) => p.sale ?? []);
    const acabo = va === pasos.length;
    return el('div.placa.traza', null,
      el('div.traza-arriba', null,
        el('pre.codigo.con-numeros', null, el('code', null, lineas.map((partes, i) => el('span', { class: `renglon ${ahora?.r === i + 1 ? 'corre' : ''}`, 'aria-current': ahora?.r === i + 1 && 'step' },
          partes.map(([clase, texto]) => (clase ? el('span', { class: clase }, texto) : texto)))))),
        el('div.traza-lado', { style: { '--cajas': maximo, '--sale': renglonesDeSalida } },
          el('div', null, el('p.t-nota.claro-suave', null, 'Variables'),
            el('dl.cajas', null, cajas.map(([nombre, valor]) => el('div', { class: ahora.cajas && nombre in ahora.cajas ? 'cambia' : '' }, el('dt', null, nombre), el('dd', null, enCodigo(valor)))),
              !cajas.length && el('div.sin-cajas', null, el('dt', null, 'Todavía ninguna')))),
          el('div', null, el('p.t-nota.claro-suave', null, 'Resultado'),
            el('div.traza-sale', null, salida.length ? salida.map((s) => el('p', null, String(s))) : el('p.nada', null, 'Todavía nada'))))),
      el('p.traza-dice', { role: 'status' }, ahora ? rico(ahora.dice) : 'Toca Siguiente renglón y mira qué hace la computadora.'),
      el('div.traza-teclas', null,
        tecla({ ancho: 200, num: 'Regresar', 'aria-disabled': !va && 'true', onclick: () => va && ir(va - 1) }),
        tecla({ ancho: 300, tono: acabo ? 'porhacer' : 'sigue', num: acabo ? 'Verlo otra vez' : va ? 'Siguiente renglón' : 'Empezar', onclick: () => ir(acabo ? 0 : va + 1) })));
  }

  nodo = dibujar();
  return {
    nodo,
    listo: () => listo || !obligatorio,
    pide: 'Primero corre el programa hasta el último renglón.',
    teclear: (ev) => {
      const hacia = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (!hacia || va + hacia < 0 || va + hacia > pasos.length) return false;
      sonar('tecla');
      ir(va + hacia);
      return true;
    }
  };
}
