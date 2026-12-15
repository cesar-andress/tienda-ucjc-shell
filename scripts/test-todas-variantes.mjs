#!/usr/bin/env node
/**
 * Batería completa A/B/C (shell v0.3.22 · 15/12).
 *
 * Por cada variante:
 *   · contratos de permanencia (emite / escucha @1)
 *   · contratos @2 firmados 14/12 (anadir@2 · carrito@2 · lista@2)
 *   · Compra: además selección + reemitir carrito al cambiar moneda
 *
 *   node scripts/test-todas-variantes.mjs
 *
 * Publicado: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html
 */
import {
  VARIANTES,
  CRITERIO_COMPRA,
  FALLAN_BASE_ESPERADO,
  FALLAN_AT2_ESPERADO,
  bajar,
  informeCompleto,
} from './variantes-catalogo.mjs';

async function main() {
  console.log('test-todas-variantes · Identidad / Descubrimiento / Compra / Datos\n');
  console.log(`Permanencia (@1) + @2 (deadline Pages 16/12)`);
  console.log(`Compra (A=B=C): ${CRITERIO_COMPRA.texto}\n`);

  const filas = [];

  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL ${v.id} v${v.version} · descarga: ${err.message}`);
      filas.push({ ...v, ok: false, detalle: err.message });
      continue;
    }

    const r = informeCompleto(v, codigo);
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
      const faltan = [...r.at2.faltaEmite, ...r.at2.faltaEscucha];
      partes.push(`falta @2: ${faltan.join(', ')}`);
    } else {
      partes.push('@2 OK');
    }

    if (v.rol === 'compra') {
      if (!r.compra.ok) partes.push(r.compra.detalle);
      else partes.push('criterio Compra OK');
    }

    const sitio = v.enShell ? 'shell' : 'FUERA';
    console.log(
      `${r.ok ? 'OK  ' : 'FAIL'} ${v.id} (${v.rol} ${v.letra}) · versión testeada v${v.version} · ${sitio}`,
    );
    console.log(`     · ${v.url}`);
    console.log(`     · ${partes.join(' · ')}`);
    filas.push({ ...v, ok: r.ok, ...r, detalle: partes.join(' · ') });
  }

  const okN = filas.filter((f) => f.ok).length;
  const fail = filas.filter((f) => !f.ok);
  console.log(`\nResumen: ${okN} OK · ${fail.length} FAIL`);
  if (fail.length) {
    console.log('Fallan: ' + fail.map((f) => f.id).join(', '));
  }
  console.log(
    'Página: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html\n',
  );

  const debenFallar = [...FALLAN_BASE_ESPERADO, ...FALLAN_AT2_ESPERADO];
  const faltanFallos = debenFallar.filter((id) => !fail.some((f) => f.id === id));
  if (faltanFallos.length) {
    console.log(
      `AVISO: se esperaba no conforme en ${faltanFallos.join(', ')} (revisar tags publicados).`,
    );
  }

  const noPrevistos = fail
    .map((f) => f.id)
    .filter((id) => !debenFallar.includes(id));
  if (noPrevistos.length) {
    console.log(`FAIL no previsto: ${noPrevistos.join(', ')}`);
    process.exitCode = 1;
    return;
  }

  if (fail.some((f) => debenFallar.includes(f.id))) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
