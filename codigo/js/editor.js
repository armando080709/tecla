// El código en pantalla: con colores, con partes que se cambian o para escribir libre.
import { el, tecla, aviso } from './dom.js';

const PARTES = new RegExp([
  /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))/,                                                     // comentarios
  /("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)/,                     // textos
  /(?<![\p{L}\d_$])(\d[\d_]*(?:\.\d+)?)(?![\p{L}\d_$])/,                                     // números
  /(?<![\p{L}\d_$.])(let|const|var|if|else|for|while|do|function|return|true|false|null|undefined|break|continue|new|class|extends|of|in|typeof|switch|case|default|try|catch|finally|throw|import|export|from|async|await|this)(?![\p{L}\d_$])/
].map((r) => r.source).join('|'), 'gu');
const CLASES = ['c-nota', 'c-texto', 'c-numero', 'c-clave'];

/** Parte el código en renglones, y cada renglón en [clase, texto]. */
export function renglones(codigo) {
  const filas = [[]];
  const agregar = (clase, texto) => {
    texto.split('\n').forEach((t, i) => {
      if (i) filas.push([]);
      if (t) filas.at(-1).push([clase, t]);
    });
  };
  let desde = 0;
  for (const m of codigo.matchAll(PARTES)) {
    if (m.index > desde) agregar('', codigo.slice(desde, m.index));
    agregar(CLASES[m.slice(1).findIndex((x) => x !== undefined)], m[0]);
    desde = m.index + m[0].length;
  }
  if (desde < codigo.length) agregar('', codigo.slice(desde));
  return filas;
}

const MARCA = '\uE000'; // ocupa el lugar de cada parte que se puede cambiar

function dibujarRenglon(partes, siguienteHueco) {
  return partes.map(([clase, texto]) => {
    const trozos = texto.split(MARCA);
    const hijos = trozos.flatMap((t, i) => (i ? [siguienteHueco(), t] : [t])).filter((x) => x !== '');
    return clase ? el('span', { class: clase }, hijos) : hijos;
  });
}

/** Código fijo. Los huecos ⬚ se llenan con lo que regrese hueco(). */
export function codigoFijo(codigo, { numeros = true, hueco } = {}) {
  return el('pre', { class: `codigo ${numeros ? 'con-numeros' : ''}` }, el('code', null,
    renglones(codigo.replaceAll('⬚', MARCA)).map((r) => el('span.renglon', null, dibujarRenglon(r, () => hueco?.() ?? '')))));
}

// ---------- código con partes que se cambian ----------

/** El código trae las partes así: let intento = ⟦5⟧; Solo eso se puede tocar. */
function editorPorPartes(codigo, { alCambiar, alEjecutar }) {
  const originales = [];
  const conMarcas = codigo.replace(/⟦([^⟧]*)⟧/g, (_, v) => {
    originales.push(v);
    return MARCA;
  });
  const campos = originales.map((v, i) => {
    const numero = /^-?\d+(\.\d+)?$/.test(v);
    const campo = el('input.parte', {
      value: v, spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', inputmode: numero ? 'decimal' : 'text', maxlength: '60',
      'aria-label': originales.length > 1 ? `Parte ${i + 1} que puedes cambiar` : 'La parte que puedes cambiar',
      oninput: () => { medir(campo); alCambiar?.(); },
      onfocus: () => campo.select(),
      onkeydown: (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          alEjecutar?.();
        }
      }
    });
    medir(campo);
    return campo;
  });
  let turno = 0;
  const nodo = el('pre.codigo.con-numeros', null, el('code', null, renglones(conMarcas).map((r) => el('span.renglon', null, dibujarRenglon(r, () => campos[turno++])))));
  return {
    nodo,
    enfocar: () => campos[0]?.focus(),
    leer: () => {
      let i = 0;
      return conMarcas.replaceAll(MARCA, () => campos[i++].value);
    },
    partes: () => campos.map((c) => c.value),
    poner: (valores) => campos.forEach((c, i) => {
      c.value = valores?.[i] ?? originales[i];
      medir(c);
    })
  };
}

