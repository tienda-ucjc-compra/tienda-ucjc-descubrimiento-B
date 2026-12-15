
 // Estilos del componente. Van dentro del Shadow DOM, así no chocan con los de otros equipos.
export const ESTILOS = `
  /* Contrato ucjc-presentacion-campus@1: color, tipografía y radios salen de las variables --ucjc-* del shell.
     Los colores escritos a mano solo aparecen como valor de reserva (los mismos que comun/campus.css),
     para que la demo del repo, fuera de la tienda, se vea igual. */
  :host {
    display: block;
    font-family: var(--ucjc-font-sans, "Segoe UI", sans-serif);
    color: var(--ucjc-ink, #1a242c);
  }

  * { box-sizing: border-box; }

  /* Los controles no heredan la fuente por defecto: así usan también la del campus */
  button, input, select { font: inherit; }

  h3, h4 { font-family: var(--ucjc-font-display, Georgia, serif); }

  /* ---------- Barra superior: usuario | buscador | carrito ---------- */
  .barra-superior {
    display: grid;
    grid-template-columns: 160px 1fr 160px;
    align-items: center;
    gap: var(--ucjc-space, 0.75rem);
    padding: var(--ucjc-space, 0.75rem);
    background: var(--ucjc-brand, #0b3d4a);
  }
  .lateral { display: flex; align-items: center; min-height: 2.5rem; }
  .lateral-izq { justify-content: flex-start; }
  .lateral-der { justify-content: flex-end; }
  .hueco {
    padding: .5rem .9rem;
    border: 1px dashed var(--ucjc-panel, #fbfcfb);
    border-radius: var(--ucjc-radius, 6px);
    color: var(--ucjc-panel, #fbfcfb);
    font-size: .9rem;
  }
  .barra-busqueda {
    display: flex;
    gap: .5rem;
    max-width: 640px;
    width: 100%;
    margin: 0 auto;
  }
  .barra-busqueda input {
    flex: 1;
    padding: .6rem .8rem;
    border: none;
    border-radius: var(--ucjc-radius, 6px);
    font-size: 1rem;
  }
  .barra-busqueda button {
    padding: .6rem 1rem;
    border: none;
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-brand-bright, #146b7a);
    color: var(--ucjc-panel, #fbfcfb);
    font-weight: 600;
    cursor: pointer;
  }

  .subbarra {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: .5rem 1rem;
    padding: .6rem 1rem;
    background: var(--ucjc-fog, #f3f6f4);
    border-bottom: 1px solid var(--ucjc-edge, #d9e1dd);
  }
  .estado-sesion { font-size: .9rem; color: var(--ucjc-muted, #5a6a76); }
  .controles-subbarra { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem 1rem; }

  /* ---------- Black Friday ---------- */
  .btn-bf {
    padding: .7rem 1.15rem;
    border: 2px solid var(--ucjc-edge, #d9e1dd);
    border-radius: var(--ucjc-radius, 6px);
    background: linear-gradient(120deg, var(--ucjc-ink, #1a242c) 0%, var(--ucjc-brand, #0b3d4a) 55%, var(--ucjc-brand-bright, #146b7a) 100%);
    color: var(--ucjc-panel, #fbfcfb);
    font-weight: 800;
    font-size: .95rem;
    letter-spacing: .5px;
    cursor: pointer;
    box-shadow: 0 4px 12px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 30%, transparent);
    transition: transform .2s, box-shadow .2s;
  }
  .btn-bf::before {
    content: "⚡ ";
    color: var(--ucjc-panel, #fbfcfb);
  }
  .btn-bf:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 40%, transparent);
  }
  .btn-bf[aria-pressed="true"] {
    border-color: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-panel, #fbfcfb);
    box-shadow: 0 0 0 2px var(--ucjc-brand-bright, #146b7a);
  }

  .banner-bf {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin: .75rem 1rem;
    padding: 1.5rem;
    border-radius: calc(var(--ucjc-radius, 6px) * 2);
    background: linear-gradient(120deg, var(--ucjc-ink, #1a242c) 0%, var(--ucjc-brand, #0b3d4a) 55%, var(--ucjc-brand-bright, #146b7a) 100%);
    color: var(--ucjc-panel, #fbfcfb);
    box-shadow: 0 5px 18px color-mix(in srgb, var(--ucjc-brand, #0b3d4a) 25%, transparent);
  }
  .banner-bf[hidden], .tab-ofertas[hidden] { display: none; }
  .banner-bf p {
    margin: 0;
    color: var(--ucjc-mist, #e6ece8);
    font-weight: 600;
  }
  .btn-ver-ofertas {
    padding: .75rem 1.25rem;
    border: none;
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-brand, #0b3d4a);
    font-weight: 800;
    cursor: pointer;
    transition: background .2s, transform .2s;
  }
  .btn-ver-ofertas:hover {
    background: var(--ucjc-mist, #e6ece8);
    transform: translateY(-2px);
  }
  .btn-ver-ofertas[aria-pressed="true"] {
    background: var(--ucjc-mist, #e6ece8);
    color: var(--ucjc-ink, #1a242c);
  }

  .tab-ofertas {
    font-weight: 700;
    color: var(--ucjc-warn, #8a3a3a);
  }
  .tab-ofertas[aria-pressed="true"] { border-bottom-color: var(--ucjc-warn, #8a3a3a); }

  .imagen { position: relative; }
  .insignia-oferta {
    position: absolute;
    top: .5rem;
    left: .5rem;
    padding: .2rem .5rem;
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-warn, #8a3a3a);
    color: var(--ucjc-panel, #fbfcfb);
    font-size: .8rem;
    font-weight: 700;
  }
  .precio-antes { color: var(--ucjc-muted, #5a6a76); font-weight: 400; font-size: .9em; }
  .precio-oferta { color: var(--ucjc-warn, #8a3a3a); }
  .solo-lector {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  .selector-moneda { display:flex; align-items:center; gap:.5rem; }
  .selector-moneda button { padding:.5rem .85rem; border:1px solid var(--ucjc-brand, #0b3d4a); border-radius: var(--ucjc-radius, 6px); background:var(--ucjc-panel, #fbfcfb); color:var(--ucjc-brand, #0b3d4a); cursor:pointer; font-weight:600; }
  .selector-moneda button[aria-pressed="true"] { background:var(--ucjc-brand, #0b3d4a); color:var(--ucjc-panel, #fbfcfb); }

  /* ---------- Navegación por categorías ---------- */
  .navegacion {
    display: flex;
    gap: .25rem;
    overflow-x: auto;
    padding: 0 1rem;
    background: var(--ucjc-panel, #fbfcfb);
    border-bottom: 1px solid var(--ucjc-edge, #d9e1dd);
  }
  .navegacion button {
    padding: .8rem 1rem;
    border: none;
    border-bottom: 3px solid transparent;
    background: none;
    font-size: .95rem;
    cursor: pointer;
    white-space: nowrap;
  }
  .navegacion button[aria-current="true"] {
    border-bottom-color: var(--ucjc-brand-bright, #146b7a);
    color: var(--ucjc-brand, #0b3d4a);
    font-weight: 600;
  }

  /* ---------- Cuerpo: filtros + productos ---------- */
  .cuerpo {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: var(--ucjc-space-lg, 1.25rem);
    padding: var(--ucjc-space, 0.75rem);
  }

  .filtros {
    display: flex;
    flex-direction: column;
    gap: var(--ucjc-space-lg, 1.25rem);
  }
  .filtros h3 {
    margin: 0 0 .5rem;
    font-size: .9rem;
    text-transform: uppercase;
    color: var(--ucjc-muted, #5a6a76);
  }
  .filtros label { display: block; margin: .25rem 0; cursor: pointer; }
  .filtros select, .filtros input[type="range"] { width: 100%; }
  .filtros input[type="range"] { accent-color: var(--ucjc-brand, #0b3d4a); }
  .tallas { display: flex; flex-wrap: wrap; gap: .35rem; }
  .tallas button {
    min-width: 2.5rem;
    padding: .35rem;
    border: 1px solid var(--ucjc-edge, #d9e1dd);
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-panel, #fbfcfb);
    cursor: pointer;
  }
  .tallas button[aria-pressed="true"] {
    background: var(--ucjc-brand, #0b3d4a);
    border-color: var(--ucjc-brand, #0b3d4a);
    color: var(--ucjc-panel, #fbfcfb);
  }
  .limpiar {
    padding: .5rem;
    border: 1px solid var(--ucjc-edge, #d9e1dd);
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-panel, #fbfcfb);
    cursor: pointer;
  }

  .cabecera-resultados {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  .cabecera-resultados p { margin: 0; color: var(--ucjc-muted, #5a6a76); }

  .rejilla {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: var(--ucjc-space, 0.75rem);
  }
  .tarjeta {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--ucjc-edge, #d9e1dd);
    border-radius: var(--ucjc-radius, 6px);
    overflow: hidden;
    background: var(--ucjc-panel, #fbfcfb);
  }
  .imagen {
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    background: var(--ucjc-mist, #e6ece8);
    color: var(--ucjc-muted, #5a6a76);
    overflow: hidden;
  }
  .imagen svg { width: 42%; height: auto; }
  .imagen img { width: 100%; height: 100%; object-fit: cover; }
  .modal-imagen { aspect-ratio: auto; height: 150px; border-radius: var(--ucjc-radius, 6px); }
  .modal-imagen svg { width: auto; height: 60%; }
  .tarjeta .info { padding: var(--ucjc-space, 0.75rem); display: flex; flex-direction: column; gap: .4rem; flex: 1; }
  .tarjeta h4 { margin: 0; font-size: 1rem; }
  .tarjeta .precio { font-weight: 700; color: var(--ucjc-brand, #0b3d4a); }
  .tarjeta .acciones { display: flex; gap: .4rem; margin-top: auto; }
  .tarjeta .acciones button {
    flex: 1;
    padding: .5rem;
    border-radius: var(--ucjc-radius, 6px);
    cursor: pointer;
    font-size: .85rem;
  }
  .btn-ver { border: 1px solid var(--ucjc-brand, #0b3d4a); background: var(--ucjc-panel, #fbfcfb); color: var(--ucjc-brand, #0b3d4a); }
  .btn-anadir { border: none; background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }

  /* ---------- Talla en la tarjeta ---------- */
  .selector-talla { display: flex; flex-wrap: wrap; gap: .3rem; }
  .selector-talla button {
    min-width: 2.2rem;
    padding: .3rem .4rem;
    border: 1px solid var(--ucjc-edge, #d9e1dd);
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-panel, #fbfcfb);
    font-size: .8rem;
    cursor: pointer;
  }
  .selector-talla button[aria-pressed="true"] {
    background: var(--ucjc-brand, #0b3d4a);
    border-color: var(--ucjc-brand, #0b3d4a);
    color: var(--ucjc-panel, #fbfcfb);
  }
  .error-talla {
    margin: 0;
    font-size: .85rem;
    font-weight: 600;
    color: var(--ucjc-warn, #8a3a3a);
  }
  .error-talla[hidden] { display: none; }
  .tarjeta.falta-talla { border-color: var(--ucjc-warn, #8a3a3a); }
  .tarjeta.falta-talla .selector-talla button { border-color: var(--ucjc-warn, #8a3a3a); }

  /* ---------- Filtros activos ---------- */
  .chips { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .75rem; }
  .chips[hidden], .nota-talla[hidden] { display: none; }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: .35rem;
    padding: .3rem .65rem;
    border: 1px solid var(--ucjc-brand-bright, #146b7a);
    border-radius: calc(var(--ucjc-radius, 6px) * 4);
    background: var(--ucjc-fog, #f3f6f4);
    color: var(--ucjc-brand, #0b3d4a);
    font-size: .85rem;
    cursor: pointer;
  }
  .chip:hover { background: var(--ucjc-mist, #e6ece8); }
  .nota-talla { margin: 0 0 .75rem; font-size: .85rem; color: var(--ucjc-muted, #5a6a76); }
  .btn-limpiar-vacio {
    margin-top: .5rem;
    padding: .5rem 1rem;
    border: 1px solid var(--ucjc-brand, #0b3d4a);
    border-radius: var(--ucjc-radius, 6px);
    background: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-brand, #0b3d4a);
    font-weight: 600;
    cursor: pointer;
  }
  .vacio { grid-column: 1 / -1; }
  .vacio p { margin: 0; }

  .vacio { padding: 2rem; text-align: center; color: var(--ucjc-muted, #5a6a76); }

  button:focus-visible, input:focus-visible, select:focus-visible {
    outline: 2px solid var(--ucjc-brand-bright, #146b7a);
    outline-offset: 2px;
  }

  /* ---------- Móvil: los filtros pasan arriba ---------- */
  .btn-filtros { display: none; }

  @media (max-width: 700px) {
    .cuerpo { grid-template-columns: 1fr; gap: 1rem; }
    .btn-filtros {
      display: block;
      padding: .6rem;
      border: 1px solid var(--ucjc-brand, #0b3d4a);
      border-radius: var(--ucjc-radius, 6px);
      background: var(--ucjc-panel, #fbfcfb);
      color: var(--ucjc-brand, #0b3d4a);
      font-weight: 600;
      cursor: pointer;
    }
    .btn-filtros[aria-expanded="true"] { background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }
    .filtros { display: none; }
    .filtros.abierto { display: flex; }
    .barra-superior { grid-template-columns: 1fr 1fr; }
    .barra-busqueda { grid-column: 1 / -1; grid-row: 2; }
  }

  /* ---------- Ventana Modal (Detalle de Producto) ---------- */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: color-mix(in srgb, var(--ucjc-ink, #1a242c) 50%, transparent); /* Fondo sombreado en segundo plano */
    display: grid;
    place-items: center;
    z-index: 1000;
  }

  .modal-contenido {
    background: var(--ucjc-panel, #fbfcfb);
    padding: var(--ucjc-space-lg, 1.25rem);
    border-radius: var(--ucjc-radius, 6px);
    max-width: 500px;
    width: 90%;
    box-shadow: 0 10px 25px color-mix(in srgb, var(--ucjc-ink, #1a242c) 20%, transparent);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .modal-contenido h3 {
    margin: 0;
    color: var(--ucjc-brand, #0b3d4a);
    font-size: 1.5rem;
  }

  .modal-contenido .precio {
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--ucjc-brand, #0b3d4a);
  }

  .modal-contenido { max-height: 90vh; overflow-y: auto; outline: none; }
  .modal-contenido p { margin: 0; }
  .modal-contenido .descripcion { color: var(--ucjc-muted, #5a6a76); line-height: 1.5; }
  .acciones-modal { display: flex; gap: .5rem; margin-top: .5rem; }
  .acciones-modal button {
    flex: 1;
    padding: .65rem;
    border-radius: var(--ucjc-radius, 6px);
    font-weight: 600;
    cursor: pointer;
  }
  .btn-anadir-modal { border: none; background: var(--ucjc-brand, #0b3d4a); color: var(--ucjc-panel, #fbfcfb); }
  .acciones-modal .btn-cerrar-modal {
    margin-top: 0;
    border: 1px solid var(--ucjc-brand, #0b3d4a);
    background: var(--ucjc-panel, #fbfcfb);
    color: var(--ucjc-brand, #0b3d4a);
  }

  .btn-cerrar-modal {
    margin-top: 1rem;
    padding: 0.6rem;
    background: var(--ucjc-brand, #0b3d4a);
    color: var(--ucjc-panel, #fbfcfb);
    border: none;
    border-radius: var(--ucjc-radius, 6px);
    cursor: pointer;
    font-weight: 600;
  }

`;
