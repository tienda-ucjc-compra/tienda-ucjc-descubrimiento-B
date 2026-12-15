import { CATEGORIAS, TALLAS, PRODUCTOS } from './productos.js';
import { ESTILOS } from './estilos.js';
import { imagenProducto } from './iconos.js';
// Nombre del evento según el contrato (PR #2 de tienda-ucjc-contratos)
export const EVENTO_ANADIR_AL_CARRITO = 'ucjc:descubrimiento:anadir-al-carrito@1';
export const EVENTO_ANADIR_AL_CARRITO_V2 = 'ucjc:descubrimiento:anadir-al-carrito@2';
// Evento que escuchamos (emisor: Identidad). Contrato firmado ucjc-identidad-sesion-cambiada@1
export const EVENTO_SESION_CAMBIADA = 'ucjc:identidad:sesion-cambiada@1';
// Evento que emitimos al encender o apagar Black Friday (consumidores: Compra y Datos).
// Contrato ucjc-descubrimiento-campana-cambiada@1: solo los campos activa, codigo, etiqueta y momento.
export const EVENTO_CAMPANA_CAMBIADA = 'ucjc:descubrimiento:campana-cambiada@1';
// Evento que emitimos al cambiar la moneda del catálogo (consumidores: Compra y, opcionalmente, Datos).
// Contrato ucjc-descubrimiento-moneda-cambiada@1: solo los campos moneda y momento.
export const EVENTO_MONEDA_CAMBIADA = 'ucjc:descubrimiento:moneda-cambiada@1';

// Contrato ucjc-presentacion-campus@1: dentro de la tienda el shell deja window.ucjcCampus (versión '1').
// Si no está (por ejemplo en la demo del repo), la pieza funciona igual con window.dispatchEvent.
const campus = () => (window.ucjcCampus?.version === '1' ? window.ucjcCampus : null);

function emitir(nombre, detail) {
  const c = campus();
  if (c) c.emitir(nombre, detail);
  else window.dispatchEvent(new CustomEvent(nombre, { detail }));
}

// Devuelve la función que deja de escuchar, como ucjcCampus.escuchar
function escuchar(nombre, manejador) {
  const c = campus();
  if (c) return c.escuchar(nombre, manejador);
  window.addEventListener(nombre, manejador);
  return () => window.removeEventListener(nombre, manejador);
}

// Contratos firmados el 09/12/2026 (según la presentación del profesor).
export const EVENTO_SELECCION_CAMBIADA = 'ucjc:descubrimiento:seleccion-cambiada@1';
export const EVENTO_CARRITO_CAMBIADO = 'ucjc:compra:carrito-cambiado@1';
export const EVENTO_CARRITO_CAMBIADO_V2 = 'ucjc:compra:carrito-cambiado@2';
export const EVENTO_PREFERENCIAS_CAMBIADAS = 'ucjc:identidad:preferencias-cambiadas@1';
export const EVENTO_CHECKOUT_INICIADO = 'ucjc:compra:checkout-iniciado@1';
export const EVENTO_LISTA_PEDIDOS_CAMBIADA = 'ucjc:datos:lista-pedidos-cambiada@1';
export const EVENTO_LISTA_PEDIDOS_CAMBIADA_V2 = 'ucjc:datos:lista-pedidos-cambiada@2';

// Etiquetas traducidas, sin cambiar los datos del catálogo ni los contratos.
// Los nombres de producto que no tengan nombreEN en productos.js se conservan en español.
const TEXTOS = {
  es: {
    buscar: 'Buscar', buscarProductos: 'Buscar productos...', usuario: 'Usuario', carrito: 'Carrito',
    invitado: 'Navegando como invitado', sesion: 'Sesión iniciada:', moneda: 'Moneda:',
    todo: 'Todo', favoritos: 'Favoritos', ofertas: 'Ofertas', verOfertas: 'Ver ofertas',
    verTodo: 'Ver todo el catálogo', precioMaximo: 'Precio máximo:', talla: 'Talla',
    limpiarFiltros: 'Limpiar filtros', filtros: 'Filtros', relevancia: 'Relevancia',
    precioAsc: 'Precio: menor a mayor', precioDesc: 'Precio: mayor a menor', nombreAZ: 'Nombre (A-Z)',
    ver: 'Ver', anadir: 'Añadir', anadirCarrito: 'Añadir al carrito', cerrar: 'Cerrar',
    categoria: 'Categoría:', tallaUnica: 'única', seleccionaTalla: 'Selecciona una talla',
    sinResultados: 'No hay productos con estos filtros.',
    sinFavoritos: 'Todavía no tienes productos favoritos.',
    favoritosFiltrados: 'No hay favoritos con estos filtros.',
    verCatalogo: 'Ver catálogo', detalles: 'Ver detalles de',
    enCarrito: 'En el carrito', pagoEnCurso: 'Tienes un pedido en revisión en Compra: comprueba el total antes de confirmarlo.',
    yaPedidos: 'Vuelve a comprar', ultimoPedido: 'Último pedido:',
    explorarCatalogo: 'Explorar catálogo', antes: 'Antes', ahora: 'Ahora',
    verFavoritos: 'Añadir a favoritos', quitarFavoritos: 'Quitar de favoritos',
    inicioSesionFavoritos: 'Inicio de sesión necesario para añadir a favoritos',
    favoritosVacio: 'Inicio de sesión necesario para ver tus favoritos',
    unidades: 'productos', avisoAnadido: 'Producto añadido:',
    campanaTexto: 'en artículos seleccionados', hasta: 'hasta',
    mensajeVuelve: 'Consulta el catálogo para encontrar productos que quieras volver a comprar.',
    busquedaChip: 'Búsqueda', ofertasChip: 'Solo ofertas', hastaChip: 'Hasta',
    quitarFiltro: 'Quitar filtro', tamanio: 'Talla', seleccionarTalla: 'Selecciona una talla',
    ocultosTalla: (n) => `${n} producto${n === 1 ? '' : 's'} de talla única no se muestra${n === 1 ? '' : 'n'} con el filtro de talla.`,
    favoritoAnadido: 'Añadido a favoritos', favoritoQuitado: 'Eliminado de favoritos'
  },
  en: {
    buscar: 'Search', buscarProductos: 'Search products...', usuario: 'User', carrito: 'Cart',
    invitado: 'Browsing as a guest', sesion: 'Signed in:', moneda: 'Currency:',
    todo: 'All', favoritos: 'Favorites', ofertas: 'Deals', verOfertas: 'See deals',
    verTodo: 'View full catalog', precioMaximo: 'Maximum price:', talla: 'Size',
    limpiarFiltros: 'Clear filters', filtros: 'Filters', relevancia: 'Relevance',
    precioAsc: 'Price: low to high', precioDesc: 'Price: high to low', nombreAZ: 'Name (A-Z)',
    ver: 'View', anadir: 'Add', anadirCarrito: 'Add to cart', cerrar: 'Close',
    categoria: 'Category:', tallaUnica: 'one size', seleccionaTalla: 'Select a size',
    sinResultados: 'No products match these filters.',
    sinFavoritos: 'You have no favorite products yet.',
    favoritosFiltrados: 'No favorites match these filters.',
    verCatalogo: 'View catalog', detalles: 'View details of',
    enCarrito: 'In cart', pagoEnCurso: 'You have an order under review in your cart: check the total before placing it.',
    yaPedidos: 'Shop again', ultimoPedido: 'Last order:',
    explorarCatalogo: 'Explore catalog', antes: 'Before', ahora: 'Now',
    verFavoritos: 'Add to favorites', quitarFavoritos: 'Remove from favorites',
    inicioSesionFavoritos: 'Sign in to add products to favorites',
    favoritosVacio: 'Sign in to see your favorites',
    unidades: 'products', avisoAnadido: 'Product added:',
    campanaTexto: 'on selected products', hasta: 'up to',
    mensajeVuelve: 'Browse the catalog to find products you would like to buy again.',
    busquedaChip: 'Search', ofertasChip: 'Deals only', hastaChip: 'Up to',
    quitarFiltro: 'Remove filter', tamanio: 'Size', seleccionarTalla: 'Select a size',
    ocultosTalla: (n) => `${n} one-size product${n === 1 ? '' : 's'} hidden by the size filter.`,
    favoritoAnadido: 'Added to favorites', favoritoQuitado: 'Removed from favorites'
  }
};
const CATEGORIAS_EN = { 'Ropa': 'Clothing', 'Deporte': 'Sports', 'Material': 'Supplies', 'Regalos': 'Gifts' };
// Textos visibles; los eventos siguen enviando los nombres originales del catálogo.
const PRODUCTOS_EN = {
  'prod-101': ['UCJC Performance T-shirt', 'Breathable quick-drying training T-shirt with the university crest.'],
  'prod-102': ['Hooded sweatshirt', 'Soft cotton hoodie with kangaroo pocket.'],
  'prod-103': ['Windbreaker jacket', 'Lightweight wind-resistant jacket with zip and foldable hood.'],
  'prod-104': ['Official football kit', 'Official university football shirt and shorts.'],
  'prod-105': ['UCJC backpack', 'Backpack with padded laptop compartment and side pockets.'],
  'prod-106': ['A4 notebook', 'Hardcover notebook with 120 squared pages.'],
  'prod-107': ['Graduation mug', 'Ceramic commemorative mug, dishwasher safe.'],
  'prod-108': ['Metal keyring', 'Metal keyring engraved with the university crest.']
};


