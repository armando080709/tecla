// 1.1 Qué es programar
// Cómo se escribe una lección: ver CLAUDE.md, parte "Lecciones".

const VIDEO = {
  tipo: 'video',
  id: 'EfhiOIHTmJg',
  titulo: 'Video: qué es programar',
  nota: 'En español, 4 minutos.',
  canal: 'LearnFree en Español'
};

const LENGUAJES = {
  tipo: 'comparar',
  titulo: 'Para qué se usa cada uno',
  filas: [
    ['JavaScript', 'páginas web y apps'],
    ['Luau', 'juegos de Roblox'],
    ['GDScript', 'juegos hechos en Godot'],
    ['Python', 'datos, IA y tareas repetidas'],
    ['Java', 'apps de Android y programas grandes']
  ]
};

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Programar es dar instrucciones' },
          { tipo: 'texto', texto: 'Una computadora es rapidísima, pero no adivina. Hace justo lo que le escribes, una instrucción a la vez y en orden.' },
          { tipo: 'texto', texto: 'A esa lista de instrucciones se le llama **programa**. Escribirla es **programar**.' },
          {
            tipo: 'interactivo',
            cual: 'caminata',
            titulo: 'Haz tu primer programa: lleva a Esc hasta la tecla Enter',
            datos: { mapa: ['E...', '.#..', '..M.'], max: 8, obligatorio: true }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'El orden importa' },
          { tipo: 'texto', texto: 'Esc no busca el camino: sigue tu lista. Si cambias una instrucción de lugar, termina en otra parte.' },
          { tipo: 'texto', texto: 'Tú haces lo mismo todos los días. Para mandar una foto:' },
          { tipo: 'lista', numeros: true, puntos: ['Abres el chat.', 'Eliges la foto.', 'Tocas enviar.'] },
          { tipo: 'texto', texto: 'Si tocas enviar antes de elegir la foto, no se manda nada. Con los programas pasa igual.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Dónde termina Esc?',
            texto: 'Está en la esquina de arriba a la izquierda y sigue este programa:',
            codigo: 'derecha\nderecha\nabajo',
            opciones: ['Dos teclas a la derecha y una abajo', 'Una tecla a la derecha y dos abajo', 'En el mismo lugar donde empezó'],
            correcta: 0,
            pista: 'Pon el dedo en la pantalla y muévelo una vez por cada renglón.',
            bien: { titulo: 'Sí, ahí termina', texto: 'Dos veces derecha y una vez abajo. Seguiste el programa igual que lo haría la computadora.' },
            mal: { titulo: 'Son dos a la derecha y una abajo', texto: 'Cada renglón es un solo movimiento. Hay dos renglones que dicen derecha y uno que dice abajo.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Así se ve una instrucción de verdad' },
          { tipo: 'texto', texto: 'En esta etapa vas a escribir en **JavaScript**, el lenguaje de las páginas web. Esta instrucción muestra un mensaje:' },
          { tipo: 'ejemplo', codigo: 'console.log("Hola");', resultado: ['Hola'] },
          {
            tipo: 'lista',
            puntos: [
              '`console.log` quiere decir: muestra esto.',
              'Entre paréntesis va lo que se muestra.',
              'Las comillas avisan que es un texto.',
              'El punto y coma cierra la instrucción, como el punto al final de una frase.'
            ]
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Ahora tú: cambia el mensaje',
            texto: 'Toca la parte amarilla, borra Hola y escribe tu nombre. Luego toca Ejecutar.',
            archivo: 'hola.js',
            codigo: 'console.log("⟦Hola⟧");',
            revisa: ({ partes }) => (partes[0].trim() && partes[0].trim() !== 'Hola' ? true : 'Corrió bien, pero falta cambiar Hola por otra cosa.'),
            pista: 'Las comillas ya están puestas. Solo escribe lo que va adentro.',
            solucion: ['Me llamo Esc'],
            bien: { titulo: 'Ese ya es un programa tuyo', texto: 'Le diste una instrucción a la computadora y la siguió al pie de la letra.' },
            pide: 'Primero cambia el mensaje y toca Ejecutar.'
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Pon la cuenta en orden',
            texto: 'Tiene que salir 3, 2, 1 y al final ¡Despegue!',
            codigo: true,
            piezas: ['console.log(3);', 'console.log(2);', 'console.log(1);', 'console.log("¡Despegue!");'],
            pista: 'El primer renglón es el primero que se muestra.',
            bien: { titulo: 'Despegó bien', texto: 'Los renglones se siguen de arriba abajo, así que se muestran en ese orden.' },
            mal: { titulo: 'Así no sale la cuenta', texto: 'La computadora empieza por el renglón de arriba. Si quieres ver primero el 3, ese va hasta arriba.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Hay muchos lenguajes' },
          { tipo: 'texto', texto: 'Un lenguaje de programación es la forma de escribir las instrucciones. Las ideas son las mismas en todos: lo que aprendas aquí te sirve para los demás.' },
          LENGUAJES,
          { tipo: 'texto', texto: 'Ojo: Java y JavaScript se parecen en el nombre, pero son lenguajes distintos.' },
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Escribiste mal una instrucción. ¿Qué hace la computadora?',
            opciones: ['La corrige sola, porque entiende lo que querías', 'La sigue tal como está, o te marca un error', 'Se descompone'],
            correcta: 1,
            bien: { titulo: 'Exacto, no adivina', texto: 'Hace lo que dice, no lo que querías decir. Por eso equivocarse es normal: lees qué pasó, lo arreglas y vuelves a probar.' },
            mal: {
              0: { titulo: 'No la corrige', texto: 'La computadora no sabe qué querías. Sigue lo que escribiste o te marca un error para que tú lo arregles.' },
              2: { titulo: 'No le pasa nada', texto: 'Un error en tu programa no daña la computadora. Hace lo que escribiste o te marca un error, y tú lo arreglas.' }
            }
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
          { tipo: 'titulo', texto: 'Programar es dar instrucciones' },
          { tipo: 'texto', texto: 'Un **programa** es una lista de instrucciones que la computadora sigue en orden y al pie de la letra. No adivina lo que quisiste decir: si una instrucción está mal, la hace mal.' },
          {
            tipo: 'interactivo',
            cual: 'caminata',
            titulo: 'Lleva a Esc hasta la tecla Enter',
            datos: { mapa: ['..#M', '.#..', 'E...'], max: 8, obligatorio: true }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'interactivo',
            cual: 'caminata',
            titulo: 'Ahora arregla este programa',
            texto: 'Lo escribió otra persona y tiene un solo error. Ejecútalo, mira en qué instrucción falla y cámbiala.',
            datos: { mapa: ['E..#', '#...', '..#M'], max: 6, programa: ['derecha', 'derecha', 'abajo', 'abajo', 'abajo'], obligatorio: true }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Una instrucción de verdad' },
          { tipo: 'texto', texto: 'En JavaScript, `console.log` muestra lo que pongas entre paréntesis. Los textos van entre comillas. Los números y las cuentas, sin comillas.' },
          { tipo: 'ejemplo', codigo: 'console.log("Tengo", 18);\nconsole.log(9 + 9);', resultado: ['Tengo 18', '18'] },
          { tipo: 'texto', texto: 'Se sigue de arriba abajo, un renglón a la vez.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Ahora tú',
            texto: 'Haz que muestre tu nombre y, abajo, el resultado de 12 por 4. La cuenta la hace la computadora: por se escribe con `*`.',
            archivo: 'cuenta.js',
            codigo: 'console.log("⟦Hola⟧");\nconsole.log(⟦1 + 1⟧);',
            revisa: ({ lineas, partes }) => {
              if (!partes[0].trim() || partes[0].trim() === 'Hola') return 'Falta tu nombre en el primer renglón.';
              if (lineas[1] !== '48') return 'Falta la cuenta: tiene que salir 48 en el segundo renglón.';
              return partes[1].includes('*') ? true : 'El 48 sale, pero lo escribiste tú. Deja que la computadora haga la cuenta con `*`.';
            },
            pista: 'La cuenta va así, sin comillas: `12 * 4`',
            solucion: ['Me llamo Esc', '12 * 4'],
            bien: { titulo: 'Un programa de dos instrucciones', texto: 'Mostró el texto tal como lo escribiste y calculó la cuenta antes de mostrarla.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Hay muchos lenguajes' },
          { tipo: 'texto', texto: 'Cada uno tiene su forma de escribir las instrucciones, pero las ideas son las mismas. Java y JavaScript son lenguajes distintos, aunque el nombre se parezca.' },
          LENGUAJES,
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'console.log("5 + 5");\nconsole.log(5 + 5);',
            opciones: ['Primero 10 y luego 10', 'Primero 5 + 5 y luego 10', 'Dos veces 5 + 5'],
            correcta: 1,
            bien: { titulo: 'Las comillas hacen la diferencia', texto: 'Entre comillas es un texto y sale igual. Sin comillas, la computadora hace la suma y muestra 10.' },
            mal: {
              0: { titulo: 'El primero no se suma', texto: 'Está entre comillas, así que es un texto y sale igual: 5 + 5. Solo el segundo se calcula.' },
              2: { titulo: 'El segundo sí se suma', texto: 'No tiene comillas, así que la computadora hace la cuenta y muestra 10.' }
            }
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
          { tipo: 'titulo', texto: 'Programar es dar instrucciones' },
          { tipo: 'texto', texto: 'La computadora las sigue en orden y al pie de la letra. Aquí las escribes en JavaScript, el lenguaje de las páginas web, que no es lo mismo que Java.' },
          {
            tipo: 'interactivo',
            cual: 'caminata',
            titulo: 'Lleva a Esc hasta Enter. Solo caben 7 instrucciones',
            datos: { mapa: ['E.#..', '#...#', '..#..', '.#M..'], max: 7, obligatorio: true }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Escríbelo tú',
            texto: '`console.log()` muestra lo que le pongas adentro: textos entre comillas, cuentas sin comillas. Haz que salgan tres renglones: Tecla, el resultado de 7 por 8 hecho por la computadora, y Fin.',
            archivo: 'tres.js',
            codigo: '// Escribe aquí tu programa\n',
            revisa: ({ lineas, codigo }) => {
              if (lineas.join('|') !== 'Tecla|56|Fin') return `Tienen que salir tres renglones: Tecla, 56 y Fin. ${lineas.length ? `Salieron ${lineas.length}: ${lineas.join(', ')}.` : 'Todavía no sale nada.'}`;
              return /\*/.test(codigo.replace(/\/\/.*/g, '')) ? true : 'El 56 lo escribiste tú. Que lo calcule la computadora.';
            },
            pista: 'Son tres instrucciones, una por renglón. Por se escribe con `*`.',
            solucion: 'console.log("Tecla");\nconsole.log(7 * 8);\nconsole.log("Fin");',
            bien: { titulo: 'Lo escribiste desde cero', texto: 'Tres instrucciones, en orden, escritas por ti.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Este programa está roto',
            texto: 'Debe mostrar Uno, Dos y Tres. Tiene dos errores. Ejecútalo, lee el mensaje y arréglalo.',
            archivo: 'roto.js',
            codigo: 'console.log("Uno);\nconsole.log("Dos");\nConsole.log("Tres");',
            espera: ['Uno', 'Dos', 'Tres'],
            casi: 'Ya corre, pero tienen que salir Uno, Dos y Tres, en ese orden.',
            pista: 'Compara los tres renglones letra por letra. Las mayúsculas cuentan.',
            solucion: 'console.log("Uno");\nconsole.log("Dos");\nconsole.log("Tres");',
            bien: { titulo: 'Arreglado', texto: 'Faltaban unas comillas y `Console` llevaba mayúscula. Para la computadora, `Console` y `console` son cosas distintas.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'console.log("2" + "2");\nconsole.log(2 + 2);',
            opciones: ['4 y 4', '22 y 4', '2 + 2 y 4', 'Marca un error'],
            correcta: 1,
            bien: { titulo: 'Con textos, + pega', texto: 'Los dos primeros son textos y se pegan: 22. Los otros son números y se suman: 4.' },
            mal: {
              0: { titulo: 'El primero no suma', texto: 'Están entre comillas, así que son textos. Con textos, + los pega y sale 22.' },
              2: { titulo: 'El signo + sí hace algo', texto: 'El signo está fuera de las comillas, así que junta los dos textos y sale 22.' },
              3: { titulo: 'No marca error', texto: 'Con textos, + los pega. Es válido y muy útil: sale 22 y luego 4.' }
            }
          }
        ]
      }
    ]
  }
};
