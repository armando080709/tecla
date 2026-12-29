// El mapa: tu avance es un teclado que vas armando. Una fila por etapa, una tecla por tema.
import { el, tecla, teclita, dibujo, imagen, ventana, plural } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { NIVELES, NOMBRE_NIVEL, cuantasHechas, etapaCompleta, examenAprobado, leccionHecha, proyectoHecho, racha } from '../reglas.js';
import { ETAPAS, FINAL, buscarTema } from '../../contenido/ruta.js';
import { META } from '../../contenido/secciones.js';
import { anchoGrande, cabecera, cuentas, enCamino, interruptor, menuDeAbajo, siguiente, teclasDeNivel } from '../piezas.js';

const ponerNivel = (nivel) => cambiar((e) => { e.nivel = nivel; });

const NOMBRES_CORTOS = { facil: 'fácil', medio: 'medio', dificil: 'difícil' };

// ---------- qué pasa al tocar ----------

function abrirTema(tema) {
  const e = ver();
  if (tema.niveles.includes(e.nivel)) {
    location.hash = `#/leccion/${tema.id}`;
    return;
  }
  const otros = tema.niveles.map((n) => NOMBRES_CORTOS[n]);
  enCamino(`${tema.id} ${tema.nombre} está en camino`, otros.length
    ? `En nivel ${NOMBRES_CORTOS[e.nivel]} todavía no está hecha. Sí la puedes tomar en ${otros.join(' y ')}: cambia el nivel arriba del teclado.`
    : `${tema.gancho} Esta lección todavía no está hecha. Las que ya están son ${listas()}.`);
}

const listas = () => ETAPAS.flatMap((x) => x.temas).filter((t) => t.niveles.length)
  .map((t) => `${t.id}${t.niveles.length < 3 ? ` (en ${t.niveles.map((n) => NOMBRES_CORTOS[n]).join(' y ')})` : ''}`).join(' y ');

/** Abre lo que sigue: una lección, el examen o el proyecto. */
export function seguirCon(sig) {
  if (sig.tipo === 'leccion') abrirTema(buscarTema(sig.id).tema);
  else location.hash = sig.href;
}

export function abrirEtapa(etapa) {
  const e = ver();
  const v = ventana({
    titulo: `Etapa ${etapa.n}. ${etapa.nombre}`,
    contenido: [
      etapa.pronto && el('p', null, 'Próximamente. Esto es lo que vas a aprender:'),
      el('ul.temario', null, etapa.temas.map((t) => el('li', null, el('b', null, t.id), t.nombre,
        !etapa.pronto && el('span.hechas-en', { 'aria-label': nivelesHechos(e, t.id) || undefined }, NIVELES.map((n) => leccionHecha(e, t.id, n) && teclita('hecha')))))),
      el('p', null, 'Al final hay un examen y un proyecto: ', el('strong', null, etapa.proyecto), '. Con el proyecto ganas la tecla de esta etapa.')
    ],
    teclas: [tecla({ ancho: 300, tono: 'sigue', num: 'Entendido', onclick: () => v.close() })]
  });
}

const nivelesHechos = (e, id) => {
  const n = NIVELES.filter((x) => leccionHecha(e, id, x)).map((x) => NOMBRES_CORTOS[x]);
  return n.length ? `Hecha en ${n.join(' y ')}` : '';
};

export function abrirFinal() {
  const v = ventana({
    titulo: FINAL.nombre,
    contenido: [
      el('p', null, 'Se abre al terminar programación, animación e IA. Tiene exámenes finales y eliges un proyecto grande:'),
      el('dl.opciones-final', null, FINAL.opciones.map(([a, b]) => [el('dt', null, a), el('dd', null, b)])),
      el('p', null, FINAL.regla)
    ],
    teclas: [tecla({ ancho: 300, tono: 'sigue', num: 'Entendido', onclick: () => v.close() })]
  });
}

const abrirExamen = (etapa) => { location.hash = `#/examen/${etapa.n}`; };
const abrirProyecto = (etapa) => { location.hash = `#/proyecto/${etapa.n}`; };

// ---------- Esc ----------

/** Esc te dice cómo va tu racha. */
function saludo() {
  const r = racha(ver());
  if (r.hoyHecho) return r.dias === 1 ? 'Hoy el cable ya dio su primera vuelta. Mañana le damos otra.' : `Van ${r.dias} vueltas de cable. Hoy ya cumpliste.`;
  if (r.dias) return `Llevas ${plural(r.dias, 'día', 'días')}. Termina una lección hoy o me escapo.`;
  if (r.seEscapo) return 'Me solté. Termina una lección y volvemos a empezar la racha.';
  return 'Soy Esc. Termina una lección cada día y no me escapo.';
}

let hablaHasta = 0;
let hablaReloj;

