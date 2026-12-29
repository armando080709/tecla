// Pone en la pantalla lo que se eligió en Personalizar.
import { coloresDe } from './colores.js';

export const LETRAS = {
  redonda: { nombre: 'Redonda', titulo: 'National Park' },
  videojuego: { nombre: 'Videojuego', titulo: 'Tektur' },
  caricatura: { nombre: 'Caricatura', titulo: 'Lilita One' },
  codigo: { nombre: 'Código', titulo: 'Red Hat Mono' },
  libro: { nombre: 'Libro', titulo: 'Zilla Slab' },
  facil: { nombre: 'Fácil de leer', titulo: 'Lexend' }
};

const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)');

export const estaOscuro = (ajustes) => ajustes.modo === 'oscuro' || (ajustes.modo === 'auto' && prefiereOscuro.matches);

export const animaciones = (ajustes) => ajustes.animaciones ?? (menosMovimiento.matches ? 'pocas' : 'todas');

/** true si se puede animar con ganas. */
export const conMovimiento = () => document.documentElement.dataset.animaciones !== 'pocas';

let ultimo = null;

export function aplicarTema(ajustes) {
  ultimo = ajustes;
  const raiz = document.documentElement;
  const oscuro = estaOscuro(ajustes);
  const colores = coloresDe(ajustes, oscuro);
  for (const [k, v] of Object.entries(colores)) raiz.style.setProperty(`--${k}`, v);
  raiz.style.colorScheme = oscuro ? 'dark' : 'light';
  raiz.dataset.letra = LETRAS[ajustes.letra] ? ajustes.letra : 'redonda';
  raiz.dataset.tamano = ajustes.tamano;
  raiz.dataset.animaciones = animaciones(ajustes);
  pintarBarraDelSistema();
}

/** La barra de arriba del teléfono y el fondo toman el color de la pantalla. */
export function pintarBarraDelSistema() {
  const fondo = getComputedStyle(document.documentElement).getPropertyValue(document.body.dataset.fondo === 'hoja' ? '--hoja' : '--tapete').trim();
  document.querySelector('meta[name="theme-color"]').content = fondo;
  document.documentElement.style.background = fondo;
  const rgb = getComputedStyle(document.documentElement).backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
  if (rgb) window.TeclaAndroid?.barra(+rgb[1], +rgb[2], +rgb[3]);
  try {
    localStorage.setItem('tecla.fondo', fondo);
  } catch {
    // Sin permiso para guardar: no pasa nada, solo es para no ver un parpadeo al abrir.
  }
}

for (const m of [menosMovimiento, prefiereOscuro]) m.addEventListener('change', () => ultimo && aplicarTema(ultimo));
