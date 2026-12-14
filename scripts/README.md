# Scripts del shell (profesor)

No se sirven en GitHub Pages. Sirven para comprobar campus, contratos en Pages y la radiografía de aula.

| Script | Qué hace |
| --- | --- |
| [`test-campus.mjs`](test-campus.mjs) | Prueba `emitir`, `escuchar`, `leerTokens` y `adoptar` sin navegador. |
| [`test-contratos-pages.mjs`](test-contratos-pages.mjs) | Baja cada `remote.js` HTTPS y comprueba nombres de eventos firmados (emite/escucha). Datos A sigue fuera. Compra C está en el shell con hueco de `seleccion-cambiada@1`. |
| [`test-compra-c-seleccion.mjs`](test-compra-c-seleccion.mjs) | **Demo de aula.** Parte A OK · **Parte B FAIL** (no reemite carrito al cambiar moneda) · **Parte C FAIL** (sin selección). Exit 1. |
| [`radiografia.mjs`](radiografia.mjs) | Cuenta colores a mano, `--ucjc-*`, `!important`, listeners y tests en los clones de alumnos. |

Página equivalente (GitHub Pages): [`../aula/test-compra-c.html`](../aula/test-compra-c.html) · en vivo [aula/test-compra-c.html](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html).

```bash
node scripts/test-campus.mjs
node scripts/test-contratos-pages.mjs
node scripts/test-compra-c-seleccion.mjs   # debe fallar: Parte B y Parte C
ALUMNOS=/home/cesar/tienda-ucjc/alumnos node scripts/radiografia.mjs
```
