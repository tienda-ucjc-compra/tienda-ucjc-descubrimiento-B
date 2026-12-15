
// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PRODUCTOS } from '../src/productos.js';

import {
  EVENTO_SELECCION_CAMBIADA,
  EVENTO_CARRITO_CAMBIADO,
  EVENTO_PREFERENCIAS_CAMBIADAS,
  EVENTO_CHECKOUT_INICIADO,
  EVENTO_LISTA_PEDIDOS_CAMBIADA,
  EVENTO_SESION_CAMBIADA,
  EVENTO_ANADIR_AL_CARRITO,
  EVENTO_ANADIR_AL_CARRITO_V2,
  EVENTO_CARRITO_CAMBIADO_V2,
  EVENTO_LISTA_PEDIDOS_CAMBIADA_V2
} from '../src/main.js';

// Contratos del 09/12/2026 y contratos @2 del 14/12/2026.

let pieza;

beforeEach(() => {
  document.body.innerHTML = '';
  window.localStorage.clear();
  pieza = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(pieza);
});

afterEach(() => {
  pieza.remove();
  document.body.innerHTML = '';
  delete window.ucjcCampus;
  vi.restoreAllMocks();
});

const enviar = (nombre, detail) =>
  window.dispatchEvent(new CustomEvent(nombre, { detail }));

const momento = '2026-12-09T16:30:00+01:00';

describe('cinco contratos anteriores: Descubrimiento B', () => {
  it('seleccion-cambiada: emite producto al abrir y null al cerrar', () => {
    const recibidos = [];
    const escuchar = (e) => recibidos.push(e.detail);

    window.addEventListener(EVENTO_SELECCION_CAMBIADA, escuchar);

    try {
      const ver = pieza.shadowRoot.querySelector(
        '.tarjeta [data-accion="ver"]'
      );

      expect(ver).not.toBeNull();
      ver.click();

      expect(recibidos).toHaveLength(1);

      const producto = PRODUCTOS.find(
        (p) => p.id === recibidos[0].productoId
      );

      expect(recibidos[0]).toEqual({
        productoId: producto.id,
        nombre: producto.nombre,
        precio: pieza.precioProducto(producto, 'EUR'),
        momento: expect.any(String)
      });

      expect(
        Number.isFinite(Date.parse(recibidos[0].momento))
      ).toBe(true);

      pieza.shadowRoot.querySelector(
        '.modal-contenido [data-accion="cerrar"]'
      ).click();

      expect(recibidos[1].productoId).toBeNull();
      expect(recibidos[1].nombre).toBeNull();
      expect(recibidos[1].precio).toBeNull();
    } finally {
      window.removeEventListener(
        EVENTO_SELECCION_CAMBIADA,
        escuchar
      );
    }
  });

  it('carrito@1: refleja las unidades y las quita al vaciarse', () => {
    const p = PRODUCTOS[0];

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [
        {
          productoId: p.id,
          nombre: p.nombre,
          precio: p.precioEUR,
          cantidad: 2
        }
      ],
      totalLineas: 2,
      momento
    });

    const selector =
      `.tarjeta[data-producto="${p.id}"] .etiqueta-carrito`;

    expect(
      pieza.shadowRoot.querySelector(selector)?.textContent
    ).toContain('(2)');

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [],
      totalLineas: 0,
      momento
    });

    expect(
      pieza.shadowRoot.querySelector(selector)
    ).toBeNull();
  });

  it('preferencias: cambia idioma y densidad', () => {
    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, {
      idioma: 'en',
      densidad: 'compacta',
      momento
    });

    expect(pieza.getAttribute('data-densidad')).toBe('compacta');

    expect(
      pieza.shadowRoot.querySelector(
        '.barra-busqueda input'
      ).placeholder
    ).toBe('Search products...');

    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, {
      idioma: 'es',
      densidad: 'comoda',
      momento
    });

    expect(pieza.getAttribute('data-densidad')).toBe('comoda');

    expect(
      pieza.shadowRoot.querySelector(
        '.barra-busqueda input'
      ).placeholder
    ).toBe('Buscar productos...');
  });

  it('preferencias: acepta otro idioma BCP 47 con reserva en español', () => {
    enviar(EVENTO_PREFERENCIAS_CAMBIADAS, {
      idioma: 'lt',
      densidad: 'compacta',
      momento
    });

    expect(pieza.getAttribute('data-densidad')).toBe('compacta');

    expect(
      pieza.shadowRoot.querySelector(
        '.barra-busqueda input'
      ).placeholder
    ).toBe('Buscar productos...');
  });

  it('checkout: muestra el aviso y lo quita cuando cambia el carrito', () => {
    enviar(EVENTO_CHECKOUT_INICIADO, {
      totalLineas: 2,
      totalImporte: 39.98,
      moneda: 'EUR',
      momento
    });

    const panel = pieza.shadowRoot.querySelector('.panel-checkout');

    expect(panel.hidden).toBe(false);
    expect(panel.textContent).toContain('pedido');

    expect(
      pieza.shadowRoot.querySelector(
        '.tarjeta [data-accion="anadir"]'
      ).disabled
    ).toBe(false);

    const p = PRODUCTOS[0];

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [
        {
          productoId: p.id,
          nombre: p.nombre,
          precio: p.precioEUR,
          cantidad: 3
        }
      ],
      totalLineas: 3,
      momento
    });

    expect(panel.hidden).toBe(true);
  });

  it('refrescar pedidos@1 no interrumpe el checkout', () => {
    enviar(EVENTO_CHECKOUT_INICIADO, {
      totalLineas: 1,
      totalImporte: 19.99,
      moneda: 'EUR',
      momento
    });

    enviar(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
      usuarioId: 'u-123',
      totalPedidos: 2,
      ultimoPedidoId: 'PED-ANTERIOR',
      momento
    });

    expect(
      pieza.shadowRoot.querySelector('.panel-checkout').hidden
    ).toBe(false);

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [],
      totalLineas: 0,
      momento
    });

    expect(
      pieza.shadowRoot.querySelector('.panel-checkout').hidden
    ).toBe(true);
  });

  it('pedidos@1: muestra el último pedido y se limpia al cerrar sesión', () => {
    enviar(EVENTO_SESION_CAMBIADA, {
      autenticado: true,
      usuario: {
        id: 'u-123',
        nombre: 'Ana'
      }
    });

    enviar(EVENTO_LISTA_PEDIDOS_CAMBIADA, {
      usuarioId: 'u-123',
      totalPedidos: 3,
      ultimoPedidoId: 'PED-2026-1101',
      momento
    });

    const panel = pieza.shadowRoot.querySelector('.panel-pedidos');

    expect(panel.hidden).toBe(false);
    expect(panel.textContent).toContain('PED-2026-1101');

    enviar(EVENTO_SESION_CAMBIADA, {
      autenticado: false,
      usuario: null
    });

    expect(panel.hidden).toBe(true);
  });
});

