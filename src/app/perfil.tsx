import { Image, StyleSheet, Text, View } from 'react-native'; // Componentes básicos de React Native

import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado

/**
 * Pantalla de perfil (ruta "/perfil").
 * Muestra la foto, el nombre y una descripción del usuario.
 * La ruta sale del nombre del archivo: perfil.tsx → "/perfil".
 */
export default function Perfil() { // export default: Expo Router usa esta función como la pantalla
  return ( // Lo que devuelve la función es lo que se dibuja en pantalla
    // Contenedor principal: ocupa toda la pantalla
    <View style={styles.pantalla}>
      {/* Encabezado arriba; la prop titulo cambia el nombre que muestra */}
      <Header titulo="Perfil" />

      {/* Zona central: ocupa el espacio libre y centra su contenido */}
      <View style={styles.container}>
        {/* Foto de perfil redonda (imagen de internet) */}
        <Image source={{ uri: 'https://picsum.photos/300' }} style={styles.avatar} />
        {/* Nombre del usuario */}
        <Text style={styles.nombre}>Angel</Text>
        {/* Descripción corta en gris */}
        <Text style={styles.descripcion}>Aprendiendo React Native 🚀</Text>
      </View>

      {/* Pie de página abajo (el mismo de Inicio) */}
      <Footer />
    </View>
  );
}

// Estilos de la pantalla de perfil
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
  pantalla: {
    flex: 1, // Ocupa todo el alto disponible
  },
  container: {
    flex: 1, // Ocupa todo el espacio que dejan Header y Footer (empuja el Footer abajo)
    alignItems: 'center', // Centra los hijos horizontalmente
    justifyContent: 'center', // Centra los hijos verticalmente
    gap: 8, // Espacio entre cada hijo
  },
  avatar: {
    width: 120, // Ancho de la foto
    height: 120, // Alto de la foto
    borderRadius: 60, // La mitad del ancho = círculo
  },
  nombre: {
    fontSize: 24, // Letra grande
    fontWeight: 'bold', // Negrita
  },
  descripcion: {
    fontSize: 16, // Letra normal
    color: '#666', // Gris
  },
});
