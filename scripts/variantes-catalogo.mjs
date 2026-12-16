/**
 * Catálogo único de variantes A/B/C (corte shell v0.3.25 · 16/12).
 * Usado por test-contratos-pages, test-todas-variantes y la página de aula.
 *
 * Comprueba permanencia (@1 + cinco 09/12) y contratos @2 firmados 14/12
 * (deadline Pages 16/12): anadir@2 · carrito@2 · lista@2.
 */

export const EVT = {
  sesion: 'ucjc:identidad:sesion-cambiada@1',
  anadir: 'ucjc:descubrimiento:anadir-al-carrito@1',
  anadir2: 'ucjc:descubrimiento:anadir-al-carrito@2',
  pedido1: 'ucjc:compra:pedido-confirmado@1',
  pedido2: 'ucjc:compra:pedido-confirmado@2',
  campana: 'ucjc:descubrimiento:campana-cambiada@1',
  moneda: 'ucjc:descubrimiento:moneda-cambiada@1',
  carrito: 'ucjc:compra:carrito-cambiado@1',
  carrito2: 'ucjc:compra:carrito-cambiado@2',
  preferencias: 'ucjc:identidad:preferencias-cambiadas@1',
  seleccion: 'ucjc:descubrimiento:seleccion-cambiada@1',
  checkout: 'ucjc:compra:checkout-iniciado@1',
  lista: 'ucjc:datos:lista-pedidos-cambiada@1',
  lista2: 'ucjc:datos:lista-pedidos-cambiada@2',
};

/** Permanencia: emite / escucha @1 (+ pedido@2 en Compra/Datos). */
export const ROL = {
  identidad: {
    emite: [EVT.sesion, EVT.preferencias],
    escucha: [EVT.seleccion, EVT.checkout, EVT.lista, EVT.carrito],
  },
  descubrimiento: {
    emite: [EVT.anadir, EVT.campana, EVT.moneda, EVT.seleccion],
    escucha: [EVT.carrito, EVT.preferencias, EVT.checkout, EVT.lista],
  },
  compra: {
    emite: [EVT.pedido2, EVT.carrito, EVT.checkout],
    escucha: [
      EVT.sesion,
      EVT.anadir,
      EVT.campana,
      EVT.moneda,
      EVT.preferencias,
      EVT.seleccion,
      EVT.lista,
    ],
  },
  datos: {
    emite: [EVT.lista],
    escucha: [
      EVT.sesion,
      EVT.pedido1,
      EVT.pedido2,
      EVT.campana,
      EVT.moneda,
      EVT.carrito,
      EVT.preferencias,
      EVT.seleccion,
      EVT.checkout,
    ],
  },
};

/**
 * Contratos @2 firmados 14/12 (PRACTICA-FINAL · deadline Pages 16/12).
 * Se exigen además de ROL para la nota completa.
 */
export const ROL_AT2 = {
  identidad: {
    emite: [],
    escucha: [EVT.carrito2, EVT.lista2],
  },
  descubrimiento: {
    emite: [EVT.anadir2],
    escucha: [EVT.carrito2, EVT.lista2],
  },
  compra: {
    emite: [EVT.carrito2],
    escucha: [EVT.anadir2, EVT.lista2],
  },
  datos: {
    emite: [EVT.lista2],
    escucha: [EVT.carrito2],
  },
};

/** Variantes en shell que aún no tienen @2 (deadline Pages 16/12). */
export const FALLAN_AT2_ESPERADO = [];

/** Fuera del shell / huecos conocidos. */
export const FALLAN_BASE_ESPERADO = [];

/** Custom elements por rol (contrato de carga). */
export const CE = {
  identidad: 'ucjc-identidad',
  descubrimiento: 'ucjc-descubrimiento',
  compra: 'ucjc-compra',
  datos: 'ucjc-pedidos',
};

/**
 * Sitios = combinaciones A/B/C distintas (query del shell).
 * Cada uno se prueba como tienda completa (4 piezas).
 */
