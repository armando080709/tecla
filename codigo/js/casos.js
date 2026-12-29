// Prueba un programa con otros valores, para saber si sirve siempre y no solo una vez.
//   { con: { edad: 8 }, sale: ['Paga 40'] }   cambia el valor de una variable y mira qué muestra
//   { llama: 'doble(3)', da: 6 }              llama a una función y mira qué regresa
// Con casi: 'texto' se dice eso cuando falla, en vez de la explicación de siempre.

const MARCA = '@@';

/** Un valor escrito como en el código: "Hola", [1, 2], { vidas: 5 } */
export function enCodigo(v) {
  if (typeof v === 'string') return `"${v}"`;
  if (Array.isArray(v)) return `[${v.map(enCodigo).join(', ')}]`;
  if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([k, x]) => `${k}: ${enCodigo(x)}`).join(', ')} }`;
  return String(v);
}

/** Dónde acaba el valor que empieza en i: en un ; o en un salto de renglón que no esté dentro de (), [] o {}. */
function dondeAcaba(codigo, i) {
  let hondo = 0;
  let comilla = '';
  for (; i < codigo.length; i++) {
    const c = codigo[i];
    if (comilla) {
      if (c === '\\') i++;
      else if (c === comilla) comilla = '';
    } else if ('"\'`'.includes(c)) comilla = c;
    else if ('([{'.includes(c)) hondo++;
    else if (')]}'.includes(c)) hondo--;
    else if (hondo <= 0 && (c === ';' || c === '\n')) break;
  }
  return i;
}

/** Cambia el valor con el que se crea una variable. Regresa null si no la encuentra. */
export function conValores(codigo, con) {
  for (const [nombre, valor] of Object.entries(con)) {
    const m = new RegExp(`^[ \\t]*(?:let|const|var)\\s+${nombre}\\s*=\\s*`, 'm').exec(codigo);
    if (!m) return null;
    const desde = m.index + m[0].length;
    codigo = codigo.slice(0, desde) + JSON.stringify(valor) + codigo.slice(dondeAcaba(codigo, desde));
  }
  return codigo;
}

const juntar = (lineas) => (lineas.length ? lineas.map((l) => `\`${l}\``).join(', ') : 'nada');

/**
 * Revisa el proyecto en el paso n (desde 0), contando los anteriores.
 * Regresa { bien, error }: bien es true o un texto que dice qué falta.
 */
export async function probarProyecto(pasos, n, codigo, correr) {
  const renglones = codigo.split('\n').length;
  // Corren todas al mismo tiempo. Primero se dice lo que falta de este paso y luego lo que se haya descompuesto.
  const corridas = pasos.slice(0, n + 1).map(({ prueba }) => prueba && correr(`${codigo}\n;console.log("${MARCA}" + JSON.stringify((() => { ${prueba} })()));`));
  for (const i of [n, ...corridas.keys()].slice(0, n + 1)) {
    const r = await corridas[i];
    if (r?.error) return { bien: false, error: { ...r.error, linea: r.error.linea > renglones ? null : r.error.linea } };
    const dio = r && JSON.parse(r.salida.findLast((x) => x.texto.startsWith(MARCA)).texto.slice(MARCA.length));
    const bien = pasos[i].revisa(dio, { codigo, libre: Boolean(pasos[n].libre) });
    if (bien !== true) return { bien: i < n ? `Algo que ya funcionaba se descompuso. ${bien}` : bien, error: null };
  }
  return { bien: true, error: null };
}

/** correr(codigo) regresa { salida: [{ texto }], error }. Esto regresa true, o un texto que dice con qué falla. */
export async function probarCasos(codigo, casos, correr) {
  for (const { con, sale, llama, da, casi } of casos) {
    if (llama) {
      const r = await correr(`${codigo}\n;console.log("${MARCA}" + JSON.stringify(${llama}));`);
      if (r.error) return `Al probar \`${llama}\` hay un error. ${r.error.mensaje}`;
      const dio = r.salida.findLast((x) => x.texto.startsWith(MARCA))?.texto.slice(MARCA.length);
      if (dio === JSON.stringify(da)) continue;
      if (casi) return casi;
      return dio === 'undefined' || dio === undefined
        ? `\`${llama}\` tiene que regresar \`${enCodigo(da)}\` y no regresó nada. Revisa tu \`return\`.`
        : `\`${llama}\` tiene que regresar \`${enCodigo(da)}\` y regresó \`${enCodigo(JSON.parse(dio))}\`.`;
    }
    const nombres = Object.entries(con).map(([k, v]) => `\`${k} = ${enCodigo(v)}\``).join(' y ');
    const otro = conValores(codigo, con);
    if (otro === null) return `Deja al principio la variable ${Object.keys(con).map((k) => `\`${k}\``).join(' y ')}. La uso para probar tu programa con otros valores.`;
    const r = await correr(otro);
    if (r.error) return `Con ${nombres} hay un error. ${r.error.mensaje}`;
    const lineas = r.salida.map((x) => x.texto.trim());
    if (lineas.length !== sale.length || lineas.some((l, i) => l !== String(sale[i]))) return `Probé con ${nombres}. Tiene que salir ${juntar(sale)} y salió ${juntar(lineas)}.`;
  }
  return true;
}
