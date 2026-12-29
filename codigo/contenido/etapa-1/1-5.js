// 1.5 Ciclos

const VIDEO = { tipo: 'video', id: 'Br4BRK8iYVs', titulo: 'Video: qué es el ciclo for', nota: 'En español, 4 minutos.', canal: 'CodingTube' };

const SUMA = {
  tipo: 'interactivo',
  cual: 'traza',
  titulo: 'Mira cómo se va juntando el total',
  datos: {
    codigo: 'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total = total + i;\n}\nconsole.log(total);',
    pasos: [
      { r: 1, cajas: { total: 0 }, dice: 'El total empieza en 0, fuera del ciclo.' },
      { r: 2, cajas: { i: 1 }, dice: 'Crea `i` con un 1. ¿1 es 3 o menos? Sí: entra.' },
      { r: 3, cajas: { total: 1 }, dice: 'Suma 0 más 1 y lo guarda.' },
      { r: 2, cajas: { i: 2 }, dice: '`i++` lo sube a 2. ¿2 es 3 o menos? Sí: otra vuelta.' },
      { r: 3, cajas: { total: 3 }, dice: 'Suma 1 más 2.' },
      { r: 2, cajas: { i: 3 }, dice: '`i` sube a 3. ¿3 es 3 o menos? Sí: otra vuelta.' },
      { r: 3, cajas: { total: 6 }, dice: 'Suma 3 más 3.' },
      { r: 2, cajas: { i: 4 }, dice: '`i` sube a 4. ¿4 es 3 o menos? No: el ciclo termina.' },
      { r: 5, cajas: { i: null }, sale: '6', dice: 'Sale 6, que es 1 + 2 + 3. `i` ya no existe: solo vivía dentro del ciclo.' }
    ]
  }
};

