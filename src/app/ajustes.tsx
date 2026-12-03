import Boton from '@/components/Boton'; // Importa nuestro botón reutilizable
import Footer from '@/components/Footer'; // Importa nuestro componente de pie de página
import Header from '@/components/Header'; // Importa nuestro componente de encabezado
import { router } from 'expo-router'; // router permite navegar por código (ej: volver atrás)
import { StyleSheet, Text, View } from 'react-native'; // Componentes básicos de React Native


/**
 * Pantalla de ajustes (ruta "/ajustes").
 * Muestra un título y un botón "Volver" que regresa a la pantalla anterior.
 */
export default function Ajustes() { // export default: Expo Router usa esta función como la pantalla

    return ( // Lo que devuelve la función es lo que se dibuja en pantalla
        // Contenedor principal: ocupa toda la pantalla
        <View style={styles.pantalla}>
            {/* Encabezado arriba; la prop titulo cambia el nombre que muestra */}
            <Header titulo="Ajustes" />

            {/* Zona central: ocupa el espacio libre y centra su contenido */}
            <View style={styles.container}>
                {/* Título de la pantalla */}
                <Text style={styles.h1}>Ajustes</Text>

                {/* Botón volver: le pasamos el texto y la acción como props */}
                <Boton texto="← Volver" onPress={() => router.back()} />
            </View>

            {/* Pie de página abajo (reutilizado) */}
            <Footer />
        </View>

    );
}


// Estilos de la pantalla de ajustes
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
    pantalla: {
        flex: 1, // Ocupa todo el alto disponible
    },
    container: {
        flex: 1, // Ocupa todo el espacio que dejan Header y Footer (empuja el Footer abajo)
        alignItems: 'center', // Centra los hijos horizontalmente
        justifyContent: 'center', // Centra los hijos verticalmente
        gap: 12, // Espacio entre cada hijo
    },
    h1: {
        fontSize: 32, // Tamaño de letra grande para el título
        fontWeight: 'bold', // Letra en negrita
    },
    p: { // (No se usa en esta pantalla)
        fontSize: 16, // Tamaño de letra normal
        color: '#666', // Gris
    },
    imagen: { // (No se usa en esta pantalla)
        width: 150, // Ancho en puntos
        height: 150, // Alto en puntos
        borderRadius: 12, // Esquinas redondeadas
    },
});
