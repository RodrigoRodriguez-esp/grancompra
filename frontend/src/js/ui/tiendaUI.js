import { iconoDe } from "../models/categorias.js";

const grid = document.querySelector("#gridProductos");
const loader = document.querySelector("#loader");
const errorContainer = document.querySelector("#errorContainer");
const errorMessage = document.querySelector("#errorMessage");
const filtros = document.querySelector("#filtrosCategorias");

export function mostrarLoader() {
    loader.classList.remove("hidden");
    grid.classList.add("hidden");
    errorContainer.classList.add("hidden");
}

export function mostrarError(mensaje) {
    loader.classList.add("hidden");
    grid.classList.add("hidden");
    errorContainer.classList.remove("hidden");
    errorMessage.textContent = mensaje;
}

export function mostrarCatalogo() {
    loader.classList.add("hidden");
    errorContainer.classList.add("hidden");
    grid.classList.remove("hidden");
}

export function mostrarCategorias(categorias, activa) {
    const todas = ["Todas", ...categorias];

    filtros.innerHTML = todas.map(categoria => `
        <button
            class="chip ${categoria === activa ? "active" : ""}"
            data-categoria="${categoria}"
        >
            ${categoria === "Todas" ? "🛒" : iconoDe(categoria)}
            ${categoria}
        </button>
    `).join("");
}

export function mostrarProductos(productos) {

    if (productos.length === 0) {
        grid.innerHTML = `
            <p class="empty">
                No encontramos productos con ese criterio.
            </p>
        `;
        return;
    }

    grid.innerHTML = productos.map(producto => {

        const agotado = producto.stock <= 0;

        const estado = agotado
            ? "Agotado"
            : producto.tieneStockBajo
                ? `¡Últimas ${producto.stock} unidades!`
                : "Disponible";

        const claseEstado = agotado
            ? "stock-out"
            : producto.tieneStockBajo
                ? "stock-low"
                : "stock-good";

        const precio = producto.descuento > 0
            ? `
                <span class="price-old">
                    S/ ${producto.precio.toFixed(2)}
                </span>
                <span class="price-now">
                    S/ ${producto.precioFinal.toFixed(2)}
                </span>
            `
            : `
                <span class="price-now">
                    S/ ${producto.precio.toFixed(2)}
                </span>
            `;

        return `
            <article class="product-card">

                ${producto.descuento > 0
                    ? `<span class="card-discount">-${producto.descuento}%</span>`
                    : ""}

            <div class="card-image-wrapper">
                <img
                    class="card-image"
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    onerror="this.src='https://placehold.co/300x200?text=Sin+imagen'"
                >
                ${agotado ? `<div class="card-agotado">AGOTADO</div>` : ""}
                </div>
                <div class="card-body">

                    <span class="card-category">
                        ${iconoDe(producto.categoria)} ${producto.categoria}
                    </span>

                    <h3>${producto.nombre}</h3>

                    <p class="card-brand">${producto.marca}</p>

                    <div class="card-price">
                        ${precio}
                    </div>

                    <span class="${claseEstado}">
                        ${estado}
                    </span>

                    <div class="card-actions">
                        <button
                            class="btn btn-secondary btn-detail"
                            data-action="detail"
                            data-id="${producto.id}"
                        >
                            👁️ Ver detalle
                        </button>

                        <button
                            class="btn btn-primary btn-add"
                            data-action="add"
                            data-id="${producto.id}"
                            ${agotado ? "disabled" : ""}
                        >
                            🛒 Agregar
                        </button>
                    </div>

                </div>

            </article>
        `;
    }).join("");
}