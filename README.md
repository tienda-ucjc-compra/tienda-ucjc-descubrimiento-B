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

`v0.2.1`, con los contratos `v0.2.16`.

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
(sube el tercer número). Las versiones anteriores no se modifican.

## Lo que falta

- Algunas etiquetas para lector de pantalla siguen en español en la versión en inglés.
- Solo hay textos en español e inglés.

## Archivos

- `src/main.js`: componente y eventos.
- `src/productos.js`: catálogo y descuentos.
- `src/estilos.js`: estilos.
- `src/*.test.js`: tests.
