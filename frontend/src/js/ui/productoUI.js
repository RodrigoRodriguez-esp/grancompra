const tabla =
    document.querySelector(
        "#tablaProductos"
    );

const loader =
    document.querySelector(
        "#loader"
    );

const tablaContainer =
    document.querySelector(
        "#tablaContainer"
    );

const errorContainer =
    document.querySelector(
        "#errorContainer"
    );

const errorMessage =
    document.querySelector(
        "#errorMessage"
    );

const totalProductos =
    document.querySelector(
        "#totalProductos"
    );

const stockTotal =
    document.querySelector(
        "#stockTotal"
    );

const valorInventario =
    document.querySelector(
        "#valorInventario"
    );

const formTitle =
    document.querySelector(
        "#formTitle"
    );

const btnGuardar =
    document.querySelector(
        "#btnGuardar"
    );

const btnCancelar =
    document.querySelector(
        "#btnCancelar"
    );

const form =
    document.querySelector(
        "#formProducto"
    );

const ICONOS = {
    "Lácteos": "🥛",
    "Abarrotes": "🌾",
    "Frutas": "🍎",
    "Verduras": "🥦",
    "Carnes": "🍗",
    "Bebidas": "🥤",
    "Limpieza": "🧴"
};

const inputImagen =
    document.querySelector(
        "#imagen"
    );

const inputArchivo =
    document.querySelector(
        "#imagenArchivo"
    );

const vistaPrevia =
    document.querySelector(
        "#imagenPreview"
    );

function actualizarVistaPrevia() {

    const url =
        inputImagen.value.trim();

    if (!url) {

        vistaPrevia.classList.add(
            "hidden"
        );

        vistaPrevia.removeAttribute(
            "src"
        );

        return;
    }

    vistaPrevia.src = url;

    vistaPrevia.classList.remove(
        "hidden"
    );
}

function reducirImagen(
    archivo
) {

    return new Promise(
        (resolve, reject) => {

            const lector =
                new FileReader();

            lector.onerror = () =>
                reject(
                    new Error(
                        "No se pudo leer la imagen."
                    )
                );

            lector.onload = () => {

                const img =
                    new Image();

                img.onerror = () =>
                    reject(
                        new Error(
                            "El archivo no es una imagen válida."
                        )
                    );

                img.onload = () => {

                    const maximo = 300;

                    const escala =
                        Math.min(
                            1,
                            maximo /
                            Math.max(
                                img.width,
                                img.height
                            )
                        );

                    const canvas =
                        document.createElement(
                            "canvas"
                        );

                    canvas.width =
                        Math.round(
                            img.width * escala
                        );

                    canvas.height =
                        Math.round(
                            img.height * escala
                        );

                    const ctx =
                        canvas.getContext(
                            "2d"
                        );

                    ctx.fillStyle = "#ffffff";

                    ctx.fillRect(
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    );

                    ctx.drawImage(
                        img,
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    );

                    resolve(
                        canvas.toDataURL(
                            "image/jpeg",
                            0.8
                        )
                    );
                };

                img.src =
                    lector.result;
            };

            lector.readAsDataURL(
                archivo
            );
        }
    );
}

inputArchivo.addEventListener(
    "change",
    async () => {

        const archivo =
            inputArchivo.files[0];

        if (!archivo) {
            return;
        }

        try {

            inputImagen.value =
                await reducirImagen(
                    archivo
                );

            actualizarVistaPrevia();

        } catch (error) {

            mostrarToast(
                error.message
            );
        }
    }
);

inputImagen.addEventListener(
    "input",
    actualizarVistaPrevia
);

export function mostrarLoader() {

    loader.classList.remove(
        "hidden"
    );

    tablaContainer.classList.add(
        "hidden"
    );

    errorContainer.classList.add(
        "hidden"
    );
}

export function ocultarLoader() {

    loader.classList.add(
        "hidden"
    );
}

export function mostrarError(
    mensaje
) {

    ocultarLoader();

    tablaContainer.classList.add(
        "hidden"
    );

    errorContainer.classList.remove(
        "hidden"
    );

    errorMessage.textContent =
        mensaje;
}

export function mostrarTabla() {

    ocultarLoader();

    errorContainer.classList.add(
        "hidden"
    );

    tablaContainer.classList.remove(
        "hidden"
    );
}

export function mostrarProductos(
    productos
) {

    tabla.innerHTML = "";


    if (
        !productos ||
        productos.length === 0
    ) {

        tabla.innerHTML = `
            <tr>
                <td
                    colspan="8"
                    style="text-align:center;padding:40px"
                >
                    No existen productos.
                </td>
            </tr>
        `;

        actualizarEstadisticas(
            []
        );

        return;
    }


    productos.forEach(
        producto => {

            const fila =
                document.createElement(
                    "tr"
                );


            const stockClass =
                producto.tieneStockBajo
                    ? "stock-low"
                    : "stock-good";


            fila.innerHTML = `

                <td>
                    ${producto.id}
                </td>


                <td>

                    <div
                        class="product-cell"
                    >

                        <img
                            class="product-image"
                            src="${producto.imagen}"
                            alt="${producto.nombre}"
                            onerror="
                                this.src='https://placehold.co/80x100?text=Sin+imagen'
                            "
                        >

                        <div>

                            <div
                                class="product-name"
                            >
                                ${producto.nombre}
                            </div>

                            <div
                                class="product-code"
                            >
                                ${producto.codigo}
                            </div>

                        </div>

                    </div>

                </td>


                <td>
                    ${ICONOS[producto.categoria] || "🛒"}
                    ${producto.categoria}
                </td>


                <td>
                    ${producto.marca}
                </td>


                <td>
                    S/
                    ${producto.precio.toFixed(2)}
                </td>


                <td>

                    <span
                        class="${stockClass}"
                    >
                        ${producto.stock}
                    </span>

                </td>


                <td>

                    ${
                        producto.descuento > 0

                        ? `
                            <span class="discount">
                                -${producto.descuento}%
                            </span>
                        `

                        : "—"
                    }

                </td>


                <td>

                    <button
                        class="btn btn-view"
                        data-action="view"
                        data-id="${producto.id}"
                    >
                        Ver
                    </button>


                    <button
                        class="btn btn-edit"
                        data-action="edit"
                        data-id="${producto.id}"
                    >
                        Editar
                    </button>


                    <button
                        class="btn btn-delete"
                        data-action="delete"
                        data-id="${producto.id}"
                    >
                        Eliminar
                    </button>

                </td>

            `;


            tabla.appendChild(
                fila
            );

        }
    );


    actualizarEstadisticas(
        productos
    );
}