export const SITIOS = [
  {
    id: 'sitio-defecto',
    nombre: 'Defecto (A·A·A·B)',
    query: '',
    piezas: { identidad: 'a', descubrimiento: 'a', compra: 'a', datos: 'b' },
  },
  {
    id: 'sitio-16-juan-c',
    nombre: 'Integración 16/12 (B·C·C·B)',
    query: '?identidad=b&descubrimiento=c&compra=c&datos=b',
    piezas: { identidad: 'b', descubrimiento: 'c', compra: 'c', datos: 'b' },
  },
  {
    id: 'sitio-16-juan-b',
    nombre: 'Integración 16/12 (B·C·B·B)',
    query: '?identidad=b&descubrimiento=c&compra=b&datos=b',
    piezas: { identidad: 'b', descubrimiento: 'c', compra: 'b', datos: 'b' },
  },
  {
    id: 'sitio-g1',
    nombre: 'Identidad A · Descubrimiento A · Compra B · Datos B',
    query: '?identidad=a&descubrimiento=a&compra=b&datos=b',
    piezas: { identidad: 'a', descubrimiento: 'a', compra: 'b', datos: 'b' },
  },
  {
    id: 'sitio-g2',
    nombre: 'Identidad A · Descubrimiento C · Compra C · Datos B',
    query: '?identidad=a&descubrimiento=c&compra=c&datos=b',
    piezas: { identidad: 'a', descubrimiento: 'c', compra: 'c', datos: 'b' },
  },
  {
    id: 'sitio-at2-mix',
    nombre: 'Identidad B · Descubrimiento A · Compra B · Datos B',
    query: '?identidad=b&descubrimiento=a&compra=b&datos=b',
    piezas: { identidad: 'b', descubrimiento: 'a', compra: 'b', datos: 'b' },
  },
  {
    id: 'sitio-g3',
    nombre: 'Identidad A · Descubrimiento B · Compra A · Datos B',
    query: '?identidad=a&descubrimiento=b&compra=a&datos=b',
    piezas: { identidad: 'a', descubrimiento: 'b', compra: 'a', datos: 'b' },
  },
  {
    id: 'sitio-g4',
    nombre: 'Identidad A · Descubrimiento A · Compra A · Datos A',
    query: '?identidad=a&descubrimiento=a&compra=a&datos=a',
    piezas: { identidad: 'a', descubrimiento: 'a', compra: 'a', datos: 'a' },
  },
];

export function varianteDe(rol, letra) {
  const id = `${rol}-${String(letra).toLowerCase()}`;
  return VARIANTES.find((v) => v.id === id);
}

export function piezasDeSitio(sitio) {
  return {
    identidad: varianteDe('identidad', sitio.piezas.identidad),
    descubrimiento: varianteDe('descubrimiento', sitio.piezas.descubrimiento),
    compra: varianteDe('compra', sitio.piezas.compra),
    datos: varianteDe('datos', sitio.piezas.datos),
  };
}

/**
 * Campos / literales que el remote debe llevar si emite @2
 * (evidencia estática del detail firmado).
 */
export function informeCamposAt2(v, codigo) {
  const fallos = [];
  if (v.rol === 'descubrimiento' && codigo.includes(EVT.anadir2)) {
    if (!/"moneda"|moneda:/.test(codigo)) {
      fallos.push('anadir@2 sin rastro de campo moneda');
    }
  }
  if (v.rol === 'compra' && codigo.includes(EVT.carrito2)) {
    if (!/"moneda"|moneda:/.test(codigo)) {
      fallos.push('carrito@2 sin rastro de campo moneda');
    }
  }
  if (v.rol === 'datos' && codigo.includes(EVT.lista2)) {
    for (const campo of ['causa', 'revision']) {
      if (!codigo.includes(campo)) fallos.push(`lista@2 sin «${campo}»`);
    }
    for (const causa of ['carga', 'pedido', 'logout', 'login']) {
      if (!codigo.includes(`"${causa}"`) && !codigo.includes(`'${causa}'`)) {
        fallos.push(`lista@2 sin causa «${causa}»`);
      }
    }
  }
  // Campus (presentacion-campus@1) — todas
  const campus =
    codigo.includes('ucjcCampus') ||
    codigo.includes('--ucjc-') ||
    codigo.includes('adoptar');
  if (!campus) fallos.push('sin rastro presentacion-campus (ucjcCampus/--ucjc-)');

  return { ok: fallos.length === 0, fallos };
}
/**
 * Reemite carrito al cambiar moneda (estático sobre remote.js minificado):
 * - Compra A / B≥0.5.0: Object.hasOwn(...) && m !== this.#x && (this.#x = m, this.#fn())
 * - Compra C≥0.4.18: m in MONEDAS ? m !== this.#x && (this.#x = m, this.#pintar(), this.#notificar())
 */
export const RE_MONEDA_REEMITE = new RegExp(
  String.raw`Object\.hasOwn\([^)]+\)\s*&&\s*\w+\s*!==\s*this\.#\w+\s*&&\s*\(this\.#\w+\s*=\s*\w+,\s*this\.#\w+\(\)` +
    String.raw`|` +
    String.raw`\w+\s+in\s+\w+\s*\?\s*\w+\s*!==\s*this\.#\w+\s*&&\s*\(this\.#\w+\s*=\s*\w+,\s*this\.#\w+\(\)(?:,\s*this\.#\w+\(\))+`,
);

