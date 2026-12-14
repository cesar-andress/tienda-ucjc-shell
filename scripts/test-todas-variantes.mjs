#!/usr/bin/env node
/**
 * Batería completa A/B/C de todas las piezas (14/12).
 *
 * Por cada variante:
 *   · contratos firmados (emite / escucha) — mismo criterio por rol
 *   · Compra: además selección + reemitir carrito al cambiar moneda
 *
 *   node scripts/test-todas-variantes.mjs
 *
 * Publicado: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html
 */
import {
  VARIANTES,
  CRITERIO_COMPRA,
  bajar,
  informeContratos,
  informeCompraExtra,
} from './variantes-catalogo.mjs';

async function main() {
  console.log('test-todas-variantes · Identidad / Descubrimiento / Compra / Datos\n');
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

    const contratos = informeContratos(v, codigo);
    let extra = null;
    if (v.rol === 'compra') {
      extra = informeCompraExtra(codigo);
    }

    const ok = contratos.ok && (extra ? extra.ok : true);
    const partes = [];
    if (v.rol === 'compra') {
      if (!contratos.ok) {
        if (contratos.faltaEmite.length) {
          partes.push(`no emite: ${contratos.faltaEmite.join(', ')}`);
        }
        const otras = contratos.faltaEscucha.filter(
          (e) => e !== CRITERIO_COMPRA.seleccion,
        );
        if (otras.length) partes.push(`no escucha: ${otras.join(', ')}`);
      }
      if (extra && !extra.ok) partes.push(extra.detalle);
      if (ok) partes.push('contratos OK · criterio Compra OK');
    } else if (!contratos.ok) {
      if (contratos.faltaEmite.length) {
        partes.push(`no emite: ${contratos.faltaEmite.join(', ')}`);
      }
      if (contratos.faltaEscucha.length) {
        partes.push(`no escucha: ${contratos.faltaEscucha.join(', ')}`);
      }
    } else {
      partes.push('contratos OK');
    }

    const sitio = v.enShell ? 'shell' : 'FUERA';
    console.log(
      `${ok ? 'OK  ' : 'FAIL'} ${v.id} (${v.rol} ${v.letra}) v${v.version} · ${sitio}`,
    );
    console.log(`     · ${partes.join(' · ')}`);
    filas.push({ ...v, ok, contratos, extra, detalle: partes.join(' · ') });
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

  // Debe fallar mientras Compra B/C o Datos A no cumplan.
  const debenFallar = ['compra-b', 'compra-c', 'datos-a'];
  const faltanFallos = debenFallar.filter((id) => !fail.some((f) => f.id === id));
  if (faltanFallos.length) {
    console.log(
      `AVISO: se esperaba FAIL en ${faltanFallos.join(', ')} (¿ya arreglaron el tag?).`,
    );
  }

  const inesperados = fail
    .map((f) => f.id)
    .filter((id) => !debenFallar.includes(id));
  if (inesperados.length) {
    console.log(`FAIL inesperado: ${inesperados.join(', ')}`);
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
