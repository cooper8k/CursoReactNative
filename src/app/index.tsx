import Boton from '@/components/Boton'; // Nuestro botón reutilizable (recibe props)
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { router } from 'expo-router'; // router permite navegar por código (ej: al tocar un botón)
import { useState } from 'react'; // Hook de React para guardar estado (valores que cambian)
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'; // ScrollView: contenedor que se puede desplazar

/**
 * Pantalla de inicio (ruta "/").
 * Muestra un saludo, un botón que cuenta cuántas veces lo tocas y dos imágenes.
 */
export default function Index() { // index.tsx es la ruta "/" (pantalla principal)
  // useState guarda un valor que, cuando cambia, vuelve a dibujar la pantalla.
  // [valorActual, funcionParaCambiarlo] = useState(valorInicial)
  const [saludos, setSaludos] = useState(0); // Contador de saludos, empieza en 0
  const [reiniciado, setReiniciado] = useState(false); // true solo justo después de tocar "Reiniciar"
  return ( // Lo que devuelve la función es lo que se dibuja en pantalla
    // Contenedor principal: ocupa toda la pantalla
    <View style={styles.pantalla}>
      {/* Encabezado arriba (reutilizado) */}
      <Header />

      {/* Zona central con scroll: si el contenido no cabe, se puede desplazar con el dedo.
          style: la "ventana" del scroll. contentContainerStyle: el contenido de adentro. */}
      <ScrollView style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false} // Oculta la barrita de scroll de la derecha
      >

        {/* Título grande */}
        <Text style={styles.h1}>Bienvenido 👋</Text>
        {/* Subtítulo en gris */}
        <Text style={styles.p}>Este es mi nuevo sitio</Text>

        {/* Un Text dentro de otro Text sirve para resaltar solo una parte (aquí, en negrita) */}
        <Text>
          Hola <Text style={{ fontWeight: 'bold' }}>Angel</Text>, bienvenido
        </Text>

        {/* Botón Saludar: le pasamos el texto y la acción como props (color azul por defecto) */}
        <Boton texto='Saludar' onPress={() => { // () => { } : varias acciones al tocar
          setSaludos(saludos + 1); // Suma 1 al contador
          setReiniciado(false); // Oculta el mensaje de reinicio
        }} />
        {/* Render condicional: este texto solo aparece si saludos > 0 */}
        {saludos > 0 && <Text>¡Me has saludado {saludos} veces! 🎉</Text>}

        {/* Botón Reiniciar: igual que el anterior, pero con la prop opcional color='red' */}
        <Boton texto='Reiniciar' color='red' onPress={() => {
          setSaludos(0); // Pone el contador en 0
          setReiniciado(true); // Muestra el mensaje de reinicio
        }} />
        {/* Render condicional: solo aparece después de tocar "Reiniciar" */}
        {reiniciado && <Text>Contador reiniciado 🔄</Text>}

        {/* Botón que navega a la pantalla de contactos con router.push */}
        <Boton texto='Ver contactos' color='#222' onPress={() => router.push('/contactos')} />

        {/* Imagen remota (de internet): necesita width y height obligatoriamente */}
        <Image source={{ uri: 'https://picsum.photos/200' }} style={styles.imagen} />

        {/* Imagen local (del proyecto): se carga con require() */}
        <Image source={require('@/assets/images/icon.png')} style={styles.imagen} />

        <Image source={{ uri: 'https://picsum.photos/300' }} style={styles.imagen} />
      </ScrollView>

      {/* Pie de página abajo (reutilizado) */}
      <Footer />
    </View>
  );
}

// Estilos de la pantalla de inicio
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
  pantalla: {
    flex: 1, // Ocupa todo el alto disponible
  },
  scroll: {
    flex: 1, // La "ventana" del scroll ocupa el espacio que dejan Header y Footer
  },
  container: {
    flexGrow: 1, // El contenido crece al menos hasta llenar la ventana (para poder centrarlo)
    alignItems: 'center', // Centra los hijos horizontalmente
    justifyContent: 'center', // Centra los hijos verticalmente (si sobra espacio)
    gap: 12, // Espacio entre cada hijo
    paddingVertical: 24, // Margen arriba y abajo para que nada quede pegado al Header/Footer
  },
  h1: {
    fontSize: 32, // Tamaño de letra grande para el título
    fontWeight: 'bold', // Letra en negrita
  },
  p: {
    fontSize: 16, // Tamaño de letra normal
    color: '#666', // Gris
  },

  imagen: {
    width: 150, // Ancho en puntos
    height: 150, // Alto en puntos
    borderRadius: 12, // Esquinas redondeadas
  },
});
