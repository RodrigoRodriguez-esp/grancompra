import { iconoDe } from "../models/categorias.js";

const lista = document.querySelector("#listaCarrito");
const vacio = document.querySelector("#carritoVacio");
const contenido = document.querySelector("#carritoContenido");
const exitosa = document.querySelector("#compraExitosa");
const resumenItems = document.querySelector("#resumenItems");
const resumenTotal = document.querySelector("#resumenTotal");
const mensajeCompra = document.querySelector("#mensajeCompra");

export function mostrarCarrito(items, total, cantidad) {

    exitosa.classList.add("hidden");

    if (items.length === 0) {
        contenido.classList.add("hidden");
        vacio.classList.remove("hidden");
        return;
    }

    vacio.classList.add("hidden");
    contenido.classList.remove("hidden");

    lista.innerHTML = items.map(item => `
        <div class="cart-item">

            <img
                class="cart-image"
                src="${item.imagen}"
                alt="${item.nombre}"
                onerror="this.src='https://placehold.co/80x80?text=Sin+imagen'"
            >

            <div class="cart-info">
                <strong>${item.nombre}</strong>
                <span class="product-code">
                    ${iconoDe(item.categoria)} ${item.categoria} · ${item.codigo}
                </span>
                <span>S/ ${item.precio.toFixed(2)} c/u</span>
            </div>

            <div class="qty">
                <button class="btn btn-secondary" data-action="menos" data-id="${item.id}">−</button>
                <strong>${item.cantidad}</strong>
                <button class="btn btn-secondary" data-action="mas" data-id="${item.id}">+</button>
            </div>

            <strong class="cart-subtotal">
                S/ ${(item.precio * item.cantidad).toFixed(2)}
            </strong>

            <button class="btn btn-delete" data-action="quitar" data-id="${item.id}">
                Quitar
            </button>

        </div>
    `).join("");

    resumenItems.textContent = cantidad;
    resumenTotal.textContent = `S/ ${total.toFixed(2)}`;
}

export function mostrarCompraExitosa(total, numeroPedido) {

    contenido.classList.add("hidden");
    vacio.classList.add("hidden");

    mensajeCompra.textContent =
        `Pedido #${numeroPedido} por un total de S/ ${total.toFixed(2)}.`;

    exitosa.classList.remove("hidden");
}
