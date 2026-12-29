// Proyecto de la etapa 1: Adivina el número. Un solo programa que crece paso a paso.
//   meta      qué tiene que hacer al terminar el paso (se ve en los tres niveles)
//   como      cómo se hace, paso por paso (en fácil se ve; en medio y difícil es la pista)
//   prueba    lo que se corre después del programa de la persona. Lo que regrese le llega a revisa
//   revisa    (dio, { codigo, libre }) regresa true o un texto que dice qué falta. libre: en el último paso los mensajes ya son suyos
// Cada paso revisa también los anteriores, para que nada deje de funcionar en el camino.

const MAYOR = /grande|mayor|alto|arriba|sube|súbe/i;
const MENOR = /chic|pequeñ|menor|bajo|abajo|baja|bája/i;

const vacio = (t) => typeof t !== 'string' || !t.trim();

/** Cuántos dibujitos tiene un texto, sin contar espacios. Un emoji cuenta como uno. */
const cuantos = (t) => {
  const junto = String(t).replace(/\s/g, '');
  return Intl.Segmenter ? [...new Intl.Segmenter('es').segment(junto)].length : [...junto].length;
};

const INICIO = `// Adivina el número
let secreto = 42;

function intentar(numero) {
  return "Todavía no sé jugar";
}
`;

