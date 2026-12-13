# Tienda UCJC - Descubrimiento

Repositorio del micro-frontend de **Descubrimiento** para el proyecto conjunto *Tienda UCJC*.

---

## 1. Información del Equipo

- **Pieza:** Descubrimiento (Catálogo, búsqueda y ficha de producto).
- **Custom Element:** `<ucjc-descubrimiento>`
- **Responsable:** Daniel Molina Vitón
- **Integrantes:**
  - Daniel Molina Vitón (Responsable)
  - Mario González Baranda
  - Juan Cruz Romero
  - Jaime Moraleda Loran
  - Jaime Nicolás Mas

---

## 2. Descripción

Microfrontend de Descubrimiento de la Tienda UCJC.

Permite consultar un catálogo de ocho productos con datos fijos,
buscar por nombre, filtrar por categoría, precio y talla,
ordenar los resultados y consultar la ficha de cada producto.

Al pulsar Añadir, emite un evento para que el microfrontend
de Compra gestione la incorporación al carrito.

## 3. Tecnologías

- HTML, CSS y JavaScript.
- Web Components: Custom Elements y Shadow DOM.
- Vite.
- GitHub Actions y GitHub Pages para la publicación.

## 4. Ejecución local

Desde la carpeta del proyecto:

```bash
npm ci
npm run dev
```

Abrir la dirección que indique Vite en la terminal.

## 5. Compilación y comprobación

```bash
npm test
npm run build
npm run preview
```

`npm test` ejecuta los tests con Vitest (en un DOM simulado con jsdom). Hay al
menos un test que comprueba el `detail` de cada evento que emite la pieza, como
pide el contrato `ucjc-presentacion-campus@1`.

La compilación genera la carpeta `dist`.
El módulo de integración es `dist/remote.js`: un módulo ES que registra
`ucjc-descubrimiento` y exporta por defecto `{ nombre, version }`, como pide el
contrato de carga del shell. La versión la pone el workflow de despliegue
(`VITE_APP_VERSION`); en local es `dev`.

La página de demostración de `public/index.html` se copia a `dist`
durante la compilación y permite comprobar el catálogo publicado.

## 6. Integración

Cargar el módulo e incluir el Custom Element apuntando a la última versión o a una versión fijada:

```html
<ucjc-descubrimiento></ucjc-descubrimiento>
<script type="module" src="https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/remote.js"></script>
```

Para fijar una versión concreta en el proyecto contenedor (recomendado para evitar cambios inesperados):

```html
<ucjc-descubrimiento></ucjc-descubrimiento>
<script type="module" src="https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.1.2/remote.js"></script>
```

## 7. Eventos emitidos

Nombre completo:

`ucjc:descubrimiento:anadir-al-carrito@1`

Se emite en `window` cuando se pulsa Añadir.

Ejemplo de `detail`:

```json
{
  "productoId": "prod-101",
  "nombre": "Camiseta Técnica UCJC",
  "precio": 19.99,
  "cantidad": 1
}
```

Los campos del evento son `productoId`, `nombre`, `precio`
y `cantidad`.

El `precio` viaja siempre en euros, como fija el contrato, aunque en pantalla se
esté viendo en dólares. Durante Black Friday es el precio ya rebajado.

El componente emite la solicitud; la gestión del carrito
corresponde al microfrontend de Compra.

### Campaña Black Friday

Nombre completo:

`ucjc:descubrimiento:campana-cambiada@1`

Se emite en `window` cuando se enciende o apaga el botón "Black Friday UCJC"
y también al cargar la pieza, con el estado actual.

```json
{
  "activa": true,
  "codigo": "black-friday-2026",
  "etiqueta": "Black Friday UCJC",
  "momento": "2026-11-27T09:00:00.000Z"
}
```

Los consumidores son Compra y Datos.

### Moneda del catálogo

Nombre completo:

`ucjc:descubrimiento:moneda-cambiada@1`

Se emite en `window` al cargar la pieza, con la moneda actual, y cada vez que
cambia la moneda del catálogo: al pulsar EUR / USD o al limpiar los filtros si
la moneda vuelve a EUR.

```json
{
  "moneda": "USD",
  "momento": "2026-11-25T10:15:00.000Z"
}
```

Los consumidores son Compra y, si lo necesita, Datos. No cambia el precio de
`anadir-al-carrito@1`, que sigue yendo en euros.

### Evento escuchado

`ucjc:identidad:sesion-cambiada@1` (emisor: Identidad). Solo se usa para mostrar
si hay sesión iniciada; no se usan roles.

### Presentación campus (`ucjc-presentacion-campus@1`)

- **Estilos:** colores, tipografías (`--ucjc-font-sans` y `--ucjc-font-display`),
  radios y espaciados principales salen de las variables `--ucjc-*` del shell,
  siempre con valor de reserva (`var(--ucjc-brand, #0b3d4a)`). Los colores escritos
  a mano solo aparecen como reserva. No hay `!important`, ni `@font-face`, ni
  estilos fuera del componente.
