#!/usr/bin/env node
/**
 * Batería DURA (shell v0.3.22+):
 *  1) Cada variante: permanencia + @2 + campos del detail + campus + Compra extra
 *  2) Cada SITIO (combo A/B/C): ¿todas las piezas listas? ¿hueco @2 esperado?
 *
 *   node scripts/test-duro.mjs
 *
 * DOM + secuencia 16/12 en varios sitios:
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
  console.log('test-duro · contratos a fondo + sitios (combos)\n');

  const cache = new Map();
  const filas = [];

  console.log('——— 1) Variantes (versión testeada + campos @2) ———\n');
  for (const v of VARIANTES) {
    let codigo;
    try {
      codigo = await bajar(v.url);
      cache.set(v.id, codigo);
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

  console.log('\n——— 2) Sitios (tiendas distintas) ———\n');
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
    const ok = s.esperaHuecoAt2 ? !todosOk : todosOk;
    const marca = ok ? 'OK  ' : 'FAIL';
    console.log(`${marca} ${s.id} · ${s.nombre}`);
    console.log(`     · query ${s.query || '(vacía)'}`);
    console.log(`     · versiones testeadas: ${versiones}`);
    console.log(
      `     · piezas: ${ids.join(', ')} → ${todosOk ? 'todas OK' : 'hay huecos'}`,
    );
    if (s.esperaHuecoAt2) {
      console.log('     · esperado: falla @2 (G3) hasta que publiquen');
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

  // Eventos firmados que deben aparecer en el bus (checklist)
  console.log('Contratos cubiertos en esta batería:');
  for (const [k, nombre] of Object.entries(EVT)) {
    console.log(`  · ${nombre}`);
  }

  const deben = new Set([...FALLAN_BASE_ESPERADO, ...FALLAN_AT2_ESPERADO]);
  const inesperados = failV.map((f) => f.id).filter((id) => !deben.has(id));
  // Campos @2 pueden fallar campus en algún remote → no sorpresa si está en deben
  if (inesperados.length) {
    console.log(`FAIL inesperado (variantes): ${inesperados.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  if (failS.filter((f) => !f.esperaHuecoAt2).length) {
    console.log(
      `FAIL inesperado (sitios): ${failS
        .filter((f) => !f.esperaHuecoAt2)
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
