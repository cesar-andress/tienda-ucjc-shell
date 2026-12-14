#!/usr/bin/env node
/**
 * Demo de aula · Compra A/B/C (14/12).
 *
 *   Parte A · Compra A  → OK
 *   Parte B · Compra B  → FAIL (no reanuncia carrito al cambiar moneda)
 *   Parte C · Compra C  → FAIL (no escucha seleccion-cambiada@1)
 *
 *   node scripts/test-compra-c-seleccion.mjs
 *
 * Sale con código 1 mientras B o C fallen.
 * Página equivalente: aula/test-compra-c.html
 */
import assert from 'node:assert/strict';

const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
const EVT_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';

/** Compra A (v0.3.1): al cambiar moneda llama al método que reemite el carrito. */
const RE_MONEDA_REEMITE =
  /Object\.hasOwn\([^)]+\)\s*&&\s*\w+\s*!==\s*this\.#\w+\s*&&\s*\(this\.#\w+\s*=\s*\w+,\s*this\.#\w+\(\)\)/;

/** Compra B (v0.4.1): al cambiar moneda solo pinta; no reemite carrito-cambiado@1. */
const RE_MONEDA_SOLO_PINTA =
  /Object\.hasOwn\([^)]+\)\s*\?\s*\(this\.#\w+\s*=\s*\w+,\s*this\.#\w+\(\)\)\s*:\s*console\.warn\(`\[compra\]/;

const COMPRAS = [
  {
    parte: 'A',
    id: 'compra-a',
    version: '0.3.1',
    url: 'https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.1/remote.js',
  },
  {
    parte: 'B',
    id: 'compra-b',
    version: '0.4.1',
    url: 'https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.4.1/remote.js',
  },
  {
    parte: 'C',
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

function informeA(codigo) {
  const seleccion = codigo.includes(EVT_SELECCION);
  const reemite = RE_MONEDA_REEMITE.test(codigo);
  const ok = seleccion && reemite;
  const detalle = ok
    ? `escucha ${EVT_SELECCION} · reemite ${EVT_CARRITO} al cambiar moneda`
    : [
        !seleccion ? `no escucha ${EVT_SELECCION}` : null,
        !reemite ? `no reemite ${EVT_CARRITO} al cambiar moneda` : null,
      ]
        .filter(Boolean)
        .join(' · ');
  return { ok, detalle };
}

function informeB(codigo) {
  const seleccion = codigo.includes(EVT_SELECCION);
  const soloPinta = RE_MONEDA_SOLO_PINTA.test(codigo);
  const reemite = RE_MONEDA_REEMITE.test(codigo);
  // Debe fallar: pinta al cambiar moneda pero no reanuncia el carrito.
  const ok = seleccion && reemite && !soloPinta;
  const detalle = ok
    ? `ya reemite ${EVT_CARRITO} al cambiar moneda`
    : `escucha ${EVT_MONEDA} y pinta, pero NO reemite ${EVT_CARRITO}`;
  return { ok, detalle, esperadoFallar: true };
}

function informeC(codigo) {
  const seleccion = codigo.includes(EVT_SELECCION);
  return {
    ok: seleccion,
    detalle: seleccion
      ? `escucha ${EVT_SELECCION}`
      : `NO escucha ${EVT_SELECCION}`,
    esperadoFallar: true,
  };
}

async function main() {
  console.log('test-compras-aula · Parte A / B / C\n');

  const resultados = [];

  for (const v of COMPRAS) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL Parte ${v.parte} · ${v.id} v${v.version} · descarga: ${err.message}`);
      resultados.push({ ...v, ok: false });
      continue;
    }

    const r =
      v.parte === 'A'
        ? informeA(codigo)
        : v.parte === 'B'
          ? informeB(codigo)
          : informeC(codigo);

    resultados.push({ ...v, ...r });
    const marca = r.ok ? 'OK  ' : 'FAIL';
    console.log(`${marca} Parte ${v.parte} · ${v.id} v${v.version}`);
    console.log(`     · ${r.detalle}`);
    console.log(`     · ${v.url}`);
  }

  console.log('');

  const a = resultados.find((x) => x.parte === 'A');
  const b = resultados.find((x) => x.parte === 'B');
  const c = resultados.find((x) => x.parte === 'C');

  assert.ok(a?.ok, 'Parte A (Compra A) debería pasar: control positivo');

  if (b?.ok && c?.ok) {
    console.log('Compra B y C ya cumplen. Este test puede actualizarse o retirarse.');
    return;
  }

  if (!b?.ok) {
    console.log(
      'Parte B FALLA: Compra B no vuelve a anunciar el carrito al cambiar la moneda.',
    );
  }
  if (!c?.ok) {
    console.log(
      'Parte C FALLA: Compra C no escucha la selección de Descubrimiento.',
    );
  }
  console.log('Tienda: https://cesar-andress.github.io/tienda-ucjc-shell/?compra=b');
  console.log('       https://cesar-andress.github.io/tienda-ucjc-shell/?compra=c');
  console.log('HTML:   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html\n');
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