- **Eventos:** al arrancar se comprueba `window.ucjcCampus?.version === '1'`. Si
  está, se emite con `ucjcCampus.emitir` y se escucha con `ucjcCampus.escuchar`; si
  no (por ejemplo en la demo del repo), se usa `window.dispatchEvent`.
- **Listeners:** el de `sesion-cambiada@1` se quita en `disconnectedCallback`.

### Filtros desde la URL

La pieza no modifica la URL de la página. Solo la lee al cargar, para abrir el
catálogo ya filtrado: `?desc_q=`, `desc_cat=`, `desc_pmax=`, `desc_tallas=`,
`desc_orden=`, `desc_moneda=`, `desc_bf=1` y `desc_ofertas=1`.

## 8. Estructura

- `src/main.js`: componente, interfaz y eventos.
- `src/main.test.js`: tests de los eventos emitidos (Vitest).
- `src/productos.js`: productos, categorías, tallas y descuentos de Black Friday.
- `src/iconos.js`: iconos de categoría que sirven de imagen del producto.
- `src/estilos.js`: estilos del componente.
- `index.html`: página de desarrollo.
- `public/index.html`: página de demostración para publicar.
- `vite.config.js`: configuración de compilación de `remote.js`.
- `.github/workflows/deploy.yml`: despliegue y versionado automático en GitHub Pages.
- `TIEMPO.md`: registro de dedicación del equipo.

## 9. Publicación y Versionado

El despliegue se realiza automáticamente mediante GitHub Actions sobre la rama `gh-pages`, manteniendo el historial de versiones publicadas (`keep_files: true`):

- **Web (demo):** https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/
- **Módulo versionado (por tag):** `https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v<VERSION>/remote.js`

### Flujo de versiones

1. **Incremento automático (Minor, entrega 14/12):** El workflow modificado en esta propuesta incrementa el segundo número y reinicia el patch a cero (`v0.1.7` → `v0.2.0`). Crea el tag y publica tanto la subcarpeta versionada como la raíz sin borrar versiones anteriores.
2. **Importante:** Con esta configuración, los siguientes `push` también aumentarán el segundo número. Después de la entrega se puede recuperar el versionado patch habitual mediante otro cambio revisado del workflow.

---

## Contratos nuevos del 9 de diciembre de 2026 (entrega 14/12)

Esta variante de Descubrimiento mantiene Black Friday, moneda EUR/USD, Favoritos con inicio de sesión,
contratos anteriores y estilo compartido del campus, y añade los cinco contratos nuevos:

| Dirección | Evento completo | Comportamiento |
|---|---|---|
| Emite | `ucjc:descubrimiento:seleccion-cambiada@1` | Abre ficha: `productoId`, `nombre`, `precio` en EUR y `momento`. Cierra ficha: los tres primeros a `null`. |
| Escucha | `ucjc:compra:carrito-cambiado@1` | Etiqueta `En el carrito (N)` por producto, recalculada con `lineas`. |
| Escucha | `ucjc:identidad:preferencias-cambiadas@1` | Admite código de idioma BCP 47 y densidad (`comoda`/`compacta`); traduce la interfaz a es/en y usa español de reserva para otras lenguas. |
| Escucha | `ucjc:compra:checkout-iniciado@1` | Avisa que hay pago en curso y bloquea nuevas incorporaciones hasta recibir el carrito vacío de Compra o cerrar sesión. |
| Escucha | `ucjc:datos:lista-pedidos-cambiada@1` | Muestra `Vuelve a comprar` con el último ID de pedido cuando corresponde al usuario activo. |

Se muestra `console.info('[evento ucjc]', ...)` para los eventos nuevos que emite y escucha.
Los listeners se registran a través de `ucjcCampus.escuchar` cuando está disponible y se liberan
al desmontar la pieza. En funcionamiento aislado utilizan `window.addEventListener`.

La ficha del contrato `lista-pedidos-cambiada@1` no transporta productos comprados; por eso
`Vuelve a comprar` enlaza al catálogo, sin fingir que puede recuperar las líneas de un pedido.

### Pruebas

```bash
npm ci
npm test
npm run build
```

`src/contratos-diciembre.test.js` incorpora pruebas del envío de selección y de la reacción a
carrito, preferencias, checkout y lista de pedidos. También comprueba la limpieza de listeners.
Los tests anteriores de `src/main.test.js` siguen formando parte de la suite.

### Publicación

**No sobrescribir versiones anteriores.** El workflow de `main` crea una nueva versión en
`gh-pages/vX.Y.Z/`; para esta entrega se aumenta el número menor (`v0.2.0` después de `v0.1.7`,
si no hay otra release posterior). La versión exacta depende de los tags existentes en GitHub.
Se debe verificar la URL real de `vX.Y.Z/remote.js` antes de comunicarla al profesor.

### Pendientes de verificación

- Los `detail` se han cotejado con el ZIP de `tienda-ucjc-contratos` recibido el 13/12/2026; queda verificar que ese ZIP sigue coincidiendo con el `main` remoto antes de publicar.
- Ejecutar los tests en CI y comprobar la versión publicada en el shell.
- Confirmar que la etiqueta «Vuelve a comprar» coincide con el diseño esperado del resto de piezas.
