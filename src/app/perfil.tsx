import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'; // Componentes básicos de React Native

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

      <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
        {/* Zona central: ocupa el espacio libre y centra su contenido */}

        {/* Foto de perfil redonda (imagen de internet) */}
        <Image source={{ uri: 'https://picsum.photos/300' }} style={styles.avatar} />
        {/* Nombre del usuario */}
        <Text style={styles.nombre}>Angel</Text>
        {/* Descripción corta en gris */}
        <Text style={styles.descripcion}>Aprendiendo React Native 🚀</Text>
        {/*titulo de la galeria*/}

        {/* Título de la galería */}
        <Text style={styles.nombre}>Galería</Text>

        {/* Galería: ScrollView horizontal (se desliza de lado) */}
        <ScrollView
          horizontal // Cambia la dirección: de vertical a horizontal
          showsHorizontalScrollIndicator={false} // Oculta la barrita de abajo
          style={styles.galeria} // La "ventana" de la galería
          contentContainerStyle={styles.galeriaContenido} // Las fotos de adentro
        >
          <Image source={{ uri: 'https://picsum.photos/120?random=1' }} style={styles.foto} />
          <Image source={{ uri: 'https://picsum.photos/120?random=2' }} style={styles.foto} />
          <Image source={{ uri: 'https://picsum.photos/120?random=3' }} style={styles.foto} />
          <Image source={{ uri: 'https://picsum.photos/120?random=4' }} style={styles.foto} />
          <Image source={{ uri: 'https://picsum.photos/120?random=5' }} style={styles.foto} />
        </ScrollView>





        <Text style={styles.nombre}>Historia falsa</Text>


        <Text style={styles.descripcion}>La lluvia había caído sin tregua durante tres días seguidos sobre los tejados de piedra gris, borrando los límites entre el cielo y el mar hasta convertir el puerto en una mancha difusa de humo y salitre, mientras en el interior del viejo faro el reloj de péndulo marcaba con terquedad cada segundo que pasaba sin noticias del barco que debía haber arribado al alba; el guardián, con las manos marcadas por décadas de ajustar lentes de cristal y limpiar hollín de las lámparas de aceite, observaba el horizonte oscuro a través del vidrio empañado, sabiendo que en aquellas aguas traicioneras una sola ráfaga de viento del sur bastaba para desviar el rumbo de cualquier embarcación y obligar a su tripulación a luchar contra las corrientes hasta el amanecer, así que encendió el fanal auxiliar con la esperanza de que su destello ámbar lograra atravesar la densa cortina de bruma que envolvía los acantilados, recordó entonces las cartas náuticas extendidas sobre la mesa de roble donde las rutas seguras estaban trazadas con tinta roja junto a las advertencias de los arrecifes sumergidos, bajó con paso lento la escalera de caracol cuyo hierro frío resonaba bajo sus botas empapadas, revisó el barómetro de bronce cuya aguja seguía descendiendo hacia la marca de tormenta, abrió la pesada puerta de madera que daba al muelle desierto donde solo las gaviotas buscaban refugio bajo los aleros de las bodegas abandonadas, y se quedó allí inmóvil escuchando el rugido constante de las olas contra el rompeolas mientras el primer relámpago de la madrugada iluminaba por un instante la silueta de una vela rasgada en la distancia.</Text>

      </ScrollView>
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
  scroll: {
    flex: 1, // La "ventana" del scroll ocupa el espacio que dejan Header y Footer
  },
  container: {
    flexGrow: 1, // Ocupa todo el espacio que dejan Header y Footer (empuja el Footer abajo)
    alignItems: 'center', // Centra los hijos horizontalmente
    justifyContent: 'center', // Centra los hijos verticalmente
    gap: 8, // Espacio entre cada hijo
    paddingHorizontal: 16,
    paddingVertical: 24,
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
  galeria: {
    alignSelf: 'stretch', // Ocupa todo el ancho (ignora el alignItems: 'center' del padre)
  },
  galeriaContenido: {
    gap: 8, // Espacio entre cada foto
  },
  foto: {
    width: 120, // Ancho de cada foto
    height: 120, // Alto de cada foto
    borderRadius: 12, // Esquinas redondeadas
  },
});
