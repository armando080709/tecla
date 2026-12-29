// Premium: toda la personalización, los íconos y los widgets, con un solo pago. Aprender siempre es gratis.
// Quién lo tiene lo dice Android (herramientas/android): en el APK de la tienda, la compra; en el del dueño, siempre abierto.
// En la página no se vende. En esta computadora y en la copia privada de Claude está abierto, para poder trabajar.
import { el, tecla, imagen, ventana, aviso, android, enClaude } from './dom.js';
import { ver } from './estado.js';
import { ajustesQueSeVen } from './reglas.js';
import { siguiente } from './piezas.js';
import { racha, diaDe, sumaDias, leccionHecha, NIVELES } from './reglas.js';
import { ETAPAS } from '../contenido/ruta.js';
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
  nada: 'Esta cuenta de Google Play no tiene Premium.',
  'sin-tienda': 'No se pudo abrir Google Play. Revisa tu internet y vuelve a intentarlo.',
  error: 'Google Play no pudo terminar la compra. Vuelve a intentarlo en un rato.'
};

export function prepararPremium(repintar) {
  alCambiar = repintar;
  // Android llama aquí cuando se compra, se recupera o se devuelve.
  window.alCambiarPremium = (como) => {
    if (como === 'listo') {
      abierta?.close();
      aviso('¡Ya tienes Premium! Esc está brincando. Ahora sí, píntala como quieras.', { dura: 7000 });
    } else if (DICE[como]) aviso(DICE[como], { dura: 7000 });
    alCambiar();
    ponerWidgets();
  };
  ponerWidgets();
}

// El título depende de lo que se tocó.
const TITULOS = {
  color: 'Ese color te queda muy bien',
  letra: 'Esa letra tiene estilo',
  icono: 'Qué buen gusto para los íconos',
  widget: 'Esc quiere vivir en tu pantalla'
};

/** motivo: color, letra, icono o widget. Con cualquier otra cosa sale el título de siempre. */
export function ofrecerPremium(motivo) {
  const enTienda = Boolean(android());
  const precio = (enTienda && android().precio()) || '49 pesos';
  abrir({
    titulo: TITULOS[motivo] ?? 'Haz que Tecla sea tuya',
    contenido: [
      el('div.premium-foto', { 'aria-hidden': 'true' }, ['racha', 'dice', 'mini'].map((id) => imagen(`widget-${id}.webp`))),
      el('p', null, el('b', null, 'Tecla Premium: '), `un solo pago de ${precio} y es tuya para siempre. Sin mensualidades y sin letras chiquitas.`),
      el('ul.lista-premium', null,
        ['Siete widgets para que Esc te eche porras desde tu pantalla', 'Ocho íconos, para que combine con tu fondo', 'Todos los colores, y uno que pintas tú', 'Seis letras, de videojuego a caricatura'].map((x) => el('li', null, x))),
      el('p', null, 'Aprender siempre es gratis: Premium es puro estilo.'),
      !enTienda && el('p.t-fuerte', null, 'Se va a poder comprar en la app de Android. En esta página todavía no.')
    ],
    teclas: enTienda
      ? [
        tecla({ ancho: 300, tono: 'sigue', num: 'Comprar Premium', onclick: () => android().comprar() }),
        tecla({ ancho: 300, num: 'Tengo un código', onclick: pedirCodigo }),
        tecla({ ancho: 300, num: 'Ya lo compré', onclick: () => android().restaurar() }),
        tecla({ ancho: 300, num: 'Ahora no', onclick: () => abierta?.close() })
      ]
      : [tecla({ ancho: 300, tono: 'sigue', num: 'Entendido', onclick: () => abierta?.close() })]
  });
}

/** Una sola ventana de Premium a la vez. El aviso de que se cerró llega tarde: solo cuenta si no se abrió otra. */
function abrir(que) {
  abierta?.close();
  const esta = ventana({ ...que, clase: 'premium', alCerrar: () => { if (abierta === esta) abierta = null; } });
  abierta = esta;
}

/**
 * Códigos de regalo. Los crea el dueño en Play Console y los revisa Google, que solo deja usar cada uno una vez.
 * Aquí no se guarda ni se revisa ninguno: al canjearlo, Premium llega como una compra (tienda/Cobro.java).
 */
function pedirCodigo() {
  const campo = el('input', {
    id: 'codigo-regalo', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '64', enterkeyhint: 'go',
    onkeydown: (ev) => {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      usar();
    }
  });
  function usar() {
    const codigo = campo.value.replace(/\s/g, '');
    if (!/^[A-Za-z0-9_-]{4,64}$/.test(codigo)) {
      aviso(codigo ? 'Ese código no se ve completo. Solo lleva letras y números.' : 'Escribe tu código primero.');
      campo.focus();
      return;
    }
    if (!android().canjear(codigo)) aviso(DICE['sin-tienda'], { dura: 7000 });
  }
  abrir({
    titulo: 'Tengo un código',
    contenido: [
      el('p', null, 'Con un código de regalo, Premium es gratis. Cada código sirve una sola vez.'),
      el('div.campo', null, el('label', { for: 'codigo-regalo' }, 'Tu código'), campo),
      el('p', null, 'Se abre Google Play para aceptarlo. Después regresa aquí y Premium se abre solo.')
    ],
    teclas: [
      tecla({ ancho: 300, tono: 'sigue', num: 'Usar código', onclick: usar }),
      tecla({ ancho: 300, num: 'Regresar', onclick: () => ofrecerPremium() })
    ]
  });
  campo.focus();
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
  const etapa = ETAPAS.find((x) => x.n === s?.etapa) ?? ETAPAS[0];
  const datos = JSON.stringify({
    dias: r.dias, ultimo: r.dias ? (r.hoyHecho ? hoy : sumaDias(hoy, -1)) : '',
    que, nombre: s ? (s.tipo === 'leccion' ? s.nombre.slice(s.corto.length + 1) : s.detalle.split('. ')[0]) : 'Repasa lo que quieras',
    ruta: s?.href ?? '#/mapa',
    hechos: e.dias.slice(-7),
    etapa: etapa.nombre, temas: etapa.temas.map((t) => NIVELES.some((n) => leccionHecha(e, t.id, n))),
    tipo: a.letra,
    colores: { fondo: c.tapete, letra: c.tinta, tecla: c.sigue, tinta: c['tinta-fija'], claro: c['claro-fijo'], placa: c.placa, hecha: c.hecha }
  });
  if (datos === ultimoEnvio) return;
  ultimoEnvio = datos;
  android().widgets(datos);
}
