# Tienda UCJC — shell de integración

**Asignatura:** Desarrollo de Front-End (76042) · UCJC · curso 2026/2027  
**Repositorio (público):** https://github.com/cesar-andress/tienda-ucjc-shell  
**Tienda en vivo:** https://cesar-andress.github.io/tienda-ucjc-shell/

Este repositorio lo mantiene el profesor. Los equipos de alumnos **no** tienen escritura aquí.

## Demo de aula · todas las variantes A / B / C (publicado)

**https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html**

Batería completa: Identidad A/B · Descubrimiento A/B/C · Compra A/B/C · Datos A/B.  
Misma regla por rol (emite / escucha firmados). En Compra, además el criterio común A=B=C.

| Pieza | Variantes | Resultado hoy (15/12 · con `@2`) |
| --- | --- | --- |
| Identidad | A · B | **OK** (B `0.6.0`) |
| Descubrimiento | A · B · C | A/C **OK** · B **FAIL** (sin `@2`) |
| Compra | A · B · C | B/C **OK** · A **FAIL** (sin `@2`) |
| Datos | A · B | A **FAIL** (fuera) · B **OK** (`0.8.0`) |

**Compra (mismo criterio A=B=C):** (1) `seleccion-cambiada@1` · (2) reemitir `carrito-cambiado@1` al cambiar moneda.  
Solo Compra: [aula/test-compra-c.html](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html) · índice [aula/](https://cesar-andress.github.io/tienda-ucjc-shell/aula/).

```bash
node scripts/test-todas-variantes.mjs      # todas; exit 1 solo si falla Datos A (fuera)
node scripts/test-compra-c-seleccion.mjs   # solo Compra A/B/C (hoy exit 0)
node scripts/test-contratos-pages.mjs      # solo nombres emite/escucha
node scripts/test-fallos-encontrados.mjs   # PDF evaluación entre pares vs remotes
node scripts/test-duro.mjs                 # integración: campos @2 + sitios (combos)
```

### Batería de integración · sitios + secuencia 16/12

**https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-duro.html**

Combinaciones A/B/C del shell. En cada sitio conforme se cargan las cuatro piezas (versión testeada) y se ejecuta la secuencia del 16/12: login → Opción A (EUR/USD) → pedido → logout/login con `lista@2` y `causa`. Los sitios con Compra A o Descubrimiento B pendientes de `@2` se registran como no conformes.

### Fallos-Encontrados (evaluación entre pares)

**https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-fallos.html**

Cada punto del [PDF](https://cesar-andress.github.io/tienda-ucjc-shell/aula/Fallos-Encontrados.pdf) se comprueba contra el `remote.js` pinado (estático + DOM). Veredictos: REPRODUCIDO · NO_REPRODUCIDO · MATIZ · MANUAL. Lo reproducido no implica automáticamente fallo de contrato: varios ítems son UX.

## Situación actual (15/12/2026) · tag shell `v0.3.23`

| Hecho | Estado |
| --- | --- |
| Tag / release del shell | **`v0.3.23`** — Compra A `0.3.3` + Compra B `0.5.1` con `@2` · **fuera** Datos A · Desc B pendiente `@2` |
| Shell en GitHub Pages | **Activo** · push a `main` |
| Repositorio del shell | **Público** |
| Regla | Firmados de rol + campus en el tag HTTPS + release inmutable · contratos **`v0.2.17`** |
| `manifest.json` | Identidad A/B · Descubrimiento A/B/C · Compra A/B/C · Datos **solo B** (defecto) |
| Demo | No conformes previstos: Desc B + Datos A en [test-todas](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html) |
| Corte | Datos A `0.4.0` sin emitir `lista-pedidos-cambiada@1` → **sigue fuera** |
| Mesa carrito/moneda | `@2` carrito/lista **firmados** (impuestos) · deadline Pages **16/12** |
| Contratos | Tag **`v0.2.17`** · [`PRACTICA-FINAL.md`](https://github.com/cesar-andress/tienda-ucjc-contratos/blob/main/eventos/PRACTICA-FINAL.md) |
| A/B multi | Query `?identidad=a\|b&descubrimiento=a\|b\|c&compra=a\|b\|c` (sin `datos=a`) |

### Releases enchufadas ahora (`v0.3.23`)

| Pieza | Variante | Versión | URL activa |
| --- | --- | --- | --- |
| Identidad | **A** (defecto) | `0.3.2` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.2/remote.js |
| Identidad | **B** | `0.6.0` | https://juampee.github.io/ucjc-identidad-plus/v0.6.0/remote.js |
| Descubrimiento | **A** (defecto) | `0.2.34` | https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.34/remote.js |
| Descubrimiento | **B** | `0.2.1` | https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js |
| Descubrimiento | **C** | `0.5.0` | https://juampee.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js |
| Compra | **A** (defecto) | `0.3.3` | https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.3/remote.js |
| Compra | **B** | `0.5.1` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js |
| Compra | **C** | `0.4.18` | https://dani84mol.github.io/tienda-ucjc-compra/v0.4.18/remote.js |
| Datos | **B** (defecto, única) | `0.8.0` | https://juampee.github.io/ucjc-datos-alt2/v0.8.0/remote.js |

**Fuera del shell:** Datos A (`0.4.0`, no emite `lista-pedidos-cambiada@1`).

**Conmutar A/B/C:**

- Sin query: Identidad **A** + Descubrimiento **A** + Datos **B** + Compra **A**
- Identidad B: `?identidad=b`
- Descubrimiento B / C: `?descubrimiento=b` · `?descubrimiento=c`
- Compra B / C: `?compra=b` · `?compra=c`

Recargar al cambiar. Cada pieza con entrada en `ab` tiene su propio conmutador arriba.

### Identidad B / Descubrimiento C / Datos B (Juan Pedro · 15/12)

| Pieza | Tag | Nota |
| --- | --- | --- |
| Identidad B | **`v0.6.0`** | Escucha `lista-pedidos-cambiada@2` y `carrito-cambiado@2` |
| Descubrimiento C | **`v0.5.0`** | Emite `anadir-al-carrito@2` (+ `@1`); escucha carrito/lista `@2` |
| Datos B | **`v0.8.0`** | Emite `lista-pedidos-cambiada@2` (causa + revision); escucha `carrito-cambiado@2` |

Secuencia 16/12 en shell: `?identidad=b&descubrimiento=c&compra=c&datos=b` (también con `compra=b`).

### Compra y Datos en `v0.3.23`

Compra A `0.3.3`, B `0.5.1` y C `0.4.18` cumplen permanencia + `@2` + criterio común.  
Desc B `0.2.1` **falla `@2`** (deadline Pages **16/12**).  
Datos solo **B** `0.8.0` (lista `@1`+`@2`). Datos A sigue fuera.  
Contratos **`v0.2.17`**. Batería publicada: [test-todas](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html) (permanencia + `@2`).

El número del manifest es la **release** del micro-frontend. Los mensajes del bus usan el sufijo de contrato **`@1`** / **`@2`** (otro número).

### Formato `ab` en el manifest

```json
"ab": {
  "identidad": {
    "defecto": "a",
    "variantes": {
      "a": { "version": "0.3.2", "url": "https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.2/remote.js" },
      "b": { "version": "0.6.0", "url": "https://juampee.github.io/ucjc-identidad-plus/v0.6.0/remote.js" }
    }
  },
  "descubrimiento": {
    "defecto": "a",
    "variantes": {
      "a": { "version": "0.2.34", "url": "https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.34/remote.js" },
      "b": { "version": "0.2.1", "url": "https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js" },
      "c": { "version": "0.5.0", "url": "https://juampee.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js" }
    }
  },
  "datos": { "defecto": "b", "variantes": { "b": { "version": "0.8.0", "url": "…" } } },
  "compra": { "defecto": "a", "variantes": { "a": { "…": "…" }, "b": { "…": "…" }, "c": { "…": "…" } } }
}
```

El formato antiguo (`ab.pieza` + `ab.variantes`) sigue leyéndose como un solo slot.

### Cómo pensarlo (para alumnos)

Los ficheros de [`relleno/`](relleno/) siguen siendo la **maqueta de referencia** (qué escucha / qué emite). Vuestra pieza debe hacer lo mismo en vuestro repo, publicada como `remote.js` HTTPS. Los contratos escritos `firmado` en `eventos/` son la norma.

## 1. Presentación

La Tienda UCJC es una práctica de micro-frontends: cuatro equipos independientes construyen cada uno una pieza. El **shell** las carga en tiempo de ejecución desde `manifest.json`. Las piezas no se importan entre sí; se comunican solo con `CustomEvent` en `window`, según el repositorio de contratos.

## 2. Objetivos docentes

- Vivir fronteras de equipo, contratos de eventos y releases etiquetadas.
- Ver en clase una tienda compuesta aunque falte alguna pieza (relleno o «pieza no disponible»).
- Distinguir: código en GitHub ≠ tag ≠ URL de `remote.js` ≠ entrada activa del manifest.
- Distinguir: versión del **contrato** (`@1`) ≠ versión de la **release** (`v0.2.0`, `v0.2.4`, …).
- Integrar en el manifest solo `remote.js` HTTPS probados.
- Probar **variantes A/B** de la misma pieza sin tocar el código de los demás.

## 3. Arquitectura

| Pieza (clave en el manifest) | Custom element | Responsabilidad |
| --- | --- | --- |
| `descubrimiento` | `ucjc-descubrimiento` | Catálogo, búsqueda y ficha |
| `compra` | `ucjc-compra` | Carrito y flujo de compra |
| `identidad` | `ucjc-identidad` | Usuario y sesión |
| `datos` | `ucjc-pedidos` | Pedidos y persistencia simulada |

Un fallo al cargar una URL **no** impide cargar el resto.

### Variantes A / B / C

Hay varias implementaciones de la misma pieza (Identidad A/B, Descubrimiento A/B/C, Datos A/B, Compra A/B/C). Todas deben cumplir el mismo contrato de carga (CE fijo, `remote.js`, mismos eventos firmados). El shell tiene un hueco por pieza; el profesor (o la query) elige la variante activa.

Identidad A `0.3.2` escucha carrito/lista `@2`. Compra B/C OK. Datos **A** sigue fuera. Las «hojas A/B/C» de Semana 1 siguen siendo material de aula.

## 4. Equipos y repositorios (15/12/2026 · `v0.3.23`)

Todos los repositorios de alumnos listados aquí son **públicos** (necesario para Pages).

### Enchufados en el shell (`v0.3.23`)

| Equipo / variante | Repositorio | Tag en shell | `remote.js` |
| --- | --- | --- | --- |
| Identidad A | https://github.com/ucjc-ecommerce-identidad/tienda-ucjc-identidad | `v0.3.2` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.2/remote.js |
| Identidad B | https://github.com/Juampee/ucjc-identidad-plus | `v0.6.0` | https://juampee.github.io/ucjc-identidad-plus/v0.6.0/remote.js |
| Descubrimiento A | https://github.com/dani84mol/tienda-ucjc-descubrimiento | `v0.2.34` | https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.34/remote.js |
| Descubrimiento B | https://github.com/tienda-ucjc-compra/tienda-ucjc-descubrimiento-B | `v0.2.1` | https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js |
| Descubrimiento C | https://github.com/Juampee/descubrimiento-muy-mejorado | `v0.5.0` | https://juampee.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js |
| Compra A | https://github.com/tienda-ucjc-compra/tienda-ucjc-compra | `v0.3.3` | https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.3.3/remote.js |
| Compra B | https://github.com/ucjc-ecommerce-identidad/tienda-ucjc-compra-b | `v0.5.1` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js |
| Compra C | https://github.com/dani84mol/tienda-ucjc-compra | `v0.4.18` | https://dani84mol.github.io/tienda-ucjc-compra/v0.4.18/remote.js |
| Datos B | https://github.com/Juampee/ucjc-datos-alt2 | `v0.8.0` | https://juampee.github.io/ucjc-datos-alt2/v0.8.0/remote.js |

**Fuera:** Datos A (`HansJeffAS/tienda-ucjc-datos` `v0.4.0`, no emite `lista-pedidos-cambiada@1`) — [demo todas](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html).

**Contratos:** https://github.com/cesar-andress/tienda-ucjc-contratos · tag **`v0.2.17`** — firmados: flujo + cinco del 09/12 + campus + `@2` carrito/lista (deadline Pages 16/12).

## 5. Contrato técnico de carga

→ [`docs/CONTRATO-CARGA.md`](docs/CONTRATO-CARGA.md)

### Scripts de comprobación

→ [`scripts/`](scripts/) — **`test-todas-variantes.mjs`**, `test-compra-c-seleccion.mjs`, `test-contratos-pages.mjs`, `test-campus.mjs`, `radiografia.mjs`.  
**Publicado:** [aula/test-todas.html](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-todas.html) · [aula/test-compra-c.html](https://cesar-andress.github.io/tienda-ucjc-shell/aula/test-compra-c.html).

## 6. Cuatro conceptos que no se mezclan

| Concepto | Qué es |
| --- | --- |
| URL del repositorio | Código en GitHub (no sirve para `import()`) |
| Tag (`v0.2.4`) | Marca en Git de una release del micro-frontend |
| URL de despliegue | HTTPS del fichero `remote.js` (Pages) |
| Release activa | Lo que figura **ahora** en `manifest.json` (o la variante A/B elegida) |
| Contrato `@1` / `@2` | Versión del **nombre/campos** del evento (otro número) |

## 7. Ejecutar el shell

**En vivo (preferido en aula):** https://cesar-andress.github.io/tienda-ucjc-shell/

**En local** (si falla la red; las URLs del manifest siguen siendo HTTPS):

```bash
cd tienda-ucjc-shell
python3 -m http.server 4173
```

http://127.0.0.1:4173/

## 8. GitHub Pages (configuración actual)

- Source: rama **`main`** / (deployer nativo de GitHub Pages). El workflow Actions `pages` se retiró: chocaba con el deployer nativo y dejaba el run en rojo aunque el site ya estuviera publicado.
- Ficheros publicados desde la raíz de `main`: `index.html`, `manifest.json`, `relleno/`, `.nojekyll`, `README.md`

Si volviera a dar 404: comprobar que el repo sigue **público** y que Settings → Pages sigue en **Deploy from a branch** → `main` /. Esperar 1–2 minutos tras un push.

## 9. Autoría

Solo `cesar.andress@ucjc.edu` (`César Andrés`). Hooks en `.githooks`: prohibido Cursor/aiserv y cualquier `Co-authored-by:` ajeno.
