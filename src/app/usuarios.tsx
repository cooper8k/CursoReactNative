import Boton from '@/components/Boton'; // Nuestro botón reutilizable (lo usamos para "Reintentar")
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { eliminarUsuario, obtenerUsuarios, type Usuario } from '@/services/usuarios';
import { useEffect, useState } from 'react'; // useState: guardar estado. useEffect: ejecutar código al entrar
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'; // ActivityIndicator: la ruedita de "cargando"
// Forma de cada usuario que llega de la API (solo los campos que usamos)
// Los nombres deben ser EXACTAMENTE los del JSON (name, no nombre)

/**
 * Pantalla de usuarios (ruta "/usuarios").
 * Pide la lista de usuarios a una API de internet y la muestra con FlatList.
 * Tiene 3 estados: cargando (ruedita), error (mensaje + Reintentar) y listo (lista).
 */
export default function Usuarios() { // export default: Expo Router usa esta función como la pantalla
    // ---------- 1. ESTADOS ----------
    // <Usuario[]>: le decimos a TypeScript el tipo, porque empieza vacío y no lo puede adivinar
    const [usuarios, setUsuarios] = useState<Usuario[]>([]); // Lista de usuarios; vacía hasta que llegue la respuesta
    const [cargando, setCargando] = useState(true); // true mientras esperamos la respuesta (empieza cargando)
    const [error, setError] = useState(''); // Mensaje de error ('' = no hay error)

    // ---------- 2. EFECTOS ----------
    // Al entrar a la pantalla, pide los usuarios UNA vez ([] = sin dependencias)
    // useEffect no puede ser async: por eso llamamos a una función async definida aparte
    useEffect(() => {
        cargarUsuarios(); // Llamamos a la función async desde un efecto normal
    }, []);

    // ---------- 3. FUNCIONES ----------
    /**
     * Pide los usuarios a la API y los guarda en el estado.
     * Si falla (sin internet o error del servidor), guarda un mensaje de error.
     * La usan el useEffect (al entrar) y el botón "Reintentar".
     */
    async function cargarUsuarios() { // async: permite usar await adentro (≈ suspend fun en Kotlin)
        setCargando(true); // Vuelve a mostrar la ruedita (por si venimos de un error)
        setError(''); // Borra el error anterior (si no, el ternario seguiría mostrando el mensaje rojo)
        try {

            const datos = await obtenerUsuarios(); // get /users el fetch, el ok y el json estan en servicios

            setUsuarios(datos); // guarda la lista -> la pantalla se redibuja
        } catch (e) { // catch: se ejecuta si algo dentro del try falló
            setError('No se pudieron cargar los usuarios 😕'); // Mensaje para mostrar en pantalla
        } finally { // finally: se ejecuta SIEMPRE, haya fallado o no
            setCargando(false); // Ya terminó de cargar (con éxito o con error)
        }
    }


    function confirmarBorrado(usuario: Usuario) {
        Alert.alert(
            'Borrar usuario', // titulo
            `¿Seguro que quieres borrar a ${usuario.name}?`, // mensaje
            [
                // cancelar : solo cierre
                { text: 'Cancelar', style: 'cancel' },
                // borrar
                { text: 'Borrar', style: 'destructive', onPress: () => borrar(usuario.id) },
            ]
        );
    }




    /**
     * Hace el DELETE en la API y, si funciona, quita al usuario de la lista.
     */
    async function borrar(id: number) {
        try {
            await eliminarUsuario(id); // DELETE /users/{id}
            // Forma con función (Lección 9): usa la lista ACTUAL, no la "foto" de antes del await
            setUsuarios((lista) => lista.filter((u) => u.id !== id));
        } catch (e) {
            Alert.alert('Error', 'No se pudo borrar el usuario 😕'); // Si la API falla, avisamos
        }
    }


    // ---------- 4. LO QUE SE DIBUJA ----------
    return ( // Lo que devuelve la función es lo que se dibuja en pantalla
        // Contenedor principal: ocupa toda la pantalla
        <View style={styles.pantalla}>
            {/* Encabezado con el título de esta pantalla (se ve siempre) */}
            <Header titulo="Usuarios" />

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
                // ✅ LISTO: la lista de usuarios que llegaron de la API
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
                            <Boton texto='Borrar' color='#999' onPress={() => confirmarBorrado(item)} />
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
        flexDirection: 'row', // Avatar y textos en fila
        alignItems: 'center', // Centrados verticalmente
        gap: 12, // Espacio entre avatar y textos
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
        flex: 1, // Ocupa el espacio libre de la fila
    },
    nombre: {
        fontSize: 16, // Letra normal
        fontWeight: '600', // Semi-negrita
    },
    email: {
        fontSize: 14, // Letra un poco más pequeña
        color: '#666', // Gris
    },
    separador: {
        height: 1, // Línea de 1 punto de alto
        backgroundColor: '#ddd', // Gris claro
        marginLeft: 72, // Empieza después del avatar (16 + 44 + 12)
    },
});
