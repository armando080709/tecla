// Las partes de una lección. Cada una regresa:
//   nodo     lo que se ve
//   listo    función: ¿ya se puede continuar?
//   pide     qué falta hacer si todavía no se puede
//   accion   { num, hacer } cuando la tecla grande debe hacer otra cosa (por ejemplo, revisar)
//   teclear  función para contestar con el teclado de verdad
// ctx es la lección: guarda respuestas, quita vidas y avisa cuando algo quedó listo.
import { el, tecla, dibujo, igualar, rico, cambiarHijos, enClaude } from './dom.js';
import { cambiarTodo, codigoFijo, editor } from './editor.js';
import { ejecutar } from './ejecutor.js';
import { sonar } from './sonidos.js';
import { conTeclado } from './piezas.js';
import { probarCasos } from './casos.js';
import { camino } from './interactivos/camino.js';
import { caminata } from './interactivos/caminata.js';
import { traza } from './interactivos/traza.js';
import { explora } from './interactivos/explora.js';
import { vueltas } from './interactivos/vueltas.js';
import { maquina } from './interactivos/maquina.js';
import { fila } from './interactivos/fila.js';

const INTERACTIVOS = { camino, caminata, traza, explora, vueltas, maquina, fila };

/** Un error de programa en palabras sencillas y, abajo, como lo dice la computadora. */
export const falla = ({ linea, mensaje, original }) => el('div.linea-falla', null, el('p', null, linea ? `Renglón ${linea}. ${mensaje}` : mensaje), el('p.original', { lang: 'en' }, original));

/** Panel verde o rojo con el porqué. */
export const respuesta = (bien, { titulo, texto }, nota) => el('div', { class: `respuesta ${bien ? 'bien' : 'mal'}`, role: 'status' },
  titulo && el('h3', null, rico(titulo)), texto && el('p', null, rico(texto)), nota && el('p.respuesta-nota', null, nota));

const encabezado = (b) => [b.titulo && el('h2.t-subtitulo', null, rico(b.titulo)), b.texto && el('p', null, rico(b.texto))];

function pista(b) {
  if (!b.pista) return null;
  const n = el('div.pista', null, el('button.enlace', { type: 'button', onclick: () => cambiarHijos(n, el('p', { role: 'status' }, el('strong', null, 'Pista: '), rico(b.pista))) }, 'Dame una pista'));
  return n;
}

// ---------- explicaciones ----------

const titulo = (b, ctx) => ({ nodo: el(ctx.primero ? 'h1' : 'h2', { class: ctx.primero ? 't-titulo' : 't-subtitulo' }, rico(b.texto)) });

const texto = (b) => ({ nodo: el('p', null, rico(b.texto)) });

const lista = (b) => ({ nodo: el(b.numeros ? 'ol' : 'ul', { class: `lista ${b.numeros ? 'con-orden' : ''}` }, b.puntos.map((p) => el('li', null, rico(p)))) });

const ejemplo = (b) => ({
  nodo: el('div.placa.ejemplo', null,
    b.archivo && el('p.archivo', null, el('b', null, b.archivo), el('span', null, b.lenguaje ?? 'JavaScript')),
    codigoFijo(b.codigo, { numeros: b.numeros !== false }),
    b.resultado && el('div.resultado', null, el('p.t-nota.claro-suave', null, 'Resultado'), b.resultado.map((r) => el('p.linea-normal', null, r))))
});

const comparar = (b) => ({
  nodo: el('div.comparar', null, el('h2.t-fuerte', null, rico(b.titulo)),
    el('dl', null, b.filas.map(([codigo, dice]) => el('div', null, el('dt', null, codigo), el('dd', null, rico(dice))))))
});

/** Páginas oficiales. Se abren aparte, para no perder la lección. */
const enlaces = (b) => ({
  nodo: el('ul.enlaces-fuera', null, b.filas.map(([nombre, href, dice]) => el('li', null,
    el('a.t-fuerte', { href, target: '_blank', rel: 'noopener' }, nombre), el('span.t-nota.t-suave', null, rico(dice)))))
});

