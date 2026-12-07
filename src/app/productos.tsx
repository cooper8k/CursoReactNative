import Boton from '@/components/Boton'; // Nuestro botón reutilizable
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { actualizarProducto, crearProducto, eliminarProducto, obtenerProductos, type Producto } from '@/services/productos'; // CRUD completo del microservicio + el tipo
import { useEffect, useState } from 'react'; // useState: guardar estado. useEffect: ejecutar código al entrar
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'; // Componentes nativos (ActivityIndicator: ruedita)

/**
 * Pantalla de productos (ruta "/productos"): datos del microservicio propio en Spring Boot.
 * Parte A: GET al entrar y lista de productos (cargando / error + Reintentar / lista).
 * Parte B: formulario para crear (POST) y editar (PUT), y botón para borrar (DELETE).
 */
export default function Productos() { // export default: Expo Router usa esta función como la pantalla
    // ---------- 1. ESTADOS ----------
    const [productos, setProductos] = useState<Producto[]>([]); // Lista de productos; vacía hasta que llegue la respuesta
    const [cargando, setCargando] = useState(true); // true mientras esperamos la respuesta
    const [error, setError] = useState(''); // Mensaje de error ('' = no hay error)
    const [nombre, setNombre] = useState(''); // Lo que se escribe en el campo Nombre
    const [descripcion, setDescripcion] = useState(''); // Lo que se escribe en el campo Descripción
    const [precio, setPrecio] = useState(''); // Precio como TEXTO (el TextInput solo maneja strings)
    const [editando, setEditando] = useState<Producto | null>(null); // Producto en edición (null = modo crear)

    // ---------- 2. EFECTOS ----------
    // Al entrar a la pantalla, pide los productos UNA vez ([] = sin dependencias)
    // useEffect no puede ser async: por eso llamamos a una función async definida aparte
    useEffect(() => {
        cargarProductos(); // Llamamos a la función async desde un efecto normal
    }, []);

    // ---------- 3. FUNCIONES ----------
    /**
     * GET: pide los productos al microservicio y los guarda en el estado.
     * Si falla (servidor apagado, otra red, firewall), guarda un mensaje de error.
     * La usan el useEffect (al entrar) y el botón "Reintentar".
     */
    async function cargarProductos() { // async: permite usar await adentro
        setCargando(true); // Muestra la ruedita de carga
        setError(''); // Borra el error anterior (si no, seguiría el mensaje rojo)
        try {
            const datos = await obtenerProductos(); // GET /api/productos (fetch, ok y .json() están en el servicio)
            setProductos(datos); // Guarda la lista → la pantalla se redibuja
        } catch {
            setError('No se pudo conectar con el servidor de productos 😕'); // Mensaje para mostrar en pantalla
        } finally { // finally: se ejecuta SIEMPRE, haya fallado o no
            setCargando(false); // Terminó de cargar (bien o mal)
        }
    }

    /**
     * POST: valida el formulario, crea el producto en el servidor y lo agrega arriba de la lista.
     * Si falta un dato o el precio no es un número mayor que 0, avisa y no envía nada.
     */
    async function crear() {
        // Campos vacíos → avisa y no envía nada
        if (nombre.trim() === '' || descripcion.trim() === '' || precio.trim() === '') {
            Alert.alert('Faltan datos', 'El nombre, la descripción y el precio son obligatorios');
            return; // Corta aquí: no llama al servidor
        }
        // Convierte el texto a número. replace: acepta "1,5" además de "1.5"
        const precioNumero = Number(precio.replace(',', '.'));
        // isNaN: true si no es un número válido (ej: "abc"). También rechazamos 0 o negativos
        if (isNaN(precioNumero) || precioNumero <= 0) {
            Alert.alert('Precio inválido', 'Escribe un precio mayor a 0. Ej: 1.40');
            return; // Corta aquí: no llama al servidor
        }
        try {
            // POST: el servidor devuelve el producto con su id real de la BD
            const creado = await crearProducto({ nombre: nombre.trim(), descripcion: descripcion.trim(), precio: precioNumero });
            setProductos((lista) => [creado, ...lista]); // Lo agrega arriba de la lista
            limpiarFormulario(); // Deja el formulario vacío para el siguiente
        } catch {
            Alert.alert('Error', 'No se pudo crear el producto');
        }
    }

    /**
     * PUT: guarda los cambios del producto que se está editando.
     * Valida igual que crear; si sale bien, lo reemplaza en la lista y vuelve al modo crear.
     */
    async function guardarEdicion() {
        if (!editando) return; // Si no hay producto en edición, no hay nada que guardar
        // Campos vacíos → avisa y no envía nada
        if (nombre.trim() === '' || descripcion.trim() === '' || precio.trim() === '') {
            Alert.alert('Faltan datos', 'El nombre, la descripción y el precio son obligatorios');
            return; // Corta aquí: no llama al servidor
        }
        // Convierte el texto a número. replace: acepta "1,5" además de "1.5"
        const precioNumero = Number(precio.replace(',', '.'));
        // Precio no numérico, 0 o negativo → no se envía
        if (isNaN(precioNumero) || precioNumero <= 0) {
            Alert.alert('Precio inválido', 'Escribe un precio mayor a 0. Ej: 1.40');
            return; // Corta aquí: no llama al servidor
        }
        try {
            // PUT /api/productos/{id}: el id va en la URL, los datos (sin id) en el body
            const actualizado = await actualizarProducto(editando.id, {
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                precio: precioNumero, // Ya validado arriba
            });
            // ✅ Salió bien: map reemplaza solo el editado, deja los demás igual
            setProductos((lista) => lista.map((p) => (p.id === actualizado.id ? actualizado : p)));
            limpiarFormulario(); // Vuelve al modo crear
        } catch {
            Alert.alert('Error', 'No se pudo actualizar el producto');
        }
    }

    /**
     * Pasa al modo edición: llena el formulario con los datos del producto tocado.
     * No llama al servidor (eso lo hace guardarEdicion), por eso no es async.
     */
    function editar(producto: Producto) {
        setEditando(producto); // Recuerda cuál se edita (el formulario muestra Guardar/Cancelar)
        setNombre(producto.nombre); // Llena el campo Nombre
        setDescripcion(producto.descripcion); // Llena el campo Descripción
        setPrecio(String(producto.precio)); // String(): el TextInput solo acepta texto (1.5 → "1.5")
    }

    /**
     * Vacía los campos y sale del modo edición.
     * La usan crear, guardarEdicion, Cancelar y borrar.
     */
    function limpiarFormulario() {
        setNombre(''); // Campo nombre vacío
        setDescripcion(''); // Campo descripción vacío
        setPrecio(''); // Campo precio vacío
        setEditando(null); // Sale del modo edición (vuelve el botón Crear)
    }

    /**
     * Pregunta antes de borrar. Solo si el usuario toca "Borrar" se llama a borrar().
     */
    function confirmarBorrado(producto: Producto) {
        Alert.alert(
            'Borrar producto', // Título
            `¿Seguro que quieres eliminar ${producto.nombre}?`, // Mensaje
            [
                // style 'cancel': cierra el aviso sin hacer nada
                { text: 'Cancelar', style: 'cancel' },
                // style 'destructive': en iOS se ve en rojo. Flecha para pasarle el id a borrar
                { text: 'Borrar', style: 'destructive', onPress: () => borrar(producto.id) },
            ]
        );
    }

    /**
     * DELETE: borra el producto en el servidor y, si sale bien, lo quita de la lista.
     */
    async function borrar(id: number) {
        try {
            await eliminarProducto(id); // DELETE /api/productos/{id}
            setProductos((lista) => lista.filter((p) => p.id !== id)); // Deja todos menos el borrado
            // Si justo se estaba editando el borrado, sale del modo edición (si no, Guardar daría 404)
            if (editando?.id === id) limpiarFormulario(); // ?. → si editando es null, no da error
        } catch {
            Alert.alert('Error', 'No se pudo borrar el producto');
        }
    }

    // ---------- 4. LO QUE SE DIBUJA ----------
    return ( // Lo que devuelve la función es lo que se dibuja en pantalla
        // Contenedor principal: ocupa toda la pantalla
        <View style={styles.pantalla}>
            {/* Encabezado con el título de esta pantalla */}
            <Header titulo="Productos" />

            {/* Formulario: sirve para crear y para editar (depende de "editando") */}
            <View style={styles.formulario}>
                {/* Nombre del producto */}
                <TextInput
                    style={styles.input}
                    placeholder="Nombre"
                    value={nombre}
                    onChangeText={setNombre}
                />
                {/* Descripción del producto */}
                <TextInput
                    style={styles.input}
                    placeholder="Descripción"
                    value={descripcion}
                    onChangeText={setDescripcion}
                />
                {/* Precio: decimal-pad abre el teclado numérico con punto/coma */}
                <TextInput
                    style={styles.input}
                    placeholder="Precio"
                    value={precio}
                    onChangeText={setPrecio}
                    keyboardType="decimal-pad"
                />

                {/* Ternario: editando → Guardar + Cancelar, si no → Crear */}
                {editando ? (
                    <View style={styles.botones}>
                        {/* PUT con los datos del formulario */}
                        <Boton texto="Guardar" color="#2e9e48" onPress={guardarEdicion} />
                        {/* Descarta los cambios y vuelve al modo crear */}
                        <Boton texto="Cancelar" color="#999" onPress={limpiarFormulario} />
                    </View>
                ) : (
                    // POST con los datos del formulario
                    <Boton texto="Crear" onPress={crear} />
                )}
            </View>

            {/* Ternario encadenado: cargando → ruedita, error → mensaje, listo → lista */}
            {cargando ? (
                // ⏳ CARGANDO: ruedita centrada
                <View style={styles.centro}>
                    <ActivityIndicator size="large" color="#208AEF" />
                    <Text style={styles.descripcion}>Cargando productos...</Text>
                </View>
            ) : error !== '' ? (
                // ❌ ERROR: mensaje en rojo + botón para volver a intentar
                <View style={styles.centro}>
                    <Text style={styles.error}>{error}</Text>
                    {/* Vuelve a llamar a cargarProductos: SIN paréntesis, porque no necesita datos */}
                    <Boton texto="Reintentar" onPress={cargarProductos} />
                </View>
            ) : (
                // ✅ LISTO: la lista de productos
                <FlatList
                    data={productos} // Los datos vienen del estado
                    keyExtractor={(item) => String(item.id)} // El id numérico convertido a string
                    renderItem={({ item }) => ( // Cómo se dibuja cada producto
                        <View style={styles.fila}>
                            {/* Nombre, descripción y precio, uno debajo del otro (View = columna) */}
                            <View style={styles.datos}>
                                <Text style={styles.nombre}>{item.nombre}</Text>
                                <Text style={styles.descripcion}>{item.descripcion}</Text>
                                {/* Precio con 2 decimales: 1.5 → "$1.50" */}
                                <Text style={styles.precio}>${item.precio.toFixed(2)}</Text>
                            </View>
                            {/* Editar: llena el formulario con este producto */}
                            <Boton texto="Editar" color="#f0a500" onPress={() => editar(item)} />
                            {/* Borrar: primero pide confirmación */}
                            <Boton texto="Borrar" color="#d9534f" onPress={() => confirmarBorrado(item)} />
                        </View>
                    )}
                    // Si la lista está vacía, muestra este mensaje en lugar de nada
                    ListEmptyComponent={<Text style={styles.vacio}>No hay productos todavía</Text>}
                    ItemSeparatorComponent={() => <View style={styles.separador} />} // Línea entre filas
                    style={styles.lista} // Ocupa el espacio libre
                />
            )}

            {/* Pie de página abajo */}
            <Footer />
        </View>
    );
}

