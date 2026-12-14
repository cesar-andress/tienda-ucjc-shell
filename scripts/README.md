# Scripts del shell

| Script | Qué hace |
| --- | --- |
| [`test-campus.mjs`](test-campus.mjs) | Prueba `emitir`, `escuchar`, `leerTokens` y `adoptar` sin navegador. |
| [`test-contratos-pages.mjs`](test-contratos-pages.mjs) | Baja cada `remote.js` HTTPS y comprueba nombres de eventos firmados (emite/escucha). |
| [`test-compra-c-seleccion.mjs`](test-compra-c-seleccion.mjs) | **Demo de aula.** Mismo criterio A/B/C (selección + reemitir carrito). A OK · **B FAIL** · **C FAIL**. Exit 1. |
| [`radiografia.mjs`](radiografia.mjs) | Cuenta colores a mano, `--ucjc-*`, `!important`, listeners y tests en los clones de alumnos. |

## Demo publicada (alumnos)

Abrir en el navegador:

https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html

Fuente: [`../aula/test-compra-c.html`](../aula/test-compra-c.html).

```bash
node scripts/test-campus.mjs
node scripts/test-contratos-pages.mjs
node scripts/test-compra-c-seleccion.mjs   # debe fallar: Parte B y Parte C
ALUMNOS=/home/cesar/tienda-ucjc/alumnos node scripts/radiografia.mjs
```
