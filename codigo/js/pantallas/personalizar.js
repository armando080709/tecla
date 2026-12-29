// Personalizar: colores, letra, tamaño, modo, sonido y animaciones. Todo cambia al momento y es gratis.
import { el, tecla, dibujo, imagen, aviso } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { JUEGOS, PARTES, PINTURAS, juegoDe, pintar } from '../colores.js';
import { LETRAS, animaciones } from '../tema.js';
import { NIVELES, NOMBRE_NIVEL, ajustesOriginales } from '../reglas.js';
import { anchoGrande } from '../piezas.js';
import { sonar } from '../sonidos.js';
import { codigoFijo } from '../editor.js';

const ajustar = (cambios) => cambiar((e) => { Object.assign(e.ajustes, cambios); });

// ---------- colores ----------

const SIN_PINTAR = { fondo: '#EEF2F1', tinta: '#0B3A34', placa: '#C5D0CE', hecha: '#EDF1F0', sigue: '#EDF1F0', elegida: '#EDF1F0', porhacer: '#EDF1F0' };

const miniTeclado = (j) => el('span.mini', { 'aria-hidden': 'true' },
  imagen('mini-base.webp', 'mini-base'),
  ['placa', 'hecha', 'sigue', 'elegida', 'porhacer'].map((capa) => el(`i.capa-${capa}`, { style: { '--tono': j[capa] } })));

function tarjeta({ j, nombre, nota, enUso, alTocar }) {
  return el('li', null, el('button.juego', { type: 'button', 'aria-pressed': String(enUso), style: { '--fondo': j.fondo, '--letra': j.tinta }, onclick: alTocar },
    miniTeclado(j), el('b', null, nombre), el('span', null, enUso ? 'En uso' : nota)));
}

function juegos(a) {
  return el('ul.caja-dentro.juegos', null,
    Object.entries(JUEGOS).map(([id, j]) => tarjeta({ j, nombre: j.nombre, nota: j.nota, enUso: a.juego === id, alTocar: () => ajustar({ juego: id }) })),
    tarjeta({
      j: a.tuyo ? juegoDe({ juego: 'tuyo', tuyo: a.tuyo }) : SIN_PINTAR,
      nombre: 'El tuyo', nota: a.tuyo ? 'Tus colores' : 'Píntalo aquí abajo', enUso: a.juego === 'tuyo',
      alTocar: () => {
        if (a.tuyo) ajustar({ juego: 'tuyo' });
        else document.getElementById('pintar').scrollIntoView({ block: 'center', behavior: animaciones(a) === 'pocas' ? 'auto' : 'smooth' });
      }
    }));
}

// ---------- así se ve ----------

const muestra = () => el('div.muestra', { inert: true, 'aria-hidden': 'true' },
  el('p.t-titulo', null, 'Tu programa decide'),
  el('p', null, 'Si se cumple la condición, hace una cosa. Si no, hace otra.'),
  el('div.placa.muestra-codigo', null, codigoFijo('if (intento === secreto) {\n  console.log("¡Ganaste!");\n}', { numeros: false })),
  el('div.muestra-niveles', null, NIVELES.map((n) => tecla({ ancho: 175, num: NOMBRE_NIVEL[n], tono: n === 'medio' ? 'elegida' : 'porhacer', presionada: n === 'medio' }))),
  el('div.muestra-temas', null,
    tecla({ forma: 'mapa', ancho: 200, tono: 'hecha', num: '1.3', nom: 'Variables' }),
    tecla({ forma: 'mapa', ancho: 150, tono: 'sigue', clase: 'alta', num: '1.4', nom: 'Condiciones' }),
    tecla({ forma: 'mapa', ancho: 150, tono: 'porhacer', num: '1.5', nom: 'Ciclos' })));

// ---------- las teclas de cada opción ----------

const grupo = (titulo, nota, { clase = '', columnas, id }, teclas) => el('section', { class: `grupo ${clase}`, id, role: 'group', 'aria-label': titulo },
  el('div.grupo-titulo', null, el('h2.t-subtitulo', null, titulo), nota && el('p.t-nota.claro-suave', null, nota)),
  [teclas].flat().length > 0 && el('div.grupo-teclas', { style: { '--n': columnas[0], '--n-tel': columnas[1] } }, teclas));

const opcion = (elegida, num, alTocar, props = {}) => tecla({
  ancho: 200, anchoTel: 250, tono: elegida ? 'elegida' : 'porhacer', presionada: elegida, 'aria-pressed': String(elegida), num, onclick: alTocar, ...props
});

// Cada letra se ve en su propia tecla.
const VISTA = {
  redonda: ["'National Park'", 800, 1.05], videojuego: ["'Tektur'", 700, 1], caricatura: ["'Lilita One'", 400, 1.1],
  codigo: ["'Red Hat Mono'", 700, 1], libro: ["'Zilla Slab'", 700, 1.16], facil: ["'Lexend'", 600, 0.95]
};
const vista = ([letra, peso, k]) => ({ '--letra-titulo': `${letra}, sans-serif`, '--peso': peso, '--k': k });

