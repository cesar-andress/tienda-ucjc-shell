/**
 * Afirmaciones del PDF «Fallos-Encontrados» (evaluación entre pares).
 * Cada ítem se comprueba contra el remote.js publicado (estático)
 * y, en aula/test-fallos.html, en vivo.
 *
 * Veredictos:
 *   REPRODUCIDO     — el comportamiento descrito ocurre
 *   NO_REPRODUCIDO  — no ocurre (o el código hace lo contrario)
 *   MATIZ           — mezcla partes ciertas e incorrectas
 *   MANUAL          — hace falta mirar la pantalla (responsive, etc.)
 *
 * «Obligación»: firmado = contrato; UX = opinión de pareja (no nota automática).
 */

import { EVT, VARIANTES, bajar } from './variantes-catalogo.mjs';

export const PDF =
  'https://cesar-andress.github.io/tienda-ucjc-shell/aula/Fallos-Encontrados.pdf';

const byId = Object.fromEntries(VARIANTES.map((v) => [v.id, v]));

/** Plantillas de comprobación estática sobre el JS publicado. */
export const FALLOS = [
  {
    id: 'desc-abc-traduccion',
    rol: 'descubrimiento',
    letras: ['A', 'B', 'C'],
    afirmacion:
      'A, B, C: No se envía la traducción del catálogo; la información solo llega en español.',
    obligacion: 'UX / matiz de contrato',
    async check(codigoDe) {
      const filas = [];
      for (const letra of ['a', 'b', 'c']) {
        const id = `descubrimiento-${letra}`;
        const codigo = codigoDe[id];
        const escuchaPref = codigo.includes(EVT.preferencias);
        // Nombre EN en catálogo o mapa de traducción de productos
        const tieneEn =
          /nombreEN|PRODUCTOS_EN|\.en\s*=|const EN\s*=/.test(codigo) ||
          /performance T-shirt|Hoodie|Windbreaker/i.test(codigo);
        // El payload del bus usa el nombre de catálogo (español): diseño del contrato
        const emiteNombreEs =
          /nombre:\s*(?:producto|p|prod)\.nombre\b/.test(codigo) ||
          codigo.includes('anadir-al-carrito@1');

        let veredicto;
        let evidencia;
        if (escuchaPref && tieneEn) {
          veredicto = 'MATIZ';
          evidencia =
            'UI puede traducir nombres (mapa EN + escucha preferencias). ' +
            'El evento anadir-al-carrito@1 sigue llevando el nombre de catálogo en español (contrato).';
        } else if (!tieneEn) {
          veredicto = 'REPRODUCIDO';
          evidencia = 'Sin mapa EN de productos en el remote publicado.';
        } else {
          veredicto = 'MATIZ';
          evidencia = `escucha preferencias=${escuchaPref}; mapa EN=${tieneEn}; emite nombre ES=${emiteNombreEs}`;
        }
        filas.push({ variante: id, veredicto, evidencia });
      }
      return filas;
    },
  },
  {
    id: 'desc-b-responsive',
    rol: 'descubrimiento',
    letras: ['B'],
    afirmacion:
      'B: El diseño de la ficha de producto no se adapta bien a distintos tamaños de pantalla (problema de vista responsive).',
    obligacion: 'UX',
    async check() {
      return [
        {
          variante: 'descubrimiento-b',
          veredicto: 'MANUAL',
          evidencia:
            'No automatizable con remote.js. Abrir ficha en móvil/estrecho en el shell (?descubrimiento=b).',
        },
      ];
    },
  },
  {
    id: 'desc-b-checkout-duplicados',
    rol: 'descubrimiento',
    letras: ['B'],
    afirmacion:
      'B: Al recibir checkout-iniciado@1, el sistema permite añadir productos duplicados en lugar de evitarlo.',
    obligacion: 'UX (no hay campo firmado que prohíba añadir en checkout)',
    async check(codigoDe) {
      const codigo = codigoDe['descubrimiento-b'];
      const escuchaCheckout = codigo.includes(EVT.checkout);
      // Flag de pago en curso sin bloquear la emisión de anadir
      const tieneFlag = /checkoutEnCurso|pagoEnCurso|pago en curso/i.test(codigo);
      // Heurística: si el flag existe pero anadirAlCarrito / emit anadir no lo consulta cerca
      const bloquea =
        /checkoutEnCurso\s*[)&|]/.test(codigo) ||
        /if\s*\([^)]*checkoutEnCurso[^)]*\)\s*return/.test(codigo) ||
        /checkoutEnCurso[^;]{0,80}return/.test(codigo);

      const veredicto =
        escuchaCheckout && tieneFlag && !bloquea ? 'REPRODUCIDO' : bloquea ? 'NO_REPRODUCIDO' : 'MATIZ';

      return [
        {
          variante: 'descubrimiento-b',
          veredicto,
          evidencia: bloquea
            ? 'Hay guarda que corta el añadir durante checkout.'
            : 'Escucha checkout y muestra aviso, pero anadir-al-carrito@1 sigue emitiéndose (botones activos).',
        },
      ];
    },
  },
  {
    id: 'datos-b-f5',
    rol: 'datos',
    letras: ['B'],
    afirmacion:
      'B: Al recargar la página (F5) con el usuario activo, no se limpia la sección «Mis pedidos» del usuario.',
    obligacion: 'UX (persistir sesión en F5 es el comportamiento esperado)',
    async check(codigoDe) {
      const codigo = codigoDe['datos-b'];
      const restauraSesion = /sessionStorage/.test(codigo) && /ucjc-datos-sesion/.test(codigo);
      return [
        {
          variante: 'datos-b',
          veredicto: restauraSesion ? 'MATIZ' : 'NO_REPRODUCIDO',
          evidencia: restauraSesion
            ? 'Guarda el id de sesión en sessionStorage y lo recupera al montar. F5 no debe vaciar «Mis pedidos» si la sesión sigue activa: es diseño, no fallo de contrato.'
            : 'No hay restauración de sesión en sessionStorage.',
        },
      ];
    },
  },
  {
    id: 'datos-b-filtro-sesion',
    rol: 'datos',
    letras: ['B'],
    afirmacion: 'B: Los pedidos no se filtran según la sesión del usuario activo.',
    obligacion: 'firmado (lista-pedidos por usuarioId)',
    async check(codigoDe) {
      const codigo = codigoDe['datos-b'];
      const filtra =
        /pedidosDeUsuario|userId\s*===\s*usuarioId|p\.userId\s*===\s*usuarioId/.test(codigo) ||
        (codigo.includes('usuarioId') && codigo.includes(EVT.sesion));
      return [
        {
          variante: 'datos-b',
          veredicto: filtra ? 'NO_REPRODUCIDO' : 'REPRODUCIDO',
          evidencia: filtra
            ? 'Hay filtro por usuarioId / pedidosDeUsuario y escucha sesion-cambiada@1. La afirmación de la pareja no se sostiene en el remote v0.7.0.'
            : 'No aparece filtro por usuario en el remote.',
        },
      ];
    },
  },
  {
    id: 'compra-a-seleccion-boton',
    rol: 'compra',
    letras: ['A'],
    afirmacion:
      'A: Al activarse seleccion-cambiada@1, no aparece el botón para añadir el producto al carrito.',
    obligacion: 'UX (el firmado solo exige escuchar y mostrar contexto; el botón es opcional)',
    async check(codigoDe) {
      const codigo = codigoDe['compra-a'];
      const escucha = codigo.includes(EVT.seleccion);
      // Compra A pinta <p class="seleccion">…</p> sin <button> dentro
      const plantillaSoloTexto =
        /class=["']seleccion["']/.test(codigo) &&
        !/seleccion[^`]{0,200}<button/i.test(codigo) &&
        !/\.seleccion[^}]{0,120}button/.test(codigo);

      const veredicto = escucha && plantillaSoloTexto ? 'REPRODUCIDO' : escucha ? 'NO_REPRODUCIDO' : 'MATIZ';
      return [
        {
          variante: 'compra-a',
          veredicto,
          evidencia: plantillaSoloTexto
            ? 'Escucha seleccion-cambiada@1 y pinta un <p class="seleccion"> informativo, sin botón de añadir.'
            : escucha
              ? 'Escucha selección; la plantilla no coincide con «solo texto».'
              : 'No escucha seleccion-cambiada@1.',
        },
      ];
    },
  },
  {
    id: 'identidad-a-idioma',
    rol: 'identidad',
    letras: ['A'],
    afirmacion:
      'A: Al cambiar de idioma, solo se dispara el evento, pero la interfaz no se traduce ni se guarda la preferencia del usuario.',
    obligacion: 'firmado (emitir preferencias) + UX (traducir chrome propio)',
    async check(codigoDe) {
      const codigo = codigoDe['identidad-a'];
      const guardaLS =
        /localStorage/.test(codigo) &&
        (/ucjc-identidad:preferencias|preferencias/.test(codigo) || /setItem/.test(codigo));
      const emite = codigo.includes(EVT.preferencias);
      // Chrome de Identidad: literales en español en la vista de login/perfil
      const chromeEs =
        /Iniciar sesi[oó]n|Idioma|Densidad|Cerrar sesi[oó]n/.test(codigo) &&
        !/Signed in|Sign in|Language/.test(codigo);

      let veredicto;
      let evidencia;
      if (emite && guardaLS && chromeEs) {
        veredicto = 'MATIZ';
        evidencia =
          'Sí guarda en localStorage y emite preferencias-cambiadas@1. ' +
          'El chrome de Identidad (login, etiquetas) permanece en español; la traducción de catálogo la hace Descubrimiento al recibir el evento.';
      } else if (!guardaLS) {
        veredicto = 'REPRODUCIDO';
        evidencia = 'No se ve persistencia de preferencias en localStorage.';
      } else {
        veredicto = 'MATIZ';
        evidencia = `emite=${emite} guardaLS=${guardaLS} chromeEs=${chromeEs}`;
      }
      return [{ variante: 'identidad-a', veredicto, evidencia }];
    },
  },
  {
    id: 'identidad-a-vistos',
    rol: 'identidad',
    letras: ['A'],
    afirmacion:
      'A: Al cambiar de producto (seleccion-cambiada@1), no se guarda en el historial de «últimos vistos» después de cerrar sesión o recargar la página.',
    obligacion: 'UX',
    async check(codigoDe) {
      const codigo = codigoDe['identidad-a'];
      const escuchaSel = codigo.includes(EVT.seleccion);
      // visto en memoria; no hay clave localStorage para vistos
      const vistoEnLS = /localStorage[^;]{0,80}visto|visto[^;]{0,80}localStorage|ucjc-identidad:vistos/.test(
        codigo,
      );
      const limpiaAlSalir = /visto\s*=\s*null|#visto\s*=\s*null/.test(codigo) || /cerrarSesión|cerrarSesion|logout/i.test(codigo);

      const veredicto =
        escuchaSel && !vistoEnLS ? 'REPRODUCIDO' : vistoEnLS ? 'NO_REPRODUCIDO' : 'MATIZ';

      return [
        {
          variante: 'identidad-a',
          veredicto,
          evidencia: vistoEnLS
            ? 'Hay persistencia de vistos en localStorage.'
            : 'El último visto vive en memoria de la pieza; al cerrar sesión se anula y no sobrevive a F5.',
          nota: limpiaAlSalir ? 'limpia al cerrar sesión' : undefined,
        },
      ];
    },
  },
  {
    id: 'identidad-a-redirect-login',
    rol: 'identidad',
    letras: ['A'],
    afirmacion:
      'A: Si el usuario no tiene sesión iniciada, el sistema no lo redirige ni abre la pantalla de inicio de sesión automáticamente.',
    obligacion: 'UX (ningún firmado exige redirect automático)',
    async check(codigoDe) {
      const codigo = codigoDe['identidad-a'];
      const auto =
        /location\.href|location\.assign|history\.pushState|abrirLogin|forzarLogin|redirect/i.test(
          codigo,
        ) && /checkout|sin sesi|no autenticado/i.test(codigo);

      return [
        {
          variante: 'identidad-a',
          veredicto: auto ? 'NO_REPRODUCIDO' : 'REPRODUCIDO',
          evidencia: auto
            ? 'Hay lógica de redirección / apertura forzada de login.'
            : 'No hay redirect automático al login. Compra deshabilita confirmar sin sesión; Identidad no se abre sola.',
        },
      ];
    },
  },
];

export async function cargarRemotos() {
  const ids = [
    'descubrimiento-a',
    'descubrimiento-b',
    'descubrimiento-c',
    'compra-a',
    'identidad-a',
    'datos-b',
  ];
  const out = {};
  for (const id of ids) {
    const v = byId[id];
    if (!v) throw new Error(`variante desconocida: ${id}`);
    out[id] = await bajar(v.url);
  }
  return out;
}

export async function ejecutarEstatico() {
  const codigoDe = await cargarRemotos();
  const filas = [];
  for (const f of FALLOS) {
    const resultados = await f.check(codigoDe);
    for (const r of resultados) {
      filas.push({
        id: f.id,
        afirmacion: f.afirmacion,
        obligacion: f.obligacion,
        ...r,
      });
    }
  }
  return filas;
}

export function resumen(filas) {
  const cont = { REPRODUCIDO: 0, NO_REPRODUCIDO: 0, MATIZ: 0, MANUAL: 0 };
  for (const f of filas) cont[f.veredicto] = (cont[f.veredicto] || 0) + 1;
  return cont;
}