const interactivo = (b, ctx) => {
  const i = INTERACTIVOS[b.cual](b, ctx);
  return { ...i, listo: i.listo, nodo: el('div.interactivo', null, b.titulo && el('h2.t-fuerte', null, rico(b.titulo)), b.texto && el('p', null, rico(b.texto)), i.nodo) };
};

function video(b) {
  const enYouTube = `https://www.youtube.com/watch?v=${b.id}${b.desde ? `&t=${b.desde}s` : ''}`;
  const marco = el('div.placa.video-marco', null, tecla({
    ancho: 100, forma: 'letra', 'aria-label': `Ver ${b.titulo}`,
    ...(enClaude() ? { href: enYouTube, target: '_blank', rel: 'noopener' } : { onclick: ver })
  }, dibujo('play')));
  function ver() {
    if (!navigator.onLine) {
      nota.textContent = 'Ahora no hay internet, así que el video no abre. La lección se entiende sin verlo.';
      return;
    }
    nodo.classList.add('abierto');
    cambiarHijos(marco, el('iframe', {
      src: `https://www.youtube-nocookie.com/embed/${b.id}?autoplay=1&rel=0&hl=es${b.desde ? `&start=${b.desde}` : ''}`, title: b.titulo,
      allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin'
    }));
  }
  const nota = el('p.t-nota.t-suave', null, `${b.nota ?? 'En español.'} Necesita internet, pero la lección se entiende sin verlo.`);
  const nodo = el('div.video', null, marco, el('div', null, el('h2.t-fuerte', null, b.titulo), nota,
    b.canal && el('p.t-nota.t-suave', null, `Canal: ${b.canal}. `, el('a', { href: enYouTube, target: '_blank', rel: 'noopener' }, 'Abrir en YouTube'))));
  return { nodo };
}

// ---------- código para probar ----------

/** El código con sus partes ⟦ ⟧ ya llenas. */
export const conPartes = (codigo, partes) => {
  let i = 0;
  return codigo.replace(/⟦([^⟧]*)⟧/g, (_, v) => partes?.[i++] ?? v);
};

/** Después de cuántas pruebas fallidas se puede ver una solución. */
export const FALLAS_PARA_SOLUCION = { facil: 2, medio: 3, dificil: 4 };

