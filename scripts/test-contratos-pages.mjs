#!/usr/bin/env node
/**
 * Comprueba en cada remote.js HTTPS los eventos firmados (emite/escucha).
 * Permanencia (@1) + contratos @2 (deadline Pages 16/12).
 *
 *   node scripts/test-contratos-pages.mjs
 *   node scripts/test-todas-variantes.mjs
 *   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html
 */
import {
  VARIANTES,
  FALLAN_BASE_ESPERADO,
  FALLAN_AT2_ESPERADO,
  bajar,
  informeCompleto,
} from './variantes-catalogo.mjs';

async function main() {
  console.log('test-contratos-pages · permanencia + @2 · 15/12\n');

  const fallos = [];

  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL ${v.id} v${v.version} · descarga: ${err.message}`);
      fallos.push(v.id);
      continue;
    }

    const r = informeCompleto(v, codigo);
    const sitio = v.enShell ? 'shell' : 'FUERA';
    const partes = [];
    if (!r.contratos.ok) {
      if (r.contratos.faltaEmite.length) {
        partes.push(`no emite: ${r.contratos.faltaEmite.join(', ')}`);
      }
      if (r.contratos.faltaEscucha.length) {
        partes.push(`no escucha: ${r.contratos.faltaEscucha.join(', ')}`);
      }
    } else {
      partes.push('permanencia OK');
    }
    if (!r.at2.ok) {
      partes.push(`falta @2: ${[...r.at2.faltaEmite, ...r.at2.faltaEscucha].join(', ')}`);
    } else {
      partes.push('@2 OK');
    }
    if (v.rol === 'compra' && !r.compra.ok) {
      partes.push(r.compra.detalle);
    }

    console.log(
      `${r.ok ? 'OK  ' : 'FAIL'} ${v.id} · versión testeada v${v.version} (${sitio}) · ${partes.join(' · ')}`,
    );
    console.log(`     · ${v.url}`);
    if (!r.ok) fallos.push(v.id);
  }

  const debenFallar = [...FALLAN_BASE_ESPERADO, ...FALLAN_AT2_ESPERADO];
  console.log(
    `\nResumen: ${VARIANTES.length - fallos.length} OK · ${fallos.length} FAIL`,
  );
  console.log(
    debenFallar.length
      ? `No conforme (pendiente @2 / fuera): ${debenFallar.join(', ')} · deadline Pages 16/12`
      : 'Todas las variantes conformes (permanencia + @2).',
  );
  console.log(
    'Página: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html\n',
  );

  const noPrevistos = fallos.filter((id) => !debenFallar.includes(id));
  if (noPrevistos.length) {
    console.log(`FAIL no previsto: ${noPrevistos.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  if (fallos.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
