/** Catálogo de variantes para la demo publicada (Pages). */
export const EVT = {
  sesion: 'ucjc:identidad:sesion-cambiada@1',
  anadir: 'ucjc:descubrimiento:anadir-al-carrito@1',
  pedido1: 'ucjc:compra:pedido-confirmado@1',
  pedido2: 'ucjc:compra:pedido-confirmado@2',
  campana: 'ucjc:descubrimiento:campana-cambiada@1',
  moneda: 'ucjc:descubrimiento:moneda-cambiada@1',
  carrito: 'ucjc:compra:carrito-cambiado@1',
  preferencias: 'ucjc:identidad:preferencias-cambiadas@1',
  seleccion: 'ucjc:descubrimiento:seleccion-cambiada@1',
  checkout: 'ucjc:compra:checkout-iniciado@1',
  lista: 'ucjc:datos:lista-pedidos-cambiada@1',
};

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

export const CRITERIO_COMPRA =
  '1) escucha seleccion-cambiada@1 · 2) reemite carrito-cambiado@1 al cambiar moneda';

export const VARIANTES = [
  {
    id: 'identidad-a',
    rol: 'identidad',
    letra: 'A',
    version: '0.3.1',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.1/remote.js',
  },
  {
    id: 'identidad-b',
    rol: 'identidad',
    letra: 'B',
    version: '0.5.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-identidad-plus/v0.5.0/remote.js',
  },
  {
    id: 'descubrimiento-a',
    rol: 'descubrimiento',
    letra: 'A',
    version: '0.2.31',
    enShell: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.31/remote.js',
  },
  {
    id: 'descubrimiento-b',
    rol: 'descubrimiento',
    letra: 'B',
    version: '0.2.1',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js',
  },
  {
    id: 'descubrimiento-c',
    rol: 'descubrimiento',
    letra: 'C',
    version: '0.4.0',
    enShell: true,
    url: 'https://juampee.github.io/descubrimiento-muy-mejorado/v0.4.0/remote.js',
  },
  {
    id: 'compra-a',
    rol: 'compra',
    letra: 'A',
    version: '0.3.1',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.1/remote.js',
  },
  {
    id: 'compra-b',
    rol: 'compra',
    letra: 'B',
    version: '0.4.1',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.4.1/remote.js',
  },
  {
    id: 'compra-c',
    rol: 'compra',
    letra: 'C',
    version: '0.4.15',
    enShell: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-compra/v0.4.15/remote.js',
  },
  {
    id: 'datos-a',
    rol: 'datos',
    letra: 'A',
    version: '0.4.0',
    enShell: false,
    url: 'https://hansjeffas.github.io/tienda-ucjc-datos/v0.4.0/remote.js',
  },
  {
    id: 'datos-b',
    rol: 'datos',
    letra: 'B',
    version: '0.7.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-datos-alt2/v0.7.0/remote.js',
  },
];

export function faltan(texto, nombres) {
  return nombres.filter((n) => !texto.includes(n));
}

export function informeContratos(v, codigo) {
  const rol = ROL[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  return {
    ok: faltaEmite.length === 0 && faltaEscucha.length === 0,
    faltaEmite,
    faltaEscucha,
  };
}
