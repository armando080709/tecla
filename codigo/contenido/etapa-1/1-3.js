// 1.3 Variables

const VIDEO = { tipo: 'video', id: 'K1Yp6lHmJig', titulo: 'Video: qué son las variables y las constantes', nota: 'En español, 3 minutos.', canal: 'LearnFree en Español' };

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Una variable guarda un dato' },
          { tipo: 'texto', texto: 'Imagina una caja con una etiqueta. La etiqueta es el **nombre** y lo que hay adentro es el **valor**. Cuando necesitas el dato, dices el nombre.' },
          { tipo: 'ejemplo', codigo: 'let vidas = 3;\nconsole.log(vidas);', resultado: ['3'] },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Toca cada parte',
            datos: {
              codigo: '⟦let⟧ ⟦vidas⟧ ⟦=⟧ ⟦3⟧;',
              partes: [
                ['let', 'Crea la variable. Solo se escribe la primera vez.'],
                ['El nombre', 'Lo eliges tú. Con este nombre vas a pedir el dato después.'],
                ['El signo igual', 'Guarda lo que está a la derecha en la caja de la izquierda. Aquí no quiere decir que sean iguales.'],
                ['El valor', 'Lo que se guarda. Puede ser un número, un texto y otras cosas.']
              ]
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'El valor puede cambiar' },
          { tipo: 'texto', texto: 'Para guardar otro valor escribes el nombre otra vez, ya sin `let`. El de antes se pierde: en la caja solo cabe uno.' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Corre el programa renglón por renglón',
            datos: {
              codigo: 'let vidas = 3;\nconsole.log(vidas);\nvidas = vidas - 1;\nconsole.log(vidas);',
              obligatorio: true,
              pasos: [
                { r: 1, cajas: { vidas: 3 }, dice: 'Crea `vidas` y le guarda un 3.' },
                { r: 2, sale: '3', dice: 'Busca lo que hay en `vidas` y lo muestra.' },
                { r: 3, cajas: { vidas: 2 }, dice: 'Primero hace la cuenta de la derecha: 3 menos 1. Luego guarda el 2. El 3 ya no está.' },
                { r: 4, sale: '2', dice: 'El mismo renglón de antes, pero ahora sale 2, porque el valor cambió.' }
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
            codigo: 'let puntos = 10;\npuntos = 25;\nconsole.log(puntos);',
            opciones: ['10', '25', '35'],
            correcta: 1,
            pista: 'Hazlo como en el paso anterior: renglón por renglón.',
            bien: { titulo: 'Sale 25', texto: 'El segundo renglón cambió el valor, y en la caja solo cabe el último.' },
            mal: {
              0: { titulo: 'El 10 ya no está', texto: 'El segundo renglón guardó un 25 en la misma caja. Cuando se muestra, `puntos` ya vale 25.' },
              2: { titulo: 'No los suma', texto: 'El `=` guarda, no suma. Para sumar tendría que decir `puntos = puntos + 25`. Aquí sale 25.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Textos y números' },
          { tipo: 'texto', texto: 'Los textos van entre comillas. Los números y los nombres de las variables, sin comillas.' },
          { tipo: 'comparar', titulo: 'No son lo mismo', filas: [['18', 'un número: puedes hacer cuentas'], ['"18"', 'un texto: es como una palabra'], ['edad', 'una variable: sale lo que guarda'], ['"edad"', 'un texto: sale la palabra edad']] },
          { tipo: 'texto', texto: 'Con `+` pegas un texto y una variable. Fíjate en el espacio después de la coma: también se escribe.' },
          { tipo: 'ejemplo', codigo: 'let nombre = "Esc";\nconsole.log("Hola, " + nombre);', resultado: ['Hola, Esc'] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Guarda tus datos',
            texto: 'Cambia las partes amarillas por tu nombre y tu edad.',
            archivo: 'yo.js',
            codigo: 'let nombre = "⟦Esc⟧";\nlet edad = ⟦0⟧;\n\nconsole.log("Me llamo " + nombre);\nconsole.log("Tengo " + edad + " años");',
            revisa: ({ partes }) => {
              if (!partes[0].trim() || partes[0].trim() === 'Esc') return 'Falta tu nombre. Esc soy yo.';
              return Number(partes[1]) > 0 ? true : 'Falta tu edad. Escribe solo el número.';
            },
            pista: 'El nombre ya tiene sus comillas. La edad es un número, así que va sin comillas.',
            solucion: ['Alex', '18'],
            bien: { titulo: 'Tus datos ya están en variables', texto: 'Los escribiste una sola vez, arriba, y el programa los usa donde hagan falta.' },
            pide: 'Primero pon tu nombre y tu edad.'
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Cómo ponerles nombre' },
          {
            tipo: 'lista',
            puntos: [
              'Sin espacios. Si son dos palabras, júntalas así: `vidasExtra`.',
              'No pueden empezar con número: `jugador1` sí, `1jugador` no.',
              'Las mayúsculas cuentan: `Vidas` y `vidas` son dos variables distintas.',
              'Que digan qué guardan. `puntos` se entiende mejor que `p`.'
            ]
          },
          { tipo: 'texto', texto: 'Si el valor no va a cambiar nunca, usa `const` en vez de `let`. Así, si lo cambias por accidente, la computadora te avisa.' },
          { tipo: 'ejemplo', codigo: 'const VIDAS_MAXIMAS = 5;\nlet vidas = VIDAS_MAXIMAS;\nvidas = vidas - 1;\nconsole.log(vidas);', resultado: ['4'] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Cuál nombre sí se puede usar?',
            opciones: ['`mi puntaje`', '`2jugadores`', '`puntajeMaximo`'],
            correcta: 2,
            bien: { titulo: 'Ese sí', texto: 'Dos palabras juntas, y la segunda con mayúscula para que se lea bien.' },
            mal: {
              0: { titulo: 'Tiene un espacio', texto: 'La computadora cree que son dos cosas distintas. Se escribe junto: `miPuntaje`.' },
              1: { titulo: 'Empieza con número', texto: 'Un nombre no puede empezar con número. Podría ser `jugadores2`.' }
            }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'hueco',
            titulo: 'Los puntos van a subir durante el juego. ¿Qué va en el hueco?',
            codigo: '⬚ puntos = 0;\npuntos = puntos + 5;',
            opciones: [['let', 'puede cambiar'], ['const', 'no cambia']],
            correcta: 0,
            bien: { titulo: 'Sí, let', texto: 'Los puntos cambian en el segundo renglón, así que la variable se crea con `let`.' },
            mal: { titulo: 'Con const marca un error', texto: 'El segundo renglón cambia el valor, y `const` no deja. Como los puntos van a cambiar, va `let`.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Gana una moneda',
            texto: 'Tienes 10 monedas y encontraste 5 más. Cambia la parte amarilla para que la computadora haga la cuenta y salga 15.',
            archivo: 'monedas.js',
            codigo: 'let monedas = 10;\nmonedas = ⟦monedas⟧;\nconsole.log(monedas);',
            revisa: ({ lineas, partes }) => {
              if (lineas[0] !== '15') return `Salió ${lineas[0]} y tiene que salir 15.`;
              return partes[0].includes('monedas') ? true : 'Sale 15, pero solo porque lo escribiste. Usa lo que ya había en `monedas` y súmale 5.';
            },
            casos: [{ con: { monedas: 40 }, sale: ['45'] }],
            pista: 'Es como quitar una vida, pero sumando: el nombre de la variable, el signo y el 5.',
            solucion: ['monedas + 5'],
            bien: { titulo: 'Se guardó la suma', texto: 'Tomó lo que había, le sumó 5 y guardó el resultado en la misma variable. Así se cuentan puntos, vidas y monedas en cualquier juego.' }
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
          { tipo: 'titulo', texto: 'Una variable es un dato con nombre' },
          { tipo: 'texto', texto: 'Con `let` la creas y con `=` le guardas un valor. Para cambiarlo escribes el nombre otra vez, ya sin `let`. Lo de la derecha se calcula primero y luego se guarda.' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Mira qué guarda cada una',
            datos: {
              codigo: 'let monedas = 20;\nlet precio = 15;\nmonedas = monedas - precio;\nconsole.log("Te quedan " + monedas);',
              pasos: [
                { r: 1, cajas: { monedas: 20 }, dice: 'Crea `monedas` con un 20.' },
                { r: 2, cajas: { precio: 15 }, dice: 'Crea `precio` con un 15.' },
                { r: 3, cajas: { monedas: 5 }, dice: 'Calcula 20 menos 15 y guarda el 5 en `monedas`. `precio` no cambia.' },
                { r: 4, sale: 'Te quedan 5', dice: 'Pega el texto y el valor. Con `+` y un texto, todo se junta en un solo texto.' }
              ]
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'comparar', titulo: '¿let o const?', filas: [['let vidas = 3', 'el valor va a cambiar'], ['const MAXIMO = 5', 'no cambia; si lo intentas, marca un error']] },
          { tipo: 'comparar', titulo: 'Tres tipos de datos', filas: [['"Hola"', 'texto, entre comillas'], ['7.5', 'número, con punto para los decimales'], ['true', 'sí o no: solo hay `true` y `false`']] },
          { tipo: 'texto', texto: 'Para meter variables en un texto sin tantos `+`, usa comillas invertidas y pon cada variable entre `${` y `}`:' },
          { tipo: 'ejemplo', codigo: 'const nombre = "Esc";\nlet nivel = 4;\nconsole.log(`${nombre} va en el nivel ${nivel}`);', resultado: ['Esc va en el nivel 4'] },
          { tipo: 'texto', texto: 'La comilla invertida es la del acento que se inclina hacia el otro lado. Si no la encuentras en tu teclado, deja apretada Alt y escribe 96 en los números de la derecha.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'let a = 5;\nlet b = a;\na = 8;\nconsole.log(b);',
            opciones: ['5', '8', '13'],
            correcta: 0,
            pista: 'Cuando se crea `b`, ¿cuánto vale `a`?',
            bien: { titulo: 'Sale 5', texto: '`b` guardó el valor que tenía `a` en ese momento. Después `a` cambió, pero `b` ya no se entera.' },
            mal: {
              1: { titulo: 'b no sigue a a', texto: '`b` guardó una copia del 5. Que `a` cambie después no mueve lo que ya se guardó en `b`.' },
              2: { titulo: 'Nadie las suma', texto: 'El `=` solo guarda. `b` se quedó con el 5 que tenía `a` cuando la creaste.' }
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
            titulo: 'Un marcador',
            texto: 'Súmale 10 a `puntos` y luego quítale 3, como si ganaras y después fallaras. Tiene que servir aunque el marcador empiece en otro número.',
            archivo: 'marcador.js',
            codigo: 'let puntos = 0;\n\n// Escribe aquí tus dos renglones\n\nconsole.log(puntos);',
            espera: '7',
            casi: 'Tiene que salir 7: sube 10 y baja 3.',
            casos: [{ con: { puntos: 100 }, sale: ['107'] }],
            pista: 'Cada renglón empieza con `puntos = puntos` y sigue con la cuenta.',
            solucion: 'let puntos = 0;\n\npuntos = puntos + 10;\npuntos = puntos - 3;\n\nconsole.log(puntos);',
            bien: { titulo: 'Funciona con cualquier marcador', texto: 'Lo probé también empezando en 100 y dio 107. Usaste lo que ya había en la variable, no un número fijo.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Sube de nivel',
            texto: 'Tiene que salir: Nivel 2.',
            codigo: true,
            piezas: ['let nivel = 1;', 'nivel = nivel + 1;', 'console.log("Nivel " + nivel);'],
            pista: 'No puedes cambiar ni mostrar algo que todavía no existe.',
            bien: { titulo: 'Crear, cambiar, mostrar', texto: 'Primero existe la variable, luego sube y al final se muestra lo que quedó.' },
            mal: { titulo: 'Fíjate en qué necesita cada renglón', texto: 'Para cambiar `nivel` primero hay que crearla. Y si la muestras antes de cambiarla, sale Nivel 1.' }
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
          { tipo: 'titulo', texto: 'Variables' },
          { tipo: 'texto', texto: '`let` crea una que puede cambiar; `const`, una que no. Lo común es usar `const` siempre y `let` solo cuando de verdad cambia. Para armar textos, comillas invertidas y `${}`.' },
          { tipo: 'ejemplo', codigo: 'const precio = 80;\nlet boletos = 3;\nboletos++;\nconsole.log(`Son $${precio * boletos} por ${boletos} boletos`);', resultado: ['Son $320 por 4 boletos'] },
          { tipo: 'comparar', titulo: 'Atajos', filas: [['puntos += 5', 'igual que puntos = puntos + 5'], ['nivel++', 'suma 1'], ['vidas--', 'resta 1'], ['17 % 5', 'lo que sobra al dividir: 2'], ['Math.floor(3.9)', 'quita los decimales: 3']] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Cámbialas de lugar',
            texto: 'Haz que `izquierda` tenga lo de `derecha` y al revés. Tiene que servir con cualquier valor.',
            archivo: 'cambio.js',
            codigo: 'let izquierda = "Esc";\nlet derecha = "Enter";\n\n// Escribe aquí\n\nconsole.log(izquierda, derecha);',
            espera: 'Enter Esc',
            casi: 'Tiene que salir Enter Esc.',
            casos: [{ con: { izquierda: 'A', derecha: 'B' }, sale: ['B A'] }],
            pista: 'Si escribes `izquierda = derecha`, lo que había en `izquierda` se pierde. Guárdalo antes en otra variable.',
            solucion: 'let izquierda = "Esc";\nlet derecha = "Enter";\n\nconst guardada = izquierda;\nizquierda = derecha;\nderecha = guardada;\n\nconsole.log(izquierda, derecha);',
            bien: { titulo: 'Nadie se perdió en el cambio', texto: 'Este truco se usa para ordenar listas y mover piezas. Hay un atajo: `[izquierda, derecha] = [derecha, izquierda]`.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'De segundos a minutos',
            texto: 'Una canción dura 135 segundos. Muestra `2 min 15 s`, con la cuenta hecha por la computadora para que sirva con cualquier canción.',
            archivo: 'cancion.js',
            codigo: 'const segundos = 135;\n\n// Escribe aquí\n',
            espera: '2 min 15 s',
            casi: 'Tiene que salir exactamente 2 min 15 s.',
            casos: [{ con: { segundos: 200 }, sale: ['3 min 20 s'] }, { con: { segundos: 59 }, sale: ['0 min 59 s'] }],
            pista: 'Los minutos son `Math.floor(segundos / 60)`. Lo que sobra, `segundos % 60`.',
            solucion: 'const segundos = 135;\n\nconst minutos = Math.floor(segundos / 60);\nconst sobran = segundos % 60;\nconsole.log(`${minutos} min ${sobran} s`);',
            bien: { titulo: 'Sirve para cualquier duración', texto: 'La probé con 200 y con 59 segundos. Dividir y ver lo que sobra se usa en relojes, cronómetros y calendarios.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'let a = "5";\nlet b = 2;\nconsole.log(a + b, a - b);',
            opciones: ['`7 3`', '`52 3`', '`52 NaN`', 'Marca un error'],
            correcta: 1,
            bien: { titulo: 'Así de raro es', texto: 'Con `+` y un texto, pega: 52. El `-` solo sabe restar, así que convierte el texto en número y sale 3. Por eso conviene fijarse en los tipos.' },
            mal: {
              0: { titulo: 'El 5 tiene comillas', texto: 'Es un texto, y con un texto el `+` pega en vez de sumar: 52. El `-` sí lo convierte en número: 3.' },
              2: { titulo: 'La resta sí se puede', texto: 'El `-` convierte el texto "5" en el número 5, y 5 menos 2 son 3. Saldría NaN si el texto no fuera un número.' },
              3: { titulo: 'No avisa', texto: 'JavaScript intenta arreglárselas solo: pega con `+` y convierte con `-`. Sale 52 y 3, sin ningún error.' }
            }
          }
        ]
      }
    ]
  }
};
