// Perfil: quién eres, tu racha, tus teclas de colección y cómo vas en cada nivel.
import { el, tecla, teclita, dibujo, imagen, corazones, plural, ventana, aviso } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { NIVELES, NOMBRE_NIVEL, REGLAS, cuantasHechas, leccionHecha, queSigue, racha, semana, vidasAhora } from '../reglas.js';
import { ETAPAS, FINAL, buscarTema } from '../../contenido/ruta.js';
import { META } from '../../contenido/secciones.js';
import { anchoGrande, cabecera, carrera, cuentas, dibujoPersona, espera, fecha, inicial, menuDeAbajo, siguiente, teclaDeVida } from '../piezas.js';
import { guardarCopia, pedirCopia, borrarTodo } from '../copia.js';
import { instalar, sePuedeInstalar } from '../instalar.js';
import { abrirEtapa, abrirFinal, seguirCon } from './mapa.js';

// ---------- quién eres ----------

function quienEres(e) {
  const { nombre, usuario, bio, meta } = e.perfil;
  const miMeta = meta || META[e.ruta.meta]?.frase;
  return el('section.quien-eres', null,
    el('div.presenta', null,
      tecla({ forma: 'letra', clase: 'retrato', ancho: 100, tono: 'hecha', num: inicial(e) || dibujoPersona(), tabindex: '-1', 'aria-hidden': 'true', onclick: editar }),
      el('div', null,
        el('h1.t-titulo-grande', null, nombre || 'Tu perfil'),
        usuario && el('p.t-nota.t-suave', null, `@${usuario}`))),
    el('p.bio', null, bio || (nombre ? 'Cuenta algo de ti: qué te gusta y qué quieres hacer.' : 'Ponle tu nombre y escribe qué quieres lograr. Solo se guarda en este dispositivo.')),
    miMeta && el('div', null, el('h2.t-nota.t-fuerte', null, 'Mi meta'), el('p', null, miMeta)),
    el('div.perfil-teclas', null,
      tecla({ ancho: 250, num: 'Editar perfil', onclick: editar }),
      tecla({ ancho: 250, num: 'Personalizar', href: '#/personalizar' })));
}

