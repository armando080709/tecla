// Premium: toda la personalización, los íconos y los widgets, con un solo pago. Aprender siempre es gratis.
// Quién lo tiene lo dice Android (herramientas/android): en el APK de la tienda, la compra; en el del dueño, siempre abierto.
// En la página no se vende. En esta computadora y en la copia privada de Claude está abierto, para poder trabajar.
import { el, tecla, ventana, aviso, android, enClaude } from './dom.js';
import { ver } from './estado.js';
import { ajustesQueSeVen } from './reglas.js';
import { siguiente } from './piezas.js';
import { racha, diaDe, sumaDias } from './reglas.js';
import { coloresDe } from './colores.js';
import { estaOscuro } from './tema.js';

export const tienePremium = () => (android() ? android().premium() : location.hostname === 'localhost' || enClaude());

/** Los ajustes que se usan de verdad. Lo de Premium que ya se había elegido no se borra: regresa al comprarlo. */
export const misAjustes = () => ajustesQueSeVen(ver().ajustes, tienePremium());

let alCambiar = () => {};
let abierta = null;

const DICE = {
  cancelado: 'No se hizo la compra. No se te cobró nada.',
  pendiente: 'Tu pago está en camino. Premium se abre solo cuando se complete.',
  nada: 'Esta cuenta de Google Play no tiene Premium comprado.',
  'sin-tienda': 'No se pudo abrir Google Play. Revisa tu internet y vuelve a intentarlo.',
  error: 'Google Play no pudo terminar la compra. Vuelve a intentarlo en un rato.'
};

export function prepararPremium(repintar) {
  alCambiar = repintar;
  // Android llama aquí cuando se compra, se recupera o se devuelve.
  window.alCambiarPremium = (como) => {
    if (como === 'listo') {
      abierta?.close();
      aviso('Ya tienes Premium. Personaliza todo lo que quieras.', { dura: 7000 });
    } else if (DICE[como]) aviso(DICE[como], { dura: 7000 });
    alCambiar();
    ponerWidgets();
  };
  ponerWidgets();
}

export function ofrecerPremium() {
  const enTienda = Boolean(android());
  const precio = (enTienda && android().precio()) || '49 pesos';
  abierta = ventana({
    titulo: 'Tecla Premium',
    clase: 'premium',
    alCerrar: () => { abierta = null; },
    contenido: [
      el('p', null, `Un solo pago de ${precio}. Es tuyo para siempre, sin mensualidades.`),
      el('ul.lista-premium', null,
        ['Todos los juegos de colores y el tuyo, pintado parte por parte', 'Todos los tipos de letra', 'Ocho íconos para la app', 'Widgets con tu racha y con lo que sigue'].map((x) => el('li', null, x))),
      el('p', null, 'Las lecciones, los exámenes y los proyectos son gratis, con o sin Premium.'),
      !enTienda && el('p.t-fuerte', null, 'Se va a poder comprar en la app de Android. En esta página todavía no.')
    ],
    teclas: enTienda
      ? [
        tecla({ ancho: 300, tono: 'sigue', num: 'Comprar Premium', onclick: () => android().comprar() }),
        tecla({ ancho: 300, num: 'Ya lo compré', onclick: () => android().restaurar() }),
        tecla({ ancho: 300, num: 'Ahora no', onclick: () => abierta?.close() })
      ]
      : [tecla({ ancho: 300, tono: 'sigue', num: 'Entendido', onclick: () => abierta?.close() })]
  });
}

// ---------- widgets ----------

let ultimoEnvio = '';

/** Le pasa a Android lo que muestran los widgets. Android cuenta solo si la racha ya se perdió. */
export function ponerWidgets() {
  if (!android()) return;
  const e = ver();
  const r = racha(e);
  const hoy = diaDe(Date.now());
  const s = siguiente(e);
  const a = misAjustes();
  const c = coloresDe(a, estaOscuro(a));
  const que = s?.tipo === 'examen' ? 'Examen' : s?.tipo === 'proyecto' ? 'Proyecto' : s?.corto ?? 'Todo hecho';
  const datos = JSON.stringify({
    dias: r.dias, ultimo: r.dias ? (r.hoyHecho ? hoy : sumaDias(hoy, -1)) : '',
    que, nombre: s ? (s.tipo === 'leccion' ? s.nombre.slice(s.corto.length + 1) : s.detalle.split('. ')[0]) : 'Repasa lo que quieras',
    ruta: s?.href ?? '#/mapa',
    colores: { fondo: c.tapete, letra: c.tinta, tecla: c.sigue, tinta: c['tinta-fija'] }
  });
  if (datos === ultimoEnvio) return;
  ultimoEnvio = datos;
  android().widgets(datos);
}
