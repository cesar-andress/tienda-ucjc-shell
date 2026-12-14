# Scripts del shell (profesor)

No se sirven en GitHub Pages. Sirven para comprobar campus, contratos en Pages y la radiografía de aula.

| Script | Qué hace |
| --- | --- |
| [`test-campus.mjs`](test-campus.mjs) | Prueba `emitir`, `escuchar`, `leerTokens` y `adoptar` sin navegador. |
| [`test-contratos-pages.mjs`](test-contratos-pages.mjs) | Baja cada `remote.js` HTTPS y comprueba nombres de eventos firmados (emite/escucha). Datos A sigue fuera. Compra C está en el shell con hueco de `seleccion-cambiada@1`. |
| [`radiografia.mjs`](radiografia.mjs) | Cuenta colores a mano, `--ucjc-*`, `!important`, listeners y tests en los clones de alumnos. |

```bash
node scripts/test-campus.mjs
node scripts/test-contratos-pages.mjs
ALUMNOS=/home/cesar/tienda-ucjc/alumnos node scripts/radiografia.mjs
```
