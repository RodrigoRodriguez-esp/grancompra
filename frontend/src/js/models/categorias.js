export const ICONOS = {
    "Lácteos": "🥛",
    "Abarrotes": "🌾",
    "Frutas": "🍎",
    "Verduras": "🥦",
    "Carnes": "🍗",
    "Bebidas": "🥤",
    "Limpieza": "🧴"
};

export function iconoDe(categoria) {
    return ICONOS[categoria] || "🛒";
}
