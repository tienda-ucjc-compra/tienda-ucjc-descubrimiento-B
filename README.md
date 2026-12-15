# Tienda UCJC - Descubrimiento B

Catálogo de la Tienda UCJC (variante B de Descubrimiento), hecho como Web Component:
`<ucjc-descubrimiento>`.

## Equipo

- Adrián Pingarrón (responsable)
- Jaime Quezada
- Rodrigo Caminero
- Juan Paez
- Alessa Comparini

## Versión

Última versión publicada: v0.2.1. Los contratos @2 del 14/12/2026 están implementados en el Pull Request #2 y pendientes de publicación.

https://tienda-ucjc-compra.github.io/tienda-ucjc-descubrimiento-B/v0.2.1/remote.js

## Qué hace

- Muestra ocho productos con búsqueda, filtros por categoría, precio y talla, y ordenación.
- Ficha de producto.
- Precios en euros o dólares.
- Campaña Black Friday con precios rebajados.
- Favoritos (hace falta iniciar sesión).
- Textos en español e inglés y vista compacta.

## Eventos que emite

| Evento | Cuándo | Datos |
| --- | --- | --- |
| `ucjc:descubrimiento:anadir-al-carrito@1` | Al pulsar «Añadir» | `productoId`, `nombre`, `precio` (en euros), `cantidad` |
| `ucjc:descubrimiento:campana-cambiada@1` | Al cargar y al activar o quitar Black Friday | `activa`, `codigo`, `etiqueta`, `momento` |
| `ucjc:descubrimiento:moneda-cambiada@1` | Al cargar y al cambiar de moneda | `moneda`, `momento` |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Al abrir o cerrar la ficha | `productoId`, `nombre`, `precio` (en euros), `momento` |

## Eventos que escucha

| Evento | Qué se ve |
| --- | --- |
| `ucjc:identidad:sesion-cambiada@1` | Quién tiene la sesión y sus favoritos |
| `ucjc:identidad:preferencias-cambiadas@1` | Idioma y densidad |
| `ucjc:compra:carrito-cambiado@1` | «En el carrito (N)» en cada producto |
| `ucjc:compra:checkout-iniciado@1` | Aviso de que hay un pedido en revisión |
| `ucjc:datos:lista-pedidos-cambiada@1` | «Vuelve a comprar» con el último pedido |

## Contratos nuevos del 14 de diciembre de 2026

Descubrimiento B incorpora los tres contratos @2 firmados por el profesor:

| Evento | Papel de Descubrimiento B | Funcionamiento |
| --- | --- | --- |
| `ucjc:descubrimiento:anadir-al-carrito@2` | Emite | Al añadir un producto envía `productoId`, `nombre`, `precio`, `cantidad` y `moneda`. El precio corresponde a la moneda seleccionada. |
| `ucjc:compra:carrito-cambiado@2` | Escucha | Actualiza «En el carrito (N)» y muestra la moneda del carrito. |
| `ucjc:datos:lista-pedidos-cambiada@2` | Escucha | Actualiza «Vuelve a comprar» utilizando `causa` y `revision`, e ignora revisiones antiguas o repetidas. |

### Compatibilidad

- Se conservan los contratos @1 anteriores.
- Para evitar productos duplicados, cada pulsación de «Añadir» emite solo una versión del evento: @1 o @2.
- Si Compra anuncia `carrito-cambiado@2`, se utiliza `anadir-al-carrito@2`.
- Si Compra anuncia únicamente `carrito-cambiado@1`, se utiliza `anadir-al-carrito@1`.
- Black Friday, Favoritos, filtros y traducciones siguen disponibles.

### Pruebas

Los archivos `src/main.test.js` y `src/contratos-diciembre.test.js` comprueban los contratos anteriores, los tres nuevos contratos @2 y la compatibilidad entre versiones.

Las comprobaciones de tests y compilación del Pull Request #2 han terminado correctamente.


## Estilo

Usa las variables `--ucjc-*` y `window.ucjcCampus` del shell, con valores de reserva
para poder abrirlo fuera de la tienda.

## Cómo ejecutarlo

```bash
npm ci
npm run dev
```

Tests y compilación:

```bash
npm test
npm run build
```

## Publicación

Cada `push` a `main` pasa los tests y publica en GitHub Pages una versión nueva
(crea una etiqueta de versión nueva). Las versiones anteriores no se modifican.

## Lo que falta

- Algunas etiquetas para lector de pantalla siguen en español en la versión en inglés.
- Solo hay textos en español e inglés.

## Archivos

- `src/main.js`: componente y eventos.
- `src/productos.js`: catálogo y descuentos.
- `src/estilos.js`: estilos.
- `src/*.test.js`: tests.
