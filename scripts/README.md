# Scripts del shell

Catálogo compartido: [`variantes-catalogo.mjs`](variantes-catalogo.mjs).

| Script | Qué hace |
| --- | --- |
| [`test-todas-variantes.mjs`](test-todas-variantes.mjs) | **Batería completa** Identidad/Descubrimiento/Compra/Datos A/B/C. Exit 1 si falla Datos A (fuera). |
| [`test-compra-c-seleccion.mjs`](test-compra-c-seleccion.mjs) | Solo Compra A/B/C (mismo criterio: selección + reemitir carrito). Hoy exit 0. |
| [`test-contratos-pages.mjs`](test-contratos-pages.mjs) | Nombres emite/escucha en cada `remote.js` HTTPS. |
| [`test-fallos-encontrados.mjs`](test-fallos-encontrados.mjs) | PDF evaluación entre pares vs remotes (REPRODUCIDO / NO / MATIZ / MANUAL). |
| [`test-campus.mjs`](test-campus.mjs) | Prueba `emitir`, `escuchar`, `leerTokens` y `adoptar`. |
| [`radiografia.mjs`](radiografia.mjs) | Radiografía CSS/JS de clones de alumnos. |

## Publicado en GitHub Pages

| Página | URL |
| --- | --- |
| **Todas las variantes** | https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html |
| Solo Compra A/B/C | https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html |
| Fallos-Encontrados | https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-fallos.html |
| Índice aula | https://cesar-andress.github.io/tienda-ucjc-shell/aula/ |

```bash
node scripts/test-todas-variantes.mjs
node scripts/test-compra-c-seleccion.mjs
node scripts/test-contratos-pages.mjs
node scripts/test-fallos-encontrados.mjs
node scripts/test-campus.mjs
```