const del = (desde, hasta, paso = 1) => Array.from({ length: Math.floor((hasta - desde) / paso) + 1 }, (_, i) => String(desde + i * paso));
const ticToc = (hasta) => del(1, hasta).map((n) => (n % 15 === 0 ? 'TicToc' : n % 3 === 0 ? 'Tic' : n % 5 === 0 ? 'Toc' : n));
const escalera = (alto) => Array.from({ length: alto }, (_, i) => '#'.repeat(i + 1));

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Un ciclo repite por ti' },
          { tipo: 'texto', texto: 'Para mostrar del 1 al 5 podrías escribir cinco renglones. ¿Y del 1 al 1000? Con un **ciclo** lo escribes una vez y la computadora lo repite las veces que le digas.' },
          { tipo: 'ejemplo', codigo: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}', resultado: ['1', '2', '3', '4', '5'] },
          { tipo: 'texto', texto: 'Cada repetición se llama **vuelta**.' }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Las partes de un for' },
          {
            tipo: 'interactivo',
            cual: 'explora',
            titulo: 'Toca cada parte',
            datos: {
              codigo: 'for (⟦let i = 1⟧; ⟦i <= 5⟧; ⟦i++⟧) ⟦{⟧\n  ⟦console.log(i);⟧\n}',
              partes: [
                ['Dónde empieza', 'Crea `i`, que lleva la cuenta, y le guarda un 1. Se hace una sola vez, al principio.'],
                ['Hasta cuándo', 'Antes de cada vuelta pregunta si todavía se cumple. Cuando no, el ciclo termina.'],
                ['Cómo avanza', '`i++` le suma 1 a `i` al acabar cada vuelta. Es lo mismo que `i = i + 1`.'],
                ['Las llaves', 'Entre `{` y `}` va todo lo que se repite.'],
                ['Lo que se repite', 'Se hace una vez por vuelta, con el valor que tenga `i` en ese momento.']
              ]
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'interactivo', cual: 'vueltas', titulo: 'Cambia los números y mira a Esc', texto: 'Da un salto por vuelta y cae en la tecla que diga `i`.', datos: { desde: 1, hasta: 5, paso: 1 } }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Cuántas veces sale Hola?',
            codigo: 'for (let i = 1; i <= 4; i++) {\n  console.log("Hola");\n}',
            opciones: ['3 veces', '4 veces', '5 veces'],
            correcta: 1,
            pista: 'Anota cuánto vale `i` en cada vuelta: 1, 2...',
            bien: { titulo: 'Cuatro vueltas', texto: '`i` vale 1, 2, 3 y 4. Cuando llega a 5 ya no se cumple `i <= 4` y termina.' },
            mal: {
              0: { titulo: 'Con 4 también entra', texto: '`<=` acepta el 4. Las vueltas son con 1, 2, 3 y 4: sale 4 veces.' },
              2: { titulo: 'Con 5 ya no entra', texto: '`i` llega a 5, pero entonces ya no se cumple `i <= 4`. Las vueltas son con 1, 2, 3 y 4: sale 4 veces.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Cuenta del 1 al 10',
            texto: 'Cambia una sola cosa para que llegue hasta el 10.',
            archivo: 'cuenta.js',
            codigo: 'for (let i = 1; i <= ⟦5⟧; i++) {\n  console.log(i);\n}',
            espera: del(1, 10),
            casi: 'Tiene que salir del 1 al 10, uno en cada renglón.',
            pista: 'La parte amarilla dice hasta dónde llega.',
            solucion: ['10'],
            bien: { titulo: 'Diez vueltas con tres renglones', texto: 'Si pones 200, hace 200 vueltas. Escribir más no hizo falta.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Juntar mientras repites' },
          { tipo: 'texto', texto: 'Un ciclo también sirve para ir sumando. La variable donde se junta todo se crea **antes** del ciclo. Si la creas adentro, empieza de cero en cada vuelta.' },
          SUMA
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'La tabla del 7',
            texto: 'Falta la cuenta. Cambia la parte amarilla para que salga 7 x 1 = 7, luego 7 x 2 = 14, y así hasta el 10.',
            archivo: 'tabla.js',
            codigo: 'for (let i = 1; i <= 10; i++) {\n  console.log("7 x " + i + " = " + ⟦i⟧);\n}',
            espera: del(1, 10).map((i) => `7 x ${i} = ${7 * i}`),
            casi: 'La cuenta todavía no sale. El primer renglón tiene que ser 7 x 1 = 7 y el segundo, 7 x 2 = 14.',
            pista: 'Por se escribe `*`. ¿Por cuánto se multiplica `i`?',
            solucion: ['7 * i'],
            bien: { titulo: 'La tabla completa', texto: '`i` cambia en cada vuelta y la cuenta cambia con él. Cambia el 7 por otro número y tienes otra tabla.' }
          }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Cuenta regresiva',
            texto: 'Tiene que salir 3, 2, 1 y al final ¡Despegue! Con `i--` le quitas 1 en cada vuelta.',
            codigo: true,
            piezas: ['for (let i = 3; i >= 1; i--) {', '  console.log(i);', '}', 'console.log("¡Despegue!");'],
            pista: '¡Despegue! sale una sola vez, así que va fuera de las llaves.',
            bien: { titulo: '¡Despegue!', texto: 'Lo que se repite va entre las llaves. Lo que pasa una sola vez, después.' },
            mal: { titulo: 'Fíjate en las llaves', texto: 'El número se repite, así que va adentro. ¡Despegue! sale una vez, así que va después de cerrar la llave.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'while: mientras se cumpla' },
          { tipo: 'texto', texto: 'Usa `for` cuando sabes cuántas vueltas son. Cuando no lo sabes, usa `while`, que quiere decir "mientras".' },
          { tipo: 'ejemplo', codigo: 'let dinero = 50;\nwhile (dinero >= 15) {\n  dinero = dinero - 15;\n  console.log("Un taco. Quedan " + dinero);\n}', resultado: ['Un taco. Quedan 35', 'Un taco. Quedan 20', 'Un taco. Quedan 5'] },
          { tipo: 'texto', texto: 'Algo de adentro tiene que cambiar la condición. Si no, el ciclo nunca termina. Aquí no pasa nada: Tecla lo detiene y te avisa.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Este ciclo no termina nunca. ¿Qué le falta?',
            codigo: 'let vidas = 3;\nwhile (vidas > 0) {\n  console.log("Sigo jugando");\n}',
            opciones: ['Un `else`', 'Que `vidas` baje adentro', 'Que `vidas` empiece en 0'],
            correcta: 1,
            bien: { titulo: 'Nada cambia adentro', texto: '`vidas` siempre vale 3, así que la condición siempre se cumple. Con `vidas = vidas - 1` adentro, da tres vueltas y termina.' },
            mal: {
              0: { titulo: 'else es para if', texto: 'El problema es que `vidas` siempre vale 3 y la condición siempre se cumple. Adentro falta `vidas = vidas - 1`.' },
              2: { titulo: 'Así no daría ninguna vuelta', texto: 'Con 0 la condición no se cumple y ni empieza. Lo que falta es que `vidas` baje adentro, con `vidas = vidas - 1`.' }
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
          { tipo: 'titulo', texto: 'Repite sin copiar y pegar' },
          { tipo: 'texto', texto: 'Un `for` lleva tres cosas entre paréntesis: dónde empieza, hasta cuándo sigue y cómo avanza. Lo que está entre llaves se repite una vez por vuelta.' },
          { tipo: 'interactivo', cual: 'vueltas', titulo: 'Cambia los números y mira a Esc', datos: { desde: 2, hasta: 8, paso: 2 } }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Solo los pares',
            texto: 'Cambia lo necesario para que salga 2, 4, 6 y así hasta el 20.',
            archivo: 'pares.js',
            codigo: 'for (let i = ⟦1⟧; i <= ⟦10⟧; ⟦i++⟧) {\n  console.log(i);\n}',
            espera: del(2, 20, 2),
            casi: 'Tienen que salir los pares del 2 al 20.',
            pista: '`i++` suma 1. Para sumar 2 se escribe `i += 2`.',
            solucion: ['2', '20', 'i += 2'],
            bien: { titulo: 'De dos en dos', texto: 'Diez vueltas en vez de veinte. También se puede contar de uno en uno y saltarse los que no son pares.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Juntar mientras repites' },
          { tipo: 'texto', texto: 'Crea la variable del total antes del ciclo y cámbiala en cada vuelta. Si la creas adentro, empieza de cero cada vez.' },
          SUMA
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'La suma del 1 al 100',
            texto: 'Cuentan que a Gauss, el matemático, se la pusieron en la primaria para tenerlo quieto un rato. Hazla tú con un ciclo.',
            archivo: 'gauss.js',
            codigo: 'let total = 0;\n\n// Súmale los números del 1 al 100\n\nconsole.log(total);',
            revisa: ({ lineas, codigo }) => {
              if (lineas.length !== 1) return `Tiene que salir un solo renglón y salieron ${lineas.length}. Deja el \`console.log\` fuera del ciclo.`;
              if (lineas[0] !== '5050') return `Salió ${lineas[0]} y tiene que salir 5050.`;
              return /\b(for|while)\b/.test(codigo.replace(/\/\/.*/g, '')) ? true : 'El 5050 está bien, pero aquí queremos que lo junte un ciclo.';
            },
            pista: 'Es igual que el ejemplo de arriba, pero llega hasta 100.',
            solucion: 'let total = 0;\n\nfor (let i = 1; i <= 100; i++) {\n  total = total + i;\n}\n\nconsole.log(total);',
            bien: { titulo: '5050, como Gauss', texto: 'Dicen que él usó un truco: juntó 1 con 100, 2 con 99 y así, 50 parejas que suman 101. Tu ciclo sumó los cien números en menos de un parpadeo.' }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'while: cuando no sabes cuántas' },
          { tipo: 'texto', texto: '`while` repite mientras se cumpla la condición. Algo de adentro tiene que cambiarla. Si no, nunca termina.' },
          { tipo: 'ejemplo', codigo: 'let dinero = 50;\nlet tacos = 0;\nwhile (dinero >= 15) {\n  dinero = dinero - 15;\n  tacos = tacos + 1;\n}\nconsole.log(tacos, "tacos y sobran", dinero);', resultado: ['3 tacos y sobran 5'] },
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Qué hace este programa?',
            codigo: 'let i = 1;\nwhile (i <= 3) {\n  console.log(i);\n}',
            opciones: ['Muestra 1, 2 y 3', 'Muestra 1 sin parar', 'No muestra nada'],
            correcta: 1,
            bien: { titulo: 'Nunca termina', texto: 'Nadie cambia `i`, así que siempre vale 1 y la condición siempre se cumple. Falta `i++` adentro.' },
            mal: {
              0: { titulo: 'i no sube sola', texto: 'En un `for` la sube la tercera parte. En un `while` lo tienes que escribir tú. Como falta, `i` siempre vale 1 y no para.' },
              2: { titulo: 'Sí entra', texto: '1 es menor que 3, así que entra. Pero nadie cambia `i`, y por eso muestra 1 sin parar.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Los múltiplos de 5',
            texto: 'Del 1 al 20, muestra solo 5, 10, 15 y 20. `i % 5` es lo que sobra al dividir entre 5: si sobra 0, es múltiplo.',
            codigo: true,
            piezas: ['for (let i = 1; i <= 20; i++) {', '  if (i % 5 === 0) {', '    console.log(i);', '  }', '}'],
            pista: 'La pregunta se hace en cada vuelta, así que va dentro del ciclo.',
            bien: { titulo: 'Un if dentro de un for', texto: 'Da 20 vueltas, pregunta en cada una y solo muestra 4. Esta combinación la vas a usar muchísimo.' },
            mal: { titulo: 'Una cosa va dentro de la otra', texto: 'El `for` va afuera. En cada vuelta pregunta el `if`, y solo si se cumple muestra el número.' }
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
          { tipo: 'titulo', texto: 'Ciclos' },
          { tipo: 'texto', texto: '`for` cuando sabes cuántas vueltas son; `while` cuando depende de lo que pase. `break` sale del ciclo y `continue` se salta a la siguiente vuelta.' },
          { tipo: 'ejemplo', codigo: 'for (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) continue;\n  if (i > 7) break;\n  console.log(i);\n}', resultado: ['1', '3', '5', '7'] },
          { tipo: 'texto', texto: 'Un ciclo puede ir dentro de otro. Por cada vuelta del de afuera, el de adentro da todas las suyas.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Tic Toc',
            texto: 'Cuenta del 1 hasta `hasta`. En los múltiplos de 3 muestra Tic en vez del número; en los de 5, Toc; y en los que son de los dos, TicToc. Es una pregunta clásica en entrevistas de trabajo.',
            archivo: 'tictoc.js',
            codigo: 'const hasta = 15;\n\n// Escribe aquí\n',
            espera: ticToc(15),
            casi: 'Tienen que salir 15 renglones: 1, 2, Tic, 4, Toc, Tic y así, hasta terminar en TicToc.',
            casos: [{ con: { hasta: 5 }, sale: ticToc(5) }, { con: { hasta: 31 }, sale: ticToc(31) }],
            pista: 'Pregunta primero por el caso más difícil de cumplir: el que es múltiplo de los dos.',
            solucion: 'const hasta = 15;\n\nfor (let i = 1; i <= hasta; i++) {\n  if (i % 15 === 0) {\n    console.log("TicToc");\n  } else if (i % 3 === 0) {\n    console.log("Tic");\n  } else if (i % 5 === 0) {\n    console.log("Toc");\n  } else {\n    console.log(i);\n  }\n}',
            bien: { titulo: 'Pasaste la entrevista', texto: 'El orden de las condiciones era la trampa: si preguntas primero por 3, el 15 sale como Tic.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Una escalera',
            texto: 'Dibuja una escalera de `#` con tantos renglones como diga `alto`: uno en el primero, dos en el segundo y así.',
            archivo: 'escalera.js',
            codigo: 'const alto = 4;\n\n// Escribe aquí\n',
            espera: escalera(4),
            casi: 'Con alto 4 tienen que salir cuatro renglones: #, ##, ### y ####.',
            casos: [{ con: { alto: 2 }, sale: escalera(2) }, { con: { alto: 7 }, sale: escalera(7) }],
            pista: 'Guarda el renglón en una variable de texto y pégale un `#` en cada vuelta.',
            solucion: 'const alto = 4;\n\nlet renglon = "";\nfor (let i = 1; i <= alto; i++) {\n  renglon = renglon + "#";\n  console.log(renglon);\n}',
            bien: { titulo: 'Quedó pareja', texto: 'Juntar textos funciona igual que juntar números. También se puede con dos ciclos, uno dentro del otro.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Dobla una hoja',
            texto: 'Una hoja mide 0.1 milímetros de grueso y cada doblez la hace el doble de gruesa. ¿Cuántos dobleces hacen falta para que pase de `meta` milímetros? Muestra solo el número.',
            archivo: 'hoja.js',
            codigo: 'const meta = 1000;\n\n// Escribe aquí\n',
            espera: '14',
            casi: 'Para pasar de 1000 milímetros se necesitan 14 dobleces.',
            casos: [{ con: { meta: 100 }, sale: ['10'] }, { con: { meta: 1 }, sale: ['4'] }],
            pista: 'No sabes cuántas vueltas son: va un `while`. Lleva dos variables, el grueso y los dobleces.',
            solucion: 'const meta = 1000;\n\nlet grueso = 0.1;\nlet dobleces = 0;\nwhile (grueso <= meta) {\n  grueso = grueso * 2;\n  dobleces++;\n}\nconsole.log(dobleces);',
            bien: { titulo: 'Un metro con 14 dobleces', texto: 'Doblar crece rapidísimo: con 42 dobleces llegarías a la Luna. En la vida real casi nadie pasa de 7.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Cuántos renglones muestra?',
            codigo: 'for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= i; j++) {\n    console.log(i, j);\n  }\n}',
            opciones: ['3', '6', '9', '12'],
            correcta: 1,
            bien: { titulo: 'Seis', texto: 'El de adentro da 1 vuelta, luego 2 y luego 3, porque llega hasta `i`. En total, 6.' },
            mal: {
              0: { titulo: 'Eso es solo el de afuera', texto: 'Por cada vuelta del de afuera, el de adentro da hasta `i` vueltas: 1 + 2 + 3. Son 6.' },
              2: { titulo: 'Sería 9 si llegara a 3', texto: 'El de adentro no llega siempre a 3, llega hasta `i`: da 1, luego 2 y luego 3 vueltas. Son 6.' },
              3: { titulo: 'Son menos', texto: 'El de adentro da 1 vuelta, luego 2 y luego 3, porque llega hasta `i`. En total son 6.' }
            }
          }
        ]
      }
    ]
  }
};
