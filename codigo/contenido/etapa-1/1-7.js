// 1.7 Listas y objetos

const VIDEO = { tipo: 'video', id: '9HmsZxkXeGI', titulo: 'Video: cómo crear listas en JavaScript', nota: 'En español, 6 minutos. Ahí les dicen arreglos, que es su otro nombre.', canal: 'Bluuweb' };

const FILA = { tipo: 'interactivo', cual: 'fila', titulo: 'Una lista es una fila de teclas', datos: { nombre: 'amigos', valores: ['Ana', 'Beto', 'Caro'], nuevos: ['Dani', 'Eli', 'Fer', 'Gabo'] } };

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Una lista guarda muchos datos juntos' },
          { tipo: 'texto', texto: 'En vez de crear `amigo1`, `amigo2` y `amigo3`, los pones todos en una **lista**: entre corchetes y separados con comas.' },
          { tipo: 'ejemplo', codigo: 'let amigos = ["Ana", "Beto", "Caro"];\nconsole.log(amigos[0]);', resultado: ['Ana'] },
          { tipo: 'texto', texto: 'Cada dato tiene un lugar, y se empieza a contar desde el **0**. El primero es el 0, el segundo es el 1.' },
          FILA
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'let colores = ["rojo", "verde", "azul"];\nconsole.log(colores[1]);',
            opciones: ['rojo', 'verde', 'azul'],
            correcta: 1,
            pista: 'Cuenta con el dedo, pero empieza en 0.',
            bien: { titulo: 'El lugar 1 es el segundo', texto: 'rojo está en el 0, verde en el 1 y azul en el 2.' },
            mal: {
              0: { titulo: 'rojo está en el 0', texto: 'Se empieza a contar desde 0, así que el lugar 1 es el segundo: verde.' },
              2: { titulo: 'azul está en el 2', texto: 'Se empieza a contar desde 0: rojo es el 0, verde el 1 y azul el 2.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          {
            tipo: 'comparar',
            titulo: 'Lo que más vas a usar',
            filas: [['amigos[1] = "Luz"', 'cambia el que está en el lugar 1'], ['amigos.push("Eli")', 'agrega uno al final'], ['amigos.pop()', 'quita el último'], ['amigos.length', 'dice cuántos hay'], ['amigos.includes("Ana")', 'dice si está o no']]
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Agrega tu comida favorita',
            texto: 'Ponla en la lista y haz que el último renglón la muestre.',
            archivo: 'comidas.js',
            codigo: 'let comidas = ["tacos", "pizza"];\ncomidas.push("⟦comida⟧");\n\nconsole.log("Hay " + comidas.length);\nconsole.log(comidas[⟦0⟧]);',
            revisa: ({ lineas, partes }) => {
              const nueva = partes[0].trim();
              if (!nueva || nueva === 'comida') return 'Falta escribir tu comida favorita.';
              return lineas[1]?.trim() === nueva ? true : `El último renglón muestra ${lineas[1]}. ¿En qué lugar quedó ${nueva}?`;
            },
            pista: 'tacos está en el 0 y pizza en el 1. La tuya se agregó después.',
            solucion: ['enchiladas', '2'],
            bien: { titulo: 'Hay 3 y la última es la 2', texto: 'Como se empieza en 0, el último lugar siempre es uno menos que `length`.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Recorrer toda la lista' },
          { tipo: 'texto', texto: 'Con un ciclo pasas por todos los lugares sin escribirlos uno por uno.' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Mira qué vale i en cada vuelta',
            datos: {
              codigo: 'let juegos = ["Uno", "Damas"];\nfor (let i = 0; i < juegos.length; i++) {\n  console.log(juegos[i]);\n}',
              obligatorio: true,
              pasos: [
                { r: 1, cajas: { juegos: ['Uno', 'Damas'] }, dice: 'Guarda los dos juegos en una sola variable.' },
                { r: 2, cajas: { i: 0 }, dice: '`i` empieza en 0, como la lista. ¿0 es menor que 2? Sí: entra.' },
                { r: 3, sale: 'Uno', dice: '`juegos[0]` es "Uno".' },
                { r: 2, cajas: { i: 1 }, dice: '`i` sube a 1. ¿1 es menor que 2? Sí: otra vuelta.' },
                { r: 3, sale: 'Damas', dice: '`juegos[1]` es "Damas".' },
                { r: 2, cajas: { i: null }, dice: '`i` sube a 2. ¿2 es menor que 2? No: termina. Por eso va `<` y no `<=`: no hay nada en el lugar 2.' }
              ]
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Muestra todos los puntos',
            texto: 'Uno en cada renglón.',
            codigo: true,
            piezas: ['let puntos = [5, 8, 2];', 'for (let i = 0; i < puntos.length; i++) {', '  console.log(puntos[i]);', '}'],
            pista: 'La lista tiene que existir antes de recorrerla.',
            bien: { titulo: 'Sirve para listas de cualquier tamaño', texto: 'Como pregunta `puntos.length`, no hay que cambiar nada si mañana hay cien.' },
            mal: { titulo: 'El orden es otro', texto: 'Primero se crea la lista. Después empieza el ciclo y, adentro, se muestra el dato del lugar `i`.' }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Un objeto describe una cosa' },
          { tipo: 'texto', texto: 'En una lista los datos tienen número. En un **objeto** tienen nombre. Sirve para juntar todo lo de un jugador, un producto o una persona.' },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Toca cada parte',
            datos: {
              codigo: 'let jugador = ⟦{⟧\n  ⟦nombre⟧: ⟦"Esc"⟧,\n  vidas: 3\n};\n\nconsole.log(⟦jugador.vidas⟧);',
              partes: [
                ['Las llaves', 'Encierran los datos del objeto. Las listas usan corchetes `[ ]`; los objetos, llaves `{ }`.'],
                ['El nombre del dato', 'Cada dato tiene su nombre, seguido de dos puntos. Se llama **propiedad**.'],
                ['Su valor', 'Puede ser un texto, un número, una lista y hasta otro objeto. Después va una coma si hay más.'],
                ['Pedir un dato', 'El objeto, un punto y el nombre del dato. Aquí sale 3. Con `jugador.vidas = 2` lo cambias.']
              ]
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'let mascota = { nombre: "Firulais", edad: 4 };\nmascota.edad = 5;\nconsole.log(mascota.edad);',
            opciones: ['4', '5', 'edad'],
            correcta: 1,
            bien: { titulo: 'Cumplió años', texto: 'El segundo renglón cambió ese dato, y el nombre sigue igual.' },
            mal: {
              0: { titulo: 'Era 4 al principio', texto: 'El segundo renglón guardó un 5 en `mascota.edad`. Cuando se muestra ya vale 5.' },
              2: { titulo: 'Ese es el nombre del dato', texto: '`mascota.edad` pide el valor que está guardado con ese nombre. Sale 5.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Tu ficha de jugador',
            texto: 'Pon tu nombre y tus puntos. Luego completa el último renglón para que diga cuántos puntos tienes.',
            archivo: 'ficha.js',
            codigo: 'let yo = {\n  nombre: "⟦Esc⟧",\n  puntos: ⟦0⟧\n};\n\nconsole.log(yo.nombre + " tiene " + ⟦"?"⟧ + " puntos");',
            revisa: ({ lineas, partes }) => {
              if (!partes[0].trim() || partes[0].trim() === 'Esc') return 'Falta tu nombre.';
              if (!(Number(partes[1]) > 0)) return 'Faltan tus puntos. Inventa un número mayor que 0.';
              if (!/\byo\s*\.\s*puntos\b|\byo\s*\[/.test(partes[2])) return 'Pide los puntos al objeto, igual que se pide el nombre.';
              return lineas[0] === `${partes[0]} tiene ${Number(partes[1])} puntos` ? true : `Salió: ${lineas[0]}. Revisa el último renglón.`;
            },
            pista: 'El nombre se pide con `yo.nombre`. ¿Cómo se piden los puntos?',
            solucion: ['Alex', '120', 'yo.puntos'],
            bien: { titulo: 'Todo lo tuyo en un solo lugar', texto: 'Así guardan los juegos a cada jugador. Con una lista de objetos guardas a todos.' }
          }
        ]
      }
    ]
  },

  medio: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Listas: muchos datos en orden' },
          { tipo: 'texto', texto: 'Van entre corchetes y cada uno tiene su lugar, contando desde 0. `push` agrega al final, `pop` quita el último y `length` dice cuántos hay.' },
          FILA
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Recorrerlas' },
          { tipo: 'texto', texto: 'Con `for (let i = 0; ...)` tienes el lugar. Con `for...of` tienes directo cada dato, que casi siempre es lo que quieres:' },
          { tipo: 'ejemplo', codigo: 'const juegos = ["Uno", "Damas", "Lotería"];\n\nfor (const juego of juegos) {\n  console.log("Jugamos " + juego);\n}', resultado: ['Jugamos Uno', 'Jugamos Damas', 'Jugamos Lotería'] },
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: '¿Cuánto es de todo?',
            texto: 'Suma los precios de la lista. Tiene que servir con cualquier lista.',
            archivo: 'cuenta.js',
            codigo: 'let precios = [35, 20, 45];\nlet total = 0;\n\n// Recorre la lista y ve sumando\n\nconsole.log(total);',
            espera: '100',
            casi: '35 más 20 más 45 son 100.',
            casos: [{ con: { precios: [10, 5] }, sale: ['15'] }, { con: { precios: [] }, sale: ['0'] }],
            pista: 'En cada vuelta de `for (const precio of precios)`, súmale `precio` a `total`.',
            solucion: 'let precios = [35, 20, 45];\nlet total = 0;\n\nfor (const precio of precios) {\n  total = total + precio;\n}\n\nconsole.log(total);',
            bien: { titulo: 'Hasta con la lista vacía', texto: 'La probé con otros precios y sin ninguno. Con la lista vacía el ciclo no da vueltas y el total se queda en 0.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Objetos: datos con nombre' },
          { tipo: 'texto', texto: 'Cuando los datos son de una misma cosa, conviene ponerles nombre en vez de número.' },
          { tipo: 'ejemplo', codigo: 'const jugador = { nombre: "Esc", vidas: 3 };\njugador.nivel = 1;\nconsole.log(jugador);', resultado: ['{ nombre: "Esc", vidas: 3, nivel: 1 }'] },
          { tipo: 'comparar', titulo: 'Con el punto', filas: [['jugador.vidas', 'lee el dato'], ['jugador.vidas = 2', 'lo cambia'], ['jugador.nivel = 1', 'si no existe, lo crea']] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Esc se cayó del mapa',
            texto: 'Quítale una vida al jugador, sin escribir a mano cuántas le quedan.',
            archivo: 'jugador.js',
            codigo: 'const jugador = { nombre: "Esc", vidas: 3 };\n\n// Quítale una vida\n\nconsole.log(jugador.nombre + ": " + jugador.vidas);',
            espera: 'Esc: 2',
            casi: 'Tiene que salir Esc: 2.',
            casos: [{ con: { jugador: { nombre: 'Enter', vidas: 5 } }, sale: ['Enter: 4'] }],
            pista: 'Es igual que con una variable, pero el nombre es `jugador.vidas`.',
            solucion: 'const jugador = { nombre: "Esc", vidas: 3 };\n\njugador.vidas = jugador.vidas - 1;\n\nconsole.log(jugador.nombre + ": " + jugador.vidas);',
            bien: { titulo: 'Una vida menos', texto: '`jugador` se creó con `const` y aun así cambió por dentro. `const` no deja poner otro objeto, pero sí cambiar sus datos.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Una lista de objetos. ¿Cómo pides el precio del escudo?',
            codigo: 'const tienda = [\n  { nombre: "Espada", precio: 50 },\n  { nombre: "Escudo", precio: 30 }\n];',
            opciones: ['`tienda.precio[1]`', '`tienda[1].precio`', '`tienda[2].precio`'],
            correcta: 1,
            bien: { titulo: 'Primero el lugar, luego el dato', texto: '`tienda[1]` es el objeto del escudo, y `.precio` pide su precio: 30.' },
            mal: {
              0: { titulo: 'Está al revés', texto: '`tienda` es la lista y no tiene precio. Primero eliges cuál, con `tienda[1]`, y luego pides `.precio`.' },
              2: { titulo: 'No hay lugar 2', texto: 'Se cuenta desde 0: la espada es la 0 y el escudo el 1. Va `tienda[1].precio`.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: '¿Para qué te alcanza?',
            texto: 'Muestra el nombre de cada cosa que puedas comprar con tus monedas, una por renglón.',
            archivo: 'tienda.js',
            codigo: 'const monedas = 40;\nconst tienda = [\n  { nombre: "Espada", precio: 50 },\n  { nombre: "Escudo", precio: 30 },\n  { nombre: "Poción", precio: 40 }\n];\n\n// Escribe aquí\n',
            espera: ['Escudo', 'Poción'],
            casi: 'Con 40 monedas te alcanza para Escudo y Poción.',
            casos: [{ con: { monedas: 100 }, sale: ['Espada', 'Escudo', 'Poción'] }, { con: { monedas: 10 }, sale: [] }],
            pista: 'Un `for...of` y, adentro, un `if` que compare `cosa.precio` con `monedas`.',
            solucion: 'const monedas = 40;\nconst tienda = [\n  { nombre: "Espada", precio: 50 },\n  { nombre: "Escudo", precio: 30 },\n  { nombre: "Poción", precio: 40 }\n];\n\nfor (const cosa of tienda) {\n  if (cosa.precio <= monedas) {\n    console.log(cosa.nombre);\n  }\n}',
            bien: { titulo: 'Juntaste casi toda la etapa', texto: 'Variables, una lista, objetos, un ciclo y una condición. Con esto ya se hacen programas de verdad.' }
          }
        ]
      }
    ]
  },

  dificil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Listas y objetos' },
          { tipo: 'texto', texto: 'Las listas van entre corchetes y se piden por lugar, desde 0. Los objetos van entre llaves y se piden por nombre. Las listas traen funciones que ahorran ciclos:' },
          { tipo: 'ejemplo', codigo: 'const notas = [6, 9, 10, 4];\n\nconsole.log(notas.filter((n) => n >= 6));\nconsole.log(notas.map((n) => n * 10));\nconsole.log(notas.includes(10), notas.length);', resultado: ['[6, 9, 10]', '[60, 90, 100, 40]', 'true 4'] },
          { tipo: 'comparar', titulo: 'También sirven', filas: [['lista.at(-1)', 'el último'], ['objeto["nombre"]', 'pide un dato cuando el nombre está en un texto o en una variable'], ['Object.keys(objeto)', 'una lista con los nombres de sus datos']] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'El más barato',
            texto: 'Muestra el nombre de lo que menos cuesta. Si hay empate, el primero.',
            archivo: 'barato.js',
            codigo: 'const tienda = [\n  { nombre: "Espada", precio: 50 },\n  { nombre: "Escudo", precio: 30 },\n  { nombre: "Poción", precio: 45 }\n];\n\n// Escribe aquí\n',
            espera: 'Escudo',
            casi: 'El más barato es el Escudo, con 30.',
            casos: [
              { con: { tienda: [{ nombre: 'Lápiz', precio: 5 }, { nombre: 'Goma', precio: 9 }] }, sale: ['Lápiz'] },
              { con: { tienda: [{ nombre: 'A', precio: 900 }, { nombre: 'B', precio: 800 }, { nombre: 'C', precio: 800 }] }, sale: ['B'] }
            ],
            pista: 'Guarda en una variable el primero de la lista. En cada vuelta, si encuentras uno más barato, cámbialo.',
            solucion: 'const tienda = [\n  { nombre: "Espada", precio: 50 },\n  { nombre: "Escudo", precio: 30 },\n  { nombre: "Poción", precio: 45 }\n];\n\nlet barato = tienda[0];\nfor (const cosa of tienda) {\n  if (cosa.precio < barato.precio) barato = cosa;\n}\nconsole.log(barato.nombre);',
            bien: { titulo: 'También con precios altos', texto: 'Empezar con el primero de la lista y no con un número inventado es lo que lo hace servir siempre.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log(a.length);',
            opciones: ['2', '3', 'Marca un error, porque a es const'],
            correcta: 1,
            bien: { titulo: 'Es la misma lista', texto: '`b = a` no hace una copia: son dos nombres para la misma lista. Para copiarla se escribe `[...a]`.' },
            mal: {
              0: { titulo: 'b no es una copia', texto: 'Con números sí se copia el valor, pero con listas y objetos los dos nombres apuntan a la misma. Por eso `a` también tiene 3.' },
              2: { titulo: 'const no congela la lista', texto: '`const` no deja poner otra lista en `a`, pero sí cambiar la que hay. Como `a` y `b` son la misma, tiene 3.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Cuenta los votos',
            texto: 'Muestra cuántos votos tiene cada opción, como `pizza: 2`, en el orden en que aparecen. No sabes qué opciones hay.',
            archivo: 'votos.js',
            codigo: 'const votos = ["pizza", "tacos", "pizza"];\n\n// Escribe aquí\n',
            espera: ['pizza: 2', 'tacos: 1'],
            casi: 'Tienen que salir dos renglones: pizza: 2 y tacos: 1.',
            casos: [{ con: { votos: ['rojo', 'azul', 'azul', 'verde', 'azul'] }, sale: ['rojo: 1', 'azul: 3', 'verde: 1'] }],
            pista: 'Usa un objeto vacío, `{}`, donde cada opción es un nombre y su valor la cuenta. `cuenta[voto] ?? 0` da 0 si todavía no existe.',
            solucion: 'const votos = ["pizza", "tacos", "pizza"];\n\nconst cuenta = {};\nfor (const voto of votos) {\n  cuenta[voto] = (cuenta[voto] ?? 0) + 1;\n}\nfor (const opcion of Object.keys(cuenta)) {\n  console.log(opcion + ": " + cuenta[opcion]);\n}',
            bien: { titulo: 'Un objeto como contador', texto: 'Así se cuentan palabras en un texto, visitas en una página o puntos por equipo.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Sin repetidos',
            texto: 'Escribe `sinRepetidos(lista)`: regresa una lista nueva con cada dato una sola vez, en el orden en que aparecieron. La original no debe cambiar.',
            archivo: 'unicos.js',
            codigo: '// Escribe aquí tu función\n\n\nconsole.log(sinRepetidos([3, 1, 3, 2, 1]));',
            espera: '[3, 1, 2]',
            casi: 'Con [3, 1, 3, 2, 1] tiene que salir [3, 1, 2].',
            casos: [
              { llama: 'sinRepetidos(["a", "a", "a"])', da: ['a'] }, { llama: 'sinRepetidos([])', da: [] },
              { llama: '((lista) => { sinRepetidos(lista); return lista; })([7, 7])', da: [7, 7], casi: 'Después de usar tu función, la lista original cambió. Agrega los datos a una lista nueva y no toques la que te mandan.' }
            ],
            pista: 'Crea una lista vacía. Recorre la original y agrega cada dato solo si la nueva no lo tiene, con `includes`.',
            solucion: 'function sinRepetidos(lista) {\n  const nueva = [];\n  for (const dato of lista) {\n    if (!nueva.includes(dato)) nueva.push(dato);\n  }\n  return nueva;\n}\n\nconsole.log(sinRepetidos([3, 1, 3, 2, 1]));',
            bien: { titulo: 'Y la original quedó intacta', texto: 'No cambiar lo que te prestan evita muchos errores raros. Vas a usar esta idea en el proyecto, para no repetir números.' }
          }
        ]
      }
    ]
  }
};
