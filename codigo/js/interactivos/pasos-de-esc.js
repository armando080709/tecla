// Las cuentas del juego de Esc, sin pantalla, para poder probarlas solas.
// mapa: E = donde empieza Esc, M = la meta, . = tecla, # = hueco sin tecla

export const MOVER = { arriba: [0, -1], izquierda: [-1, 0], abajo: [0, 1], derecha: [1, 0] };

/** Sigue un programa sin pantalla. Sirve para jugar y para probar que cada reto se puede resolver. */
export function seguir(mapa, programa) {
  const fila = mapa.findIndex((f) => f.includes('E'));
  let x = mapa[fila].indexOf('E');
  let y = fila;
  let paso = false;
  const visitados = [[x, y]];
  for (let i = 0; i < programa.length; i++) {
    const [dx, dy] = MOVER[programa[i]];
    x += dx;
    y += dy;
    visitados.push([x, y]);
    const casilla = mapa[y]?.[x] ?? '#';
    if (casilla === '#') return { visitados, fin: 'cayo', en: i + 1 };
    if (casilla === 'M') paso = true;
  }
  const llego = mapa[y][x] === 'M';
  return { visitados, fin: llego ? 'llego' : paso ? 'paso' : 'falta', en: programa.length };
}
