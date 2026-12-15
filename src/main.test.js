
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import './main.js';
import { PRODUCTOS } from './productos.js';

// Tests de los eventos que emite Descubrimiento.
// Regla 8 de ucjc-presentacion-campus@1:
// comprobar el detail de cada evento emitido.

const EV_ANADIR_V1 = 'ucjc:descubrimiento:anadir-al-carrito@1';
const EV_ANADIR = 'ucjc:descubrimiento:anadir-al-carrito@2';
const EV_CARRITO_V1 = 'ucjc:compra:carrito-cambiado@1';
const EV_CARRITO_V2 = 'ucjc:compra:carrito-cambiado@2';
const EV_CAMPANA = 'ucjc:descubrimiento:campana-cambiada@1';
const EV_MONEDA = 'ucjc:descubrimiento:moneda-cambiada@1';
const ISO_8601 = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;

let elemento;
let recibidos;
const escuchas = [];

// Guarda todos los eventos ucjc emitidos, en orden, con su detail.
function escuchar(nombre) {
  const fn = (e) => recibidos.push({ nombre, detail: e.detail });
  window.addEventListener(nombre, fn);
  escuchas.push([nombre, fn]);
}

const de = (nombre) =>
  recibidos.filter((r) => r.nombre === nombre).map((r) => r.detail);

const raiz = () => elemento.shadowRoot;
const boton = (selector) => raiz().querySelector(selector);
const enTarjeta = (id, selector) =>
  boton(`.tarjeta[data-producto="${id}"] ${selector}`);

function montar(query = '') {
  window.history.replaceState(null, '', `/${query}`);
  elemento = document.createElement('ucjc-descubrimiento');
  document.body.appendChild(elemento);
}

beforeEach(() => {
  recibidos = [];
  [EV_ANADIR_V1, EV_ANADIR, EV_CAMPANA, EV_MONEDA].forEach(escuchar);
});

afterEach(() => {
  elemento?.remove();
  escuchas.splice(0).forEach(([n, fn]) =>
    window.removeEventListener(n, fn)
  );
  window.history.replaceState(null, '', '/');
});

describe('contrato de carga', () => {
  it('registra <ucjc-descubrimiento> y exporta { nombre, version }', async () => {
    const modulo = await import('./main.js');

    expect(customElements.get('ucjc-descubrimiento')).toBeDefined();
    expect(modulo.default).toEqual({
      nombre: 'descubrimiento',
      version: expect.any(String),
    });
  });
});

