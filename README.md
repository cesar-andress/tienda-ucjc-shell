# Tienda UCJC — shell de integración

**Asignatura:** Desarrollo de Front-End (76042) · UCJC · curso 2026/2027  
**Repositorio (público):** https://github.com/cesar-andress/tienda-ucjc-shell  
**Tienda en vivo:** https://cesar-andress.github.io/tienda-ucjc-shell/

Este repositorio lo mantiene el profesor. Los equipos de alumnos **no** tienen escritura aquí.

## Situación actual (14/12/2026) · tag shell `v0.3.16` (sin bump de manifest)

| Hecho | Estado |
| --- | --- |
| Tag / release del shell | **`v0.3.16`** — pins del 09/12 (Desc B `0.1.7`, Compra C `0.4.9`, …). **No** se ha publicado `v0.3.17` aún |
| Shell en GitHub Pages | **Activo** · push a `main` |
| Repositorio del shell | **Público** |
| Regla | Firmados de rol + campus en el tag HTTPS + release inmutable · contratos **`v0.2.16`** |
| `manifest.json` | Identidad A/B · Descubrimiento A/B/C · Compra A/B/C · Datos A/B (defecto **B**) — URLs aún 09/12 |
| Revisión 14/12 12:00 | Equipos publicaron tags nuevos (p. ej. Compra B `0.4.1`, Datos A `0.4.0`, Datos B `0.7.0`, …). Deuda `@2`/moneda cubierta en esos tags; huecos: Datos A sin emitir lista-pedidos · Compra C `0.4.15` sin listener selección |
| Mesa carrito/moneda | Compra C (latest) mezcla monedas en el carrito; A/B no. Propuesta: carrito mono-moneda (`anadir-al-carrito@2` · `carrito-cambiado@2`) — **no** cambia el manifest hoy |
| Contratos | Tag **`v0.2.16`** firmados · propuestos 14/12 en `main` del repo contratos · [`PRACTICA-FINAL.md`](https://github.com/cesar-andress/tienda-ucjc-contratos/blob/main/eventos/PRACTICA-FINAL.md) |
| A/B multi | Query `?identidad=a\|b&descubrimiento=a\|b\|c&datos=a\|b&compra=a\|b\|c` |

### Releases enchufadas ahora

| Pieza | Variante | Versión | URL activa |
| --- | --- | --- | --- |
| Identidad | **A** (defecto) | `0.2.11` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.2.11/remote.js |
| Identidad | **B** | `0.4.0` | https://juampee.github.io/ucjc-identidad-plus/v0.4.0/remote.js |
| Descubrimiento | **A** (defecto) | `0.2.21` | https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.21/remote.js |
| Descubrimiento | **B** | `0.1.7` | https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.1.7/remote.js |
| Descubrimiento | **C** | `0.3.0` | https://juampee.github.io/descubrimiento-muy-mejorado/v0.3.0/remote.js |
| Compra | **A** (defecto) | `0.2.2` | https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.2.2/remote.js |
| Compra | **B** | `0.3.2` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.3.2/remote.js |
| Compra | **C** | `0.4.9` | https://dani84mol.github.io/tienda-ucjc-compra/v0.4.9/remote.js |
| Datos | **A** | `0.3.0` | https://hansjeffas.github.io/tienda-ucjc-datos/v0.3.0/remote.js |
| Datos | **B** (defecto) | `0.6.0` | https://juampee.github.io/ucjc-datos-alt2/v0.6.0/remote.js |

**Reentrada:** Descubrimiento B salió en `v0.3.15` mirando `v0.1.5`; su `v0.1.7` (publicada 09/12 09:51) ya cumple campus y moneda. Vuelve en `v0.3.16`.

**Conmutar A/B/C:**

- Sin query: Identidad **A** + Descubrimiento **A** + Datos **B** + Compra **A**
- Identidad B: `?identidad=b`
- Descubrimiento B / C: `?descubrimiento=b` · `?descubrimiento=c`
- Datos A: `?datos=a`
- Compra B / C: `?compra=b` · `?compra=c`

Recargar al cambiar. Cada pieza con entrada en `ab` tiene su propio conmutador arriba.

### Identidad B (`ucjc-identidad-plus`)

Repo: https://github.com/Juampee/ucjc-identidad-plus · tag **`v0.4.0`** · CE `ucjc-identidad`.  
Pages: `https://juampee.github.io/ucjc-identidad-plus/v0.4.0/remote.js`.

### Compra A `v0.2.2` y Datos

Compra A emite **`pedido-confirmado@1` y `@2`** a la vez. En contratos **`v0.2.16`**, `@2`, moneda, campus y los cinco (carrito, preferencias, selección, checkout, lista-pedidos) están **`firmado`**.  
Pins del shell: Datos A `v0.3.0` / Datos B `v0.6.0`. Tags publicados en la semana: Datos A `v0.4.0` (moneda OK; falta emitir lista) · Datos B `v0.7.0`.

El número del manifest es la **release** del micro-frontend. Los mensajes del bus usan el sufijo de contrato **`@1`** / **`@2`** (otro número).

### Formato `ab` en el manifest

```json
"ab": {
  "identidad": {
    "defecto": "a",
    "variantes": {
      "a": { "version": "0.2.11", "url": "https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.2.11/remote.js" },
      "b": { "version": "0.4.0", "url": "https://juampee.github.io/ucjc-identidad-plus/v0.4.0/remote.js" }
    }
  },
  "descubrimiento": {
    "defecto": "a",
    "variantes": {
      "a": { "version": "0.2.21", "url": "https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.21/remote.js" },
      "b": { "version": "0.1.7", "url": "https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.1.7/remote.js" },
      "c": { "version": "0.3.0", "url": "https://juampee.github.io/descubrimiento-muy-mejorado/v0.3.0/remote.js" }
    }
  },
  "datos": { "defecto": "b", "variantes": { "a": { "…": "…" }, "b": { "…": "…" } } },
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

Compra **C** (`dani84mol/tienda-ucjc-compra` `v0.4.9`) está enchufada. Las «hojas A/B/C» de Semana 1 siguen siendo material de aula.

## 4. Equipos y repositorios (09/12/2026)

Todos los repositorios de alumnos listados aquí son **públicos** (necesario para Pages).

### Enchufados en el shell (`v0.3.16`)

| Equipo / variante | Repositorio | Tag en shell | `remote.js` |
| --- | --- | --- | --- |
| Identidad A | https://github.com/ucjc-ecommerce-identidad/tienda-ucjc-identidad | `v0.2.11` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.2.11/remote.js |
| Identidad B | https://github.com/Juampee/ucjc-identidad-plus | `v0.4.0` | https://juampee.github.io/ucjc-identidad-plus/v0.4.0/remote.js |
| Descubrimiento A | https://github.com/dani84mol/tienda-ucjc-descubrimiento | `v0.2.21` | https://dani84mol.github.io/tienda-ucjc-descubrimiento/v0.2.21/remote.js |
| Descubrimiento B | https://github.com/tienda-ucjc-compra/tienda-ucjc-descubrimiento-B | `v0.1.7` | https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.1.7/remote.js |
| Descubrimiento C | https://github.com/Juampee/descubrimiento-muy-mejorado | `v0.3.0` | https://juampee.github.io/descubrimiento-muy-mejorado/v0.3.0/remote.js |
| Compra A | https://github.com/tienda-ucjc-compra/tienda-ucjc-compra | `v0.2.2` | https://tienda-ucjc-compra.github.io/tienda-ucjc-compra/v0.2.2/remote.js |
| Compra B | https://github.com/ucjc-ecommerce-identidad/tienda-ucjc-compra-b | `v0.3.2` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.3.2/remote.js |
| Compra C | https://github.com/dani84mol/tienda-ucjc-compra | `v0.4.9` | https://dani84mol.github.io/tienda-ucjc-compra/v0.4.9/remote.js |
| Datos A | https://github.com/HansJeffAS/tienda-ucjc-datos | `v0.3.0` | https://hansjeffas.github.io/tienda-ucjc-datos/v0.3.0/remote.js |
| Datos B | https://github.com/Juampee/ucjc-datos-alt2 | `v0.6.0` | https://juampee.github.io/ucjc-datos-alt2/v0.6.0/remote.js |

**Nota:** Descubrimiento B estuvo fuera en `v0.3.15` y vuelve en `v0.3.16` con `v0.1.7`.

**Contratos:** https://github.com/cesar-andress/tienda-ucjc-contratos · tag **`v0.2.15`** — firmados: flujo `@1`, campaña, pedido `@2`, moneda, campus. Propuestos: carrito y los 4 multi-equipo (preferencias, selección, checkout, lista-pedidos).

## 5. Contrato técnico de carga

→ [`docs/CONTRATO-CARGA.md`](docs/CONTRATO-CARGA.md)

### Scripts de comprobación (profesor)

→ [`scripts/`](scripts/) — `test-campus.mjs` (API `ucjcCampus`) y `radiografia.mjs` (colores / tokens / listeners en los clones de alumnos). No van a Pages.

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
