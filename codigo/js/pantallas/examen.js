// El examen de una etapa: 10 preguntas, una a la vez. No quita vidas, dice al momento si está bien y se puede repetir.
import { el, tecla, igualar, cambiarHijos } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { NOMBRE_NIVEL, REGLAS, elegirPreguntas, terminarExamen } from '../reglas.js';
import { buscarEtapa, buscarTema, cargarExamen } from '../../contenido/ruta.js';
import { anchoGrande, carrera, siguiente, teclasDeNivel } from '../piezas.js';
import { crearBloque } from '../bloques.js';
import { sonar } from '../sonidos.js';
import { avance, botonSalir, caraDeEsc, pedir, pieGrande, premioMonedas, premioRacha, teclear } from './comun.js';

export async function examen(n) {
  const etapa = buscarEtapa(n);
  const banco = etapa && !etapa.pronto ? await cargarExamen(etapa.n) : null;
  return banco && (() => crear(etapa, banco));
}

const conCuantas = (total) => Math.ceil(total * REGLAS.aprobar);

function crear(etapa, banco) {
  let { nivel } = ver();
  let va = null;     // el examen abierto: { orden, en, respuestas }. Sin él se ve la portada
  let vivo = null;   // la pregunta que se ve
  let fin = null;
  let terminando = false;
  let relojGuardar = null;

  const cabeza = el('header.leccion-cabeza');
  const cuerpo = el('main.leccion-cuerpo', { id: 'principal', tabindex: '-1' });
  const pie = el('footer.leccion-pie');
  const raiz = el('div.pantalla.leccion.examen', null, cabeza, cuerpo, pie);

  const cara = caraDeEsc(() => raiz.isConnected && pintar());
  const clave = () => `examen-${etapa.n}|${nivel}`;
  const guardado = () => ver().avance[clave()];
  const pregunta = (i) => banco[nivel][i];

  /** Lo que se escribe se guarda cada medio segundo. Esto guarda lo que falte. */
  const guardarPendiente = () => { if (relojGuardar) guardarYa(); };
  function guardarYa() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    if (va) cambiar((e) => { e.avance[clave()] = va; });
  }

  // ---------- portada ----------

  const empezado = () => guardado()?.orden?.every(pregunta) && guardado();
  const tonos = ({ orden, en, respuestas }) => orden.map((_, k) => ({ true: 'hecha', false: 'tomate' }[respuestas[k]?.bien] ?? (k === en ? 'sigue' : 'porhacer')));
  const teclaNota = (num, tono, i, clase = '') => el('span', { class: `tecla mapa ${clase}`, style: { '--i': i }, dataset: { ancho: 100, tono } }, el('span.tecla-cara', null, el('span.tecla-num', null, num)));

  function portada() {
    const total = REGLAS.preguntas;
    const pasado = ver().examenes[etapa.n]?.[nivel];
    const e = empezado();
    return el('section.paso.portada', null,
      el('h1.t-titulo', null, `Examen de ${etapa.nombre}`),
      el('div.placa.final-placa.notas', { 'aria-hidden': 'true' }, (e ? tonos(e) : Array(total).fill('porhacer')).map((t, i) => teclaNota(String(i + 1), t, i))),
      el('p', null, `Son ${total} preguntas de toda la etapa, una a la vez. Al contestar te digo si está bien y por qué.`),
      el('ul.lista', null,
        el('li', null, `Con ${conCuantas(total)} bien lo pasas.`),
        el('li', null, 'Aquí no pierdes vidas y no hay pistas.'),
        el('li', null, 'Lo puedes repetir las veces que quieras. Las preguntas cambian.')),
      el('div.leccion-niveles', { role: 'group', 'aria-label': 'Nivel' }, teclasDeNivel({ nivel, nota: false, ancho: 150, anchoTel: 175, alElegir: (n) => n !== nivel && cambiar((x) => { x.nivel = n; }) })),
      e ? el('p.t-fuerte', null, `Lo dejaste en la pregunta ${e.en + 1}.`)
        : pasado && el('p.t-fuerte', null, `Ya lo pasaste en nivel ${NOMBRE_NIVEL[nivel].toLowerCase()}, con ${pasado.aciertos} de ${pasado.total}.`));
  }

  function empezar() {
    const antes = guardado();
    va = empezado() ? { ...antes } : { orden: elegirPreguntas(banco[nivel], antes?.antes), en: 0, respuestas: {} };
    ponerPregunta(); // antes de guardar: al guardar se vuelve a dibujar, y la pregunta ya tiene que estar
    guardarYa();
  }

  // ---------- preguntas ----------

  function ponerPregunta() {
    const k = va.en;
    vivo = crearBloque(pregunta(va.orden[k]), {
      nivel, examen: true, guardado: va.respuestas[k],
      guardar: (datos, despacio) => {
        va.respuestas = { ...va.respuestas, [k]: { ...va.respuestas[k], ...datos } };
        if (!despacio) guardarYa();
        else relojGuardar ??= setTimeout(guardarYa, 500);
      },
      puede: () => true,
      contestar: (bien) => {
        sonar(bien ? 'bien' : 'mal');
        if (!bien) cara.poner('esc-susto.webp');
        return '';
      },
      cambioListo: (bien) => {
        if (bien) cara.poner('esc-feliz.webp');
        pintar();
      }
    });
    const seccion = el('section.paso.nuevo', { tabindex: '-1', 'aria-label': `Pregunta ${k + 1}` }, vivo.nodo);
    cambiarHijos(cuerpo, seccion);
    pintar();
    window.scrollTo(0, 0);
    seccion.focus({ preventScroll: true });
  }

  function continuar() {
    if (fin) return;
    if (!va) empezar();
    else if (vivo.accion) vivo.accion.hacer();
    else if (!vivo.listo()) pedir(vivo);
    else if (va.en + 1 >= va.orden.length) terminar();
    else {
      va.en++;
      ponerPregunta();
      guardarYa();
    }
  }

  // ---------- resultado ----------

  function terminar() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    const notas = va.orden.map((i, k) => ({ tema: pregunta(i).tema, bien: va.respuestas[k]?.bien === true }));
    const total = notas.length;
    const aciertos = notas.filter((x) => x.bien).length;
    terminando = true; // al guardar se avisa a la pantalla, y todavía no hay resultado
    const r = cambiar((e) => {
      e.avance[clave()] = { antes: va.orden };
      return terminarExamen(e, { etapa: etapa.n, nivel, aciertos, total });
    });
    fin = { ...r, notas, aciertos, total };
    terminando = false;
    va = null;
    vivo = null;
    sonar(r.paso ? 'final' : 'mal');
    cambiarHijos(cuerpo, pantallaFinal());
    pintar();
    window.scrollTo(0, 0);
    cuerpo.focus({ preventScroll: true });
  }

  function pantallaFinal() {
    const { notas, aciertos, total, paso, primera, monedas, racha } = fin;
    const repasar = [...new Set(notas.filter((x) => !x.bien).map((x) => x.tema))].map((id) => buscarTema(id).tema);
    const sig = siguiente();
    const repetir = () => { fin = null; empezar(); };
    return el('section.terminada', null,
      el('div.placa.final-placa.notas', { role: 'img', 'aria-label': `${aciertos} de ${total} bien` }, notas.map((x, i) => teclaNota(x.tema, x.bien ? 'hecha' : 'tomate', i, 'cae'))),
      el('h1.t-titulo-grande', null, paso ? `Pasaste el examen de ${etapa.nombre}` : 'Todavía no, pero ya sabes qué repasar'),
      el('p', null, aciertos === total ? `Las ${total} bien, sin fallar ninguna.` : `Tuviste ${aciertos} de ${total} bien${paso ? '.' : ` y se pasa con ${conCuantas(total)}. Al repetirlo cambian las preguntas.`}`),
      paso && el('ul.premios', null, primera && premioMonedas(monedas, `Por pasarlo en nivel ${NOMBRE_NIVEL[nivel].toLowerCase()}`), premioRacha(racha)),
      paso && carrera(racha.despues, { gana: racha.nueva }),
      repasar.length > 0 && el('div.repasar', null, el('h2.t-subtitulo', null, 'Lo que te conviene repasar'),
        el('ul', null, repasar.map((t) => el('li', null, el('a', { href: `#/leccion/${t.id}` }, `${t.id} ${t.nombre}`))))),
      el('div.final-teclas', null,
        paso ? sig && tecla({ href: sig.href, ancho: 300, tono: 'sigue', num: `Seguir con ${sig.corto}` }) : tecla({ ancho: 300, tono: 'sigue', num: 'Repetir el examen', onclick: repetir }),
        tecla({ href: '#/mapa', ancho: 300, tono: paso && !sig ? 'sigue' : 'porhacer', num: 'Volver al mapa' })),
      paso && el('button.enlace', { type: 'button', onclick: repetir }, 'Repetir el examen'));
  }

  // ---------- pantalla ----------

  function dibujarCabeza() {
    const esc = botonSalir(cara.ver(), 'del examen');
    if (!va) return el('header.leccion-cabeza', null, anchoGrande.matches ? esc : el('div.leccion-barra', null, esc, el('span')));
    const llevas = avance(tonos(va), `Pregunta ${va.en + 1} de ${va.orden.length}`);
    const nombre = el('p.t-subtitulo.leccion-nombre', null, `Examen de ${etapa.nombre}`, el('span.t-nota.t-suave', null, ` Nivel ${NOMBRE_NIVEL[nivel].toLowerCase()}`));
    if (anchoGrande.matches) return el('header.leccion-cabeza', null, esc, el('div.leccion-titulo', null, nombre, llevas));
    return el('header.leccion-cabeza', null, el('div.leccion-barra', null, esc, llevas), nombre);
  }

  function dibujarPie() {
    if (fin) return pieGrande(null);
    if (!va) return pieGrande({ num: empezado() ? 'Seguir el examen' : 'Empezar el examen', puede: true, hacer: continuar });
    const ultima = va.en + 1 >= va.orden.length;
    return pieGrande({ num: vivo.accion?.num ?? (ultima ? 'Ver mi resultado' : 'Siguiente pregunta'), puede: Boolean(vivo.accion) || vivo.listo(), hacer: continuar });
  }

  function pintar() {
    igualar(cabeza, dibujarCabeza());
    igualar(pie, dibujarPie());
  }

  return {
    titulo: `Examen de ${etapa.nombre}`,
    fondo: 'hoja',
    dibujar() {
      cambiarHijos(cuerpo, portada());
      pintar();
      return raiz;
    },
    alCambiar() {
      if (terminando) return;
      if (!va && !fin) {
        nivel = ver().nivel;
        igualar(cuerpo.firstElementChild, portada());
      }
      pintar();
    },
    guardarPendiente,
    alSalir() {
      guardarPendiente();
      cara.soltar();
    },
    alTeclear: teclear({ pie, continuar, vivos: () => (vivo ? [vivo] : []) })
  };
}