const CAMPANA = { codigo: 'black-friday-2026', etiqueta: 'Black Friday UCJC' };
const DESCUENTO_MAXIMO = Math.max(0, ...PRODUCTOS.map((p) => p.descuento || 0));

const PRECIO_MAXIMO = { EUR: 60, USD: 70 };

// Retardo (ms) de la búsqueda en vivo mientras el usuario escribe
const RETARDO_BUSQUEDA = 250;

// Tiempo (ms) que se queda visible el aviso de "producto añadido"
const DURACION_AVISO = 4500;

const ORDENES = ['relevancia', 'precio-asc', 'precio-desc', 'nombre'];

// Minúsculas y sin tildes: "Equipación" y "equipacion" son lo mismo al buscar
const normalizar = (texto) =>
  String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Escapa texto antes de meterlo en HTML, para que un nombre con "<" o comillas no rompa la página
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// El shell aplica transform a la sección y eso descoloca lo que usa position: fixed.
// Con popover el elemento se abre por encima de la página y se coloca respecto a la pantalla.
function abrirEncima(elemento) {
  if (!elemento.showPopover) return;
  // Se cierra y se abre otra vez para que quede por encima de lo que ya estuviera abierto
  elemento.hidePopover();
  elemento.showPopover();
}

// Estilos del aviso de "producto añadido"
const ESTILOS_AVISO = `
  .aviso {
    display: block;
    position: fixed;
    inset: auto auto 1.5rem 50%;
    margin: 0;
    border: 0;
    transform: translate(-50%, 1rem);
    padding: .75rem 1.25rem;
    border-radius: var(--ucjc-radius, 6px);
    color: var(--ucjc-panel, #fbfcfb);
    font-weight: 600;
    box-shadow: 0 6px 20px color-mix(in srgb, var(--ucjc-ink, #1a242c) 20%, transparent);
    opacity: 0;
    pointer-events: none;
    transition: opacity .25s, transform .25s;
    z-index: 2000;
  }
  .aviso.visible { opacity: 1; transform: translate(-50%, 0); }
  @media (prefers-reduced-motion: reduce) {
    .aviso { transition: none; }
  }
  .aviso.anadido { background: var(--ucjc-leaf, #2f6f4e); }
`;

// Estilos nuevos para Favoritos. Se añaden sin modificar estilos.js.
const ESTILOS_FAVORITOS = `
  .tab-favoritos { color: var(--ucjc-warn, #8a3a3a); font-weight: 700; }
  .navegacion .tab-favoritos[aria-current="true"] { border-bottom-color: var(--ucjc-warn, #8a3a3a); color: var(--ucjc-warn, #8a3a3a); }

  .btn-favorito {
    position: absolute;
    top: .5rem;
    right: .5rem;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 2.6rem;
    height: 2.6rem;
    border: 1px solid var(--ucjc-edge, #d9e1dd);
    border-radius: 50%;
    background: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-muted, #5a6a76);
    box-shadow: 0 2px 6px color-mix(in srgb, var(--ucjc-ink, #1a242c) 15%, transparent);
    font-size: 1.5rem;
    cursor: pointer;
  }
  .btn-favorito[aria-pressed="true"] {
    background: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 12%, var(--ucjc-panel, #fbfcfb));
    border-color: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 40%, var(--ucjc-panel, #fbfcfb));
    color: var(--ucjc-warn, #8a3a3a);
  }
  .btn-favorito:hover { border-color: var(--ucjc-warn, #8a3a3a); }

  .btn-favorito-modal {
    border: 1px solid var(--ucjc-warn, #8a3a3a);
    background: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-warn, #8a3a3a);
  }
  .btn-favorito-modal[aria-pressed="true"] {
    background: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 12%, var(--ucjc-panel, #fbfcfb));
  }
  .aviso.error { background: var(--ucjc-warn, #8a3a3a); }
  .aviso.favorito { background: var(--ucjc-brand, #0b3d4a); }
`;

// Estilos nuevos que utilizan tokens del shell con reserva. No se sobrescribe estilos.js.
const ESTILOS_CONTRATOS_DICIEMBRE = `
  .panel-checkout, .panel-pedidos { margin: .75rem 1rem; padding: .8rem 1rem;
    border: 1px solid var(--ucjc-brand, #0b3d4a);
    border-radius: var(--ucjc-radius, 8px);
    color: var(--ucjc-ink, #1a242c);
    background: var(--ucjc-panel, #fbfcfb); }
  .panel-checkout[hidden], .panel-pedidos[hidden] { display: none; }
  .panel-pedidos h3 { margin: 0 0 .3rem; font-size: 1rem; }
  .panel-pedidos p { margin: .25rem 0 .5rem; }
  .panel-pedidos button { padding: .4rem .8rem; cursor: pointer;
    border: 1px solid var(--ucjc-brand, #0b3d4a);
    border-radius: var(--ucjc-radius, 8px);
    background: var(--ucjc-panel, white); color: var(--ucjc-brand, #0b3d4a); }
  .etiqueta-carrito { display: inline-block; margin: .25rem 0;
    padding: .2rem .55rem; border-radius: var(--ucjc-radius, 8px);
    color: var(--ucjc-brand, #0b3d4a);
    background: var(--ucjc-panel, #fbfcfb); font-size: .82rem; font-weight: 700; }
  :host([data-densidad="compacta"]) .rejilla { gap: .5rem; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); }
  :host([data-densidad="compacta"]) .tarjeta .info { padding: .45rem; gap: .2rem; }
  :host([data-densidad="compacta"]) .tarjeta .imagen { aspect-ratio: 1.25; }
  :host([data-densidad="compacta"]) .cuerpo { gap: .7rem; }
`;

