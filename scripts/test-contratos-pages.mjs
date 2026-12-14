#!/usr/bin/env node
/**
 * Comprueba en el remote.js publicado (HTTPS) si cada variante
 * declara los eventos firmados que debe emitir y escuchar.
 *
 * Es una prueba estática: busca el nombre del evento en el bundle.
 * No sustituye la demo en el navegador (reacción visible).
 *
 *   node scripts/test-contratos-pages.mjs
 *
 * Incluye Datos A (fuera del shell) para que el fallo se vea en consola.
 * Compra C está en el shell (`v0.4.15`) con hueco conocido: no escucha selección.
 */
import assert from 'node:assert/strict';

const EVT = {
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

/** Emite / escucha obligatorios por rol (PRACTICA-FINAL · v0.2.16). */
const ROL = {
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
    escucha: [EVT.sesion, EVT.anadir, EVT.campana, EVT.moneda, EVT.preferencias, EVT.seleccion, EVT.lista],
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
 * Corte 14/12 tarde (`v0.3.18`). `enShell: false` está fuera del manifest.
 * `hueco: true` está enchufada y sigue fallando un firmado (no rompe el proceso).
 */
const VARIANTES = [
  {
    id: 'identidad-a',
    rol: 'identidad',
    version: '0.3.1',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.1/remote.js',
  },
  {
    id: 'identidad-b',
    rol: 'identidad',
    version: '0.5.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-identidad-plus/v0.5.0/remote.js',
  },
  {
    id: 'descubrimiento-a',
    rol: 'descubrimiento',
    version: '0.2.31',
    enShell: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.31/remote.js',
  },
  {
    id: 'descubrimiento-b',
    rol: 'descubrimiento',
    version: '0.2.1',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js',
  },
  {
    id: 'descubrimiento-c',
    rol: 'descubrimiento',
    version: '0.4.0',
    enShell: true,
    url: 'https://juampee.github.io/descubrimiento-muy-mejorado/v0.4.0/remote.js',
  },
  {
    id: 'compra-a',
    rol: 'compra',
    version: '0.3.1',
    enShell: true,
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.1/remote.js',
  },
  {
    id: 'compra-b',
    rol: 'compra',
    version: '0.4.1',
    enShell: true,
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.4.1/remote.js',
  },
  {
    id: 'compra-c',
    rol: 'compra',
    version: '0.4.15',
    enShell: true,
    hueco: true,
    url: 'https://dani84mol.github.io/tienda-ucjc-compra/v0.4.15/remote.js',
  },
  {
    id: 'datos-a',
    rol: 'datos',
    version: '0.4.0',
    enShell: false,
    url: 'https://hansjeffas.github.io/tienda-ucjc-datos/v0.4.0/remote.js',
  },
  {
    id: 'datos-b',
    rol: 'datos',
    version: '0.7.0',
    enShell: true,
    url: 'https://juampee.github.io/ucjc-datos-alt2/v0.7.0/remote.js',
  },
];

async function bajar(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al pedir ${url}`);
  }
  return res.text();
}

function faltan(texto, nombres) {
  return nombres.filter((n) => !texto.includes(n));
}

function informe(v, codigo) {
  const rol = ROL[v.rol];
  const faltaEmite = faltan(codigo, rol.emite);
  const faltaEscucha = faltan(codigo, rol.escucha);
  const ok = faltaEmite.length === 0 && faltaEscucha.length === 0;
  return { ok, faltaEmite, faltaEscucha, bytes: codigo.length };
}

function linea(v, r) {
  const sitio = v.enShell ? 'en shell' : 'FUERA';
  if (r.ok) {
    return `OK   ${v.id} v${v.version} (${sitio}) · ${r.bytes} bytes`;
  }
  const partes = [];
  if (r.faltaEmite.length) {
    partes.push(`no emite: ${r.faltaEmite.join(', ')}`);
  }
  if (r.faltaEscucha.length) {
    partes.push(`no escucha: ${r.faltaEscucha.join(', ')}`);
  }
  return `FAIL ${v.id} v${v.version} (${sitio}) · ${partes.join(' · ')}`;
}

async function main() {
  console.log('test-contratos-pages · remote.js HTTPS · corte 14/12\n');

  const fallos = [];
  const fueraQueFallan = [];

  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      const msg = `FAIL ${v.id} v${v.version} · no se pudo descargar: ${err.message}`;
      console.log(msg);
      fallos.push(v.id);
      continue;
    }

    const r = informe(v, codigo);
    console.log(linea(v, r));

    if (!r.ok) {
      fallos.push(v.id);
      if (!v.enShell) fueraQueFallan.push(v.id);
      if (r.faltaEmite.length) {
        for (const e of r.faltaEmite) {
          console.log(`     · falta emitir  ${e}`);
        }
      }
      if (r.faltaEscucha.length) {
        for (const e of r.faltaEscucha) {
          console.log(`     · falta escuchar ${e}`);
        }
      }
    }
  }

  console.log('');
  if (fueraQueFallan.length) {
    console.log(
      `Variantes fuera del shell (fallo esperado hasta tag nuevo): ${fueraQueFallan.join(', ')}`,
    );
  }

  // Las del manifest deben pasar, salvo hueco conocido (Compra C).
  const enShell = VARIANTES.filter((v) => v.enShell && !v.hueco);
  for (const v of enShell) {
    assert.ok(
      !fallos.includes(v.id),
      `${v.id} está en el shell y ha fallado la prueba estática`,
    );
  }

  for (const id of ['datos-a']) {
    assert.ok(
      fallos.includes(id),
      `${id} debería fallar en esta batería (motivo del corte). Si pasa, revisar el test o el tag.`,
    );
  }

  const huecos = VARIANTES.filter((v) => v.hueco);
  for (const v of huecos) {
    if (fallos.includes(v.id)) {
      console.log(
        `Hueco conocido en shell: ${v.id} v${v.version} sigue sin el firmado (enchufada igual).`,
      );
    } else {
      console.log(
        `AVISO: ${v.id} ya declara lo que faltaba; se puede quitar hueco: true.`,
      );
    }
  }

  const esperados = new Set(['compra-c', 'datos-a']);
  const inesperados = fallos.filter((id) => !esperados.has(id));
  const fueraQuePasan = ['datos-a'].filter((id) => !fallos.includes(id));

  console.log(
    `\nResumen: ${VARIANTES.length - fallos.length} OK · ${fallos.length} FAIL`,
  );

  if (fueraQuePasan.length) {
    console.log(
      `AVISO: ${fueraQuePasan.join(', ')} ya declara(n) lo que faltaba; valorar reentrar al shell.`,
    );
  }

  // Solo rompe el proceso si falla alguien del manifest o si un «fuera» deja de fallar sin avisar arriba.
  if (inesperados.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
