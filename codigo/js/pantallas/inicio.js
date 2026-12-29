// La primera vez: qué quieres aprender, qué quieres hacer, con qué programa y en qué nivel.
// También sirve para cambiar de meta después. Aquí mismo están las secciones que vienen en camino.
import { el, tecla, teclita, imagen, aviso } from '../dom.js';
import { ver, cambiar } from '../estado.js';
import { NIVELES, NOMBRE_NIVEL } from '../reglas.js';
import { METAS, META, PROGRAMAS, PROXIMAS, MAS_ADELANTE } from '../../contenido/secciones.js';
import { anchoGrande, cabecera, cuentas, interruptor, menuDeAbajo } from '../piezas.js';
import { pedirCopia } from '../copia.js';
import { seccionesChicas } from './mapa.js';

const POR_NIVEL = {
  facil: 'Paso por paso. Tarda más y se entiende mejor.',
  medio: 'Explicación normal.',
  dificil: 'Pocas explicaciones y más reto.'
};

export const inicio = ({ repintar }) => {
  const yaEligio = ver().ruta.elegida;
  let paso = yaEligio ? 1 : 0;
  let meta = null;
  let programa = null;

  const ir = (n) => {
    paso = n;
    repintar();
    window.scrollTo(0, 0);
    document.getElementById('pregunta')?.focus({ preventScroll: true });
  };
  const irAlMapa = () => { location.hash = '#/mapa'; };
  const terminar = (nivel) => {
    cambiar((e) => {
      e.ruta = { ...e.ruta, elegida: true, ...(meta && { meta, programa }) };
      if (nivel) e.nivel = nivel;
    });
    irAlMapa();
  };

  const PASOS = [
    () => ({
      dice: 'Hola, soy Esc. ¿Qué quieres aprender?',
      nota: 'Cada lección que termines es una tecla de tu teclado.',
      columnas: 3,
      teclas: [
        tecla({ forma: 'mapa', ancho: 300, tono: 'sigue', num: 'Programación', nom: 'Páginas, apps y juegos', onclick: () => ir(1) }),
        ...Object.values(PROXIMAS).map((s) => tecla({
          forma: 'mapa', ancho: 300, tono: 'apagada', num: s.nombre, nom: 'Próximamente',
          onclick: () => aviso(`${s.nombre} viene en camino. Por ahora está abierta Programación.`)
        }))
      ]
    }),
    () => ({
      dice: '¿Qué te gustaría hacer?',
      nota: 'Las bases son las mismas para todo. Si cambias de idea, no pierdes nada.',
      columnas: 3,
      teclas: METAS.map((m) => tecla({ forma: 'mapa', ancho: m.id === 'todo' ? 500 : 300, anchoTel: 300, clase: m.id === 'todo' ? 'doble' : '', num: m.nombre, nom: m.detalle, onclick: () => { meta = m.id; ir(2); } }))
    }),
    () => {
      const [primero, ...otros] = META[meta].programas;
      const deEse = (id, extra) => tecla({ forma: 'mapa', ancho: 300, num: PROGRAMAS[id][0], nom: PROGRAMAS[id][1], onclick: () => { programa = id; ir(3); }, ...extra });
      return {
        dice: meta === 'todo' ? 'Estos son los programas que se usan. ¿Con cuál empiezas?' : `Para eso se usan estos. ¿Con cuál empiezas?`,
        nota: `Te recomiendo ${PROGRAMAS[primero][0]}, el amarillo. Si prefieres otro, tócalo.`,
        columnas: 2,
        clase: 'programas',
        teclas: [deEse(primero, { tono: 'sigue' }), ...otros.map((id) => deEse(id))]
      };
    },
    () => ({
      dice: '¿Cómo te lo explico?',
      nota: 'Puedes cambiarlo cuando quieras y sigues en el mismo número.',
      columnas: 3,
      clase: 'programas',
      teclas: NIVELES.map((n) => tecla({ forma: 'mapa', ancho: 300, num: NOMBRE_NIVEL[n], nom: POR_NIVEL[n], onclick: () => terminar(n) }))
    })
  ];

  return {
    titulo: 'Empieza aquí',
    fondo: 'tapete',
    alTeclear(ev) {
      if (ev.key === 'Escape' && paso > (yaEligio ? 1 : 0)) ir(paso - 1);
    },
    dibujar() {
      const { dice, nota, columnas, clase = '', teclas } = PASOS[paso]();
      return el('main.pantalla.inicio', { id: 'principal', tabindex: '-1' },
        el('div.inicio-paso', { dataset: { clave: `paso-${paso}` } },
          el('div.inicio-esc', null,
            imagen(paso ? 'esc-feliz.webp' : 'esc.webp', 'inicio-cara'),
            el('div.inicio-dice', null, el('h1.t-titulo-grande', { id: 'pregunta', tabindex: '-1' }, dice), el('p', null, nota))),
          el('div.caja', null, el('div.caja-dentro', null,
            el('div', { class: `placa inicio-teclas ${clase}`, style: { '--n': columnas } }, teclas)))),
        el('div.inicio-abajo', null,
          el('span.inicio-avance', { role: 'img', 'aria-label': `Pregunta ${paso + 1} de ${PASOS.length}` }, PASOS.map((_, i) => teclita(i < paso ? 'hecha' : i === paso ? 'sigue' : 'porhacer'))),
          paso > 0 && el('button.enlace', { type: 'button', onclick: () => (yaEligio && paso === 1 ? irAlMapa() : ir(paso - 1)) }, yaEligio && paso === 1 ? 'Volver al mapa' : 'Atrás'),
          !yaEligio && el('button.enlace', { type: 'button', onclick: () => terminar() }, 'Saltar e ir al mapa'),
          !yaEligio && paso === 0 && el('button.enlace', { type: 'button', onclick: () => pedirCopia({ alPoner: () => terminar() }) }, 'Ya tengo una copia de mi avance')));
    }
  };
};

