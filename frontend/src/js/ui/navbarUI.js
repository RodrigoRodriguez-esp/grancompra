import { cantidadTotal } from "../services/carritoService.js";

export function mostrarNavbar(paginaActiva) {

    const header = document.querySelector("#navbar");

    const activo = pagina =>
        pagina === paginaActiva ? "active" : "";

    header.className = "header";

    header.innerHTML = `
        <div class="container header-content">

            <a class="brand" href="index.html">

                <div class="brand-logo"><img src="/logo-mark.svg" alt="GranCompra" width="26" height="36"></div>

                <div>
                    <h1>GranCompra</h1>
                    <p>Todo para tu hogar</p>
                </div>

            </a>

            <nav class="nav">

                <a href="index.html" class="${activo("tienda")}">
                    Tienda
                </a>

                <a href="carrito.html" class="${activo("carrito")}">
                    Carrito
                    <span id="cartCount" class="cart-badge">0</span>
                </a>

                <a href="admin.html" class="${activo("admin")}">
                    Administrar
                </a>

            </nav>

        </div>
    `;

    actualizarContador();
}

export function actualizarContador() {

    const badge = document.querySelector("#cartCount");

    if (badge) {
        badge.textContent = cantidadTotal();
    }
}
