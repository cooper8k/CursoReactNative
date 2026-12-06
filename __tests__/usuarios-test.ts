import { obtenerUsuarios } from '@/services/usuarios'; // La función que vamos a probar

/**
 * Crea una respuesta HTTP falsa con la forma que tiene la de fetch.
 * Así no se necesita internet: nosotros decidimos qué responde el servidor.
 */
function respuestaFalsa(datos: unknown, ok = true, status = 200) {
    return {
        ok,                      // true si el código está entre 200 y 299
        status,                  // código HTTP (200, 404, 500...)
        json: async () => datos, // .json() devuelve una promesa con los datos
    };
}

// Antes de CADA test (≈ @BeforeEach): fetch pasa a ser una función falsa y vacía
beforeEach(() => {
    globalThis.fetch = jest.fn(); // jest.fn() crea un mock: no hace nada, pero recuerda cómo lo llamaron
});

// Agrupa todas las pruebas de obtenerUsuarios (≈ una clase de test en JUnit)
describe('obtenerUsuarios', () => {

    // Test 1: el camino feliz, el servidor responde bien
    test('devuelve la lista de usuarios cuando el servidor responde OK', async () => {
        // ARRANGE (preparar): los datos que "devolverá el servidor"
        const usuariosFalsos = [
            { id: 1, name: 'Ana', email: 'ana@mail.com', phone: '111' },
            { id: 2, name: 'Luis', email: 'luis@mail.com', phone: '222' },
        ];
        // Le decimos al mock de fetch qué responder (≈ when(...).thenReturn(...))
        (fetch as jest.Mock).mockResolvedValue(respuestaFalsa(usuariosFalsos));

        // ACT (actuar): llamamos a la función real
        const resultado = await obtenerUsuarios();

        // ASSERT (comprobar): devolvió exactamente esos usuarios
        expect(resultado).toEqual(usuariosFalsos);
        // fetch se llamó una sola vez...
        expect(fetch).toHaveBeenCalledTimes(1);
        // ...y con la URL correcta (≈ verify(...))
        expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users');
    });

    // Test 2: el camino triste, el servidor responde 404
    test('lanza un error cuando el servidor responde 404', async () => {
        // ARRANGE: fetch responde con ok = false y status 404
        (fetch as jest.Mock).mockResolvedValue(respuestaFalsa(null, false, 404));

        // ACT + ASSERT: la promesa debe fallar con el mensaje 'Error 404'
        await expect(obtenerUsuarios()).rejects.toThrow('Error 404');
    });
});
