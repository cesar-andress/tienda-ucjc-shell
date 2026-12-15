#!/usr/bin/env node
/**
 * Batería de integración (shell v0.3.23+):
 *  1) Cada variante: permanencia + @2 + campos del detail + campus + Compra extra
 *  2) Cada sitio (combo A/B/C): conformidad de las cuatro piezas
 *
 *   node scripts/test-duro.mjs
 *
 * DOM + secuencia 16/12:
 *   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-duro.html
 */
import {
  VARIANTES,
  SITIOS,
  EVT,
  FALLAN_BASE_ESPERADO,
  FALLAN_AT2_ESPERADO,
  bajar,
  informeCompleto,
  informeCamposAt2,
  piezasDeSitio,
} from './variantes-catalogo.mjs';

async function main() {
  console.log('test-duro · integración (contratos + sitios)\n');

  const filas = [];

  console.log('——— 1) Variantes ———\n');
  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
    } catch (err) {
      console.log(`FAIL ${v.id} · versión testeada v${v.version} · ${err.message}`);
      filas.push({ ...v, ok: false });
      continue;
    }
    const r = informeCompleto(v, codigo);
    const campos = informeCamposAt2(v, codigo);
    const ok = r.ok && campos.ok;
    const partes = [];
    if (!r.contratos.ok) {
      partes.push(
        `permanencia: ${[...r.contratos.faltaEmite, ...r.contratos.faltaEscucha].join(', ')}`,
      );
    } else partes.push('permanencia OK');
    if (!r.at2.ok) {
      partes.push(`@2: ${[...r.at2.faltaEmite, ...r.at2.faltaEscucha].join(', ')}`);
    } else partes.push('@2 OK');
    if (!campos.ok) partes.push(`campos: ${campos.fallos.join('; ')}`);
    else partes.push('campos @2/campus OK');
    if (v.rol === 'compra' && !r.compra.ok) partes.push(r.compra.detalle);

    console.log(
      `${ok ? 'OK  ' : 'FAIL'} ${v.id} · versión testeada v${v.version}`,
    );
    console.log(`     · ${v.url}`);
    console.log(`     · ${partes.join(' · ')}`);
    filas.push({ ...v, ok, r, campos });
  }

  console.log('\n——— 2) Sitios ———\n');
  const sitioFilas = [];
  for (const s of SITIOS) {
    const p = piezasDeSitio(s);
    const ids = Object.values(p).map((x) => x?.id);
    const versiones = Object.entries(p)
      .map(([rol, v]) => `${rol[0].toUpperCase()}${v.letra} v${v.version}`)
      .join(' · ');
    const listos = Object.values(p).map((v) => {
      const f = filas.find((x) => x.id === v.id);
      return Boolean(f?.ok);
    });
    const todosOk = listos.every(Boolean);
    const ok = s.pendienteAt2 ? !todosOk : todosOk;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${s.id} · ${s.nombre}`);
    console.log(`     · query ${s.query || '(vacía)'}`);
    console.log(`     · versiones testeadas: ${versiones}`);
    console.log(
      `     · piezas: ${ids.join(', ')} → ${todosOk ? 'conformes' : 'no conformes'}`,
    );
    if (s.pendienteAt2) {
      console.log('     · estado: pendiente de @2 (registro previsto como no conforme)');
    }
    sitioFilas.push({ ...s, ok, todosOk, ids, versiones });
  }

  const okV = filas.filter((f) => f.ok).length;
  const failV = filas.filter((f) => !f.ok);
  const okS = sitioFilas.filter((f) => f.ok).length;
  const failS = sitioFilas.filter((f) => !f.ok);

  console.log('\n——— Resumen ———');
  console.log(`Variantes: ${okV} OK · ${failV.length} FAIL → ${failV.map((f) => f.id).join(', ') || '—'}`);
  console.log(`Sitios:    ${okS} OK · ${failS.length} FAIL → ${failS.map((f) => f.id).join(', ') || '—'}`);
  console.log(
    'DOM+secuencia: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-duro.html\n',
  );

  console.log('Contratos comprobados:');
  for (const nombre of Object.values(EVT)) {
    console.log(`  · ${nombre}`);
  }

  const deben = new Set([...FALLAN_BASE_ESPERADO, ...FALLAN_AT2_ESPERADO]);
  const noPrevistos = failV.map((f) => f.id).filter((id) => !deben.has(id));
  if (noPrevistos.length) {
    console.log(`FAIL no previsto (variantes): ${noPrevistos.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  if (failS.filter((f) => !f.pendienteAt2).length) {
    console.log(
      `FAIL no previsto (sitios): ${failS
        .filter((f) => !f.pendienteAt2)
        .map((f) => f.id)
        .join(', ')}`,
    );
    process.exitCode = 1;
    return;
  }
  if (failV.length || failS.length) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
