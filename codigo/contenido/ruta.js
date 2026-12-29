// La ruta de programación. El mismo número es el mismo tema en los tres niveles.
// "niveles" dice en cuáles ya está hecha la lección. Las que no tienen salen como "en camino".

const TODOS = ['facil', 'medio', 'dificil'];
const tema = (id, nombre, gancho = '', minutos = [15, 11, 8], niveles = []) => ({
  id, nombre, gancho, niveles, minutos: { facil: minutos[0], medio: minutos[1], dificil: minutos[2] }
});

export const ETAPAS = [
  {
    n: 1,
    nombre: 'Bases',
    proyecto: 'Adivina el número',
    temas: [
      tema('1.1', 'Qué es programar', 'Dale instrucciones a Esc y mira cómo las sigue al pie de la letra.', [14, 9, 7], TODOS),
      tema('1.2', 'VS Code', 'Instala el programa donde vas a escribir tu código y conócelo.', [16, 11, 8], TODOS),
      tema('1.3', 'Variables', 'Guarda datos con un nombre para usarlos después.', [18, 12, 12], TODOS),
      tema('1.4', 'Condiciones', 'Haz que tu programa decida qué hacer según lo que pase.', [18, 12, 18], TODOS),
      tema('1.5', 'Ciclos', 'Repite lo mismo muchas veces sin escribirlo muchas veces.', [20, 15, 20], TODOS),
      tema('1.6', 'Funciones', 'Ponle nombre a un pedazo de código y úsalo cuando quieras.', [20, 18, 20], TODOS),
      tema('1.7', 'Listas y objetos', 'Guarda muchos datos juntos y encuéntralos rápido.', [20, 18, 20], TODOS),
      tema('1.8', 'Encontrar errores', 'Lee los mensajes de error y arregla tu programa sin adivinar.', [18, 16, 18], TODOS)
    ]
  },
  {
    n: 2,
    pronto: true,
    nombre: 'Páginas web',
    proyecto: 'Mi portafolio en línea',
    tallo: '#35BEDD',
    ancho: 2.25,
    temas: [
      tema('2.1', 'HTML'), tema('2.2', 'CSS'), tema('2.3', 'Botones y eventos'), tema('2.4', 'Adaptar a celular'),
      tema('2.5', 'Git y GitHub'), tema('2.6', 'Publicar')
    ]
  },
  {
    n: 3,
    pronto: true,
    nombre: 'App funcional',
    proyecto: 'Álbum o editor de fotos',
    tallo: '#6FA8FF',
    ancho: 2.5,
    temas: [
      tema('3.1', 'Pantallas y menús'), tema('3.2', 'Guardar datos'), tema('3.3', 'Abrir fotos de la galería'),
      tema('3.4', 'Exportar y compartir'), tema('3.5', 'Permisos')
    ]
  },
  {
    n: 4,
    pronto: true,
    nombre: 'Con internet',
    proyecto: 'Mini red social',
    tallo: '#B193FF',
    ancho: 2,
    temas: [
      tema('4.1', 'Cómo viajan los datos'), tema('4.2', 'APIs'), tema('4.3', 'Base de datos'), tema('4.4', 'Cuentas'),
      tema('4.5', 'Agregar amigos'), tema('4.6', 'Chat'), tema('4.7', 'Detectar WiFi o falta de conexión'), tema('4.8', 'Seguridad')
    ]
  },
  {
    n: 5,
    pronto: true,
    nombre: 'Android',
    proyecto: 'Mi app instalada',
    tallo: '#FF8FB4',
    ancho: 2.25,
    temas: [
      tema('5.1', 'Convertir la app en APK'), tema('5.2', 'Probarla en el teléfono'), tema('5.3', 'Notificaciones'),
      tema('5.4', 'Ícono y firma'), tema('5.5', 'Publicarla')
    ]
  },
  {
    n: 6,
    pronto: true,
    nombre: 'Roblox',
    proyecto: 'Un obby completo',
    tallo: '#FF9A52',
    ancho: 2.5,
    temas: [
      tema('6.1', 'Roblox Studio'), tema('6.2', 'Luau'), tema('6.3', 'Eventos'), tema('6.4', 'Servidor y jugador'),
      tema('6.5', 'Interfaz'), tema('6.6', 'Guardar progreso'), tema('6.7', 'Multijugador')
    ]
  },
  {
    n: 7,
    pronto: true,
    nombre: 'Juegos Android',
    proyecto: 'Un juego corto terminado',
    tallo: '#A5D84A',
    ancho: 2.25,
    temas: [
      tema('7.1', 'Godot'), tema('7.2', 'Movimiento'), tema('7.3', 'Colisiones'), tema('7.4', 'Enemigos'),
      tema('7.5', 'Sonido y menús'), tema('7.6', 'Controles táctiles'), tema('7.7', 'Exportar')
    ]
  }
];

export const FINAL = {
  nombre: 'Gran final',
  proyecto: 'Tu proyecto grande',
  opciones: [
    ['Juego de Roblox', 'Scripts en Luau, y modelos y animaciones 3D hechos en Blender.'],
    ['Juego para Android', 'En Godot, con tus dibujos, tus animaciones y tus sonidos.'],
    ['App completa', 'Con cuentas, amigos, galería, exportar e internet.']
  ],
  regla: 'La IA puede explicarte y ayudarte a encontrar errores, pero el código y los modelos los haces tú. La app te va a pedir que expliques partes de tu código.'
};

export const buscarTema = (id) => {
  for (const etapa of ETAPAS) {
    const t = etapa.temas.find((x) => x.id === id);
    if (t) return { etapa, tema: t };
  }
  return null;
};

export const buscarEtapa = (n) => ETAPAS.find((e) => e.n === Number(n));

// Solo se carga la lección que se abre. sw.js guarda todas para usarlas sin internet.
const ARCHIVOS = {
  '1.1': () => import('./etapa-1/1-1.js'),
  '1.2': () => import('./etapa-1/1-2.js'),
  '1.3': () => import('./etapa-1/1-3.js'),
  '1.4': () => import('./etapa-1/1-4.js'),
  '1.5': () => import('./etapa-1/1-5.js'),
  '1.6': () => import('./etapa-1/1-6.js'),
  '1.7': () => import('./etapa-1/1-7.js'),
  '1.8': () => import('./etapa-1/1-8.js')
};

/** El examen y el proyecto de cada etapa. Regresan null si todavía no están hechos. */
export const cargarExamen = async (n) => (n === 1 ? (await import('./etapa-1/examen.js')).default : null);
export const cargarProyecto = async (n) => (n === 1 ? (await import('./etapa-1/proyecto.js')).default : null);

/** Regresa la lección en ese nivel, o null si todavía no está hecha. */
export async function cargarLeccion(id, nivel) {
  if (!buscarTema(id)?.tema.niveles.includes(nivel) || !ARCHIVOS[id]) return null;
  return (await ARCHIVOS[id]()).default[nivel] ?? null;
}
