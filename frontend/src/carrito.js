import {
    obtenerCarrito,
    cambiarCantidad,
    quitarDelCarrito,
    vaciarCarrito,
    cantidadTotal,
    totalCarrito
} from "./js/services/carritoService.js";

import { crearPedido } from "./js/services/pedidoService.js";
import { crearCliente } from "./js/services/clienteService.js";

import { mostrarNavbar, actualizarContador } from "./js/ui/navbarUI.js";
import { mostrarToast } from "./js/ui/toastUI.js";
import { mostrarCarrito, mostrarCompraExitosa } from "./js/ui/carritoUI.js";
 

const lista = document.querySelector("#listaCarrito");
const btnComprar = document.querySelector("#btnComprar");
const btnVaciar = document.querySelector("#btnVaciar");

function refrescar() {
    mostrarCarrito(
        obtenerCarrito(),
        totalCarrito(),
        cantidadTotal()
    );
    actualizarContador();
}

// ========== EVENTOS DEL CARRITO ==========
lista.addEventListener("click", event => {
    const boton = event.target.closest("button");
    if (!boton) return;

    const { action, id } = boton.dataset;

    if (action === "mas") {
        if (!cambiarCantidad(id, 1)) {
            mostrarToast("No hay más unidades disponibles.");
        }
    } else if (action === "menos") {
        cambiarCantidad(id, -1);
    } else if (action === "quitar") {
        quitarDelCarrito(id);
    }

    refrescar();
});

btnVaciar.addEventListener("click", () => {
    if (confirm("¿Deseas vaciar el carrito?")) {
        vaciarCarrito();
        refrescar();
    }
});

// ========== FINALIZAR COMPRA (AHORA CREA PEDIDO EN LA API) ==========
btnComprar.addEventListener("click", async () => {

    const items = obtenerCarrito();

    if (items.length === 0) {
        mostrarToast("Tu carrito está vacío.");
        return;
    }

    // Deshabilitar botón para evitar doble click
    btnComprar.disabled = true;
    btnComprar.textContent = "Procesando...";

    try {
        // 1. Crear un cliente "invitado" (en un caso real, pedirías sus datos en un formulario)
        const cliente = await crearCliente({
            nombre: "Cliente Web",
            dni: "00000000",
            email: "cliente@web.com",
            telefono: "999999999"
        });

        // 2. Calcular el total
        const total = totalCarrito();

        // 3. Construir el objeto Pedido
        const pedido = {
            clienteId: cliente.id,
            fecha: new Date().toISOString(),
            total: total,
            detalles: items.map(item => ({
                productoId: item.id,
                nombreProducto: item.nombre,
                cantidad: item.cantidad,
                precioUnitario: item.precioFinal
            }))
        };

        // 4. Enviar el pedido a la API
        const pedidoCreado = await crearPedido(pedido);

        // 5. Vaciar el carrito
        vaciarCarrito();
        actualizarContador();

        // 6. Mostrar pantalla de éxito con el ID real del pedido
        mostrarCompraExitosa(total, pedidoCreado.numero ?? pedidoCreado.id);

    } catch (error) {
        console.error("Error al procesar el pedido:", error);
        mostrarToast("Hubo un error al procesar tu compra. Intenta nuevamente.");
    } finally {
        // Restaurar botón
        btnComprar.disabled = false;
        btnComprar.textContent = "Finalizar compra";
    }
});

// ========== INICIO ==========
mostrarNavbar("carrito");
refrescar();