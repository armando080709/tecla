// Una lección: pasos que aparecen uno por uno. Lo que se explica va a la izquierda y lo que se practica, a la derecha.
import { el, tecla, dibujo, corazones, igualar, cambiarHijos, aviso, plural } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { NOMBRE_NIVEL, REGLAS, claveAvance, leccionHecha, perderVida, vidasAhora, terminarLeccion } from '../reglas.js';
import { buscarTema, cargarLeccion } from '../../contenido/ruta.js';
import { anchoGrande, carrera, conTeclado, siguiente, sinVidas, teclasDeNivel } from '../piezas.js';
import { crearBloque, ES_PREGUNTA } from '../bloques.js';
import { sonar } from '../sonidos.js';
import { conMovimiento } from '../tema.js';
import { alMapa, avance, botonSalir, caraDeEsc, pedir, pieGrande, premio, premioMonedas, premioRacha, teclear } from './comun.js';

export async function leccion(id) {
  const lugar = buscarTema(id);
  if (!lugar || lugar.etapa.pronto) return null;
  const { nivel } = ver();
  const contenido = await cargarLeccion(id, nivel);
  return () => crear(lugar, nivel, contenido);
}

function crear({ etapa, tema }, nivel, contenido) {
  let repaso = false;     // ya estaba hecha: no quita vidas
  let hasta = 0;          // el paso donde vas (los anteriores siguen a la vista)
  let errores = 0;
  let otra = [];          // preguntas falladas, que regresan al final
  let respuestas = {};
  let vivos = [];         // bloques del paso donde vas
  let fin = null;         // resultado al terminar
  let terminando = false;
  let relojGuardar;

  const cabeza = el('header.leccion-cabeza');
  const cuerpo = el('main.leccion-cuerpo', { id: 'principal', tabindex: '-1' });
  const pie = el('footer.leccion-pie');
  const raiz = el('div.pantalla.leccion', null, cabeza, cuerpo, pie);

  const cara = caraDeEsc(() => raiz.isConnected && pintar());
  const clave = () => claveAvance(tema.id, nivel);
  const pasos = () => [
    ...contenido.pasos.map((p, i) => ({ ...p, n: String(i) })),
    ...otra.map((de, k) => ({ ...contenido.pasos[de], n: `r${k}`, de, repetida: k + 1 }))
  ];

  // ---------- guardar ----------

  /** Lo que se escribe se guarda cada medio segundo. Esto guarda lo que falte. */
  const guardarPendiente = () => { if (relojGuardar) guardarYa(); };
  function guardarYa() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    if (!contenido || fin) return;
    cambiar((e) => { e.avance[clave()] = { paso: hasta, errores, otra, respuestas }; });
  }
  function guardar(despacio) {
    if (!despacio) guardarYa();
    else if (!relojGuardar) relojGuardar = setTimeout(guardarYa, 500);
  }

  // ---------- empezar o seguir donde te quedaste ----------

  function empezar() {
    fin = null;
    cuerpo.replaceChildren();
    raiz.dataset.clave = clave();
    if (!contenido) {
      vivos = [];
      cuerpo.append(sinHacer());
      pintar();
      return;
    }
    const e = ver();
    const a = e.avance[clave()] ?? {};
    repaso = leccionHecha(e, tema.id, nivel);
    errores = a.errores ?? 0;
    otra = (a.otra ?? []).filter((i) => contenido.pasos[i]);
    respuestas = a.respuestas ?? {};
    hasta = Math.min(a.paso ?? 0, pasos().length - 1);
    for (let i = 0; i <= hasta; i++) ponerPaso(i);
    pintar();
    if (hasta > 0) requestAnimationFrame(() => irAlPaso(false));
  }

  const sinHacer = () => el('section.paso.sin-hacer', null,
    el('h1.t-titulo', null, `En nivel ${NOMBRE_NIVEL[nivel].toLowerCase()} todavía no está hecha`),
    el('p', null, tema.niveles.length
      ? `Esta lección ya está en ${tema.niveles.map((n) => NOMBRE_NIVEL[n].toLowerCase()).join(' y ')}. Cámbiale arriba y sigues en el mismo número.`
      : 'Esta lección viene en camino.'));

  // ---------- pasos ----------

  function ponerPaso(i, nuevo = false) {
    const paso = pasos()[i];
    const bloques = paso.repetida ? paso.bloques.filter((b) => ES_PREGUNTA.has(b.tipo)) : paso.bloques;
    vivos = bloques.map((b, k) => {
      const llave = `${paso.n}.${k}`;
      return crearBloque(b, {
        nivel, repaso, primero: i === 0 && k === 0, repetida: paso.repetida, guia: puedeGuia() ? abrirGuia : null,
        guardado: respuestas[llave],
        guardar: (datos, despacio) => {
          respuestas[llave] = { ...respuestas[llave], ...datos };
          guardar(despacio);
        },
        puede: () => sePuedeContestar(),
        contestar: (bien) => contestar(bien, paso),
        cambioListo: (bien) => {
          if (bien) cara.poner('esc-feliz.webp');
          pintar();
        }
      });
    });
    let fila = cuerpo.lastElementChild;
    const practica = paso.lado === 'practica' || paso.repetida;
    if (!fila || (!practica && fila.classList.contains('con-practica'))) {
      fila = el('div.leccion-fila', null, el('div.col-aprende'), el('div.col-practica'));
      cuerpo.append(fila);
    }
    if (practica) fila.classList.add('con-practica');
    const seccion = el('section', { class: `paso ${nuevo ? 'nuevo' : ''}`, tabindex: '-1', 'aria-label': `Paso ${i + 1}` },
      paso.repetida && el('p.t-nota.t-suave.otra-vez', null, 'Esta la fallaste hace rato. Va de nuevo.'), vivos.map((b) => b.nodo));
    fila.querySelector(practica ? '.col-practica' : '.col-aprende').append(seccion);
    return seccion;
  }

  function irAlPaso(suave = true) {
    const s = [...cuerpo.querySelectorAll('.paso')].find((x) => x.getAttribute('aria-label') === `Paso ${hasta + 1}`);
    if (!s) return;
    s.focus({ preventScroll: true });
    s.scrollIntoView({ block: 'start', behavior: suave && conMovimiento() ? 'smooth' : 'instant' });
  }

  // ---------- contestar ----------

  function sePuedeContestar() {
    if (repaso || vidasAhora(ver()).cuantas > 0) return true;
    guardarYa();
    sinVidas({ alSeguir: pintar, alSalir: alMapa });
    return false;
  }

  /** Regresa lo que se dice debajo de la explicación. */
  function contestar(bien, paso) {
    sonar(bien ? 'bien' : 'mal');
    if (bien) return '';
    errores++;
    otra.push(paso.de ?? Number(paso.n));
    cara.poner('esc-susto.webp');
    if (repaso) return 'Es repaso, así que no pierdes vidas. Esta pregunta regresa al final.';
    const quedan = cambiar((e) => perderVida(e));
    cabeza.classList.remove('perdio');
    void cabeza.offsetWidth; // para que la animación empiece otra vez
    cabeza.classList.add('perdio');
    return `Perdiste una vida. ${quedan === 0 ? 'Ya no te quedan.' : quedan === 1 ? 'Te queda 1.' : `Te quedan ${quedan}.`} Esta pregunta regresa al final.`;
  }

  // ---------- continuar ----------

  const falta = () => vivos.find((b) => b.listo && !b.listo());

  function continuar() {
    if (fin || !contenido) return;
    const accion = vivos.find((b) => b.accion)?.accion;
    if (accion) {
      if (sePuedeContestar()) accion.hacer();
      return;
    }
    const pendiente = falta();
    if (pendiente) {
      pedir(pendiente);
      return;
    }
    if (hasta + 1 >= pasos().length) {
      terminar();
      return;
    }
    hasta++;
    ponerPaso(hasta, true);
    guardarYa();
    pintar();
    irAlPaso();
  }

  function terminar() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    terminando = true; // al guardar se avisa a la pantalla, y todavía no hay resultado
    fin = cambiar((e) => terminarLeccion(e, { id: tema.id, nivel, errores }));
    terminando = false;
    vivos = [];
    cambiarHijos(cuerpo, pantallaFinal({ etapa, tema, nivel, r: fin, otraVez: () => { empezarDeNuevo(); } }));
    pintar();
    window.scrollTo(0, 0);
    cuerpo.focus({ preventScroll: true });
  }

  function empezarDeNuevo() {
    cambiar((e) => { delete e.avance[clave()]; });
    empezar();
    window.scrollTo(0, 0);
  }

  // ---------- cabeza y pie ----------

  function dibujarCabeza() {
    const v = vidasAhora(ver());
    const grande = anchoGrande.matches;
    const lista = contenido && !fin ? pasos() : [];
    const tono = (p, i) => (i === hasta ? 'sigue' : i > hasta ? 'porhacer' : Object.entries(respuestas).some(([k, r]) => k.startsWith(`${p.n}.`) && r.bien === false) ? 'tomate' : 'hecha');
    const llevas = lista.length > 0 && avance(lista.map(tono), `Paso ${hasta + 1} de ${lista.length}`);
    const esc = botonSalir(cara.ver(), 'de la lección');
    const nombre = el('p.t-subtitulo.leccion-nombre', null, `${tema.id} ${tema.nombre}`, repaso && !fin && el('span.t-nota.t-suave', null, ' Repaso'));
    const niveles = !fin && el('div.leccion-niveles', { role: 'group', 'aria-label': 'Nivel' }, teclasDeNivel({ nivel, nota: false, ancho: 150, anchoTel: 175, alElegir: elegirNivel }));
    if (grande) return el('header.leccion-cabeza', { class: cabeza.classList.contains('perdio') && 'perdio' }, esc, el('div.leccion-titulo', null, nombre, llevas), niveles, corazones(v.cuantas));
    return el('header.leccion-cabeza', { class: cabeza.classList.contains('perdio') && 'perdio' },
      el('div.leccion-barra', null, esc, llevas || el('span'), el('span.cuenta', { role: 'img', 'aria-label': plural(v.cuantas, 'vida', 'vidas') }, dibujo('corazon', v.cuantas ? 'lleno' : 'vacio'), String(v.cuantas))),
      nombre, niveles);
  }

  function dibujarPie() {
    if (fin || !contenido) return pieGrande(null);
    const accion = vivos.find((b) => b.accion)?.accion;
    const ultimo = hasta + 1 >= pasos().length;
    const puede = accion || !falta();
    return pieGrande({ num: accion?.num ?? (ultimo && puede ? 'Terminar lección' : 'Continuar'), puede, hacer: continuar });
  }

  function pintar() {
    igualar(cabeza, dibujarCabeza());
    igualar(pie, dibujarPie());
  }

  // ---------- nivel ----------

  function elegirNivel(n) {
    if (n === nivel) return;
    guardarYa();
    cambiar((e) => { e.nivel = n; });
  }

  let cargando = 0;
  async function cambiarNivel(n) {
    const esta = ++cargando;
    const nuevo = await cargarLeccion(tema.id, n);
    if (esta !== cargando || !raiz.isConnected) return;
    nivel = n;
    contenido = nuevo;
    empezar();
    window.scrollTo(0, 0);
  }

  // ---------- modo guía ----------

  const puedeGuia = () => conTeclado() && window.top === window && anchoGrande.matches;

  async function abrirGuia() {
    guardarYa();
    try {
      if ('documentPictureInPicture' in window) {
        const v = await window.documentPictureInPicture.requestWindow({ width: 430, height: 820 });
        v.document.title = 'Tecla, modo guía';
        v.document.body.style.margin = '0';
        const marco = v.document.createElement('iframe');
        marco.src = location.href;
        marco.title = 'Tecla, modo guía';
        marco.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
        marco.style.cssText = 'display:block;width:100vw;height:100vh;border:0';
        v.document.body.append(marco);
        return;
      }
      if (window.open(location.href, 'tecla-guia', 'popup,width=430,height=820')) return;
    } catch {
      // El navegador no dejó abrir la ventana.
    }
    aviso('Tu navegador no dejó abrir la ventana. Haz angosta esta ventana y ponla junto a VS Code: se acomoda sola.', { dura: 9000 });
  }

  // ---------- pantalla ----------

  return {
    titulo: `${tema.id} ${tema.nombre}`,
    fondo: 'hoja',
    dibujar() {
      empezar();
      return raiz;
    },
    alCambiar() {
      const e = ver();
      if (e.nivel !== nivel) {
        cambiarNivel(e.nivel);
        return;
      }
      if (terminando) return;
      // La terminaste en otra ventana (por ejemplo, en el modo guía).
      if (contenido && !fin && !repaso && leccionHecha(e, tema.id, nivel)) {
        alMapa();
        return;
      }
      // Avanzaste en la otra ventana: esta se pone al corriente.
      const a = e.avance[clave()];
      if (contenido && !fin && !relojGuardar && a && a.paso > hasta && a.respuestas !== respuestas) {
        empezar();
        return;
      }
      if (raiz.isConnected) pintar();
    },
    guardarPendiente,
    alSalir() {
      guardarPendiente();
      cara.soltar();
    },
    alTeclear: teclear({ pie, continuar, vivos: () => vivos })
  };
}

