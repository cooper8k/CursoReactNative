import Boton from '@/components/Boton'; // Nuestro botón reutilizable
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { actualizarUsuario, crearUsuario, eliminarUsuario, marcarFavorito, obtenerUsuarios, type Usuario } from '@/services/usuarios'; // Las 5 funciones HTTP y el tipo
import { useEffect, useState } from 'react'; // useState: guardar estado. useEffect: ejecutar código al entrar
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'; // Componentes nativos (ActivityIndicator: ruedita; Pressable: área tocable)

/**
 * Pantalla de usuarios (ruta "/usuarios"): CRUD completo contra una API.
 * GET al entrar, POST al crear, PUT al editar, PATCH al marcar favorito y DELETE al borrar.
 * Tiene 3 estados: cargando (ruedita), error (mensaje + Reintentar) y listo (formulario + lista).
 */
export default function Usuarios() { // export default: Expo Router usa esta función como la pantalla
    // ---------- 1. ESTADOS ----------
    // <Usuario[]>: le decimos a TypeScript el tipo, porque empieza vacío y no lo puede adivinar
    const [usuarios, setUsuarios] = useState<Usuario[]>([]); // Lista de usuarios; vacía hasta que llegue la respuesta
    const [cargando, setCargando] = useState(true); // true mientras esperamos la respuesta (empieza cargando)
    const [error, setError] = useState(''); // Mensaje de error ('' = no hay error)
    const [nombre, setNombre] = useState(''); // Lo que se escribe en el campo Nombre
    const [email, setEmail] = useState(''); // Lo que se escribe en el campo Email
    const [editando, setEditando] = useState<Usuario | null>(null); // Usuario que se está editando (null = modo crear)

    // ---------- 2. EFECTOS ----------
    // Al entrar a la pantalla, pide los usuarios UNA vez ([] = sin dependencias)
    // useEffect no puede ser async: por eso llamamos a una función async definida aparte
    useEffect(() => {
        cargarUsuarios(); // Llamamos a la función async desde un efecto normal
    }, []);

    // ---------- 3. FUNCIONES ----------
    /**
     * GET: pide los usuarios a la API y los guarda en el estado.
     * Si falla (sin internet o error del servidor), guarda un mensaje de error.
     * La usan el useEffect (al entrar) y el botón "Reintentar".
     */
    async function cargarUsuarios() { // async: permite usar await adentro (≈ suspend fun en Kotlin)
        setCargando(true); // Vuelve a mostrar la ruedita (por si venimos de un error)
        setError(''); // Borra el error anterior (si no, el ternario seguiría mostrando el mensaje rojo)
        try {
            const datos = await obtenerUsuarios(); // GET /users (el fetch, el ok y el .json() están en el servicio)
            setUsuarios(datos); // Guarda la lista → la pantalla se redibuja
        } catch {
            setError('No se pudieron cargar los usuarios 😕'); // Mensaje para mostrar en pantalla
        } finally { // finally: se ejecuta SIEMPRE, haya fallado o no
            setCargando(false); // Ya terminó de cargar (con éxito o con error)
        }
    }

    /**
     * POST: crea un usuario con lo escrito en el formulario y lo agrega al inicio de la lista.
     */
    async function crear() {
        // Validación: si falta algo, avisa y no llama a la API
        if (nombre.trim() === '' || email.trim() === '') {
            Alert.alert('Faltan datos', 'El nombre y el email son obligatorios');
            return; // Sale de la función
        }
        try {
            // POST /users: mandamos los datos SIN id (NuevoUsuario); el servidor devuelve el usuario creado
            const creado = await crearUsuario({ name: nombre.trim(), email: email.trim(), phone: '' });
            // ⚠️ JSONPlaceholder SIEMPRE devuelve id 11: le ponemos un id único (solo por ser una API falsa)
            const conIdUnico = { ...creado, id: Date.now() };
            // Forma con función (después de un await): agrega el nuevo al inicio de la lista ACTUAL
            setUsuarios((lista) => [conIdUnico, ...lista]);
            limpiarFormulario(); // Vacía los campos
        } catch {
            Alert.alert('Error', 'No se pudo crear el usuario 😕');
        }
    }

    /**
     * Pasa al modo edición: llena el formulario con los datos del usuario elegido.
     */
    function empezarEdicion(usuario: Usuario) {
        setEditando(usuario); // Recuerda A QUIÉN estamos editando
        setNombre(usuario.name); // Llena el campo nombre con su nombre actual
        setEmail(usuario.email); // Llena el campo email con su email actual
    }

    /**
     * PUT: guarda los cambios del usuario en edición y lo reemplaza en la lista.
     */
    async function guardarEdicion() {
        if (!editando) return; // Si no hay nadie en edición, sale (y TypeScript sabe que abajo editando NO es null)

        // Misma validación que al crear
        if (nombre.trim() === '' || email.trim() === '') {
            Alert.alert('Faltan datos', 'El nombre y el email son obligatorios');
            return;
        }

        try {
            // PUT /users/{id}: mandamos el usuario COMPLETO (copia del original con nombre y email nuevos)
            const actualizado = await actualizarUsuario({ ...editando, name: nombre.trim(), email: email.trim() });
            // map recorre la lista: si es el editado lo reemplaza, si no lo deja igual
            setUsuarios((lista) => lista.map((u) => (u.id === actualizado.id ? actualizado : u)));
            limpiarFormulario(); // Vuelve al modo crear
        } catch {
            // Pasa con los usuarios creados aquí: la API falsa no los guardó, así que responde 500
            Alert.alert('Error', 'No se pudo actualizar el usuario 😕');
        }
    }

    /**
     * Vacía el formulario y vuelve al modo "crear".
     */
    function limpiarFormulario() {
        setNombre(''); // Campo nombre vacío
        setEmail(''); // Campo email vacío
        setEditando(null); // Sale del modo edición
    }

    /**
     * PATCH: marca o desmarca un usuario como favorito (solo cambia ese campo).
     */
    async function alternarFavorito(usuario: Usuario) {
        const nuevoValor = !usuario.favorito; // Lo contrario de lo que tiene (undefined → true, true → false)
        try {
            await marcarFavorito(usuario.id, nuevoValor); // PATCH /users/{id} con { favorito: nuevoValor }
            // Copia el usuario y cambia SOLO favorito (no usamos la respuesta: la API falsa devuelve los datos originales)
            setUsuarios((lista) =>
                lista.map((u) => (u.id === usuario.id ? { ...u, favorito: nuevoValor } : u))
            );
        } catch {
            Alert.alert('Error', 'No se pudo marcar como favorito 😕');
        }
    }

    /**
     * Pide confirmación y, si el usuario acepta, llama a borrar().
     */
    function confirmarBorrado(usuario: Usuario) {
        Alert.alert(
            'Borrar usuario', // Título
            `¿Seguro que quieres borrar a ${usuario.name}?`, // Mensaje con el nombre
            [
                // Cancelar: solo cierra la alerta
                { text: 'Cancelar', style: 'cancel' },
                // Borrar: llama a la función async que hace el DELETE
                { text: 'Borrar', style: 'destructive', onPress: () => borrar(usuario.id) },
            ]
        );
    }

    /**
     * DELETE: elimina al usuario en la API y, si funciona, lo quita de la lista.
     */
    async function borrar(id: number) {
        try {
            await eliminarUsuario(id); // DELETE /users/{id}
            // Forma con función (Lección 9): usa la lista ACTUAL, no la "foto" de antes del await
            setUsuarios((lista) => lista.filter((u) => u.id !== id));
        } catch {
            Alert.alert('Error', 'No se pudo borrar el usuario 😕'); // Si la API falla, el usuario NO desaparece
        }
    }

    // ---------- 4. LO QUE SE DIBUJA ----------
    return ( // Lo que devuelve la función es lo que se dibuja en pantalla
        // Contenedor principal: ocupa toda la pantalla
        <View style={styles.pantalla}>
            {/* Encabezado con el título de esta pantalla (se ve siempre) */}
            <Header titulo="Usuarios" />

            {/* Formulario para crear (POST) o editar (PUT). Va FUERA de la FlatList para que el teclado no se cierre */}
            <View style={styles.formulario}>
                {/* Campo controlado: value muestra el estado, onChangeText lo actualiza */}
                <TextInput style={styles.input} placeholder="Nombre" value={nombre} onChangeText={setNombre} />
                {/* Teclado con @ y sin mayúscula inicial */}
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                {/* Modo editar: Guardar (PUT) + Cancelar. Modo crear: Crear (POST) */}
                {editando ? (
                    <View style={styles.botones}>
                        <Boton texto="Guardar" color="#2e9e48" onPress={guardarEdicion} />
                        <Boton texto="Cancelar" color="#999" onPress={limpiarFormulario} />
                    </View>
                ) : (
                    <Boton texto="Crear" onPress={crear} />
                )}
            </View>

            {/* El centro cambia según el estado (ternario encadenado): cargando → ruedita, error → mensaje, listo → lista */}
            {cargando ? (
                // ⏳ CARGANDO: ruedita centrada
                <View style={styles.centro}>
                    <ActivityIndicator size="large" color="#208AEF" />
                    <Text style={styles.email}>Cargando usuarios...</Text>
                </View>
            ) : error !== '' ? (
                // ❌ ERROR: mensaje en rojo + botón para volver a intentar
                <View style={styles.centro}>
                    <Text style={styles.error}>{error}</Text>
                    {/* Vuelve a llamar a cargarUsuarios: SIN paréntesis, porque no necesita datos */}
                    <Boton texto="Reintentar" onPress={cargarUsuarios} />
                </View>
            ) : (
                // ✅ LISTO: la lista de usuarios
                <FlatList
                    data={usuarios} // Los datos vienen del estado
                    keyExtractor={(item) => String(item.id)} // keyExtractor exige string: convertimos el id numérico
                    renderItem={({ item }) => ( // Cómo se dibuja cada usuario
                        <View style={styles.fila}>
                            {/* Círculo con la inicial del nombre */}
                            <View style={styles.avatar}>
                                <Text style={styles.inicial}>{item.name[0]}</Text>
                            </View>
                            {/* Nombre y email, uno debajo del otro */}
                            <View style={styles.datos}>
                                <Text style={styles.nombre}>{item.name}</Text>
                                <Text style={styles.email}>{item.email}</Text>
                            </View>
                            {/* Estrella: al tocarla hace PATCH y alterna favorito. hitSlop agranda el área táctil */}
                            <Pressable onPress={() => alternarFavorito(item)} hitSlop={10}>
                                <Text style={styles.estrella}>{item.favorito ? '⭐' : '☆'}</Text>
                            </Pressable>
                            {/* Editar: llena el formulario con este usuario (modo edición) */}
                            <Boton texto="Editar" color="#f0a500" onPress={() => empezarEdicion(item)} />
                            {/* Borrar: pide confirmación antes de hacer el DELETE */}
                            <Boton texto="Borrar" color="#999" onPress={() => confirmarBorrado(item)} />
                        </View>
                    )}
                    ItemSeparatorComponent={() => <View style={styles.separador} />} // Línea entre cada fila
                    style={styles.lista} // La lista ocupa el espacio libre (empuja el Footer abajo)
                />
            )}

            {/* Pie de página abajo (se ve siempre) */}
            <Footer />
        </View>
    );
}