class UcjcDescubrimiento extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.estado = this.estadoInicial();
    // revision crece por usuario; guardar la última evita aplicar ecos atrasados.
    this.revisionesPedidos = new Map();
    this.clavesPedidosV2 = new Set();
  }

  estadoInicial() {
    return {
      busqueda: '',
      busquedaTexto: '',
      campanaActiva: false,
      soloOfertas: false,
      soloFavoritos: false,
      favoritos: [],
      categoria: 'todo',
      precioMax: PRECIO_MAXIMO.EUR,
      moneda: 'EUR',
      tallas: [],
      orden: 'relevancia',
      productoSeleccionado: null,
      usuarioActivo: null,
      idioma: 'es',
      densidad: 'comoda',
      cantidadCarrito: {},
      monedaCarrito: null,
      carritoV2Recibido: false,
      carritoV1Recibido: false, // NUEVO: compatibilidad con Compra antigua
      checkoutEnCurso: false,
      resumenPedidos: null,
      listaProductos: PRODUCTOS.map(p => ({ ...p, tallas: [...p.tallas] })),
      // Talla elegida en cada tarjeta antes de añadir: { [productoId]: 'M' }
      tallaElegida: {},
    };
  }

  texto(clave) { return TEXTOS[this.estado.idioma]?.[clave] || TEXTOS.es[clave] || clave; }
  nombreProducto(producto) {
    return this.estado.idioma === 'en' ? (PRODUCTOS_EN[producto.id]?.[0] || producto.nombre) : producto.nombre;
  }
  descripcionProducto(producto) {
    return this.estado.idioma === 'en' ? (PRODUCTOS_EN[producto.id]?.[1] || producto.descripcion) : producto.descripcion;
  }
  nombreCategoriaVisible(nombre) {
    return this.estado.idioma === 'en' ? (CATEGORIAS_EN[nombre] || nombre) : nombre;
  }

  // Los favoritos se guardan en este navegador, separados por el id de cada usuario.
  // No se envían eventos nuevos ni se modifica el contrato entre equipos.
  claveFavoritos() {
    const id = this.estado.usuarioActivo?.id;
    if (id === undefined || id === null || !String(id).trim()) return null;
    return `ucjc:descubrimiento-B:favoritos:${encodeURIComponent(String(id))}`;
  }

  cargarFavoritos() {
    const clave = this.claveFavoritos();
    if (!clave) return [];
    try {
      const guardados = JSON.parse(window.localStorage.getItem(clave) || '[]');
      const idsValidos = new Set(this.estado.listaProductos.map((p) => p.id));
      return Array.isArray(guardados)
        ? [...new Set(guardados.filter((id) => typeof id === 'string' && idsValidos.has(id)))]
        : [];
    } catch {
      // Si el navegador no permite localStorage, la tienda sigue funcionando.
      return [];
    }
  }

  guardarFavoritos() {
    const clave = this.claveFavoritos();
    if (!clave) return;
    try {
      window.localStorage.setItem(clave, JSON.stringify(this.estado.favoritos));
    } catch {
      // Los favoritos permanecen disponibles durante esta sesión de la página.
    }
  }

  botonFavorito(producto, enModal = false) {
    const guardado = this.estado.favoritos.includes(producto.id);
    const accion = guardado ? this.texto('quitarFavoritos') : this.texto('verFavoritos');
    const atributos = `type="button" data-accion="favorito" data-id="${escapar(producto.id)}" aria-pressed="${guardado}" aria-label="${accion}: ${escapar(producto.nombre)}"`;
    return enModal
      ? `<button class="btn-favorito-modal" ${atributos}>${guardado ? `♥ ${this.texto('quitarFavoritos')}` : `♡ ${this.texto('verFavoritos')}`}</button>`
      : `<button class="btn-favorito" ${atributos}>${guardado ? '♥' : '♡'}</button>`;
  }

  alternarFavorito(producto) {
    if (!this.claveFavoritos()) {
      this.mostrarAviso(this.texto('inicioSesionFavoritos'), 'error');
      return;
    }

    const guardado = this.estado.favoritos.includes(producto.id);
    this.estado.favoritos = guardado
      ? this.estado.favoritos.filter((id) => id !== producto.id)
      : [...this.estado.favoritos, producto.id];
    this.guardarFavoritos();
    this.pintarProductos();
    if (this.estado.productoSeleccionado) this.actualizarModal();
    this.mostrarAviso(
      `${guardado ? this.texto('favoritoQuitado') : this.texto('favoritoAnadido')}: ${this.nombreProducto(producto)}`,
      'favorito'
    );
  }

  mostrarFavoritos() {
    if (!this.claveFavoritos()) {
      this.mostrarAviso(this.texto('favoritosVacio'), 'error');
      return;
    }

    const activar = !this.estado.soloFavoritos;
    this.estado.soloFavoritos = activar;
    if (activar) {
      // Abre la lista de favoritos sin que los filtros anteriores oculten productos.
      this.estado.categoria = 'todo';
      this.estado.soloOfertas = false;
      this.estado.busqueda = '';
      this.estado.busquedaTexto = '';
      this.estado.precioMax = PRECIO_MAXIMO[this.estado.moneda];
      this.estado.tallas = [];
    }
    this.aplicarEstadoAControles();
    this.pintarProductos();
  }

  // Precio de catálogo, sin rebaja (en la moneda elegida, o en la que se indique)
  precioOriginal(producto, moneda = this.estado.moneda) {
    return moneda === 'USD' ? producto.precioUSD : producto.precioEUR;
  }

  // Un producto está en oferta si la campaña está encendida y tiene descuento
  enOferta(producto) {
    return this.estado.campanaActiva && producto.descuento > 0;
  }

  // Precio que paga el usuario: el rebajado durante la campaña (también es el que viaja al carrito)
  precioProducto(producto, moneda = this.estado.moneda) {
    const base = this.precioOriginal(producto, moneda);
    return this.enOferta(producto) ? Math.round(base * (100 - producto.descuento)) / 100 : base;
  }

  // Precio en HTML: con rebaja se ve el antiguo tachado y el nuevo
  htmlPrecio(producto) {
    const actual = this.formatearPrecio(this.precioProducto(producto));
    if (!this.enOferta(producto)) return actual;
    return `<s class="precio-antes"><span class="solo-lector">${this.texto('antes')} </span>${this.formatearPrecio(this.precioOriginal(producto))}</s> <span class="precio-oferta"><span class="solo-lector">${this.texto('ahora')} </span>${actual}</span>`;
  }

  insigniaOferta(producto) {
    return this.enOferta(producto) ? `<span class="insignia-oferta">-${producto.descuento}%</span>` : '';
  }

  formatearPrecio(precio) {
    // Cada moneda con su formato habitual: "19,99 €" y "$21.99"
    const idioma = this.estado.idioma === 'en' || this.estado.moneda === 'USD' ? 'en-US' : 'es-ES';
    return new Intl.NumberFormat(idioma, { style: 'currency', currency: this.estado.moneda }).format(precio);
  }

  connectedCallback() {
    if (!campus()) console.info('[descubrimiento] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent');
    // Si el shell monta el componente otra vez, la interfaz se rehace desde cero; se conserva la sesión.
    this.estado = { ...this.estadoInicial(), usuarioActivo: this.estado.usuarioActivo };
    this.estado.favoritos = this.cargarFavoritos();
    this.setAttribute('data-densidad', this.estado.densidad);
    this.pintarEstructura();
    this.conectarEventos();
    this.escucharSesion();
    this.escucharContratosDiciembre();
    this.leerUrl();
    this.aplicarEstadoAControles();
    this.pintarProductos();
    // Al cargar la pieza se avisa del estado actual de la campaña y de la moneda, como piden los contratos
    this.emitirCampana();
    this.emitirMoneda();
  }

  // Al quitar el componente de la página se sueltan los listeners de window y los temporizadores
  disconnectedCallback() {
    this.dejarDeEscucharSesion?.();
    this.dejarDeEscucharSesion = null;
    (this.dejarDeEscucharContratos || []).forEach((quitar) => quitar?.());
    this.dejarDeEscucharContratos = [];
    if (this.estado.productoSeleccionado) {
      this.emitirSeleccion(null);
      this.estado.productoSeleccionado = null;
    }
    clearTimeout(this.temporizadorBusqueda);
    clearTimeout(this.temporizadorAviso);
  }

  // Escuchar cambios de sesión del equipo de Identidad.
  // detail = { autenticado: true, usuario: { id, email, nombre? } }  o  { autenticado: false, usuario: null }
  escucharSesion() {
    this.alCambiarSesion = (e) => {
      const { autenticado = false, usuario = null } = e.detail || {};
      this.estado.usuarioActivo = autenticado && usuario?.id != null && String(usuario.id).trim()
        ? usuario : null;
      this.estado.favoritos = this.cargarFavoritos();
      if (!this.estado.usuarioActivo || this.estado.resumenPedidos?.usuarioId !== String(this.estado.usuarioActivo.id)) {
        this.estado.resumenPedidos = null;
      }
      if (!this.estado.usuarioActivo) {
        this.estado.soloFavoritos = false;
        this.estado.checkoutEnCurso = false;
        this.estado.cantidadCarrito = {};
      }
      this.actualizarPanelPedidos();
      this.actualizarCheckout();
      this.actualizarBarraSesion();
      this.aplicarEstadoAControles();
      this.pintarProductos();
    };
    this.dejarDeEscucharSesion?.();
    this.dejarDeEscucharSesion = escuchar(EVENTO_SESION_CAMBIADA, this.alCambiarSesion);
  }

  // Los cinco contratos nuevos, cada listener se quita al desmontar el componente.
  escucharContratosDiciembre() {
    (this.dejarDeEscucharContratos || []).forEach((quitar) => quitar?.());
    this.dejarDeEscucharContratos = [];
    const registrar = (nombre, fn) => {
      // Mismo protocolo ucjcCampus que ya usa el repositorio para la sesión.
      this.dejarDeEscucharContratos.push(escuchar(nombre, fn));
    };

    // @1 sigue disponible para variantes antiguas de Compra. Cuando llega @2,
    // sus importes y moneda prevalecen frente al eco equivalente de @1.
    const actualizarCarrito = (evento, version) => {
      const dato = evento.detail || {};
      if (!Array.isArray(dato.lineas)) return;
      if (version === 2) {
        if (!['EUR', 'USD', 'GBP'].includes(dato.moneda)) return;
        this.estado.carritoV2Recibido = true;
        this.estado.monedaCarrito = dato.moneda;
      } else {
        if (this.estado.carritoV2Recibido) return;
        this.estado.monedaCarrito = null;
        this.estado.carritoV1Recibido = true;
      }

      const cantidades = {};
      for (const linea of dato.lineas) {
        const id = String(linea?.productoId ?? '');
        const cantidad = Number(linea?.cantidad);
        if (id && Number.isFinite(cantidad) && cantidad > 0) {
          cantidades[id] = (cantidades[id] || 0) + cantidad;
        }
      }
      this.estado.cantidadCarrito = cantidades;
      this.estado.checkoutEnCurso = false;
      console.info('[evento ucjc]', version === 2 ? EVENTO_CARRITO_CAMBIADO_V2 : EVENTO_CARRITO_CAMBIADO, dato);
      this.actualizarCheckout();
      this.pintarProductos();
      this.actualizarModal();
    };
    registrar(EVENTO_CARRITO_CAMBIADO, (evento) => actualizarCarrito(evento, 1));
    registrar(EVENTO_CARRITO_CAMBIADO_V2, (evento) => actualizarCarrito(evento, 2));

    registrar(EVENTO_PREFERENCIAS_CAMBIADAS, (evento) => {
      const dato = evento.detail || {};
      // El contrato admite códigos BCP 47 cortos (es, en, lt, ...).
      // Si aún no tenemos traducción para uno, mostramos español como reserva,
      // pero sí aplicamos la densidad solicitada.
      if (typeof dato.idioma !== 'string' || !/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(dato.idioma)) return;
      if (dato.densidad !== 'comoda' && dato.densidad !== 'compacta') return;
      console.info('[evento ucjc]', EVENTO_PREFERENCIAS_CAMBIADAS, dato);
      this.estado.idioma = dato.idioma.toLowerCase();
      this.estado.densidad = dato.densidad;
      this.setAttribute('data-densidad', dato.densidad);
      // Reconstruir controles para traducirlos; no volvemos a registrar listeners de window.
      this.pintarEstructura();
      this.conectarEventos();
      this.aplicarEstadoAControles();
      this.pintarProductos();
    });

    registrar(EVENTO_CHECKOUT_INICIADO, (evento) => {
      const dato = evento.detail || {};
      if (!(Number(dato.totalLineas) > 0)) return;
      console.info('[evento ucjc]', EVENTO_CHECKOUT_INICIADO, dato);
      this.estado.checkoutEnCurso = true;
      this.actualizarCheckout();
      this.pintarProductos();
      this.actualizarModal();
    });

    // @2 exige revision estrictamente creciente por usuario, incluyendo la serie
    // separada del logout (usuarioId: null). @1 sigue valiendo como reserva.
    const actualizarListaPedidos = (evento, version) => {
      const dato = evento.detail || {};
      const clave = dato.usuarioId == null ? '__logout__' : String(dato.usuarioId);
      if (version === 2) {
        if (!Number.isInteger(dato.revision) || dato.revision < 1) return;
        if (!['carga', 'pedido', 'logout', 'login'].includes(dato.causa)) return;
        if (dato.revision <= (this.revisionesPedidos.get(clave) || 0)) return;
        this.revisionesPedidos.set(clave, dato.revision);
        this.clavesPedidosV2.add(clave);
      } else if (this.clavesPedidosV2.has(clave)) {
        // Evita que el mismo estado en @1 sobreescriba el estado @2 reciente.
        return;
      }

      console.info('[evento ucjc]', version === 2 ? EVENTO_LISTA_PEDIDOS_CAMBIADA_V2 : EVENTO_LISTA_PEDIDOS_CAMBIADA, dato);
      if (dato.usuarioId == null || Number(dato.totalPedidos) === 0) {
        this.estado.resumenPedidos = null;
      } else {
        this.estado.resumenPedidos = {
          usuarioId: String(dato.usuarioId),
          totalPedidos: Number(dato.totalPedidos),
          ultimoPedidoId: dato.ultimoPedidoId == null ? null : String(dato.ultimoPedidoId)
        };
      }
      // Una actualización de la lista no implica que termine el checkout.
      this.actualizarPanelPedidos();
      this.actualizarCheckout();
      this.pintarProductos();
      this.actualizarModal();
    };
    registrar(EVENTO_LISTA_PEDIDOS_CAMBIADA, (evento) => actualizarListaPedidos(evento, 1));
    registrar(EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, (evento) => actualizarListaPedidos(evento, 2));
  }

  // Al abrir se envía el precio contractual en EUR, aunque se esté mostrando USD.
  emitirSeleccion(producto) {
    const detail = {
      productoId: producto ? producto.id : null,
      nombre: producto ? producto.nombre : null,
      precio: producto ? this.precioProducto(producto, 'EUR') : null,
      momento: new Date().toISOString()
    };
    console.info('[evento ucjc]', EVENTO_SELECCION_CAMBIADA, detail);
    emitir(EVENTO_SELECCION_CAMBIADA, detail);
  }

  actualizarCheckout() {
    const banner = this.shadowRoot.querySelector('.panel-checkout');
    if (!banner) return;
    banner.hidden = !this.estado.checkoutEnCurso;
    banner.textContent = this.estado.checkoutEnCurso ? this.texto('pagoEnCurso') : '';
  }

  actualizarPanelPedidos() {
    const panel = this.shadowRoot.querySelector('.panel-pedidos');
    if (!panel) return;
    const dato = this.estado.resumenPedidos;
    const usuarioId = this.estado.usuarioActivo?.id;
    const mostrar = !!dato && usuarioId != null && String(usuarioId) === dato.usuarioId && dato.totalPedidos > 0;
    panel.hidden = !mostrar;
    if (!mostrar) return;
    panel.querySelector('h3').textContent = this.texto('yaPedidos');
    panel.querySelector('p').textContent = dato.ultimoPedidoId
      ? `${this.texto('ultimoPedido')} ${dato.ultimoPedidoId}. ${this.texto('mensajeVuelve')}`
      : this.texto('mensajeVuelve');
    panel.querySelector('button').textContent = this.texto('explorarCatalogo');
  }

  pintarEstructura() {
    this.shadowRoot.innerHTML = `
      <style>${ESTILOS}${ESTILOS_AVISO}${ESTILOS_FAVORITOS}${ESTILOS_CONTRATOS_DICIEMBRE}</style>

      <header class="barra-superior">
        <div class="lateral lateral-izq">
          <slot name="usuario"><span class="hueco">${this.texto('usuario')}</span></slot>
        </div>
        <form class="barra-busqueda" role="search">
          <input type="search" name="q" placeholder="${this.texto('buscarProductos')}" aria-label="${this.texto('buscarProductos')}" />
          <button type="submit">${this.texto('buscar')}</button>
        </form>
        <div class="lateral lateral-der">
          <slot name="carrito"><span class="hueco">${this.texto('carrito')}</span></slot>
        </div>
      </header>

      <div class="subbarra">
        <span id="sesion-container" class="estado-sesion" role="status"></span>
        <div class="controles-subbarra">
          <button type="button" class="btn-bf" aria-pressed="false">${CAMPANA.etiqueta}</button>
          <div class="selector-moneda" role="group" aria-label="Seleccionar moneda">
            <span>${this.texto('moneda')}</span>
            <button type="button" data-moneda="EUR" aria-pressed="true">€ EUR</button>
            <button type="button" data-moneda="USD" aria-pressed="false">$ USD</button>
          </div>
        </div>
      </div>
      <div class="banner-bf" hidden>
        <p><strong>${CAMPANA.etiqueta}</strong>: ${this.texto('hasta')} -${DESCUENTO_MAXIMO}% ${this.texto('campanaTexto')}</p>
        <button type="button" class="btn-ver-ofertas" aria-pressed="false">${this.texto('verOfertas')}</button>
      </div>

      <p class="panel-checkout" role="status" aria-live="polite" hidden></p>
      <section class="panel-pedidos" aria-label="${this.texto('yaPedidos')}" hidden>
        <h3></h3><p></p><button type="button" data-accion="volver-catalogo"></button>
      </section>

      <nav class="navegacion" aria-label="Categorías">
        <button type="button" class="tab-ofertas" aria-pressed="false" hidden>${this.texto('ofertas')}</button>
        <button data-categoria="todo" aria-current="true">${this.texto('todo')}</button>
        ${CATEGORIAS.map((c) => `<button data-categoria="${c.id}">${escapar(this.nombreCategoriaVisible(c.nombre))}</button>`).join('')}
        <button type="button" class="tab-favoritos" aria-current="false">♡ ${this.texto('favoritos')}</button>
      </nav>

      <div class="cuerpo">
        <button type="button" class="btn-filtros" aria-expanded="false" aria-controls="panel-filtros">${this.texto('filtros')}</button>
        <aside class="filtros" id="panel-filtros" aria-label="Filtros">
          <section>
            <h3>${this.texto('precioMaximo')} <span class="valor-precio">${this.formatearPrecio(this.estado.precioMax)}</span></h3>
            <input type="range" name="precio" min="0" max="${PRECIO_MAXIMO.EUR}" step="5" value="${PRECIO_MAXIMO.EUR}" aria-label="Precio máximo" />
          </section>
          <section>
            <h3>${this.texto('talla')}</h3>
            <div class="tallas">
              ${TALLAS.map((t) => `<button type="button" data-talla="${t}" aria-pressed="false">${t}</button>`).join('')}
            </div>
          </section>
          <button type="button" class="limpiar">${this.texto('limpiarFiltros')}</button>
        </aside>

        <main>
          <div class="cabecera-resultados">
            <p class="contador" aria-live="polite"></p>
            <select name="orden" aria-label="Ordenar">
              <option value="relevancia">${this.texto('relevancia')}</option>
              <option value="precio-asc">${this.texto('precioAsc')}</option>
              <option value="precio-desc">${this.texto('precioDesc')}</option>
              <option value="nombre">${this.texto('nombreAZ')}</option>
            </select>
          </div>
          <div class="chips" role="group" aria-label="Filtros activos" hidden></div>
          <p class="nota-talla" hidden></p>
          <div class="rejilla"></div>
        </main>
      </div>

      <div id="modal-container"></div>

      <div class="aviso" popover="manual" role="status" aria-live="polite" aria-atomic="true"></div>
    `;

    this.actualizarBarraSesion();
    this.actualizarModal();
    this.actualizarCheckout();
    this.actualizarPanelPedidos();
  }

  actualizarBarraSesion() {
    const contenedor = this.shadowRoot.querySelector('#sesion-container');
    const usuario = this.estado.usuarioActivo;
    contenedor.textContent = usuario
      ? `${this.texto('sesion')} ${usuario.nombre || usuario.email || usuario.id}`
      : this.texto('invitado');
  }

  actualizarModal() {
    const contenedorModal = this.shadowRoot.querySelector('#modal-container');
    const prod = this.estado.productoSeleccionado;

    if (!prod) {
      contenedorModal.innerHTML = '';
      return;
    }

    contenedorModal.innerHTML = `
      <div class="modal-overlay" popover="manual" data-accion="cerrar">
        <div class="modal-contenido" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" tabindex="-1" data-producto="${escapar(prod.id)}">
          <div class="imagen modal-imagen">${imagenProducto(prod, escapar)}${this.insigniaOferta(prod)}</div>
          <h3 id="modal-titulo">${escapar(this.nombreProducto(prod))}</h3>
          <p class="precio">${this.htmlPrecio(prod)}</p>
          ${prod.descripcion ? `<p class="descripcion">${escapar(this.descripcionProducto(prod))}</p>` : ''}
          <p><strong>${this.texto('categoria')}</strong> ${escapar(this.nombreCategoriaVisible(this.nombreCategoria(prod.categoria)))}</p>
          ${
            prod.tallas.length
              ? `
                <div>
                  <strong>${this.texto('talla')}:</strong>
                  <div class="selector-talla" role="group" aria-label="Talla de ${escapar(prod.nombre)}">
                    ${this.botonesTalla(prod)}
                  </div>
                </div>
              `
              : `<p><strong>${this.texto('talla')}:</strong> ${this.texto('tallaUnica')}</p>`
          }
          <p class="error-talla" role="alert" hidden></p>
          <div class="acciones-modal">
            <button type="button" class="btn-anadir-modal" data-accion="anadir" data-id="${escapar(prod.id)}" aria-label="${this.texto('anadirCarrito')} ${escapar(this.nombreProducto(prod))}">${this.texto('anadirCarrito')}</button>
            ${this.botonFavorito(prod, true)}
            <button type="button" class="btn-cerrar-modal" data-accion="cerrar">${this.texto('cerrar')}</button>
          </div>
        </div>
      </div>
    `;
    // El foco pasa al diálogo para que el lector de pantalla lea el título y el teclado trabaje dentro
    abrirEncima(contenedorModal.querySelector('.modal-overlay'));
    contenedorModal.querySelector('.modal-contenido').focus({ preventScroll: true });
  }

  botonesTalla(producto) {
    return producto.tallas.map((t) =>
      `<button type="button" data-accion="talla" data-id="${escapar(producto.id)}" data-talla="${t}" aria-pressed="${this.estado.tallaElegida[producto.id] === t}">${t}</button>`
    ).join('');
  }

  abrirModal(producto, disparador) {
    this.elementoPrevio = disparador;
    this.estado.productoSeleccionado = { ...producto };
    this.actualizarModal();
    this.emitirSeleccion(producto);
  }

  cerrarModal() {
    if (!this.estado.productoSeleccionado) return;
    this.estado.productoSeleccionado = null;
    this.actualizarModal();
    this.emitirSeleccion(null);
    // Devuelve el foco al botón que abrió la ficha, si sigue en pantalla
    let destino = this.elementoPrevio;
    if (destino && !destino.isConnected) {
      // el catálogo se ha repintado mientras la ficha estaba abierta
      const selector = this.selectorBoton(destino);
      destino = selector ? this.shadowRoot.querySelector(`.rejilla ${selector}`) : null;
    }
    destino?.focus();
    this.elementoPrevio = null;
  }

  // Tab y Mayús+Tab dan la vuelta dentro de la ficha; Esc la cierra
  teclaEnModal(e) {
    if (!this.estado.productoSeleccionado) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.cerrarModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const modal = this.shadowRoot.querySelector('.modal-contenido');
    const focales = [...modal.querySelectorAll('button')];
    const primero = focales[0];
    const ultimo = focales[focales.length - 1];
    const activo = this.shadowRoot.activeElement;
    if (e.shiftKey && (activo === primero || activo === modal)) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && activo === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  }

  conectarEventos() {
    const raiz = this.shadowRoot;

    raiz.querySelector('.selector-moneda').addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-moneda]');
      if (!boton || boton.dataset.moneda === this.estado.moneda) return;
      // El filtro de precio conserva su posición relativa: si estaba a media escala, sigue a media escala
      const proporcion = this.estado.precioMax / PRECIO_MAXIMO[this.estado.moneda];
      this.estado.moneda = boton.dataset.moneda;
      const maximoNuevo = PRECIO_MAXIMO[this.estado.moneda];
      this.estado.precioMax = proporcion >= 1
        ? maximoNuevo
        : Math.min(maximoNuevo, Math.round((proporcion * maximoNuevo) / 5) * 5);
      raiz.querySelectorAll('.selector-moneda button').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.moneda === this.estado.moneda))
      );
      const rango = raiz.querySelector('input[name="precio"]');
      rango.max = maximoNuevo;
      rango.value = this.estado.precioMax;
      raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
      this.pintarProductos();
      this.actualizarModal();
      this.emitirMoneda();
    });

    const formBusqueda = raiz.querySelector('.barra-busqueda');
    const campoBusqueda = formBusqueda.querySelector('input[name="q"]');
    const aplicarBusqueda = () => {
      clearTimeout(this.temporizadorBusqueda);
      this.estado.busquedaTexto = campoBusqueda.value.trim();
      this.estado.busqueda = normalizar(campoBusqueda.value);
      this.pintarProductos();
    };
    // Búsqueda en vivo: filtra al escribir, con un pequeño retardo
    campoBusqueda.addEventListener('input', () => {
      clearTimeout(this.temporizadorBusqueda);
      this.temporizadorBusqueda = setTimeout(aplicarBusqueda, RETARDO_BUSQUEDA);
    });
    // Enter o botón "Buscar": aplica al instante
    formBusqueda.addEventListener('submit', (e) => {
      e.preventDefault();
      aplicarBusqueda();
    });

    raiz.querySelector('.panel-pedidos').addEventListener('click', (e) => {
      if (!e.target.closest('[data-accion="volver-catalogo"]')) return;
      this.estado.soloFavoritos = false;
      this.limpiarFiltros();
    });

    raiz.querySelector('.navegacion').addEventListener('click', (e) => {
      const boton = e.target.closest('[data-categoria]');
      if (boton) this.cambiarCategoria(boton.dataset.categoria);
      if (e.target.closest('.tab-favoritos')) this.mostrarFavoritos();
    });

    // Black Friday: botón que enciende o apaga la campaña, y accesos para ver solo las ofertas
    raiz.querySelector('.btn-bf').addEventListener('click', () => this.fijarCampana(!this.estado.campanaActiva));
    const alternarOfertas = () => this.fijarSoloOfertas(!this.estado.soloOfertas);
    raiz.querySelector('.tab-ofertas').addEventListener('click', alternarOfertas);
    raiz.querySelector('.btn-ver-ofertas').addEventListener('click', alternarOfertas);

    raiz.querySelector('input[name="precio"]').addEventListener('input', (e) => {
      this.estado.precioMax = Number(e.target.value);
      raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
      this.pintarProductos();
    });

    raiz.querySelector('.tallas').addEventListener('click', (e) => {
      const boton = e.target.closest('[data-talla]');
      if (!boton) return;
      const talla = boton.dataset.talla;
      const activa = this.estado.tallas.includes(talla);
      this.estado.tallas = activa
        ? this.estado.tallas.filter((t) => t !== talla)
        : [...this.estado.tallas, talla];
      boton.setAttribute('aria-pressed', String(!activa));
      this.pintarProductos();
    });

    raiz.querySelector('select[name="orden"]').addEventListener('change', (e) => {
      this.estado.orden = e.target.value;
      this.pintarProductos();
    });

    raiz.querySelector('.limpiar').addEventListener('click', () => this.limpiarFiltros());

    raiz.querySelector('.chips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-quitar]');
      if (chip) this.quitarFiltro(chip.dataset.quitar, chip.dataset.valor);
    });

    // En móvil los filtros se pliegan detrás de este botón para ver antes los productos
    const botonFiltros = raiz.querySelector('.btn-filtros');
    botonFiltros.addEventListener('click', () => {
      const abierto = raiz.querySelector('.filtros').classList.toggle('abierto');
      botonFiltros.setAttribute('aria-expanded', String(abierto));
    });

    raiz.querySelector('.rejilla').addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-accion]');
      if (!boton) return;
      if (boton.dataset.accion === 'limpiar') {
        this.limpiarFiltros();
        return;
      }
      if (boton.dataset.accion === 'catalogo') {
        this.cambiarCategoria('todo');
        return;
      }
      if (boton.dataset.accion === 'ver') {
        const producto = this.estado.listaProductos.find((p) => p.id === boton.dataset.id);
        if (producto) this.abrirModal(producto, boton);
        return;
      }
      this.accionProducto(boton, boton.closest('.tarjeta'));
    });

    // Ficha de producto: elegir talla, añadir, y cerrar con el botón o el fondo sombreado
    raiz.querySelector('#modal-container').addEventListener('click', (e) => {
      const boton = e.target.closest('button[data-accion]');
      if (boton && boton.dataset.accion !== 'cerrar') {
        this.accionProducto(boton, boton.closest('.modal-contenido'));
        return;
      }
      if (boton || e.target.classList.contains('modal-overlay')) this.cerrarModal();
    });

    raiz.addEventListener('keydown', (e) => this.teclaEnModal(e));
  }

  // Elegir talla, añadir al carrito o guardar en favoritos, desde la tarjeta o la ficha.
  // Si el producto tiene tallas hay que elegir una: el aviso va en el propio recuadro, sin ventanas emergentes.
  accionProducto(boton, ambito) {
    const producto = this.estado.listaProductos.find((p) => p.id === boton.dataset.id);
    if (!producto || !ambito) return;

    if (boton.dataset.accion === 'favorito') {
      this.alternarFavorito(producto);
      return;
    }
    if (boton.dataset.accion === 'talla') this.elegirTalla(producto, boton.dataset.talla);
    if (boton.dataset.accion === 'anadir') {
      if (this.necesitaTalla(producto)) {
        this.mostrarErrorTalla(ambito);
        return;
      }
      this.anadirAlCarrito(producto);
      if (this.estado.productoSeleccionado) this.cerrarModal();
    }
  }

  // Enciende o apaga Black Friday y avisa a Compra y Datos con el evento del contrato
  fijarCampana(activa) {
    this.estado.campanaActiva = activa;
    if (!activa) this.estado.soloOfertas = false;
    this.aplicarEstadoAControles();
    this.pintarProductos();
    this.emitirCampana();
  }

  fijarSoloOfertas(valor) {
    this.estado.soloFavoritos = false;
    this.estado.soloOfertas = this.estado.campanaActiva && valor;
    this.aplicarEstadoAControles();
    this.pintarProductos();
  }

  // Contrato ucjc:descubrimiento:campana-cambiada@1 (emisor: Descubrimiento, consumidores: Compra y Datos).
  // Solo los 4 campos firmados: no añadir ni renombrar campos sin pasar por el repo de contratos.
  emitirCampana() {
    emitir(EVENTO_CAMPANA_CAMBIADA, {
      activa: this.estado.campanaActiva,
      codigo: CAMPANA.codigo,
      etiqueta: CAMPANA.etiqueta,
      momento: new Date().toISOString(),
    });
  }

  // Contrato ucjc:descubrimiento:moneda-cambiada@1 (emisor: Descubrimiento, consumidores: Compra y Datos).
  // Solo los 2 campos del contrato: moneda (código ISO) y momento (ISO 8601).
  emitirMoneda() {
    emitir(EVENTO_MONEDA_CAMBIADA, {
      moneda: this.estado.moneda,
      momento: new Date().toISOString(),
    });
  }

  cambiarCategoria(categoria) {
    this.estado.categoria = categoria;
    this.estado.soloFavoritos = false;
    this.aplicarEstadoAControles();
    this.pintarProductos();
  }

  limpiarFiltros() {
    clearTimeout(this.temporizadorBusqueda);
    // Vuelve todo al estado inicial, moneda incluida (EUR); solo se conservan la sesión, el catálogo y las tallas elegidas
    // (Black Friday no es un filtro: la campaña sigue encendida aunque se limpien los filtros)
    const { listaProductos, usuarioActivo, tallaElegida, campanaActiva, favoritos, soloFavoritos, moneda,
      idioma, densidad, cantidadCarrito, monedaCarrito, carritoV1Recibido, carritoV2Recibido,
      checkoutEnCurso, resumenPedidos } = this.estado;
    this.estado = { ...this.estadoInicial(), listaProductos, usuarioActivo, tallaElegida,
      campanaActiva, favoritos, soloFavoritos, idioma, densidad, cantidadCarrito,
      monedaCarrito, carritoV1Recibido, carritoV2Recibido, checkoutEnCurso, resumenPedidos };
    this.aplicarEstadoAControles();
    this.pintarProductos();
    // Si al limpiar la moneda vuelve a EUR, Compra tiene que enterarse
    if (moneda !== this.estado.moneda) this.emitirMoneda();
  }

  nombreCategoria(id) {
    const categoria = CATEGORIAS.find((c) => c.id === id);
    return categoria ? categoria.nombre : id;
  }

  // Busca por nombre o por nombre de categoría, sin distinguir tildes ni mayúsculas.
  // Cada palabra escrita debe aparecer en alguno de los dos textos.
  coincideBusqueda(producto, busqueda) {
    const categoria = CATEGORIAS.find((c) => c.id === producto.categoria);
    const texto = normalizar(`${producto.nombre} ${this.nombreProducto(producto)} ${categoria ? categoria.nombre : ''} ${categoria ? this.nombreCategoriaVisible(categoria.nombre) : ''}`);
    return busqueda.split(/\s+/).every((palabra) => texto.includes(palabra));
  }

  // ¿Cumple el producto los filtros activos? Con ignorarTalla se salta solo el filtro de talla.
  cumpleFiltros(p, ignorarTalla = false) {
    const { busqueda, categoria, precioMax, tallas } = this.estado;
    return (categoria === 'todo' || p.categoria === categoria) &&
      (!this.estado.soloOfertas || this.enOferta(p)) &&
      this.precioProducto(p) <= precioMax &&
      (!busqueda || this.coincideBusqueda(p, busqueda)) &&
      (ignorarTalla || tallas.length === 0 || tallas.some((t) => p.tallas.includes(t)));
  }

  productosFiltrados() {
    const { orden, listaProductos } = this.estado;
    const lista = listaProductos.filter((p) =>
      this.cumpleFiltros(p) && (!this.estado.soloFavoritos || this.estado.favoritos.includes(p.id))
    );

    if (orden === 'precio-asc') lista.sort((a, b) => this.precioProducto(a) - this.precioProducto(b));
    if (orden === 'precio-desc') lista.sort((a, b) => this.precioProducto(b) - this.precioProducto(a));
    if (orden === 'nombre') lista.sort((a, b) => this.nombreProducto(a).localeCompare(this.nombreProducto(b)));

    return lista;
  }

  pintarProductos() {
    const lista = this.productosFiltrados();
    const raiz = this.shadowRoot;
    raiz.querySelector('.contador').textContent = this.estado.soloFavoritos
      ? `${lista.length} ${this.texto('favoritos').toLowerCase()}`
      : `${lista.length} ${this.texto('unidades')}`;
    this.pintarChips();
    this.pintarNotaTalla();

    const rejilla = raiz.querySelector('.rejilla');
    const foco = raiz.activeElement;
    const botonConFoco = foco && rejilla.contains(foco) ? this.selectorBoton(foco) : null;

    rejilla.innerHTML = lista.length
      ? lista.map((p) => `
          <article class="tarjeta" data-producto="${escapar(p.id)}">
            <div class="imagen">${imagenProducto(p, escapar)}${this.insigniaOferta(p)}${this.botonFavorito(p)}</div>
            <div class="info">
              <h4>${escapar(this.nombreProducto(p))}</h4>
              ${(this.estado.cantidadCarrito[p.id] || 0) > 0
                ? `<span class="etiqueta-carrito">${this.texto('enCarrito')} (${this.estado.cantidadCarrito[p.id]})${this.estado.monedaCarrito ? ` · ${this.estado.monedaCarrito}` : ''}</span>`
                : ''}
              <span class="precio">${this.htmlPrecio(p)}</span>
              ${
                p.tallas.length
                  ? `
                    <div class="selector-talla" role="group" aria-label="${this.texto('talla')} ${escapar(this.nombreProducto(p))}">
                      ${this.botonesTalla(p)}
                    </div>
                  `
                  : ''
              }
              <p class="error-talla" role="alert" hidden></p>
              <div class="acciones">
                <button class="btn-ver" data-accion="ver" data-id="${p.id}" aria-label="${this.texto('detalles')} ${escapar(this.nombreProducto(p))}">${this.texto('ver')}</button>
                <button class="btn-anadir" data-accion="anadir" data-id="${p.id}" aria-label="${this.texto('anadirCarrito')} ${escapar(this.nombreProducto(p))}">${this.texto('anadir')}</button>
              </div>
            </div>
          </article>
        `).join('')
      : `
          <div class="vacio">
            <p>${this.estado.soloFavoritos
              ? this.estado.favoritos.length
                ? this.texto('favoritosFiltrados')
                : this.texto('sinFavoritos')
              : this.texto('sinResultados')}</p>
            ${this.estado.soloFavoritos && !this.estado.favoritos.length
              ? `<button type="button" class="btn-limpiar-vacio" data-accion="catalogo">${this.texto('verCatalogo')}</button>`
              : `<button type="button" class="btn-limpiar-vacio" data-accion="limpiar">${this.texto('limpiarFiltros')}</button>`}
          </div>
        `;

    if (botonConFoco) rejilla.querySelector(botonConFoco)?.focus();
  }

  // Cómo volver a encontrar un botón del catálogo después de repintarlo
  selectorBoton(boton) {
    const { accion, id, talla } = boton.dataset;
    if (!accion) return null;
    return `[data-accion="${accion}"]${id ? `[data-id="${id}"]` : ''}${talla ? `[data-talla="${talla}"]` : ''}`;
  }

  // Filtros activos como etiquetas que se quitan con un clic
  pintarChips() {
    const { busquedaTexto, categoria, precioMax, tallas, moneda } = this.estado;
    const chips = [];
    if (this.estado.busqueda) chips.push({ quitar: 'busqueda', texto: `${this.texto('busquedaChip')}: ${busquedaTexto}` });
    if (this.estado.soloOfertas) chips.push({ quitar: 'ofertas', texto: this.texto('ofertasChip') });
    if (categoria !== 'todo') chips.push({ quitar: 'categoria', texto: this.nombreCategoriaVisible(this.nombreCategoria(categoria)) });
    if (precioMax < PRECIO_MAXIMO[moneda]) chips.push({ quitar: 'precio', texto: `${this.texto('hastaChip')} ${this.formatearPrecio(precioMax)}` });
    tallas.forEach((t) => chips.push({ quitar: 'talla', valor: t, texto: `${this.texto('tamanio')} ${t}` }));

    const contenedor = this.shadowRoot.querySelector('.chips');
    contenedor.hidden = chips.length === 0;
    contenedor.innerHTML = chips.map((c) => `
      <button type="button" class="chip" data-quitar="${c.quitar}" data-valor="${escapar(c.valor || '')}" aria-label="${this.texto('quitarFiltro')}: ${escapar(c.texto)}">
        ${escapar(c.texto)} <span aria-hidden="true">&times;</span>
      </button>
    `).join('');
  }

  // Los productos sin tallas (talla única) desaparecen al filtrar por talla; se avisa en vez de ocultarlo en silencio
  pintarNotaTalla() {
    const nota = this.shadowRoot.querySelector('.nota-talla');
    const ocultos = this.estado.tallas.length
      ? this.estado.listaProductos.filter((p) => !p.tallas.length && this.cumpleFiltros(p, true)).length
      : 0;
    nota.hidden = ocultos === 0;
    nota.textContent = ocultos ? this.texto('ocultosTalla')(ocultos) : '';
  }

  quitarFiltro(tipo, valor) {
    const raiz = this.shadowRoot;
    if (tipo === 'busqueda') {
      raiz.querySelector('input[name="q"]').value = '';
      this.estado.busqueda = '';
      this.estado.busquedaTexto = '';
      this.pintarProductos();
    }
    if (tipo === 'categoria') this.cambiarCategoria('todo');
    if (tipo === 'ofertas') this.fijarSoloOfertas(false);
    if (tipo === 'precio') {
      this.estado.precioMax = PRECIO_MAXIMO[this.estado.moneda];
      raiz.querySelector('input[name="precio"]').value = this.estado.precioMax;
      raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(this.estado.precioMax);
      this.pintarProductos();
    }
    if (tipo === 'talla') {
      this.estado.tallas = this.estado.tallas.filter((t) => t !== valor);
      raiz.querySelector(`.tallas [data-talla="${valor}"]`)?.setAttribute('aria-pressed', 'false');
      this.pintarProductos();
    }
  }

  // Un producto con tallas no se puede añadir hasta elegir una de ellas
  necesitaTalla(producto) {
    if (!producto.tallas.length) return false;
    return !producto.tallas.includes(this.estado.tallaElegida[producto.id]);
  }

  // La talla elegida se refleja en todos los sitios donde se ve ese producto (tarjeta y ficha)
  elegirTalla(producto, talla) {
    const actual = this.estado.tallaElegida[producto.id];
    if (actual === talla) delete this.estado.tallaElegida[producto.id];
    else this.estado.tallaElegida[producto.id] = talla;

    const elegida = this.estado.tallaElegida[producto.id];
    const raiz = this.shadowRoot;
    raiz.querySelectorAll(`[data-accion="talla"][data-id="${producto.id}"]`).forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.talla === elegida))
    );
    raiz.querySelectorAll(`[data-producto="${producto.id}"]`).forEach((c) => this.ocultarErrorTalla(c));
  }

  mostrarErrorTalla(tarjeta) {
    tarjeta.classList.add('falta-talla');
    const mensaje = tarjeta.querySelector('.error-talla');
    mensaje.textContent = this.texto('seleccionaTalla');
    mensaje.hidden = false;
    tarjeta.querySelector('[data-accion="talla"]')?.focus();
  }

  ocultarErrorTalla(tarjeta) {
    tarjeta.classList.remove('falta-talla');
    const mensaje = tarjeta.querySelector('.error-talla');
    mensaje.textContent = '';
    mensaje.hidden = true;
  }

  // Emite un SOLO evento por pulsación para no duplicar líneas en Compra.
  // Si Compra anuncia carrito@2, usamos anadir@2 con la moneda visible.
  // Si solo anuncia carrito@1 (o aún no ha anunciado nada), conservamos
  // anadir@1 con precio en EUR para no romper variantes antiguas.
  anadirAlCarrito(producto) {
    const base = {
      productoId: producto.id,
      nombre: producto.nombre,
      precio: this.precioProducto(producto, 'EUR'),
      cantidad: 1,
    };
    // NUEVO: usar @2 por defecto; @1 solo cuando Compra anuncia exclusivamente @1.
    if (this.estado.carritoV2Recibido || !this.estado.carritoV1Recibido) {
      const detail = {
        ...base,
        precio: this.precioProducto(producto, this.estado.moneda),
        moneda: this.estado.moneda,
      };
      console.info('[evento ucjc]', EVENTO_ANADIR_AL_CARRITO_V2, detail);
      emitir(EVENTO_ANADIR_AL_CARRITO_V2, detail);
    } else {
      console.info('[evento ucjc]', EVENTO_ANADIR_AL_CARRITO, base);
      emitir(EVENTO_ANADIR_AL_CARRITO, base);
    }
    const talla = this.estado.tallaElegida[producto.id];
    this.mostrarAviso(`${this.texto('avisoAnadido')} ${this.nombreProducto(producto)}${talla ? ` (${this.texto('tamanio')} ${talla})` : ''}, ${this.formatearPrecio(this.precioProducto(producto))}`, 'anadido');
  }

  // Muestra un aviso abajo de la pantalla el tiempo suficiente para leerlo
  mostrarAviso(texto, tipo) {
    const aviso = this.shadowRoot.querySelector('.aviso');
    aviso.textContent = texto;
    aviso.className = `aviso ${tipo} visible`;
    abrirEncima(aviso);
    clearTimeout(this.temporizadorAviso);
    this.temporizadorAviso = setTimeout(() => aviso.classList.remove('visible'), DURACION_AVISO);
  }

  // ---------- Filtros iniciales desde la URL ----------
  // Solo se LEE la URL (la pieza no modifica nada fuera de su elemento, según el contrato de carga).
  // Sirve para abrir el catálogo ya filtrado con un enlace: ?desc_q=, desc_cat=, desc_pmax=, desc_tallas=,
  // desc_orden=, desc_moneda=, desc_bf=1 y desc_ofertas=1. El prefijo "desc_" evita chocar con los del shell.

  leerUrl() {
    let params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch {
      return;
    }
    const e = this.estado;
    const moneda = params.get('desc_moneda');
    if (moneda && PRECIO_MAXIMO[moneda]) e.moneda = moneda;

    e.precioMax = PRECIO_MAXIMO[e.moneda];
    const precio = Number(params.get('desc_pmax'));
    if (params.has('desc_pmax') && Number.isFinite(precio)) {
      e.precioMax = Math.min(PRECIO_MAXIMO[e.moneda], Math.max(0, precio));
    }

    const categoria = params.get('desc_cat');
    if (categoria && CATEGORIAS.some((c) => c.id === categoria)) e.categoria = categoria;

    e.busquedaTexto = (params.get('desc_q') || '').trim();
    e.busqueda = normalizar(e.busquedaTexto);

    e.tallas = (params.get('desc_tallas') || '').split(',').filter((t) => TALLAS.includes(t));

    const orden = params.get('desc_orden');
    if (ORDENES.includes(orden)) e.orden = orden;

    e.campanaActiva = params.get('desc_bf') === '1';
    e.soloOfertas = e.campanaActiva && params.get('desc_ofertas') === '1';
  }

  // Refleja el estado (por ejemplo el leído de la URL) en los controles de la pantalla
  aplicarEstadoAControles() {
    this.setAttribute('data-densidad', this.estado.densidad);
    const raiz = this.shadowRoot;
    const e = this.estado;
    raiz.querySelector('input[name="q"]').value = e.busquedaTexto;
    raiz.querySelectorAll('.navegacion [data-categoria]').forEach((b) =>
      b.setAttribute('aria-current', String(!e.soloFavoritos && b.dataset.categoria === e.categoria))
    );
    raiz.querySelector('.tab-favoritos').setAttribute('aria-current', String(e.soloFavoritos));
    raiz.querySelector('.btn-bf').setAttribute('aria-pressed', String(e.campanaActiva));
    raiz.querySelector('.banner-bf').hidden = !e.campanaActiva;
    raiz.querySelector('.tab-ofertas').hidden = !e.campanaActiva;
    raiz.querySelector('.tab-ofertas').setAttribute('aria-pressed', String(e.soloOfertas));
    const verOfertas = raiz.querySelector('.btn-ver-ofertas');
    verOfertas.setAttribute('aria-pressed', String(e.soloOfertas));
    verOfertas.textContent = e.soloOfertas ? this.texto('verTodo') : this.texto('verOfertas');
    raiz.querySelectorAll('.selector-moneda button').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.moneda === e.moneda))
    );
    const rango = raiz.querySelector('input[name="precio"]');
    rango.max = PRECIO_MAXIMO[e.moneda];
    rango.value = e.precioMax;
    raiz.querySelector('.valor-precio').textContent = this.formatearPrecio(e.precioMax);
    raiz.querySelectorAll('.tallas button').forEach((b) =>
      b.setAttribute('aria-pressed', String(e.tallas.includes(b.dataset.talla)))
    );
    raiz.querySelector('select[name="orden"]').value = e.orden;
  }

}

if (!customElements.get('ucjc-descubrimiento')) {
  customElements.define('ucjc-descubrimiento', UcjcDescubrimiento);
}

// Exportación requerida por el shell del curso
export default {
  nombre: 'descubrimiento',
  version: typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'dev',
};