/** Compra B v0.4.1 (histórico): al cambiar moneda solo pinta. */
export const RE_MONEDA_SOLO_PINTA =
  /Object\.hasOwn\([^)]+\)\s*\?\s*\(this\.#\w+\s*=\s*\w+,\s*this\.#\w+\(\)\)\s*:\s*console\.warn\(`\[compra\]/;

/** Criterio extra Compra (mismo para A/B/C). */
export const CRITERIO_COMPRA = {
  seleccion: EVT.seleccion,
  carrito: EVT.carrito,
  texto:
    '1) escucha seleccion-cambiada@1 · 2) reemite carrito-cambiado@1 al cambiar moneda',
};

export const VARIANTES = [
  {
    id: 'identidad-a',
    rol: 'identidad',
    letra: 'A',
    version: '0.3.3',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.3/remote.js',
  },
  {
    id: 'identidad-b',
    rol: 'identidad',
    letra: 'B',
    version: '0.6.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-identidad-plus/v0.6.0/remote.js',
  },
  {
    id: 'descubrimiento-a',
    rol: 'descubrimiento',
    letra: 'A',
    version: '0.2.34',
    enShell: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.34/remote.js',
  },
  {
    id: 'descubrimiento-b',
    rol: 'descubrimiento',
    letra: 'B',
    version: '0.2.4',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.4/remote.js',
  },
  {
    id: 'descubrimiento-c',
    rol: 'descubrimiento',
    letra: 'C',
    version: '0.5.0',
    enShell: true,
    url: 'https://juampee.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js',
  },
  {
    id: 'compra-a',
    rol: 'compra',
    letra: 'A',
    version: '0.3.3',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.3/remote.js',
  },
  {
    id: 'compra-b',
    rol: 'compra',
    letra: 'B',
    version: '0.5.1',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js',
  },
  {
    id: 'compra-c',
    rol: 'compra',
    letra: 'C',
    version: '0.4.18',
    enShell: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-compra/v0.4.18/remote.js',
  },
  {
    id: 'datos-a',
    rol: 'datos',
    letra: 'A',
    version: '0.5.0',
    enShell: true,
    url: 'https://hansjeffas.github.io/tienda-ucjc-datos/v0.5.0/remote.js',
  },
  {
    id: 'datos-b',
    rol: 'datos',
    letra: 'B',
    version: '0.8.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-datos-alt2/v0.8.0/remote.js',
  },
];

export function faltan(texto, nombres) {
  return nombres.filter((n) => !texto.includes(n));
}

export function informeContratos(v, codigo) {
  const rol = ROL[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  const ok = faltaEmite.length === 0 && faltaEscucha.length === 0;
  return { ok, faltaEmite, faltaEscucha, bytes: codigo.length };
}

/** Contratos @2 (anadir / carrito / lista). */
export function informeAt2(v, codigo) {
  const rol = ROL_AT2[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  const ok = faltaEmite.length === 0 && faltaEscucha.length === 0;
  return { ok, faltaEmite, faltaEscucha };
}

/** Permanencia + @2 (+ criterio Compra si aplica). */
export function informeCompleto(v, codigo) {
  const contratos = informeContratos(v, codigo);
  const at2 = informeAt2(v, codigo);
  const compra =
    v.rol === 'compra' ? informeCompraExtra(codigo) : { ok: true, detalle: '' };
  const ok = contratos.ok && at2.ok && compra.ok;
  return { contratos, at2, compra, ok, bytes: codigo.length };
}

/** Criterio Compra A/B/C (estático sobre remote.js). */
export function informeCompraExtra(codigo) {
  const seleccion = codigo.includes(EVT.seleccion);
  const soloPinta = RE_MONEDA_SOLO_PINTA.test(codigo);
  const reemitePatron = RE_MONEDA_REEMITE.test(codigo);
  const reemite = reemitePatron && !soloPinta;
  const ok = seleccion && reemite;
  const fallos = [];
  if (!seleccion) fallos.push(`no escucha ${EVT.seleccion}`);
  if (!reemite) {
    fallos.push(
      soloPinta
        ? `pinta al cambiar moneda pero NO reemite ${EVT.carrito}`
        : `NO reemite ${EVT.carrito} al cambiar moneda`,
    );
  }
  return {
    ok,
    seleccion,
    reemite,
    detalle: ok
      ? `escucha selección · reemite ${EVT.carrito} al cambiar moneda`
      : fallos.join(' · '),
  };
}

export async function bajar(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al pedir ${url}`);
  }
  return res.text();
}