function codigo(b, ctx) {
  const antes = ctx.guardado ?? {};
  let listo = Boolean(antes.bien);
  let seRindio = antes.bien === false; // solo en el examen
  let intentos = antes.intentos ?? 0;
  let corriendo = false;
  const espera = b.espera === undefined ? null : [b.espera].flat();

  const e = editor(b.codigo, { alEjecutar: correr, alCambiar: () => ctx.guardar({ codigo: e.partes() }, true) });
  if (antes.codigo !== undefined) e.poner(antes.codigo);

  const salida = el('div.salida', { role: 'status' }, el('p.linea-vacia', null, 'Aquí sale lo que muestre tu programa'));
  const aviso = el('div.aviso-codigo');
  const ayudas = el('div.ayudas');
  const teclaEjecutar = tecla({ ancho: 250, tono: 'sigue', clase: 'ejecutar', num: 'Ejecutar', onclick: correr });

  const renglon = (r) => el('p', { class: `linea-${r.tipo}` }, r.texto || '\u00a0');

  /** Regresa true, false o un texto que dice qué falta. */
  async function revisar(r, codigo) {
    if (r.error) return false;
    const lineas = r.salida.map((x) => x.texto);
    const bien = b.revisa ? b.revisa({ lineas, codigo, partes: e.partes() }) : espera ? lineas.length === espera.length && lineas.every((l, i) => l.trim() === espera[i]) : true;
    return bien === true && b.casos ? probarCasos(codigo, b.casos, (c) => ejecutar(c, 1500)) : bien;
  }

  async function correr() {
    if (corriendo || seRindio) return;
    corriendo = true;
    salida.classList.add('corre');
    const programa = e.leer();
    const r = await ejecutar(programa);
    const bien = await revisar(r, programa);
    corriendo = false;
    salida.classList.remove('corre');
    cambiarHijos(salida, r.salida.map(renglon), r.error && falla(r.error), !r.salida.length && !r.error && el('p.linea-vacia', null, 'Tu programa corrió, pero no mostró nada'));
    if (bien === true) {
      if (!listo) sonar('bien');
      listo = true;
      cambiarHijos(aviso, respuesta(true, { titulo: b.bien?.titulo ?? '¡Eso es!', texto: b.bien?.texto }));
      ctx.guardar({ codigo: e.partes(), bien: true, intentos });
      ponerAyudas();
      ctx.cambioListo(true);
    } else {
      intentos++;
      if (r.error) sonar('mal');
      cambiarHijos(aviso, !r.error && el('p.casi', { role: 'status' }, rico(typeof bien === 'string' ? bien : b.casi ?? 'Todavía no sale lo que buscamos. Cambia algo y vuelve a ejecutar.')));
      ctx.guardar({ codigo: e.partes(), intentos }, true);
      ponerAyudas();
    }
  }

  /** En el examen no hay pistas: se puede pasar a la siguiente y ver cómo era. */
  const comoEra = () => cambiarHijos(aviso, respuesta(false, { titulo: 'Así podía quedar', texto: b.porque ?? 'Compárala con la tuya, renglón por renglón.' }),
    el('div.panel-codigo', null, codigoFijo(Array.isArray(b.solucion) ? conPartes(b.codigo, b.solucion) : b.solucion)));
  function rendirse() {
    seRindio = true;
    ctx.guardar({ codigo: e.partes(), bien: false });
    comoEra();
    ponerAyudas();
    ctx.cambioListo(false);
  }

  const poner = (partes) => { e.poner(partes); ctx.guardar({ codigo: e.partes() }, true); };
  const alOriginal = () => el('button.enlace', { type: 'button', onclick: () => cambiarTodo(e, null, 'Regresó el código original.', poner) }, 'Volver al código original');

  let pidioPista = false;
  function ponerAyudas() {
    if (ctx.examen) {
      cambiarHijos(ayudas, !listo && !seRindio && el('div.ayudas-fila', null,
        el('button.enlace', { type: 'button', onclick: rendirse }, 'No me sale. Ver cómo era'),
        alOriginal()));
      return;
    }
    const hayPista = b.pista && !pidioPista && !listo;
    const haySolucion = b.solucion && !listo && intentos >= FALLAS_PARA_SOLUCION[ctx.nivel];
    cambiarHijos(ayudas,
      pidioPista && !listo && el('p', { role: 'status' }, el('strong', null, 'Pista: '), rico(b.pista)),
      el('div.ayudas-fila', null,
        hayPista && el('button.enlace', { type: 'button', onclick: () => { pidioPista = true; ponerAyudas(); } }, 'Dame una pista'),
        haySolucion && el('button.enlace', { type: 'button', onclick: () => cambiarTodo(e, b.solucion, 'Esta es una forma de hacerlo. Ejecútala para ver qué sale.', poner) }, 'Ver una solución'),
        alOriginal()));
  }
  ponerAyudas();
  if (listo) cambiarHijos(aviso, respuesta(true, { titulo: b.bien?.titulo ?? '¡Eso es!', texto: b.bien?.texto }));
  if (seRindio) comoEra();

  return {
    nodo: el('div.probar', null, encabezado(b),
      el('div.placa.editor', null,
        el('p.archivo', null, el('b', null, b.archivo ?? 'programa.js'), el('span', null, 'JavaScript')),
        e.nodo,
        el('div.editor-abajo', null, el('div.resultado', null, el('p.t-nota.claro-suave', null, 'Resultado'), salida), teclaEjecutar)),
      aviso, ayudas,
      b.guia !== false && conTeclado() && ctx.guia && el('div.guia', null, el('p.t-nota.t-suave', null, '¿Practicas en VS Code? Deja la lección en una ventana angosta, a un lado.'), tecla({ ancho: 200, num: 'Modo guía', onclick: ctx.guia }))),
    listo: () => listo || seRindio,
    pide: b.pide ?? 'Primero haz que tu programa muestre lo que se pide.'
  };
}

// ---------- preguntas ----------