function teclaEsc(repintar) {
  const habla = Date.now() < hablaHasta;
  return el('div.mapa-esc', null,
    el('button.esc-boton', {
      type: 'button', 'aria-label': 'Esc, tu racha',
      onclick: () => {
        hablaHasta = habla ? 0 : Date.now() + 6000;
        clearTimeout(hablaReloj);
        hablaReloj = setTimeout(repintar, 6050);
        repintar();
      }
    }, imagen(habla ? 'esc-feliz.webp' : 'esc.webp', 'esc-cara')),
    el('p.globo', { role: 'status', hidden: !habla }, habla && saludo()));
}

// ---------- teclas del mapa ----------

function tonos(e, etapa, sig) {
  return {
    tema: (t) => (sig?.tipo === 'leccion' && sig.id === t.id ? 'sigue' : leccionHecha(e, t.id, e.nivel) ? 'hecha' : 'porhacer'),
    examen: sig?.tipo === 'examen' && sig.etapa === etapa.n ? 'sigue' : examenAprobado(e, etapa.n, e.nivel) ? 'hecha' : 'porhacer',
    proyecto: sig?.tipo === 'proyecto' && sig.etapa === etapa.n ? 'sigue' : proyectoHecho(e, etapa.n) ? 'hecha' : 'porhacer',
    etapa: etapaCompleta(e, etapa) ? 'hecha' : 'porhacer'
  };
}

const teclaTema = (t, tono, extra = {}) => tecla({
  forma: 'mapa', ancho: tono === 'sigue' ? 125 : 100, anchoTel: 100, tono, num: t.id, nom: t.nombre,
  'aria-label': `${t.id} ${t.nombre}. ${{ hecha: 'Hecha', sigue: 'La que sigue', porhacer: 'Por hacer' }[tono]}`,
  onclick: () => abrirTema(t), ...extra
});

const teclaProyecto = (etapa, tono, extra = {}) => tecla({
  forma: 'mapa', clase: 'con-bola', ancho: tono === 'sigue' ? 200 : 175, anchoTel: 300, tono, num: 'Proyecto', nom: etapa.proyecto,
  onclick: () => abrirProyecto(etapa), ...extra
}, imagen('bola.webp', 'bola'));

const vasEn = (e, etapa) => `Vas ${cuantasHechas(e, etapa, e.nivel)} de ${etapa.temas.length} en ${NOMBRES_CORTOS[e.nivel]}`;

// ---------- tablero en la computadora ----------

const fila = (clase, ...celdas) => el('div', { class: `fila ${clase}` }, celdas);
const celda = (u, contenido, clase = '') => el('div', { class: `celda ${clase}`, style: { '--u': u } }, contenido);

function tableroGrande(e, sig, repintar) {
  const [bases, ...otras] = ETAPAS;
  const t = tonos(e, bases, sig);
  const alta = (tono) => (tono === 'sigue' ? 'alta' : '');
  const mas = (tono) => (tono === 'sigue' ? 0.25 : 0);
  return el('div.placa.mapa-placa', null,
    fila('niveles',
      celda(2, teclaEsc(repintar), 'de-esc'),
      teclasDeNivel({ nivel: e.nivel, alElegir: ponerNivel }).map((k) => celda(1.5, k)),
      el('ul.leyenda', { 'aria-label': 'Qué significa cada color' },
        [['hecha', 'Hecha'], ['sigue', 'La que sigue'], ['porhacer', 'Por hacer']].map(([tono, nombre]) => el('li', null, teclita(tono), nombre)),
        el('li', null, interruptor('var(--cod-numero)'), 'Próximamente'))),
    fila('',
      celda(sig?.etapa === 1 ? 1.75 : 2, tecla({ forma: 'mapa', ancho: 175, tono: t.etapa, num: `1 ${bases.nombre}`, nom: vasEn(e, bases), onclick: () => abrirEtapa(bases) })),
      bases.temas.map((x) => { const k = t.tema(x); return celda(1 + mas(k), teclaTema(x, k), alta(k)); }),
      celda(1.25 + mas(t.examen), tecla({ forma: 'mapa', ancho: t.examen === 'sigue' ? 150 : 125, tono: t.examen, num: 'Examen', nom: 'Etapa 1', onclick: () => abrirExamen(bases) }), alta(t.examen)),
      celda(1.75 + mas(t.proyecto), teclaProyecto(bases, t.proyecto), alta(t.proyecto))),
    otras.map((etapa) => fila('pronto',
      celda(etapa.ancho, tecla({ forma: 'mapa', ancho: etapa.ancho * 100, tono: 'apagada', num: `${etapa.n} ${etapa.nombre}`, nom: etapa.proyecto, 'aria-label': `Etapa ${etapa.n}, ${etapa.nombre}. Próximamente`, onclick: () => abrirEtapa(etapa) })),
      Array.from({ length: etapa.temas.length + 1 }, () => celda(1, interruptor(etapa.tallo), 'hueca')),
      el('div.celda.hueca.resto', null, interruptor(etapa.tallo, true)))),
    fila('final', celda(7, tecla({ forma: 'barra', ancho: 700, tono: 'apagada', num: FINAL.nombre, nom: 'Se abre al terminar programación, animación e IA', onclick: abrirFinal }))));
}

