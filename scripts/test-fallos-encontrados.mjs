#!/usr/bin/env node
/**
 * Contrasta el PDF «Fallos-Encontrados» (evaluación entre pares)
 * con los remote.js publicados en el shell.
 *
 *   node scripts/test-fallos-encontrados.mjs
 *
 * Página en vivo (DOM):
 *   https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-fallos.html
 */

import { PDF, ejecutarEstatico, resumen } from './fallos-catalogo.mjs';
import { VARIANTES } from './variantes-catalogo.mjs';

const PAD = (s, n) => String(s).padEnd(n);

async function main() {
  console.log('test-fallos-encontrados · PDF evaluación entre pares\n');
  console.log(`Fuente: ${PDF}`);
  console.log('Remotes: pin del manifest shell (mismas URLs que test-todas)\n');

  const filas = await ejecutarEstatico();
  const cont = resumen(filas);

  for (const f of filas) {
    const v = VARIANTES.find((x) => x.id === f.variante);
    const ver = f.veredicto;
    console.log(`${PAD(ver, 16)} ${f.variante} (v${v?.version ?? '?'})`);
    console.log(`  · ${f.afirmacion}`);
    console.log(`  · ${f.evidencia}`);
    if (f.nota) console.log(`  · ${f.nota}`);
    console.log(`  · obligación: ${f.obligacion}`);
    console.log('');
  }

  console.log('———');
  console.log(
    `REPRODUCIDO ${cont.REPRODUCIDO || 0} · NO_REPRODUCIDO ${cont.NO_REPRODUCIDO || 0} · MATIZ ${cont.MATIZ || 0} · MANUAL ${cont.MANUAL || 0}`,
  );
  console.log('Página DOM: https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-fallos.html\n');

  // La batería es un informe: exit 0 si pudo comprobar todo.
  // (Un REPRODUCIDO no es fallo del script; es el hallazgo.)
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