/** Lo que comparten las preguntas de elegir: una sola respuesta, con su porqué. */
function pregunta(b, ctx, dibujar) {
  let elegida = ctx.guardado?.elegida ?? null;
  let nota = '';
  let nodo;
  const contestar = (i) => {
    if (elegida !== null || !ctx.puede()) return;
    elegida = i;
    const bien = i === b.correcta;
    nota = ctx.contestar(bien);
    ctx.guardar({ elegida, bien });
    nodo = igualar(nodo, armar());
    ctx.cambioListo(bien);
  };
  const armar = () => {
    const bien = elegida === b.correcta;
    const porque = bien ? b.bien : (b.mal?.[elegida] ?? b.mal);
    return el('div.pregunta-bloque', null, encabezado(b), dibujar({ elegida, contestar }, elegida !== null && respuesta(bien, porque, nota)), elegida === null && pista(b));
  };
  nodo = armar();
  return { nodo, contestar, listo: () => elegida !== null, pide: 'Primero contesta la pregunta.', yaContesto: () => elegida !== null };
}

const tonoDe = (i, elegida, correcta) => (elegida === null ? 'porhacer' : i === correcta ? 'bien' : i === elegida ? 'tomate' : 'porhacer');

/** Falta un pedacito de código y se elige con teclas grandes. */
function hueco(b, ctx) {
  const p = pregunta(b, ctx, ({ elegida, contestar }, porque) => [
    el('div.panel-codigo', null, codigoFijo(b.codigo, {
      numeros: false,
      hueco: () => el('span', { class: `hueco ${elegida === null ? '' : elegida === b.correcta ? 'bien' : 'mal'}` }, elegida === null ? '\u00a0' : b.opciones[elegida][0])
    })),
    el('div.hueco-abajo', null,
      el('div.hueco-teclas', { role: 'group', 'aria-label': 'Opciones' }, b.opciones.map(([simbolo, nombre], i) => el('div', null,
        tecla({ ancho: 100, forma: 'letra', clase: simbolo.length > 3 ? 'larga' : '', tono: tonoDe(i, elegida, b.correcta), presionada: i === elegida, num: simbolo, 'aria-label': `${nombre}, ${simbolo}`, 'aria-disabled': elegida !== null && i !== elegida && i !== b.correcta && 'true', onclick: () => contestar(i) }),
        el('p.t-nota.t-fuerte', null, nombre),
        elegida !== null && i === b.correcta && el('p.t-nota.es-correcta', null, 'correcta'),
        elegida !== null && i === elegida && i !== b.correcta && el('p.t-nota.es-tuya', null, 'la tuya')))),
      porque)
  ]);
  return {
    ...p,
    teclear: (ev) => {
      if (p.yaContesto() || ev.key.length !== 1) return false;
      const i = b.opciones.findIndex(([s]) => s.toLowerCase().startsWith(ev.key.toLowerCase()));
      if (i < 0 || b.opciones.filter(([s]) => s.toLowerCase().startsWith(ev.key.toLowerCase())).length > 1) return false;
      p.contestar(i);
      return true;
    }
  };
}

/** Opciones con texto: A, B, C. */
function opciones(b, ctx) {
  const p = pregunta(b, ctx, ({ elegida, contestar }, porque) => [
    b.codigo && el('div.panel-codigo', null, codigoFijo(b.codigo, { numeros: false })),
    el('div.opciones', { role: 'group', 'aria-label': 'Opciones' }, b.opciones.map((o, i) => el('button', {
      type: 'button', class: `opcion ${elegida === null ? '' : i === b.correcta ? 'es-correcta' : i === elegida ? 'es-tuya' : 'otra'}`, 'aria-disabled': elegida !== null && 'true', onclick: () => contestar(i)
    },
    el('span', { class: `tecla letra ${i === elegida ? 'presionada' : ''}`, dataset: { ancho: 100, tono: tonoDe(i, elegida, b.correcta) } }, el('span.tecla-cara', null, el('span.tecla-num', null, 'ABCDE'[i]))),
    el('span.opcion-texto', null, el('span', null, rico(o)), elegida !== null && i === b.correcta && el('small', null, 'correcta'), elegida !== null && i === elegida && i !== b.correcta && el('small', null, 'la tuya'))))),
    porque
  ]);
  return {
    ...p,
    teclear: (ev) => {
      const i = 'abcde'.indexOf(ev.key.toLowerCase());
      if (p.yaContesto() || i < 0 || i >= b.opciones.length || ev.key.length !== 1) return false;
      p.contestar(i);
      return true;
    }
  };
}

