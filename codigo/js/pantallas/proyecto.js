// El proyecto de una etapa: un solo programa que crece paso a paso y se juega ahí mismo. No quita vidas.
import { el, tecla, rico, igualar, cambiarHijos, ventana, imagen, aviso, bajarArchivo } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { terminarProyecto } from '../reglas.js';
import { buscarEtapa, buscarTema, cargarProyecto } from '../../contenido/ruta.js';
import { anchoGrande, carrera, teclasDeNivel } from '../piezas.js';
import { FALLAS_PARA_SOLUCION, falla, respuesta } from '../bloques.js';
import { cambiarTodo, codigoFijo, editor } from '../editor.js';
import { ejecutar } from '../ejecutor.js';
import { probarProyecto } from '../casos.js';
import { adivina } from '../adivina.js';
import { sonar } from '../sonidos.js';
import { avance, botonSalir, caraDeEsc, pedir, pieGrande, premioMonedas, premioRacha, teclear } from './comun.js';

export async function proyecto(n) {
  const etapa = buscarEtapa(n);
  const contenido = etapa && !etapa.pronto ? await cargarProyecto(etapa.n) : null;
  return contenido && (() => crear(etapa, contenido));
}

function crear(etapa, { archivo, inicio, pasos, pagina }) {
  const clave = `proyecto-${etapa.n}`;
  const ultimo = pasos.length - 1;
  // Dónde va: { paso, codigo, base, fallas, pistas, listo, probado, jugo, hecho }. Sin esto se ve la portada.
  let va = ver().avance[clave] ? { ...ver().avance[clave] } : null;
  let fin = null;
  let terminando = false;
  let corriendo = false;
  let relojGuardar = null;
  let deshacer; // el aviso para regresar el código que estaba
  let ed;      // el editor
  let placa;   // donde está el editor
  let dicho;   // lo que se dice después de ejecutar
  let panel;   // lo que toca hacer

  const cabeza = el('header.leccion-cabeza');
  const cuerpo = el('main.leccion-cuerpo', { id: 'principal', tabindex: '-1' });
  const pie = el('footer.leccion-pie');
  const raiz = el('div.pantalla.leccion.proyecto', null, cabeza, cuerpo, pie);

  const cara = caraDeEsc(() => raiz.isConnected && pintar());
  const juego = adivina({
    alAcabar() {
      if (!va?.listo || !pasos[va.paso].partida || va.jugo) return;
      va.jugo = true;
      guardarYa();
      pintar();
    }
  });

  /** Lo que se escribe se guarda cada medio segundo. Esto guarda lo que falte. */
  const guardarPendiente = () => { if (relojGuardar) guardarYa(); };
  function guardarYa() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    if (va) cambiar((e) => { e.avance[clave] = { ...va }; });
  }

  const pasoNuevo = (paso, codigo, base = codigo) => ({ paso, codigo, base, fallas: 0, pistas: 0, listo: false });

  // ---------- portada ----------

  const portada = () => el('section.paso.portada', null,
    el('h1.t-titulo', null, `Proyecto: ${etapa.proyecto}`),
    el('p', null, 'Esc piensa un número del 1 al 100 y tú lo adivinas con sus pistas. Aquí está terminado, para que lo pruebes.'),
    juego.nodo,
    el('p', null, `Ahora hazlo tú. Es un solo programa que crece en ${pasos.length} pasos, y en cada uno lo puedes jugar.`),
    el('ul.lista', null,
      el('li', null, 'Aquí no pierdes vidas.'),
      el('li', null, 'Se guarda solo. Puedes salir y seguir otro día.'),
      el('li', null, `Al terminarlo ganas la tecla de ${etapa.nombre} para tu colección.`)));

  function empezar() {
    va = pasoNuevo(0, inicio);
    ponerTaller();
    guardarYa(); // también dibuja la cabeza y el pie
    irArriba();
  }

  function irArriba() {
    window.scrollTo(0, 0);
    panel.focus({ preventScroll: true });
  }

  // ---------- el taller: qué hacer, el código y el juego ----------

  function ponerTaller() {
    ed = editor(inicio, { alEjecutar: correr, alCambiar: cambioElCodigo });
    ed.poner(va.codigo);
    dicho = el('div.aviso-codigo');
    placa = el('div.placa.editor', null,
      el('p.archivo', null, el('b', null, archivo), el('span', null, 'JavaScript')),
      ed.nodo,
      el('div.editor-abajo', null, el('p.t-nota.claro-suave', null, 'Al ejecutarlo lo reviso y abajo lo puedes jugar.'), tecla({ ancho: 250, tono: 'sigue', clase: 'ejecutar', num: 'Ejecutar', onclick: correr })));
    panel = dibujarPanel();
    cambiarHijos(cuerpo, el('div.leccion-fila.con-practica', null,
      el('div.col-aprende', null, panel),
      el('div.col-practica', null, el('section.paso', { 'aria-label': 'Tu programa' }, placa, dicho, juego.nodo))));
    juego.abrir(va.codigo, { callado: true });
  }

  function cambioElCodigo() {
    va.codigo = ed.leer();
    juego.comparar(va.codigo);
    // Para terminar se juega el programa que ya se revisó, no uno a medias.
    if (pasos[va.paso].partida && va.listo && !va.hecho && va.codigo !== va.probado) {
      va.listo = false;
      va.jugo = false;
      pintar();
    }
    relojGuardar ??= setTimeout(guardarYa, 500);
  }

  function ponerCodigo(codigo) {
    ed.poner(codigo);
    cambioElCodigo();
    cambiarHijos(dicho);
    guardarYa();
  }

  async function correr() {
    if (corriendo) return;
    corriendo = true;
    dicho.classList.add('corre');
    const codigo = ed.leer();
    const r = await probarProyecto(pasos, va.paso, codigo, (c) => ejecutar(c, 1500));
    corriendo = false;
    if (!raiz.isConnected) return;
    dicho.classList.remove('corre');
    if (r.bien === true) {
      if (!va.listo) {
        sonar('bien');
        cara.poner('esc-feliz.webp');
      }
      Object.assign(va, { listo: true, probado: codigo });
      cambiarHijos(dicho, respuesta(true, va.hecho ? { titulo: 'Funciona', texto: 'Abajo ya está la versión nueva.' } : pasos[va.paso].bien));
    } else {
      va.fallas++;
      if (r.error) sonar('mal');
      cambiarHijos(dicho, r.error ? el('div.salida', { role: 'status' }, falla(r.error)) : el('p.casi', { role: 'status' }, rico(r.bien)));
    }
    juego.abrir(codigo);
    guardarYa();
    pintar();
  }

  // ---------- qué toca hacer ----------

  const dibujarPanel = () => (va.hecho ? panelHecho() : panelPaso());

  function panelPaso() {
    const p = pasos[va.paso];
    const { nivel } = ver();
    const todas = p.libre || nivel === 'facil';
    const vistas = todas ? p.como.length : Math.min(va.pistas, p.como.length);
    const tema = p.tema && buscarTema(p.tema).tema;
    const hayPista = vistas < p.como.length && (nivel === 'medio' || va.fallas > 0);
    const haySolucion = p.libre || (!va.listo && va.fallas >= FALLAS_PARA_SOLUCION[nivel]);
    return el('section.paso', { tabindex: '-1', 'aria-label': `Paso ${va.paso + 1}`, dataset: { clave: `paso-${va.paso}` } },
      el('h1.t-titulo', null, p.titulo),
      el('p', null, rico(p.meta)),
      p.ejemplo && el('p', null, rico(p.ejemplo.texto)),
      p.ejemplo && el('div.placa.ejemplo', null, codigoFijo(p.ejemplo.codigo, { numeros: false })),
      vistas > 0 && el(p.libre ? 'ul' : 'ol', { class: `lista ${p.libre ? '' : 'con-orden'}` }, p.como.slice(0, vistas).map((x) => el('li', null, rico(x)))),
      p.copia && el('div.copia', null,
        tecla({ forma: 'letra', ancho: 100, num: p.copia, 'aria-label': `Escribir ${p.copia}`, onpointerdown: (ev) => ev.preventDefault(), onclick: () => ed.escribir(p.copia) }),
        el('p.t-nota.t-suave', null, 'Tu teclado no la tiene. Tócala y se escribe donde está tu cursor.')),
      el('div.ayudas.ayudas-fila', null,
        hayPista && el('button.enlace', { type: 'button', onclick: () => { va.pistas++; guardarYa(); } }, vistas ? 'Dame otra pista' : 'Dame una pista'),
        haySolucion && el('button.enlace', { type: 'button', onclick: verSolucion }, p.libre ? 'Ver un ejemplo' : 'Ver una solución'),
        el('button.enlace', { type: 'button', onclick: () => { deshacer = cambiarTodo(ed, va.base, 'Tu código quedó como empezó este paso.', ponerCodigo); } }, 'Dejar el código como empezó este paso'),
        tema && el('a.enlace', { href: `#/leccion/${tema.id}` }, `Repasar ${tema.id} ${tema.nombre}`)));
  }

  const panelHecho = () => el('section.paso', { tabindex: '-1', 'aria-label': 'Tu juego terminado', dataset: { clave: 'hecho' } },
    el('h1.t-titulo', null, 'Este juego ya es tuyo'),
    el('p', null, 'Cámbialo, ejecútalo y juega las veces que quieras. Se guarda solo.'),
    el('ul.lista', null, pasos[ultimo].como.map((x) => el('li', null, rico(x)))),
    el('p', null, 'También te lo puedes llevar en un archivo. Lo abres para jugar, o en VS Code para seguir cambiándolo.'),
    el('div.hecho-teclas', null, tecla({ ancho: 300, tono: 'sigue', num: 'Guardar mi juego', onclick: guardarJuego })),
    el('div.ayudas.ayudas-fila', null, el('button.enlace', { type: 'button', onclick: preguntarDeNuevo }, 'Hacer el proyecto desde el principio')));

  function verSolucion() {
    const p = pasos[va.paso];
    const v = ventana({
      titulo: p.libre ? 'Un ejemplo' : 'Así puede quedar',
      clase: 'con-codigo',
      contenido: [
        el('p', null, 'Es una forma de hacerlo, no la única. Compárala con la tuya.'),
        el('div.panel-codigo', null, codigoFijo(p.solucion.trim()))
      ],
      teclas: [
        tecla({ tono: 'sigue', num: 'Seguir con el mío', onclick: () => v.close() }),
        tecla({ num: 'Usar este código', onclick: () => { v.close(); deshacer = cambiarTodo(ed, p.solucion, 'La solución ya está en tu código.', ponerCodigo); } })
      ]
    });
  }

  function preguntarDeNuevo() {
    const v = ventana({
      titulo: '¿Empezar otra vez desde el paso 1?',
      contenido: [el('p', null, 'Tu juego de ahora se borra de la app. Si lo quieres conservar, guárdalo antes en un archivo. Tu tecla de la colección no se pierde.')],
      teclas: [
        tecla({ tono: 'sigue', num: 'Guardar mi juego', onclick: guardarJuego }),
        tecla({ tono: 'tomate', num: 'Empezar otra vez', onclick: () => { v.close(); empezar(); } }),
        tecla({ num: 'Cancelar', onclick: () => v.close() })
      ]
    });
  }

  async function guardarJuego() {
    const nombre = archivo.replace('.js', '.html');
    const listo = await bajarArchivo(nombre, pagina(va.codigo), 'text/html');
    aviso(listo === true ? `Listo. Busca ${nombre} en tus descargas.` : listo);
  }

  // ---------- continuar y terminar ----------

  function continuar() {
    if (fin || va?.hecho) return;
    if (!va) {
      empezar();
      return;
    }
    if (!va.listo) {
      pedir({ pide: 'Primero ejecuta tu programa y haz que cumpla lo que se pide.', nodo: placa });
      return;
    }
    if (pasos[va.paso].partida && !va.jugo) {
      pedir({ pide: 'Falta jugar una partida completa, hasta ganar o perder.', nodo: juego.nodo });
      return;
    }
    if (va.paso === ultimo) {
      terminar();
      return;
    }
    va = pasoNuevo(va.paso + 1, ed.leer(), va.probado);
    deshacer?.remove();
    cambiarHijos(dicho);
    guardarYa(); // también cambia lo que toca hacer
    panel.classList.add('nuevo');
    irArriba();
  }

  function terminar() {
    clearTimeout(relojGuardar);
    relojGuardar = null;
    va.hecho = true;
    terminando = true; // al guardar se avisa a la pantalla, y todavía no hay resultado
    fin = cambiar((e) => {
      e.avance[clave] = { ...va };
      return terminarProyecto(e, etapa.n);
    });
    terminando = false;
    sonar('final');
    cambiarHijos(cuerpo, pantallaFinal());
    pintar();
    window.scrollTo(0, 0);
    cuerpo.focus({ preventScroll: true });
  }

  function seguirCambiando() {
    fin = null;
    ponerTaller();
    pintar();
    irArriba();
  }

  const pantallaFinal = () => el('section.terminada', null,
    imagen(`logro-${etapa.n}.webp`, 'trofeo-final cae', `La tecla de ${etapa.nombre}`),
    el('h1.t-titulo-grande', null, `Hiciste ${etapa.proyecto}`),
    el('p', null, fin.primera
      ? `Es tu primer programa completo, escrito por ti de principio a fin. La tecla de ${etapa.nombre} ya está en tu colección.`
      : 'Otra vez de principio a fin.'),
    el('ul.premios', null, fin.primera && premioMonedas(fin.monedas, 'Por terminar el proyecto'), premioRacha(fin.racha)),
    carrera(fin.racha.despues, { gana: fin.racha.nueva }),
    el('p', null, 'Llévatelo en un archivo. Lo abres para jugar, o en VS Code para seguir cambiándolo.'),
    el('div.final-teclas', null,
      tecla({ ancho: 300, tono: 'sigue', num: 'Guardar mi juego', onclick: guardarJuego }),
      tecla({ href: '#/perfil', ancho: 300, num: 'Ver mi colección' }),
      tecla({ href: '#/mapa', ancho: 300, num: 'Volver al mapa' })),
    el('button.enlace', { type: 'button', onclick: seguirCambiando }, 'Seguir cambiando mi juego'));

  // ---------- pantalla ----------

  function dibujarCabeza() {
    const grande = anchoGrande.matches;
    const esc = botonSalir(cara.ver(), 'del proyecto');
    if (!va || fin) return el('header.leccion-cabeza', null, grande ? esc : el('div.leccion-barra', null, esc, el('span')));
    const tono = (i) => (i < va.paso || (i === va.paso && va.listo && (!pasos[i].partida || va.jugo)) ? 'hecha' : i === va.paso ? 'sigue' : 'porhacer');
    const llevas = !va.hecho && avance(pasos.map((_, i) => tono(i)), `Paso ${va.paso + 1} de ${pasos.length}`);
    const nombre = el('p.t-subtitulo.leccion-nombre', null, etapa.proyecto, el('span.t-nota.t-suave', null, ' Proyecto'));
    const niveles = !va.hecho && el('div.leccion-niveles', { role: 'group', 'aria-label': 'Nivel' },
      teclasDeNivel({ nivel: ver().nivel, nota: false, ancho: 150, anchoTel: 175, alElegir: (n) => cambiar((e) => { e.nivel = n; }) }));
    if (grande) return el('header.leccion-cabeza', null, esc, el('div.leccion-titulo', null, nombre, llevas), niveles);
    return el('header.leccion-cabeza', null, el('div.leccion-barra', null, esc, llevas || el('span')), nombre, niveles);
  }

  function dibujarPie() {
    if (fin || va?.hecho) return pieGrande(null);
    if (!va) return pieGrande({ num: 'Empezar el proyecto', puede: true, hacer: continuar });
    return pieGrande({ num: va.paso === ultimo ? 'Terminar el proyecto' : 'Siguiente paso', puede: va.listo && (!pasos[va.paso].partida || va.jugo), hacer: continuar });
  }

  function pintar() {
    if (va && !fin) panel = igualar(panel, dibujarPanel());
    igualar(cabeza, dibujarCabeza());
    igualar(pie, dibujarPie());
  }

  return {
    titulo: `Proyecto: ${etapa.proyecto}`,
    fondo: 'hoja',
    dibujar() {
      if (va) {
        ponerTaller();
      } else {
        cambiarHijos(cuerpo, portada());
        juego.abrir(pasos[ultimo - 1].solucion);
      }
      pintar();
      return raiz;
    },
    alCambiar() {
      if (!terminando) pintar();
    },
    guardarPendiente,
    alSalir() {
      guardarPendiente();
      deshacer?.remove();
      cara.soltar();
      juego.cerrar();
    },
    alTeclear: teclear({ pie, continuar, antes: (ev) => !fin && juego.teclear(ev) })
  };
}
