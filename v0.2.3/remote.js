// src/productos.js
var e = [
	{
		id: "ropa",
		nombre: "Ropa"
	},
	{
		id: "deporte",
		nombre: "Deporte"
	},
	{
		id: "material",
		nombre: "Material"
	},
	{
		id: "regalos",
		nombre: "Regalos"
	}
], t = [
	"XS",
	"S",
	"M",
	"L",
	"XL"
], n = [
	{
		id: "prod-101",
		nombre: "Camiseta Técnica UCJC",
		categoria: "deporte",
		precioEUR: 19.99,
		precioUSD: 21.99,
		tallas: [
			"S",
			"M",
			"L",
			"XL"
		],
		descuento: 20,
		descripcion: "Camiseta transpirable de secado rápido para entrenar, con el escudo de la universidad."
	},
	{
		id: "prod-102",
		nombre: "Sudadera con capucha",
		categoria: "ropa",
		precioEUR: 39.95,
		precioUSD: 43.95,
		tallas: [
			"XS",
			"S",
			"M",
			"L",
			"XL"
		],
		descuento: 30,
		descripcion: "Sudadera de algodón con capucha y bolsillo canguro, interior suave."
	},
	{
		id: "prod-103",
		nombre: "Chaqueta cortavientos",
		categoria: "ropa",
		precioEUR: 45,
		precioUSD: 49.5,
		tallas: [
			"M",
			"L",
			"XL"
		],
		descripcion: "Chaqueta ligera y resistente al viento, con cremallera completa y capucha plegable."
	},
	{
		id: "prod-104",
		nombre: "Equipación oficial fútbol",
		categoria: "deporte",
		precioEUR: 55,
		precioUSD: 60.5,
		tallas: [
			"S",
			"M",
			"L"
		],
		descuento: 25,
		descripcion: "Camiseta y pantalón oficiales de los equipos de fútbol de la universidad."
	},
	{
		id: "prod-105",
		nombre: "Mochila UCJC",
		categoria: "material",
		precioEUR: 29.9,
		precioUSD: 32.89,
		tallas: [],
		descuento: 15,
		descripcion: "Mochila con compartimento acolchado para portátil y bolsillos laterales."
	},
	{
		id: "prod-106",
		nombre: "Cuaderno A4",
		categoria: "material",
		precioEUR: 4.5,
		precioUSD: 4.95,
		tallas: [],
		descripcion: "Cuaderno de tapa dura con 120 hojas cuadriculadas."
	},
	{
		id: "prod-107",
		nombre: "Taza de graduación",
		categoria: "regalos",
		precioEUR: 9.95,
		precioUSD: 10.95,
		tallas: [],
		descuento: 40,
		descripcion: "Taza de cerámica con diseño conmemorativo, apta para lavavajillas."
	},
	{
		id: "prod-108",
		nombre: "Llavero metálico",
		categoria: "regalos",
		precioEUR: 5,
		precioUSD: 5.5,
		tallas: [],
		descripcion: "Llavero de metal grabado con el escudo de la universidad."
	}
], r = "\n  /* Contrato ucjc-presentacion-campus@1: color, tipografía y radios salen de las variables --ucjc-* del shell.\n     Los colores escritos a mano solo aparecen como valor de reserva (los mismos que comun/campus.css),\n     para que la demo del repo, fuera de la tienda, se vea igual. */\n  :host {\n    display: block;\n    font-family: var(--ucjc-font-sans, \"Segoe UI\", sans-serif);\n    color: var(--ucjc-ink, #1a242c);\n  }\n\n  * { box-sizing: border-box; }\n\n  /* Los controles no heredan la fuente por defecto: así usan también la del campus */\n  button, input, select { font: inherit; }\n\n  h3, h4 { font-family: var(--ucjc-font-display, Georgia, serif); }\n\n  /* ---------- Barra superior: usuario | buscador | carrito ---------- */\n  .barra-superior {\n    display: grid;\n    grid-template-columns: 160px 1fr 160px;\n    align-items: center;\n    gap: var(--ucjc-space, 0.75rem);\n    padding: var(--ucjc-space, 0.75rem);\n    background: var(--ucjc-brand, #0b3d4a);\n  }\n  .lateral { display: flex; align-items: center; min-height: 2.5rem; }\n  .lateral-izq { justify-content: flex-start; }\n  .lateral-der { justify-content: flex-end; }\n  .hueco {\n    padding: .5rem .9rem;\n    border: 1px dashed var(--ucjc-panel, #fbfcfb);\n    border-radius: var(--ucjc-radius, 6px);\n    color: var(--ucjc-panel, #fbfcfb);\n    font-size: .9rem;\n  }\n  .barra-busqueda {\n    display: flex;\n    gap: .5rem;\n    max-width: 640px;\n    width: 100%;\n    margin: 0 auto;\n  }\n  .barra-busqueda input {\n    flex: 1;\n    padding: .6rem .8rem;\n    border: none;\n    border-radius: var(--ucjc-radius, 6px);\n    font-size: 1rem;\n  }\n  .barra-busqueda button {\n    padding: .6rem 1rem;\n    border: none;\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-brand-bright, #146b7a);\n    color: var(--ucjc-panel, #fbfcfb);\n    font-weight: 600;\n    cursor: pointer;\n  }\n\n  .subbarra {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: .5rem 1rem;\n    padding: .6rem 1rem;\n    background: var(--ucjc-fog, #f3f6f4);\n    border-bottom: 1px solid var(--ucjc-edge, #d9e1dd);\n  }\n  .estado-sesion { font-size: .9rem; color: var(--ucjc-muted, #5a6a76); }\n  .controles-subbarra { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem 1rem; }\n\n  /* ---------- Black Friday ---------- */\n  .btn-bf {\n    padding: .7rem 1.15rem;\n    border: 2px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: 10px;\n    background: linear-gradient(120deg, var(--ucjc-ink, #1a242c) 0%, var(--ucjc-brand, #0b3d4a) 55%, var(--ucjc-brand-bright, #146b7a) 100%);\n    color: var(--ucjc-panel, #fbfcfb);\n    font-weight: 800;\n    font-size: .95rem;\n    letter-spacing: .5px;\n    cursor: pointer;\n    box-shadow: 0 4px 12px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 30%, transparent);\n    transition: transform .2s, box-shadow .2s;\n  }\n  .btn-bf::before {\n    content: \"⚡ \";\n    color: var(--ucjc-panel, #fbfcfb);\n  }\n  .btn-bf:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 6px 18px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 40%, transparent);\n  }\n  .btn-bf[aria-pressed=\"true\"] {\n    border-color: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-panel, #fbfcfb);\n    box-shadow: 0 0 0 2px var(--ucjc-brand-bright, #146b7a);\n  }\n\n  .banner-bf {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 1rem;\n    margin: .75rem 1rem;\n    padding: 1.5rem;\n    border-radius: 14px;\n    background: linear-gradient(120deg, var(--ucjc-ink, #1a242c) 0%, var(--ucjc-brand, #0b3d4a) 55%, var(--ucjc-brand-bright, #146b7a) 100%);\n    color: var(--ucjc-panel, #fbfcfb);\n    box-shadow: 0 5px 18px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 25%, transparent);\n  }\n  .banner-bf[hidden], .tab-ofertas[hidden] { display: none; }\n  .banner-bf p {\n    margin: 0;\n    color: var(--ucjc-mist, #e6ece8);\n    font-weight: 600;\n  }\n  .btn-ver-ofertas {\n    padding: .75rem 1.25rem;\n    border: none;\n    border-radius: 9px;\n    background: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-brand, #0b3d4a);\n    font-weight: 800;\n    cursor: pointer;\n    transition: background .2s, transform .2s;\n  }\n  .btn-ver-ofertas:hover {\n    background: var(--ucjc-mist, #e6ece8);\n    transform: translateY(-2px);\n  }\n  .btn-ver-ofertas[aria-pressed=\"true\"] {\n    background: var(--ucjc-mist, #e6ece8);\n    color: var(--ucjc-ink, #1a242c);\n  }\n\n  .tab-ofertas {\n    font-weight: 700;\n    color: var(--ucjc-warn, #8a3a3a);\n  }\n  .tab-ofertas[aria-pressed=\"true\"] { border-bottom-color: var(--ucjc-warn, #8a3a3a); }\n\n  .imagen { position: relative; }\n  .insignia-oferta {\n    position: absolute;\n    top: .5rem;\n    left: .5rem;\n    padding: .2rem .5rem;\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-warn, #8a3a3a);\n    color: var(--ucjc-panel, #fbfcfb);\n    font-size: .8rem;\n    font-weight: 700;\n  }\n  .precio-antes { color: var(--ucjc-muted, #5a6a76); font-weight: 400; font-size: .9em; }\n  .precio-oferta { color: var(--ucjc-warn, #8a3a3a); }\n  .solo-lector {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n    clip: rect(0 0 0 0);\n    white-space: nowrap;\n  }\n  .selector-moneda { display:flex; align-items:center; gap:.5rem; }\n  .selector-moneda button { padding:.5rem .85rem; border:1px solid var(--ucjc-brand, #0b3d4a); border-radius: var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; font-weight:600; }\n  .selector-moneda button[aria-pressed=\"true\"] { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }\n\n  /* ---------- Navegación por categorías ---------- */\n  .navegacion {\n    display: flex;\n    gap: .25rem;\n    overflow-x: auto;\n    padding: 0 1rem;\n    background: var(--ucjc-panel, #fbfcfb);\n    border-bottom: 1px solid var(--ucjc-edge, #d9e1dd);\n  }\n  .navegacion button {\n    padding: .8rem 1rem;\n    border: none;\n    border-bottom: 3px solid transparent;\n    background: none;\n    font-size: .95rem;\n    cursor: pointer;\n    white-space: nowrap;\n  }\n  .navegacion button[aria-current=\"true\"] {\n    border-bottom-color: var(--ucjc-brand-bright, #146b7a);\n    color: var(--ucjc-brand, #0b3d4a);\n    font-weight: 600;\n  }\n\n  /* ---------- Cuerpo: filtros + productos ---------- */\n  .cuerpo {\n    display: grid;\n    grid-template-columns: 220px 1fr;\n    gap: var(--ucjc-space-lg, 1.25rem);\n    padding: var(--ucjc-space, 0.75rem);\n  }\n\n  .filtros {\n    display: flex;\n    flex-direction: column;\n    gap: var(--ucjc-space-lg, 1.25rem);\n  }\n  .filtros h3 {\n    margin: 0 0 .5rem;\n    font-size: .9rem;\n    text-transform: uppercase;\n    color: var(--ucjc-muted, #5a6a76);\n  }\n  .filtros label { display: block; margin: .25rem 0; cursor: pointer; }\n  .filtros select, .filtros input[type=\"range\"] { width: 100%; }\n  .filtros input[type=\"range\"] { accent-color: var(--ucjc-brand, #0b3d4a); }\n  .tallas { display: flex; flex-wrap: wrap; gap: .35rem; }\n  .tallas button {\n    min-width: 2.5rem;\n    padding: .35rem;\n    border: 1px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-panel, #fbfcfb);\n    cursor: pointer;\n  }\n  .tallas button[aria-pressed=\"true\"] {\n    background: var(--ucjc-brand, #0b3d4a);\n    border-color: var(--ucjc-brand, #0b3d4a);\n    color: var(--ucjc-panel, #fbfcfb);\n  }\n  .limpiar {\n    padding: .5rem;\n    border: 1px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-panel, #fbfcfb);\n    cursor: pointer;\n  }\n\n  .cabecera-resultados {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    margin-bottom: 1rem;\n  }\n  .cabecera-resultados p { margin: 0; color: var(--ucjc-muted, #5a6a76); }\n\n  .rejilla {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n    gap: var(--ucjc-space, 0.75rem);\n  }\n  .tarjeta {\n    display: flex;\n    flex-direction: column;\n    border: 1px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: var(--ucjc-radius, 6px);\n    overflow: hidden;\n    background: var(--ucjc-panel, #fbfcfb);\n  }\n  .imagen {\n    aspect-ratio: 1;\n    display: grid;\n    place-items: center;\n    background: var(--ucjc-mist, #e6ece8);\n    color: var(--ucjc-muted, #5a6a76);\n    overflow: hidden;\n  }\n  .imagen svg { width: 42%; height: auto; }\n  .imagen img { width: 100%; height: 100%; object-fit: cover; }\n  .modal-imagen { aspect-ratio: auto; height: 150px; border-radius: var(--ucjc-radius, 6px); }\n  .modal-imagen svg { width: auto; height: 60%; }\n  .tarjeta .info { padding: var(--ucjc-space, 0.75rem); display: flex; flex-direction: column; gap: .4rem; flex: 1; }\n  .tarjeta h4 { margin: 0; font-size: 1rem; }\n  .tarjeta .precio { font-weight: 700; color: var(--ucjc-brand, #0b3d4a); }\n  .tarjeta .acciones { display: flex; gap: .4rem; margin-top: auto; }\n  .tarjeta .acciones button {\n    flex: 1;\n    padding: .5rem;\n    border-radius: var(--ucjc-radius, 6px);\n    cursor: pointer;\n    font-size: .85rem;\n  }\n  .btn-ver { border: 1px solid var(--ucjc-brand, #0b3d4a); background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-brand, #0b3d4a); }\n  .btn-anadir { border: none; background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }\n\n  /* ---------- Talla en la tarjeta ---------- */\n  .selector-talla { display: flex; flex-wrap: wrap; gap: .3rem; }\n  .selector-talla button {\n    min-width: 2.2rem;\n    padding: .3rem .4rem;\n    border: 1px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-panel, #fbfcfb);\n    font-size: .8rem;\n    cursor: pointer;\n  }\n  .selector-talla button[aria-pressed=\"true\"] {\n    background: var(--ucjc-brand, #0b3d4a);\n    border-color: var(--ucjc-brand, #0b3d4a);\n    color: var(--ucjc-panel, #fbfcfb);\n  }\n  .error-talla {\n    margin: 0;\n    font-size: .85rem;\n    font-weight: 600;\n    color: var(--ucjc-warn, #8a3a3a);\n  }\n  .error-talla[hidden] { display: none; }\n  .tarjeta.falta-talla { border-color: var(--ucjc-warn, #8a3a3a); }\n  .tarjeta.falta-talla .selector-talla button { border-color: var(--ucjc-warn, #8a3a3a); }\n\n  /* ---------- Filtros activos ---------- */\n  .chips { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .75rem; }\n  .chips[hidden], .nota-talla[hidden] { display: none; }\n  .chip {\n    display: inline-flex;\n    align-items: center;\n    gap: .35rem;\n    padding: .3rem .65rem;\n    border: 1px solid var(--ucjc-brand-bright, #146b7a);\n    border-radius: calc(var(--ucjc-radius, 6px) * 4);\n    background: var(--ucjc-fog, #f3f6f4);\n    color: var(--ucjc-brand, #0b3d4a);\n    font-size: .85rem;\n    cursor: pointer;\n  }\n  .chip:hover { background: var(--ucjc-mist, #e6ece8); }\n  .nota-talla { margin: 0 0 .75rem; font-size: .85rem; color: var(--ucjc-muted, #5a6a76); }\n  .btn-limpiar-vacio {\n    margin-top: .5rem;\n    padding: .5rem 1rem;\n    border: 1px solid var(--ucjc-brand, #0b3d4a);\n    border-radius: var(--ucjc-radius, 6px);\n    background: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-brand, #0b3d4a);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .vacio { grid-column: 1 / -1; }\n  .vacio p { margin: 0; }\n\n  .vacio { padding: 2rem; text-align: center; color: var(--ucjc-muted, #5a6a76); }\n\n  button:focus-visible, input:focus-visible, select:focus-visible {\n    outline: 2px solid var(--ucjc-brand-bright, #146b7a);\n    outline-offset: 2px;\n  }\n\n  /* ---------- Móvil: los filtros pasan arriba ---------- */\n  .btn-filtros { display: none; }\n\n  @media (max-width: 700px) {\n    .cuerpo { grid-template-columns: 1fr; gap: 1rem; }\n    .btn-filtros {\n      display: block;\n      padding: .6rem;\n      border: 1px solid var(--ucjc-brand, #0b3d4a);\n      border-radius: var(--ucjc-radius, 6px);\n      background: var(--ucjc-panel, #fbfcfb);\n      color: var(--ucjc-brand, #0b3d4a);\n      font-weight: 600;\n      cursor: pointer;\n    }\n    .btn-filtros[aria-expanded=\"true\"] { background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }\n    .filtros { display: none; }\n    .filtros.abierto { display: flex; }\n    .barra-superior { grid-template-columns: 1fr 1fr; }\n    .barra-busqueda { grid-column: 1 / -1; grid-row: 2; }\n  }\n\n  /* ---------- Ventana Modal (Detalle de Producto) ---------- */\n  .modal-overlay {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    max-width: none;\n    max-height: none;\n    margin: 0;\n    padding: 0;\n    border: 0;\n    background: color-mix(in srgb, var(--ucjc-ink, #1a242c) 50%, transparent); /* Fondo sombreado en segundo plano */\n    display: grid;\n    place-items: center;\n    z-index: 1000;\n  }\n\n  .modal-contenido {\n    background: var(--ucjc-panel, #fbfcfb);\n    padding: var(--ucjc-space-lg, 1.25rem);\n    border-radius: var(--ucjc-radius, 6px);\n    max-width: 500px;\n    width: 90%;\n    box-shadow: 0 10px 25px color-mix(in srgb, var(--ucjc-ink, #1a242c) 20%, transparent);\n    display: flex;\n    flex-direction: column;\n    gap: 1rem;\n  }\n\n  .modal-contenido h3 {\n    margin: 0;\n    color: var(--ucjc-brand, #0b3d4a);\n    font-size: 1.5rem;\n  }\n\n  .modal-contenido .precio {\n    font-size: 1.2rem;\n    font-weight: 700;\n    color: var(--ucjc-brand, #0b3d4a);\n  }\n\n  .modal-contenido { max-height: 90vh; overflow-y: auto; outline: none; }\n  .modal-contenido p { margin: 0; }\n  .modal-contenido .descripcion { color: var(--ucjc-muted, #5a6a76); line-height: 1.5; }\n  .acciones-modal { display: flex; gap: .5rem; margin-top: .5rem; }\n  .acciones-modal button {\n    flex: 1;\n    padding: .65rem;\n    border-radius: var(--ucjc-radius, 6px);\n    font-weight: 600;\n    cursor: pointer;\n  }\n  .btn-anadir-modal { border: none; background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }\n  .acciones-modal .btn-cerrar-modal {\n    margin-top: 0;\n    border: 1px solid var(--ucjc-brand, #0b3d4a);\n    background: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-brand, #0b3d4a);\n  }\n\n  .btn-cerrar-modal {\n    margin-top: 1rem;\n    padding: 0.6rem;\n    background: var(--ucjc-brand, #0b3d4a);\n    color: var(--ucjc-panel, #fbfcfb);\n    border: none;\n    border-radius: var(--ucjc-radius, 6px);\n    cursor: pointer;\n    font-weight: 600;\n  }\n\n", i = "viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"", a = {
	ropa: `<svg ${i}><path d="M22 10 8 20l6 9 6-4v29h24V25l6 4 6-9-14-10c-2 5-18 5-20 0Z"/></svg>`,
	deporte: `<svg ${i}><circle cx="32" cy="32" r="22"/><path d="M32 22l9 6.5-3.5 10.5h-11L23 28.5ZM32 22V10M41 28.5l11-3.5M37.5 39l6.5 9M26.5 39 20 48M23 28.5 12 25"/></svg>`,
	material: `<svg ${i}><rect x="16" y="10" width="32" height="44" rx="3"/><path d="M24 10v44M30 22h12M30 30h12M30 38h12"/></svg>`,
	regalos: `<svg ${i}><rect x="12" y="26" width="40" height="26" rx="2"/><rect x="10" y="18" width="44" height="8" rx="2"/><path d="M32 18v34M32 18c-6-10-14-8-10 0M32 18c6-10 14-8 10 0"/></svg>`
};
function o(e, t) {
	return e.imagen ? `<img src="${t(e.imagen)}" alt="${t(e.nombre)}" loading="lazy" />` : a[e.categoria] || a.material;
}
// src/main.js
var s = "ucjc:descubrimiento:anadir-al-carrito@1", c = "ucjc:descubrimiento:anadir-al-carrito@2", l = "ucjc:identidad:sesion-cambiada@1", u = "ucjc:descubrimiento:campana-cambiada@1", d = "ucjc:descubrimiento:moneda-cambiada@1", f = () => window.ucjcCampus?.version === "1" ? window.ucjcCampus : null;
function p(e, t) {
	let n = f();
	n ? n.emitir(e, t) : window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
function m(e, t) {
	let n = f();
	return n ? n.escuchar(e, t) : (window.addEventListener(e, t), () => window.removeEventListener(e, t));
}
var h = "ucjc:descubrimiento:seleccion-cambiada@1", g = "ucjc:compra:carrito-cambiado@1", _ = "ucjc:compra:carrito-cambiado@2", v = "ucjc:identidad:preferencias-cambiadas@1", y = "ucjc:compra:checkout-iniciado@1", b = "ucjc:datos:lista-pedidos-cambiada@1", x = "ucjc:datos:lista-pedidos-cambiada@2", S = {
	es: {
		buscar: "Buscar",
		buscarProductos: "Buscar productos...",
		usuario: "Usuario",
		carrito: "Carrito",
		invitado: "Navegando como invitado",
		sesion: "Sesión iniciada:",
		moneda: "Moneda:",
		todo: "Todo",
		favoritos: "Favoritos",
		ofertas: "Ofertas",
		verOfertas: "Ver ofertas",
		verTodo: "Ver todo el catálogo",
		precioMaximo: "Precio máximo:",
		talla: "Talla",
		limpiarFiltros: "Limpiar filtros",
		filtros: "Filtros",
		relevancia: "Relevancia",
		precioAsc: "Precio: menor a mayor",
		precioDesc: "Precio: mayor a menor",
		nombreAZ: "Nombre (A-Z)",
		ver: "Ver",
		anadir: "Añadir",
		anadirCarrito: "Añadir al carrito",
		cerrar: "Cerrar",
		categoria: "Categoría:",
		tallaUnica: "única",
		seleccionaTalla: "Selecciona una talla",
		sinResultados: "No hay productos con estos filtros.",
		sinFavoritos: "Todavía no tienes productos favoritos.",
		favoritosFiltrados: "No hay favoritos con estos filtros.",
		verCatalogo: "Ver catálogo",
		detalles: "Ver detalles de",
		enCarrito: "En el carrito",
		pagoEnCurso: "Tienes un pedido en revisión en Compra: comprueba el total antes de confirmarlo.",
		yaPedidos: "Vuelve a comprar",
		ultimoPedido: "Último pedido:",
		explorarCatalogo: "Explorar catálogo",
		antes: "Antes",
		ahora: "Ahora",
		verFavoritos: "Añadir a favoritos",
		quitarFavoritos: "Quitar de favoritos",
		inicioSesionFavoritos: "Inicio de sesión necesario para añadir a favoritos",
		favoritosVacio: "Inicio de sesión necesario para ver tus favoritos",
		unidades: "productos",
		avisoAnadido: "Producto añadido:",
		campanaTexto: "en artículos seleccionados",
		hasta: "hasta",
		mensajeVuelve: "Consulta el catálogo para encontrar productos que quieras volver a comprar.",
		busquedaChip: "Búsqueda",
		ofertasChip: "Solo ofertas",
		hastaChip: "Hasta",
		quitarFiltro: "Quitar filtro",
		tamanio: "Talla",
		seleccionarTalla: "Selecciona una talla",
		ocultosTalla: (e) => `${e} producto${e === 1 ? "" : "s"} de talla única no se muestra${e === 1 ? "" : "n"} con el filtro de talla.`,
		favoritoAnadido: "Añadido a favoritos",
		favoritoQuitado: "Eliminado de favoritos"
	},
	en: {
		buscar: "Search",
		buscarProductos: "Search products...",
		usuario: "User",
		carrito: "Cart",
		invitado: "Browsing as a guest",
		sesion: "Signed in:",
		moneda: "Currency:",
		todo: "All",
		favoritos: "Favorites",
		ofertas: "Deals",
		verOfertas: "See deals",
		verTodo: "View full catalog",
		precioMaximo: "Maximum price:",
		talla: "Size",
		limpiarFiltros: "Clear filters",
		filtros: "Filters",
		relevancia: "Relevance",
		precioAsc: "Price: low to high",
		precioDesc: "Price: high to low",
		nombreAZ: "Name (A-Z)",
		ver: "View",
		anadir: "Add",
		anadirCarrito: "Add to cart",
		cerrar: "Close",
		categoria: "Category:",
		tallaUnica: "one size",
		seleccionaTalla: "Select a size",
		sinResultados: "No products match these filters.",
		sinFavoritos: "You have no favorite products yet.",
		favoritosFiltrados: "No favorites match these filters.",
		verCatalogo: "View catalog",
		detalles: "View details of",
		enCarrito: "In cart",
		pagoEnCurso: "You have an order under review in your cart: check the total before placing it.",
		yaPedidos: "Shop again",
		ultimoPedido: "Last order:",
		explorarCatalogo: "Explore catalog",
		antes: "Before",
		ahora: "Now",
		verFavoritos: "Add to favorites",
		quitarFavoritos: "Remove from favorites",
		inicioSesionFavoritos: "Sign in to add products to favorites",
		favoritosVacio: "Sign in to see your favorites",
		unidades: "products",
		avisoAnadido: "Product added:",
		campanaTexto: "on selected products",
		hasta: "up to",
		mensajeVuelve: "Browse the catalog to find products you would like to buy again.",
		busquedaChip: "Search",
		ofertasChip: "Deals only",
		hastaChip: "Up to",
		quitarFiltro: "Remove filter",
		tamanio: "Size",
		seleccionarTalla: "Select a size",
		ocultosTalla: (e) => `${e} one-size product${e === 1 ? "" : "s"} hidden by the size filter.`,
		favoritoAnadido: "Added to favorites",
		favoritoQuitado: "Removed from favorites"
	}
}, C = {
	Ropa: "Clothing",
	Deporte: "Sports",
	Material: "Supplies",
	Regalos: "Gifts"
}, w = {
	"prod-101": ["UCJC Performance T-shirt", "Breathable quick-drying training T-shirt with the university crest."],
	"prod-102": ["Hooded sweatshirt", "Soft cotton hoodie with kangaroo pocket."],
	"prod-103": ["Windbreaker jacket", "Lightweight wind-resistant jacket with zip and foldable hood."],
	"prod-104": ["Official football kit", "Official university football shirt and shorts."],
	"prod-105": ["UCJC backpack", "Backpack with padded laptop compartment and side pockets."],
	"prod-106": ["A4 notebook", "Hardcover notebook with 120 squared pages."],
	"prod-107": ["Graduation mug", "Ceramic commemorative mug, dishwasher safe."],
	"prod-108": ["Metal keyring", "Metal keyring engraved with the university crest."]
}, T = {
	codigo: "black-friday-2026",
	etiqueta: "Black Friday UCJC"
}, E = Math.max(0, ...n.map((e) => e.descuento || 0)), D = {
	EUR: 60,
	USD: 70
}, O = 250, k = 4500, A = [
	"relevancia",
	"precio-asc",
	"precio-desc",
	"nombre"
], j = (e) => String(e).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), M = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, N = (e) => String(e).replace(/[&<>"']/g, (e) => M[e]);
function P(e) {
	e.showPopover && (e.hidePopover(), e.showPopover());
}
var F = "\n  .aviso {\n    display: block;\n    position: fixed;\n    inset: auto auto 1.5rem 50%;\n    margin: 0;\n    border: 0;\n    transform: translate(-50%, 1rem);\n    padding: .75rem 1.25rem;\n    border-radius: var(--ucjc-radius, 6px);\n    color: var(--ucjc-panel, #fbfcfb);\n    font-weight: 600;\n    box-shadow: 0 6px 20px color-mix(in srgb, var(--ucjc-ink, #1a242c) 20%, transparent);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity .25s, transform .25s;\n    z-index: 2000;\n  }\n  .aviso.visible { opacity: 1; transform: translate(-50%, 0); }\n  @media (prefers-reduced-motion: reduce) {\n    .aviso { transition: none; }\n  }\n  .aviso.anadido { background: var(--ucjc-leaf, #2f6f4e); }\n", I = "\n  .tab-favoritos { color: var(--ucjc-warn, #8a3a3a); font-weight: 700; }\n  .navegacion .tab-favoritos[aria-current=\"true\"] { border-bottom-color: var(--ucjc-warn, #8a3a3a); color: var(--ucjc-warn, #8a3a3a); }\n\n  .btn-favorito {\n    position: absolute;\n    top: .5rem;\n    right: .5rem;\n    z-index: 1;\n    display: grid;\n    place-items: center;\n    width: 2.6rem;\n    height: 2.6rem;\n    border: 1px solid var(--ucjc-edge, #d9e1dd);\n    border-radius: 50%;\n    background: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-muted, #5a6a76);\n    box-shadow: 0 2px 6px color-mix(in srgb, var(--ucjc-ink, #1a242c) 15%, transparent);\n    font-size: 1.5rem;\n    cursor: pointer;\n  }\n  .btn-favorito[aria-pressed=\"true\"] {\n    background: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 12%, var(--ucjc-panel, #fbfcfb));\n    border-color: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 40%, var(--ucjc-panel, #fbfcfb));\n    color: var(--ucjc-warn, #8a3a3a);\n  }\n  .btn-favorito:hover { border-color: var(--ucjc-warn, #8a3a3a); }\n\n  .btn-favorito-modal {\n    border: 1px solid var(--ucjc-warn, #8a3a3a);\n    background: var(--ucjc-panel, #fbfcfb);\n    color: var(--ucjc-warn, #8a3a3a);\n  }\n  .btn-favorito-modal[aria-pressed=\"true\"] {\n    background: color-mix(in srgb, var(--ucjc-warn, #8a3a3a) 12%, var(--ucjc-panel, #fbfcfb));\n  }\n  .aviso.error { background: var(--ucjc-warn, #8a3a3a); }\n  .aviso.favorito { background: var(--ucjc-brand, #0b3d4a); }\n", L = "\n  .panel-checkout, .panel-pedidos { margin: .75rem 1rem; padding: .8rem 1rem;\n    border: 1px solid var(--ucjc-brand, #0b3d4a);\n    border-radius: var(--ucjc-radius, 8px);\n    color: var(--ucjc-ink, #1a242c);\n    background: var(--ucjc-panel, #fbfcfb); }\n  .panel-checkout[hidden], .panel-pedidos[hidden] { display: none; }\n  .panel-pedidos h3 { margin: 0 0 .3rem; font-size: 1rem; }\n  .panel-pedidos p { margin: .25rem 0 .5rem; }\n  .panel-pedidos button { padding: .4rem .8rem; cursor: pointer;\n    border: 1px solid var(--ucjc-brand, #0b3d4a);\n    border-radius: var(--ucjc-radius, 8px);\n    background: var(--ucjc-panel, white); color: var(--ucjc-brand, #0b3d4a); }\n  .etiqueta-carrito { display: inline-block; margin: .25rem 0;\n    padding: .2rem .55rem; border-radius: var(--ucjc-radius, 8px);\n    color: var(--ucjc-brand, #0b3d4a);\n    background: var(--ucjc-panel, #fbfcfb); font-size: .82rem; font-weight: 700; }\n  :host([data-densidad=\"compacta\"]) .rejilla { gap: .5rem; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); }\n  :host([data-densidad=\"compacta\"]) .tarjeta .info { padding: .45rem; gap: .2rem; }\n  :host([data-densidad=\"compacta\"]) .tarjeta .imagen { aspect-ratio: 1.25; }\n  :host([data-densidad=\"compacta\"]) .cuerpo { gap: .7rem; }\n", R = class extends HTMLElement {
	constructor() {
		super(), this.attachShadow({ mode: "open" }), this.estado = this.estadoInicial(), this.revisionesPedidos = /* @__PURE__ */ new Map(), this.clavesPedidosV2 = /* @__PURE__ */ new Set();
	}
	estadoInicial() {
		return {
			busqueda: "",
			busquedaTexto: "",
			campanaActiva: !1,
			soloOfertas: !1,
			soloFavoritos: !1,
			favoritos: [],
			categoria: "todo",
			precioMax: D.EUR,
			moneda: "EUR",
			tallas: [],
			orden: "relevancia",
			productoSeleccionado: null,
			usuarioActivo: null,
			idioma: "es",
			densidad: "comoda",
			cantidadCarrito: {},
			monedaCarrito: null,
			carritoV2Recibido: !1,
			carritoV1Recibido: !1,
			checkoutEnCurso: !1,
			resumenPedidos: null,
			listaProductos: n.map((e) => ({
				...e,
				tallas: [...e.tallas]
			})),
			tallaElegida: {}
		};
	}
	texto(e) {
		return S[this.estado.idioma]?.[e] || S.es[e] || e;
	}
	nombreProducto(e) {
		return this.estado.idioma === "en" && w[e.id]?.[0] || e.nombre;
	}
	descripcionProducto(e) {
		return this.estado.idioma === "en" && w[e.id]?.[1] || e.descripcion;
	}
	nombreCategoriaVisible(e) {
		return this.estado.idioma === "en" && C[e] || e;
	}
	claveFavoritos() {
		let e = this.estado.usuarioActivo?.id;
		return e == null || !String(e).trim() ? null : `ucjc:descubrimiento-B:favoritos:${encodeURIComponent(String(e))}`;
	}
	cargarFavoritos() {
		let e = this.claveFavoritos();
		if (!e) return [];
		try {
			let t = JSON.parse(window.localStorage.getItem(e) || "[]"), n = new Set(this.estado.listaProductos.map((e) => e.id));
			return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string" && n.has(e)))] : [];
		} catch {
			return [];
		}
	}
	guardarFavoritos() {
		let e = this.claveFavoritos();
		if (e) try {
			window.localStorage.setItem(e, JSON.stringify(this.estado.favoritos));
		} catch {}
	}
	botonFavorito(e, t = !1) {
		let n = this.estado.favoritos.includes(e.id), r = n ? this.texto("quitarFavoritos") : this.texto("verFavoritos"), i = `type="button" data-accion="favorito" data-id="${N(e.id)}" aria-pressed="${n}" aria-label="${r}: ${N(e.nombre)}"`;
		return t ? `<button class="btn-favorito-modal" ${i}>${n ? `♥ ${this.texto("quitarFavoritos")}` : `♡ ${this.texto("verFavoritos")}`}</button>` : `<button class="btn-favorito" ${i}>${n ? "♥" : "♡"}</button>`;
	}
	alternarFavorito(e) {
		if (!this.claveFavoritos()) {
			this.mostrarAviso(this.texto("inicioSesionFavoritos"), "error");
			return;
		}
		let t = this.estado.favoritos.includes(e.id);
		this.estado.favoritos = t ? this.estado.favoritos.filter((t) => t !== e.id) : [...this.estado.favoritos, e.id], this.guardarFavoritos(), this.pintarProductos(), this.estado.productoSeleccionado && this.actualizarModal(), this.mostrarAviso(`${t ? this.texto("favoritoQuitado") : this.texto("favoritoAnadido")}: ${this.nombreProducto(e)}`, "favorito");
	}
	mostrarFavoritos() {
		if (!this.claveFavoritos()) {
			this.mostrarAviso(this.texto("favoritosVacio"), "error");
			return;
		}
		let e = !this.estado.soloFavoritos;
		this.estado.soloFavoritos = e, e && (this.estado.categoria = "todo", this.estado.soloOfertas = !1, this.estado.busqueda = "", this.estado.busquedaTexto = "", this.estado.precioMax = D[this.estado.moneda], this.estado.tallas = []), this.aplicarEstadoAControles(), this.pintarProductos();
	}
	precioOriginal(e, t = this.estado.moneda) {
		return t === "USD" ? e.precioUSD : e.precioEUR;
	}
	enOferta(e) {
		return this.estado.campanaActiva && e.descuento > 0;
	}
	precioProducto(e, t = this.estado.moneda) {
		let n = this.precioOriginal(e, t);
		return this.enOferta(e) ? Math.round(n * (100 - e.descuento)) / 100 : n;
	}
	htmlPrecio(e) {
		let t = this.formatearPrecio(this.precioProducto(e));
		return this.enOferta(e) ? `<s class="precio-antes"><span class="solo-lector">${this.texto("antes")} </span>${this.formatearPrecio(this.precioOriginal(e))}</s> <span class="precio-oferta"><span class="solo-lector">${this.texto("ahora")} </span>${t}</span>` : t;
	}
	insigniaOferta(e) {
		return this.enOferta(e) ? `<span class="insignia-oferta">-${e.descuento}%</span>` : "";
	}
	formatearPrecio(e) {
		let t = this.estado.idioma === "en" || this.estado.moneda === "USD" ? "en-US" : "es-ES";
		return new Intl.NumberFormat(t, {
			style: "currency",
			currency: this.estado.moneda
		}).format(e);
	}
	connectedCallback() {
		f() || console.info("[descubrimiento] sin ucjcCampus: se usan los valores de reserva y window.dispatchEvent"), this.estado = {
			...this.estadoInicial(),
			usuarioActivo: this.estado.usuarioActivo
		}, this.estado.favoritos = this.cargarFavoritos(), this.setAttribute("data-densidad", this.estado.densidad), this.pintarEstructura(), this.conectarEventos(), this.escucharSesion(), this.escucharContratosDiciembre(), this.leerUrl(), this.aplicarEstadoAControles(), this.pintarProductos(), this.emitirCampana(), this.emitirMoneda();
	}
	disconnectedCallback() {
		this.dejarDeEscucharSesion?.(), this.dejarDeEscucharSesion = null, (this.dejarDeEscucharContratos || []).forEach((e) => e?.()), this.dejarDeEscucharContratos = [], this.estado.productoSeleccionado && (this.emitirSeleccion(null), this.estado.productoSeleccionado = null), clearTimeout(this.temporizadorBusqueda), clearTimeout(this.temporizadorAviso);
	}
	escucharSesion() {
		this.alCambiarSesion = (e) => {
			let { autenticado: t = !1, usuario: n = null } = e.detail || {};
			this.estado.usuarioActivo = t && n?.id != null && String(n.id).trim() ? n : null, this.estado.favoritos = this.cargarFavoritos(), this.estado.usuarioActivo && this.estado.resumenPedidos?.usuarioId === String(this.estado.usuarioActivo.id) || (this.estado.resumenPedidos = null), this.estado.usuarioActivo || (this.estado.soloFavoritos = !1, this.estado.checkoutEnCurso = !1, this.estado.cantidadCarrito = {}), this.actualizarPanelPedidos(), this.actualizarCheckout(), this.actualizarBarraSesion(), this.aplicarEstadoAControles(), this.pintarProductos();
		}, this.dejarDeEscucharSesion?.(), this.dejarDeEscucharSesion = m(l, this.alCambiarSesion);
	}
	escucharContratosDiciembre() {
		(this.dejarDeEscucharContratos || []).forEach((e) => e?.()), this.dejarDeEscucharContratos = [];
		let e = (e, t) => {
			this.dejarDeEscucharContratos.push(m(e, t));
		}, t = (e, t) => {
			let n = e.detail || {};
			if (!Array.isArray(n.lineas)) return;
			if (t === 2) {
				if (![
					"EUR",
					"USD",
					"GBP"
				].includes(n.moneda)) return;
				this.estado.carritoV2Recibido = !0, this.estado.monedaCarrito = n.moneda;
			} else {
				if (this.estado.carritoV2Recibido) return;
				this.estado.monedaCarrito = null, this.estado.carritoV1Recibido = !0;
			}
			let r = {};
			for (let e of n.lineas) {
				let t = String(e?.productoId ?? ""), n = Number(e?.cantidad);
				t && Number.isFinite(n) && n > 0 && (r[t] = (r[t] || 0) + n);
			}
			this.estado.cantidadCarrito = r, this.estado.checkoutEnCurso = !1, console.info("[evento ucjc]", t === 2 ? _ : g, n), this.actualizarCheckout(), this.pintarProductos(), this.actualizarModal();
		};
		e(g, (e) => t(e, 1)), e(_, (e) => t(e, 2)), e(v, (e) => {
			let t = e.detail || {};
			typeof t.idioma == "string" && /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(t.idioma) && (t.densidad === "comoda" || t.densidad === "compacta") && (console.info("[evento ucjc]", v, t), this.estado.idioma = t.idioma.toLowerCase(), this.estado.densidad = t.densidad, this.setAttribute("data-densidad", t.densidad), this.pintarEstructura(), this.conectarEventos(), this.aplicarEstadoAControles(), this.pintarProductos());
		}), e(y, (e) => {
			let t = e.detail || {};
			Number(t.totalLineas) > 0 && (console.info("[evento ucjc]", y, t), this.estado.checkoutEnCurso = !0, this.actualizarCheckout(), this.pintarProductos(), this.actualizarModal());
		});
		let n = (e, t) => {
			let n = e.detail || {}, r = n.usuarioId == null ? "__logout__" : String(n.usuarioId);
			if (t === 2) {
				if (!Number.isInteger(n.revision) || n.revision < 1 || ![
					"carga",
					"pedido",
					"logout",
					"login"
				].includes(n.causa) || n.revision <= (this.revisionesPedidos.get(r) || 0)) return;
				this.revisionesPedidos.set(r, n.revision), this.clavesPedidosV2.add(r);
			} else if (this.clavesPedidosV2.has(r)) return;
			console.info("[evento ucjc]", t === 2 ? x : b, n), n.usuarioId == null || Number(n.totalPedidos) === 0 ? this.estado.resumenPedidos = null : this.estado.resumenPedidos = {
				usuarioId: String(n.usuarioId),
				totalPedidos: Number(n.totalPedidos),
				ultimoPedidoId: n.ultimoPedidoId == null ? null : String(n.ultimoPedidoId)
			}, this.actualizarPanelPedidos(), this.actualizarCheckout(), this.pintarProductos(), this.actualizarModal();
		};
		e(b, (e) => n(e, 1)), e(x, (e) => n(e, 2));
	}
	emitirSeleccion(e) {
		let t = {
			productoId: e ? e.id : null,
			nombre: e ? e.nombre : null,
			precio: e ? this.precioProducto(e, "EUR") : null,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		};
		console.info("[evento ucjc]", h, t), p(h, t);
	}
	actualizarCheckout() {
		let e = this.shadowRoot.querySelector(".panel-checkout");
		e && (e.hidden = !this.estado.checkoutEnCurso, e.textContent = this.estado.checkoutEnCurso ? this.texto("pagoEnCurso") : "");
	}
	actualizarPanelPedidos() {
		let e = this.shadowRoot.querySelector(".panel-pedidos");
		if (!e) return;
		let t = this.estado.resumenPedidos, n = this.estado.usuarioActivo?.id, r = !!t && n != null && String(n) === t.usuarioId && t.totalPedidos > 0;
		e.hidden = !r, r && (e.querySelector("h3").textContent = this.texto("yaPedidos"), e.querySelector("p").textContent = t.ultimoPedidoId ? `${this.texto("ultimoPedido")} ${t.ultimoPedidoId}. ${this.texto("mensajeVuelve")}` : this.texto("mensajeVuelve"), e.querySelector("button").textContent = this.texto("explorarCatalogo"));
	}
	pintarEstructura() {
		this.shadowRoot.innerHTML = `
      <style>${r}${F}${I}${L}</style>

      <header class="barra-superior">
        <div class="lateral lateral-izq">
          <slot name="usuario"><span class="hueco">${this.texto("usuario")}</span></slot>
        </div>
        <form class="barra-busqueda" role="search">
          <input type="search" name="q" placeholder="${this.texto("buscarProductos")}" aria-label="${this.texto("buscarProductos")}" />
          <button type="submit">${this.texto("buscar")}</button>
        </form>
        <div class="lateral lateral-der">
          <slot name="carrito"><span class="hueco">${this.texto("carrito")}</span></slot>
        </div>
      </header>

      <div class="subbarra">
        <span id="sesion-container" class="estado-sesion" role="status"></span>
        <div class="controles-subbarra">
          <button type="button" class="btn-bf" aria-pressed="false">${T.etiqueta}</button>
          <div class="selector-moneda" role="group" aria-label="Seleccionar moneda">
            <span>${this.texto("moneda")}</span>
            <button type="button" data-moneda="EUR" aria-pressed="true">€ EUR</button>
            <button type="button" data-moneda="USD" aria-pressed="false">$ USD</button>
          </div>
        </div>
      </div>
      <div class="banner-bf" hidden>
        <p><strong>${T.etiqueta}</strong>: ${this.texto("hasta")} -${E}% ${this.texto("campanaTexto")}</p>
        <button type="button" class="btn-ver-ofertas" aria-pressed="false">${this.texto("verOfertas")}</button>
      </div>

      <p class="panel-checkout" role="status" aria-live="polite" hidden></p>
      <section class="panel-pedidos" aria-label="${this.texto("yaPedidos")}" hidden>
        <h3></h3><p></p><button type="button" data-accion="volver-catalogo"></button>
      </section>

      <nav class="navegacion" aria-label="Categorías">
        <button type="button" class="tab-ofertas" aria-pressed="false" hidden>${this.texto("ofertas")}</button>
        <button data-categoria="todo" aria-current="true">${this.texto("todo")}</button>
        ${e.map((e) => `<button data-categoria="${e.id}">${N(this.nombreCategoriaVisible(e.nombre))}</button>`).join("")}
        <button type="button" class="tab-favoritos" aria-current="false">♡ ${this.texto("favoritos")}</button>
      </nav>

      <div class="cuerpo">
        <button type="button" class="btn-filtros" aria-expanded="false" aria-controls="panel-filtros">${this.texto("filtros")}</button>
        <aside class="filtros" id="panel-filtros" aria-label="Filtros">
          <section>
            <h3>${this.texto("precioMaximo")} <span class="valor-precio">${this.formatearPrecio(this.estado.precioMax)}</span></h3>
            <input type="range" name="precio" min="0" max="${D.EUR}" step="5" value="${D.EUR}" aria-label="Precio máximo" />
          </section>
          <section>
            <h3>${this.texto("talla")}</h3>
            <div class="tallas">
              ${t.map((e) => `<button type="button" data-talla="${e}" aria-pressed="false">${e}</button>`).join("")}
            </div>
          </section>
          <button type="button" class="limpiar">${this.texto("limpiarFiltros")}</button>
        </aside>

        <main>
          <div class="cabecera-resultados">
            <p class="contador" aria-live="polite"></p>
            <select name="orden" aria-label="Ordenar">
              <option value="relevancia">${this.texto("relevancia")}</option>
              <option value="precio-asc">${this.texto("precioAsc")}</option>
              <option value="precio-desc">${this.texto("precioDesc")}</option>
              <option value="nombre">${this.texto("nombreAZ")}</option>
            </select>
          </div>
          <div class="chips" role="group" aria-label="Filtros activos" hidden></div>
          <p class="nota-talla" hidden></p>
          <div class="rejilla"></div>
        </main>
      </div>

      <div id="modal-container"></div>

      <div class="aviso" popover="manual" role="status" aria-live="polite" aria-atomic="true"></div>
    `, this.actualizarBarraSesion(), this.actualizarModal(), this.actualizarCheckout(), this.actualizarPanelPedidos();
	}
	actualizarBarraSesion() {
		let e = this.shadowRoot.querySelector("#sesion-container"), t = this.estado.usuarioActivo;
		e.textContent = t ? `${this.texto("sesion")} ${t.nombre || t.email || t.id}` : this.texto("invitado");
	}
	actualizarModal() {
		let e = this.shadowRoot.querySelector("#modal-container"), t = this.estado.productoSeleccionado;
		t ? (e.innerHTML = `
      <div class="modal-overlay" popover="manual" data-accion="cerrar">
        <div class="modal-contenido" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" tabindex="-1" data-producto="${N(t.id)}">
          <div class="imagen modal-imagen">${o(t, N)}${this.insigniaOferta(t)}</div>
          <h3 id="modal-titulo">${N(this.nombreProducto(t))}</h3>
          <p class="precio">${this.htmlPrecio(t)}</p>
          ${t.descripcion ? `<p class="descripcion">${N(this.descripcionProducto(t))}</p>` : ""}
          <p><strong>${this.texto("categoria")}</strong> ${N(this.nombreCategoriaVisible(this.nombreCategoria(t.categoria)))}</p>
          ${t.tallas.length ? `
                <div>
                  <strong>${this.texto("talla")}:</strong>
                  <div class="selector-talla" role="group" aria-label="Talla de ${N(t.nombre)}">
                    ${this.botonesTalla(t)}
                  </div>
                </div>
              ` : `<p><strong>${this.texto("talla")}:</strong> ${this.texto("tallaUnica")}</p>`}
          <p class="error-talla" role="alert" hidden></p>
          <div class="acciones-modal">
            <button type="button" class="btn-anadir-modal" data-accion="anadir" data-id="${N(t.id)}" aria-label="${this.texto("anadirCarrito")} ${N(this.nombreProducto(t))}">${this.texto("anadirCarrito")}</button>
            ${this.botonFavorito(t, !0)}
            <button type="button" class="btn-cerrar-modal" data-accion="cerrar">${this.texto("cerrar")}</button>
          </div>
        </div>
      </div>
    `, P(e.querySelector(".modal-overlay")), e.querySelector(".modal-contenido").focus({ preventScroll: !0 })) : e.innerHTML = "";
	}
	botonesTalla(e) {
		return e.tallas.map((t) => `<button type="button" data-accion="talla" data-id="${N(e.id)}" data-talla="${t}" aria-pressed="${this.estado.tallaElegida[e.id] === t}">${t}</button>`).join("");
	}
	abrirModal(e, t) {
		this.elementoPrevio = t, this.estado.productoSeleccionado = { ...e }, this.actualizarModal(), this.emitirSeleccion(e);
	}
	cerrarModal() {
		if (!this.estado.productoSeleccionado) return;
		this.estado.productoSeleccionado = null, this.actualizarModal(), this.emitirSeleccion(null);
		let e = this.elementoPrevio;
		if (e && !e.isConnected) {
			let t = this.selectorBoton(e);
			e = t ? this.shadowRoot.querySelector(`.rejilla ${t}`) : null;
		}
		e?.focus(), this.elementoPrevio = null;
	}
	teclaEnModal(e) {
		if (!this.estado.productoSeleccionado) return;
		if (e.key === "Escape") {
			e.preventDefault(), this.cerrarModal();
			return;
		}
		if (e.key !== "Tab") return;
		let t = this.shadowRoot.querySelector(".modal-contenido"), n = [...t.querySelectorAll("button")], r = n[0], i = n[n.length - 1], a = this.shadowRoot.activeElement;
		e.shiftKey && (a === r || a === t) ? (e.preventDefault(), i.focus()) : !e.shiftKey && a === i && (e.preventDefault(), r.focus());
	}
	conectarEventos() {
		let e = this.shadowRoot;
		e.querySelector(".selector-moneda").addEventListener("click", (t) => {
			let n = t.target.closest("button[data-moneda]");
			if (!n || n.dataset.moneda === this.estado.moneda) return;
			let r = this.estado.precioMax / D[this.estado.moneda];
			this.estado.moneda = n.dataset.moneda;
			let i = D[this.estado.moneda];
			this.estado.precioMax = r >= 1 ? i : Math.min(i, Math.round(r * i / 5) * 5), e.querySelectorAll(".selector-moneda button").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.moneda === this.estado.moneda)));
			let a = e.querySelector("input[name=\"precio\"]");
			a.max = i, a.value = this.estado.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos(), this.actualizarModal(), this.emitirMoneda();
		});
		let t = e.querySelector(".barra-busqueda"), n = t.querySelector("input[name=\"q\"]"), r = () => {
			clearTimeout(this.temporizadorBusqueda), this.estado.busquedaTexto = n.value.trim(), this.estado.busqueda = j(n.value), this.pintarProductos();
		};
		n.addEventListener("input", () => {
			clearTimeout(this.temporizadorBusqueda), this.temporizadorBusqueda = setTimeout(r, O);
		}), t.addEventListener("submit", (e) => {
			e.preventDefault(), r();
		}), e.querySelector(".panel-pedidos").addEventListener("click", (e) => {
			e.target.closest("[data-accion=\"volver-catalogo\"]") && (this.estado.soloFavoritos = !1, this.limpiarFiltros());
		}), e.querySelector(".navegacion").addEventListener("click", (e) => {
			let t = e.target.closest("[data-categoria]");
			t && this.cambiarCategoria(t.dataset.categoria), e.target.closest(".tab-favoritos") && this.mostrarFavoritos();
		}), e.querySelector(".btn-bf").addEventListener("click", () => this.fijarCampana(!this.estado.campanaActiva));
		let i = () => this.fijarSoloOfertas(!this.estado.soloOfertas);
		e.querySelector(".tab-ofertas").addEventListener("click", i), e.querySelector(".btn-ver-ofertas").addEventListener("click", i), e.querySelector("input[name=\"precio\"]").addEventListener("input", (t) => {
			this.estado.precioMax = Number(t.target.value), e.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos();
		}), e.querySelector(".tallas").addEventListener("click", (e) => {
			let t = e.target.closest("[data-talla]");
			if (!t) return;
			let n = t.dataset.talla, r = this.estado.tallas.includes(n);
			this.estado.tallas = r ? this.estado.tallas.filter((e) => e !== n) : [...this.estado.tallas, n], t.setAttribute("aria-pressed", String(!r)), this.pintarProductos();
		}), e.querySelector("select[name=\"orden\"]").addEventListener("change", (e) => {
			this.estado.orden = e.target.value, this.pintarProductos();
		}), e.querySelector(".limpiar").addEventListener("click", () => this.limpiarFiltros()), e.querySelector(".chips").addEventListener("click", (e) => {
			let t = e.target.closest("[data-quitar]");
			t && this.quitarFiltro(t.dataset.quitar, t.dataset.valor);
		});
		let a = e.querySelector(".btn-filtros");
		a.addEventListener("click", () => {
			let t = e.querySelector(".filtros").classList.toggle("abierto");
			a.setAttribute("aria-expanded", String(t));
		}), e.querySelector(".rejilla").addEventListener("click", (e) => {
			let t = e.target.closest("button[data-accion]");
			if (t) {
				if (t.dataset.accion === "limpiar") this.limpiarFiltros();
				else if (t.dataset.accion === "catalogo") this.cambiarCategoria("todo");
				else if (t.dataset.accion === "ver") {
					let e = this.estado.listaProductos.find((e) => e.id === t.dataset.id);
					e && this.abrirModal(e, t);
				} else this.accionProducto(t, t.closest(".tarjeta"));
			}
		}), e.querySelector("#modal-container").addEventListener("click", (e) => {
			let t = e.target.closest("button[data-accion]");
			t && t.dataset.accion !== "cerrar" ? this.accionProducto(t, t.closest(".modal-contenido")) : (t || e.target.classList.contains("modal-overlay")) && this.cerrarModal();
		}), e.addEventListener("keydown", (e) => this.teclaEnModal(e));
	}
	accionProducto(e, t) {
		let n = this.estado.listaProductos.find((t) => t.id === e.dataset.id);
		if (n && t) {
			if (e.dataset.accion === "favorito") this.alternarFavorito(n);
			else if (e.dataset.accion === "talla" && this.elegirTalla(n, e.dataset.talla), e.dataset.accion === "anadir") {
				if (this.necesitaTalla(n)) {
					this.mostrarErrorTalla(t);
					return;
				}
				this.anadirAlCarrito(n), this.estado.productoSeleccionado && this.cerrarModal();
			}
		}
	}
	fijarCampana(e) {
		this.estado.campanaActiva = e, e || (this.estado.soloOfertas = !1), this.aplicarEstadoAControles(), this.pintarProductos(), this.emitirCampana();
	}
	fijarSoloOfertas(e) {
		this.estado.soloFavoritos = !1, this.estado.soloOfertas = this.estado.campanaActiva && e, this.aplicarEstadoAControles(), this.pintarProductos();
	}
	emitirCampana() {
		p(u, {
			activa: this.estado.campanaActiva,
			codigo: T.codigo,
			etiqueta: T.etiqueta,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	emitirMoneda() {
		p(d, {
			moneda: this.estado.moneda,
			momento: (/* @__PURE__ */ new Date()).toISOString()
		});
	}
	cambiarCategoria(e) {
		this.estado.categoria = e, this.estado.soloFavoritos = !1, this.aplicarEstadoAControles(), this.pintarProductos();
	}
	limpiarFiltros() {
		clearTimeout(this.temporizadorBusqueda);
		let { listaProductos: e, usuarioActivo: t, tallaElegida: n, campanaActiva: r, favoritos: i, soloFavoritos: a, moneda: o, idioma: s, densidad: c, cantidadCarrito: l, monedaCarrito: u, carritoV1Recibido: d, carritoV2Recibido: f, checkoutEnCurso: p, resumenPedidos: m } = this.estado;
		this.estado = {
			...this.estadoInicial(),
			listaProductos: e,
			usuarioActivo: t,
			tallaElegida: n,
			campanaActiva: r,
			favoritos: i,
			soloFavoritos: a,
			idioma: s,
			densidad: c,
			cantidadCarrito: l,
			monedaCarrito: u,
			carritoV1Recibido: d,
			carritoV2Recibido: f,
			checkoutEnCurso: p,
			resumenPedidos: m
		}, this.aplicarEstadoAControles(), this.pintarProductos(), o !== this.estado.moneda && this.emitirMoneda();
	}
	nombreCategoria(t) {
		let n = e.find((e) => e.id === t);
		return n ? n.nombre : t;
	}
	coincideBusqueda(t, n) {
		let r = e.find((e) => e.id === t.categoria), i = j(`${t.nombre} ${this.nombreProducto(t)} ${r ? r.nombre : ""} ${r ? this.nombreCategoriaVisible(r.nombre) : ""}`);
		return n.split(/\s+/).every((e) => i.includes(e));
	}
	cumpleFiltros(e, t = !1) {
		let { busqueda: n, categoria: r, precioMax: i, tallas: a } = this.estado;
		return (r === "todo" || e.categoria === r) && (!this.estado.soloOfertas || this.enOferta(e)) && this.precioProducto(e) <= i && (!n || this.coincideBusqueda(e, n)) && (t || a.length === 0 || a.some((t) => e.tallas.includes(t)));
	}
	productosFiltrados() {
		let { orden: e, listaProductos: t } = this.estado, n = t.filter((e) => this.cumpleFiltros(e) && (!this.estado.soloFavoritos || this.estado.favoritos.includes(e.id)));
		return e === "precio-asc" && n.sort((e, t) => this.precioProducto(e) - this.precioProducto(t)), e === "precio-desc" && n.sort((e, t) => this.precioProducto(t) - this.precioProducto(e)), e === "nombre" && n.sort((e, t) => this.nombreProducto(e).localeCompare(this.nombreProducto(t))), n;
	}
	pintarProductos() {
		let e = this.productosFiltrados(), t = this.shadowRoot;
		t.querySelector(".contador").textContent = this.estado.soloFavoritos ? `${e.length} ${this.texto("favoritos").toLowerCase()}` : `${e.length} ${this.texto("unidades")}`, this.pintarChips(), this.pintarNotaTalla();
		let n = t.querySelector(".rejilla"), r = t.activeElement, i = r && n.contains(r) ? this.selectorBoton(r) : null;
		n.innerHTML = e.length ? e.map((e) => `
          <article class="tarjeta" data-producto="${N(e.id)}">
            <div class="imagen">${o(e, N)}${this.insigniaOferta(e)}${this.botonFavorito(e)}</div>
            <div class="info">
              <h4>${N(this.nombreProducto(e))}</h4>
              ${(this.estado.cantidadCarrito[e.id] || 0) > 0 ? `<span class="etiqueta-carrito">${this.texto("enCarrito")} (${this.estado.cantidadCarrito[e.id]})${this.estado.monedaCarrito ? ` · ${this.estado.monedaCarrito}` : ""}</span>` : ""}
              <span class="precio">${this.htmlPrecio(e)}</span>
              ${e.tallas.length ? `
                    <div class="selector-talla" role="group" aria-label="${this.texto("talla")} ${N(this.nombreProducto(e))}">
                      ${this.botonesTalla(e)}
                    </div>
                  ` : ""}
              <p class="error-talla" role="alert" hidden></p>
              <div class="acciones">
                <button class="btn-ver" data-accion="ver" data-id="${e.id}" aria-label="${this.texto("detalles")} ${N(this.nombreProducto(e))}">${this.texto("ver")}</button>
                <button class="btn-anadir" data-accion="anadir" data-id="${e.id}" aria-label="${this.texto("anadirCarrito")} ${N(this.nombreProducto(e))}">${this.texto("anadir")}</button>
              </div>
            </div>
          </article>
        `).join("") : `
          <div class="vacio">
            <p>${this.estado.soloFavoritos ? this.estado.favoritos.length ? this.texto("favoritosFiltrados") : this.texto("sinFavoritos") : this.texto("sinResultados")}</p>
            ${this.estado.soloFavoritos && !this.estado.favoritos.length ? `<button type="button" class="btn-limpiar-vacio" data-accion="catalogo">${this.texto("verCatalogo")}</button>` : `<button type="button" class="btn-limpiar-vacio" data-accion="limpiar">${this.texto("limpiarFiltros")}</button>`}
          </div>
        `, i && n.querySelector(i)?.focus();
	}
	selectorBoton(e) {
		let { accion: t, id: n, talla: r } = e.dataset;
		return t ? `[data-accion="${t}"]${n ? `[data-id="${n}"]` : ""}${r ? `[data-talla="${r}"]` : ""}` : null;
	}
	pintarChips() {
		let { busquedaTexto: e, categoria: t, precioMax: n, tallas: r, moneda: i } = this.estado, a = [];
		this.estado.busqueda && a.push({
			quitar: "busqueda",
			texto: `${this.texto("busquedaChip")}: ${e}`
		}), this.estado.soloOfertas && a.push({
			quitar: "ofertas",
			texto: this.texto("ofertasChip")
		}), t !== "todo" && a.push({
			quitar: "categoria",
			texto: this.nombreCategoriaVisible(this.nombreCategoria(t))
		}), n < D[i] && a.push({
			quitar: "precio",
			texto: `${this.texto("hastaChip")} ${this.formatearPrecio(n)}`
		}), r.forEach((e) => a.push({
			quitar: "talla",
			valor: e,
			texto: `${this.texto("tamanio")} ${e}`
		}));
		let o = this.shadowRoot.querySelector(".chips");
		o.hidden = a.length === 0, o.innerHTML = a.map((e) => `
      <button type="button" class="chip" data-quitar="${e.quitar}" data-valor="${N(e.valor || "")}" aria-label="${this.texto("quitarFiltro")}: ${N(e.texto)}">
        ${N(e.texto)} <span aria-hidden="true">&times;</span>
      </button>
    `).join("");
	}
	pintarNotaTalla() {
		let e = this.shadowRoot.querySelector(".nota-talla"), t = this.estado.tallas.length ? this.estado.listaProductos.filter((e) => !e.tallas.length && this.cumpleFiltros(e, !0)).length : 0;
		e.hidden = t === 0, e.textContent = t ? this.texto("ocultosTalla")(t) : "";
	}
	quitarFiltro(e, t) {
		let n = this.shadowRoot;
		e === "busqueda" && (n.querySelector("input[name=\"q\"]").value = "", this.estado.busqueda = "", this.estado.busquedaTexto = "", this.pintarProductos()), e === "categoria" && this.cambiarCategoria("todo"), e === "ofertas" && this.fijarSoloOfertas(!1), e === "precio" && (this.estado.precioMax = D[this.estado.moneda], n.querySelector("input[name=\"precio\"]").value = this.estado.precioMax, n.querySelector(".valor-precio").textContent = this.formatearPrecio(this.estado.precioMax), this.pintarProductos()), e === "talla" && (this.estado.tallas = this.estado.tallas.filter((e) => e !== t), n.querySelector(`.tallas [data-talla="${t}"]`)?.setAttribute("aria-pressed", "false"), this.pintarProductos());
	}
	necesitaTalla(e) {
		return e.tallas.length ? !e.tallas.includes(this.estado.tallaElegida[e.id]) : !1;
	}
	elegirTalla(e, t) {
		this.estado.tallaElegida[e.id] === t ? delete this.estado.tallaElegida[e.id] : this.estado.tallaElegida[e.id] = t;
		let n = this.estado.tallaElegida[e.id], r = this.shadowRoot;
		r.querySelectorAll(`[data-accion="talla"][data-id="${e.id}"]`).forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.talla === n))), r.querySelectorAll(`[data-producto="${e.id}"]`).forEach((e) => this.ocultarErrorTalla(e));
	}
	mostrarErrorTalla(e) {
		e.classList.add("falta-talla");
		let t = e.querySelector(".error-talla");
		t.textContent = this.texto("seleccionaTalla"), t.hidden = !1, e.querySelector("[data-accion=\"talla\"]")?.focus();
	}
	ocultarErrorTalla(e) {
		e.classList.remove("falta-talla");
		let t = e.querySelector(".error-talla");
		t.textContent = "", t.hidden = !0;
	}
	anadirAlCarrito(e) {
		let t = {
			productoId: e.id,
			nombre: e.nombre,
			precio: this.precioProducto(e, "EUR"),
			cantidad: 1
		};
		if (this.estado.carritoV2Recibido || !this.estado.carritoV1Recibido) {
			let n = {
				...t,
				precio: this.precioProducto(e, this.estado.moneda),
				moneda: this.estado.moneda
			};
			console.info("[evento ucjc]", c, n), p(c, n);
		} else console.info("[evento ucjc]", s, t), p(s, t);
		let n = this.estado.tallaElegida[e.id];
		this.mostrarAviso(`${this.texto("avisoAnadido")} ${this.nombreProducto(e)}${n ? ` (${this.texto("tamanio")} ${n})` : ""}, ${this.formatearPrecio(this.precioProducto(e))}`, "anadido");
	}
	mostrarAviso(e, t) {
		let n = this.shadowRoot.querySelector(".aviso");
		n.textContent = e, n.className = `aviso ${t} visible`, P(n), clearTimeout(this.temporizadorAviso), this.temporizadorAviso = setTimeout(() => n.classList.remove("visible"), k);
	}
	leerUrl() {
		let n;
		try {
			n = new URLSearchParams(window.location.search);
		} catch {
			return;
		}
		let r = this.estado, i = n.get("desc_moneda");
		i && D[i] && (r.moneda = i), r.precioMax = D[r.moneda];
		let a = Number(n.get("desc_pmax"));
		n.has("desc_pmax") && Number.isFinite(a) && (r.precioMax = Math.min(D[r.moneda], Math.max(0, a)));
		let o = n.get("desc_cat");
		o && e.some((e) => e.id === o) && (r.categoria = o), r.busquedaTexto = (n.get("desc_q") || "").trim(), r.busqueda = j(r.busquedaTexto), r.tallas = (n.get("desc_tallas") || "").split(",").filter((e) => t.includes(e));
		let s = n.get("desc_orden");
		A.includes(s) && (r.orden = s), r.campanaActiva = n.get("desc_bf") === "1", r.soloOfertas = r.campanaActiva && n.get("desc_ofertas") === "1";
	}
	aplicarEstadoAControles() {
		this.setAttribute("data-densidad", this.estado.densidad);
		let e = this.shadowRoot, t = this.estado;
		e.querySelector("input[name=\"q\"]").value = t.busquedaTexto, e.querySelectorAll(".navegacion [data-categoria]").forEach((e) => e.setAttribute("aria-current", String(!t.soloFavoritos && e.dataset.categoria === t.categoria))), e.querySelector(".tab-favoritos").setAttribute("aria-current", String(t.soloFavoritos)), e.querySelector(".btn-bf").setAttribute("aria-pressed", String(t.campanaActiva)), e.querySelector(".banner-bf").hidden = !t.campanaActiva, e.querySelector(".tab-ofertas").hidden = !t.campanaActiva, e.querySelector(".tab-ofertas").setAttribute("aria-pressed", String(t.soloOfertas));
		let n = e.querySelector(".btn-ver-ofertas");
		n.setAttribute("aria-pressed", String(t.soloOfertas)), n.textContent = t.soloOfertas ? this.texto("verTodo") : this.texto("verOfertas"), e.querySelectorAll(".selector-moneda button").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.moneda === t.moneda)));
		let r = e.querySelector("input[name=\"precio\"]");
		r.max = D[t.moneda], r.value = t.precioMax, e.querySelector(".valor-precio").textContent = this.formatearPrecio(t.precioMax), e.querySelectorAll(".tallas button").forEach((e) => e.setAttribute("aria-pressed", String(t.tallas.includes(e.dataset.talla)))), e.querySelector("select[name=\"orden\"]").value = t.orden;
	}
};
customElements.get("ucjc-descubrimiento") || customElements.define("ucjc-descubrimiento", R);
var z = {
	nombre: "descubrimiento",
	version: "0.2.3"
};
export { s as EVENTO_ANADIR_AL_CARRITO, c as EVENTO_ANADIR_AL_CARRITO_V2, u as EVENTO_CAMPANA_CAMBIADA, g as EVENTO_CARRITO_CAMBIADO, _ as EVENTO_CARRITO_CAMBIADO_V2, y as EVENTO_CHECKOUT_INICIADO, b as EVENTO_LISTA_PEDIDOS_CAMBIADA, x as EVENTO_LISTA_PEDIDOS_CAMBIADA_V2, d as EVENTO_MONEDA_CAMBIADA, v as EVENTO_PREFERENCIAS_CAMBIADAS, h as EVENTO_SELECCION_CAMBIADA, l as EVENTO_SESION_CAMBIADA, z as default };
