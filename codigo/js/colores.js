// Juegos de colores. De unos pocos colores elegidos salen todos los demás (fondos, líneas, textos, modo oscuro).
// Se trabaja en OKLCH: l = qué tan claro, c = qué tan vivo, h = qué tono. Así los colores derivados se ven parejos.

const aLineal = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const aGama = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

const rgbDe = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function aLch(hex) {
  const [r, g, b] = rgbDe(hex).map(aLineal);
  const L = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const M = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const S = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const l = 0.2104542553 * L + 0.793617785 * M - 0.0040720468 * S;
  const x = 1.9779984951 * L - 2.428592205 * M + 0.4505937099 * S;
  const y = 0.0259040371 * L + 0.7827717662 * M - 0.808675766 * S;
  return { l, c: Math.hypot(x, y), h: (Math.atan2(y, x) * 180) / Math.PI };
}

function aRgb({ l, c, h }) {
  const x = c * Math.cos((h * Math.PI) / 180);
  const y = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * x + 0.2158037573 * y) ** 3;
  const M = (l - 0.1055613458 * x - 0.0638541728 * y) ** 3;
  const S = (l - 0.0894841775 * x - 1.291485548 * y) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S
  ];
}

/** De OKLCH a #rrggbb. Si el color no existe en pantalla, le baja lo vivo hasta que exista. */
export function deLch({ l, c, h }) {
  let vivo = Math.max(0, c);
  let rgb = aRgb({ l, c: vivo, h });
  while (vivo > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) {
    vivo = vivo < 0.002 ? 0 : vivo - 0.002;
    rgb = aRgb({ l, c: vivo, h });
  }
  return '#' + rgb.map((v) => Math.round(aGama(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, '0')).join('');
}

const luz = (hex) => {
  const [r, g, b] = rgbDe(hex).map(aLineal);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Contraste entre dos colores (4.5 o más se lee bien). */
export function contraste(a, b) {
  const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// ---------- los colores que se eligen ----------

export const PINTURAS = {
  rosa: ['Rosa', '#FF9DB8'],
  coral: ['Coral', '#FF8A78'],
  naranja: ['Naranja', '#FF9A52'],
  mango: ['Mango', '#FFC233'],
  limon: ['Limón', '#A5D84A'],
  verde: ['Verde', '#2DB898'],
  aqua: ['Aqua', '#35BEDD'],
  azul: ['Azul', '#6FA8FF'],
  lila: ['Lila', '#B193FF'],
  orquidea: ['Orquídea', '#E6A0EE'],
  gris: ['Gris', '#BFC8D4'],
  blanco: ['Blanco', '#EDF1F0']
};

export const PARTES = {
  fondo: 'Fondo',
  hecha: 'Hechas',
  sigue: 'La que sigue',
  porhacer: 'Por hacer'
};

const BLANCA = '#EDF1F0';

// "pinturas" dice a cuál de los doce colores se parece cada parte, para marcarlo en Personalizar.
export const JUEGOS = {
  sandia: {
    nombre: 'Sandía',
    nota: 'Rosa, verde y mango',
    fondo: '#FFC4D1', tinta: '#0B3A34', placa: '#0F423B', hecha: '#2DB898', sigue: '#FFC233', elegida: '#FFB1C4',
    hoja: '#FFEAEF', fondoOscuro: '#082C27', hojaOscura: '#0B332D', porhacer: BLANCA,
    pinturas: { fondo: 'rosa', hecha: 'verde', sigue: 'mango', porhacer: 'blanco' }
  },
  alberca: {
    nombre: 'Alberca',
    nota: 'Turquesa y naranja',
    fondo: '#AEE7EC', tinta: '#122C52', placa: '#14315C', hecha: '#58B9F5', sigue: '#FF9F55', elegida: '#8FE0E8',
    hoja: '#E3F7F9', fondoOscuro: '#0B2140', hojaOscura: '#0E294D', porhacer: BLANCA,
    pinturas: { fondo: 'aqua', hecha: 'azul', sigue: 'naranja', porhacer: 'blanco' }
  },
  jacaranda: {
    nombre: 'Jacaranda',
    nota: 'Lila y verde',
    fondo: '#DACDFB', tinta: '#2C1C52', placa: '#35235F', hecha: '#8ED66B', sigue: '#FFC94D', elegida: '#C9B3FF',
    hoja: '#F1EBFF', fondoOscuro: '#221640', hojaOscura: '#291B4C', porhacer: BLANCA,
    pinturas: { fondo: 'lila', hecha: 'limon', sigue: 'mango', porhacer: 'blanco' }
  },
  mango: {
    nombre: 'Mango con chile',
    nota: 'Naranja y limón',
    fondo: '#FFCF8F', tinta: '#4F151B', placa: '#5E1B22', hecha: '#B4D94C', sigue: '#FFD94A', elegida: '#FFB25C',
    hoja: '#FFEBCF', fondoOscuro: '#3B0F14', hojaOscura: '#471419', porhacer: BLANCA,
    pinturas: { fondo: 'naranja', hecha: 'limon', sigue: 'mango', porhacer: 'blanco' }
  },
  cuaderno: {
    nombre: 'Cuaderno',
    nota: 'Gris, azul y amarillo',
    fondo: '#DEE4EC', tinta: '#242933', placa: '#2B303B', hecha: '#7FA0FF', sigue: '#FFE14A', elegida: '#C3CCDA',
    hoja: '#F1F4F8', fondoOscuro: '#1A1D24', hojaOscura: '#20242C', porhacer: BLANCA,
    pinturas: { fondo: 'gris', hecha: 'azul', sigue: 'mango', porhacer: 'blanco' }
  }
};

// ---------- El tuyo ----------

/** Un color de fondo pintado por la persona cambia también la tinta, la placa y el modo oscuro. */
function baseDeFondo(pintura) {
  const { c, h } = aLch(PINTURAS[pintura][1]);
  const neutro = c < 0.03;
  const tono = neutro ? 240 : h;
  const oscuro = neutro ? 0.016 : Math.min(0.075, Math.max(0.045, c * 0.55));
  const claro = pintura === 'blanco' ? 0.955 : neutro ? 0.915 : 0.885;
  return {
    fondo: deLch({ l: claro, c: Math.min(0.08, c * 0.55), h: tono }),
    elegida: deLch({ l: pintura === 'blanco' ? 0.86 : 0.845, c: neutro ? 0.02 : Math.min(0.105, c * 0.8), h: tono }),
    hoja: deLch({ l: pintura === 'blanco' ? 0.98 : 0.962, c: Math.min(0.024, c * 0.17), h: tono }),
    tinta: deLch({ l: 0.3, c: oscuro * 0.95, h: tono }),
    placa: deLch({ l: 0.335, c: oscuro, h: tono }),
    fondoOscuro: deLch({ l: 0.265, c: oscuro * 0.75, h: tono }),
    hojaOscura: deLch({ l: 0.295, c: oscuro * 0.8, h: tono })
  };
}

/** El tuyo se guarda como { base: 'sandia', pinturas: { hecha: 'azul' } }: un juego de base y lo que se le pintó. */
export function juegoDe(ajustes) {
  const { juego, tuyo } = ajustes;
  if (juego !== 'tuyo' || !tuyo) return JUEGOS[juego] ?? JUEGOS.sandia;
  const base = JUEGOS[tuyo.base] ?? JUEGOS.sandia;
  const p = Object.fromEntries(Object.entries(tuyo.pinturas ?? {}).filter(([k, v]) => PARTES[k] && PINTURAS[v]));
  const j = { ...base, nombre: 'El tuyo', nota: 'Tus colores', pinturas: { ...base.pinturas, ...p } };
  if (p.fondo) Object.assign(j, baseDeFondo(p.fondo));
  for (const parte of ['hecha', 'sigue', 'porhacer']) if (p[parte]) j[parte] = PINTURAS[p[parte]][1];
  return j;
}

/** Pinta una parte. Si otra parte ya tenía ese color, se lo intercambian. Regresa el nuevo "tuyo". */
export function pintar(ajustes, parte, pintura) {
  const tuyo = ajustes.tuyo ?? { base: JUEGOS[ajustes.juego] ? ajustes.juego : 'sandia', pinturas: {} };
  const puestas = juegoDe({ juego: 'tuyo', tuyo }).pinturas;
  const pinturas = { ...tuyo.pinturas };
  const otra = Object.keys(PARTES).find((k) => k !== parte && puestas[k] === pintura);
  if (otra) pinturas[otra] = puestas[parte];
  pinturas[parte] = pintura;
  return { base: tuyo.base, pinturas };
}

// ---------- todos los colores de la pantalla ----------

const TOMATE = '#F2432F';
const cerca = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

/** Baja (o sube) la luz de un color hasta que se lea bien sobre todos los fondos dados. */
function legible(color, fondos, minimo, paso) {
  let { l, c, h } = color;
  let hex = deLch({ l, c, h });
  while (l > 0.05 && l < 0.98 && fondos.some((f) => contraste(hex, f) < minimo)) {
    l += paso;
    hex = deLch({ l, c, h });
  }
  return hex;
}

export function coloresDe(ajustes, oscuro = false) {
  const j = juegoDe(ajustes);
  const F = aLch(j.fondo);
  const T = aLch(j.tinta);
  const P = aLch(j.placa);
  const E = aLch(j.elegida);
  const H = aLch(j.hecha);
  // Si las hechas quedaron rojizas, lo correcto se marca en verde para no confundirlo con un error.
  const bien = H.c > 0.03 && cerca(H.h, aLch(TOMATE).h) < 40 ? '#2DB898' : j.hecha;
  const B = aLch(bien);
  const vivo = Math.min(1, B.c / 0.1);

  const claroFijo = deLch({ l: 0.972, c: Math.min(0.014, F.c * 0.2), h: F.h });
  const comunes = {
    placa: j.placa,
    'placa-honda': deLch({ l: P.l - 0.055, c: P.c * 0.95, h: P.h }),
    'placa-linea': deLch({ l: P.l + 0.13, c: P.c * 1.05, h: P.h }),
    apagada: deLch({ l: P.l + 0.125, c: P.c * 0.85, h: P.h }),
    carcasa: deLch({ l: P.l + 0.085, c: P.c * 0.8, h: P.h }),
    'tinta-fija': j.tinta,
    'claro-fijo': claroFijo,
    'claro-suave': legible({ l: 0.85, c: Math.min(0.034, P.c * 0.6), h: P.h }, [j.placa], 5, 0.01),
    hecha: j.hecha,
    sigue: j.sigue,
    porhacer: j.porhacer,
    elegida: j.elegida,
    bien,
    'cod-clave': legible({ l: 0.8, c: Math.min(0.125, E.c * 1.28), h: E.h }, [j.placa], 4.8, 0.01),
    'cod-numero': legible(aLch(j.sigue), [j.placa], 4.8, 0.01),
    'cod-texto': legible({ l: 0.85, c: 0.085 * vivo, h: B.h }, [j.placa], 4.8, 0.01)
  };

  if (oscuro) {
    const D = aLch(j.fondoOscuro);
    const panel = deLch({ l: D.l + 0.095, c: D.c * 1.12, h: D.h });
    return {
      ...comunes,
      tapete: j.fondoOscuro,
      hoja: j.hojaOscura,
      panel,
      hueco: deLch({ l: D.l + 0.045, c: D.c * 1.05, h: D.h }),
      linea: deLch({ l: D.l + 0.2, c: D.c * 1.15, h: D.h }),
      caja: deLch({ l: 0.935, c: Math.min(0.012, D.c * 0.3), h: D.h }),
      'caja-canto': deLch({ l: 0.765, c: Math.min(0.03, D.c * 0.6), h: D.h }),
      tinta: claroFijo,
      'tinta-suave': legible({ l: 0.84, c: Math.min(0.03, D.c * 0.6), h: D.h }, [panel], 5, 0.01),
      tomate: '#FF6A57',
      'bien-fondo': deLch({ l: 0.42, c: 0.062 * vivo, h: B.h }),
      'bien-texto': deLch({ l: 0.93, c: 0.05 * vivo, h: B.h }),
      'mal-fondo': '#5A221B',
      'mal-texto': '#FFD0C8'
    };
  }

  const hueco = deLch({ l: aLch(j.hoja).l - (aLch(j.hoja).l - F.l) * 0.42, c: aLch(j.hoja).c + (F.c - aLch(j.hoja).c) * 0.3, h: F.h });
  const bienFondo = deLch({ l: 0.94, c: 0.042 * vivo, h: B.h });
  return {
    ...comunes,
    tapete: j.fondo,
    hoja: j.hoja,
    panel: '#FFFFFF',
    hueco,
    linea: deLch({ l: F.l - 0.05, c: F.c, h: F.h }),
    caja: '#FFFFFF',
    'caja-canto': deLch({ l: F.l - 0.088, c: F.c * 0.95, h: F.h }),
    tinta: j.tinta,
    'tinta-suave': legible({ l: T.l + 0.15, c: T.c * 0.95, h: T.h }, [j.fondo, j.hoja, hueco], 4.7, -0.01),
    tomate: TOMATE,
    'bien-fondo': bienFondo,
    'bien-texto': legible({ l: 0.44, c: 0.085 * vivo, h: B.h }, [bienFondo, j.hoja], 5.5, -0.01),
    'mal-fondo': '#FFDBD5',
    'mal-texto': '#A32A1A'
  };
}
