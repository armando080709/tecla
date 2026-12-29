// 1.4 Condiciones

const VIDEO = { tipo: 'video', id: 'eA5rgS686xk', titulo: 'Video: qué es un if', nota: 'En español, 6 minutos.', canal: 'Profe Luis' };

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Con if, tu programa decide' },
          { tipo: 'texto', texto: 'Tú decides así todos los días: **si** llueve, llevas paraguas; **si no**, lo dejas. En JavaScript, "si" se escribe `if` y "si no" se escribe `else`.' },
          {
            tipo: 'interactivo',
            cual: 'camino',
            titulo: 'El número secreto es 7. Toca otros y mira qué camino toma',
            datos: { valor: 7, signo: '===', inicio: 5, si: '¡Le atinaste!', no: 'Casi, otra vez' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Así se escribe' },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Toca cada parte',
            datos: {
              codigo: '⟦if⟧ (⟦vidas === 0⟧) ⟦{⟧\n  ⟦console.log("Fin del juego");⟧\n}',
              partes: [
                ['if', 'Quiere decir "si". Va siempre en minúsculas.'],
                ['La condición', 'Es una pregunta y va entre paréntesis. La respuesta solo puede ser sí o no.'],
                ['Las llaves', 'Entre `{` y `}` va lo que se hace cuando la respuesta es sí.'],
                ['Lo que pasa', 'Se hace solo si la condición se cumple. Si no, la computadora se lo salta y sigue abajo.']
              ]
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          {
            tipo: 'comparar',
            titulo: 'Lo que puedes preguntar',
            filas: [['vidas === 3', '¿es igual a 3?'], ['vidas !== 3', '¿es distinto de 3?'], ['vidas < 3', '¿es menor que 3?'], ['vidas > 3', '¿es mayor que 3?'], ['vidas <= 3', '¿es 3 o menos?'], ['vidas >= 3', '¿es 3 o más?']]
          },
          { tipo: 'texto', texto: 'Ojo: un solo `=` guarda un valor. Para preguntar si son iguales van tres: `===`.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'La variable vidas vale 3. ¿Cuál condición se cumple?',
            opciones: ['`vidas > 3`', '`vidas >= 3`', '`vidas < 3`'],
            correcta: 1,
            pista: 'Cambia la palabra vidas por un 3 y léela en voz alta.',
            bien: { titulo: 'Tres es "3 o más"', texto: '`>=` se cumple si es mayor o también si es igual. Como `vidas` vale justo 3, entra.' },
            mal: {
              0: { titulo: '3 no es mayor que 3', texto: 'Son iguales, así que con `>` no se cumple. Con `>=`, que acepta mayor o igual, sí.' },
              2: { titulo: '3 no es menor que 3', texto: 'Son iguales, así que con `<` no se cumple. Con `>=`, que acepta mayor o igual, sí.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Solo toma un camino' },
          {
            tipo: 'interactivo',
            cual: 'traza',
            titulo: 'Fíjate en qué renglones se salta',
            datos: {
              codigo: 'let edad = 16;\n\nif (edad >= 18) {\n  console.log("Puedes entrar");\n} else {\n  console.log("Todavía no");\n}\n\nconsole.log("Fin");',
              obligatorio: true,
              pasos: [
                { r: 1, cajas: { edad: 16 }, dice: 'Guarda la edad.' },
                { r: 3, dice: '¿16 es 18 o más? No. Se salta todo lo que está en las primeras llaves.' },
                { r: 5, dice: 'Como no se cumplió, entra al `else`.' },
                { r: 6, sale: 'Todavía no', dice: 'Este es el camino que tomó.' },
                { r: 9, sale: 'Fin', dice: 'Este renglón está fuera de las llaves, así que corre siempre, con cualquier edad.' }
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
            titulo: 'Haz que tome el otro camino',
            texto: 'Cambia la edad para que salga Puedes entrar.',
            archivo: 'entrada.js',
            codigo: 'let edad = ⟦16⟧;\n\nif (edad >= 18) {\n  console.log("Puedes entrar");\n} else {\n  console.log("Todavía no");\n}',
            espera: 'Puedes entrar',
            casi: 'Tomó el camino del `else`. ¿Qué edad hace falta para que se cumpla la condición?',
            pista: 'La condición pide 18 o más.',
            solucion: ['18'],
            bien: { titulo: 'Se cumplió', texto: 'Con esa edad la condición es cierta: entró al `if` y se saltó el `else`. Prueba ahora con 17 y con 18.' }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'hueco',
            titulo: 'Quien junte 100 monedas o más gana una vida',
            codigo: 'if (monedas ⬚ 100) {\n  vidas = vidas + 1;\n}',
            opciones: [['>=', 'mayor o igual'], ['<', 'menor que'], ['===', 'igual a']],
            correcta: 0,
            bien: { titulo: 'Sí, mayor o igual', texto: 'Con 100 gana, y con 250 también.' },
            mal: {
              1: { titulo: 'Así es al revés', texto: 'Con menor que le das la vida a quien tiene menos de 100. Va `>=`: 100 o más.' },
              2: { titulo: 'Solo con 100 exactas', texto: 'Si alguien junta 120 no ganaría nada. Va `>=`, que acepta 100 o más.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Avisa que queda poca batería',
            texto: 'Con menos de 20 tiene que salir: Conecta tu teléfono. Con 20 o más, Todo bien. Cambia el signo y el mensaje.',
            archivo: 'bateria.js',
            codigo: 'let bateria = 15;\n\nif (bateria ⟦===⟧ 20) {\n  console.log("⟦Escribe aquí⟧");\n} else {\n  console.log("Todo bien");\n}',
            espera: 'Conecta tu teléfono',
            casi: 'Con 15 de batería tiene que salir Conecta tu teléfono.',
            casos: [{ con: { bateria: 5 }, sale: ['Conecta tu teléfono'] }, { con: { bateria: 20 }, sale: ['Todo bien'] }, { con: { bateria: 80 }, sale: ['Todo bien'] }],
            pista: '15 es menor que 20. Revisa también que el mensaje esté escrito igual.',
            solucion: ['<', 'Conecta tu teléfono'],
            bien: { titulo: 'Avisa cuando debe', texto: 'Lo probé con 5, con 20 y con 80. Solo avisa cuando de verdad queda poca.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Arma el programa completo',
            texto: 'Si no quedan vidas, sale Fin del juego. Si quedan, sale Sigue jugando.',
            codigo: true,
            piezas: ['if (vidas === 0) {', '  console.log("Fin del juego");', '} else {', '  console.log("Sigue jugando");', '}'],
            pista: 'Empieza con la pregunta. Justo después va lo que pasa si se cumple.',
            bien: { titulo: 'Quedó completo', texto: 'La condición, lo que pasa si se cumple, `else` y lo que pasa si no. La última llave cierra todo.' },
            mal: { titulo: 'El orden es otro', texto: 'Primero la condición y lo que pasa si se cumple. Después `else` y lo que pasa si no. La última llave cierra todo.' }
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
          { tipo: 'titulo', texto: 'Con if, tu programa decide' },
          { tipo: 'texto', texto: 'Hasta ahora tu programa corría de arriba abajo sin preguntar nada. Con if le pones una condición: si se cumple, hace una cosa. Si no, pasa al else y hace otra.' },
          {
            tipo: 'interactivo',
            cual: 'camino',
            titulo: 'Toca un número y mira qué camino toma',
            datos: { valor: 7, signo: '===', inicio: 5, si: '¡Le atinaste!', no: 'Casi, otra vez' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'comparar', titulo: 'No confundas = con ===', filas: [['intento = 5', 'guarda un 5 en intento'], ['intento === 5', 'pregunta si intento vale 5']] },
          { tipo: 'comparar', titulo: 'También puedes comparar tamaños', filas: [['intento < 7', 'pregunta si es menor que 7'], ['intento > 7', 'pregunta si es mayor que 7']] }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Ahora tú',
            texto: 'Cambia el valor de intento para que salga ¡Le atinaste!',
            archivo: 'adivina.js',
            codigo: 'let secreto = 7;\nlet intento = ⟦5⟧;\n\nif (intento === secreto) {\n  console.log("¡Le atinaste!");\n} else {\n  console.log("Casi, otra vez");\n}',
            espera: '¡Le atinaste!',
            casi: 'Tomó el camino del else. ¿Cuánto vale `secreto`?',
            pista: 'La condición se cumple cuando `intento` y `secreto` valen lo mismo.',
            solucion: ['7'],
            bien: { titulo: 'La condición se cumplió', texto: 'Ahora `intento` y `secreto` valen lo mismo, así que el programa entró al if y se saltó el else.' },
            pide: 'Primero haz que salga ¡Le atinaste!'
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'hueco',
            titulo: '¿Qué va en el hueco?',
            texto: 'Intento vale 5 y secreto vale 7. Quieres avisar que el secreto es más grande.',
            codigo: 'if (intento ⬚ secreto) {\n  console.log("Es más grande");\n}',
            opciones: [['<', 'menor que'], ['>', 'mayor que'], ['===', 'igual a']],
            correcta: 0,
            bien: { titulo: 'Sí, es menor que', texto: '5 es más chico que 7, así que la condición se cumple y sale el aviso.' },
            mal: {
              1: { titulo: 'No es mayor que, es menor que', texto: '5 es más chico que 7, así que con menor que la condición se cumple y sale el aviso. Con mayor que preguntas si 5 es más grande que 7, y eso es falso.' },
              2: { titulo: 'No es igual a, es menor que', texto: '5 y 7 no son iguales, así que la condición no se cumple y el aviso no sale. Con menor que sí: 5 es más chico que 7.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Arma un programa completo',
            texto: 'Si edad es 18 o más, sale Puedes votar. Si no, sale Todavía no. El signo `>=` quiere decir mayor o igual.',
            codigo: true,
            piezas: ['if (edad >= 18) {', '  console.log("Puedes votar");', '} else {', '  console.log("Todavía no");', '}'],
            pista: 'Empieza con la pregunta. Lo que va justo después es lo que pasa si se cumple.',
            bien: { titulo: 'Quedó completo', texto: 'Primero la condición y, entre llaves, lo que pasa si se cumple. Después de else, lo que pasa si no.' },
            mal: { titulo: 'El orden es otro', texto: 'Primero va la condición y lo que pasa si se cumple. Después else y lo que pasa si no. La última llave cierra todo.' }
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
          { tipo: 'titulo', texto: 'Condiciones' },
          { tipo: 'texto', texto: 'Con `else if` revisas varias en orden. Entra en la primera que se cumple y se salta las demás, así que el orden importa.' },
          { tipo: 'ejemplo', codigo: 'const hora = 14;\n\nif (hora < 12) {\n  console.log("Buenos días");\n} else if (hora < 19) {\n  console.log("Buenas tardes");\n} else {\n  console.log("Buenas noches");\n}', resultado: ['Buenas tardes'] },
          { tipo: 'comparar', titulo: 'Juntar condiciones', filas: [['a > 0 && a < 10', 'se tienen que cumplir las dos'], ['a < 0 || a > 10', 'basta con que se cumpla una'], ['!(a === 5)', 'le da la vuelta: lo contrario']] }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué muestra este programa?',
            codigo: 'const a = 5;\n\nif (a > 3 && a < 5) {\n  console.log("uno");\n} else if (a > 3 || a === 0) {\n  console.log("dos");\n} else {\n  console.log("tres");\n}',
            opciones: ['uno', 'dos', 'tres', 'dos y tres'],
            correcta: 1,
            bien: { titulo: 'Sale dos', texto: 'La primera pide las dos cosas y 5 no es menor que 5. La segunda pide solo una, y 5 sí es mayor que 3.' },
            mal: {
              0: { titulo: 'La primera no se cumple', texto: 'Con `&&` se tienen que cumplir las dos, y 5 no es menor que 5. Pasa a la segunda, que sí se cumple: sale dos.' },
              2: { titulo: 'No llega al else', texto: 'La segunda condición se cumple, porque 5 es mayor que 3 y con `||` basta una. Sale dos y se salta el `else`.' },
              3: { titulo: 'Solo entra en una', texto: 'En cuanto una se cumple, se salta las demás. Sale dos.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Cobra la entrada',
            texto: 'Los menores de 12 pagan 40. De 12 a 59, 80. De 60 en adelante, 50. Muestra solo el número.',
            archivo: 'taquilla.js',
            codigo: 'const edad = 15;\n\n// Escribe aquí\n',
            espera: '80',
            casi: 'Con 15 años tiene que salir 80.',
            casos: [{ con: { edad: 11 }, sale: ['40'] }, { con: { edad: 12 }, sale: ['80'] }, { con: { edad: 59 }, sale: ['80'] }, { con: { edad: 60 }, sale: ['50'] }],
            pista: 'Empieza por los menores de 12. Si no entró ahí, en el `else if` ya sabes que tiene 12 o más.',
            solucion: 'const edad = 15;\n\nif (edad < 12) {\n  console.log(40);\n} else if (edad < 60) {\n  console.log(80);\n} else {\n  console.log(50);\n}',
            bien: { titulo: 'Nadie paga de más', texto: 'La probé justo en las orillas: 11, 12, 59 y 60. Ahí es donde casi siempre se esconden los errores.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Siempre dice Ganaste',
            texto: 'Con 30 puntos debería decir Sigue jugando, pero dice Ganaste. No marca ningún error. Encuéntralo.',
            archivo: 'gana.js',
            codigo: 'let puntos = 30;\n\nif (puntos = 100) {\n  console.log("Ganaste");\n} else {\n  console.log("Sigue jugando");\n}',
            espera: 'Sigue jugando',
            casi: 'Sigue diciendo Ganaste. Lee la condición signo por signo.',
            casos: [{ con: { puntos: 100 }, sale: ['Ganaste'] }, { con: { puntos: 99 }, sale: ['Sigue jugando'] }],
            pista: 'Dentro de los paréntesis debería haber una pregunta. ¿La hay?',
            solucion: 'let puntos = 30;\n\nif (puntos === 100) {\n  console.log("Ganaste");\n} else {\n  console.log("Sigue jugando");\n}',
            bien: { titulo: 'Faltaba preguntar', texto: 'Con un solo `=` guardaba un 100 en `puntos`, y un 100 cuenta como sí. Es de los errores más comunes, también en gente con experiencia.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Piedra, papel o tijera',
            texto: 'Compara `yo` con `rival` y muestra Gano, Pierdo o Empate. Voy a probar las nueve combinaciones.',
            archivo: 'piedra.js',
            codigo: 'const yo = "papel";\nconst rival = "piedra";\n\n// Escribe aquí\n',
            espera: 'Gano',
            casi: 'Papel le gana a piedra, así que tiene que salir Gano.',
            casos: [
              { con: { yo: 'piedra', rival: 'piedra' }, sale: ['Empate'] }, { con: { yo: 'papel', rival: 'papel' }, sale: ['Empate'] }, { con: { yo: 'tijera', rival: 'tijera' }, sale: ['Empate'] },
              { con: { yo: 'piedra', rival: 'tijera' }, sale: ['Gano'] }, { con: { yo: 'tijera', rival: 'papel' }, sale: ['Gano'] },
              { con: { yo: 'piedra', rival: 'papel' }, sale: ['Pierdo'] }, { con: { yo: 'papel', rival: 'tijera' }, sale: ['Pierdo'] }, { con: { yo: 'tijera', rival: 'piedra' }, sale: ['Pierdo'] }
            ],
            pista: 'Quita primero el empate. Después solo hay tres formas de ganar, y las puedes juntar con `||`.',
            solucion: 'const yo = "papel";\nconst rival = "piedra";\n\nif (yo === rival) {\n  console.log("Empate");\n} else if (\n  (yo === "piedra" && rival === "tijera") ||\n  (yo === "papel" && rival === "piedra") ||\n  (yo === "tijera" && rival === "papel")\n) {\n  console.log("Gano");\n} else {\n  console.log("Pierdo");\n}',
            bien: { titulo: 'Las nueve salen bien', texto: 'Quitar primero el caso fácil deja menos cosas que pensar. Ese orden sirve en casi cualquier programa.' }
          }
        ]
      }
    ]
  }
};