describe('ucjc:descubrimiento:anadir-al-carrito@2', () => {
  const sinTallas = PRODUCTOS.find(
    (p) => p.tallas.length === 0 && p.descuento > 0
  );
  const conTallas = PRODUCTOS.find((p) => p.tallas.length > 0);

  it('envía los cinco campos firmados, incluida la moneda EUR', () => {
    montar();

    enTarjeta(sinTallas.id, '[data-accion="anadir"]').click();

    const eventos = de(EV_ANADIR);

    expect(eventos).toHaveLength(1);
    expect(Object.keys(eventos[0]).sort()).toEqual([
      'cantidad',
      'moneda',
      'nombre',
      'precio',
      'productoId',
    ]);

    expect(eventos[0]).toEqual({
      productoId: sinTallas.id,
      nombre: sinTallas.nombre,
      precio: sinTallas.precioEUR,
      cantidad: 1,
      moneda: 'EUR',
    });

    // En el mismo clic sale también @1, antes que @2, y siempre en euros.
    expect(de(EV_ANADIR_V1)).toEqual([{
      productoId: sinTallas.id,
      nombre: sinTallas.nombre,
      precio: sinTallas.precioEUR,
      cantidad: 1,
    }]);
    expect(recibidos.map((r) => r.nombre).filter((n) => n.includes('anadir')))
      .toEqual([EV_ANADIR_V1, EV_ANADIR]);
  });

  it('no se emite si el producto necesita talla y no se ha elegido', () => {
    montar();

    enTarjeta(conTallas.id, '[data-accion="anadir"]').click();

    expect(de(EV_ANADIR)).toHaveLength(0);
    expect(de(EV_ANADIR_V1)).toHaveLength(0);
  });

  it('se emite al elegir talla y añadir', () => {
    montar();

    enTarjeta(
      conTallas.id,
      `[data-accion="talla"][data-talla="${conTallas.tallas[0]}"]`
    ).click();

    enTarjeta(conTallas.id, '[data-accion="anadir"]').click();

    expect(de(EV_ANADIR)).toEqual([
      {
        productoId: conTallas.id,
        nombre: conTallas.nombre,
        precio: conTallas.precioEUR,
        cantidad: 1,
        moneda: 'EUR',
      },
    ]);
  });

  it('en USD envía @2 en dólares y @1 en euros', () => {
    montar();

    boton('[data-moneda="USD"]').click();
    enTarjeta(sinTallas.id, '[data-accion="anadir"]').click();

    expect(de(EV_ANADIR)[0]).toMatchObject({
      precio: sinTallas.precioUSD,
      moneda: 'USD',
    });

    expect(de(EV_ANADIR_V1)).toHaveLength(1);
    expect(de(EV_ANADIR_V1)[0].precio).toBe(sinTallas.precioEUR);
    expect(de(EV_ANADIR_V1)[0]).not.toHaveProperty('moneda');
  });

  it('con Black Friday envía el precio rebajado y ningún campo extra', () => {
    montar();

    boton('.btn-bf').click();
    enTarjeta(sinTallas.id, '[data-accion="anadir"]').click();

    const [detail] = de(EV_ANADIR);

    expect(detail.precio).toBeCloseTo(
      sinTallas.precioEUR * (1 - sinTallas.descuento / 100),
      1
    );
    expect(detail.precio).toBeLessThan(sinTallas.precioEUR);
    expect(detail.moneda).toBe('EUR');
    expect(detail).not.toHaveProperty('descuento');
  });

  it('emite @1 y @2 una sola vez por clic, anuncie Compra lo que anuncie', () => {
    const detail = { lineas: [], totalLineas: 0, momento: new Date().toISOString() };
    montar();

    window.dispatchEvent(new CustomEvent(EV_CARRITO_V1, { detail }));
    enTarjeta(sinTallas.id, '[data-accion="anadir"]').click();
    expect(de(EV_ANADIR_V1)).toHaveLength(1);
    expect(de(EV_ANADIR)).toHaveLength(1);

    window.dispatchEvent(new CustomEvent(EV_CARRITO_V2, { detail: { ...detail, moneda: 'EUR' } }));
    enTarjeta(sinTallas.id, '[data-accion="anadir"]').click();
    expect(de(EV_ANADIR_V1)).toHaveLength(2);
    expect(de(EV_ANADIR)).toHaveLength(2);
  });
});

describe('ucjc:descubrimiento:campana-cambiada@1', () => {
  const comprobarDetail = (detail, activa) => {
    expect(Object.keys(detail).sort()).toEqual([
      'activa',
      'codigo',
      'etiqueta',
      'momento',
    ]);

    expect(detail).toMatchObject({
      activa,
      codigo: 'black-friday-2026',
      etiqueta: 'Black Friday UCJC',
    });

    expect(detail.momento).toMatch(ISO_8601);
  };

  it('se emite al cargar con el estado actual apagado', () => {
    montar();

    const eventos = de(EV_CAMPANA);

    expect(eventos).toHaveLength(1);
    comprobarDetail(eventos[0], false);
  });

  it('se emite al cargar encendida si viene así en la URL', () => {
    montar('?desc_bf=1');
    comprobarDetail(de(EV_CAMPANA)[0], true);
  });

  it('se emite al encender y apagar la campaña', () => {
    montar();

    boton('.btn-bf').click();
    boton('.btn-bf').click();

    const eventos = de(EV_CAMPANA);

    expect(eventos).toHaveLength(3);
    comprobarDetail(eventos[1], true);
    comprobarDetail(eventos[2], false);
  });
});

