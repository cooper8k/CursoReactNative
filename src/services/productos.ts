/**
 * Dirección del microservicio de productos.
 * Desde el celular, "localhost" es el propio celular: por eso se usa la IP de la PC en el WiFi.
 */
const BASE_URL = 'http://192.168.101.18:8080/api/productos'; // ⚠️ Si cambia la IP de la PC (otro WiFi), actualizar aquí

/** Un producto tal como lo devuelve la API */
export type Producto = {
    id: number;          // Lo genera la base de datos
    nombre: string;      // Ej: "Lapiz"
    descripcion: string; // Ej: "HB"
    precio: number;      // Ej: 1.5 (número, no texto)
};

/** Datos para crear o editar: todo menos el id (≈ un DTO de entrada) */
export type NuevoProducto = Omit<Producto, 'id'>;

/**
 * Trae todos los productos.
 * GET /api/productos
 */
export async function obtenerProductos(): Promise<Producto[]> {
    const respuesta = await fetch(BASE_URL); // Sin opciones = GET
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // fetch no lanza error con 404/500
    return respuesta.json(); // Convierte el JSON en un arreglo de Producto
}

/**
 * Crea un producto nuevo y devuelve el producto creado (ya con su id).
 * POST /api/productos
 */
export async function crearProducto(datos: NuevoProducto): Promise<Producto> {
    const respuesta = await fetch(BASE_URL, {
        method: 'POST',                                  // Crear
        headers: { 'Content-Type': 'application/json' }, // Igual que -H en tu curl
        body: JSON.stringify(datos),                     // Igual que -d en tu curl
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // Ej: 400 si faltan datos
    return respuesta.json(); // El producto con el id que le asignó la base de datos
}

/**
 * Reemplaza los datos de un producto existente.
 * PUT /api/productos/{id}
 */
export async function actualizarProducto(id: number, datos: NuevoProducto): Promise<Producto> {
    const respuesta = await fetch(`${BASE_URL}/${id}`, { // El id va en la URL
        method: 'PUT', // Reemplazar
        headers: { 'Content-Type': 'application/json' }, // Avisa que el body es JSON
        body: JSON.stringify(datos), // En el body van los datos SIN id, igual que tu curl
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // Ej: 404 si el id no existe
    return respuesta.json(); // El producto ya actualizado
}

/**
 * Borra un producto por su id.
 * DELETE /api/productos/{id}
 * Si el servidor responde con error (ej: 404 si no existe), lanza una excepción.
 */
export async function eliminarProducto(id: number): Promise<void> { // Promise<void>: termina sin devolver datos (≈ un método void en Java)
    // El id va en la URL (≈ @PathVariable en Spring): .../api/productos/5
    const respuesta = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE', // Borrar (igual que -X DELETE en tu curl)
        // Sin headers ni body: para borrar basta con el id de la URL
    });
    // fetch no lanza error con 404/500: hay que revisarlo a mano
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    // No hacemos respuesta.json(): un DELETE suele responder vacío (204 No Content)
    // y leer un body vacío daría error
}