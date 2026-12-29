// 1.2 VS Code
// Datos revisados en diciembre de 2026 en code.visualstudio.com/docs y nodejs.org. Los nombres de los menús son los del paquete oficial en español.

const VENTANA = {
  tipo: 'interactivo',
  cual: 'explora',
  titulo: 'Toca cada parte de la ventana',
  datos: {
    figura: 'vscode',
    partes: [
      ['Barra de actividad', 'Cambia lo que ves al lado: tus archivos, la búsqueda, las extensiones y más.'],
      ['Explorador', 'Los archivos de la carpeta que abriste. Tocas uno y se abre a la derecha.'],
      ['Editor', 'Aquí escribes tu código. Cada archivo abierto es una pestaña.'],
      ['Terminal', 'Aquí le das órdenes a la computadora con texto. Con `node hola.js` ejecutas tu programa y sale el resultado.'],
      ['Barra de estado', 'Dice en qué renglón vas, qué lenguaje es y si hay errores.']
    ]
  }
};

const PAGINAS = {
  tipo: 'enlaces',
  filas: [
    ['VS Code, página oficial', 'https://code.visualstudio.com/', 'Para escribir tu código. Gratis para Windows, Mac y Linux.'],
    ['Node.js, página oficial', 'https://nodejs.org/es/download', 'Para ejecutarlo. Elige la versión que dice LTS, que es la más estable.']
  ]
};

const VIDEO = {
  tipo: 'video', id: 'CxF3ykWP1H4', desde: 131, titulo: 'Video: cómo instalar VS Code y cómo es por dentro',
  nota: 'En español, 9 minutos. Empieza donde lo instala.', canal: 'MoureDev by Brais Moure'
};

const TERMINAL = { tipo: 'ejemplo', archivo: 'Terminal', lenguaje: '', numeros: false, codigo: 'node hola.js', resultado: ['Hola desde VS Code'] };

