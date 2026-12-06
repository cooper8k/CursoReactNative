import { Link } from 'expo-router'; // Link: texto que navega a otra pantalla al tocarlo
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'; // Componentes básicos de React Native
import { SafeAreaView } from 'react-native-safe-area-context'; // Evita que el contenido quede bajo el notch o la barra de estado

// Tipo de las props: describe QUÉ datos recibe el Header desde afuera
type HeaderProps = {
  titulo?: string; // titulo opcional (el ? permite no pasarlo)
};

/**
 * Encabezado de la app, se muestra arriba en todas las pantallas.
 * A la izquierda: logo y nombre. A la derecha: menú deslizable con enlaces a
 * Inicio, Perfil, Ajustes, Usuarios y Productos.
 */
export default function Header({ titulo = 'My app' }: HeaderProps) { // Recibe titulo; si no se pasa, usa 'My app' por defecto
  return ( // Lo que devuelve la función es lo que se dibuja
    // SafeAreaView con edges={['top']}: deja espacio solo arriba (notch / barra de estado)
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      {/* Fila principal: marca a la izquierda, menú a la derecha */}
      <View style={styles.container}>
        {/* Izquierda: logo + título en fila */}
        <View style={styles.marca}>
          {/* Logo: imagen local del proyecto */}
          <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
          {/* Título: viene de la prop "titulo" */}
          <Text style={styles.titulo}>{titulo}</Text>
        </View>

        {/* Derecha: menú con scroll horizontal (si los enlaces no caben, se desliza con el dedo) */}
        {/* contentContainerStyle: estilo de la caja INTERNA, la que se desliza (Lección 8) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menu}>
          {/* dismissTo: vuelve atrás hasta Inicio en vez de apilar otra pantalla encima */}
          <Link dismissTo href="/" style={styles.menuItem}>
            Inicio
          </Link>
          {/* Navega a src/app/perfil.tsx */}
          <Link href="/perfil" style={styles.menuItem}>
            Perfil
          </Link>
          {/* Navega a src/app/ajustes.tsx */}
          <Link href="/ajustes" style={styles.menuItem}>Ajustes</Link>
          {/* Navega a src/app/usuarios.tsx (datos traídos de una API) */}
          <Link href="/usuarios" style={styles.menuItem}>Usuarios</Link>
          {/* Navega a src/app/productos.tsx (datos del microservicio propio en Spring) */}
          <Link href="/productos" style={styles.menuItem}>Productos</Link>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// Estilos del encabezado
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos del componente
  safeArea: {
    backgroundColor: '#dd0505', // Fondo rojo (también cubre la zona del notch)
  },
  container: {
    flexDirection: 'row', // Hijos en fila (por defecto es columna)
    alignItems: 'center', // Centra verticalmente los hijos de la fila
    justifyContent: 'space-between', // Marca a la izquierda, menú a la derecha
    paddingHorizontal: 16, // Espacio interno a los lados
    paddingVertical: 12, // Espacio interno arriba y abajo
  },
  marca: {
    flexDirection: 'row', // Logo y título en fila
    alignItems: 'center', // Alineados al centro verticalmente
    gap: 8, // Espacio entre logo y título
  },
  logo: {
    width: 32, // Ancho del logo
    height: 32, // Alto del logo
    borderRadius: 8, // Esquinas redondeadas
  },
  titulo: {
    color: 'white', // Texto blanco
    fontSize: 20, // Letra mediana
    fontWeight: 'bold', // Negrita
  },
  menu: {
    flexDirection: 'row', // Enlaces en fila
    gap: 16, // Espacio entre enlaces
  },
  menuItem: {
    color: 'white', // Texto blanco
    fontSize: 16, // Letra normal
  },
});
