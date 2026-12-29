// Reglas del juego: racha, vidas, monedas, logros y qué sigue.
// Aquí no hay nada de pantalla, solo cuentas. Por eso se pueden probar solas (carpeta pruebas).

export const NIVELES = ['facil', 'medio', 'dificil'];

export const NOMBRE_NIVEL = { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil' };

export const REGLAS = {
  vidasMax: 5,
  minutosPorVida: 30,
  costoVida: 50,
  monedas: { leccion: 20, sinErrores: 10, repaso: 5, examen: 50, proyecto: 100 },
  aprobar: 0.8,
  preguntas: 10 // cuántas lleva un examen
};

// ---------- estado ----------

export function estadoNuevo(ahora = Date.now()) {
  return {
    version: 1,
    creado: diaDe(ahora),
    perfil: { nombre: '', usuario: '', bio: '', meta: '' },
    ruta: { elegida: false, meta: '' },
    nivel: 'facil',
    actual: '1.1',
    lecciones: {},
    avance: {},
    examenes: {},
    proyectos: {},
    monedas: 0,
    vidas: { cuantas: REGLAS.vidasMax, desde: null },
    dias: [],
    mejorRacha: 0,
    ajustes: ajustesOriginales()
  };
}

export function ajustesOriginales() {
  return {
    juego: 'sandia',
    tuyo: null,
    letra: 'redonda',
    tamano: 'normal',
    modo: 'claro',
    sonido: 'clic',
    animaciones: null // null: se decide según el dispositivo
  };
}

/** Lo que se puede elegir sin Premium. "Fácil de leer" es gratis para que cualquiera pueda leer bien. */
export const GRATIS = { juegos: ['sandia'], letras: ['redonda', 'facil'] };

/** Sin Premium, lo que sea de Premium se ve como el original. No cambia lo guardado. */
export function ajustesQueSeVen(ajustes, premium) {
  if (premium) return ajustes;
  return {
    ...ajustes,
    juego: GRATIS.juegos.includes(ajustes.juego) ? ajustes.juego : 'sandia',
    letra: GRATIS.letras.includes(ajustes.letra) ? ajustes.letra : 'redonda'
  };
}

const esObjeto = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** Completa lo que falte y quita lo que no tenga sentido, para que un guardado viejo o dañado no rompa la app. */
export function completar(leido, ahora = Date.now()) {
  const e = estadoNuevo(ahora);
  if (!esObjeto(leido)) return e;
  for (const llave of Object.keys(e)) {
    const v = leido[llave];
    if (v === undefined || v === null) continue;
    if (esObjeto(e[llave])) {
      if (esObjeto(v)) e[llave] = { ...e[llave], ...v };
    } else if (Array.isArray(e[llave])) {
      if (Array.isArray(v)) e[llave] = v;
    } else if (typeof v === typeof e[llave]) {
      e[llave] = v;
    }
  }
  if (!NIVELES.includes(e.nivel)) e.nivel = 'facil';
  e.monedas = entero(e.monedas, 0);
  e.mejorRacha = entero(e.mejorRacha, 0);
  e.vidas.cuantas = Math.min(REGLAS.vidasMax, entero(e.vidas.cuantas, REGLAS.vidasMax));
  if (typeof e.vidas.desde !== 'number' || !Number.isFinite(e.vidas.desde)) e.vidas.desde = null;
  e.dias = [...new Set(e.dias.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
  for (const k of Object.keys(e.perfil)) if (typeof e.perfil[k] !== 'string') e.perfil[k] = '';
  return e;
}

const entero = (n, siNo) => (Number.isFinite(n) ? Math.max(0, Math.floor(n)) : siNo);

// ---------- días y racha ----------

const dos = (n) => String(n).padStart(2, '0');

/** Día en el calendario del dispositivo: 2026-12-28 */
export function diaDe(t) {
  const d = new Date(t);
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export function sumaDias(dia, n) {
  const [a, m, d] = dia.split('-').map(Number);
  return diaDe(new Date(a, m - 1, d + n, 12)); // a mediodía, para que el cambio de horario no estorbe
}

export function racha(e, ahora = Date.now()) {
  const hechos = new Set(e.dias);
  const hoy = diaDe(ahora);
  const hoyHecho = hechos.has(hoy);
  let dia = hoyHecho ? hoy : sumaDias(hoy, -1);
  let dias = 0;
  while (hechos.has(dia)) {
    dias++;
    dia = sumaDias(dia, -1);
  }
  return { dias, hoyHecho, mejor: Math.max(dias, e.mejorRacha), seEscapo: dias === 0 && e.dias.length > 0 };
}

/** Los siete días de esta semana, de lunes a domingo. */
export function semana(e, ahora = Date.now()) {
  const hoy = diaDe(ahora);
  const lugar = (new Date(ahora).getDay() + 6) % 7;
  const lunes = sumaDias(hoy, -lugar);
  return ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map((nombre, i) => {
    const dia = sumaDias(lunes, i);
    return { nombre, dia, hecho: e.dias.includes(dia), hoy: i === lugar, futuro: i > lugar };
  });
}

function apuntarDia(e, ahora) {
  const antes = racha(e, ahora);
  const hoy = diaDe(ahora);
  if (!e.dias.includes(hoy)) {
    e.dias.push(hoy);
    e.dias.sort();
  }
  const despues = racha(e, ahora);
  e.mejorRacha = Math.max(e.mejorRacha, despues.dias);
  return { antes: antes.dias, despues: despues.dias, nueva: !antes.hoyHecho };
}

// ---------- vidas y monedas ----------

/** Cuántas vidas hay ahora mismo, contando las que ya regresaron solas. */
export function vidasAhora(e, ahora = Date.now()) {
  const max = REGLAS.vidasMax;
  const paso = REGLAS.minutosPorVida * 60000;
  let { cuantas, desde } = e.vidas;
  if (cuantas >= max) return { cuantas: max, desde: null, faltan: 0 };
  if (desde === null || desde > ahora) desde = ahora;
  const regresaron = Math.floor((ahora - desde) / paso);
  cuantas = Math.min(max, cuantas + regresaron);
  if (cuantas >= max) return { cuantas: max, desde: null, faltan: 0 };
  desde += regresaron * paso;
  return { cuantas, desde, faltan: desde + paso - ahora };
}

function ponerVidas(e, cuantas, desde) {
  const max = REGLAS.vidasMax;
  e.vidas = cuantas >= max ? { cuantas: max, desde: null } : { cuantas: Math.max(0, cuantas), desde };
}

export function perderVida(e, ahora = Date.now()) {
  const v = vidasAhora(e, ahora);
  ponerVidas(e, v.cuantas - 1, v.desde ?? ahora);
  return e.vidas.cuantas;
}

export function ganarVida(e, ahora = Date.now()) {
  const v = vidasAhora(e, ahora);
  if (v.cuantas >= REGLAS.vidasMax) return false;
  ponerVidas(e, v.cuantas + 1, v.desde);
  return true;
}

/** Dice si se puede comprar una vida y, si no, por qué. */
export function puedeComprar(e, ahora = Date.now()) {
  if (vidasAhora(e, ahora).cuantas >= REGLAS.vidasMax) return { si: false, motivo: 'llenas' };
  if (e.monedas < REGLAS.costoVida) return { si: false, motivo: 'monedas', faltan: REGLAS.costoVida - e.monedas };
  return { si: true };
}

export function comprarVida(e, ahora = Date.now()) {
  const p = puedeComprar(e, ahora);
  if (!p.si) return p;
  e.monedas -= REGLAS.costoVida;
  ganarVida(e, ahora);
  return p;
}

// ---------- avance ----------

export const claveAvance = (id, nivel) => `${id}|${nivel}`;

export const leccionHecha = (e, id, nivel) => Boolean(e.lecciones[id]?.[nivel]);

export const examenAprobado = (e, etapa, nivel) => Boolean(e.examenes[etapa]?.[nivel]);

export const proyectoHecho = (e, etapa) => Boolean(e.proyectos[etapa]);

export const cuantasHechas = (e, etapa, nivel) => etapa.temas.filter((t) => leccionHecha(e, t.id, nivel)).length;

/** Una etapa se ve completa cuando todas sus lecciones están hechas en algún nivel. */
export const etapaCompleta = (e, etapa) => NIVELES.some((n) => cuantasHechas(e, etapa, n) === etapa.temas.length);

/**
 * Qué sigue en un nivel. El número donde vas (e.actual) es el mismo en los tres niveles:
 * si vas en 2.3 fácil y cambias a difícil, sigues en 2.3.
 * Regresa { tipo: 'leccion' | 'examen' | 'proyecto', id, etapa } o null si ya no hay nada abierto.
 */
export function queSigue(e, etapas, nivel = e.nivel) {
  const abiertas = etapas.filter((x) => !x.pronto);
  if (!abiertas.length) return null;
  const inicio = Math.max(0, abiertas.findIndex((x) => x.temas.some((t) => t.id === e.actual)));
  for (let i = 0; i < abiertas.length; i++) {
    const etapa = abiertas[(inicio + i) % abiertas.length];
    const n = etapa.temas.length;
    const desde = i === 0 ? Math.max(0, etapa.temas.findIndex((t) => t.id === e.actual)) : 0;
    for (let k = 0; k < n; k++) {
      const tema = etapa.temas[(desde + k) % n];
      if (!leccionHecha(e, tema.id, nivel)) return { tipo: 'leccion', id: tema.id, etapa: etapa.n };
    }
    if (!examenAprobado(e, etapa.n, nivel)) return { tipo: 'examen', id: `examen-${etapa.n}`, etapa: etapa.n };
    if (!proyectoHecho(e, etapa.n)) return { tipo: 'proyecto', id: `proyecto-${etapa.n}`, etapa: etapa.n };
  }
  return null;
}

/** Al terminar una lección: monedas, racha y, si era repaso, una vida. */
export function terminarLeccion(e, { id, nivel, errores = 0 }, ahora = Date.now()) {
  const m = REGLAS.monedas;
  const repaso = leccionHecha(e, id, nivel);
  let monedas;
  let vida = false;
  if (repaso) {
    monedas = m.repaso;
    vida = ganarVida(e, ahora);
    e.lecciones[id][nivel].veces += 1;
  } else {
    monedas = m.leccion + (errores === 0 ? m.sinErrores : 0);
    e.lecciones[id] = { ...e.lecciones[id], [nivel]: { dia: diaDe(ahora), errores, veces: 1 } };
    e.actual = id;
  }
  e.monedas += monedas;
  delete e.avance[claveAvance(id, nivel)];
  return { repaso, monedas, vida, sinErrores: !repaso && errores === 0, racha: apuntarDia(e, ahora) };
}

/** Las preguntas de un examen: al menos una de cada tema, en orden, y de preferencia las que no salieron la vez pasada. */
export function elegirPreguntas(banco, antes = [], azar = Math.random) {
  const revueltas = banco.map((p, i) => ({ i, tema: p.tema, turno: azar() + (antes.includes(i) ? 1 : 0) })).sort((a, b) => a.turno - b.turno);
  const temas = new Set();
  const deCadaTema = revueltas.filter((x) => !temas.has(x.tema) && temas.add(x.tema));
  const otras = revueltas.filter((x) => !deCadaTema.includes(x));
  return [...deCadaTema, ...otras].slice(0, REGLAS.preguntas).map((x) => x.i).sort((a, b) => a - b);
}

export function terminarExamen(e, { etapa, nivel, aciertos, total }, ahora = Date.now()) {
  const paso = total > 0 && aciertos / total >= REGLAS.aprobar;
  const primera = paso && !examenAprobado(e, etapa, nivel);
  let monedas = 0;
  if (primera) {
    e.examenes[etapa] = { ...e.examenes[etapa], [nivel]: { dia: diaDe(ahora), aciertos, total } };
    monedas = REGLAS.monedas.examen;
    e.monedas += monedas;
  }
  return { paso, primera, monedas, racha: paso ? apuntarDia(e, ahora) : null };
}

/** El logro de la etapa se gana aquí, al terminar el proyecto. No por leer. */
export function terminarProyecto(e, etapa, ahora = Date.now()) {
  if (proyectoHecho(e, etapa)) return { primera: false, monedas: 0, racha: apuntarDia(e, ahora) };
  e.proyectos[etapa] = { dia: diaDe(ahora) };
  e.monedas += REGLAS.monedas.proyecto;
  return { primera: true, monedas: REGLAS.monedas.proyecto, racha: apuntarDia(e, ahora) };
}
