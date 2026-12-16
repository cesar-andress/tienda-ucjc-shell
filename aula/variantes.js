/** Catálogo de variantes para la demo publicada (Pages). Generado desde scripts/variantes-catalogo.mjs */
export const EVT = {
  "sesion": "ucjc:identidad:sesion-cambiada@1",
  "anadir": "ucjc:descubrimiento:anadir-al-carrito@1",
  "anadir2": "ucjc:descubrimiento:anadir-al-carrito@2",
  "pedido1": "ucjc:compra:pedido-confirmado@1",
  "pedido2": "ucjc:compra:pedido-confirmado@2",
  "campana": "ucjc:descubrimiento:campana-cambiada@1",
  "moneda": "ucjc:descubrimiento:moneda-cambiada@1",
  "carrito": "ucjc:compra:carrito-cambiado@1",
  "carrito2": "ucjc:compra:carrito-cambiado@2",
  "preferencias": "ucjc:identidad:preferencias-cambiadas@1",
  "seleccion": "ucjc:descubrimiento:seleccion-cambiada@1",
  "checkout": "ucjc:compra:checkout-iniciado@1",
  "lista": "ucjc:datos:lista-pedidos-cambiada@1",
  "lista2": "ucjc:datos:lista-pedidos-cambiada@2"
};
export const ROL = {
  "identidad": {
    "emite": [
      "ucjc:identidad:sesion-cambiada@1",
      "ucjc:identidad:preferencias-cambiadas@1"
    ],
    "escucha": [
      "ucjc:descubrimiento:seleccion-cambiada@1",
      "ucjc:compra:checkout-iniciado@1",
      "ucjc:datos:lista-pedidos-cambiada@1",
      "ucjc:compra:carrito-cambiado@1"
    ]
  },
  "descubrimiento": {
    "emite": [
      "ucjc:descubrimiento:anadir-al-carrito@1",
      "ucjc:descubrimiento:campana-cambiada@1",
      "ucjc:descubrimiento:moneda-cambiada@1",
      "ucjc:descubrimiento:seleccion-cambiada@1"
    ],
    "escucha": [
      "ucjc:compra:carrito-cambiado@1",
      "ucjc:identidad:preferencias-cambiadas@1",
      "ucjc:compra:checkout-iniciado@1",
      "ucjc:datos:lista-pedidos-cambiada@1"
    ]
  },
  "compra": {
    "emite": [
      "ucjc:compra:pedido-confirmado@2",
      "ucjc:compra:carrito-cambiado@1",
      "ucjc:compra:checkout-iniciado@1"
    ],
    "escucha": [
      "ucjc:identidad:sesion-cambiada@1",
      "ucjc:descubrimiento:anadir-al-carrito@1",
      "ucjc:descubrimiento:campana-cambiada@1",
      "ucjc:descubrimiento:moneda-cambiada@1",
      "ucjc:identidad:preferencias-cambiadas@1",
      "ucjc:descubrimiento:seleccion-cambiada@1",
      "ucjc:datos:lista-pedidos-cambiada@1"
    ]
  },
  "datos": {
    "emite": [
      "ucjc:datos:lista-pedidos-cambiada@1"
    ],
    "escucha": [
      "ucjc:identidad:sesion-cambiada@1",
      "ucjc:compra:pedido-confirmado@1",
      "ucjc:compra:pedido-confirmado@2",
      "ucjc:descubrimiento:campana-cambiada@1",
      "ucjc:descubrimiento:moneda-cambiada@1",
      "ucjc:compra:carrito-cambiado@1",
      "ucjc:identidad:preferencias-cambiadas@1",
      "ucjc:descubrimiento:seleccion-cambiada@1",
      "ucjc:compra:checkout-iniciado@1"
    ]
  }
};
export const ROL_AT2 = {
  "identidad": {
    "emite": [],
    "escucha": [
      "ucjc:compra:carrito-cambiado@2",
      "ucjc:datos:lista-pedidos-cambiada@2"
    ]
  },
  "descubrimiento": {
    "emite": [
      "ucjc:descubrimiento:anadir-al-carrito@2"
    ],
    "escucha": [
      "ucjc:compra:carrito-cambiado@2",
      "ucjc:datos:lista-pedidos-cambiada@2"
    ]
  },
  "compra": {
    "emite": [
      "ucjc:compra:carrito-cambiado@2"
    ],
    "escucha": [
      "ucjc:descubrimiento:anadir-al-carrito@2",
      "ucjc:datos:lista-pedidos-cambiada@2"
    ]
  },
  "datos": {
    "emite": [
      "ucjc:datos:lista-pedidos-cambiada@2"
    ],
    "escucha": [
      "ucjc:compra:carrito-cambiado@2"
    ]
  }
};
export const SITIOS = [
  {
    "id": "sitio-defecto",
    "nombre": "Defecto (A·A·A·B)",
    "query": "",
    "piezas": {
      "identidad": "a",
      "descubrimiento": "a",
      "compra": "a",
      "datos": "b"
    }
  },
  {
    "id": "sitio-16-juan-c",
    "nombre": "Integración 16/12 (B·C·C·B)",
    "query": "?identidad=b&descubrimiento=c&compra=c&datos=b",
    "piezas": {
      "identidad": "b",
      "descubrimiento": "c",
      "compra": "c",
      "datos": "b"
    }
  },
  {
    "id": "sitio-16-juan-b",
    "nombre": "Integración 16/12 (B·C·B·B)",
    "query": "?identidad=b&descubrimiento=c&compra=b&datos=b",
    "piezas": {
      "identidad": "b",
      "descubrimiento": "c",
      "compra": "b",
      "datos": "b"
    }
  },
  {
    "id": "sitio-g1",
    "nombre": "Identidad A · Descubrimiento A · Compra B · Datos B",
    "query": "?identidad=a&descubrimiento=a&compra=b&datos=b",
    "piezas": {
      "identidad": "a",
      "descubrimiento": "a",
      "compra": "b",
      "datos": "b"
    }
  },
  {
    "id": "sitio-g2",
    "nombre": "Identidad A · Descubrimiento C · Compra C · Datos B",
    "query": "?identidad=a&descubrimiento=c&compra=c&datos=b",
    "piezas": {
      "identidad": "a",
      "descubrimiento": "c",
      "compra": "c",
      "datos": "b"
    }
  },
  {
    "id": "sitio-at2-mix",
    "nombre": "Identidad B · Descubrimiento A · Compra B · Datos B",
    "query": "?identidad=b&descubrimiento=a&compra=b&datos=b",
    "piezas": {
      "identidad": "b",
      "descubrimiento": "a",
      "compra": "b",
      "datos": "b"
    }
  },
  {
    "id": "sitio-g3",
    "nombre": "Identidad A · Descubrimiento B · Compra A · Datos B",
    "query": "?identidad=a&descubrimiento=b&compra=a&datos=b",
    "piezas": {
      "identidad": "a",
      "descubrimiento": "b",
      "compra": "a",
      "datos": "b"
    }
  },
  {
    "id": "sitio-g4",
    "nombre": "Identidad A · Descubrimiento A · Compra A · Datos A",
    "query": "?identidad=a&descubrimiento=a&compra=a&datos=a",
    "piezas": {
      "identidad": "a",
      "descubrimiento": "a",
      "compra": "a",
      "datos": "a"
    }
  }
];
export const FALLAN_AT2_ESPERADO = [];
export const FALLAN_BASE_ESPERADO = [];
export const CRITERIO_COMPRA = "1) escucha seleccion-cambiada@1 · 2) reemite carrito-cambiado@1 al cambiar moneda";
export const VARIANTES = [
  {
    "id": "identidad-a",
    "rol": "identidad",
    "letra": "A",
    "version": "0.3.3",
    "enShell": true,
    "url": "https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.3/remote.js"
  },
  {
    "id": "identidad-b",
    "rol": "identidad",
    "letra": "B",
    "version": "0.6.0",
    "enShell": true,
    "url": "https://juampee.github.io/ucjc-identidad-plus/v0.6.0/remote.js"
  },
  {
    "id": "descubrimiento-a",
    "rol": "descubrimiento",
    "letra": "A",
    "version": "0.2.34",
    "enShell": true,
    "url": "https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.34/remote.js"
  },
  {
    "id": "descubrimiento-b",
    "rol": "descubrimiento",
    "letra": "B",
    "version": "0.2.3",
    "enShell": true,
    "url": "https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.3/remote.js"
  },
  {
    "id": "descubrimiento-c",
    "rol": "descubrimiento",
    "letra": "C",
    "version": "0.5.0",
    "enShell": true,
    "url": "https://juampee.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js"
  },
  {
    "id": "compra-a",
    "rol": "compra",
    "letra": "A",
    "version": "0.3.3",
    "enShell": true,
    "url": "https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.3/remote.js"
  },
  {
    "id": "compra-b",
    "rol": "compra",
    "letra": "B",
    "version": "0.5.1",
    "enShell": true,
    "url": "https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js"
  },
  {
    "id": "compra-c",
    "rol": "compra",
    "letra": "C",
    "version": "0.4.18",
    "enShell": true,
    "url": "https://dani84mol.github.io/tienda-ucjc-compra/v0.4.18/remote.js"
  },
  {
    "id": "datos-a",
    "rol": "datos",
    "letra": "A",
    "version": "0.5.0",
    "enShell": true,
    "url": "https://hansjeffas.github.io/tienda-ucjc-datos/v0.5.0/remote.js"
  },
  {
    "id": "datos-b",
    "rol": "datos",
    "letra": "B",
    "version": "0.8.0",
    "enShell": true,
    "url": "https://juampee.github.io/ucjc-datos-alt2/v0.8.0/remote.js"
  }
];
export function faltan(texto, nombres) {
  return nombres.filter((n) => !texto.includes(n));
}
export function informeContratos(v, codigo) {
  const rol = ROL[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  return { ok: faltaEmite.length === 0 && faltaEscucha.length === 0, faltaEmite, faltaEscucha };
}
export function informeAt2(v, codigo) {
  const rol = ROL_AT2[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  return { ok: faltaEmite.length === 0 && faltaEscucha.length === 0, faltaEmite, faltaEscucha };
}
