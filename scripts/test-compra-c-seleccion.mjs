#!/usr/bin/env node
/**
 * Demo de aula · Compra C está mal (14/12).
 *
 * Compara Compra A / B / C en Pages: el contrato firmado exige que
 * Compra escuche `ucjc:descubrimiento:seleccion-cambiada@1`.
 * A y B lo declaran. C (v0.4.15) no.
 *
 *   node scripts/test-compra-c-seleccion.mjs
 *
 * Sale con código 1 mientras Compra C no escuche la selección.
 * Cuando publiquen un tag conforme, este test debe pasar (exit 0).
 */
import assert from 'node:assert/strict';

const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';

const COMPRAS = [
  {
    id: 'compra-a',
    version: '0.3.1',
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.1/remote.js',
  },
  {
    id: 'compra-b',
    version: '0.4.1',
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.4.1/remote.js',
  },
  {
    id: 'compra-c',
    version: '0.4.15',
    url: 'https://dani84mol.github.io/tienda-ucjc-compra/v0.4.15/remote.js',
  },
];

async function bajar(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al pedir ${url}`);
  }
  return res.text();
}

async function main() {
  console.log('test-compra-c-seleccion · demo de aula\n');
  console.log(`Contrato: Compra debe escuchar ${EVT_SELECCION}`);
  console.log('(cuando Descubrimiento abre una ficha, Compra reacciona)\n');

  const resultados = [];

  for (const v of COMPRAS) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL ${v.id} v${v.version} · no se pudo descargar: ${err.message}`);
      resultados.push({ ...v, ok: false, error: err.message });
      continue;
    }

    const escucha = codigo.includes(EVT_SELECCION);
    resultados.push({ ...v, ok: escucha, bytes: codigo.length });

    if (escucha) {
      console.log(`OK   ${v.id} v${v.version} · escucha ${EVT_SELECCION}`);
    } else {
      console.log(`FAIL ${v.id} v${v.version} · NO escucha ${EVT_SELECCION}`);
      console.log(`     · remote.js: ${v.url}`);
      console.log('     · sin ese listener, abrir una ficha en Descubrimiento no mueve Compra');
    }
  }

  console.log('');

  const a = resultados.find((r) => r.id === 'compra-a');
  const b = resultados.find((r) => r.id === 'compra-b');
  const c = resultados.find((r) => r.id === 'compra-c');

  assert.ok(a?.ok, 'Compra A debería escuchar seleccion-cambiada@1 (control positivo)');
  assert.ok(b?.ok, 'Compra B debería escuchar seleccion-cambiada@1 (control positivo)');

  if (c?.ok) {
    console.log('Compra C ya escucha la selección. Este test puede retirarse o apuntar al tag nuevo.');
    return;
  }

  console.log('Demostrado: Compra A y B cumplen; Compra C no.');
  console.log('Probar en la tienda: https://cesar-andress.github.io/tienda-ucjc-shell/?compra=c');
  console.log('Abrir una ficha en Descubrimiento: Compra C no reacciona a la selección.\n');
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
