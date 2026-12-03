import { StyleSheet, Text, View } from 'react-native'; // Componentes básicos de React Native
import { SafeAreaView } from 'react-native-safe-area-context'; // Evita que el contenido quede bajo la barra de gestos

/**
 * Pie de página de la app, se muestra abajo en todas las pantallas.
 * Contiene enlaces informativos (solo visuales por ahora) y el copyright.
 */
export default function Footer() { // Componente reutilizable: se usa como <Footer /> en cada pantalla
  return ( // Lo que devuelve la función es lo que se dibuja
    // SafeAreaView con edges={['bottom']}: deja espacio solo abajo (barra de gestos del celular)
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      {/* Contenedor: enlaces arriba y copyright abajo (en columna) */}
      <View style={styles.container}>
        {/* Fila de enlaces (solo texto por ahora, no navegan) */}
        <View style={styles.enlaces}>
          <Text style={styles.enlace}>Contacto</Text>
          <Text style={styles.enlace}>Privacidad</Text>
          <Text style={styles.enlace}>Ayuda</Text>
        </View>

        {/* Texto de copyright */}
        <Text style={styles.copyright}>© Angel Mi App. Todos los derechos reservados.</Text>
      </View>
    </SafeAreaView>
  );
}

// Estilos del pie de página
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos del componente
  safeArea: {
    backgroundColor: '#dd0505', // Fondo rojo (igual que el Header)
  },
  container: {
    alignItems: 'center', // Centra horizontalmente (sin flexDirection: hijos en columna)
    gap: 8, // Espacio entre los enlaces y el copyright
    paddingHorizontal: 16, // Espacio interno a los lados
    paddingVertical: 16, // Espacio interno arriba y abajo
  },
  enlaces: {
    flexDirection: 'row', // Enlaces en fila
    gap: 20, // Espacio entre enlaces
  },
  enlace: {
    color: 'white', // Texto blanco
    fontSize: 14, // Letra un poco pequeña
  },
  copyright: {
    color: '#999', // Gris (poco contraste sobre rojo: prueba '#ffd6d6')
    fontSize: 12, // Letra pequeña
  },
});
