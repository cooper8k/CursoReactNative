// Capa de servicio: TODAS las llamadas HTTP a la API de usuarios viven aquí.
// Las pantallas no usan fetch directamente: llaman a estas funciones (pantalla ≈ Controller, esto ≈ cliente HTTP).
// Estas funciones NO tienen try/catch: lanzan el error y la pantalla decide qué mostrar.

const BASE_URL = 'https://jsonplaceholder.typicode.com'; // URL base: si cambia (por ej. a tu API Spring), se cambia SOLO aquí

// Forma de un usuario (export: para poder usarlo desde las pantallas)
export type Usuario = {
    id: number; // Lo asigna el servidor
    name: string; // Nombre
    email: string; // Correo
    phone: string; // Teléfono
    favorito?: boolean; // Opcional (?): la API no lo trae, lo agregamos nosotros con PATCH
};

// Usuario SIN id: lo que mandamos al crear (el id lo pone el servidor) ≈ DTO de creación en Spring
// Omit<Tipo, 'campo'> crea un tipo nuevo igual al original pero sin ese campo
export type NuevoUsuario = Omit<Usuario, 'id'>;

/**
 * GET /users: obtiene la lista de usuarios.
 */
export async function obtenerUsuarios(): Promise<Usuario[]> { // Promise<Usuario[]>: "cuando termine, devuelve Usuario[]"
    const respuesta = await fetch(`${BASE_URL}/users`); // Sin method → GET por defecto
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // fetch no falla con 404/500: lo lanzamos nosotros
    return respuesta.json(); // Texto JSON → objetos
}

/**
 * POST /users: crea un usuario nuevo. Devuelve el usuario creado (con su id).
 */
export async function crearUsuario(datos: NuevoUsuario): Promise<Usuario> {
    const respuesta = await fetch(`${BASE_URL}/users`, {
        method: 'POST', // Crear
        headers: { 'Content-Type': 'application/json' }, // "Te mando JSON" (sin esto Spring responde 415)
        body: JSON.stringify(datos), // Objeto → texto JSON
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json(); // El servidor devuelve lo creado
}

/**
 * PUT /users/{id}: reemplaza el usuario COMPLETO. Devuelve el usuario actualizado.
 */
export async function actualizarUsuario(usuario: Usuario): Promise<Usuario> {
    const respuesta = await fetch(`${BASE_URL}/users/${usuario.id}`, { // El id va en la URL
        method: 'PUT', // Reemplazar todo
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(usuario), // TODO el objeto (si falta un campo, una API real lo borraría)
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json();
}

/**
 * PATCH /users/{id}: cambia SOLO el campo favorito. Devuelve los campos actualizados.
 */
export async function marcarFavorito(id: number, favorito: boolean): Promise<Partial<Usuario>> { // Partial: todos los campos opcionales
    const respuesta = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'PATCH', // Modificar una parte
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ favorito }), // Solo lo que cambia ({ favorito } = { favorito: favorito })
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json();
}

/**
 * DELETE /users/{id}: elimina un usuario. No devuelve nada.
 */
export async function eliminarUsuario(id: number): Promise<void> { // void: no devuelve datos
    const respuesta = await fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' }); // Sin body: el id va en la URL
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
}