describe('ucjc:descubrimiento:moneda-cambiada@1', () => {
  const comprobarDetail = (detail, moneda) => {
    expect(Object.keys(detail).sort()).toEqual([
      'momento',
      'moneda',
    ]);

    expect(detail.moneda).toBe(moneda);
    expect(detail.momento).toMatch(ISO_8601);
  };

  it('se emite al cargar con la moneda actual EUR', () => {
    montar();

    const eventos = de(EV_MONEDA);

    expect(eventos).toHaveLength(1);
    comprobarDetail(eventos[0], 'EUR');
  });

  it('se emite al cargar con la moneda de la URL', () => {
    montar('?desc_moneda=USD');
    comprobarDetail(de(EV_MONEDA)[0], 'USD');
  });

  it('se emite al cambiar de moneda y no si se pulsa la actual', () => {
    montar();

    boton('[data-moneda="EUR"]').click();
    boton('[data-moneda="USD"]').click();
    boton('[data-moneda="EUR"]').click();

    const eventos = de(EV_MONEDA);

    expect(eventos.map((d) => d.moneda)).toEqual([
      'EUR',
      'USD',
      'EUR',
    ]);

    eventos.forEach((d, i) =>
      comprobarDetail(d, ['EUR', 'USD', 'EUR'][i])
    );
  });

  it('se emite al limpiar filtros si la moneda vuelve a EUR', () => {
    montar();

    boton('[data-moneda="USD"]').click();
    boton('.limpiar').click();

    expect(de(EV_MONEDA).map((d) => d.moneda)).toEqual([
      'EUR',
      'USD',
      'EUR',
    ]);
  });
});

describe('ucjc-presentacion-campus@1 (reglas 6 y 7)', () => {
  function campusFalso() {
    const llamadas = {
      emitir: [],
      escuchar: [],
      quitados: [],
    };

    window.ucjcCampus = {
      version: '1',

      emitir: (nombre, detail) => {
        llamadas.emitir.push(nombre);
        window.dispatchEvent(new CustomEvent(nombre, { detail }));
      },

      escuchar: (nombre, fn) => {
        llamadas.escuchar.push(nombre);
        window.addEventListener(nombre, fn);

        return () => {
          llamadas.quitados.push(nombre);
          window.removeEventListener(nombre, fn);
        };
      },
    };

    return llamadas;
  }

  afterEach(() => {
    delete window.ucjcCampus;
  });

  it('dentro de la tienda emite y escucha con ucjcCampus', () => {
    const llamadas = campusFalso();

    montar();
    boton('[data-moneda="USD"]').click();

    expect(llamadas.emitir).toEqual([
      EV_CAMPANA,
      EV_MONEDA,
      EV_MONEDA,
    ]);

    expect(llamadas.escuchar).toEqual(expect.arrayContaining([
      'ucjc:identidad:sesion-cambiada@1',
      'ucjc:compra:carrito-cambiado@1',
      'ucjc:compra:carrito-cambiado@2',
      'ucjc:identidad:preferencias-cambiadas@1',
      'ucjc:compra:checkout-iniciado@1',
      'ucjc:datos:lista-pedidos-cambiada@1',
      'ucjc:datos:lista-pedidos-cambiada@2',
    ]));

    expect(de(EV_MONEDA).map((d) => d.moneda)).toEqual([
      'EUR',
      'USD',
    ]);
  });

  it('con una versión de ucjcCampus distinta de 1 usa window.dispatchEvent', () => {
    const llamadas = campusFalso();
    window.ucjcCampus.version = '2';

    montar();

    expect(llamadas.emitir).toEqual([]);
    expect(de(EV_CAMPANA)).toHaveLength(1);
  });

  it('deja de escuchar sesion-cambiada@1 al quitar la pieza', () => {
    const llamadas = campusFalso();

    montar();
    elemento.remove();

    expect(llamadas.quitados).toEqual(
      expect.arrayContaining(llamadas.escuchar)
    );
  });

  it('sin ucjcCampus también deja de escuchar la sesión', () => {
    montar();

    const antes = raiz().querySelector('.estado-sesion').textContent;

    elemento.remove();

    window.dispatchEvent(new CustomEvent(
      'ucjc:identidad:sesion-cambiada@1',
      {
        detail: {
          autenticado: true,
          usuario: {
            id: 'u-1',
            email: 'ana@ucjc.edu',
            nombre: 'Ana',
          },
        },
      }
    ));

    expect(
      raiz().querySelector('.estado-sesion').textContent
    ).toBe(antes);
  });
});