const medir = (campo) => campo.style.setProperty('--letras', Math.max(1, campo.value.length));

// ---------- para escribir libre ----------

const SIMBOLOS = ['(', ')', '{', '}', '"', ';', '=', '<', '>', '+', '[', ']', '`', '$', '!', '&', '|', '%'];

function editorLibre(codigo, { alCambiar, alEjecutar }) {
  const abajo = el('code', { 'aria-hidden': 'true' });
  const campo = el('textarea.escribe', {
    spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': 'Tu código. Con la tecla Escape sales de este cuadro',
    oninput: () => { pintar(); alCambiar?.(); },
    onkeydown: teclear
  });
  const pintar = () => abajo.replaceChildren(...renglones(campo.value).map((r) => el('span.renglon', null, dibujarRenglon(r, () => ''), !r.length && '\u200b')));

  function meter(texto, { quitar = 0, regresar = 0 } = {}) {
    const { selectionStart: a, selectionEnd: b } = campo;
    campo.setRangeText(texto, a - quitar, b, 'end');
    if (regresar) campo.selectionStart = campo.selectionEnd = campo.selectionEnd - regresar;
    pintar();
    alCambiar?.();
  }

  function teclear(ev) {
    if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) {
      ev.preventDefault();
      alEjecutar?.();
    } else if (ev.key === 'Enter' && !ev.isComposing) {
      // El renglón nuevo empieza a la misma altura, o más adentro si se abrió una llave.
      ev.preventDefault();
      const antes = campo.value.slice(0, campo.selectionStart);
      const despues = campo.value.slice(campo.selectionEnd);
      const sangria = antes.slice(antes.lastIndexOf('\n') + 1).match(/^ */)[0];
      const abre = /[{([]\s*$/.test(antes);
      if (abre && /^\s*[})\]]/.test(despues.split('\n')[0])) meter(`\n${sangria}  \n${sangria}`, { regresar: sangria.length + 1 });
      else meter(`\n${sangria}${abre ? '  ' : ''}`);
    } else if (ev.key === 'Tab' && !ev.shiftKey) {
      ev.preventDefault();
      meter('  ');
    } else if (ev.key === '}') {
      const renglon = campo.value.slice(campo.value.lastIndexOf('\n', campo.selectionStart - 1) + 1, campo.selectionStart);
      if (/^ {2,}$/.test(renglon)) {
        ev.preventDefault();
        meter('}', { quitar: 2 });
      }
    }
  }

  const tira = el('div.simbolos', { 'aria-label': 'Símbolos' }, SIMBOLOS.map((s) => tecla({
    forma: 'letra', ancho: 100, num: s, tabindex: '-1', 'aria-label': `Escribir ${s}`,
    onpointerdown: (ev) => ev.preventDefault(), // para que no se cierre el teclado del teléfono
    onclick: () => escribir(s)
  })));
  /** Mete un símbolo donde está el cursor. */
  function escribir(s) {
    campo.focus();
    meter(s);
  }
  campo.value = codigo;
  pintar();
  return {
    nodo: el('div.libre', null, el('div.se-desliza', null, el('div.hoja-codigo', null, el('pre.codigo.con-numeros', null, abajo), campo)), tira),
    enfocar: () => campo.focus(),
    escribir,
    leer: () => campo.value,
    partes: () => campo.value,
    poner: (texto) => { campo.value = texto ?? codigo; pintar(); }
  };
}

export const editor = (codigo, avisos) => (codigo.includes('⟦') ? editorPorPartes : editorLibre)(codigo, avisos);

/** Cambia todo el código de golpe y deja regresar el que estaba. poner(codigo) lo escribe y lo guarda. */
export function cambiarTodo(e, nuevo, dice, poner) {
  const antes = e.partes();
  poner(nuevo);
  if (String(antes) !== String(e.partes())) return aviso(dice, { accion: 'Deshacer', alTocar: () => poner(antes), dura: 9000 });
}