// ---------- secciones que vienen en camino ----------

export const seccion = (cual) => () => {
  const s = PROXIMAS[cual];
  return {
    titulo: s.nombre,
    fondo: 'tapete',
    dibujar() {
      const e = ver();
      const grande = anchoGrande.matches;
      return el('div.pantalla.seccion', { dataset: { clave: grande ? 'grande' : 'chica' } },
        grande ? cabecera(cual) : el('header.cabecera', null, cuentas(e), seccionesChicas(cual)),
        el('main', { id: 'principal', tabindex: '-1' },
          el('section.sigue-con', null,
            el('div', null,
              el('h1.t-titulo-grande', null, `${s.nombre} viene en camino`),
              el('p', null, `${s.resumen} Mientras llega, las Bases de programación ya están abiertas.`)),
            tecla({ ancho: 300, anchoTel: 500, tono: 'sigue', clase: 'empezar', num: 'Ir a Programación', href: '#/mapa' })),
          el('div.caja', null, el('div.caja-dentro', null, el('div.placa.en-camino', null,
            el('h2.t-subtitulo', null, 'Lo que vas a aprender'),
            el('ul', null, s.metas.map(([nombre, texto]) => el('li', null, interruptor(s.tallo), el('div', null, el('b', null, nombre), el('p.t-nota.claro-suave', null, texto))))),
            s.programas.length > 0 && [
              el('h2.t-subtitulo', null, 'Con estos programas'),
              el('ul', null, s.programas.map((id) => el('li', null, interruptor('var(--cod-numero)'), el('div', null, el('b', null, PROGRAMAS[id][0]), el('p.t-nota.claro-suave', null, PROGRAMAS[id][1])))))]))),
          el('p.mas-adelante', null, `Más adelante también habrá ${MAS_ADELANTE}.`)),
        !grande && menuDeAbajo());
    }
  };
};
