// Partes de pantalla que se usan en varios lugares.
import { el, tecla, dibujo, imagen, plural, ventana, corazones, aviso } from './dom.js';
import { ver, cambiar } from './estado.js';
import { NIVELES, NOMBRE_NIVEL, REGLAS, racha, vidasAhora, puedeComprar, comprarVida, queSigue, leccionHecha } from './reglas.js';
import { ETAPAS, buscarTema } from '../contenido/ruta.js';
import { sonar } from './sonidos.js';

/** true en computadora, false en teléfono (o en una ventana angosta). */
export const anchoGrande = window.matchMedia('(width >= 1181px)');

const seUsaTeclado = window.matchMedia('(hover: hover) and (pointer: fine)');
export const conTeclado = () => seUsaTeclado.matches;

export const inicial = (e) => (e.perfil.nombre.trim()[0] ?? '').toUpperCase();

/** Interruptor sin tecla: algo que todavía no está. */
export const interruptor = (tallo, doble) => el('span', { class: `interruptor ${doble ? 'doble' : ''}`, style: { '--tallo': tallo }, 'aria-hidden': 'true' }, el('i'), el('i'));

const cuenta = (figura, texto, clase = '') => el('span', { class: `cuenta ${clase}` }, figura, texto);

/** Racha, vidas y monedas. */
export function cuentas(e = ver()) {
  const r = racha(e);
  const v = vidasAhora(e);
  return el('div.cuentas', null,
    cuenta(imagen(r.hoyHecho ? 'esc-feliz.webp' : 'esc.webp', 'cuenta-esc'), plural(r.dias, 'día', 'días')),
    cuenta(dibujo('corazon', 'lleno'), plural(v.cuantas, 'vida', 'vidas')),
    cuenta(dibujo('moneda'), el('span', null, String(e.monedas), el('span.solo-lector', null, ' monedas'))));
}

const SECCIONES = [
  ['mapa', '#/mapa', 'Programación'],
  ['animacion', '#/seccion/animacion', 'Animación', 'pronto'],
  ['ia', '#/seccion/ia', 'IA', 'pronto']
];

/** Lo de arriba en el mapa, el perfil y las secciones. */
export function cabecera(activa) {
  const e = ver();
  const enPerfil = activa === 'perfil';
  return el('header.cabecera', null,
    tecla({ href: '#/mapa', clase: 'logo', ancho: 150, tono: 'sigue', num: 'tecla', 'aria-label': 'Tecla, ir al mapa' }),
    el('nav.secciones', { 'aria-label': 'Secciones' }, SECCIONES.map(([id, href, nombre, nota]) =>
      el('a', { href, 'aria-current': activa === id && 'page' }, nombre, nota && el('small', null, ` ${nota}`)))),
    cuentas(e),
    tecla({
      href: '#/perfil', forma: 'letra', clase: 'yo', ancho: 100, tono: enPerfil ? 'elegida' : 'hecha', presionada: enPerfil,
      num: inicial(e) || dibujoPersona(), 'aria-label': 'Mi perfil', 'aria-current': enPerfil && 'page'
    }));
}

const dibujoPersona = () => {
  const s = dibujo('corazon', 'persona');
  s.innerHTML = '<circle cx="12" cy="7.6" r="4.6" fill="currentColor"/><path d="M2.8 21.4c.5-4.900 4.200-7.700 9.200-7.700s8.700 2.800 9.200 7.700z" fill="currentColor"/>';
  return s;
};
export { dibujoPersona };

/** Menú de abajo en el teléfono. */
export const menuDeAbajo = (activa) => el('nav.menu-abajo.placa', { 'aria-label': 'Menú' },
  [['mapa', 'Mapa'], ['perfil', 'Perfil']].map(([id, nombre]) =>
    tecla({ href: `#/${id}`, ancho: 300, tono: activa === id ? 'elegida' : 'porhacer', presionada: activa === id, num: nombre, 'aria-current': activa === id && 'page' })));

const EXPLICA = { facil: 'Paso por paso', medio: 'Explicación normal', dificil: 'Pocas pistas' };

/** Las tres teclas de nivel. */
export const teclasDeNivel = ({ nivel, alElegir, nota = true, ancho = 150, anchoTel }) => NIVELES.map((n) =>
  tecla({
    forma: nota ? 'mapa' : 'accion', ancho, anchoTel, clase: 'nivel', tono: n === nivel ? 'elegida' : 'porhacer', presionada: n === nivel,
    'aria-pressed': String(n === nivel), num: NOMBRE_NIVEL[n], nom: nota ? EXPLICA[n] : undefined, onclick: () => alElegir(n)
  }));

