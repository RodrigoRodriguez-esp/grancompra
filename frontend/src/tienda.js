import { listarProductos } from "./js/services/productoService.js";
import { listarCategorias } from "./js/services/categoriaService.js";
import { listarPromociones } from "./js/services/promocionService.js";
import {
    mostrarLoader,
    mostrarError,
    mostrarCatalogo,
    mostrarCategorias,
    mostrarProductos
} from "./js/ui/tiendaUI.js";
import { agregarAlCarrito } from "./js/services/carritoService.js";
import { mostrarToast } from "./js/ui/toastUI.js";
import { mostrarNavbar, actualizarContador } from "./js/ui/navbarUI.js";

// Estado global
let productosGlobal = [];
let categoriaActiva = "Todas";
let textoBusqueda = "";

// Elementos
const inputBuscar = document.querySelector("#buscar");
const grid = document.querySelector("#gridProductos");
const filtros = document.querySelector("#filtrosCategorias");
const promosContainer = document.querySelector("#promocionesContainer");
const btnReintentar = document.querySelector("#btnReintentar");

// Modal de detalle
const modalDetalle = document.querySelector("#modalDetalle");
const modalDetalleBody = document.querySelector("#modalDetalleBody");
const btnCerrarDetalle = document.querySelector("#btnCerrarDetalle");

// ========== INICIALIZACIÓN ==========
async function init() {
    mostrarLoader();
    try {
        const [productos, categorias, promociones] = await Promise.all([
            listarProductos(),
            listarCategorias(),
            listarPromociones()
        ]);

        productosGlobal = productos;

        const nombresCategorias = categorias.map(c => c.nombre);
        mostrarCategorias(nombresCategorias, categoriaActiva);

        mostrarPromociones(promociones);

        aplicarFiltros();

        mostrarCatalogo();

    } catch (error) {
        console.error("Error al cargar datos:", error);
        mostrarError("No se pudieron cargar los productos. Verifica tu conexión.");
    }
}

// ========== PROMOCIONES ==========
function mostrarPromociones(promociones) {
    if (!promociones || promociones.length === 0) {
        promosContainer.innerHTML = "";
        return;
    }

    const emojiDe = (titulo) => {
        const t = titulo.toLowerCase();
        if (t.includes("pollo") || t.includes("carne")) return "🍗";
        if (t.includes("lácteo") || t.includes("leche") || t.includes("yogurt")) return "🥛";
        if (t.includes("fruta") || t.includes("verdura")) return "🍎";
        if (t.includes("bebida") || t.includes("gaseosa")) return "🥤";
        if (t.includes("limpieza") || t.includes("detergente")) return "🧴";
        if (t.includes("abarrote") || t.includes("arroz")) return "🌾";
        return "🔥";
    };

    promosContainer.innerHTML = `
        <div class="promos-header">
            <h3>🔥 Promociones activas</h3>
            <p>Aprovecha estos descuentos por tiempo limitado</p>
        </div>

        <div class="promos-grid">
            ${promociones.map(p => `
                <article class="promo-card">
                    <div class="promo-icon">
                        ${emojiDe(p.titulo)}
                    </div>

                    <div class="promo-info">
                        <span class="promo-badge">
                            -${p.descuentoPorcentaje}% OFF
                        </span>
                        <h4>${p.titulo}</h4>
                        <p>${p.descripcion}</p>
                        <small>
                            📅 Válido hasta: 
                            ${new Date(p.fechaFin).toLocaleDateString("es-PE", {
                                day: "2-digit",
                                month: "long"
                            })}
                        </small>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

// ========== FILTROS ==========
function aplicarFiltros() {
    let filtrados = [...productosGlobal];

    if (categoriaActiva !== "Todas") {
        filtrados = filtrados.filter(p => p.categoria === categoriaActiva);
    }

    if (textoBusqueda.trim() !== "") {
        const q = textoBusqueda.toLowerCase();
        filtrados = filtrados.filter(p =>
            p.nombre.toLowerCase().includes(q) ||
            p.marca.toLowerCase().includes(q)
        );
    }

    if (filtrados.length === 0) {
        grid.innerHTML = `<p class="empty">No se encontraron productos con ese criterio.</p>`;
    } else {
        mostrarProductos(filtrados);
    }
}

// ========== MODAL DE DETALLE ==========
function mostrarDetalleProducto(producto) {
    const precioOriginal = producto.precio.toFixed(2);
    const precioFinal = producto.precioFinal.toFixed(2);
    const tieneDescuento = producto.descuento > 0;

    modalDetalleBody.innerHTML = `
        <div class="detail-layout">
            <div class="detail-image-container">
                <img
                    class="detail-image"
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    onerror="this.src='https://placehold.co/300x400?text=Sin+imagen'"
                >
                ${tieneDescuento ? `<span class="detail-discount">-${producto.descuento}%</span>` : ""}
            </div>

            <div class="detail-info">
                <span class="detail-category">${producto.categoria}</span>
                <h2>${producto.nombre}</h2>
                <p class="detail-brand">Marca: <strong>${producto.marca}</strong></p>
                <p class="detail-description">${producto.descripcion}</p>

                <div class="detail-price-box">
                    ${tieneDescuento ? `<span class="price-old">S/ ${precioOriginal}</span>` : ""}
                    <span class="price-now">S/ ${precioFinal}</span>
                </div>

                <div class="detail-meta">
                    <div>
                        <span>Código</span>
                        <strong>${producto.codigo}</strong>
                    </div>
                    <div>
                        <span>Stock</span>
                        <strong>${producto.stock} unidades</strong>
                    </div>
                </div>

                <button
                    class="btn btn-primary btn-add-modal"
                    data-id="${producto.id}"
                    ${producto.stock <= 0 ? "disabled" : ""}
                >
                    🛒 Agregar al carrito
                </button>
            </div>
        </div>
    `;

    modalDetalle.classList.remove("hidden");
}

// ========== EVENTOS ==========
inputBuscar.addEventListener("input", (e) => {
    textoBusqueda = e.target.value;
    aplicarFiltros();
});

filtros.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;

    categoriaActiva = btn.dataset.categoria;

    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");

    aplicarFiltros();
});

// Click en botones de cada tarjeta
grid.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn || btn.disabled) return;

    const id = btn.dataset.id;
    const producto = productosGlobal.find(p => String(p.id) === id);
    if (!producto) return;

    const accion = btn.dataset.action;

    if (accion === "add") {
        agregarAlCarrito(producto);
        mostrarToast(`✅ ${producto.nombre} agregado al carrito`);
        actualizarContador();
    } else if (accion === "detail") {
        mostrarDetalleProducto(producto);
    }
});

// Cerrar modal
btnCerrarDetalle.addEventListener("click", () => {
    modalDetalle.classList.add("hidden");
});

modalDetalle.addEventListener("click", (e) => {
    if (e.target === modalDetalle) {
        modalDetalle.classList.add("hidden");
    }
});

// Agregar al carrito desde el modal
modalDetalleBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-add-modal");
    if (!btn || btn.disabled) return;

    const id = btn.dataset.id;
    const producto = productosGlobal.find(p => String(p.id) === id);
    if (producto) {
        agregarAlCarrito(producto);
        mostrarToast(`✅ ${producto.nombre} agregado al carrito`);
        actualizarContador();
        modalDetalle.classList.add("hidden");
    }
});

btnReintentar.addEventListener("click", init);

// ========== INICIO ==========
mostrarNavbar("tienda");
init();