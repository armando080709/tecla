// 1.8 Encontrar errores

const VIDEO = { tipo: 'video', id: 'T4vogweyJiI', titulo: 'Video: errores de escritura y errores de lógica', nota: 'En español, 5 minutos.', canal: 'diego moisset de espanes' };

const TIPOS = {
  tipo: 'comparar',
  titulo: 'Los tres que más vas a ver',
  filas: [['SyntaxError', 'está mal escrito: falta o sobra un signo'], ['ReferenceError', 'usaste un nombre que no existe'], ['TypeError', 'le pediste a un dato algo que no puede hacer']]
};

const PROMEDIO = {
  tipo: 'interactivo',
  cual: 'traza',
  titulo: 'El promedio de 10 y 6 es 8. ¿Dónde se descompone?',
  datos: {
    codigo: 'let a = 10;\nlet b = 6;\nlet promedio = a + b / 2;\nconsole.log(promedio);',
    pasos: [
      { r: 1, cajas: { a: 10 }, dice: 'Bien: `a` vale 10.' },
      { r: 2, cajas: { b: 6 }, dice: 'Bien: `b` vale 6.' },
      { r: 3, cajas: { promedio: 13 }, dice: 'Aquí está. Primero dividió 6 entre 2 y luego sumó: 10 más 3. Queríamos sumar primero.' },
      { r: 4, sale: '13', dice: 'Muestra lo que hay, aunque esté mal. La computadora no sabe qué querías.' }
    ]
  }
};

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Un error es una pista' },
          { tipo: 'texto', texto: 'A todos les salen errores todos los días, también a quien lleva veinte años programando. Lo que cambia es que ya saben leerlos.' },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Así sale un error en la terminal. Toca cada parte',
            datos: {
              codigo: '⟦juego.js:3⟧\n\n⟦ReferenceError⟧: ⟦vida is not defined⟧',
              partes: [
                ['Dónde está', 'El archivo y el número de renglón. Empieza a buscar ahí. A veces el problema está un renglón más arriba.'],
                ['Qué tipo de error es', 'Este quiere decir que usaste un nombre que no existe.'],
                ['Qué pasó', 'No conoce `vida`. Quizá la creaste con otro nombre, por ejemplo `vidas`.']
              ]
            }
          },
          { tipo: 'texto', texto: 'En Tecla te los explico en español, y abajo te dejo el original en inglés para que los vayas conociendo. En VS Code solo sale el original.' }
        ]
      },
      { lado: 'aprende', bloques: [TIPOS] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Arregla el nombre',
            texto: 'Ejecútalo así como está, lee el error y corrígelo.',
            archivo: 'juego.js',
            codigo: 'let vidas = 3;\nconsole.log("Te quedan " + ⟦vida⟧);',
            espera: 'Te quedan 3',
            casi: 'Tiene que salir Te quedan 3.',
            pista: 'Compara el nombre con el del primer renglón, letra por letra.',
            solucion: ['vidas'],
            bien: { titulo: 'Era una sola letra', texto: 'Le faltaba la s. Para la computadora, `vida` y `vidas` no se parecen en nada.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Falta cerrar algo',
            texto: 'Ejecútalo y lee qué dice. Después agrega lo que falta.',
            archivo: 'mayor.js',
            codigo: 'let edad = 20;\n\nif (edad >= 18) {\n  console.log("Puedes votar");\n',
            espera: 'Puedes votar',
            casi: 'Tiene que salir Puedes votar.',
            pista: 'Cuenta las llaves: por cada `{` tiene que haber una `}`.',
            solucion: 'let edad = 20;\n\nif (edad >= 18) {\n  console.log("Puedes votar");\n}',
            bien: { titulo: 'Todo lo que se abre se cierra', texto: 'Llaves, paréntesis, corchetes y comillas van siempre en pareja.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'El error que no avisa' },
          { tipo: 'texto', texto: 'A veces el programa corre sin quejarse, pero el resultado está mal. Es un **error de lógica**: hiciste bien las instrucciones, pero no eran las correctas.' },
          { tipo: 'texto', texto: 'Para encontrarlo, revisa renglón por renglón qué guarda cada variable y compáralo con lo que esperabas.' },
          { ...PROMEDIO, datos: { ...PROMEDIO.datos, obligatorio: true } }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Corrige el promedio',
            texto: 'Lo que va entre paréntesis se calcula primero, igual que en matemáticas.',
            archivo: 'promedio.js',
            codigo: 'let a = 10;\nlet b = 6;\nlet promedio = ⟦a + b / 2⟧;\nconsole.log(promedio);',
            espera: '8',
            casi: 'Tiene que salir 8. ¿Qué cuenta se debe hacer primero?',
            casos: [{ con: { a: 4, b: 4 }, sale: ['4'] }, { con: { a: 1, b: 9 }, sale: ['5'] }],
            pista: 'Encierra la suma entre paréntesis.',
            solucion: ['(a + b) / 2'],
            bien: { titulo: 'Ahora sí es el promedio', texto: 'Lo probé también con 4 y 4, y con 1 y 9. Probar con números fáciles es la mejor forma de descubrir estos errores.' }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Qué hacer cuando sale un error',
            texto: 'Ponlo en orden.',
            piezas: ['Leer el mensaje completo', 'Ir al renglón que dice', 'Comparar lo que escribiste con lo que querías', 'Cambiar una sola cosa', 'Ejecutar otra vez'],
            pista: 'Antes de mover algo hay que saber qué pasó y dónde.',
            bien: { titulo: 'Con calma sale más rápido', texto: 'Cambiar una sola cosa a la vez es el truco: si cambias cinco, no sabes cuál lo arregló.' },
            mal: { titulo: 'Primero entender, luego cambiar', texto: 'Lees el mensaje, vas al renglón y comparas. Ya que sabes qué pasa, cambias una cosa y pruebas.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Sale: puntos is not defined. ¿Qué revisas primero?',
            opciones: ['Que `puntos` esté creada, y escrita igual', 'Que haya internet', 'Que VS Code esté al día'],
            correcta: 0,
            bien: { titulo: 'Is not defined: no la conoce', texto: 'O nunca la creaste, o la escribiste distinto, o la usas antes de crearla.' },
            mal: {
              1: { titulo: 'No tiene que ver con internet', texto: 'Tu programa corre en tu computadora. "is not defined" quiere decir que no conoce ese nombre: revisa cómo lo escribiste.' },
              2: { titulo: 'El editor no tiene la culpa', texto: '"is not defined" quiere decir que no conoce ese nombre. Revisa que la hayas creado y que esté escrita igual.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Este tiene dos errores',
            texto: 'Tiene que salir: Tienes 15. Arregla uno, ejecuta, y lee el siguiente.',
            archivo: 'monedas.js',
            codigo: 'let monedas = 10;\nMonedas = monedas + 5;\nconsole.log("Tienes " monedas);',
            espera: 'Tienes 15',
            casi: 'Tiene que salir Tienes 15.',
            pista: 'En el último renglón falta algo para pegar el texto con la variable. En el segundo, mira las mayúsculas.',
            solucion: 'let monedas = 10;\nmonedas = monedas + 5;\nconsole.log("Tienes " + monedas);',
            bien: { titulo: 'Uno por uno', texto: 'La computadora solo te enseña el primero que encuentra. Al arreglarlo aparece el siguiente, y eso quiere decir que avanzaste.' }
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
          { tipo: 'titulo', texto: 'Leer bien un error te ahorra horas' },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Esto sale en la terminal de VS Code. Toca cada parte',
            datos: {
              codigo: '⟦C:\\mis-programas\\juego.js:2⟧\n⟦console.log(puntaje);\n            ^⟧\n\n⟦ReferenceError: puntaje is not defined⟧\n    ⟦at Object.<anonymous> (juego.js:2:13)⟧',
              partes: [
                ['El archivo y el renglón', 'El 2 del final es el renglón. En la terminal de VS Code, con Ctrl apretado puedes tocarlo y te lleva ahí.'],
                ['El renglón que falló', 'El `^` señala el lugar exacto.'],
                ['Tipo y mensaje', 'Lo más importante. Aquí no conoce el nombre `puntaje`.'],
                ['Por dónde iba', 'El camino que siguió el programa. El 2:13 es renglón 2, letra 13.']
              ]
            }
          },
          TIPOS
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'No es una función',
            texto: 'Tiene que salir el nombre en mayúsculas: ESC. Ejecútalo y lee el error.',
            archivo: 'mayusculas.js',
            codigo: 'const nombre = "Esc";\nconsole.log(nombre.toUppercase());',
            espera: 'ESC',
            casi: 'Tiene que salir ESC, todo en mayúsculas.',
            casos: [{ con: { nombre: 'hola' }, sale: ['HOLA'] }],
            pista: 'La función sí existe, pero se escribe distinto. En inglés, mayúsculas son dos palabras: upper case.',
            solucion: 'const nombre = "Esc";\nconsole.log(nombre.toUpperCase());',
            bien: { titulo: 'Era una C mayúscula', texto: 'Se escribe `toUpperCase`. Cuando dice "is not a function", casi siempre es el nombre mal escrito.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Por qué sale este error?',
            codigo: 'const tienda = [{ nombre: "Espada", precio: 50 }];\nconsole.log(tienda[1].precio);\n\n// TypeError: Cannot read properties of undefined\n// (reading "precio")',
            opciones: ['Porque `precio` está mal escrito', 'Porque no hay nada en el lugar 1', 'Porque `const` no deja leer el precio'],
            correcta: 1,
            bien: { titulo: 'Le pide el precio a nada', texto: 'Solo hay una cosa y está en el lugar 0. `tienda[1]` es `undefined`, y a eso no se le puede pedir un precio.' },
            mal: {
              0: { titulo: 'Está bien escrito', texto: 'El mensaje dice que quiso leer `precio` de algo que no existe. Lo que no existe es `tienda[1]`: la espada está en el lugar 0.' },
              2: { titulo: 'const no tiene que ver', texto: '`const` sí deja leer. El problema es que `tienda[1]` no existe: la espada está en el lugar 0.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Cuando no hay mensaje' },
          { tipo: 'texto', texto: 'Si corre pero da mal, es un error de lógica. Pon un `console.log` con los valores a la mitad del programa. Si ahí todavía están bien, el error está más abajo. Si ya están mal, más arriba. Así lo vas encerrando.' },
          PROMEDIO,
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Le falta una calificación',
            texto: 'La suma debe dar 27, pero da 17. No marca ningún error. Encuentra por qué.',
            archivo: 'notas.js',
            codigo: 'const notas = [8, 9, 10];\nlet suma = 0;\n\nfor (let i = 0; i < notas.length - 1; i++) {\n  suma = suma + notas[i];\n}\n\nconsole.log(suma);',
            espera: '27',
            casi: 'Tiene que salir 27. Agrega `console.log(i)` dentro del ciclo y mira qué lugares visita.',
            casos: [{ con: { notas: [5, 5] }, sale: ['10'] }, { con: { notas: [7] }, sale: ['7'] }],
            pista: 'Da dos vueltas y las calificaciones son tres.',
            solucion: 'const notas = [8, 9, 10];\nlet suma = 0;\n\nfor (let i = 0; i < notas.length; i++) {\n  suma = suma + notas[i];\n}\n\nconsole.log(suma);',
            bien: { titulo: 'Se saltaba la última', texto: 'El `- 1` sobraba. Equivocarse por uno es tan común que hasta tiene nombre en inglés: off by one.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Dice que falta algo en el último renglón, pero ese renglón está vacío. ¿Dónde buscas?',
            opciones: ['Más arriba: algo se abrió y no se cerró', 'En otro archivo', 'En ningún lado, es un error de la computadora'],
            correcta: 0,
            bien: { titulo: 'Se enteró hasta el final', texto: 'Mientras lee, la computadora espera que se cierre la llave más adelante. Se da cuenta de que falta cuando se acaba el archivo.' },
            mal: {
              1: { titulo: 'Está en este mismo', texto: 'El mensaje dice en qué archivo. Se abrió una llave o un paréntesis más arriba y nunca se cerró: por eso se queja al final.' },
              2: { titulo: 'Sí hay algo', texto: 'Se abrió una llave o un paréntesis más arriba y nunca se cerró. La computadora se da cuenta hasta que se acaba el archivo.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Tres errores',
            texto: 'Tiene que salir Total: 6. Ejecuta, arregla uno y vuelve a ejecutar.',
            archivo: 'total.js',
            codigo: 'const total = 0;\n\nfor (let i = 1; i <= 3; i++ {\n  total = total + i;\n}\n\nconsole.log("Total: " + totla);',
            espera: 'Total: 6',
            casi: 'Tiene que salir Total: 6.',
            pista: 'Uno es un paréntesis, otro es un nombre y el otro es una variable que debería poder cambiar.',
            solucion: 'let total = 0;\n\nfor (let i = 1; i <= 3; i++) {\n  total = total + i;\n}\n\nconsole.log("Total: " + total);',
            bien: { titulo: 'Los tres', texto: 'Un paréntesis sin cerrar, un `const` que tenía que ser `let` y unas letras cambiadas. Los tres salieron leyendo el mensaje.' }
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
          { tipo: 'titulo', texto: 'Encontrar errores' },
          { tipo: 'texto', texto: 'El método es siempre el mismo: haz que falle con el ejemplo más chico que puedas, piensa qué debería valer cada variable y compruébalo hasta que algo no cuadre.' },
          { tipo: 'texto', texto: 'En VS Code puedes detener el programa a la mitad. Toca a la izquierda del número de un renglón (o aprieta F9) y sale un punto rojo: es un **punto de interrupción**. Luego aprieta F5 y elige Node.js. El programa se para ahí y ves cuánto vale todo.' },
          { tipo: 'texto', texto: 'Si algo puede fallar sin que sea tu culpa, por ejemplo un archivo dañado, lo encierras en `try` y decides qué hacer en `catch`:' },
          { tipo: 'ejemplo', codigo: 'try {\n  JSON.parse("{dañado");\n} catch (error) {\n  console.log("No se pudo leer:", error.name);\n}', resultado: ['No se pudo leer: SyntaxError'] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Falla solo a veces',
            texto: '`promedio` funciona, menos con una lista vacía: ahí da NaN, que quiere decir "no es un número". Haz que regrese 0 en ese caso.',
            archivo: 'promedio.js',
            codigo: 'function promedio(lista) {\n  let suma = 0;\n  for (const n of lista) {\n    suma = suma + n;\n  }\n  return suma / lista.length;\n}\n\nconsole.log(promedio([]));',
            espera: '0',
            casi: 'Con la lista vacía tiene que salir 0.',
            casos: [{ llama: 'promedio([4, 6])', da: 5 }, { llama: 'promedio([0, 0])', da: 0 }, { llama: 'promedio([7])', da: 7 }],
            pista: '¿Entre cuánto está dividiendo cuando no hay nada en la lista?',
            solucion: 'function promedio(lista) {\n  if (lista.length === 0) return 0;\n  let suma = 0;\n  for (const n of lista) {\n    suma = suma + n;\n  }\n  return suma / lista.length;\n}\n\nconsole.log(promedio([]));',
            bien: { titulo: 'Pensaste en el caso raro', texto: 'Dividía 0 entre 0. Vacío, cero, uno y el último: esos son los casos que siempre conviene probar.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'La cuenta que no para',
            texto: 'Debe mostrar 5, 4, 3, 2 y 1. Ejecútalo sin miedo: si no termina, Tecla lo detiene.',
            archivo: 'regresiva.js',
            codigo: 'let i = 5;\nwhile (i !== 0) {\n  console.log(i);\n  i = i - 2;\n  i = i + 3;\n}',
            espera: ['5', '4', '3', '2', '1'],
            casi: 'Tienen que salir cinco renglones: 5, 4, 3, 2 y 1.',
            casos: [{ con: { i: 2 }, sale: ['2', '1'] }],
            pista: 'Suma lo que le pasa a `i` en una vuelta. ¿Sube o baja?',
            solucion: 'let i = 5;\nwhile (i !== 0) {\n  console.log(i);\n  i = i - 1;\n}',
            bien: { titulo: 'Ya baja', texto: 'Quitaba 2 y ponía 3, así que en cada vuelta subía 1 y nunca llegaba a 0. Con `i > 0` sería más seguro: también se detiene si se lo salta.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'El carrito cobra mal',
            texto: 'Dos playeras de 150 y una gorra de 90 son 390. Hay tres errores, y solo uno te va a salir con mensaje.',
            archivo: 'carrito.js',
            codigo: 'const carrito = [\n  { nombre: "Playera", precio: 150, cantidad: 2 },\n  { nombre: "Gorra", precio: 90, cantidad: 1 }\n];\n\nfunction total(cosas) {\n  let suma = 0;\n  for (const cosa in cosas) {\n    suma = cosa.precio * cosa.cantidad;\n  }\n  return Suma;\n}\n\nconsole.log("Total: $" + total(carrito));',
            espera: 'Total: $390',
            casi: 'Tiene que salir Total: $390.',
            casos: [{ llama: 'total([{ precio: 10, cantidad: 3 }, { precio: 5, cantidad: 1 }])', da: 35 }, { llama: 'total([])', da: 0 }],
            pista: 'Para recorrer los datos de una lista va `of`; `in` te da los lugares. Y fíjate en si está juntando o reemplazando.',
            solucion: 'const carrito = [\n  { nombre: "Playera", precio: 150, cantidad: 2 },\n  { nombre: "Gorra", precio: 90, cantidad: 1 }\n];\n\nfunction total(cosas) {\n  let suma = 0;\n  for (const cosa of cosas) {\n    suma = suma + cosa.precio * cosa.cantidad;\n  }\n  return suma;\n}\n\nconsole.log("Total: $" + total(carrito));',
            bien: { titulo: 'Cuenta cuadrada', texto: 'Una mayúscula, un `in` que debía ser `of` y una suma que reemplazaba en vez de juntar. Los últimos dos no avisaban.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Esto muestra false. ¿Dónde está el error?',
            codigo: 'console.log(0.1 + 0.2 === 0.3);',
            opciones: ['Sobra un signo igual', 'En ningún lado: la computadora guarda los decimales con un error chiquito', 'Los números deberían ir entre comillas', 'JavaScript no sabe sumar decimales'],
            correcta: 1,
            bien: { titulo: 'Le pasa a casi todos los lenguajes', texto: '0.1 + 0.2 da 0.30000000000000004. Por eso los precios se guardan en centavos, y los decimales se comparan viendo si la diferencia es muy chica.' },
            mal: {
              0: { titulo: 'Los tres están bien', texto: 'Con `===` se compara. Sale false porque 0.1 + 0.2 da 0.30000000000000004: los decimales se guardan con un error chiquito.' },
              2: { titulo: 'Entre comillas serían textos', texto: 'Y los textos se pegan en vez de sumarse. Sale false porque los decimales se guardan con un error chiquito.' },
              3: { titulo: 'Sí sabe, casi exacto', texto: 'Da 0.30000000000000004. Los decimales se guardan con un error chiquito, en casi todos los lenguajes.' }
            }
          }
        ]
      }
    ]
  }
};
