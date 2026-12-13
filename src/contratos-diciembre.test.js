// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PRODUCTOS } from '../src/productos.js';
import {
  EVENTO_SELECCION_CAMBIADA,
  EVENTO_CARRITO_CAMBIADO,
  EVENTO_PREFERENCIAS_CAMBIADAS,
  EVENTO_CHECKOUT_INICIADO,
  EVENTO_LISTA_PEDIDOS_CAMBIADA,
  EVENTO_SESION_CAMBIADA
} from '../src/main.js';

// Cinco pruebas: una por contrato nuevo (presentación del profesor, 09/12/2026).
let pieza;
beforeEach(() => {
  document.body.innerHTML = '';
  window.localStorage.clear();
  pieza = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(pieza);
});
afterEach(() => { pieza.remove(); document.body.innerHTML = ''; delete window.ucjcCampus; vi.restoreAllMocks(); });

const enviar = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const momento = '2026-12-09T16:30:00+01:00';

describe('cinco contratos nuevos: Descubrimiento B', () => {
  it('seleccion-cambiada: emite producto al abrir y null al cerrar; precio contractual en EUR', () => {
    const recibidos = [];
    const escuchar = (e) => recibidos.push(e.detail);
    window.addEventListener(EVENTO_SELECCION_CAMBIADA, escuchar);
    const ver = pieza.shadowRoot.querySelector('.tarjeta [data-accion="ver"]');
    expect(ver).not.toBeNull();
    ver.click();
    expect(recibidos).toHaveLength(1);
    const producto = PRODUCTOS.find((p) => p.id === recibidos[0].productoId);
    expect(recibidos[0]).toEqual({
      productoId: producto.id,
      nombre: producto.nombre,
      precio: pieza.precioProducto(producto, 'EUR'),
      momento: expect.any(String)
    });
    expect(Number.isFinite(Date.parse(recibidos[0].momento))).toBe(true);
    pieza.shadowRoot.querySelector('.modal-contenido [data-accion="cerrar"]').click();
    expect(recibidos[1].productoId).toBeNull();
    expect(recibidos[1].nombre).toBeNull();
    expect(recibidos[1].precio).toBeNull();
    window.removeEventListener(EVENTO_SELECCION_CAMBIADA, escuchar);
  });

  it('carrito-cambiado: refleja unidades por producto y las quita al vaciarse', () => {
    const p = PRODUCTOS[0];
    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [{ productoId: p.id, nombre: p.nombre, precio: p.precioEUR, cantidad: 2 }],
      totalLineas: 2, momento
    });
    const tarjeta = pieza.shadowRoot.querySelector(`.tarjeta[data-producto="${p.id}"]`);
    expect(tarjeta?.querySelector('.etiqueta-carrito')?.textContent).toContain('(2)');
    enviar(EVENTO_CARRITO_CAMBIADO, { lineas: [], totalLineas: 0, momento });
    expect(pieza.shadowRoot.querySelector(`.tarjeta[data-producto="${p.id}"] .etiqueta-carrito`)).toBeNull();
  });

  it('preferencias-cambiadas: cambia idioma y densidad de la interfaz', () => {
    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, { idioma: 'en', densidad: 'compacta', momento });
    expect(pieza.getAttribute('data-densidad')).toBe('compacta');
    expect(pieza.shadowRoot.querySelector('.barra-busqueda input').placeholder).toBe('Search products...');
    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, { idioma: 'es', densidad: 'comoda', momento });
    expect(pieza.getAttribute('data-densidad')).toBe('comoda');
    expect(pieza.shadowRoot.querySelector('.barra-busqueda input').placeholder).toBe('Buscar productos...');
  });

  it('preferencias-cambiadas: acepta otro idioma BCP 47 y conserva densidad con reserva en español', () => {
    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, { idioma: 'lt', densidad: 'compacta', momento });
    expect(pieza.getAttribute('data-densidad')).toBe('compacta');
    expect(pieza.shadowRoot.querySelector('.barra-busqueda input').placeholder).toBe('Buscar productos...');
  });

  it('checkout-iniciado: muestra el aviso sin bloquear, y se quita cuando cambia el carrito', () => {
    enviar(EVENTO_CHECKOUT_INICIADO, { totalLineas: 2, totalImporte: 39.98, moneda: 'EUR', momento });
    const panel = pieza.shadowRoot.querySelector('.panel-checkout');
    expect(panel.hidden).toBe(false);
    expect(panel.textContent).toContain('pedido');
    // «Volver al carrito» en Compra no emite nada: bloquear dejaría el catálogo inservible
    expect(pieza.shadowRoot.querySelector('.tarjeta [data-accion="anadir"]').disabled).toBe(false);
    const p = PRODUCTOS[0];
    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [{ productoId: p.id, nombre: p.nombre, precio: p.precioEUR, cantidad: 3 }],
      totalLineas: 3, momento
    });
    expect(panel.hidden).toBe(true);
  });

  it('lista-pedidos-cambiada no interrumpe checkout solo por refrescar pedidos', () => {
    enviar(EVENTO_CHECKOUT_INICIADO, { totalLineas: 1, totalImporte: 19.99, moneda: 'EUR', momento });
    enviar(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
      usuarioId: 'u-123', totalPedidos: 2, ultimoPedidoId: 'PED-ANTERIOR', momento
    });
    expect(pieza.shadowRoot.querySelector('.panel-checkout').hidden).toBe(false);
    enviar(EVENTO_CARRITO_CAMBIADO, { lineas: [], totalLineas: 0, momento });
    expect(pieza.shadowRoot.querySelector('.panel-checkout').hidden).toBe(true);
  });

  it('lista-pedidos-cambiada: muestra último pedido del usuario y se vacía al cerrar sesión', () => {
    enviar(EVENTO_SESION_CAMBIADA, { autenticado: true, usuario: { id: 'u-123', nombre: 'Ana' } });
    enviar(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
      usuarioId: 'u-123', totalPedidos: 3, ultimoPedidoId: 'PED-2026-1101', momento
    });
    const panel = pieza.shadowRoot.querySelector('.panel-pedidos');
    expect(panel.hidden).toBe(false);
    expect(panel.textContent).toContain('PED-2026-1101');
    enviar(EVENTO_SESION_CAMBIADA, { autenticado: false, usuario: null });
    expect(panel.hidden).toBe(true);
  });
});


