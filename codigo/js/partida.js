// Mantiene vivo el programa de la persona para jugarlo: le mandas un número y te dice qué contestó su función intentar.
import { NO_TERMINA, PREPARA, explicarError, renglonDe } from './ejecutor.js';

// Va después del código de la persona, por eso puede ver sus variables. Todo queda dentro de una función para no estorbar con sus nombres.
const ATIENDE = `
;(() => {
  const mandar = (t, mas) => self.postMessage({
    t, ...mas,
    intentos: typeof intentos === 'number' ? intentos : null,
    maximo: typeof maximo === 'number' ? maximo : null,
    reinicia: typeof reiniciar === 'function'
  });
  self.addEventListener('message', ({ data }) => {
    if (data === 'otra') {
      reiniciar();
      mandar('jugada');
      return;
    }
    const texto = intentar(data);
    mandar('jugada', { texto: texto === undefined ? null : String(texto), gano: data === secreto });
  });
  mandar('lista');
})();
`;

/**
 * Regresa { lista, jugar(numero), otra(), cerrar() }.
 * lista, jugar y otra dan { texto, gano, intentos, maximo, reinicia }, o { error } si el programa falló.
 * alMostrar(texto) recibe lo que el programa muestre con console.log.
 */
export function abrirPartida(codigo, alMostrar) {
  const direccion = URL.createObjectURL(new Blob([PREPARA, codigo, ATIENDE], { type: 'text/javascript' }));
  const w = new Worker(direccion);
  let contesta = null;
  let reloj = 0;
  let murio = null;

  const contestar = (r) => {
    clearTimeout(reloj);
    const f = contesta;
    contesta = null;
    f?.(r);
  };
  const cerrar = (error = null) => {
    if (murio) return;
    murio = { error };
    w.terminate();
    URL.revokeObjectURL(direccion);
    contestar(murio);
  };
  const preguntar = (mensaje, tiempo = 2500) => new Promise((f) => {
    if (murio) {
      f(murio);
      return;
    }
    contesta = f;
    reloj = setTimeout(() => cerrar({ mensaje: NO_TERMINA, linea: null, original: 'tiempo' }), tiempo);
    if (mensaje !== undefined) w.postMessage(mensaje);
  });

  w.onmessage = ({ data }) => {
    if (data.t === 'lista' || data.t === 'jugada') contestar(data);
    else if (data.t === 'linea') alMostrar?.(data.texto);
    else if (data.t === 'muchas') cerrar({ mensaje: 'Tu programa mostró demasiados renglones con console.log y lo detuve.', linea: null, original: 'muchas líneas' });
  };
  w.onerror = (ev) => {
    ev.preventDefault();
    cerrar({ ...explicarError(ev.message ?? 'Error'), linea: renglonDe(ev, codigo) });
  };
  return { lista: preguntar(undefined, 10000), jugar: (numero) => preguntar(numero), otra: () => preguntar('otra'), cerrar: () => cerrar() };
}