// Estilos de la pantalla de usuarios
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
    pantalla: {
        flex: 1, // Ocupa todo el alto disponible
    },
    formulario: {
        padding: 16, // Espacio interno
        gap: 8, // Espacio entre campos
        borderBottomWidth: 1, // Línea abajo para separarlo de la lista
        borderBottomColor: '#ddd', // Gris claro
    },
    input: {
        borderWidth: 1, // Borde
        borderColor: '#ccc', // Gris
        borderRadius: 8, // Esquinas redondeadas
        paddingHorizontal: 12, // Espacio interno a los lados
        paddingVertical: 8, // Espacio interno arriba y abajo
        fontSize: 16, // Tamaño del texto
    },
    botones: {
        flexDirection: 'row', // Guardar y Cancelar uno al lado del otro
        gap: 8, // Espacio entre ellos
    },
    lista: {
        flex: 1, // Ocupa el espacio que dejan Header y Footer
    },
    centro: {
        flex: 1, // Ocupa el espacio que dejan Header y Footer (igual que la lista)
        alignItems: 'center', // Centra horizontalmente
        justifyContent: 'center', // Centra verticalmente
        gap: 12, // Espacio entre la ruedita/mensaje y lo que va debajo
    },
    error: {
        color: 'red', // Texto rojo
        fontSize: 16, // Letra normal
        textAlign: 'center', // Centrado si ocupa varias líneas
        paddingHorizontal: 24, // Que no quede pegado a los bordes
    },
    fila: {
        flexDirection: 'row', // Avatar, textos y botones en fila
        alignItems: 'center', // Centrados verticalmente
        gap: 12, // Espacio entre cada elemento
        paddingHorizontal: 16, // Espacio interno a los lados
        paddingVertical: 12, // Espacio interno arriba y abajo
    },
    avatar: {
        width: 44, // Ancho del círculo
        height: 44, // Alto del círculo
        borderRadius: 22, // La mitad del ancho = círculo
        backgroundColor: '#208AEF', // Azul (para distinguirla de Contactos, que es roja)
        alignItems: 'center', // Centra la inicial horizontalmente
        justifyContent: 'center', // Centra la inicial verticalmente
    },
    inicial: {
        color: 'white', // Letra blanca
        fontSize: 18, // Letra mediana
        fontWeight: 'bold', // Negrita
    },
    datos: {
        flex: 1, // Ocupa el espacio libre de la fila (empuja estrella y botones a la derecha)
    },
    nombre: {
        fontSize: 16, // Letra normal
        fontWeight: '600', // Semi-negrita
    },
    email: {
        fontSize: 14, // Letra un poco más pequeña
        color: '#666', // Gris
    },
    estrella: {
        fontSize: 24, // Estrella grande y fácil de ver
        color: '#f0a500', // Dorado (se aplica a ☆; el emoji ⭐ ya trae su color)
    },
    separador: {
        height: 1, // Línea de 1 punto de alto
        backgroundColor: '#ddd', // Gris claro
        marginLeft: 72, // Empieza después del avatar (16 + 44 + 12)
    },
});