describe('integración con el shell y regresiones', () => {
  it('emplea ucjcCampus.emitir y escuchar, y libera las cuatro suscripciones nuevas', () => {
    pieza.remove();
    const escuchados = [];
    const quitados = [];
    const emitidos = [];
    window.ucjcCampus = {
      version: '1',
      emitir(nombre, detail) { emitidos.push(nombre); window.dispatchEvent(new CustomEvent(nombre, { detail })); },
      escuchar(nombre, fn) {
        escuchados.push(nombre);
        window.addEventListener(nombre, fn);
        return () => { quitados.push(nombre); window.removeEventListener(nombre, fn); };
      }
    };
    const segunda = document.createElement('ucjc-descubrimiento');
    document.body.appendChild(segunda);
    const ver = segunda.shadowRoot.querySelector('[data-accion="ver"]');
    ver.click();
    expect(emitidos).toContain(EVENTO_SELECCION_CAMBIADA);
    expect(escuchados).toContain(EVENTO_CARRITO_CAMBIADO);
    expect(escuchados).toContain(EVENTO_PREFERENCIAS_CAMBIADAS);
    expect(escuchados).toContain(EVENTO_CHECKOUT_INICIADO);
    expect(escuchados).toContain(EVENTO_LISTA_PEDIDOS_CAMBIADA);
    segunda.remove();
    expect(quitados).toEqual(expect.arrayContaining(escuchados));
    delete window.ucjcCampus;
  });

  it('checkout: se puede seguir añadiendo al carrito', () => {
    const recibidos = [];
    const manejador = (e) => recibidos.push(e.detail);
    window.addEventListener('ucjc:descubrimiento:anadir-al-carrito@1', manejador);
    enviar(EVENTO_CHECKOUT_INICIADO, { totalLineas: 1, totalImporte: 20, moneda: 'EUR', momento });
    pieza.anadirAlCarrito(PRODUCTOS.find((p) => p.tallas.length === 0));
    expect(recibidos).toHaveLength(1);
    window.removeEventListener('ucjc:descubrimiento:anadir-al-carrito@1', manejador);
  });
});

describe('foco del teclado', () => {
  // Compra contesta a cada añadido con carrito-cambiado, en el mismo instante
  const comoCompra = (e) => enviar(EVENTO_CARRITO_CAMBIADO, {
    lineas: [{ ...e.detail }], totalLineas: 1, momento
  });
  beforeEach(() => window.addEventListener('ucjc:descubrimiento:anadir-al-carrito@1', comoCompra));
  afterEach(() => window.removeEventListener('ucjc:descubrimiento:anadir-al-carrito@1', comoCompra));
  const activar = (selector) => {
    const boton = pieza.shadowRoot.querySelector(selector);
    boton.focus();
    boton.click();
  };
  const enfocado = () => pieza.shadowRoot.activeElement;
  const sinTalla = PRODUCTOS.find((p) => p.tallas.length === 0);
  const anadirDe = (id) => `.tarjeta[data-producto="${id}"] [data-accion="anadir"]`;

  it('se queda en «Añadir» aunque el catálogo se repinte', () => {
    activar(anadirDe(sinTalla.id));
    expect(enfocado()).toBe(pieza.shadowRoot.querySelector(anadirDe(sinTalla.id)));
  });

  it('al añadir desde la ficha vuelve al botón «Ver» que la abrió', () => {
    const ver = `.tarjeta[data-producto="${sinTalla.id}"] [data-accion="ver"]`;
    activar(ver);
    activar('.modal-contenido [data-accion="anadir"]');
    expect(enfocado()).toBe(pieza.shadowRoot.querySelector(ver));
  });

  it('un cambio de carrito no le quita el foco a quien está fuera', () => {
    const fuera = document.createElement('button');
    document.body.appendChild(fuera);
    fuera.focus();
    enviar(EVENTO_CARRITO_CAMBIADO, { lineas: [], totalLineas: 0, momento });
    expect(document.activeElement).toBe(fuera);
  });
});
