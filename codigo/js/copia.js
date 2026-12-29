// Copia del avance: guardarla, abrirla en otro dispositivo o empezar de cero.
import { el, tecla, ventana, aviso, bajarArchivo, plural } from './dom.js';
import { ver, copiaDelAvance, leerCopia, ponerCopia, empezarDeCero } from './estado.js';
import { NIVELES, diaDe } from './reglas.js';
import { fecha } from './piezas.js';

const cuantas = (e) => Object.values(e.lecciones).reduce((n, l) => n + NIVELES.filter((x) => l[x]).length, 0);
const resumen = (e) => `${plural(cuantas(e), 'lección hecha', 'lecciones hechas')} y ${plural(e.monedas, 'moneda', 'monedas')}`;
const hayAlgo = (e) => cuantas(e) > 0 || e.monedas > 0 || Boolean(e.perfil.nombre);

export async function guardarCopia() {
  const nombre = `tecla-avance-${diaDe(Date.now())}.json`;
  const listo = await bajarArchivo(nombre, copiaDelAvance(), 'application/json');
  aviso(listo === true ? `Busca la copia en tus descargas: ${nombre}` : listo, { dura: 7000 });
}

export function pedirCopia({ alPoner } = {}) {
  const entrada = el('input', {
    type: 'file', accept: '.json,application/json',
    onchange: async () => {
      const archivo = entrada.files[0];
      if (!archivo) return;
      const copia = leerCopia(await archivo.text());
      if (!copia) {
        aviso('Ese archivo no es una copia de Tecla. Busca uno que empiece con tecla-avance.', { dura: 7000 });
        return;
      }
      const poner = () => {
        ponerCopia(copia.estado);
        alPoner?.();
        aviso(`Listo. Ahora tienes ${resumen(ver())}.`);
      };
      if (!hayAlgo(ver())) {
        poner();
        return;
      }
      const v = ventana({
        titulo: '¿Cambiar tu avance por el de la copia?',
        contenido: [
          el('p', null, `La copia ${copia.dia ? `es del ${fecha(copia.dia)} y ` : ''}tiene ${resumen(copia.estado)}.`),
          el('p', null, `Lo que hay en este dispositivo se reemplaza: ${resumen(ver())}.`)
        ],
        teclas: [
          tecla({ tono: 'sigue', num: 'Usar la copia', onclick: () => { v.close(); poner(); } }),
          tecla({ num: 'Cancelar', onclick: () => v.close() })
        ]
      });
    }
  });
  entrada.click();
}

export function borrarTodo({ alBorrar } = {}) {
  const v = ventana({
    titulo: '¿Borrar todo tu avance?',
    contenido: [
      el('p', null, `Se borran tu perfil, tu racha y tus teclas de colección, con ${resumen(ver())}. Tus colores y tu letra se quedan.`),
      el('p', null, 'No se puede deshacer. Si lo dudas, guarda antes una copia.')
    ],
    teclas: [
      tecla({ tono: 'tomate', num: 'Borrar todo', onclick: () => { v.close(); alBorrar?.(); empezarDeCero(); location.hash = '#/inicio'; } }),
      tecla({ num: 'Guardar una copia', onclick: guardarCopia }),
      tecla({ num: 'Cancelar', onclick: () => v.close() })
    ]
  });
}