const CAMPOS = [
  ['nombre', 'Nombre', { maxlength: 40, autocomplete: 'off' }],
  ['usuario', 'Usuario', { maxlength: 20, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' }],
  ['bio', 'Sobre ti', { maxlength: 180, rows: 3 }, 'textarea'],
  ['meta', 'Mi meta', { maxlength: 90, rows: 2, placeholder: 'Por ejemplo: publicar un juego en Roblox' }, 'textarea']
];

function editar() {
  const { perfil } = ver();
  const forma = el('form.formulario', {
    id: 'forma-perfil',
    onsubmit: (ev) => {
      ev.preventDefault();
      const datos = new FormData(forma);
      cambiar((e) => {
        for (const [id] of CAMPOS) e.perfil[id] = String(datos.get(id)).trim().replace(/[ \t]+/g, ' ');
        e.perfil.usuario = e.perfil.usuario.replace(/[@\s]/g, '').toLowerCase();
      });
      v.close();
      aviso('Perfil guardado.');
    }
  }, CAMPOS.map(([id, nombre, props, tipo = 'input']) => el('div.campo', null,
    el('label', { for: `campo-${id}` }, nombre),
    el(tipo, { id: `campo-${id}`, name: id, value: perfil[id], ...props }))));
  const v = ventana({
    titulo: 'Editar perfil',
    contenido: [
      forma,
      el('div.ventana-teclas', null,
        tecla({ type: 'submit', form: 'forma-perfil', tono: 'sigue', num: 'Guardar' }),
        tecla({ num: 'Cancelar', onclick: () => v.close() })),
      el('section.tu-avance', null,
        el('h3.t-subtitulo', null, 'Tu avance'),
        el('p.t-nota.t-suave', null, 'Vive solo en este dispositivo. Con una copia lo pasas a otro o lo recuperas si borras los datos del navegador.'),
        el('div.enlaces', null,
          el('button.enlace', { type: 'button', onclick: guardarCopia }, 'Guardar una copia'),
          el('button.enlace', { type: 'button', onclick: () => pedirCopia({ alPoner: () => v.close() }) }, 'Abrir una copia'),
          el('button.enlace', { type: 'button', onclick: () => borrarTodo({ alBorrar: () => v.close() }) }, 'Empezar de cero')))
    ]
  });
}

// ---------- racha ----------

function tituloDeRacha(r) {
  if (r.dias) {
    return [`${plural(r.dias, 'día', 'días')} sin que Esc se escape`, 'Cada día que aprendes, el cable gana una vuelta. Si te saltas uno, Esc se suelta y empiezas de nuevo.'];
  }
  if (r.seEscapo) return ['Esc se soltó', 'Pasó un día sin lección y el cable se zafó. Termina una lección hoy y empiezas una racha nueva.'];
  return ['Esc anda suelto', 'Termina una lección y lo amarras con la primera vuelta de cable. Cada día que aprendes gana otra, y si te saltas uno se suelta.'];
}

function tarjetaDeRacha(e, grande) {
  const r = racha(e);
  const sig = siguiente(e);
  const [titulo, texto] = tituloDeRacha(r);
  return el('section.racha', { 'aria-label': 'Tu racha' },
    el('div.racha-arriba', null,
      el('div', null, el(`h2.${grande ? 't-titulo-grande' : 't-titulo'}`, null, titulo), el('p', null, texto)),
      sig && tecla({ ancho: 300, anchoTel: 500, tono: 'sigue', num: `${sig.empezada || e.dias.length ? 'Seguir con' : 'Empezar con'} ${sig.corto}`, onclick: () => seguirCon(sig) })),
    carrera(r.dias),
    el('div.racha-abajo', null,
      el('ol.semana', { 'aria-label': 'Esta semana' }, semana(e).map((d) =>
        el('li', { class: d.hoy ? 'es-hoy' : d.futuro ? 'futuro' : '' },
          el('span', { class: `dia ${d.hecho ? 'hecho' : d.hoy ? 'falta' : ''}` }, d.hecho ? dibujo('palomita') : d.hoy && 'hoy'),
          d.nombre,
          el('span.solo-lector', null, d.hecho ? ': hecho' : d.futuro ? '' : d.hoy ? ': falta' : ': sin lección')))),
      el('div.racha-dice', null,
        el('p.t-fuerte', null, r.hoyHecho ? 'Hoy ya cumpliste' : r.dias ? 'Te falta la de hoy' : 'Empieza hoy'),
        r.mejor > 0 && el('p.t-nota.t-suave', null, `Tu mejor racha: ${plural(r.mejor, 'día', 'días')}`))));
}

// ---------- teclas de colección ----------

function coleccion(e) {
  const todas = [
    ...ETAPAS.map((x) => ({ n: x.n, nombre: x.nombre, proyecto: x.proyecto, dia: e.proyectos[x.n]?.dia, abrir: () => abrirEtapa(x) })),
    { n: 8, nombre: FINAL.nombre, proyecto: FINAL.proyecto, dia: e.proyectos.final?.dia, abrir: abrirFinal }
  ];
  return el('section.coleccion', null,
    el('div.coleccion-arriba', null,
      el('div', null,
        el('h2.t-titulo', null, 'Teclas de colección'),
        el('p', null, 'Hay una por etapa. Se ganan al terminar el proyecto, no solo por leer.')),
      el('p.t-fuerte', null, `Tienes ${todas.filter((x) => x.dia).length} de ${todas.length}`)),
    el('div.caja', null, el('ul.caja-dentro.vitrina', null, todas.map((x) => el('li', null,
      el('button', { type: 'button', class: `trofeo ${x.dia ? 'ganado' : ''}`, onclick: x.abrir },
        el('span.trofeo-lugar', null, imagen(`${x.dia ? 'logro' : 'pendiente'}-${x.n}.webp`, x.n === 8 ? 'trofeo-figura ancha' : 'trofeo-figura')),
        el('b', null, x.nombre),
        el('span', null, x.dia ? `Ganada el ${fecha(x.dia)}` : x.proyecto)))))));
}

// ---------- avance, vidas y monedas ----------

function avance(e, grande) {
  const etapa = buscarTema(e.actual)?.etapa ?? ETAPAS[0];
  const sig = queSigue(e, ETAPAS);
  return el('section.por-nivel', null,
    el(`h2.${grande ? 't-subtitulo' : 't-titulo'}`, null, `Avance en ${etapa.nombre}`),
    NIVELES.map((n) => el('div', null,
      el('p.entre', null, el('b', null, NOMBRE_NIVEL[n]), el('span.t-nota.t-suave', null, `${cuantasHechas(e, etapa, n)} de ${etapa.temas.length}`)),
      el('div.por-nivel-teclas', null, etapa.temas.map((t) =>
        teclita(leccionHecha(e, t.id, n) ? 'hecha' : n === e.nivel && sig?.id === t.id ? 'sigue' : 'porhacer'))))));
}

function vidasYMonedas(e, grande) {
  const v = vidasAhora(e);
  return el('section.vidas-monedas', null,
    el(`h2.${grande ? 't-subtitulo' : 't-titulo'}`, null, 'Vidas y monedas'),
    el('p.entre', null, corazones(v.cuantas), el('b', null, `${v.cuantas} de ${REGLAS.vidasMax} vidas`)),
    v.faltan > 0 && el('p.t-nota.t-suave.regresa', null, `La próxima regresa en ${espera(v.faltan)}`),
    el('p.entre', null, dibujo('moneda'), el('b', null, plural(e.monedas, 'moneda', 'monedas'))),
    teclaDeVida(e),
    el('p.t-nota.t-suave', null, 'Las monedas se ganan aprendiendo. No se compran con dinero.'));
}

const paraInstalar = (grande) => sePuedeInstalar() && el('section.para-instalar', null,
  el(`h2.${grande ? 't-subtitulo' : 't-titulo'}`, null, 'Instala Tecla'),
  el('p', null, 'Queda con su propio ícono y se abre sin internet.'),
  tecla({ ancho: 300, num: 'Instalar', onclick: instalar }));

const privacidad = () => el('p.enlaces', null, el('a.enlace', { href: 'privacidad.html' }, 'Aviso de privacidad'));

// ---------- pantalla ----------

export const perfil = () => ({
  titulo: 'Mi perfil',
  fondo: 'tapete',
  dibujar() {
    const e = ver();
    const grande = anchoGrande.matches;
    return el('div.pantalla.perfil', { dataset: { clave: grande ? 'grande' : 'chica' } },
      grande ? cabecera('perfil') : el('header.cabecera', null, cuentas(e)),
      grande
        ? el('main.perfil-cuerpo', { id: 'principal', tabindex: '-1' },
          el('div.perfil-lado', null, quienEres(e), vidasYMonedas(e, true), avance(e, true), paraInstalar(true), privacidad()),
          el('div.perfil-centro', null, tarjetaDeRacha(e, true), coleccion(e)))
        : el('main.perfil-cuerpo', { id: 'principal', tabindex: '-1' },
          quienEres(e), tarjetaDeRacha(e, false), coleccion(e), avance(e, false), vidasYMonedas(e, false), paraInstalar(false), privacidad()),
      !grande && menuDeAbajo('perfil'));
  }
});
