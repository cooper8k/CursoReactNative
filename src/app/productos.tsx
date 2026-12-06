import Boton from '@/components/Boton'; // Nuestro botón reutilizable
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { obtenerProductos, type Producto } from '@/services/productos'; // GET y el tipo (en la Parte B agregamos más)
import { useEffect, useState } from 'react'; // useState: guardar estado. useEffect: ejecutar código al entrar
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'; // Componentes nativos (ActivityIndicator: ruedita)

/**
 * Pantalla de productos (ruta "/productos"): datos del microservicio propio en Spring Boot.
 * Parte A: GET al entrar y lista de productos.
 * Tiene 3 estados: cargando (ruedita), error (mensaje + Reintentar) y listo (lista).
 */
export default function Productos() { // export default: Expo Router usa esta función como la pantalla
    // ---------- 1. ESTADOS ----------
    const [productos, setProductos] = useState<Producto[]>([]); // Lista de productos; vacía hasta que llegue la respuesta
    const [cargando, setCargando] = useState(true); // true mientras esperamos la respuesta
    const [error, setError] = useState(''); // Mensaje de error ('' = no hay error)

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

    // ---------- 4. LO QUE SE DIBUJA ----------
    return ( // Lo que devuelve la función es lo que se dibuja en pantalla
        // Contenedor principal: ocupa toda la pantalla
        <View style={styles.pantalla}>
            {/* Encabezado con el título de esta pantalla */}
            <Header titulo="Productos" />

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
                            {/* Nombre y descripción, uno debajo del otro */}
                            <View style={styles.datos}>
                                <Text style={styles.nombre}>{item.nombre}</Text>
                                <Text style={styles.descripcion}>{item.descripcion}</Text>
                            </View>
                            {/* Precio con 2 decimales: 1.5 → "$1.50" */}
                            <Text style={styles.precio}>${item.precio.toFixed(2)}</Text>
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
        flex: 1, // Ocupa el espacio que dejan Header y Footer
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
        flexDirection: 'row', // Datos y precio en fila
        alignItems: 'center', // Centrados verticalmente
        gap: 12, // Espacio entre cada elemento
        paddingHorizontal: 16, // Espacio interno a los lados
        paddingVertical: 12, // Espacio interno arriba y abajo
    },
    datos: {
        flex: 1, // Ocupa el espacio libre (empuja el precio a la derecha)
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
});