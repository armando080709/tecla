// Corre el código que escribe la persona, aparte de la app (en un Worker).
// Si el programa se atora en un ciclo sin fin, se detiene solo y la app sigue viva.

const LINEAS_MAX = 200;

/** Cómo se ve cada valor al mostrarlo: Hola, 7, [1, 2], { vidas: 3 }. También se copia dentro del Worker, así que no usa nada de afuera. */
export function comoTexto(v, hondo = 0, vistos = []) {
  if (typeof v === 'string') return hondo ? JSON.stringify(v) : v;
  if (typeof v === 'function') return (/^class\b/.test(Function.prototype.toString.call(v)) ? 'clase ' : 'función ') + (v.name || 'sin nombre');
  if (typeof v === 'bigint') return `${v}n`;
  if (v === null || typeof v !== 'object') return String(v);
  if (vistos.includes(v)) return '(se repite)';
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date) return isNaN(v) ? 'Fecha inválida' : v.toLocaleString('es-MX');
  if (hondo > 3) return Array.isArray(v) ? '[…]' : '{…}';
  const dentro = (x) => comoTexto(x, hondo + 1, [...vistos, v]);
  if (Array.isArray(v)) return `[${v.slice(0, 100).map(dentro).join(', ')}${v.length > 100 ? ', …' : ''}]`;
  if (v instanceof Set) return `Set {${[...v].slice(0, 100).map(dentro).join(', ')}}`;
  if (v instanceof Map) return `Map {${[...v].slice(0, 100).map(([a, b]) => `${dentro(a)} => ${dentro(b)}`).join(', ')}}`;
  const clase = v.constructor && v.constructor !== Object ? `${v.constructor.name} ` : '';
  const partes = Object.entries(v).slice(0, 100).map(([k, x]) => `${/^[\p{L}_$][\p{L}\d_$]*$/u.test(k) ? k : JSON.stringify(k)}: ${dentro(x)}`);
  return clase + (partes.length ? `{ ${partes.join(', ')} }` : '{}');
}

// Esto va antes del código de la persona. Todo queda dentro de una función para no estorbar con sus nombres.
export const PREPARA = `'use strict';
(() => {
  const mandar = self.postMessage.bind(self);
  const luego = self.setTimeout.bind(self), quitar = self.clearTimeout.bind(self);
  const cada = self.setInterval.bind(self), parar = self.clearInterval.bind(self);
  const vivos = new Set();
  let lineas = 0;
  const fin = () => { if (!vivos.size) mandar({ t: 'fin' }); };
  const texto = ${comoTexto};
  const decir = (tipo) => (...cosas) => {
    lineas++;
    if (lineas > ${LINEAS_MAX}) { if (lineas === ${LINEAS_MAX} + 1) mandar({ t: 'muchas' }); throw new Error('DEMASIADAS_LINEAS'); }
    mandar({ t: 'linea', tipo, texto: cosas.map((c) => texto(c)).join(' ') });
  };
  Object.assign(self.console, { log: decir('normal'), info: decir('normal'), debug: decir('normal'), table: decir('normal'), warn: decir('aviso'), error: decir('error'), clear() {} });
  self.alert = decir('normal');
  self.prompt = () => { mandar({ t: 'linea', tipo: 'aviso', texto: 'Aquí no se puede usar prompt. Pon el valor en una variable.' }); return null; };
  self.confirm = () => { mandar({ t: 'linea', tipo: 'aviso', texto: 'Aquí no se puede usar confirm. Pon true o false en una variable.' }); return false; };
  self.setTimeout = (f, ms, ...a) => { const id = luego(() => { vivos.delete(id); luego(fin, 0); f(...a); }, ms); vivos.add(id); return id; };
  self.clearTimeout = (id) => { vivos.delete(id); quitar(id); luego(fin, 0); };
  self.setInterval = (f, ms, ...a) => { const id = cada(f, ms, ...a); vivos.add(id); return id; };
  self.clearInterval = (id) => { vivos.delete(id); parar(id); luego(fin, 0); };
  self.addEventListener('unhandledrejection', (ev) => { mandar({ t: 'promesa', texto: texto(ev.reason) }); });
  mandar({ t: 'inicio' });
  luego(fin, 0);
})();
`;
const RENGLONES = PREPARA.split('\n').length - 1;

/** En qué renglón del código de la persona fue el error. null si no fue ahí. */
export const renglonDe = (ev, codigo) => {
  const n = (ev.lineno || 0) - RENGLONES;
  return n >= 1 && n <= codigo.split('\n').length ? n : null;
};

export const NO_TERMINA = 'Tu programa no terminaba y lo detuve. Casi siempre es un ciclo que nunca se acaba.';

// ---------- errores en palabras sencillas ----------

