import { get, post } from "../api/httpClient.js";

const ENDPOINT = "/pedidos";

export async function listarPedidos() {
    return await get(ENDPOINT);
}

export async function obtenerPedido(id) {
    return await get(`${ENDPOINT}/${id}`);
}

export async function crearPedido(pedido) {
    return await post(ENDPOINT, pedido);
}