// ---------- tablero en el teléfono ----------

function tableroChico(e, sig) {
  const [bases, ...otras] = ETAPAS;
  const t = tonos(e, bases, sig);
  const alta = (tono) => (tono === 'sigue' ? 'alta' : '');
  return el('div.placa.mapa-placa.chica', null,
    teclasDeNivel({ nivel: e.nivel, alElegir: ponerNivel, anchoTel: 125 }).map((k) => el('div.celda', null, k)),
    el('div.celda.completa', null, tecla({ forma: 'mapa', ancho: 300, tono: t.etapa, num: `1 ${bases.nombre}`, nom: vasEn(e, bases), onclick: () => abrirEtapa(bases) })),
    bases.temas.map((x) => { const k = t.tema(x); return el('div', { class: `celda ${alta(k)}` }, teclaTema(x, k)); }),
    el('div', { class: `celda ${alta(t.examen)}` }, tecla({ forma: 'mapa', ancho: 100, tono: t.examen, num: 'Examen', nom: 'Etapa 1', onclick: () => abrirExamen(bases) })),
    el('div', { class: `celda completa ${alta(t.proyecto)}` }, teclaProyecto(bases, t.proyecto)),
    el('section.proximas', null,
      el('h2.t-subtitulo', null, 'Próximamente'),
      otras.map((etapa) => el('button.proxima', { type: 'button', onclick: () => abrirEtapa(etapa) },
        el('span.t-nota.t-fuerte', null, `${etapa.n} ${etapa.nombre}`),
        el('span.tira', null, Array.from({ length: etapa.temas.length + 1 }, () => interruptor(etapa.tallo)), interruptor(etapa.tallo, true)),
        el('span.t-nota.claro-suave', null, `Proyecto: ${etapa.proyecto}`)))),
    el('div.celda.completa.final', null, tecla({ forma: 'barra', ancho: 500, tono: 'apagada', num: FINAL.nombre, nom: 'Se abre al terminar todo', onclick: abrirFinal })));
}

const enMinuscula = (t) => t[0].toLowerCase() + t.slice(1);

/** Lo que se eligió la primera vez, y cómo cambiarlo. */
function tuMeta(e) {
  const meta = META[e.ruta.meta];
  return el('p.tu-meta', null,
    meta?.etapa ? `Tu meta es ${enMinuscula(meta.frase)} (${meta.etapa}). Primero van las Bases, que sirven para todo.` : 'Las Bases sirven para todo. Si ya sabes qué quieres hacer, dímelo.',
    el('a', { href: '#/inicio' }, meta?.etapa ? 'Cambiar' : 'Elegir qué quiero hacer'));
}

// ---------- pantalla ----------

export const mapa = ({ repintar }) => ({
  titulo: 'Mapa',
  fondo: 'tapete',
  dibujar() {
    const e = ver();
    const sig = siguiente(e);
    const grande = anchoGrande.matches;
    return el('div.pantalla.mapa', { dataset: { clave: grande ? 'grande' : 'chica' } },
      grande ? cabecera('mapa') : el('header.cabecera', null, cuentas(e), seccionesChicas('mapa')),
      el('main', { id: 'principal', tabindex: '-1' },
        el('section.sigue-con', null,
          el('div', null,
            el('h1.t-titulo-grande', null, sig ? `Sigue con ${sig.nombre}` : 'Terminaste todo lo que hay'),
            el('p', null, sig ? sig.detalle : 'La siguiente etapa viene en camino. Mientras, repasa una lección para no perder tu racha.')),
          sig && tecla({
            ancho: 300, tono: 'sigue', clase: 'empezar', anchoTel: 500,
            num: `${sig.empezada ? 'Seguir' : 'Empezar'} ${{ leccion: 'lección', examen: 'examen', proyecto: 'proyecto' }[sig.tipo]}`,
            onclick: () => seguirCon(sig)
          })),
        el('section.caja', { 'aria-label': `Programación, nivel ${NOMBRE_NIVEL[e.nivel]}` },
          el('div.caja-dentro', null, grande ? tableroGrande(e, sig, repintar) : tableroChico(e, sig))),
        tuMeta(e)),
      !grande && menuDeAbajo('mapa'));
  }
});

export const seccionesChicas = (activa) => el('nav.secciones', { 'aria-label': 'Secciones' },
  el('a', { href: '#/mapa', 'aria-current': activa === 'mapa' && 'page' }, 'Programación'),
  el('a', { href: '#/seccion/animacion', 'aria-current': activa === 'animacion' && 'page' }, 'Animación', el('small', null, ' pronto')),
  el('a', { href: '#/seccion/ia', 'aria-current': activa === 'ia' && 'page' }, 'IA', el('small', null, ' pronto')));
