// Los widgets para la pantalla de inicio de Android. Con esta lista se hace la pantalla de Personalizar y también el APK (hacer-apk.mjs).
// "celdas" es el tamaño al ponerlo y "minimo" lo más chico que se deja, en dp. El dibujo está en herramientas/android/Dibujos.java.
export const WIDGETS = {
  racha: { nombre: 'Tu racha', dice: 'Tus días y el humor de Esc', celdas: [2, 2], minimo: [110, 100] },
  etapa: { nombre: 'Tu teclado', dice: 'Crece con cada tema', celdas: [2, 2], minimo: [110, 100] },
  mini: { nombre: 'Esc chiquito', dice: 'Cabe donde sea', celdas: [1, 1], minimo: [40, 40] },
  dice: { nombre: 'Esc dice', dice: 'Te anima, y a veces te regaña', celdas: [4, 2], minimo: [110, 80] },
  sigue: { nombre: 'Lo que sigue', dice: 'Tu próxima lección, a un toque', celdas: [4, 2], minimo: [110, 80] },
  semana: { nombre: 'Tu semana', dice: 'Siete días, siete teclas', celdas: [4, 2], minimo: [110, 80] },
  reto: { nombre: 'Reto del día', dice: 'Adivina qué sale en el código', celdas: [4, 2], minimo: [250, 80] }
};