// Estilos de la pantalla de productos
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
    pantalla: {
        flex: 1, // Ocupa todo el alto disponible
    },
    lista: {
        flex: 1, // Ocupa el espacio que dejan Header, formulario y Footer
    },
    centro: {
        flex: 1, // Ocupa el mismo espacio que la lista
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
        flexDirection: 'row', // Datos y botones en fila
        alignItems: 'center', // Centrados verticalmente
        gap: 12, // Espacio entre cada elemento
        paddingHorizontal: 16, // Espacio interno a los lados
        paddingVertical: 12, // Espacio interno arriba y abajo
    },
    datos: {
        flex: 1, // Ocupa el espacio libre (empuja los botones a la derecha)
    },
    nombre: {
        fontSize: 16, // Letra normal
        fontWeight: '600', // Semi-negrita
    },
    descripcion: {
        fontSize: 14, // Letra un poco más pequeña
        color: '#666', // Gris
    },
    precio: {
        fontSize: 16, // Letra normal
        fontWeight: 'bold', // Negrita
        color: '#2e9e48', // Verde
        marginTop: 4, // Separado un poco de la descripción
    },
    vacio: {
        textAlign: 'center', // Centrado
        color: '#999', // Gris claro
        marginTop: 32, // Separado del borde de arriba
    },
    separador: {
        height: 1, // Línea de 1 punto de alto
        backgroundColor: '#ddd', // Gris claro
        marginLeft: 16, // Empieza con el mismo margen que la fila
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
});
