// 1.6 Funciones

const VIDEO = { tipo: 'video', id: '10hVKeSwx88', titulo: 'Video: cómo crear una función', nota: 'En español, 8 minutos.', canal: 'CodingTube' };

const esPrimo = (n) => n > 1 && Array.from({ length: n }, (_, i) => i).filter((d) => d > 1).every((d) => n % d !== 0);

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Una función es código con nombre' },
          { tipo: 'texto', texto: 'Cuando vas a hacer lo mismo varias veces, lo guardas en una **función**. Después basta con decir su nombre y se hace todo.' },
          { tipo: 'ejemplo', codigo: 'function saludar() {\n  console.log("¡Hola!");\n  console.log("Qué bueno verte");\n}\n\nsaludar();\nsaludar();', resultado: ['¡Hola!', 'Qué bueno verte', '¡Hola!', 'Qué bueno verte'] },
          { tipo: 'texto', texto: 'Hay dos momentos: primero la **creas** y luego la **llamas**, con su nombre y unos paréntesis. Mientras no la llames, no hace nada.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Cuántas veces sale Hola?',
            codigo: 'function saludar() {\n  console.log("Hola");\n}',
            opciones: ['Ninguna', 'Una', 'Marca un error'],
            correcta: 0,
            pista: '¿Alguien la llama?',
            bien: { titulo: 'Nadie la llamó', texto: 'El programa solo crea la función. Para que salga Hola falta el renglón `saludar();`.' },
            mal: {
              1: { titulo: 'Crearla no la ejecuta', texto: 'Es como tener una receta guardada: no hay pastel hasta que la haces. Falta llamarla con `saludar();`.' },
              2: { titulo: 'No hay ningún error', texto: 'Se puede crear una función y no usarla. Simplemente no sale nada, porque nadie la llama.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Le puedes mandar datos' },
          { tipo: 'texto', texto: 'Entre los paréntesis va el nombre con el que la función recibe el dato. Así, la misma función sirve para cualquiera.' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Mira cómo salta de un lado a otro',
            datos: {
              codigo: 'function saludar(nombre) {\n  console.log("Hola, " + nombre);\n}\n\nsaludar("Esc");\nsaludar("Enter");',
              obligatorio: true,
              pasos: [
                { r: 1, dice: 'Guarda la función. Lo de adentro todavía no corre.' },
                { r: 5, cajas: { nombre: 'Esc' }, dice: 'La llama y le manda "Esc". La función lo recibe en `nombre`.' },
                { r: 2, sale: 'Hola, Esc', dice: 'Ahora sí corre lo de adentro, con `nombre` valiendo "Esc".' },
                { r: 6, cajas: { nombre: 'Enter' }, dice: 'Terminó y regresó a donde iba. La llama otra vez, con otro dato.' },
                { r: 2, sale: 'Hola, Enter', dice: 'El mismo renglón, con otro nombre.' },
                { r: 3, cajas: { nombre: null }, dice: 'La función termina y `nombre` desaparece: solo existe mientras corre.' }
              ]
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Saluda a dos personas',
            texto: 'Cambia Esc y Enter por el nombre de dos personas que conozcas.',
            archivo: 'saludos.js',
            codigo: 'function saludar(nombre) {\n  console.log("Hola, " + nombre);\n}\n\nsaludar("⟦Esc⟧");\nsaludar("⟦Enter⟧");',
            revisa: ({ partes }) => (partes.every((p) => p.trim()) && partes[0].trim() !== 'Esc' && partes[1].trim() !== 'Enter' ? true : 'Falta cambiar los dos nombres.'),
            pista: 'Las comillas ya están. Escribe solo el nombre.',
            solucion: ['Ana', 'Beto'],
            bien: { titulo: 'Una función, dos saludos', texto: 'Si mañana quieres cambiar Hola por Buenas, lo cambias en un solo lugar.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'return te entrega un resultado' },
          { tipo: 'texto', texto: 'Muchas funciones no muestran nada: hacen una cuenta y te la **regresan**. Es como una máquina: entra un dato y sale otro.' },
          {
            tipo: 'interactivo',
            cual: 'maquina',
            datos: {
              codigo: 'function doble(numero) {\n  return numero * 2;\n}',
              nombre: 'doble',
              entradas: [[3], [7], [10], [50]],
              hace: (n) => n * 2,
              dice: (n) => `\`numero\` vale ${n}. Lo multiplica por 2 y regresa ${n * 2}.`
            }
          },
          { tipo: 'texto', texto: 'Lo que regresa lo puedes guardar o mostrar:' },
          { tipo: 'ejemplo', codigo: 'let puntos = doble(8);\nconsole.log(puntos);', resultado: ['16'], usa: 'function doble(numero) { return numero * 2; }' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'La función tiene que entregar la suma. ¿Qué palabra falta?',
            codigo: 'function sumar(a, b) {\n  ______ a + b;\n}\n\nconsole.log(sumar(2, 3));',
            opciones: ['`return`', '`let`', '`function`'],
            correcta: 0,
            bien: { titulo: 'return entrega el resultado', texto: 'Así, `sumar(2, 3)` vale 5 y `console.log` lo muestra.' },
            mal: {
              1: { titulo: 'let crea variables', texto: 'Aquí no se quiere guardar nada, se quiere entregar la suma. Eso lo hace `return`.' },
              2: { titulo: 'function crea otra función', texto: 'Ya estás dentro de una. Para entregar el resultado va `return`.' }
            }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Completa la función',
            texto: 'Un cuarto mide 4 metros de ancho y 3 de largo. Para saber cuánto piso tiene, se multiplican. Haz que la función regrese esa cuenta.',
            archivo: 'piso.js',
            codigo: 'function piso(ancho, largo) {\n  return ⟦ancho⟧;\n}\n\nconsole.log(piso(4, 3));',
            espera: '12',
            casi: 'Tiene que salir 12, que es 4 por 3.',
            casos: [{ llama: 'piso(5, 5)', da: 25 }, { llama: 'piso(10, 2)', da: 20 }],
            pista: 'Usa los dos nombres que están entre los paréntesis, con `*` en medio.',
            solucion: ['ancho * largo'],
            bien: { titulo: 'Sirve para cualquier cuarto', texto: 'La probé también con 5 por 5 y con 10 por 2. No tuviste que escribir la cuenta tres veces.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Arma una función que decide',
            texto: 'Si le mandas 18 o más, regresa Adelante. Si no, regresa Todavía no.',
            codigo: true,
            piezas: ['function entrada(edad) {', '  if (edad >= 18) {', '    return "Adelante";', '  }', '  return "Todavía no";', '}'],
            pista: '`return` también termina la función: si ya regresó Adelante, no llega a lo de abajo.',
            bien: { titulo: 'Una función con un if adentro', texto: 'No hizo falta `else`: si la edad alcanza, regresa y ahí termina. Si no, sigue y regresa lo otro.' },
            mal: { titulo: 'Revisa qué va dentro de qué', texto: 'La función abre y cierra todo. Adentro va el `if` con su `return`, y después, fuera del `if`, el otro `return`.' }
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
          { tipo: 'titulo', texto: 'Código con nombre' },
          { tipo: 'texto', texto: 'Una función guarda instrucciones para usarlas cuando quieras. Recibe datos entre los paréntesis y con `return` entrega un resultado en el lugar donde la llamaste.' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Síguela renglón por renglón',
            datos: {
              codigo: 'function conPropina(cuenta) {\n  const propina = cuenta * 0.1;\n  return cuenta + propina;\n}\n\nconst total = conPropina(200);\nconsole.log(total);',
              pasos: [
                { r: 1, dice: 'Guarda la función. Todavía no corre.' },
                { r: 6, cajas: { cuenta: 200 }, dice: 'Para saber cuánto vale `total`, primero tiene que llamar a la función. Le manda 200.' },
                { r: 2, cajas: { propina: 20 }, dice: 'La décima parte de 200.' },
                { r: 3, cajas: { cuenta: null, propina: null }, dice: 'Regresa 220. La función termina y sus variables desaparecen.' },
                { r: 6, cajas: { total: 220 }, dice: 'Ahora sí: `conPropina(200)` vale 220 y se guarda en `total`.' },
                { r: 7, sale: '220', dice: 'Muestra el total.' }
              ]
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'texto', texto: 'Cuando llega a un `return`, la función termina ahí. Por eso no hace falta `else`:' },
          {
            tipo: 'interactivo',
            cual: 'maquina',
            datos: {
              codigo: 'function boleto(edad) {\n  if (edad < 12) {\n    return 40;\n  }\n  return 80;\n}',
              nombre: 'boleto',
              entradas: [[8], [11], [12], [30]],
              hace: (edad) => (edad < 12 ? 40 : 80),
              dice: (edad) => (edad < 12 ? `${edad} es menor que 12: regresa 40 y termina. Nunca llega al otro \`return\`.` : `${edad} no es menor que 12: se salta el \`if\` y llega al último \`return\`.`)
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
            codigo: 'function doble(n) {\n  n * 2;\n}\n\nconsole.log(doble(4));',
            opciones: ['8', '`undefined`', '4'],
            correcta: 1,
            bien: { titulo: 'Le falta el return', texto: 'Hace la cuenta, pero no la entrega. Una función sin `return` regresa `undefined`, que quiere decir "nada".' },
            mal: {
              0: { titulo: 'Hizo la cuenta, pero no la entregó', texto: 'Falta `return` antes de `n * 2`. Sin él, la función regresa `undefined`.' },
              2: { titulo: 'No regresa lo que entró', texto: 'Una función solo entrega lo que va después de `return`. Como no hay, regresa `undefined`.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: '¿Es mayor de edad?',
            texto: 'Haz que `esMayor` regrese `true` si la edad es 18 o más, y `false` si no.',
            archivo: 'mayor.js',
            codigo: 'function esMayor(edad) {\n  // Escribe aquí\n\n}\n\nconsole.log(esMayor(20));',
            espera: 'true',
            casi: 'Con 20 tiene que salir `true`.',
            casos: [{ llama: 'esMayor(18)', da: true }, { llama: 'esMayor(17)', da: false }],
            pista: 'Puedes usar un `if`. O más corto: `edad >= 18` ya vale `true` o `false`, y eso lo puedes regresar.',
            solucion: 'function esMayor(edad) {\n  return edad >= 18;\n}\n\nconsole.log(esMayor(20));',
            bien: { titulo: 'Responde sí o no', texto: 'Ahora puedes escribir `if (esMayor(edad))`, que se lee casi como una frase.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Una forma más corta' },
          { tipo: 'texto', texto: 'Las **funciones flecha** hacen lo mismo con menos letras. Si solo regresan algo, no llevan llaves ni `return`.' },
          { tipo: 'ejemplo', codigo: 'const doble = (n) => n * 2;\nconst sumar = (a, b) => a + b;\n\nconsole.log(doble(6), sumar(2, 3));', resultado: ['12 5'] },
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'De grados Celsius a Fahrenheit',
            texto: 'En Estados Unidos miden el calor en Fahrenheit. Se multiplica por 9, se divide entre 5 y se le suman 32. Escribe la función `aFahrenheit`.',
            archivo: 'clima.js',
            codigo: '// Escribe aquí tu función\n\n\nconsole.log(aFahrenheit(25));',
            espera: '77',
            casi: 'Con 25 grados tiene que salir 77.',
            casos: [{ llama: 'aFahrenheit(0)', da: 32 }, { llama: 'aFahrenheit(100)', da: 212 }, { llama: 'aFahrenheit(-40)', da: -40 }],
            pista: 'Recibe un dato, por ejemplo `celsius`, y regresa `celsius * 9 / 5 + 32`.',
            solucion: 'function aFahrenheit(celsius) {\n  return celsius * 9 / 5 + 32;\n}\n\nconsole.log(aFahrenheit(25));',
            bien: { titulo: 'Tu primera función desde cero', texto: 'La probé con 0, con 100 y con 40 bajo cero, que es el único punto donde los dos termómetros marcan igual.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Una función con un ciclo adentro',
            texto: 'Con `aplausos(3)` tiene que regresar tres veces clap, todo en un texto.',
            codigo: true,
            piezas: ['function aplausos(veces) {', '  let texto = "";', '  for (let i = 1; i <= veces; i++) {', '    texto = texto + "clap ";', '  }', '  return texto;', '}'],
            pista: 'El texto se crea vacío antes del ciclo y se regresa cuando el ciclo ya terminó.',
            bien: { titulo: 'Bravo', texto: 'Si el `return` estuviera dentro del ciclo, terminaría en la primera vuelta.' },
            mal: { titulo: 'Crear, juntar, regresar', texto: 'El texto vacío va antes del ciclo. Adentro se le pega un clap por vuelta. El `return` va después de cerrar el ciclo.' }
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
          { tipo: 'titulo', texto: 'Funciones' },
          { tipo: 'texto', texto: 'Reciben datos, entregan uno con `return` y ahí terminan. Un dato puede tener un valor de respaldo, por si no lo mandan. Y una función se puede mandar a otra, como cualquier valor.' },
          { tipo: 'ejemplo', codigo: 'const saludar = (nombre, saludo = "Hola") => `${saludo}, ${nombre}`;\nconst dosVeces = (accion) => {\n  accion();\n  accion();\n};\n\nconsole.log(saludar("Esc"));\ndosVeces(() => console.log(saludar("Enter", "Adiós")));', resultado: ['Hola, Esc', 'Adiós, Enter', 'Adiós, Enter'] },
          { tipo: 'texto', texto: 'Lo que creas adentro de una función solo existe adentro.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Que no se salga de la pantalla',
            texto: '`limitar(n, min, max)` regresa `n`, pero nunca menos que `min` ni más que `max`. Así se evita que un personaje se salga del mapa.',
            archivo: 'limitar.js',
            codigo: '// Escribe aquí tu función\n\n\nconsole.log(limitar(120, 0, 100));',
            espera: '100',
            casi: 'Con 120 y un máximo de 100 tiene que salir 100.',
            casos: [{ llama: 'limitar(50, 0, 100)', da: 50 }, { llama: 'limitar(-7, 0, 100)', da: 0 }, { llama: 'limitar(3, 5, 9)', da: 5 }, { llama: 'limitar(9, 5, 9)', da: 9 }],
            pista: 'Tres caminos: menor que el mínimo, mayor que el máximo y todo lo demás.',
            solucion: 'function limitar(n, min, max) {\n  if (n < min) return min;\n  if (n > max) return max;\n  return n;\n}\n\nconsole.log(limitar(120, 0, 100));',
            bien: { titulo: 'Nadie se sale', texto: 'Casi todos los juegos traen una función así. En inglés se llama `clamp`.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'let x = 1;\n\nfunction cambiar() {\n  let x = 5;\n  x = x + 1;\n}\n\ncambiar();\nconsole.log(x);',
            opciones: ['6', '1', '5', 'Marca un error'],
            correcta: 1,
            bien: { titulo: 'Son dos x distintas', texto: 'La de adentro nace con su propio `let` y muere cuando termina la función. La de afuera nunca cambió.' },
            mal: {
              0: { titulo: 'Esa es la de adentro', texto: 'Por el `let`, la función tiene su propia `x`. Esa llega a 6 y desaparece. La de afuera sigue en 1.' },
              2: { titulo: 'El 5 vive adentro', texto: 'La `x` que vale 5 se creó dentro de la función y solo existe ahí. La de afuera sigue en 1.' },
              3: { titulo: 'Sí se puede', texto: 'Dos variables pueden llamarse igual si una está dentro de la función. Se muestra la de afuera, que vale 1.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Números primos',
            texto: 'Un primo solo se puede dividir entre 1 y entre él mismo. Escribe `esPrimo(n)` para que regrese `true` o `false`. El 1 no es primo.',
            archivo: 'primos.js',
            codigo: '// Escribe aquí tu función\n\n\nconsole.log(esPrimo(13));',
            espera: 'true',
            casi: '13 es primo, así que tiene que salir `true`.',
            casos: [1, 2, 9, 25, 91, 97].map((n) => ({ llama: `esPrimo(${n})`, da: esPrimo(n) })),
            pista: 'Prueba a dividir entre 2, 3, 4 y así. En cuanto uno lo divida exacto, `return false`. Si ninguno pudo, al final `return true`.',
            solucion: 'function esPrimo(n) {\n  if (n < 2) return false;\n  for (let i = 2; i < n; i++) {\n    if (n % i === 0) return false;\n  }\n  return true;\n}\n\nconsole.log(esPrimo(13));',
            bien: { titulo: 'Ni el 91 te engañó', texto: 'Parece primo, pero es 7 por 13. Los primos enormes ayudan a proteger los pagos en internet.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Haz tu propio ciclo',
            texto: 'Escribe `repetir(veces, accion)`: llama a `accion` tantas veces como diga `veces` y le manda el número de vuelta, empezando en 1.',
            archivo: 'repetir.js',
            codigo: '// Escribe aquí tu función\n\n\nrepetir(3, (vuelta) => console.log("Vuelta " + vuelta));',
            espera: ['Vuelta 1', 'Vuelta 2', 'Vuelta 3'],
            casi: 'Tienen que salir Vuelta 1, Vuelta 2 y Vuelta 3.',
            casos: [{ llama: '((lista) => { repetir(5, (n) => lista.push(n)); return lista; })([])', da: [1, 2, 3, 4, 5], casi: 'Probé con `repetir(5, ...)` y no le llegaron los números 1, 2, 3, 4 y 5 a la función.' }],
            pista: '`accion` es una función. Dentro de un `for` la llamas con `accion(i)`.',
            solucion: 'function repetir(veces, accion) {\n  for (let i = 1; i <= veces; i++) {\n    accion(i);\n  }\n}\n\nrepetir(3, (vuelta) => console.log("Vuelta " + vuelta));',
            bien: { titulo: 'Mandaste una función a otra', texto: 'Así funcionan los botones de una página: les das una función y la llaman cuando alguien los toca. Lo vas a usar en la etapa 2.' }
          }
        ]
      }
    ]
  }
};