export default {
  archivo: 'adivina.js',
  inicio: INICIO,
  pasos: [
    {
      titulo: 'Que reconozca su número',
      tema: '1.4',
      meta: 'Cada vez que alguien dice un número, el juego llama a `intentar(numero)` y muestra el texto que regresa. Haz que regrese `¡Adivinaste!` cuando el número sea igual a `secreto`, y `No es` cuando no.',
      como: [
        'Borra el renglón `return "Todavía no sé jugar";`.',
        'Ahí mismo escribe `if (numero === secreto) {` y, adentro, `return "¡Adivinaste!";`. Cierra la llave.',
        'Después de esa llave escribe `return "No es";`.'
      ],
      prueba: 'secreto = 42; return { gana: intentar(42), no: intentar(10) };',
      revisa: ({ gana, no }) => {
        if (vacio(gana)) return 'Cuando el número es el secreto, `intentar` no regresa ningún texto. Revisa el `return` que va dentro del `if`.';
        if (vacio(no)) return 'Cuando el número no es el secreto, `intentar` no regresa nada. Pon un `return` después de cerrar el `if`.';
        if (gana === no) return `Contesta lo mismo si aciertas y si no: \`${gana}\`. Falta un \`if\` que compare \`numero\` con \`secreto\`, con tres signos \`===\`.`;
        if (/adivinaste|acertaste|ganaste/i.test(no)) return 'Está al revés: dice que adivinaste cuando no era. Revisa la condición del `if`.';
        return true;
      },
      bien: { titulo: 'Ya reconoce su número', texto: 'Juégalo: escribe 42 y aprieta Enter. Luego prueba con otro. Por ahora el secreto siempre es el mismo, para que lo puedas probar.' },
      solucion: `// Adivina el número
let secreto = 42;

function intentar(numero) {
  if (numero === secreto) {
    return "¡Adivinaste!";
  }
  return "No es";
}
`
    },
    {
      titulo: 'Que dé pistas',
      tema: '1.4',
      meta: 'Contestar `No es` no ayuda mucho. Si el secreto es mayor que el número, regresa `Es más grande`. Si es menor, `Es más chico`.',
      como: [
        'Borra `return "No es";`.',
        'En su lugar escribe otro `if`, con la condición `secreto > numero`. Adentro, `return "Es más grande";`.',
        'Después de ese `if` escribe `return "Es más chico";`. Si no acertó y el secreto no es mayor, solo puede ser menor.'
      ],
      prueba: 'secreto = 42; return { pocos: intentar(10), casi: intentar(41), muchos: intentar(90), pasado: intentar(43) };',
      revisa: ({ pocos, casi, muchos, pasado }, { libre }) => {
        if ([pocos, casi, muchos, pasado].some(vacio)) return 'Con algunos números, `intentar` no regresa nada. Todos los caminos tienen que terminar en un `return`.';
        if (libre) return true;
        if (pocos === muchos) return `Con el secreto en 42, contesta lo mismo a 10 que a 90: \`${pocos}\`.`;
        if (MENOR.test(pocos) && MAYOR.test(muchos)) return 'Las pistas están al revés. Si el secreto es 42 y alguien dice 10, el secreto es más grande.';
        for (const [n, t] of [[10, pocos], [41, casi]]) if (!MAYOR.test(t)) return `El secreto es 42 y alguien dijo ${n}. Contestó \`${t}\` y tiene que decir \`Es más grande\`.`;
        for (const [n, t] of [[90, muchos], [43, pasado]]) if (!MENOR.test(t)) return `El secreto es 42 y alguien dijo ${n}. Contestó \`${t}\` y tiene que decir \`Es más chico\`.`;
        return true;
      },
      bien: { titulo: 'Ahora sí se puede jugar', texto: 'Con las pistas ya no es pura suerte. Prueba empezando siempre por la mitad de lo que queda.' },
      solucion: `// Adivina el número
let secreto = 42;

function intentar(numero) {
  if (numero === secreto) {
    return "¡Adivinaste!";
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}
`
    },
    {
      titulo: 'Que cuente tus intentos',
      tema: '1.3',
      meta: 'Crea la variable `intentos` y súmale 1 cada vez que alguien juegue. Al ganar, el mensaje dice cuántos fueron.',
      como: [
        'Arriba, debajo de `secreto`, escribe `let intentos = 0;`. Va fuera de la función: si la creas adentro, empieza de cero cada vez.',
        'En el primer renglón de `intentar`, escribe `intentos = intentos + 1;`.',
        'Cambia el mensaje de ganar: `return "¡Adivinaste en " + intentos + " intentos!";`.'
      ],
      prueba: 'secreto = 42; const hay = typeof intentos !== "undefined"; intentar(10); intentar(20); const gana = intentar(42); return { hay, gana, van: hay ? intentos : null };',
      revisa: ({ hay, gana, van }, { libre }) => {
        if (!hay) return 'No encuentro `intentos` con un número. Créala arriba, junto a `secreto`: `let intentos = 0;`. Si la creas dentro de la función, empieza de cero cada vez.';
        if (van !== 3) return `Jugué tres números y \`intentos\` vale ${van}. Súmale 1 en el primer renglón de \`intentar\`, antes de cualquier \`return\`.`;
        return libre || String(gana).includes('3') ? true : 'Ya los cuenta, pero falta decirlo. Pega `intentos` al mensaje de ganar con `+`.';
      },
      bien: { titulo: 'Lleva la cuenta', texto: 'La variable vive fuera de la función, por eso se acuerda de una jugada a otra.' },
      solucion: `// Adivina el número
let secreto = 42;
let intentos = 0;

function intentar(numero) {
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Adivinaste en " + intentos + " intentos!";
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}
`
    },
    {
      titulo: 'Que no acepte repetidos',
      tema: '1.7',
      meta: 'Guarda cada número en una lista, `jugados`. Si alguien repite uno, regresa `Ese ya lo dijiste` y no le cuentes el intento.',
      como: [
        'Arriba, crea la lista vacía: `let jugados = [];`.',
        'Al principio de `intentar`, antes de sumar el intento, escribe `if (jugados.includes(numero)) {` y, adentro, `return "Ese ya lo dijiste";`.',
        'Después de cerrar ese `if`, guarda el número: `jugados.push(numero);`.'
      ],
      prueba: 'secreto = 42; const hay = typeof jugados !== "undefined"; const una = intentar(10); const dos = intentar(10); const van = intentos; intentar(20); return { hay, una, dos, van, lista: hay && Array.isArray(jugados) ? jugados : null };',
      revisa: ({ hay, una, dos, van, lista }, { libre }) => {
        if (!hay) return 'No encuentro la lista `jugados`. Créala arriba, vacía: `let jugados = [];`.';
        if (!lista) return '`jugados` tiene que ser una lista. Se crea con corchetes: `[]`.';
        if (!lista.length) return 'Ya jugué y la lista `jugados` sigue vacía. Agrega cada número con `jugados.push(numero)`.';
        if (!libre && /ya lo|repet/i.test(una)) return 'Dice que se repite desde la primera vez. Guarda el número después de preguntar si ya estaba, no antes.';
        if (una === dos) return 'Dije 10 dos veces y contestó lo mismo. Al principio de `intentar`, pregunta `if (jugados.includes(numero))`.';
        if (van !== 1) return 'Al repetir un número también cuenta el intento. Pon esa pregunta al principio, antes de sumar.';
        return lista.length === 2 ? true : `Dije 10, 10 y 20, y la lista quedó con ${lista.length} números. El repetido no se guarda.`;
      },
      bien: { titulo: 'Ya no gastas intentos en balde', texto: 'La lista guarda todo lo que se ha dicho, y con `includes` preguntas si un número ya está.' },
      solucion: `// Adivina el número
let secreto = 42;
let intentos = 0;
let jugados = [];

function intentar(numero) {
  if (jugados.includes(numero)) {
    return "Ese ya lo dijiste";
  }
  jugados.push(numero);
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Adivinaste en " + intentos + " intentos!";
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}
`
    },
    {
      titulo: 'Que se pueda perder',
      tema: '1.4',
      meta: 'Un juego donde no se puede perder aburre. Pon siete intentos como máximo. Si el último tampoco es, regresa un mensaje que diga que se acabaron y cuál era el número.',
      como: [
        'Arriba, escribe `const maximo = 7;`.',
        'Después del `if` donde se gana, pon otro: `if (intentos === maximo) {`.',
        'Adentro, `return "Se acabaron los intentos. Era el " + secreto;`.'
      ],
      prueba: `secreto = 42; const hay = typeof maximo === "number"; const n = hay ? maximo : 7;
        const malos = []; for (let i = 1; malos.length < n && i < 2000; i++) if (i !== 42) malos.push(i);
        const textos = malos.map((i) => intentar(i)); intentos = 0; jugados.length = 0;
        return { hay, n, ultimo: textos.at(-1), antes: textos.at(-2), gana: [...malos.slice(1), 42].map((i) => intentar(i)).at(-1) };`,
      revisa: ({ hay, n, ultimo, antes, gana }, { libre }) => {
        if (!hay) return 'No encuentro `maximo`. Créala arriba: `const maximo = 7;`.';
        if (ultimo === gana) return 'Si aciertas en el último intento, dice que perdiste. Pregunta primero si ganó y después si se acabaron.';
        if (libre) return ultimo !== antes || 'Cuando se acaban los intentos contesta lo mismo que siempre. Falta el mensaje de perder.';
        if (!String(ultimo).includes('42')) return `Dije ${n} números equivocados y en el último contestó \`${ultimo}\`. Tiene que decir que se acabaron los intentos y cuál era el secreto.`;
        return String(antes).includes('42') ? `Enseña el secreto antes de tiempo, en el intento ${n - 1}. Compara \`intentos\` con \`maximo\`.` : true;
      },
      bien: { titulo: 'Ahora hay algo que perder', texto: 'Con siete intentos siempre se puede ganar del 1 al 100, si cada vez dices la mitad de lo que queda.' },
      solucion: `// Adivina el número
let secreto = 42;
let intentos = 0;
let jugados = [];
const maximo = 7;

function intentar(numero) {
  if (jugados.includes(numero)) {
    return "Ese ya lo dijiste";
  }
  jugados.push(numero);
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Adivinaste en " + intentos + " intentos!";
  }
  if (intentos === maximo) {
    return "Se acabaron los intentos. Era el " + secreto;
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}
`
    },
    {
      titulo: 'Que te dé estrellas',
      tema: '1.5',
      meta: 'Escribe la función `estrellas(sobran)`: regresa un texto con una ★ por cada intento que sobró. Luego pégala al mensaje de ganar.',
      como: [
        'Hasta abajo, fuera de `intentar`, escribe `function estrellas(sobran) {`.',
        'Adentro, crea un texto vacío: `let texto = "";`.',
        'Con `for (let i = 1; i <= sobran; i++) {` da una vuelta por estrella. En cada una, `texto = texto + "★";`.',
        'Después de cerrar el ciclo, `return texto;`. Y cierra la función.',
        'Al mensaje de ganar pégale al final `+ " " + estrellas(maximo - intentos)`.'
      ],
      copia: '★',
      prueba: `secreto = 42; if (typeof estrellas !== "function") return { hay: false };
        const r = { hay: true, cero: estrellas(0), tres: estrellas(3) }; intentar(10); r.gana = intentar(42); r.sobran = maximo - 2; r.lleva = estrellas(r.sobran); return r;`,
      revisa: ({ hay, cero, tres, gana, sobran, lleva }) => {
        if (!hay) return 'No encuentro la función `estrellas`. Se crea con `function estrellas(sobran) {`, fuera de `intentar`.';
        if (typeof tres !== 'string') return '`estrellas(3)` no regresa un texto. ¿Le falta el `return` después del ciclo?';
        if (cuantos(tres) !== 3) return `\`estrellas(3)\` tiene que regresar tres estrellas y regresó ${tres ? `\`${tres}\`` : 'un texto vacío'}. Revisa cuántas vueltas da el ciclo.`;
        if (cuantos(cero ?? '') !== 0) return `\`estrellas(0)\` no tiene que regresar ninguna y regresó \`${cero}\`.`;
        return String(gana).includes(lleva.trim()) ? true : `Gané con ${sobran} intentos de sobra y contestó \`${gana}\`. Falta pegarle \`estrellas(maximo - intentos)\` al mensaje.`;
      },
      bien: { titulo: 'Una función que llama a otra', texto: '`intentar` le pide las estrellas a `estrellas`. Partir un programa en funciones chicas lo hace más fácil de leer y de arreglar.' },
      solucion: `// Adivina el número
let secreto = 42;
let intentos = 0;
let jugados = [];
const maximo = 7;

function intentar(numero) {
  if (jugados.includes(numero)) {
    return "Ese ya lo dijiste";
  }
  jugados.push(numero);
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Adivinaste en " + intentos + " intentos! " + estrellas(maximo - intentos);
  }
  if (intentos === maximo) {
    return "Se acabaron los intentos. Era el " + secreto;
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}

function estrellas(sobran) {
  let texto = "";
  for (let i = 1; i <= sobran; i++) {
    texto = texto + "★";
  }
  return texto;
}
`
    },
    {
      titulo: 'Que nadie sepa el secreto',
      tema: '1.6',
      meta: 'El secreto sale al azar, del 1 al 100. Y con la función `reiniciar()` empieza otra partida: secreto nuevo, `intentos` en 0 y `jugados` vacía.',
      ejemplo: {
        texto: 'Esto es nuevo. `Math.random()` da un número al azar entre 0 y 1, con decimales. Así se tira un dado, que va del 1 al 6:',
        codigo: 'const dado = Math.floor(Math.random() * 6) + 1;'
      },
      como: [
        'Escribe una función `alAzar()` que haga lo mismo que el dado, pero con 100: `return Math.floor(Math.random() * 100) + 1;`.',
        'Arriba, cambia el 42: `let secreto = alAzar();`.',
        'Escribe `function reiniciar() {` y, adentro, tres renglones: `secreto = alAzar();`, `intentos = 0;` y `jugados = [];`.'
      ],
      prueba: `const primero = secreto; if (typeof reiniciar !== "function") return { hay: false, primero };
        intentar(primero === 1 ? 2 : 1); const veces = []; for (let i = 0; i < 80; i++) { reiniciar(); veces.push(secreto); }
        return { hay: true, primero, veces, van: intentos, quedan: jugados.length };`,
      revisa: ({ hay, primero, veces = [], van, quedan }, { codigo, libre }) => {
        if (/\blet\s+secreto\s*=\s*\d/.test(codigo)) return 'Arriba, `secreto` todavía empieza siempre en el mismo número. Ponle uno al azar.';
        const secretos = [primero ?? null, ...veces];
        if (secretos.includes(null)) return 'A veces `secreto` se queda sin número. Revisa que `alAzar` tenga su `return` y que `Math.random()` lleve sus paréntesis.';
        const raro = secretos.find((n) => !Number.isInteger(n) || n < 1 || (!libre && n > 100));
        if (raro !== undefined) return Number.isInteger(raro) ? `Salió ${raro}, y tiene que ser del 1 al 100. Multiplica por 100, quita los decimales y luego suma 1.` : `Salió ${raro}. Con decimales nadie lo adivina: quítalos con \`Math.floor\`.`;
        if (!hay) return 'No encuentro la función `reiniciar`. Se crea con `function reiniciar() {`.';
        if (new Set(veces).size < 3) return 'Empecé 80 partidas y el secreto casi no cambia. Dentro de `reiniciar`, saca otro número al azar.';
        if (van !== 0) return `Después de reiniciar, \`intentos\` vale ${van} y tiene que regresar a 0.`;
        return quedan === 0 ? true : 'Después de reiniciar, la lista `jugados` todavía tiene números. Déjala vacía.';
      },
      bien: { titulo: 'Ya ni tú sabes cuál es', texto: 'Empecé 80 partidas y siempre salió un número del 1 al 100. Juega una de verdad.' },
      solucion: `// Adivina el número
let secreto = alAzar();
let intentos = 0;
let jugados = [];
const maximo = 7;

function alAzar() {
  return Math.floor(Math.random() * 100) + 1;
}

function reiniciar() {
  secreto = alAzar();
  intentos = 0;
  jugados = [];
}

function intentar(numero) {
  if (jugados.includes(numero)) {
    return "Ese ya lo dijiste";
  }
  jugados.push(numero);
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Adivinaste en " + intentos + " intentos! " + estrellas(maximo - intentos);
  }
  if (intentos === maximo) {
    return "Se acabaron los intentos. Era el " + secreto;
  }
  if (secreto > numero) {
    return "Es más grande";
  }
  return "Es más chico";
}

function estrellas(sobran) {
  let texto = "";
  for (let i = 1; i <= sobran; i++) {
    texto = texto + "★";
  }
  return texto;
}
`
    },
    {
      titulo: 'Hazlo tuyo',
      libre: true,
      partida: true,
      meta: 'El juego ya está completo. Cambia los mensajes por los que tú dirías y agrégale lo que quieras. Luego juega una partida hasta ganar o perder.',
      como: [
        'Cambia aunque sea un mensaje, sin borrar las comillas.',
        'Si ganas al primer intento, que diga algo especial: `if (intentos === 1)`.',
        'Que Esc diga caliente si estás cerca. Con `Math.abs(secreto - numero)` sabes cuánto falta.',
        'Hazlo más difícil: del 1 al 1000 y con 10 intentos.'
      ],
      revisa: (_, { codigo }) => (/"Es más grande"/.test(codigo) && /"Es más chico"/.test(codigo) && /"¡Adivinaste en "/.test(codigo)
        ? 'Todavía tiene los mensajes de siempre. Cambia aunque sea uno por algo que tú dirías.' : true),
      bien: { titulo: 'Nadie más tiene uno igual', texto: 'Ahora juega una partida completa, hasta ganar o perder. Con eso terminas el proyecto.' },
      solucion: `// Adivina el número
let secreto = alAzar();
let intentos = 0;
let jugados = [];
const maximo = 7;

function alAzar() {
  return Math.floor(Math.random() * 100) + 1;
}

function reiniciar() {
  secreto = alAzar();
  intentos = 0;
  jugados = [];
}

function intentar(numero) {
  if (jugados.includes(numero)) {
    return "¿Otra vez el " + numero + "? Ese ya lo dijiste";
  }
  jugados.push(numero);
  intentos = intentos + 1;
  if (numero === secreto) {
    return "¡Me descubriste! " + estrellas(maximo - intentos);
  }
  if (intentos === maximo) {
    return "Te gané. Era el " + secreto;
  }
  if (secreto > numero) {
    return "Más arriba";
  }
  return "Más abajo";
}

function estrellas(sobran) {
  let texto = "";
  for (let i = 1; i <= sobran; i++) {
    texto = texto + "★";
  }
  return texto;
}
`
    }
  ],

  /** El juego en un solo archivo, para abrirlo en cualquier navegador y cambiarlo en VS Code. */
  pagina: (codigo) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Adivina el número</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0e5a44; color: white; font: 20px/1.4 system-ui, sans-serif; text-align: center; }
  main { padding: 24px; }
  h1 { margin: 0; }
  #dice { min-height: 64px; margin: 24px 0; font-size: 26px; font-weight: bold; }
  input, button { padding: 14px 18px; border: 0; border-radius: 12px; font: inherit; }
  input { width: 100px; text-align: center; }
  button { background: #ffb61e; color: #221a00; font-weight: bold; cursor: pointer; }
</style>
</head>
<body>
<main>
  <h1>Adivina el número</h1>
  <p id="dice">Estoy pensando en un número. ¿Cuál es?</p>
  <form id="jugar"><input id="numero" type="number" aria-label="Tu número" autofocus> <button>Probar</button></form>
  <button id="otra" hidden>Jugar otra vez</button>
</main>

<script>
// ---------- Tu programa. Cámbialo todo lo que quieras. ----------

${codigo.trim().replace(/<\/(script)/gi, '<\\/$1')}
</script>

<script>
// ---------- Esto conecta tu programa con la página. En la etapa 2 aprendes a hacerlo. ----------
{
  const parte = (id) => document.getElementById(id);
  const alTerminar = (termino) => { parte("jugar").hidden = termino; parte("otra").hidden = !termino; };
  parte("jugar").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const n = parte("numero").valueAsNumber;
    if (Number.isNaN(n)) return;
    parte("numero").value = "";
    parte("dice").textContent = intentar(n);
    if (n === secreto || intentos >= maximo) alTerminar(true);
  });
  parte("otra").addEventListener("click", () => {
    reiniciar();
    alTerminar(false);
    parte("dice").textContent = "Ya pensé en otro. ¿Cuál es?";
    parte("numero").focus();
  });
}
</script>
</body>
</html>
`
};
