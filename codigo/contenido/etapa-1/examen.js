// Examen de Bases: dos preguntas por tema en cada nivel. La app elige 10, con al menos una de cada tema.
// Son iguales que las de las lecciones, pero sin pista. En las de código, "porque" se dice al ver cómo era.

const sinNotas = (codigo) => codigo.replace(/\/\/.*/g, '');

export default {
  facil: [
    {
      tema: '1.1', tipo: 'opciones',
      titulo: '¿Qué sale primero?',
      codigo: 'console.log("Adiós");\nconsole.log("Hola");',
      opciones: ['Hola', 'Adiós', 'Los dos al mismo tiempo'],
      correcta: 1,
      bien: { titulo: 'De arriba abajo', texto: 'Primero corre el renglón de arriba, aunque el orden suene raro. La computadora no adivina qué querías.' },
      mal: { titulo: 'Sale Adiós', texto: 'Los renglones corren de arriba abajo, uno a la vez. Como Adiós está primero, sale primero.' }
    },
    {
      tema: '1.1', tipo: 'opciones',
      titulo: 'Java y JavaScript son...',
      opciones: ['El mismo lenguaje con dos nombres', 'Dos lenguajes distintos', 'Dos programas para escribir código'],
      correcta: 1,
      bien: { titulo: 'Solo se parecen en el nombre', texto: 'JavaScript se usa en páginas web y apps. Java, en apps de Android y programas grandes.' },
      mal: { titulo: 'Son dos lenguajes distintos', texto: 'El nombre engaña. JavaScript se usa en páginas web y apps, y Java en apps de Android y programas grandes.' }
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: 'Quieres ejecutar tu archivo `hola.js`. ¿Qué escribes en la terminal?',
      opciones: ['`node hola.js`', '`hola.js`', '`guardar hola.js`'],
      correcta: 0,
      bien: { titulo: 'node lo ejecuta', texto: 'Primero dices quién lo va a ejecutar y luego cuál archivo.' },
      mal: {
        1: { titulo: 'Falta decir quién lo ejecuta', texto: 'Node.js es el que ejecuta JavaScript en tu computadora. Va `node hola.js`.' },
        2: { titulo: 'Guardar se hace con Ctrl + S', texto: 'En la terminal se ejecuta, con `node hola.js`.' }
      }
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: 'La pestaña de tu archivo tiene un punto. ¿Qué quiere decir?',
      opciones: ['Que tiene un error', 'Que falta guardar', 'Que el programa está corriendo'],
      correcta: 1,
      bien: { titulo: 'Falta Ctrl + S', texto: 'Si ejecutas así, corre la versión vieja, porque Node.js lee el archivo guardado.' },
      mal: { titulo: 'Quiere decir que falta guardar', texto: 'Cambiaste algo y todavía no lo guardas. Con Ctrl + S el punto desaparece.' }
    },
    {
      tema: '1.3', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let vidas = 5;\nvidas = vidas - 2;\nconsole.log(vidas);',
      opciones: ['5', '3', '2'],
      correcta: 1,
      bien: { titulo: 'Quedan 3', texto: 'Tomó lo que había, le quitó 2 y guardó el resultado en la misma variable.' },
      mal: {
        0: { titulo: 'El 5 ya cambió', texto: 'El segundo renglón le quita 2 y guarda el resultado. Cuando se muestra, vale 3.' },
        2: { titulo: 'El 2 es lo que se quita', texto: 'A 5 se le quitan 2 y se guarda lo que queda: 3.' }
      }
    },
    {
      tema: '1.3', tipo: 'codigo',
      titulo: 'Haz que salga: Tengo 3 gatos',
      texto: 'Cambia las dos partes amarillas. El número tiene que salir de la variable.',
      archivo: 'gatos.js',
      codigo: 'let gatos = ⟦1⟧;\nconsole.log("Tengo " + ⟦"gatos"⟧ + " gatos");',
      espera: 'Tengo 3 gatos',
      casi: 'Tiene que salir Tengo 3 gatos.',
      casos: [{ con: { gatos: 7 }, sale: ['Tengo 7 gatos'] }],
      solucion: ['3', 'gatos'],
      bien: { titulo: 'Sin comillas es la variable', texto: 'Con comillas sale la palabra gatos. Sin comillas sale lo que guarda.' },
      porque: 'Entre comillas, `"gatos"` es una palabra. Sin comillas es la variable, y sale lo que guarda.'
    },
    {
      tema: '1.4', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let edad = 15;\n\nif (edad >= 18) {\n  console.log("Adelante");\n} else {\n  console.log("Espera");\n}',
      opciones: ['Adelante', 'Espera', 'Adelante y Espera'],
      correcta: 1,
      bien: { titulo: 'Tomó el camino del else', texto: '15 no es 18 o más, así que se saltó el `if` y entró al `else`.' },
      mal: {
        0: { titulo: 'La condición no se cumple', texto: '15 no es 18 o más. Se salta el `if` y entra al `else`: sale Espera.' },
        2: { titulo: 'Solo toma un camino', texto: 'O entra al `if` o entra al `else`, nunca a los dos. Con 15 sale Espera.' }
      }
    },
    {
      tema: '1.4', tipo: 'hueco',
      titulo: 'Cuando queden 3 vidas o menos tiene que salir un aviso',
      codigo: 'if (vidas ⬚ 3) {\n  console.log("¡Cuidado!");\n}',
      opciones: [['<=', 'menor o igual'], ['>=', 'mayor o igual'], ['===', 'igual a']],
      correcta: 0,
      bien: { titulo: 'Menor o igual', texto: 'Avisa con 3, con 2, con 1 y con 0.' },
      mal: {
        1: { titulo: 'Así avisa al revés', texto: '`>=` se cumple con 3 o más: avisaría cuando tienes muchas. Va `<=`.' },
        2: { titulo: 'Solo avisa con 3', texto: 'Con 2 o con 1 ya no saldría nada. Va `<=`, que acepta 3 o menos.' }
      }
    },
    {
      tema: '1.5', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}',
      opciones: ['1, 2 y 3', 'Tres veces el 1', 'Solo el 3'],
      correcta: 0,
      bien: { titulo: 'Un número por vuelta', texto: '`i` empieza en 1 y sube 1 en cada vuelta, hasta llegar a 3.' },
      mal: {
        1: { titulo: 'i va cambiando', texto: '`i++` le suma 1 al acabar cada vuelta. Por eso sale 1, luego 2 y luego 3.' },
        2: { titulo: 'Muestra en cada vuelta', texto: 'El `console.log` está dentro de las llaves, así que corre las tres veces: 1, 2 y 3.' }
      }
    },
    {
      tema: '1.5', tipo: 'codigo',
      titulo: 'Da cuatro vueltas',
      texto: 'Tiene que salir Vuelta 1, Vuelta 2, Vuelta 3 y Vuelta 4.',
      archivo: 'vueltas.js',
      codigo: 'for (let i = 1; i <= ⟦2⟧; i++) {\n  console.log("Vuelta " + ⟦1⟧);\n}',
      espera: ['Vuelta 1', 'Vuelta 2', 'Vuelta 3', 'Vuelta 4'],
      casi: 'Tienen que salir cuatro renglones, cada uno con su número de vuelta.',
      solucion: ['4', 'i'],
      bien: { titulo: 'Cuatro vueltas', texto: 'La primera parte dice hasta dónde llega. En la segunda, `i` cambia solo en cada vuelta.' },
      porque: 'Para que el número cambie solo, se usa `i`, que lleva la cuenta de las vueltas.'
    },
    {
      tema: '1.6', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'function saludar(nombre) {\n  console.log("Hola, " + nombre);\n}\n\nsaludar("Ana");',
      opciones: ['Hola, nombre', 'Hola, Ana', 'Nada'],
      correcta: 1,
      bien: { titulo: 'nombre vale Ana', texto: 'Lo que mandas entre paréntesis al llamarla es lo que la función recibe en `nombre`.' },
      mal: {
        0: { titulo: 'nombre no tiene comillas', texto: 'Es una variable, y vale lo que le mandaste: Ana. Sale Hola, Ana.' },
        2: { titulo: 'Sí la llamaron', texto: 'El último renglón la llama y le manda "Ana". Sale Hola, Ana.' }
      }
    },
    {
      tema: '1.6', tipo: 'codigo',
      titulo: 'El triple',
      texto: 'Completa la función para que regrese el número multiplicado por 3.',
      archivo: 'triple.js',
      codigo: 'function triple(numero) {\n  return ⟦numero⟧;\n}\n\nconsole.log(triple(4));',
      espera: '12',
      casi: 'El triple de 4 es 12.',
      casos: [{ llama: 'triple(10)', da: 30 }, { llama: 'triple(0)', da: 0 }],
      solucion: ['numero * 3'],
      bien: { titulo: 'Sirve para cualquier número', texto: 'La probé también con 10 y con 0.' },
      porque: '`return` entrega lo que va después. Ahí va la cuenta, con el dato que recibió: `numero * 3`.'
    },
    {
      tema: '1.7', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let frutas = ["mango", "uva", "fresa"];\nconsole.log(frutas[2]);',
      opciones: ['mango', 'uva', 'fresa'],
      correcta: 2,
      bien: { titulo: 'El lugar 2 es el tercero', texto: 'mango está en el 0, uva en el 1 y fresa en el 2.' },
      mal: { titulo: 'Se cuenta desde el 0', texto: 'mango está en el 0, uva en el 1 y fresa en el 2. Sale fresa.' }
    },
    {
      tema: '1.7', tipo: 'opciones',
      titulo: '¿Cuál agrega "Damas" al final de la lista `juegos`?',
      opciones: ['`juegos.push("Damas")`', '`juegos.length("Damas")`', '`juegos[0] = "Damas"`'],
      correcta: 0,
      bien: { titulo: 'push agrega al final', texto: 'La lista crece y los demás se quedan en su lugar.' },
      mal: {
        1: { titulo: 'length solo cuenta', texto: 'Dice cuántos hay y no agrega nada. Para agregar va `push`.' },
        2: { titulo: 'Eso cambia el primero', texto: 'Pone "Damas" en el lugar 0 y borra el que estaba. Para agregar al final va `push`.' }
      }
    },
    {
      tema: '1.8', tipo: 'opciones',
      titulo: '¿Por qué marca un error?',
      codigo: 'let monedas = 5;\nconsole.log(moneda);',
      opciones: ['Porque `moneda` no existe', 'Porque falta un `if`', 'Porque 5 no lleva comillas'],
      correcta: 0,
      bien: { titulo: 'Se llama monedas', texto: 'Le falta la s. El mensaje sería: moneda is not defined.' },
      mal: {
        1: { titulo: 'No hace falta un if', texto: 'El problema es el nombre: se creó `monedas` y se pide `moneda`, que no existe.' },
        2: { titulo: 'Los números van sin comillas', texto: 'Eso está bien. El problema es el nombre: se creó `monedas` y se pide `moneda`, que no existe.' }
      }
    },
    {
      tema: '1.8', tipo: 'codigo',
      titulo: 'La suma sale mal',
      texto: 'Tiene que salir La suma es 12, pero sale La suma es 48. Corrige la parte amarilla.',
      archivo: 'suma.js',
      codigo: 'let a = 4;\nlet b = 8;\nconsole.log("La suma es " + ⟦a + b⟧);',
      espera: 'La suma es 12',
      casi: 'Pega el 4 y el 8 al texto en vez de sumarlos. ¿Cómo le dices que sume primero?',
      casos: [{ con: { a: 1, b: 2 }, sale: ['La suma es 3'] }],
      solucion: ['(a + b)'],
      bien: { titulo: 'Los paréntesis van primero', texto: 'Así suma 4 y 8, y luego pega el 12 al texto.' },
      porque: 'Con un texto, `+` pega. Con paréntesis suma primero los números y luego pega el resultado.'
    }
  ],

  medio: [
    {
      tema: '1.1', tipo: 'opciones',
      titulo: 'Esc empieza en la esquina de abajo a la izquierda. ¿Dónde termina?',
      codigo: 'arriba\nderecha\narriba',
      opciones: ['Dos teclas arriba y una a la derecha', 'Una tecla arriba y dos a la derecha', 'Donde empezó'],
      correcta: 0,
      bien: { titulo: 'Una instrucción, un movimiento', texto: 'Dos veces arriba y una a la derecha, en el orden que dice el programa.' },
      mal: { titulo: 'Dos arriba y una a la derecha', texto: 'Cada renglón es un movimiento: hay dos que dicen arriba y uno que dice derecha.' }
    },
    {
      tema: '1.1', tipo: 'codigo',
      titulo: 'Dos cuentas',
      texto: 'Muestra el resultado de 15 por 6 y, abajo, el de 100 entre 8. Las hace la computadora: entre se escribe con `/`.',
      archivo: 'cuentas.js',
      codigo: '// Escribe aquí\n',
      revisa: ({ lineas, codigo }) => {
        if (lineas.join('|') !== '90|12.5') return 'Tienen que salir dos renglones: 90 y 12.5.';
        return /90|12\.5/.test(sinNotas(codigo)) ? 'Los números están bien, pero los escribiste tú. Que los calcule la computadora.' : true;
      },
      solucion: 'console.log(15 * 6);\nconsole.log(100 / 8);',
      bien: { titulo: 'Bien calculado', texto: 'Las cuentas van sin comillas. Con comillas saldría el texto igual, sin calcular.' },
      porque: 'Cada `console.log` muestra un renglón. Las cuentas van sin comillas para que las calcule.'
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: 'VS Code y Node.js. ¿Quién hace qué?',
      opciones: ['VS Code es para escribir y Node.js para ejecutar', 'VS Code es para ejecutar y Node.js para escribir', 'Los dos hacen lo mismo'],
      correcta: 0,
      bien: { titulo: 'Se necesitan los dos', texto: 'En VS Code escribes y guardas. En su terminal, `node` ejecuta el archivo.' },
      mal: { titulo: 'VS Code escribe, Node.js ejecuta', texto: 'VS Code es el editor. Cuando escribes `node hola.js` en la terminal, el que corre tu programa es Node.js.' }
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: '¿Cómo sabes si Node.js quedó instalado?',
      opciones: ['Escribo `node --version` en la terminal', 'Busco si VS Code está en español', 'Abro un archivo `.js`'],
      correcta: 0,
      bien: { titulo: 'Te contesta con un número', texto: 'Si sale algo como v26.15.1, está listo. Si no lo reconoce, cierra VS Code y ábrelo otra vez.' },
      mal: { titulo: 'Pregúntale a la terminal', texto: 'Con `node --version` te contesta qué versión tienes. Abrir un archivo o cambiar el idioma funciona aunque no esté instalado.' }
    },
    {
      tema: '1.3', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let a = 2;\nlet b = a + 3;\na = 10;\nconsole.log(b);',
      opciones: ['5', '13', '10'],
      correcta: 0,
      bien: { titulo: 'b ya tenía su valor', texto: 'Cuando se creó `b`, `a` valía 2. Que `a` cambie después no la mueve.' },
      mal: { titulo: 'Sale 5', texto: 'La cuenta se hizo una sola vez, cuando `a` valía 2. Después `a` cambia, pero `b` se queda con su 5.' }
    },
    {
      tema: '1.3', tipo: 'codigo',
      titulo: 'Arma el mensaje',
      texto: 'Muestra `Esc lleva 7 días` usando las dos variables.',
      archivo: 'racha.js',
      codigo: 'const nombre = "Esc";\nconst dias = 7;\n\n// Escribe aquí\n',
      espera: 'Esc lleva 7 días',
      casi: 'Tiene que salir exactamente: Esc lleva 7 días.',
      casos: [{ con: { nombre: 'Enter', dias: 30 }, sale: ['Enter lleva 30 días'] }],
      solucion: 'const nombre = "Esc";\nconst dias = 7;\n\nconsole.log(`${nombre} lleva ${dias} días`);',
      bien: { titulo: 'Sirve para cualquiera', texto: 'Lo probé también con Enter y 30 días.' },
      porque: 'Con comillas invertidas, cada variable va entre `${` y `}`. También se puede con `+`, cuidando los espacios.'
    },
    {
      tema: '1.4', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let puntos = 50;\n\nif (puntos > 50) {\n  console.log("Ganaste");\n} else {\n  console.log("Casi");\n}',
      opciones: ['Ganaste', 'Casi', 'Nada'],
      correcta: 1,
      bien: { titulo: '50 no es mayor que 50', texto: 'Son iguales, así que entra al `else`. Con `>=` sí habría ganado.' },
      mal: { titulo: 'Sale Casi', texto: '50 no es mayor que 50, son iguales. La condición no se cumple y entra al `else`.' }
    },
    {
      tema: '1.4', tipo: 'codigo',
      titulo: 'Envío gratis',
      texto: 'Si la compra es de 500 o más, muestra Envío gratis. Si no, Envío: 99.',
      archivo: 'envio.js',
      codigo: 'const compra = 650;\n\n// Escribe aquí\n',
      espera: 'Envío gratis',
      casi: 'Con una compra de 650 tiene que salir Envío gratis.',
      casos: [{ con: { compra: 500 }, sale: ['Envío gratis'] }, { con: { compra: 499 }, sale: ['Envío: 99'] }],
      solucion: 'const compra = 650;\n\nif (compra >= 500) {\n  console.log("Envío gratis");\n} else {\n  console.log("Envío: 99");\n}',
      bien: { titulo: 'También en la orilla', texto: 'La probé con 500 y con 499, que es donde casi siempre se esconde el error.' },
      porque: '500 o más se escribe `>= 500`. Lo que pasa si no se cumple va en el `else`.'
    },
    {
      tema: '1.5', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);',
      opciones: ['4', '10', '1, 3, 6 y 10'],
      correcta: 1,
      bien: { titulo: '1 + 2 + 3 + 4', texto: 'Junta en cada vuelta y muestra una sola vez, al final, porque el `console.log` está fuera del ciclo.' },
      mal: {
        0: { titulo: 'Va sumando', texto: 'No guarda el último número, los va juntando: 1 + 2 + 3 + 4 son 10.' },
        2: { titulo: 'Muestra una sola vez', texto: 'El `console.log` está fuera de las llaves, así que solo sale el total del final: 10.' }
      }
    },
    {
      tema: '1.5', tipo: 'codigo',
      titulo: 'Cuenta regresiva',
      texto: 'Con un ciclo, muestra del 10 al 1, un número por renglón. Al final, ¡Fuera!',
      archivo: 'fuera.js',
      codigo: '// Escribe aquí\n',
      revisa: ({ lineas, codigo }) => {
        if (lineas.join('|') !== '10|9|8|7|6|5|4|3|2|1|¡Fuera!') return 'Tienen que salir 11 renglones: del 10 al 1 y luego ¡Fuera!';
        return /\b(for|while)\b/.test(sinNotas(codigo)) ? true : 'Sale bien, pero hazlo con un ciclo.';
      },
      solucion: 'for (let i = 10; i >= 1; i--) {\n  console.log(i);\n}\nconsole.log("¡Fuera!");',
      bien: { titulo: 'De regreso también se puede', texto: 'Empieza en 10, sigue mientras sea 1 o más y baja de uno en uno.' },
      porque: 'Empieza en 10, sigue mientras `i >= 1` y baja con `i--`. ¡Fuera! sale una vez, así que va después del ciclo.'
    },
    {
      tema: '1.6', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'function sumar(a, b) {\n  return a + b;\n  console.log("Listo");\n}\n\nconsole.log(sumar(2, 2));',
      opciones: ['4', '4 y Listo', 'Listo y 4'],
      correcta: 0,
      bien: { titulo: 'return termina la función', texto: 'Entrega el 4 y ahí acaba. El renglón de abajo nunca corre.' },
      mal: { titulo: 'Listo nunca sale', texto: 'La función termina en cuanto llega a `return`. Lo que está abajo no corre, así que solo sale 4.' }
    },
    {
      tema: '1.6', tipo: 'codigo',
      titulo: 'Todo con descuento',
      texto: 'Escribe `conDescuento(precio)`: regresa el precio con 10 por ciento menos.',
      archivo: 'descuento.js',
      codigo: '// Escribe aquí tu función\n\n\nconsole.log(conDescuento(200));',
      espera: '180',
      casi: 'A 200 se le quitan 20, así que tiene que salir 180.',
      casos: [{ llama: 'conDescuento(50)', da: 45 }, { llama: 'conDescuento(10)', da: 9 }],
      solucion: 'function conDescuento(precio) {\n  return precio - precio * 0.1;\n}\n\nconsole.log(conDescuento(200));',
      bien: { titulo: 'Una función, cualquier precio', texto: 'La probé también con 50 y con 10.' },
      porque: 'Recibe `precio`, le quita la décima parte y entrega el resultado con `return`.'
    },
    {
      tema: '1.7', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'const lista = [4, 8];\nlista.push(15);\nconsole.log(lista.length, lista[0]);',
      opciones: ['`3 4`', '`2 4`', '`3 15`'],
      correcta: 0,
      bien: { titulo: 'Hay tres y el primero es 4', texto: '`push` agregó el 15 al final. El lugar 0 no se movió.' },
      mal: {
        1: { titulo: 'Ya son tres', texto: '`push` agregó el 15, así que `length` vale 3. Sale `3 4`.' },
        2: { titulo: 'El 15 quedó al final', texto: '`push` agrega al final, en el lugar 2. En el 0 sigue el 4: sale `3 4`.' }
      }
    },
    {
      tema: '1.7', tipo: 'codigo',
      titulo: 'Los que pasaron',
      texto: 'Muestra solo las calificaciones de 6 o más, una por renglón.',
      archivo: 'pasaron.js',
      codigo: 'const notas = [5, 8, 10, 4];\n\n// Escribe aquí\n',
      espera: ['8', '10'],
      casi: 'Tienen que salir dos renglones: 8 y 10.',
      casos: [{ con: { notas: [6, 1] }, sale: ['6'] }, { con: { notas: [3] }, sale: [] }],
      solucion: 'const notas = [5, 8, 10, 4];\n\nfor (const nota of notas) {\n  if (nota >= 6) {\n    console.log(nota);\n  }\n}',
      bien: { titulo: 'Un if dentro de un ciclo', texto: 'Recorre todas y solo muestra las que cumplen.' },
      porque: 'El ciclo pasa por todas las calificaciones. Adentro, el `if` decide cuáles se muestran.'
    },
    {
      tema: '1.8', tipo: 'opciones',
      titulo: 'Sale: TypeError: lista.pus is not a function. ¿Qué pasó?',
      opciones: ['Escribí mal `push`', 'La lista está vacía', 'Falta cerrar un paréntesis'],
      correcta: 0,
      bien: { titulo: 'No existe pus', texto: 'Cuando dice "is not a function", casi siempre es el nombre mal escrito.' },
      mal: {
        1: { titulo: 'Con una vacía también se puede', texto: '`push` funciona con listas vacías. El mensaje dice que `pus` no es una función: le falta la h.' },
        2: { titulo: 'Eso sería un SyntaxError', texto: 'El mensaje dice que `pus` no es una función. Le falta la h: es `push`.' }
      }
    },
    {
      tema: '1.8', tipo: 'codigo',
      titulo: 'Este tiene dos errores',
      texto: 'Tiene que salir Llevas 15.',
      archivo: 'llevas.js',
      codigo: 'const puntos = 10;\n\npuntos = puntos + 5;\n\nconsole.log("Llevas " + Puntos);',
      espera: 'Llevas 15',
      casi: 'Tiene que salir Llevas 15.',
      solucion: 'let puntos = 10;\n\npuntos = puntos + 5;\n\nconsole.log("Llevas " + puntos);',
      bien: { titulo: 'Los dos', texto: 'Una variable que cambia se crea con `let`, y las mayúsculas cuentan.' },
      porque: 'Como `puntos` cambia, se crea con `let`. Y `Puntos` con mayúscula es otro nombre.'
    }
  ],

  dificil: [
    {
      tema: '1.1', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'console.log("1" + 1);\nconsole.log(1 + 1 + "1");',
      opciones: ['11 y 21', '2 y 3', '11 y 111', 'Marca un error'],
      correcta: 0,
      bien: { titulo: 'Va de izquierda a derecha', texto: 'En el segundo suma 1 + 1 y luego pega el texto: 21.' },
      mal: { titulo: 'Sale 11 y 21', texto: 'Con un texto, `+` pega: 11. En el segundo, de izquierda a derecha, primero suma 1 + 1 y luego pega el "1": 21.' }
    },
    {
      tema: '1.1', tipo: 'codigo',
      titulo: 'Está roto',
      texto: 'Tiene que mostrar 10 y luego Listo.',
      archivo: 'roto.js',
      codigo: 'console.log(5 * 2;\nconsole.log(Listo);',
      espera: ['10', 'Listo'],
      casi: 'Tienen que salir dos renglones: 10 y Listo.',
      solucion: 'console.log(5 * 2);\nconsole.log("Listo");',
      bien: { titulo: 'Arreglado', texto: 'Faltaba un paréntesis, y Listo es un texto: va entre comillas.' },
      porque: 'Al primer renglón le faltaba cerrar el paréntesis. En el segundo, sin comillas, busca una variable que se llame Listo.'
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: 'Quieres cambiar la misma palabra en cinco lugares a la vez. ¿Qué atajo usas en VS Code?',
      opciones: ['Ctrl + D', 'Ctrl + P', 'Shift + Alt + F', 'Alt + flecha'],
      correcta: 0,
      bien: { titulo: 'Una por una, las elige todas', texto: 'Cada vez que lo aprietas agrega la siguiente igual. Luego escribes y cambian juntas.' },
      mal: {
        1: { titulo: 'Ese abre archivos', texto: 'Ctrl + P busca un archivo por su nombre. Para elegir palabras iguales va Ctrl + D.' },
        2: { titulo: 'Ese acomoda el archivo', texto: 'Shift + Alt + F arregla los espacios. Para elegir palabras iguales va Ctrl + D.' },
        3: { titulo: 'Ese mueve renglones', texto: 'Alt con una flecha sube o baja el renglón. Para elegir palabras iguales va Ctrl + D.' }
      }
    },
    {
      tema: '1.2', tipo: 'opciones',
      titulo: 'Tu terminal está en la carpeta `proyectos`. ¿Cómo ejecutas `proyectos/juego/inicio.js`?',
      opciones: ['`node inicio.js`', '`node juego/inicio.js`', '`node proyectos/juego`', '`juego/inicio.js`'],
      correcta: 1,
      bien: { titulo: 'El camino desde donde estás', texto: 'Ya estás dentro de `proyectos`, así que solo falta entrar a `juego`.' },
      mal: {
        0: { titulo: 'Ahí no está', texto: 'Lo busca en `proyectos`, pero está en `juego`. Va `node juego/inicio.js`.' },
        2: { titulo: 'Ya estás en proyectos', texto: 'Buscaría otra carpeta `proyectos` adentro. Va `node juego/inicio.js`.' },
        3: { titulo: 'Falta quién lo ejecuta', texto: 'Sin `node` la terminal no sabe qué hacer con él. Va `node juego/inicio.js`.' }
      }
    },
    {
      tema: '1.3', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let x = 10;\nx += 5;\nx--;\nconsole.log(x % 4);',
      opciones: ['2', '3', '3.5', '14'],
      correcta: 0,
      bien: { titulo: 'Sobran 2', texto: '10 más 5 son 15, menos 1 son 14. Entre 4 caben 3 veces y sobran 2.' },
      mal: { titulo: 'Sale 2', texto: '`x` llega a 14: 10 más 5, menos 1. Y `%` da lo que sobra al dividir: 14 entre 4 son 3 y sobran 2.' }
    },
    {
      tema: '1.3', tipo: 'codigo',
      titulo: 'Da el cambio',
      texto: 'Regresa el cambio en billetes de 20 y dice cuánto sobra. Con estos datos tiene que salir: `3 de 20 y sobran 5`.',
      archivo: 'cambio.js',
      codigo: 'const pago = 200;\nconst precio = 135;\n\n// Escribe aquí\n',
      espera: '3 de 20 y sobran 5',
      casi: 'El cambio son 65. Tiene que salir 3 de 20 y sobran 5.',
      casos: [{ con: { pago: 100, precio: 100 }, sale: ['0 de 20 y sobran 0'] }, { con: { pago: 500, precio: 261 }, sale: ['11 de 20 y sobran 19'] }],
      solucion: 'const pago = 200;\nconst precio = 135;\n\nconst cambio = pago - precio;\nconsole.log(`${Math.floor(cambio / 20)} de 20 y sobran ${cambio % 20}`);',
      bien: { titulo: 'Cuentas claras', texto: 'Dividir sin decimales y ver lo que sobra: la misma idea de los minutos y los segundos.' },
      porque: '`Math.floor(cambio / 20)` dice cuántos billetes caben, y `cambio % 20` lo que sobra.'
    },
    {
      tema: '1.4', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'const a = 7;\n\nif (!(a > 5) || a === 7) {\n  console.log("sí");\n} else if (a > 5) {\n  console.log("también");\n} else {\n  console.log("no");\n}',
      opciones: ['sí', 'también', 'no', 'sí y también'],
      correcta: 0,
      bien: { titulo: 'Con || basta una', texto: 'La primera parte es falsa, pero `a === 7` se cumple. Entra ahí y se salta lo demás.' },
      mal: {
        1: { titulo: 'No llega hasta ahí', texto: '`!(a > 5)` es falso, pero `a === 7` se cumple y con `||` basta una. Sale sí.' },
        2: { titulo: 'La primera sí se cumple', texto: 'Con `||` basta con que se cumpla una, y `a === 7` se cumple. Sale sí.' },
        3: { titulo: 'Solo entra en una', texto: 'En cuanto una condición se cumple, se salta las demás. Sale sí.' }
      }
    },
    {
      tema: '1.4', tipo: 'codigo',
      titulo: 'Año bisiesto',
      texto: 'Es bisiesto si se divide exacto entre 4. Los que se dividen entre 100 no lo son, a menos que también se dividan entre 400. Muestra Bisiesto o Normal.',
      archivo: 'bisiesto.js',
      codigo: 'const anio = 2028;\n\n// Escribe aquí\n',
      espera: 'Bisiesto',
      casi: '2028 se divide exacto entre 4: tiene que salir Bisiesto.',
      casos: [{ con: { anio: 2027 }, sale: ['Normal'] }, { con: { anio: 1900 }, sale: ['Normal'] }, { con: { anio: 2000 }, sale: ['Bisiesto'] }],
      solucion: 'const anio = 2028;\n\nif ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0) {\n  console.log("Bisiesto");\n} else {\n  console.log("Normal");\n}',
      bien: { titulo: 'Ni 1900 ni 2000 te engañaron', texto: 'Así lo calcula cualquier calendario.' },
      porque: 'Se divide exacto cuando sobra 0. Junta las reglas con `&&` y `||`, y usa paréntesis para que quede claro cuál va con cuál.'
    },
    {
      tema: '1.5', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'let n = 0;\nfor (let i = 1; i <= 10; i++) {\n  if (i % 3 !== 0) continue;\n  if (i > 8) break;\n  n = n + i;\n}\nconsole.log(n);',
      opciones: ['9', '18', '45', '6'],
      correcta: 0,
      bien: { titulo: 'Solo suma 3 y 6', texto: '`continue` se salta los que no son múltiplos de 3. Al llegar a 9, `break` sale antes de sumarlo.' },
      mal: {
        1: { titulo: 'El 9 no se suma', texto: '9 es mayor que 8, así que `break` sale antes de sumarlo. Quedan 3 y 6: 9.' },
        2: { titulo: 'Se salta casi todos', texto: '`continue` se salta los que no son múltiplos de 3. Solo suma 3 y 6: 9.' },
        3: { titulo: 'Falta el 3', texto: 'Junta el 3 y también el 6. En total, 9.' }
      }
    },
    {
      tema: '1.5', tipo: 'codigo',
      titulo: 'Suma las cifras',
      texto: 'Muestra cuánto suman las cifras de `numero`. Con 482 son 4 más 8 más 2: 14.',
      archivo: 'cifras.js',
      codigo: 'const numero = 482;\n\n// Escribe aquí\n',
      espera: '14',
      casi: 'Con 482 tiene que salir 14.',
      casos: [{ con: { numero: 9 }, sale: ['9'] }, { con: { numero: 1000 }, sale: ['1'] }, { con: { numero: 99999 }, sale: ['45'] }],
      solucion: 'const numero = 482;\n\nlet falta = numero;\nlet suma = 0;\nwhile (falta > 0) {\n  suma += falta % 10;\n  falta = Math.floor(falta / 10);\n}\nconsole.log(suma);',
      bien: { titulo: 'Sin importar cuántas cifras', texto: 'La probé con una cifra y con cinco.' },
      porque: '`% 10` da la última cifra, y dividir entre 10 sin decimales la quita. Se repite hasta que ya no queda nada.'
    },
    {
      tema: '1.6', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'const f = (a, b = 2) => a * b;\nconsole.log(f(5), f(5, 3));',
      opciones: ['`10 15`', '`5 15`', '`NaN 15`', 'Marca un error'],
      correcta: 0,
      bien: { titulo: 'El 2 es de respaldo', texto: 'Si no mandas `b`, vale 2. Si lo mandas, vale lo que mandaste.' },
      mal: { titulo: 'Sale 10 15', texto: 'En la primera llamada falta `b`, y para eso está el `= 2`: 5 por 2. En la segunda vale 3: 5 por 3.' }
    },
    {
      tema: '1.6', tipo: 'codigo',
      titulo: 'El más grande de tres',
      texto: 'Escribe `mayor(a, b, c)`: regresa el número más grande.',
      archivo: 'mayor.js',
      codigo: '// Escribe aquí tu función\n\n\nconsole.log(mayor(3, 8, 5));',
      espera: '8',
      casi: 'De 3, 8 y 5, el más grande es 8.',
      casos: [{ llama: 'mayor(9, 1, 4)', da: 9 }, { llama: 'mayor(-5, -9, -2)', da: -2 }, { llama: 'mayor(7, 7, 1)', da: 7 }],
      solucion: 'function mayor(a, b, c) {\n  let max = a;\n  if (b > max) max = b;\n  if (c > max) max = c;\n  return max;\n}\n\nconsole.log(mayor(3, 8, 5));',
      bien: { titulo: 'También con negativos', texto: 'La probé con el mayor en cada lugar y con empates. `Math.max(a, b, c)` hace lo mismo.' },
      porque: 'Empieza creyendo que el primero es el mayor. Si encuentra uno más grande, lo cambia.'
    },
    {
      tema: '1.7', tipo: 'opciones',
      titulo: '¿Qué muestra este programa?',
      codigo: 'const n = [1, 2, 3, 4];\nconsole.log(n.filter((x) => x % 2 === 0).map((x) => x * x));',
      opciones: ['`[4, 16]`', '`[1, 4, 9, 16]`', '`[2, 4]`', '`[1, 9]`'],
      correcta: 0,
      bien: { titulo: 'Primero elige, luego cambia', texto: '`filter` deja el 2 y el 4. `map` multiplica cada uno por sí mismo.' },
      mal: {
        1: { titulo: 'Falta el filter', texto: 'Antes de multiplicar, `filter` deja solo los pares: 2 y 4. Sale `[4, 16]`.' },
        2: { titulo: 'Falta el map', texto: 'Esos son los que deja `filter`. Luego `map` multiplica cada uno por sí mismo: `[4, 16]`.' },
        3: { titulo: 'Esos son los impares', texto: '`x % 2 === 0` se cumple con los pares: 2 y 4. Sale `[4, 16]`.' }
      }
    },
    {
      tema: '1.7', tipo: 'codigo',
      titulo: 'Al revés',
      texto: 'Escribe `alReves(lista)`: regresa una lista nueva con los datos en el orden contrario. La original no debe cambiar.',
      archivo: 'alreves.js',
      codigo: '// Escribe aquí tu función\n\n\nconsole.log(alReves([1, 2, 3]));',
      espera: '[3, 2, 1]',
      casi: 'Con [1, 2, 3] tiene que salir [3, 2, 1].',
      casos: [
        { llama: 'alReves(["a"])', da: ['a'] }, { llama: 'alReves([])', da: [] },
        { llama: '((lista) => { alReves(lista); return lista; })([1, 2])', da: [1, 2], casi: 'Después de usar tu función, la lista original cambió. Arma una lista nueva.' }
      ],
      solucion: 'function alReves(lista) {\n  const nueva = [];\n  for (let i = lista.length - 1; i >= 0; i--) {\n    nueva.push(lista[i]);\n  }\n  return nueva;\n}\n\nconsole.log(alReves([1, 2, 3]));',
      bien: { titulo: 'Y la original quedó igual', texto: 'También sirve `[...lista].reverse()`: copia primero y luego voltea la copia.' },
      porque: 'El último lugar es `lista.length - 1`. Desde ahí baja hasta el 0 y va agregando a una lista nueva.'
    },
    {
      tema: '1.8', tipo: 'opciones',
      titulo: '¿Qué sale en el último renglón?',
      codigo: 'const lista = [3, 5, 9];\nfor (let i = 0; i <= lista.length; i++) {\n  console.log(lista[i]);\n}',
      opciones: ['`undefined`', '9', 'Un error, y se detiene', '0'],
      correcta: 0,
      bien: { titulo: 'Da una vuelta de más', texto: 'Con `<=` llega hasta el lugar 3, donde no hay nada. Va `<`.' },
      mal: {
        1: { titulo: 'Sigue una vuelta más', texto: 'Con `<=` llega hasta el lugar 3, donde no hay nada. Después del 9 sale `undefined`.' },
        2: { titulo: 'No marca error', texto: 'Pedir un lugar que no existe no detiene el programa: regresa `undefined`. Por eso es difícil de notar.' },
        3: { titulo: 'No hay ningún 0', texto: 'El lugar 3 no existe, y lo que no existe es `undefined`.' }
      }
    },
    {
      tema: '1.8', tipo: 'codigo',
      titulo: 'Falla con los negativos',
      texto: '`mayor` funciona casi siempre, pero con esta lista da 0 y tiene que dar -2.',
      archivo: 'negativos.js',
      codigo: 'function mayor(lista) {\n  let max = 0;\n  for (const n of lista) {\n    if (n > max) max = n;\n  }\n  return max;\n}\n\nconsole.log(mayor([-5, -2, -9]));',
      espera: '-2',
      casi: 'Tiene que salir -2. ¿Hay algún número de la lista que sea mayor que el valor con el que empieza `max`?',
      casos: [{ llama: 'mayor([4, 9, 1])', da: 9 }, { llama: 'mayor([-8])', da: -8 }],
      solucion: 'function mayor(lista) {\n  let max = lista[0];\n  for (const n of lista) {\n    if (n > max) max = n;\n  }\n  return max;\n}\n\nconsole.log(mayor([-5, -2, -9]));',
      bien: { titulo: 'Empezar con uno de la lista', texto: 'Ninguno le ganaba al 0, y el 0 ni siquiera estaba en la lista.' },
      porque: 'Empezaba en 0 y ningún negativo es mayor que 0. Si empieza con el primero de la lista, siempre funciona.'
    }
  ]
};
