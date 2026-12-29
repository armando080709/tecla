// Ayudas para armar la pantalla: elementos, teclas, dibujos y ventanitas.

/** el('div.fila', { onclick }, hijos...) crea un elemento. Nunca mete texto como HTML. */
export function el(tipo, props, ...hijos) {
  const [etiqueta, ...clases] = tipo.split('.');
  const n = document.createElement(etiqueta || 'div');
  if (clases.length) n.className = clases.join(' ');
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'style') {
      for (const [p, x] of Object.entries(v)) if (x !== undefined && x !== null) n.style.setProperty(p, x);
    } else if (k === 'dataset') {
      for (const [p, x] of Object.entries(v)) if (x !== undefined && x !== null) n.dataset[p] = x;
    } else if (k === 'class') {
      n.className += ` ${v}`;
    } else if (k.startsWith('on')) {
      const evento = k.slice(2);
      (n.alPasar ??= {})[evento] = v;
      n.addEventListener(evento, despachar);
    } else if (k === 'value') {
      n.value = v;
    } else {
      n.setAttribute(k, v === true ? '' : v);
    }
  }
  poner(n, hijos);
  return n;
}

export function poner(n, hijos) {
  for (const h of hijos.flat(Infinity)) if (h !== undefined && h !== null && h !== false && h !== '') n.append(h);
  return n;
}

export function cambiarHijos(n, ...hijos) {
  n.replaceChildren();
  return poner(n, hijos);
}

// Cada elemento guarda qué hacer en cada evento, para que igualar() pueda pasarlo de uno a otro.
function despachar(ev) {
  return this.alPasar?.[ev.type]?.call(this, ev);
}

/**
 * Deja lo que ya está en pantalla igual a lo nuevo, tocando solo lo que cambió.
 * Así no se pierde el foco y las teclas se hunden y suben con su animación.
 */
export function igualar(viejo, nuevo) {
  const otro = viejo.nodeType !== nuevo.nodeType || viejo.nodeName !== nuevo.nodeName || viejo.dataset?.clave !== nuevo.dataset?.clave;
  if (otro) {
    viejo.replaceWith(nuevo);
    return nuevo;
  }
  if (viejo.nodeType !== Node.ELEMENT_NODE) {
    if (viejo.data !== nuevo.data) viejo.data = nuevo.data;
    return viejo;
  }
  if (viejo instanceof SVGElement) {
    if (viejo.isEqualNode(nuevo)) return viejo;
    viejo.replaceWith(nuevo);
    return nuevo;
  }
  for (const a of [...viejo.attributes]) if (!nuevo.hasAttribute(a.name)) viejo.removeAttribute(a.name);
  for (const a of nuevo.attributes) if (viejo.getAttribute(a.name) !== a.value) viejo.setAttribute(a.name, a.value);
  viejo.alPasar = nuevo.alPasar;
  for (const evento of Object.keys(nuevo.alPasar ?? {})) viejo.addEventListener(evento, despachar);
  const antes = [...viejo.childNodes];
  const ahora = [...nuevo.childNodes];
  ahora.forEach((h, i) => (antes[i] ? igualar(antes[i], h) : viejo.append(h)));
  for (const sobra of antes.slice(ahora.length)) sobra.remove();
  return viejo;
}

/** Texto con `código` y **negritas**. */
export function rico(texto) {
  return String(texto).split(/(`[^`]+`|\*\*[^*]+\*\*)/).filter(Boolean).map((t) => {
    if (t.startsWith('`')) return el('code', { class: t.length < 25 && 'junto' }, t.slice(1, -1)); // lo corto no se parte en dos renglones
    if (t.startsWith('**')) return el('strong', null, t.slice(2, -2));
    return t;
  });
}

// ---------- dibujos ----------

const DIBUJOS = {
  corazon: '<path fill="currentColor" d="m12 21.2-8.4-8.3c-2.5-2.5-2.4-6.5.2-8.7 2.4-2 5.9-1.7 8.2.9 2.3-2.6 5.8-2.9 8.2-.9 2.6 2.2 2.7 6.2.2 8.7z"/>',
  moneda: '<circle cx="12" cy="12" r="11" fill="#c98a00"/><circle cx="12" cy="11" r="10" fill="#ffc233"/><rect x="7.6" y="6.6" width="8.8" height="8.8" rx="2.4" fill="#c98a00"/>',
  palomita: '<path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  candado: '<rect x="4" y="10.5" width="16" height="11" rx="2.6" fill="currentColor"/><path d="M7.75 11V7.5a4.25 4.25 0 0 1 8.5 0V11" fill="none" stroke="currentColor" stroke-width="2.6"/>',
  play: '<path d="M7 3.5v17L21 12z" fill="currentColor"/>',
  cruz: '<rect x="8.5" y="2" width="7" height="20" rx="1.5" fill="currentColor"/><rect x="2" y="8.5" width="20" height="7" rx="1.5" fill="currentColor"/>',
  borrar: '<path d="M8.6 5.5h10.9a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H8.6L3 12zM11 9.3l5.4 5.4M16.4 9.3 11 14.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  arriba: '<path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
  abajo: '<path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
  izquierda: '<path d="M20 12H5M11.5 5.5 5 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
  derecha: '<path d="M4 12h15M12.5 5.5 19 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
  enter: '<path d="M19 5v6a2.5 2.5 0 0 1-2.5 2.5H5M9.5 9 5 13.5 9.5 18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
};