const SONIDOS = [['clic', 'Clic', '#1f6bdd'], ['toc', 'Toc', '#8a5a33'], ['suave', 'Suave', '#d9301f'], ['ninguno', 'Sin sonido']];

let parte = 'hecha'; // la parte que se está pintando

function tablero(a, repintar) {
  const puestas = juegoDe(a).pinturas;
  return el('div.placa.tablero', null,
    el('div.pintura', null,
      grupo('Pinta una parte', 'Elige qué quieres pintar y después el color. Se guarda en El tuyo.', { columnas: [4, 2], id: 'pintar' },
        Object.entries(PARTES).map(([id, nombre]) => opcion(id === parte, nombre, () => { parte = id; repintar(); }, { ancho: 300 }))),
      el('div.grupo-teclas.pinturas', { role: 'group', 'aria-label': `Color para ${PARTES[parte]}`, style: { '--n': 12, '--n-tel': 6 } },
        Object.entries(PINTURAS).map(([id, [nombre, color]]) => {
          const puesta = puestas[parte] === id;
          return tecla({
            ancho: 100, style: { '--tono': color }, presionada: puesta, 'aria-pressed': String(puesta), 'aria-label': nombre, title: nombre, num: puesta && dibujo('palomita'),
            onclick: () => ajustar({ tuyo: pintar(ver().ajustes, parte, id), juego: 'tuyo' })
          });
        }))),
    grupo('Tipo de letra', 'Cambia los títulos y las teclas. Fácil de leer cambia todo el texto.', { columnas: [6, 2] },
      Object.entries(LETRAS).map(([id, l]) => opcion(a.letra === id, l.nombre, () => ajustar({ letra: id }), { style: vista(VISTA[id]) }))),
    el('div.grupos', null,
      grupo('Tamaño del texto', null, { columnas: [3, 3], clase: 'mitad' },
        [['chico', 'Chico', 0.85], ['normal', 'Normal', 1.05], ['grande', 'Grande', 1.3]].map(([id, nombre, escala]) =>
          opcion(a.tamano === id, el('span', { style: { 'font-size': `${escala}em` } }, nombre), () => ajustar({ tamano: id }), { anchoTel: 175 }))),
      grupo('Modo', 'Auto usa el de tu dispositivo.', { columnas: [3, 3], clase: 'mitad' },
        [['claro', 'Claro'], ['oscuro', 'Oscuro'], ['auto', 'Auto']].map(([id, nombre]) => opcion(a.modo === id, nombre, () => ajustar({ modo: id }), { anchoTel: 175 })))),
    el('div.grupos', null,
      grupo('Sonido de las teclas', null, { columnas: [4, 2], clase: 'dos-tercios' },
        SONIDOS.map(([id, nombre, color]) => opcion(a.sonido === id, [color && el('span.tallo', { style: { color } }, dibujo('cruz')), nombre],
          () => { ajustar({ sonido: id }); sonar('tecla', id); }, { dataset: { silencio: '' } }))),
      grupo('Animaciones', null, { columnas: [2, 2], clase: 'un-tercio' },
        [['todas', 'Todas'], ['pocas', 'Pocas']].map(([id, nombre]) => opcion(animaciones(a) === id, nombre, () => ajustar({ animaciones: id }))))));
}

// ---------- pantalla ----------

function volverAlOriginal() {
  const antes = structuredClone(ver().ajustes);
  ajustar({ ...ajustesOriginales(), tuyo: antes.tuyo });
  aviso(antes.tuyo ? 'Todo quedó como al principio. El tuyo sigue guardado.' : 'Todo quedó como al principio.', { accion: 'Deshacer', alTocar: () => ajustar(antes), dura: 8000 });
}

const salir = () => { location.hash = '#/perfil'; };

export const personalizar = ({ repintar }) => ({
  titulo: 'Personaliza la app',
  fondo: 'tapete',
  alTeclear(ev) {
    if (ev.key === 'Escape') salir();
  },
  dibujar() {
    const { ajustes: a } = ver();
    const grande = anchoGrande.matches;
    const original = tecla({ ancho: 300, clase: 'volver-original', num: 'Volver al original', onclick: volverAlOriginal });
    return el('div.pantalla.personalizar', { dataset: { clave: grande ? 'grande' : 'chica' } },
      el('header.personalizar-arriba', null,
        el('button.esc-boton.salir', { type: 'button', onclick: salir }, imagen('esc.webp', 'salir-cara'), el('span.t-nota', null, 'Volver al perfil')),
        grande && original),
      el('main', { id: 'principal', tabindex: '-1' },
        el('h1.t-titulo-grande', null, 'Personaliza la app'),
        el('p', null, 'Lo que toques cambia al momento y se guarda en este dispositivo.'),
        el('div.colores-y-muestra', null,
          el('section', null, el('h2.t-titulo', null, 'Colores'), el('div.caja', null, juegos(a))),
          el('section', null, el('h2.t-titulo', null, 'Así se ve'), muestra())),
        el('div.caja', null, el('div.caja-dentro', null, tablero(a, repintar))),
        !grande && original));
  }
});
