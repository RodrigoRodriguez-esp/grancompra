// El carrito se guarda en el navegador (localStorage), no en la API.

const CLAVE = "carrito_supermercado";

function leer() {
    try {
        return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch {
        return [];
    }
}

function guardar(items) {
    localStorage.setItem(CLAVE, JSON.stringify(items));
}

export function obtenerCarrito() {
    return leer();
}

// Devuelve true si se pudo agregar, false si ya no hay stock
export function agregarAlCarrito(producto) {
    const items = leer();

    const existente = items.find(
        item => String(item.id) === String(producto.id)
    );

    if (existente) {
        if (existente.cantidad >= producto.stock) {
            return false;
        }

        existente.cantidad++;
        existente.stock = producto.stock;
        existente.precio = producto.precioFinal;

    } else {
        if (producto.stock <= 0) {
            return false;
        }

        items.push({
            id: producto.id,
            codigo: producto.codigo,
            nombre: producto.nombre,
            categoria: producto.categoria,
            imagen: producto.imagen,
            precio: producto.precioFinal,
            stock: producto.stock,
            cantidad: 1
        });
    }

    guardar(items);
    return true;
}

// cambio = +1 o -1. Devuelve true si se pudo cambiar
export function cambiarCantidad(id, cambio) {
    const items = leer();

    const item = items.find(
        item => String(item.id) === String(id)
    );

    if (!item) {
        return false;
    }

    const nueva = item.cantidad + cambio;

    if (nueva < 1 || nueva > item.stock) {
        return false;
    }

    item.cantidad = nueva;
    guardar(items);
    return true;
}

export function quitarDelCarrito(id) {
    guardar(
        leer().filter(
            item => String(item.id) !== String(id)
        )
    );
}

export function vaciarCarrito() {
    guardar([]);
}

export function cantidadTotal() {
    return leer().reduce(
        (total, item) => total + item.cantidad,
        0
    );
}

export function totalCarrito() {
    return leer().reduce(
        (total, item) => total + item.precio * item.cantidad,
        0
    );
}
