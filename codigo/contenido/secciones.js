// Las secciones de la app, qué se puede hacer en cada una y con qué programas.

export const PROGRAMAS = {
  vscode: ['VS Code', 'Donde escribes tu código. Es gratis.'],
  html: ['HTML y CSS', 'La estructura y el aspecto de una página.'],
  js: ['JavaScript', 'Hace que las páginas y las apps respondan.'],
  git: ['Git y GitHub', 'Guarda versiones de tu código y lo publica.'],
  python: ['Python', 'Datos, IA y tareas repetidas.'],
  godot: ['Godot', 'Para hacer juegos. Es gratis.'],
  java: ['Java', 'Apps de Android y programas grandes. No es lo mismo que JavaScript.'],
  studio: ['Roblox Studio', 'Donde se hacen los juegos de Roblox. Es gratis.'],
  luau: ['Luau', 'El lenguaje de los juegos de Roblox.'],
  krita: ['Krita', 'Dibujo y animación 2D. Es gratis.'],
  opentoonz: ['OpenToonz', 'Animación 2D cuadro por cuadro. Es gratis.'],
  blender: ['Blender', 'Modelos y animación 3D. Es gratis.'],
  audacity: ['Audacity', 'Graba y corta sonidos. Es gratis.'],
  davinci: ['DaVinci Resolve', 'Edita video. Tiene una versión gratis.']
};

/** Lo que se puede hacer en Programación. El primer programa de cada lista es el recomendado. */
export const METAS = [
  { id: 'web', nombre: 'Páginas web', detalle: 'Tu portafolio en línea', frase: 'Hacer páginas web', etapa: 'etapa 2', programas: ['vscode', 'html', 'js', 'git'] },
  { id: 'apps', nombre: 'Apps para celular', detalle: 'Con fotos, amigos y chat', frase: 'Hacer apps para celular', etapa: 'etapas 3 a 5', programas: ['vscode', 'js', 'html', 'git', 'java'] },
  { id: 'roblox', nombre: 'Juegos en Roblox', detalle: 'Un obby completo', frase: 'Hacer juegos en Roblox', etapa: 'etapa 6', programas: ['studio', 'luau', 'blender'] },
  { id: 'juegos', nombre: 'Juegos para Android', detalle: 'Con tus dibujos y sonidos', frase: 'Hacer juegos para Android', etapa: 'etapa 7', programas: ['godot', 'krita', 'audacity'] },
  { id: 'todo', nombre: 'Todavía no sé', detalle: 'Empieza y decide después', frase: '', etapa: '', programas: ['vscode', 'html', 'js', 'git', 'python', 'godot', 'java', 'studio'] }
];

export const META = Object.fromEntries(METAS.map((m) => [m.id, m]));

/** Las secciones que vienen en camino. */
export const PROXIMAS = {
  animacion: {
    nombre: 'Animación',
    resumen: 'Dibujar, mover y dar vida a lo que imaginas.',
    tallo: '#E6A0EE',
    metas: [
      ['Animación 2D', 'Dibujos que se mueven, cuadro por cuadro.'],
      ['Animación 3D', 'Personajes y objetos que se mueven con huesos y cámaras.'],
      ['Dibujo', 'Líneas, formas, luz y personajes.'],
      ['Modelado', 'Objetos 3D para tus juegos y animaciones.'],
      ['Teoría del color', 'Por qué unos colores combinan y otros no.'],
      ['Imaginación', 'Ejercicios para sacar ideas cuando no se te ocurre nada.']
    ],
    programas: ['krita', 'opentoonz', 'blender', 'audacity', 'davinci']
  },
  ia: {
    nombre: 'Uso de IA',
    resumen: 'Usar la IA para aprender y crear, sin que haga todo por ti.',
    tallo: '#6FA8FF',
    metas: [
      ['Claude', 'Qué es, qué sabe hacer y en qué se equivoca.'],
      ['Claude Code', 'IA que trabaja en los archivos de tu computadora.'],
      ['Plugins y conectores', 'Cómo darle herramientas nuevas.'],
      ['Pedir bien las cosas', 'Mensajes claros que dan mejores respuestas.'],
      ['Revisar errores', 'Cómo comprobar lo que te contesta.'],
      ['Crear proyectos', 'De la idea al proyecto terminado, paso a paso.']
    ],
    programas: []
  }
};

export const MAS_ADELANTE = 'diseño gráfico, edición de video, modelado para juegos, seguridad digital y cómo armar un portafolio';
