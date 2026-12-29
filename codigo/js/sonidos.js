// Sonidos hechos al momento con WebAudio: no hay archivos de audio.
import { ver } from './estado.js';

let ctx = null;
let ruidoGuardado = null;

function audio() {
  ctx ??= new (window.AudioContext ?? window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function ruido(c) {
  if (!ruidoGuardado) {
    ruidoGuardado = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate);
    const d = ruidoGuardado.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return ruidoGuardado;
}

/** Golpe corto de plástico: ruido filtrado. */
function golpe(c, cuando, { tono, ancho = 1, dura, fuerza }) {
  const f = c.createBufferSource();
  f.buffer = ruido(c);
  const filtro = c.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.value = tono * (0.96 + Math.random() * 0.08);
  filtro.Q.value = ancho;
  const v = c.createGain();
  v.gain.setValueAtTime(fuerza, cuando);
  v.gain.exponentialRampToValueAtTime(0.0001, cuando + dura);
  f.connect(filtro).connect(v).connect(c.destination);
  f.start(cuando, Math.random() * 0.1, dura + 0.02);
}

/** Nota con cuerpo, que cae de un tono a otro. */
function nota(c, cuando, { de, a = de, dura, fuerza, forma = 'sine' }) {
  const o = c.createOscillator();
  o.type = forma;
  o.frequency.setValueAtTime(de, cuando);
  o.frequency.exponentialRampToValueAtTime(a, cuando + dura);
  const v = c.createGain();
  v.gain.setValueAtTime(0.0001, cuando);
  v.gain.exponentialRampToValueAtTime(fuerza, cuando + 0.004);
  v.gain.exponentialRampToValueAtTime(0.0001, cuando + dura);
  o.connect(v).connect(c.destination);
  o.start(cuando);
  o.stop(cuando + dura + 0.02);
}

const TECLAS = {
  // Interruptor azul: truena dos veces, muy agudo.
  clic: (c, t) => {
    golpe(c, t, { tono: 5200, ancho: 1.4, dura: 0.014, fuerza: 0.5 });
    golpe(c, t + 0.016, { tono: 3600, ancho: 1.2, dura: 0.022, fuerza: 0.36 });
    nota(c, t + 0.016, { de: 240, a: 130, dura: 0.05, fuerza: 0.14 });
  },
  // Interruptor café: un golpe hueco.
  toc: (c, t) => {
    golpe(c, t, { tono: 1500, ancho: 1.1, dura: 0.03, fuerza: 0.42 });
    nota(c, t, { de: 210, a: 92, dura: 0.075, fuerza: 0.3 });
  },
  // Interruptor rojo: casi no se oye.
  suave: (c, t) => {
    golpe(c, t, { tono: 800, ancho: 0.7, dura: 0.035, fuerza: 0.16 });
    nota(c, t, { de: 150, a: 84, dura: 0.055, fuerza: 0.14 });
  }
};

const EFECTOS = {
  bien: (c, t) => {
    nota(c, t, { de: 659.3, dura: 0.16, fuerza: 0.16, forma: 'triangle' });
    nota(c, t + 0.1, { de: 987.8, dura: 0.32, fuerza: 0.18, forma: 'triangle' });
  },
  mal: (c, t) => {
    nota(c, t, { de: 196, a: 150, dura: 0.14, fuerza: 0.22, forma: 'triangle' });
    nota(c, t + 0.13, { de: 147, a: 104, dura: 0.24, fuerza: 0.22, forma: 'triangle' });
  },
  final: (c, t) => {
    [523.3, 659.3, 784, 1046.5].forEach((n, i) => nota(c, t + i * 0.09, { de: n, dura: i === 3 ? 0.55 : 0.2, fuerza: 0.17, forma: 'triangle' }));
  },
  moneda: (c, t) => {
    nota(c, t, { de: 1318.5, dura: 0.07, fuerza: 0.1, forma: 'square' });
    nota(c, t + 0.06, { de: 1760, dura: 0.22, fuerza: 0.09, forma: 'square' });
  }
};

export function sonar(cual, tipo = ver().ajustes.sonido) {
  if (tipo === 'ninguno') return;
  try {
    const c = audio();
    const t = c.currentTime + 0.002;
    if (cual === 'tecla') (TECLAS[tipo] ?? TECLAS.clic)(c, t);
    else EFECTOS[cual]?.(c, t);
  } catch {
    // Si el navegador no deja sonar, la app sigue igual.
  }
}
