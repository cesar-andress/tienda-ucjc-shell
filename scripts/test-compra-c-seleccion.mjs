#!/usr/bin/env node
/**
 * Demo Compra A/B/C — mismo criterio en las tres:
 *   1) escucha seleccion-cambiada@1
 *   2) reemite carrito-cambiado@1 al cambiar moneda
 *
 *   node scripts/test-compra-c-seleccion.mjs
 *
 * Batería completa (todas las piezas):
 *   node scripts/test-todas-variantes.mjs
 *   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html
 */
import assert from 'node:assert/strict';
import {
  VARIANTES,
  CRITERIO_COMPRA,
  bajar,
  informeCompraExtra,
} from './variantes-catalogo.mjs';

const COMPRAS = VARIANTES.filter((v) => v.rol === 'compra');

async function main() {
  console.log('test-compra · mismo criterio A / B / C\n');
  console.log(`Criterio: ${CRITERIO_COMPRA.texto}\n`);

  const resultados = [];

  for (const v of COMPRAS) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL Parte ${v.letra} · ${v.id} v${v.version} · ${err.message}`);
      resultados.push({ ...v, ok: false });
      continue;
    }

    const r = informeCompraExtra(codigo);
    resultados.push({ ...v, ...r });
    console.log(`${r.ok ? 'OK  ' : 'FAIL'} Parte ${v.letra} · ${v.id} v${v.version}`);
    console.log(`     · ${r.detalle}`);
    console.log(`     · ${v.url}`);
  }

  console.log('');
  const a = resultados.find((x) => x.letra === 'A');
  const b = resultados.find((x) => x.letra === 'B');
  const c = resultados.find((x) => x.letra === 'C');

  assert.ok(a?.ok, 'Parte A debería cumplir el criterio común');

  if (b?.ok && c?.ok) {
    console.log('Compra B y C ya cumplen. Actualizar este test.');
    return;
  }

  if (!b?.ok) console.log(`Parte B FALLA: ${b?.detalle}`);
  if (!c?.ok) console.log(`Parte C FALLA: ${c?.detalle}`);
  console.log(
    'Todas las piezas: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html\n',
  );
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
