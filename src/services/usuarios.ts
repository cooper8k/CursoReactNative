// Capa de servicio: TODAS las llamadas HTTP a la API de usuarios viven aquí.
// Las pantallas no usan fetch directamente: llaman a estas funciones (pantalla ≈ Controller, esto ≈ cliente HTTP).
const BASE_URL = 'https://jsonplaceholder.typicode.com';



// Forma de un usuario (export: para poder usarlo desde las pantallas)
export type Usuario = {
    id: number; // Lo asigna el servidor
    name: string; // Nombre
    email: string; // Correo
    phone: string; // Teléfono
    favorito?: boolean; // Opcional (?): la API no lo trae, lo agregamos nosotros con PATCH (bonus)

};



// Usuario SIN id: lo que mandamos al crear (el id lo pone el servidor)
// Omit<Tipo, 'campo'> crea un tipo nuevo igual al original pero sin ese campo
export type NuevoUsuario = Omit<Usuario, 'id'>;


// metodo GET
export async function obtenerUsuarios(): Promise<Usuario[]> { // promise<usuario> cuando termine, deevuelve usuario[]
    const respuesta = await fetch(`${BASE_URL}/users`); // sin method -> es un get por defecto
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // 404/500 -> error
    return respuesta.json(); // texto json -> objetos
}


// post crear un nuevo usuasrio , devuelve el usuario creado (con su id),
export async function crearUsuario(datos: NuevoUsuario): Promise<Usuario> {
    const respuesta = await fetch(`${BASE_URL}/users`, {
        method: 'POST', // crear
        headers: { 'Content-type': 'application/json' }, // manda el json
        body: JSON.stringify(datos), // Objeto -> texto json
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json(); // El servidor devuelve lo creado
}

// Put  /USER{id} reemplaza el usuario completo , y devuleve el usuario actualizado

export async function actualizarUsuario(usuario: Usuario): Promise<Usuario> {
    const respuesta = await fetch(`${BASE_URL}/users/${usuario.id}`, { // El id va en la URL
        method: 'PUT', // Reemplazar todo
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(usuario), // TODO el objeto
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json();
}


//PATCH /users/{id}: cambia SOLO el campo favorito. Devuelve los campos actualizados.

export async function marcarFavorito(id: number, favorito: boolean): Promise<Partial<Usuario>> {
    const respuesta = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'PATCH', // Modificar una parte
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ favorito }), // Solo lo que cambia ({ favorito } = { favorito: favorito })
    });
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    return respuesta.json();
}

// DELETE /users/{id}: elimina un usuario. No devuelve nada.
export async function eliminarUsuario(id: number): Promise<void> { // void: no devuelve datos
    const respuesta = await fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' }); // Sin body
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
}
