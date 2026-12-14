#!/usr/bin/env node
/**
 * Demo de aula · Compra A/B/C (14/12).
 *
 * Mismo criterio para las tres partes:
 *   1. Escucha `ucjc:descubrimiento:seleccion-cambiada@1`
 *   2. Reemite `ucjc:compra:carrito-cambiado@1` al cambiar la moneda
 *
 * Hoy: A OK · B FAIL (2) · C FAIL (1; también 2)
 *
 *   node scripts/test-compra-c-seleccion.mjs
 *
 * Página: aula/test-compra-c.html
 */
import assert from 'node:assert/strict';

const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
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

const CRITERIO =
  `1) escucha ${EVT_SELECCION} · 2) reemite ${EVT_CARRITO} al cambiar moneda`;

async function bajar(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al pedir ${url}`);
  }
  return res.text();
}

/** Mismo informe para A, B y C. */
function evaluar(codigo) {
  const seleccion = codigo.includes(EVT_SELECCION);
  const soloPinta = RE_MONEDA_SOLO_PINTA.test(codigo);
  const reemitePatron = RE_MONEDA_REEMITE.test(codigo);
  const reemite = reemitePatron && !soloPinta;
  const ok = seleccion && reemite;

  const fallos = [];
  if (!seleccion) fallos.push(`no escucha ${EVT_SELECCION}`);
  if (!reemite) {
    fallos.push(
      soloPinta
        ? `pinta al cambiar moneda pero NO reemite ${EVT_CARRITO}`
        : `NO reemite ${EVT_CARRITO} al cambiar moneda`,
    );
  }

  const detalle = ok
    ? `escucha selección · reemite ${EVT_CARRITO} al cambiar moneda`
    : fallos.join(' · ');

  return { ok, seleccion, reemite, detalle };
}

async function main() {
  console.log('test-compras-aula · mismo criterio A / B / C\n');
  console.log(`Criterio: ${CRITERIO}\n`);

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

    const r = evaluar(codigo);
    resultados.push({ ...v, ...r });
    console.log(`${r.ok ? 'OK  ' : 'FAIL'} Parte ${v.parte} · ${v.id} v${v.version}`);
    console.log(`     · ${r.detalle}`);
    console.log(`     · ${v.url}`);
  }

  console.log('');

  const a = resultados.find((x) => x.parte === 'A');
  const b = resultados.find((x) => x.parte === 'B');
  const c = resultados.find((x) => x.parte === 'C');

  assert.ok(a?.ok, 'Parte A (Compra A) debería cumplir el criterio común');

  if (b?.ok && c?.ok) {
    console.log('Compra B y C ya cumplen el mismo criterio. Actualizar este test.');
    return;
  }

  if (!b?.ok) {
    console.log(`Parte B FALLA: ${b?.detalle || 'criterio común'}`);
  }
  if (!c?.ok) {
    console.log(`Parte C FALLA: ${c?.detalle || 'criterio común'}`);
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