// ---------- al terminar ----------

function pantallaFinal({ etapa, tema, nivel, r, otraVez }) {
  const e = ver();
  const lugar = etapa.temas.indexOf(tema);
  const vecino = (t) => t && el('span', { class: 'tecla mapa vecina', dataset: { ancho: 100, tono: leccionHecha(e, t.id, nivel) ? 'hecha' : 'porhacer' }, 'aria-hidden': 'true' }, el('span.tecla-cara', null, el('span.tecla-num', null, t.id), el('span.tecla-nom', null, t.nombre)));
  const cayo = el('span', { class: 'tecla mapa cae', dataset: { ancho: 100, tono: r.repaso ? 'hecha' : 'porhacer' }, 'aria-hidden': 'true' }, el('span.tecla-cara', null, el('span.tecla-num', null, tema.id), el('span.tecla-nom', null, tema.nombre)));
  // Cae sobre el teclado, truena y se pinta de verde.
  setTimeout(() => {
    sonar('tecla');
    cayo.dataset.tono = 'hecha';
    sonar('final');
  }, conMovimiento() ? 520 : 60);

  const m = REGLAS.monedas;
  const sig = siguiente(e);
  const seguir = sig?.lista && !(sig.tipo === 'leccion' && sig.id === tema.id);

  return el('section.terminada', null,
    el('div.placa.final-placa', null, vecino(etapa.temas[lugar - 1]), cayo, vecino(etapa.temas[lugar + 1])),
    el('h1.t-titulo-grande', null, r.repaso ? `Repasaste ${tema.id} ${tema.nombre}` : `Terminaste ${tema.id} ${tema.nombre}`),
    el('ul.premios', null,
      premioMonedas(r.monedas, r.repaso ? 'Por repasar' : r.sinErrores ? `${m.leccion} por la lección y ${m.sinErrores} por no fallar ninguna` : `Por terminar la lección. Sin fallas son ${m.sinErrores} más`),
      r.vida && premio(dibujo('corazon', 'lleno'), 'Una vida más', 'Por repasar'),
      premioRacha(r.racha)),
    carrera(r.racha.despues, { gana: r.racha.nueva }),
    el('div.final-teclas', null,
      seguir && tecla({ href: sig.href, ancho: 300, tono: 'sigue', num: `Seguir con ${sig.corto}` }),
      tecla({ href: '#/mapa', ancho: 300, tono: seguir ? 'porhacer' : 'sigue', num: 'Volver al mapa' })),
    el('button.enlace', { type: 'button', onclick: otraVez }, 'Repasar esta lección'));
}
