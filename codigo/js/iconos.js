// Los íconos que se pueden elegir para la app de Android. "original" es el que trae.
// Si cambias algo aquí: npm run abrir, node herramientas/android/iconos.mjs y npm run apk.
export const ICONOS = {
  original: { nombre: 'Original', fondo: '#FFC4D1', figura: 'esc.webp' },
  alberca: { nombre: 'Alberca', fondo: '#AEE7EC', figura: 'esc.webp', filtro: 'hue-rotate(205deg) saturate(1.1) brightness(1.15)' },
  jacaranda: { nombre: 'Jacaranda', fondo: '#DACDFB', figura: 'esc.webp', filtro: 'hue-rotate(262deg) brightness(1.05)' },
  limon: { nombre: 'Limón', fondo: '#E4F2B8', figura: 'esc-feliz.webp', filtro: 'hue-rotate(95deg) brightness(1.1)' },
  mango: { nombre: 'Mango', fondo: '#FFC233', figura: 'esc-feliz.webp' },
  noche: { nombre: 'Noche', fondo: '#082C27', figura: 'esc.webp' },
  susto: { nombre: 'Susto', fondo: '#FFFFFF', figura: 'esc-susto.webp' },
  tinta: { nombre: 'Tinta', fondo: '#DEE4EC', figura: 'esc-parpadeo.webp', filtro: 'grayscale(1) brightness(.62) contrast(1.15)' }
};
