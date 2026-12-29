// Guarda y avisa. Todo el avance vive en este dispositivo (localStorage).
import { completar, diaDe, estadoNuevo } from './reglas.js';

const LLAVE = 'tecla.avance';
const RESPALDO = 'tecla.avance.respaldo';

const oyentes = new Set();
let sePuedeGuardar = true;
let estado = leer();

function leer() {
  for (const llave of [LLAVE, RESPALDO]) {
    try {
      const texto = localStorage.getItem(llave);
      if (texto) return completar(JSON.parse(texto));
    } catch {
      // Guardado dañado: se intenta con el respaldo.
    }
  }
  return completar(null);
}

function guardar(e) {
  try {
    const anterior = localStorage.getItem(LLAVE);
    localStorage.setItem(LLAVE, JSON.stringify(e));
    if (anterior) localStorage.setItem(RESPALDO, anterior);
    sePuedeGuardar = true;
  } catch {
    sePuedeGuardar = false;
  }
}

export const ver = () => estado;

export const seGuarda = () => sePuedeGuardar;

/**
 * Cambia el estado. La función recibe una copia y la modifica; lo que regrese, lo regresa cambiar().
 * Siempre parte de lo último guardado, para que dos ventanas abiertas no se pisen.
 */
export function cambiar(fn) {
  const e = structuredClone(sePuedeGuardar ? leer() : estado);
  const resultado = fn(e);
  estado = e;
  guardar(e);
  avisar();
  return resultado;
}

export function escuchar(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

function avisar() {
  for (const fn of [...oyentes]) fn(estado);
}

// Otra ventana de la app (por ejemplo el modo guía) cambió algo.
window.addEventListener('storage', (ev) => {
  if (ev.key === LLAVE) {
    estado = leer();
    avisar();
  }
});

/** Copia del avance en un archivo, para pasarlo a otro dispositivo. */
export const copiaDelAvance = () => JSON.stringify({ app: 'tecla', guardado: new Date().toISOString(), estado }, null, 2);

/** Lee una copia sin ponerla todavía. Regresa { dia, estado } o null si el archivo no es de Tecla. */
export function leerCopia(texto) {
  try {
    const datos = JSON.parse(texto);
    if (datos?.app !== 'tecla' || typeof datos.estado !== 'object' || !datos.estado) return null;
    const cuando = Date.parse(datos.guardado);
    return { dia: Number.isNaN(cuando) ? null : diaDe(cuando), estado: completar(datos.estado) };
  } catch {
    return null;
  }
}

export const ponerCopia = (copia) => cambiar((e) => {
  for (const k of Object.keys(e)) delete e[k];
  Object.assign(e, completar(copia));
});

export const empezarDeCero = () => cambiar((e) => {
  const { ajustes } = e;
  for (const k of Object.keys(e)) delete e[k];
  Object.assign(e, estadoNuevo(), { ajustes });
});