const EXPLICACIONES = [
  [/(?:ReferenceError: )?(\S+) is not defined|Can't find variable: (\S+)/, (a, b) => `No conozco ${a ?? b}. Revisa que esté escrito igual que cuando lo creaste, o créalo con let. Si es un texto, ponlo entre comillas.`],
  [/Assignment to constant variable|Attempted to assign to readonly property/, () => 'Creaste esa variable con const, y const no deja cambiar el valor. Créala con let.'],
  [/Cannot access '(\S+)' before initialization/, (a) => `Usaste ${a} antes de crearla. Sube el renglón donde la creas con let.`],
  [/Identifier '(\S+)' has already been declared/, (a) => `Ya habías creado ${a}. Para cambiarle el valor, escríbela sin let.`],
  [/Missing initializer in const declaration/, () => 'Con const hay que poner el valor de una vez. Por ejemplo: const edad = 18;'],
  [/missing \) after argument list/, () => 'Falta cerrar el paréntesis ) o hay algo de más adentro. Revisa también que las comillas estén completas.'],
  [/Unterminated template literal|unterminated string|Invalid or unexpected token/i, () => 'Hay algo que la computadora no entiende. Casi siempre son comillas que no se cerraron o un signo raro.'],
  [/Unexpected end of (?:input|script)/, () => 'Falta cerrar algo: una llave }, un paréntesis ) o un corchete ].'],
  [/Unexpected token '?([^']+)'?/, (a) => (a === '}' ? 'Sobra una llave } o falta algo antes de ella.' : a === ')' ? 'Sobra un paréntesis ) o falta algo antes de él.' : `No esperaba ${a} ahí. Sobra, o falta algo antes.`)],
  [/Unexpected identifier '?([^']*)'?/, (a) => `No esperaba ${a || 'esa palabra'} ahí. Quizá falta una coma, unas comillas o un signo antes.`],
  [/Unexpected (?:string|number|template)/, () => 'Hay un valor donde no va. Quizá falta un signo +, una coma o un paréntesis antes.'],
  [/Unexpected strict mode reserved word|Unexpected reserved word|Unexpected eval/, () => 'Esa palabra es de JavaScript y no se puede usar como nombre. Elige otra.'],
  [/Invalid left-hand side in assignment/, () => 'Lo que está a la izquierda del = tiene que ser una variable. Si querías comparar, usa ===.'],
  [/Cannot read propert(?:y|ies) (?:of|'[^']*' of) (undefined|null)(?: \(reading '([^']+)'\))?/, (a, b) => `Quisiste leer ${b ?? 'algo'} de una cosa que no existe (${a}). Revisa que la variable tenga valor.`],
  [/Cannot set propert(?:y|ies) (?:of|'[^']*' of) (undefined|null)/, (a) => `Quisiste guardar algo dentro de una cosa que no existe (${a}).`],
  [/(\S+) is not a function/, (a) => `${a} no es una función, así que no se puede usar con paréntesis. Revisa cómo está escrito.`],
  [/(\S+) is not iterable/, (a) => `${a} no es una lista, así que no se puede recorrer.`],
  [/Maximum call stack size exceeded|too much recursion/, () => 'Una función se llama a sí misma sin parar.'],
  [/Invalid array length/, () => 'Ese largo de lista no se puede.'],
  [/Illegal return statement/, () => 'return solo se puede usar dentro de una función.'],
  [/Illegal break statement|Illegal continue statement/, () => 'break y continue solo se pueden usar dentro de un ciclo.'],
  [/await is only valid/, () => 'await solo se puede usar dentro de una función async.']
];

export function explicarError(original) {
  const mensaje = String(original).replace(/^Uncaught (?:\(in promise\) )?/, '');
  const limpio = mensaje.replace(/^(?:\w*Error): /, '');
  for (const [patron, decir] of EXPLICACIONES) {
    const m = limpio.match(patron);
    if (m) return { mensaje: decir(...m.slice(1)), original: mensaje };
  }
  return { mensaje: `La computadora dice: ${limpio}`, original: mensaje };
}

/**
 * Corre un programa. Regresa { salida: [{ tipo, texto }], error: null | { mensaje, linea, original } }.
 */
export function ejecutar(codigo, tiempo = 2500) {
  return new Promise((listo) => {
    const salida = [];
    const direccion = URL.createObjectURL(new Blob([PREPARA, codigo], { type: 'text/javascript' }));
    const total = codigo.split('\n').length;
    const w = new Worker(direccion);
    let reloj = 0;
    let acabo = false;
    const acabar = (error = null) => {
      if (acabo) return;
      acabo = true;
      clearTimeout(reloj);
      w.terminate();
      URL.revokeObjectURL(direccion);
      listo({ salida, error });
    };
    const noTermina = () => acabar({ mensaje: NO_TERMINA, linea: null, original: 'tiempo' });
    reloj = setTimeout(noTermina, 10000); // por si el teléfono tarda en arrancar
    w.onmessage = ({ data }) => {
      if (data.t === 'inicio') {
        clearTimeout(reloj);
        reloj = setTimeout(noTermina, tiempo);
      } else if (data.t === 'linea') {
        salida.push({ tipo: data.tipo, texto: data.texto });
      } else if (data.t === 'muchas') {
        acabar({ mensaje: `Tu programa mostró más de ${LINEAS_MAX} renglones y lo detuve. ¿Hay un ciclo que nunca se acaba?`, linea: null, original: 'muchas líneas' });
      } else if (data.t === 'promesa') {
        acabar({ ...explicarError(data.texto), linea: null });
      } else if (data.t === 'fin') {
        acabar();
      }
    };
    w.onerror = (ev) => {
      ev.preventDefault();
      const linea = ev.lineno ? Math.min(total, Math.max(1, ev.lineno - RENGLONES)) : null;
      acabar({ ...explicarError(ev.message ?? 'Error'), linea });
    };
  });
}
