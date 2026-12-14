#!/usr/bin/env node
/**
 * Comprueba en cada remote.js HTTPS los eventos firmados (emite/escucha).
 *
 *   node scripts/test-contratos-pages.mjs
 *
 * Compra B/C y Datos A pueden fallar (huecos / fuera). Ver también:
 *   node scripts/test-todas-variantes.mjs
 *   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html
 */
import assert from 'node:assert/strict';
import {
  VARIANTES,
  bajar,
  informeContratos,
} from './variantes-catalogo.mjs';

function linea(v, r) {
  const sitio = v.enShell ? (v.hueco ? 'en shell · hueco' : 'en shell') : 'FUERA';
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
  console.log('test-contratos-pages · todas las variantes A/B/C · 14/12\n');

  const fallos = [];
  const fueraQueFallan = [];

  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL ${v.id} v${v.version} · no se pudo descargar: ${err.message}`);
      fallos.push(v.id);
      continue;
    }

    const r = informeContratos(v, codigo);
    console.log(linea(v, r));

    if (!r.ok) {
      fallos.push(v.id);
      if (!v.enShell) fueraQueFallan.push(v.id);
      for (const e of r.faltaEmite) console.log(`     · falta emitir  ${e}`);
      for (const e of r.faltaEscucha) console.log(`     · falta escuchar ${e}`);
    }
  }

  console.log('');
  if (fueraQueFallan.length) {
    console.log(
      `Fuera del shell (fallo esperado): ${fueraQueFallan.join(', ')}`,
    );
  }

  // En shell sin hueco estático deben pasar los nombres de evento.
  // Compra B pasa estático y falla el criterio extra (reemitir) en test-todas.
  const enShellEstrictos = VARIANTES.filter((v) => v.enShell && !v.hueco);
  for (const v of enShellEstrictos) {
    assert.ok(
      !fallos.includes(v.id),
      `${v.id} está en el shell y ha fallado la prueba estática`,
    );
  }

  for (const id of ['datos-a', 'compra-c']) {
    assert.ok(
      fallos.includes(id),
      `${id} debería fallar en contratos estáticos. Si pasa, revisar tag.`,
    );
  }

  for (const v of VARIANTES.filter((x) => x.hueco)) {
    if (fallos.includes(v.id)) {
      console.log(`Hueco en shell: ${v.id} v${v.version} (contratos o criterio extra).`);
    }
  }

  // compra-b no falla el estático de nombres; el FAIL está en criterio Compra.
  const esperadosEstaticos = new Set(['compra-c', 'datos-a']);
  const inesperados = fallos.filter((id) => !esperadosEstaticos.has(id));

  console.log(
    `\nResumen estático: ${VARIANTES.length - fallos.length} OK · ${fallos.length} FAIL`,
  );
  console.log(
    'Criterio Compra (selección + reemitir carrito): node scripts/test-todas-variantes.mjs',
  );
  console.log(
    'Página: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html\n',
  );

  if (inesperados.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