// El shell aplica transform a la sección y eso descoloca lo que usa position: fixed.
// La ficha y el aviso se abren como popover para salir siempre en la pantalla.
describe('ficha y aviso por encima de la página', () => {
  let abiertos;

  beforeEach(() => {
    abiertos = [];
    // jsdom no tiene popover: se apunta qué elemento se abre
    HTMLElement.prototype.showPopover = function () {
      abiertos.push(this.className);
    };
    HTMLElement.prototype.hidePopover = function () {};
  });

  afterEach(() => {
    delete HTMLElement.prototype.showPopover;
    delete HTMLElement.prototype.hidePopover;
  });

  it('abre la ficha como popover', () => {
    montar();
    enTarjeta('prod-108', '[data-accion="ver"]').click();

    expect(boton('.modal-overlay').getAttribute('popover')).toBe('manual');
    expect(abiertos).toEqual(['modal-overlay']);
  });

  it('abre el aviso como popover al añadir', () => {
    montar();
    enTarjeta('prod-108', '[data-accion="anadir"]').click();

    expect(boton('.aviso').getAttribute('popover')).toBe('manual');
    expect(abiertos).toEqual(['aviso anadido visible']);
  });

  it('sin popover en el navegador la ficha y el aviso siguen funcionando', () => {
    delete HTMLElement.prototype.showPopover;
    delete HTMLElement.prototype.hidePopover;
    montar();
    enTarjeta('prod-108', '[data-accion="ver"]').click();
    boton('.modal-contenido [data-accion="anadir"]').click();

    expect(de(EV_ANADIR)).toHaveLength(1);
    expect(boton('.aviso').textContent).toContain('Llavero');
  });
});

describe('limpiar filtros no olvida el carrito', () => {
  const linea = { productoId: 'prod-108', nombre: 'Llavero metálico', precio: 5, cantidad: 1 };
  const avisarCarrito = (nombre, extra = {}) =>
    window.dispatchEvent(new CustomEvent(nombre, {
      detail: { lineas: [linea], totalLineas: 1, momento: new Date().toISOString(), ...extra },
    }));

  it('mantiene la moneda del carrito', () => {
    montar();
    avisarCarrito(EV_CARRITO_V2, { moneda: 'EUR' });
    boton('.limpiar').click();

    expect(enTarjeta('prod-108', '.etiqueta-carrito').textContent).toContain('EUR');
  });
});

// El shell ya escribe en consola cada evento; si la pieza también lo hace, sale repetido.
describe('consola', () => {
  it('no repite los eventos que ya registra el shell', () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    montar();
    window.dispatchEvent(new CustomEvent(EV_CARRITO_V2, {
      detail: { lineas: [], totalLineas: 0, moneda: 'EUR', momento: new Date().toISOString() },
    }));
    enTarjeta('prod-108', '[data-accion="anadir"]').click();
    enTarjeta('prod-108', '[data-accion="ver"]').click();

    expect(info.mock.calls.filter(([a]) => a === '[evento ucjc]')).toEqual([]);
    info.mockRestore();
  });
});
