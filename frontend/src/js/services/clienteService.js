import { get, post } from "../api/httpClient.js";

const ENDPOINT = "/clientes";

export async function listarClientes() {
    return await get(ENDPOINT);
}

export async function obtenerCliente(id) {
    return await get(`${ENDPOINT}/${id}`);
}

export async function crearCliente(cliente) {
    return await post(ENDPOINT, cliente);
}