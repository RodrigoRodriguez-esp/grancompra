export function mostrarToast(mensaje) {

    const toast = document.querySelector("#toast");

    toast.textContent = mensaje;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}