describe('tres contratos @2 firmados el 14/12/2026', () => {
  it('anadir@2: precio USD y moneda, junto a @1 en euros', () => {
    const v1 = [];
    const v2 = [];

    const onV1 = (e) => v1.push(e.detail);
    const onV2 = (e) => v2.push(e.detail);

    window.addEventListener(EVENTO_ANADIR_AL_CARRITO, onV1);
    window.addEventListener(EVENTO_ANADIR_AL_CARRITO_V2, onV2);

    try {
      const p = PRODUCTOS.find(
        (producto) => producto.tallas.length === 0
      );

      pieza.shadowRoot.querySelector(
        '[data-moneda="USD"]'
      ).click();

      pieza.shadowRoot.querySelector(
        `.tarjeta[data-producto="${p.id}"] [data-accion="anadir"]`
      ).click();

      expect(v2).toEqual([
        {
          productoId: p.id,
          nombre: p.nombre,
          precio: p.precioUSD,
          cantidad: 1,
          moneda: 'USD'
        }
      ]);

      expect(v1).toEqual([
        { productoId: p.id, nombre: p.nombre, precio: p.precioEUR, cantidad: 1 }
      ]);
    } finally {
      window.removeEventListener(EVENTO_ANADIR_AL_CARRITO, onV1);
      window.removeEventListener(EVENTO_ANADIR_AL_CARRITO_V2, onV2);
    }
  });

  it('carrito@2: refleja unidades y moneda e ignora el eco de @1', () => {
    const p = PRODUCTOS[0];

    enviar(EVENTO_CARRITO_CAMBIADO_V2, {
      lineas: [
        {
          productoId: p.id,
          nombre: p.nombre,
          precio: p.precioUSD,
          cantidad: 3
        }
      ],
      totalLineas: 3,
      moneda: 'USD',
      momento
    });

    const selector =
      `.tarjeta[data-producto="${p.id}"] .etiqueta-carrito`;

    expect(
      pieza.shadowRoot.querySelector(selector)?.textContent
    ).toContain('(3)');

    expect(
      pieza.shadowRoot.querySelector(selector)?.textContent
    ).toContain('USD');

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [],
      totalLineas: 0,
      momento
    });

    expect(
      pieza.shadowRoot.querySelector(selector)?.textContent
    ).toContain('(3)');

    enviar(EVENTO_CARRITO_CAMBIADO_V2, {
      lineas: [],
      totalLineas: 0,
      moneda: 'EUR',
      momento
    });

    expect(
      pieza.shadowRoot.querySelector(selector)
    ).toBeNull();
  });

  it('pedidos@2: ignora revisiones iguales o antiguas', () => {
    enviar(EVENTO_SESION_CAMBIADA, {
      autenticado: true,
      usuario: {
        id: 'u-123',
        nombre: 'Ana'
      }
    });

    const anunciar = (revision, ultimoPedidoId, causa = 'pedido') => {
      enviar(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, {
        usuarioId: 'u-123',
        totalPedidos: 2,
        ultimoPedidoId,
        causa,
        revision,
        momento
      });
    };

    const panel = pieza.shadowRoot.querySelector('.panel-pedidos');

    anunciar(3, 'PED-NUEVO');

    expect(panel.textContent).toContain('PED-NUEVO');

    anunciar(2, 'PED-ANTIGUO');
    anunciar(3, 'PED-IGUAL');

    expect(panel.textContent).toContain('PED-NUEVO');
    expect(panel.textContent).not.toContain('PED-ANTIGUO');
    expect(panel.textContent).not.toContain('PED-IGUAL');

    anunciar(4, 'PED-MAS-RECIENTE');

    expect(panel.textContent).toContain('PED-MAS-RECIENTE');
  });
});