/** Texto y dirección de lo que sigue. */
export function siguiente(e = ver()) {
  const s = queSigue(e, ETAPAS);
  if (!s) return null;
  if (s.tipo === 'leccion') {
    const { tema } = buscarTema(s.id);
    const nivel = NOMBRE_NIVEL[e.nivel].toLowerCase();
    return {
      ...s, corto: s.id, nombre: `${s.id} ${tema.nombre}`, href: `#/leccion/${s.id}`,
      detalle: `${tema.gancho} Nivel ${nivel}, unos ${tema.minutos[e.nivel]} minutos.`,
      empezada: Boolean(e.avance[`${s.id}|${e.nivel}`]?.paso), lista: tema.niveles.includes(e.nivel)
    };
  }
  const etapa = ETAPAS.find((x) => x.n === s.etapa);
  if (s.tipo === 'examen') {
    return { ...s, corto: 'el examen', nombre: `el examen de ${etapa.nombre}`, href: `#/examen/${s.etapa}`, detalle: `${REGLAS.preguntas} preguntas de toda la etapa. Aquí no pierdes vidas y lo puedes repetir.`, empezada: Boolean(e.avance[`examen-${s.etapa}|${e.nivel}`]?.orden), lista: true };
  }
  return { ...s, corto: 'el proyecto', nombre: 'el proyecto', href: `#/proyecto/${s.etapa}`, detalle: `${etapa.proyecto}. Al terminarlo ganas la tecla de esta etapa.`, empezada: Boolean(e.avance[`proyecto-${s.etapa}`]), lista: true };
}

/** Esc jala su cable: una vuelta por cada día de racha. Sin racha, corre suelto. */
export const carrera = (dias, { gana } = {}) => el('div', {
  class: `carrera ${gana ? 'gana' : ''}`, style: { '--dias': dias }, role: 'img',
  'aria-label': dias ? `Esc jala un cable con ${plural(dias, 'vuelta', 'vueltas')}` : 'Esc corre suelto, sin cable'
},
el('span.carrera-piso', null, dias > 0 && el('span.piso-cable'), imagen(dias ? 'sombra-corre.webp' : 'sombra-libre.webp', 'piso-esc')),
dias > 0 && [el('span.cable-recto'), el('span.cable-vueltas')],
imagen(dias ? 'esc-corre.webp' : 'esc-libre.webp', 'carrera-esc'));

/** 2026-12-14 en palabras: "14 de diciembre". Si es de otro año, también lo dice. */
export const fecha = (dia) => {
  const [a, m, d] = dia.split('-').map(Number);
  return new Date(a, m - 1, d, 12).toLocaleDateString('es', { day: 'numeric', month: 'long', year: a === new Date().getFullYear() ? undefined : 'numeric' });
};

/** Cuánto falta, en palabras: "12 min". */
export const espera = (ms) => {
  const min = Math.max(1, Math.ceil(ms / 60000));
  return min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`;
};

export function intentarComprar() {
  const r = cambiar((e) => comprarVida(e));
  if (r.si) {
    sonar('moneda');
    aviso(`Listo, compraste una vida. Tienes ${vidasAhora(ver()).cuantas}.`);
  } else if (r.motivo === 'llenas') {
    aviso('Ya tienes todas tus vidas.');
  } else {
    aviso(`Te faltan ${plural(r.faltan, 'moneda', 'monedas')}. Cada lección nueva te da ${REGLAS.monedas.leccion}.`);
  }
  return r.si;
}

/** Tecla para comprar una vida. Dice de una vez si se puede. */
export function teclaDeVida(e = ver(), extra = {}) {
  const p = puedeComprar(e);
  const nom = p.si ? `Cuesta ${REGLAS.costoVida} monedas` : p.motivo === 'llenas' ? 'Ya tienes todas' : `Te faltan ${p.faltan} monedas`;
  return tecla({ forma: 'barra', ancho: 300, tono: 'porhacer', num: 'Comprar una vida', nom, 'aria-disabled': !p.si && 'true', onclick: intentarComprar, ...extra });
}

/** Cuando se acaban las vidas en medio de una lección. */
export function sinVidas({ alSeguir, alSalir }) {
  const e = ver();
  const p = puedeComprar(e);
  const { faltan } = vidasAhora(e);
  const repaso = ETAPAS.flatMap((x) => x.temas).find((t) => leccionHecha(e, t.id, e.nivel) && t.niveles.includes(e.nivel));
  let sigue = false;
  const v = ventana({
    titulo: 'Te quedaste sin vidas',
    contenido: [
      el('div', null, corazones(0)),
      el('p', null, 'Lo que llevas de la lección ya está guardado. Puedes seguir en cuanto tengas una vida.'),
      el('ul.lista', null,
        el('li', null, p.si ? `Comprar una con ${REGLAS.costoVida} monedas. Tienes ${e.monedas}.` : `Una vida cuesta ${REGLAS.costoVida} monedas y tienes ${e.monedas}.`),
        el('li', null, repaso ? `Repasar ${repaso.id} ${repaso.nombre}. Al terminar ganas una vida.` : 'Cuando termines una lección, repasarla te da una vida.'),
        el('li', null, `Esperar. La próxima regresa sola en ${espera(faltan)}.`))
    ],
    teclas: [
      p.si && tecla({ ancho: 200, tono: 'sigue', num: 'Comprar una vida', onclick: () => { if (intentarComprar()) { sigue = true; v.close(); } } }),
      repaso && tecla({ ancho: 200, num: `Repasar ${repaso.id}`, onclick: () => { v.close(); location.hash = `#/leccion/${repaso.id}`; } }),
      tecla({ ancho: 200, num: 'Volver al mapa', onclick: () => { v.close(); alSalir?.(); } })
    ],
    alCerrar: () => sigue && alSeguir?.()
  });
}

/** Lo que todavía no está hecho. */
export function enCamino(titulo, texto) {
  const v = ventana({
    titulo,
    contenido: [el('p', null, texto)],
    teclas: [tecla({ ancho: 300, tono: 'sigue', num: 'Entendido', onclick: () => v.close() })]
  });
}