/** Revuelve siempre igual para la misma pregunta y nunca la deja ya resuelta. */
function revolver(n, semilla) {
  const orden = Array.from({ length: n }, (_, i) => i);
  let s = [...semilla].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  for (let i = n - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) >>> 0;
    const j = Math.floor((s / 4294967296) * (i + 1));
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  if (orden.every((x, i) => x === i)) orden.push(orden.shift());
  return orden;
}

/** Poner renglones en orden. */
function ordenar(b, ctx) {
  const n = b.piezas.length;
  const revuelto = revolver(n, b.piezas.join('') + (ctx.repetida ?? ''));
  let puestas = ctx.guardado?.puestas ?? [];
  let resuelto = ctx.guardado?.bien ?? null; // null: falta revisar
  let nota = '';
  let nodo;
  // Dos renglones con el mismo texto valen igual.
  const estaBien = () => puestas.length === n && puestas.every((p, i) => b.piezas[p] === b.piezas[i]);
  const cambiar = (fn) => {
    if (resuelto !== null) return;
    fn();
    ctx.guardar({ puestas }, true);
    nodo = igualar(nodo, armar());
    ctx.cambioListo();
  };
  const revisar = () => {
    resuelto = estaBien();
    nota = ctx.contestar(resuelto);
    ctx.guardar({ puestas, bien: resuelto });
    nodo = igualar(nodo, armar());
    ctx.cambioListo(resuelto);
  };
  const pinta = (i) => (b.codigo ? codigoFijo(b.piezas[i], { numeros: false }) : rico(b.piezas[i]));
  const armar = () => el('div.pregunta-bloque', null, encabezado(b),
    el('ol', { class: `placa orden ${b.codigo ? 'de-codigo' : ''}`, 'aria-label': 'Tu orden' }, Array.from({ length: n }, (_, i) => {
      const p = puestas[i];
      const marca = resuelto === null || p === undefined ? '' : b.piezas[p] === b.piezas[i] ? 'bien' : 'mal';
      return el('li', { class: marca }, p === undefined
        ? el('span.lugar', null, i === puestas.length ? 'Toca lo que va aquí' : '\u00a0')
        : el('button.puesta', { type: 'button', 'aria-label': `Quitar: ${b.piezas[p]}`, 'aria-disabled': resuelto !== null && 'true', onclick: () => cambiar(() => { puestas = puestas.filter((x) => x !== p); }) }, pinta(p)));
    })),
    resuelto === null && el('div.piezas', { role: 'group', 'aria-label': 'Lo que falta ordenar' }, revuelto.map((i) => el('button', {
      type: 'button', class: `pieza ${puestas.includes(i) ? 'usada' : ''}`, disabled: puestas.includes(i), onclick: () => cambiar(() => { puestas = [...puestas, i]; })
    }, pinta(i)))),
    resuelto !== null && respuesta(resuelto, resuelto ? b.bien : b.mal, nota),
    resuelto === false && el('div.panel-codigo', null, el('p.t-nota.t-fuerte', null, 'Va así:'), b.codigo ? codigoFijo(b.piezas.join('\n')) : el('ol.lista.con-orden', null, b.piezas.map((x) => el('li', null, rico(x))))),
    resuelto === null && pista(b));
  nodo = armar();
  return {
    nodo,
    listo: () => resuelto !== null,
    pide: 'Primero pon todo en orden.',
    get accion() { return resuelto === null && puestas.length === n ? { num: 'Revisar', hacer: revisar } : null; }
  };
}

const TIPOS = { titulo, texto, lista, ejemplo, comparar, enlaces, interactivo, video, codigo, hueco, opciones, ordenar };

export const ES_PREGUNTA = new Set(['hueco', 'opciones', 'ordenar']);

export const crearBloque = (b, ctx) => TIPOS[b.tipo](b, ctx);