export function dibujo(nombre, clase = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', `dibujo ${clase}`);
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = DIBUJOS[nombre];
  return s;
}

export const imagen = (src, clase, alt = '') => el('img', { class: clase, src: `img/${src}`, alt, draggable: 'false', decoding: 'async' });

// ---------- teclas ----------

/**
 * Una tecla que se puede tocar.
 * forma: 'mapa' (número y nombre a la izquierda), 'accion' (un texto al centro), 'letra' (símbolo grande), 'barra' (dos textos al centro)
 * tono: hecha | sigue | porhacer | elegida | apagada | bien | tomate
 * ancho / anchoTel: qué imagen usar, en centésimas de tecla (100 = una tecla normal)
 */
export function tecla({ forma = 'accion', tono = 'porhacer', ancho = 200, anchoTel, num, nom, clase = '', presionada, ...props }, ...extra) {
  return el(props.href ? 'a' : 'button', {
    type: props.href ? undefined : 'button',
    draggable: props.href ? 'false' : undefined,
    ...props,
    class: `tecla ${forma} ${presionada ? 'presionada' : ''} ${clase}`,
    dataset: { tono, ancho, tel: anchoTel, ...props.dataset }
  },
  el('span.tecla-cara', null,
    num !== undefined && num !== null && el('span.tecla-num', null, num),
    nom !== undefined && nom !== null && el('span.tecla-nom', null, nom),
    extra));
}

/** Teclita de adorno, para mostrar avance. No se toca. */
export const teclita = (tono, clase = '') => el('span', { class: `teclita ${clase}`, dataset: { tono, ancho: 100 }, 'aria-hidden': 'true' });

export const corazones = (cuantas, max = 5) => el('span.corazones', { role: 'img', 'aria-label': `${cuantas} de ${max} vidas` },
  Array.from({ length: max }, (_, i) => dibujo('corazon', i < cuantas ? 'lleno' : 'vacio')));

export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

// ---------- ventanitas ----------

/** Ventana encima de la pantalla. Se cierra con Esc, tocando afuera o con una de sus teclas. */
export function ventana({ titulo, clase = '', alCerrar, contenido = [], teclas = [] }) {
  const id = `v${Math.round(performance.now())}`;
  const d = el('dialog', { class: `ventana ${clase}`, 'aria-labelledby': id },
    el('div.ventana-dentro', null,
      el('h2.t-titulo', { id, tabindex: '-1' }, titulo),
      contenido,
      teclas.length > 0 && el('div.ventana-teclas', null, teclas)));
  d.addEventListener('click', (ev) => {
    if (ev.target === d) d.close();
  });
  d.addEventListener('close', () => {
    d.remove();
    alCerrar?.();
  });
  document.body.append(d);
  d.showModal();
  return d;
}

/** true cuando está abierta como página privada dentro de Claude. Ahí no se puede instalar, ni poner videos adentro, ni bajar archivos sin pedirlo. */
export const enClaude = () => typeof window.claude?.use === 'function';

/** Lo que ofrece la app de Android (herramientas/android). undefined en el navegador. */
export const android = () => window.TeclaAndroid;

/** Guarda un archivo en las descargas del dispositivo. Da true, o un texto que dice por qué no se pudo. */
export async function bajarArchivo(nombre, texto, tipo) {
  if (enClaude()) {
    try {
      await (await window.claude.use('downloads')).save({ filename: nombre, data: new Blob([texto], { type: tipo }) });
      return true;
    } catch (e) {
      return e?.code === 'declined' ? 'No se guardó el archivo.' : 'Aquí no se pudo guardar el archivo. Abre este enlace en Chrome y vuelve a intentarlo.';
    }
  }
  if (android()) {
    const como = await new Promise((listo) => {
      window.alGuardarEnAndroid = listo;
      android().guardar(nombre, texto, tipo);
    });
    return como === 'listo' || (como === 'cancelado' ? 'No se guardó el archivo.' : 'No se pudo guardar el archivo ahí. Vuelve a intentarlo y elige otra carpeta.');
  }
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
  el('a', { href: url, download: nombre }).click();
  setTimeout(() => URL.revokeObjectURL(url), 20000);
  return true;
}

/** Aviso corto abajo de la pantalla. */
export function aviso(texto, { accion, alTocar, dura = accion ? 0 : 4500 } = {}) {
  document.querySelector('.aviso')?.remove();
  const n = el('div.aviso', { role: 'status' }, el('p', null, texto),
    accion && tecla({ num: accion, ancho: 200, tono: 'sigue', onclick: () => { n.remove(); alTocar?.(); } }));
  document.body.append(n);
  if (dura) setTimeout(() => n.remove(), dura);
  return n;
}