function actualizarEstadisticas(
    productos
) {

    const total =
        productos.length;


    const stock =
        productos.reduce(
            (
                acumulado,
                producto
            ) =>
                acumulado +
                producto.stock,
            0
        );


    const valor =
        productos.reduce(
            (
                acumulado,
                producto
            ) =>
                acumulado +
                (
                    producto.precio *
                    producto.stock
                ),
            0
        );


    totalProductos.textContent =
        total;


    stockTotal.textContent =
        stock;


    valorInventario.textContent =
        `S/ ${valor.toFixed(2)}`;
}

export function
obtenerDatosFormulario() {

    return {

        codigo:
            document
                .querySelector("#codigo")
                .value
                .trim(),

        nombre:
            document
                .querySelector("#nombre")
                .value
                .trim(),

        categoria:
            document
                .querySelector("#categoria")
                .value,

        precio:
            Number(
                document
                    .querySelector("#precio")
                    .value
            ),

        stock:
            Number(
                document
                    .querySelector("#stock")
                    .value
            ),

        marca:
            document
                .querySelector("#marca")
                .value
                .trim(),

        descuento:
            Number(
                document
                    .querySelector("#descuento")
                    .value
            ),

        imagen:
            document
                .querySelector("#imagen")
                .value
                .trim(),

        descripcion:
            document
                .querySelector("#descripcion")
                .value
                .trim()
    };
}

export function
cargarFormulario(
    producto
) {

    document
        .querySelector("#productoId")
        .value =
            producto.id;


    document
        .querySelector("#codigo")
        .value =
            producto.codigo;


    document
        .querySelector("#nombre")
        .value =
            producto.nombre;


    document
        .querySelector("#categoria")
        .value =
            producto.categoria;


    document
        .querySelector("#precio")
        .value =
            producto.precio;


    document
        .querySelector("#stock")
        .value =
            producto.stock;


    document
        .querySelector("#marca")
        .value =
            producto.marca;


    document
        .querySelector("#descuento")
        .value =
            producto.descuento;


    document
        .querySelector("#imagen")
        .value =
            producto.imagen;


    actualizarVistaPrevia();


    document
        .querySelector("#descripcion")
        .value =
            producto.descripcion;


    formTitle.textContent =
        "Editar producto";


    btnGuardar.textContent =
        "Actualizar producto";


    btnCancelar.classList.remove(
        "hidden"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

export function
limpiarFormulario() {

    form.reset();


    actualizarVistaPrevia();


    document
        .querySelector("#productoId")
        .value = "";


    document
        .querySelector("#descuento")
        .value = 0;


    formTitle.textContent =
        "Nuevo producto";


    btnGuardar.textContent =
        "Guardar producto";


    btnCancelar.classList.add(
        "hidden"
    );
}

export function
mostrarDetalle(
    producto
) {

    const modal =
        document.querySelector(
            "#modal"
        );

    const modalBody =
        document.querySelector(
            "#modalBody"
        );


    modalBody.innerHTML = `

        <img
            class="detail-image"
            src="${producto.imagen}"
            alt="${producto.nombre}"
            onerror="
                this.src='https://placehold.co/140x175?text=Sin+imagen'
            "
        >

        <h2>
            ${producto.nombre}
        </h2>

        <p>
            ${producto.descripcion}
        </p>


        <div
            class="detail-grid"
        >

            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Código
                </span>

                <span
                    class="detail-value"
                >
                    ${producto.codigo}
                </span>

            </div>


            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Categoría
                </span>

                <span
                    class="detail-value"
                >
                    ${producto.categoria}
                </span>

            </div>


            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Marca
                </span>

                <span
                    class="detail-value"
                >
                    ${producto.marca}
                </span>

            </div>


            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Stock
                </span>

                <span
                    class="detail-value"
                >
                    ${producto.stock}
                </span>

            </div>


            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Precio
                </span>

                <span
                    class="detail-value"
                >
                    S/ ${producto.precio.toFixed(2)}
                </span>

            </div>


            <div class="detail-item">

                <span
                    class="detail-label"
                >
                    Precio con descuento
                </span>

                <span
                    class="detail-value"
                >
                    S/ ${producto.precioFinal.toFixed(2)}
                </span>

            </div>

        </div>

    `;


    modal.classList.remove(
        "hidden"
    );
}

export function cerrarModal() {

    document
        .querySelector("#modal")
        .classList.add(
            "hidden"
        );
}

export function mostrarToast(
    mensaje
) {

    const toast =
        document.querySelector(
            "#toast"
        );


    toast.textContent =
        mensaje;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );
}