describe('integración con el shell y regresiones', () => {
  it('usa ucjcCampus y libera las suscripciones @1 y @2', () => {
    pieza.remove();

    const escuchados = [];
    const quitados = [];
    const emitidos = [];

    window.ucjcCampus = {
      version: '1',

      emitir(nombre, detail) {
        emitidos.push(nombre);
        window.dispatchEvent(
          new CustomEvent(nombre, { detail })
        );
      },

      escuchar(nombre, fn) {
        escuchados.push(nombre);
        window.addEventListener(nombre, fn);

        return () => {
          quitados.push(nombre);
          window.removeEventListener(nombre, fn);
        };
      }
    };

    const segunda = document.createElement('ucjc-descubrimiento');
    document.body.appendChild(segunda);

    const ver = segunda.shadowRoot.querySelector(
      '[data-accion="ver"]'
    );

    ver.click();

    expect(emitidos).toContain(EVENTO_SELECCION_CAMBIADA);
    expect(escuchados).toContain(EVENTO_CARRITO_CAMBIADO);
    expect(escuchados).toContain(EVENTO_CARRITO_CAMBIADO_V2);
    expect(escuchados).toContain(EVENTO_PREFERENCIAS_CAMBIADAS);
    expect(escuchados).toContain(EVENTO_CHECKOUT_INICIADO);
    expect(escuchados).toContain(EVENTO_LISTA_PEDIDOS_CAMBIADA);
    expect(escuchados).toContain(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2);

    segunda.remove();

    expect(quitados).toEqual(
      expect.arrayContaining(escuchados)
    );

    delete window.ucjcCampus;
  });

  it('checkout: permite seguir añadiendo productos', () => {
    const recibidos = [];
    const manejador = (e) => recibidos.push(e.detail);

    window.addEventListener(
      EVENTO_ANADIR_AL_CARRITO_V2,
      manejador
    );

    try {
      enviar(EVENTO_CHECKOUT_INICIADO, {
        totalLineas: 1,
        totalImporte: 20,
        moneda: 'EUR',
        momento
      });

      pieza.anadirAlCarrito(
        PRODUCTOS.find((p) => p.tallas.length === 0)
      );

      expect(recibidos).toHaveLength(1);
      expect(recibidos[0]).toHaveProperty('moneda', 'EUR');
    } finally {
      window.removeEventListener(
        EVENTO_ANADIR_AL_CARRITO_V2,
        manejador
      );
    }
  });
});

describe('foco del teclado', () => {
  // Simula la respuesta inmediata de Compra con carrito@2.
  const comoCompra = (e) =>
    enviar(EVENTO_CARRITO_CAMBIADO_V2, {
      lineas: [
        {
          productoId: e.detail.productoId,
          nombre: e.detail.nombre,
          precio: e.detail.precio,
          cantidad: e.detail.cantidad
        }
      ],
      totalLineas: 1,
      moneda: e.detail.moneda,
      momento
    });

  beforeEach(() => {
    window.addEventListener(
      EVENTO_ANADIR_AL_CARRITO_V2,
      comoCompra
    );
  });

  afterEach(() => {
    window.removeEventListener(
      EVENTO_ANADIR_AL_CARRITO_V2,
      comoCompra
    );
  });

  const activar = (selector) => {
    const boton = pieza.shadowRoot.querySelector(selector);
    boton.focus();
    boton.click();
  };

  const enfocado = () => pieza.shadowRoot.activeElement;

  const sinTalla = PRODUCTOS.find(
    (p) => p.tallas.length === 0
  );

  const anadirDe = (id) =>
    `.tarjeta[data-producto="${id}"] [data-accion="anadir"]`;

  it('mantiene el foco en Añadir aunque se repinte el catálogo', () => {
    activar(anadirDe(sinTalla.id));

    expect(enfocado()).toBe(
      pieza.shadowRoot.querySelector(
        anadirDe(sinTalla.id)
      )
    );
  });

  it('al añadir desde la ficha vuelve al botón Ver', () => {
    const ver =
      `.tarjeta[data-producto="${sinTalla.id}"] [data-accion="ver"]`;

    activar(ver);
    activar('.modal-contenido [data-accion="anadir"]');

    expect(enfocado()).toBe(
      pieza.shadowRoot.querySelector(ver)
    );
  });

  it('un cambio de carrito no quita el foco a otro elemento', () => {
    const fuera = document.createElement('button');
    document.body.appendChild(fuera);
    fuera.focus();

    enviar(EVENTO_CARRITO_CAMBIADO, {
      lineas: [],
      totalLineas: 0,
      momento
    });

    expect(document.activeElement).toBe(fuera);
  });
});
