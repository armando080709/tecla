// Esc sigue tus instrucciones al pie de la letra, una por una.
// mapa: E = donde empieza Esc, M = la meta, . = tecla, # = hueco sin tecla
import { el, tecla, dibujo, imagen, igualar } from '../dom.js';
import { conMovimiento } from '../tema.js';
import { sonar } from '../sonidos.js';
import { interruptor } from '../piezas.js';
import { seguir } from './pasos-de-esc.js';

export function caminata({ datos }, ctx) {
  const { mapa, max = 10 } = datos;
  const columnas = mapa[0].length;
  const fila = mapa.findIndex((f) => f.includes('E'));
  const inicio = [mapa[fila].indexOf('E'), fila];
  let programa = [...(ctx.guardado?.programa ?? datos.programa ?? [])];
  let elegida = null;   // instrucción que se está cambiando
  let corre = null;     // instrucción que se está siguiendo
  let lugar = inicio;
  let cara = 'esc.webp';
  let cayendo = false;
  let listo = Boolean(ctx.guardado?.bien);
  let mensaje = listo ? 'Ya lo resolviste. Puedes seguir jugando.' : datos.programa ? 'Este programa tiene un error. Toca una instrucción para cambiarla.' : 'Arma tu programa con las flechas y toca Ejecutar.';
  let vuelta = 0;       // para cancelar una corrida si se sale o se cambia algo
  let nodo;

  const repintar = () => { nodo = igualar(nodo, dibujar()); };
  const espera = (ms) => new Promise((r) => setTimeout(r, conMovimiento() ? ms : ms * 0.6));

  function regresar() {
    vuelta++;
    corre = null;
    cayendo = false;
    lugar = inicio;
    cara = 'esc.webp';
  }

  function agregar(hacia) {
    regresar();
    if (elegida !== null) {
      programa[elegida] = hacia;
      elegida = null;
    } else if (programa.length < max) {
      programa.push(hacia);
    } else {
      mensaje = `Aquí caben ${max} instrucciones. Borra una o cambia alguna.`;
    }
    ctx.guardar({ programa });
    repintar();
  }

  function borrar() {
    regresar();
    programa.splice(elegida ?? programa.length - 1, 1);
    elegida = null;
    ctx.guardar({ programa });
    repintar();
  }

  async function ejecutar() {
    regresar();
    if (!programa.length) {
      mensaje = 'Todavía no hay instrucciones. Pon la primera con una flecha.';
      repintar();
      return;
    }
    const esta = vuelta;
    elegida = null;
    mensaje = 'Esc va siguiendo tus instrucciones…';
    repintar();
    const r = seguir(mapa, programa);
    await espera(350);
    for (let i = 1; i < r.visitados.length; i++) {
      if (esta !== vuelta || !nodo.isConnected) return;
      corre = i - 1;
      lugar = r.visitados[i];
      const ultimo = i === r.visitados.length - 1;
      if (ultimo && r.fin === 'cayo') {
        cara = 'esc-susto.webp';
        cayendo = true;
      } else {
        sonar('tecla');
      }
      repintar();
      await espera(430);
    }
    if (esta !== vuelta || !nodo.isConnected) return;
    if (r.fin === 'llego') {
      cara = 'esc-feliz.webp';
      corre = null;
      mensaje = `¡Llegó! Esc siguió tus ${programa.length} instrucciones, una por una y en orden.`;
      sonar('bien');
      if (!listo) {
        listo = true;
        ctx.guardar({ programa, bien: true });
        ctx.cambioListo();
      }
    } else {
      sonar('mal');
      mensaje = {
        cayo: `En la instrucción ${r.en} Esc se quedó sin tecla. No se equivocó: hizo justo lo que le pediste.`,
        paso: 'Esc pasó por la meta y siguió de largo, porque todavía quedaban instrucciones. Quita las que sobran.',
        falta: 'Se acabaron las instrucciones y Esc se quedó a medio camino. No adivina: hay que decirle todo.'
      }[r.fin];
    }
    repintar();
    if (r.fin === 'cayo') {
      await espera(1100);
      if (esta !== vuelta || !nodo.isConnected) return;
      const instruccion = r.en - 1;
      regresar();
      corre = instruccion; // se queda marcada la que falló
      repintar();
    }
  }

  function dibujar() {
    const [ex, ey] = lugar;
    return el('div.placa.caminata', { onkeydown: (ev) => { if (teclear(ev)) ev.preventDefault(); } },
      el('div.caminata-arriba', null,
        el('div.pista-esc', { style: { '--cols': columnas, '--filas': mapa.length }, role: 'img', 'aria-label': describir(mapa) },
          mapa.flatMap((f, y) => [...f].map((c, x) => el('div.casilla', null,
            c === '#'
              ? interruptor('var(--placa-linea)')
              : el('span', { class: `tecla letra ${x === ex && y === ey && !cayendo ? 'presionada' : ''}`, dataset: { ancho: 100, tono: c === 'M' ? 'sigue' : 'porhacer' } }, c === 'M' && el('span.tecla-cara', null, dibujo('enter')))))),
          el('div', { class: `quien ${cayendo ? 'cayendo' : ''}`, style: { '--x': ex, '--y': ey } }, imagen(cara, 'quien-cara'))),
        el('div.programa', null,
          el('p.t-nota.claro-suave', null, 'Tu programa'),
          el('ol', { 'aria-label': 'Instrucciones' }, programa.map((hacia, i) => el('li', null, el('button', {
            type: 'button', class: `${i === elegida ? 'elegida' : ''} ${i === corre ? 'corre' : ''}`, 'aria-pressed': String(i === elegida),
            'aria-label': `Instrucción ${i + 1}: ${hacia}. Tocar para cambiarla`,
            onclick: () => { const antes = elegida; regresar(); elegida = antes === i ? null : i; repintar(); }
          }, hacia)))),
          !programa.length && el('p.t-nota.vacio', null, 'Vacío'))),
      el('p.caminata-dice', { role: 'status' }, elegida !== null ? `Elige con qué cambiar la instrucción ${elegida + 1}, o bórrala.` : mensaje),
      el('div.controles', null,
        el('div.flechas', { role: 'group', 'aria-label': 'Flechas' },
          tecla({ ancho: 100, forma: 'letra', clase: 'f-borrar', 'aria-label': 'Borrar', 'aria-disabled': !programa.length && 'true', onclick: () => programa.length && borrar() }, dibujo('borrar')),
          ['arriba', 'izquierda', 'abajo', 'derecha'].map((h) => tecla({ ancho: 100, forma: 'letra', clase: `f-${h}`, 'aria-label': h, onclick: () => agregar(h) }, dibujo(h)))),
        tecla({ ancho: 250, tono: 'sigue', clase: 'ejecutar', num: 'Ejecutar', onclick: ejecutar })));
  }

  // También sirven las flechas y borrar del teclado de verdad.
  function teclear(ev) {
    const hacia = { ArrowUp: 'arriba', ArrowLeft: 'izquierda', ArrowDown: 'abajo', ArrowRight: 'derecha' }[ev.key];
    if (hacia) agregar(hacia);
    else if (ev.key === 'Backspace' && programa.length) borrar();
    else return false;
    sonar('tecla');
    return true;
  }

  nodo = dibujar();
  return {
    get nodo() { return nodo; },
    teclear,
    listo: () => listo || !datos.obligatorio,
    pide: 'Primero lleva a Esc hasta la tecla Enter.'
  };
}

function describir(mapa) {
  const donde = (letra) => {
    const y = mapa.findIndex((f) => f.includes(letra));
    return `renglón ${y + 1}, lugar ${mapa[y].indexOf(letra) + 1}`;
  };
  const huecos = mapa.flatMap((f, y) => [...f].map((c, x) => (c === '#' ? `renglón ${y + 1}, lugar ${x + 1}` : ''))).filter(Boolean);
  return `Teclado de ${mapa.length} renglones y ${mapa[0].length} lugares. Esc está en el ${donde('E')}. La meta está en el ${donde('M')}.${huecos.length ? ` No hay tecla en: ${huecos.join('; ')}.` : ''}`;
}