export default {
  facil: {
    pasos: [
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'VS Code es donde vas a escribir tu código' },
          { tipo: 'texto', texto: 'Es un programa gratis, y lo usan millones de programadores. Se parece a un programa para escribir tareas, pero entiende código: le pone colores, te avisa de errores y te deja ejecutar lo que escribes.' },
          { tipo: 'texto', texto: 'Se instala en la computadora, no en el teléfono. Si ahora estás en el teléfono, lee la lección y lo instalas cuando tengas la computadora cerca.' },
          VENTANA
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Cómo se instala' },
          {
            tipo: 'lista',
            numeros: true,
            puntos: [
              'Entra a la página oficial y descarga la versión para tu computadora.',
              'Abre el archivo que se descargó y acepta los pasos. Deja las opciones como vienen.',
              'Ábrelo. Viene en inglés: si te ofrece instalar el español, acepta y deja que se reinicie.'
            ]
          },
          { tipo: 'enlaces', filas: [PAGINAS.filas[0]] },
          { tipo: 'texto', texto: '¿No te ofreció el español? Aprieta Ctrl + Shift + P, escribe `display`, elige Configure Display Language y luego español.' }
        ]
      },
      { lado: 'aprende', bloques: [VIDEO] },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿De dónde te conviene descargarlo?',
            opciones: ['Del primer anuncio que salga al buscarlo', 'De code.visualstudio.com, su página oficial', 'De un enlace que alguien dejó en un comentario'],
            correcta: 1,
            bien: { titulo: 'Siempre de la página oficial', texto: 'Ahí está el programa de verdad y al día. En otros lados te pueden dar uno cambiado, con anuncios o con virus.' },
            mal: {
              0: { titulo: 'Los anuncios pueden engañar', texto: 'Un anuncio puede llevarte a una copia con virus. Escribe tú la dirección: code.visualstudio.com.' },
              2: { titulo: 'No sabes quién lo puso', texto: 'Ese archivo puede ser cualquier cosa. Descárgalo de code.visualstudio.com, que es la página oficial.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Tu primer archivo' },
          {
            tipo: 'lista',
            numeros: true,
            puntos: [
              'Crea una carpeta en tu computadora. Por ejemplo, `mis-programas`.',
              'En VS Code ve al menú Archivo, elige **Abrir carpeta** y busca la tuya.',
              'Te pregunta si confías en los autores. La carpeta es tuya, así que di que sí.',
              'En el Explorador toca **Nuevo archivo** y ponle `hola.js`. El `.js` del final le avisa que es JavaScript.',
              'Escribe tu programa y guárdalo con Ctrl + S. Si la pestaña tiene un punto, todavía falta guardar.'
            ]
          },
          { tipo: 'ejemplo', archivo: 'hola.js', codigo: 'console.log("Hola desde VS Code");' }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Ahora ejecútalo' },
          { tipo: 'texto', texto: 'VS Code sirve para escribir. Para ejecutar JavaScript en tu computadora necesitas **Node.js**, que también es gratis.' },
          {
            tipo: 'lista',
            numeros: true,
            puntos: [
              'Descarga Node.js de su página, en la versión que dice LTS, e instálalo.',
              'Cierra VS Code y ábrelo otra vez, para que se entere.',
              'Ve al menú Terminal y elige **Nuevo terminal**.',
              'Escribe `node hola.js` y aprieta Enter.'
            ]
          },
          { tipo: 'enlaces', filas: [PAGINAS.filas[1]] },
          TERMINAL
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'De la carpeta vacía a tu programa corriendo',
            texto: 'Ponlo en el orden en que se hace.',
            piezas: ['Abrir la carpeta en VS Code', 'Crear el archivo `hola.js`', 'Escribir el código', 'Guardar con Ctrl + S', 'Escribir `node hola.js` en la terminal'],
            pista: 'Primero necesitas dónde guardarlo. Al final, ejecutarlo.',
            bien: { titulo: 'Así se hace siempre', texto: 'Carpeta, archivo, código, guardar y ejecutar. Vas a repetir los últimos tres pasos todo el tiempo.' },
            mal: { titulo: 'Hay algo fuera de lugar', texto: 'Primero la carpeta y luego el archivo, porque el archivo va dentro. Después escribes, guardas y al final lo ejecutas.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Cambiaste el mensaje, ejecutaste y salió el de antes. ¿Qué pasó?',
            opciones: ['Falta guardar el archivo', 'Hay que instalar Node.js otra vez', 'JavaScript guarda el primer mensaje para siempre'],
            correcta: 0,
            pista: 'Fíjate en la pestaña del archivo. ¿Tiene un punto?',
            bien: { titulo: 'Eso, falta guardar', texto: 'Node.js lee el archivo guardado, no lo que ves en pantalla. Aprieta Ctrl + S y ejecuta otra vez.' },
            mal: {
              1: { titulo: 'Node.js está bien', texto: 'Si no estuviera instalado, no habría salido ningún mensaje. Lo que falta es guardar el archivo con Ctrl + S.' },
              2: { titulo: 'No guarda mensajes', texto: 'Cada vez que ejecutas, empieza de cero con lo que hay en el archivo. Como no lo guardaste, el archivo sigue igual que antes.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Practica aquí mismo',
            texto: 'Este cuadro hace lo mismo que el editor y la terminal juntos. Escribe un programa de dos renglones: que salude y que diga dónde lo escribiste.',
            archivo: 'hola.js',
            codigo: 'console.log("⟦Hola⟧");\nconsole.log("Lo escribí en ⟦...⟧");',
            revisa: ({ partes }) => (partes[0].trim() && partes[1].trim() && partes[1].trim() !== '...' ? true : 'Falta decir dónde lo escribiste. Cambia los tres puntos.'),
            pista: 'Puedes poner Tecla, VS Code o el nombre de tu computadora.',
            solucion: ['Hola a todos', 'Tecla'],
            bien: { titulo: 'Ahora hazlo en VS Code', texto: 'Si tienes la computadora a la mano, crea `hola.js`, copia estos dos renglones y ejecútalos con `node hola.js`.' },
            pide: 'Primero cambia los tres puntos y toca Ejecutar.'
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
          { tipo: 'titulo', texto: 'VS Code, tu lugar de trabajo' },
          { tipo: 'texto', texto: 'Es un editor de código gratis de Microsoft. Le pone colores a lo que escribes, te sugiere palabras, te marca errores y trae una terminal para ejecutar tus programas sin salir de ahí. Funciona en la computadora, no en el teléfono.' },
          VENTANA
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'Instala dos cosas' },
          { tipo: 'texto', texto: 'VS Code es para escribir. **Node.js** es lo que ejecuta tu JavaScript en la computadora, fuera del navegador.' },
          PAGINAS,
          {
            tipo: 'lista',
            puntos: [
              'VS Code viene en inglés. Si no te ofrece el español, aprieta Ctrl + Shift + P, escribe `display` y elige Configure Display Language.',
              'Después de instalar Node.js, cierra VS Code y ábrelo otra vez.',
              'Para saber si quedó, escribe `node --version` en la terminal. Tiene que salir un número.'
            ]
          },
          VIDEO
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: '¿Para qué instalas Node.js?',
            opciones: ['Para escribir el código con colores', 'Para ejecutar archivos de JavaScript sin abrir el navegador', 'Para que VS Code esté en español'],
            correcta: 1,
            bien: { titulo: 'Sí, es quien ejecuta', texto: 'El navegador ya trae su propio JavaScript. Node.js te lo da en la terminal, para ejecutar tus archivos.' },
            mal: {
              0: { titulo: 'Eso lo hace VS Code', texto: 'Los colores los pone el editor. Node.js es el que ejecuta tus archivos de JavaScript en la computadora.' },
              2: { titulo: 'Eso es otra cosa', texto: 'El idioma se cambia con un paquete de VS Code. Node.js es el que ejecuta tus archivos de JavaScript.' }
            }
          }
        ]
      },
      {
        lado: 'aprende',
        bloques: [
          { tipo: 'titulo', texto: 'De la carpeta a la terminal' },
          {
            tipo: 'lista',
            numeros: true,
            puntos: [
              'Menú Archivo, **Abrir carpeta**. Trabaja siempre con carpetas, no con archivos sueltos.',
              'En el Explorador, **Nuevo archivo**: `hola.js`.',
              'Escribe el código y guarda con Ctrl + S. Un punto en la pestaña quiere decir que falta guardar.',
              'Menú Terminal, **Nuevo terminal**, y escribe `node hola.js`.'
            ]
          },
          TERMINAL,
          { tipo: 'texto', texto: 'La terminal recuerda lo que escribiste: con la flecha hacia arriba regresa la última orden.' }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'ordenar',
            titulo: 'Cambiaste tu programa y quieres ver cómo quedó',
            texto: 'Pon en orden lo que haces desde que abres VS Code.',
            piezas: ['Abrir la carpeta del programa', 'Abrir `juego.js` desde el Explorador', 'Cambiar el código', 'Guardar con Ctrl + S', 'Escribir `node juego.js` en la terminal'],
            bien: { titulo: 'Ese es el camino', texto: 'Si ejecutas antes de guardar, Node.js lee la versión vieja del archivo.' },
            mal: { titulo: 'Hay algo fuera de lugar', texto: 'Primero abres la carpeta y el archivo. Luego cambias, guardas y ejecutas. Guardar va antes, porque Node.js lee lo que está guardado.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'La terminal te contesta esto. ¿Qué revisas primero?',
            codigo: 'node hola.js\nError: Cannot find module "hola.js"',
            opciones: ['Que el código no tenga errores', 'Que la terminal esté en la carpeta del archivo y el nombre esté bien escrito', 'Que haya internet'],
            correcta: 1,
            bien: { titulo: 'No encuentra el archivo', texto: 'Cannot find module quiere decir que no lo encuentra. O la terminal está en otra carpeta, o el nombre es distinto. Si abriste la carpeta en VS Code, la terminal ya empieza ahí.' },
            mal: {
              0: { titulo: 'Ni siquiera llegó al código', texto: 'Dice que no encuentra el archivo, así que todavía no lo lee. Revisa en qué carpeta está la terminal y cómo se llama el archivo.' },
              2: { titulo: 'No necesita internet', texto: 'Tus archivos están en tu computadora. El mensaje dice que no encuentra `hola.js`: revisa la carpeta y el nombre.' }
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
          { tipo: 'titulo', texto: 'VS Code y la terminal' },
          { tipo: 'texto', texto: 'VS Code es para escribir y Node.js para ejecutar fuera del navegador. Instala los dos en tu computadora, abre una carpeta con Archivo, Abrir carpeta, y ejecuta desde la terminal con `node archivo.js`.' },
          PAGINAS,
          {
            tipo: 'comparar',
            titulo: 'Atajos que ahorran tiempo',
            filas: [
              ['Ctrl + P', 'abre un archivo por su nombre'],
              ['Ctrl + Shift + P', 'busca cualquier orden de VS Code'],
              ['Ctrl + D', 'elige la siguiente palabra igual, para cambiar varias a la vez'],
              ['Alt + flecha', 'sube o baja el renglón completo'],
              ['Shift + Alt + F', 'acomoda los espacios de todo el archivo']
            ]
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'Escribes node juego.js y te dice que no reconoce node. Acabas de instalarlo. ¿Qué haces?',
            opciones: ['Cambiar el nombre del archivo', 'Cerrar VS Code y abrirlo otra vez', 'Escribir `code juego.js`', 'Instalar una extensión de JavaScript'],
            correcta: 1,
            bien: { titulo: 'La terminal todavía no se entera', texto: 'Una terminal solo conoce los programas que había cuando se abrió. Al abrir VS Code de nuevo ya encuentra `node`.' },
            mal: {
              0: { titulo: 'El archivo no tiene la culpa', texto: 'Lo que no reconoce es `node`, no tu archivo. La terminal se abrió antes de instalarlo: cierra VS Code y ábrelo otra vez.' },
              2: { titulo: 'code abre, no ejecuta', texto: '`code` abre el archivo en VS Code. Lo que falta es que la terminal conozca `node`: cierra VS Code y ábrelo otra vez.' },
              3: { titulo: 'No hace falta', texto: 'VS Code ya entiende JavaScript. El problema es que la terminal se abrió antes de instalar Node.js: ciérralo y ábrelo otra vez.' }
            }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'codigo',
            titulo: 'Un programa que valga la pena guardar',
            texto: 'Muestra tres renglones: `Minutos en un día`, el resultado, y cuántos segundos son. Las cuentas las hace la computadora. Luego guárdalo en VS Code como `tiempo.js`.',
            archivo: 'tiempo.js',
            codigo: '// Escribe aquí tu programa\n',
            revisa: ({ lineas, codigo }) => {
              if (lineas.join('|') !== 'Minutos en un día|1440|86400') return `Tienen que salir tres renglones: Minutos en un día, 1440 y 86400. ${lineas.length ? `Salió: ${lineas.join(', ')}.` : 'Todavía no sale nada.'}`;
              return /1440|86400/.test(codigo.replace(/\/\/.*/g, '')) ? 'Los números están bien, pero los escribiste tú. Que los calcule la computadora.' : true;
            },
            pista: 'Un día tiene 24 horas de 60 minutos, y cada minuto, 60 segundos.',
            solucion: 'console.log("Minutos en un día");\nconsole.log(24 * 60);\nconsole.log(24 * 60 * 60);',
            bien: { titulo: 'Listo para tu carpeta', texto: 'Cópialo a `tiempo.js` en VS Code y ejecútalo con `node tiempo.js`. Tiene que salir lo mismo.' }
          }
        ]
      },
      {
        lado: 'practica',
        bloques: [
          {
            tipo: 'opciones',
            titulo: 'La terminal marca que no encuentra el archivo, pero tú lo ves en el Explorador, dentro de la carpeta juegos. ¿Qué escribes?',
            codigo: 'node dado.js\nError: Cannot find module "dado.js"',
            opciones: ['`node juegos/dado.js`', '`node dado`', '`juegos dado.js`', '`node Dado.js`'],
            correcta: 0,
            bien: { titulo: 'Le dices el camino completo', texto: 'La terminal está una carpeta más afuera. Con `juegos/dado.js` le dices por dónde llegar. También puedes entrar con `cd juegos`.' },
            mal: {
              1: { titulo: 'Lo busca en el mismo lugar', texto: 'Quitar el `.js` no cambia dónde busca. El archivo está dentro de `juegos`: escribe `node juegos/dado.js`.' },
              2: { titulo: 'Falta quién lo ejecuta', texto: 'Sin `node` al principio, la terminal cree que `juegos` es un programa. Va `node juegos/dado.js`.' },
              3: { titulo: 'El nombre estaba bien', texto: 'El problema es la carpeta, no la mayúscula. El archivo está dentro de `juegos`: escribe `node juegos/dado.js`.' }
            }
          }
        ]
      }
    ]
  }
};
