import { Pressable, StyleSheet, Text } from 'react-native'; // Componentes básicos de React Native

// Tipo de las props: describe QUÉ datos recibe el componente desde afuera
type BotonProps = {
  texto: string; // Texto que se muestra dentro del botón (obligatorio)
  onPress: () => void; // Función que se ejecuta al tocarlo (obligatoria)
  color?: string; // Color de fondo (el "?" significa opcional)
};

/**
 * Botón reutilizable.
 * Recibe el texto, la acción al tocarlo y, opcionalmente, un color de fondo.
 * Uso: <Boton texto="Guardar" onPress={() => ...} color="green" />
 */
export default function Boton({ texto, onPress, color = '#208AEF' }: BotonProps) { // Desestructura las props; color tiene valor por defecto
  return ( // Lo que devuelve la función es lo que se dibuja
    // Pressable: zona tocable. onPress ejecuta la función que llega por props.
    // style recibe { pressed } y devuelve una lista de estilos que se combinan:
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton, // Estilo base (padding y bordes)
        { backgroundColor: color }, // Color que llega por props
        pressed && styles.botonPresionado, // Solo mientras se mantiene presionado
      ]}
    >
      {/* El texto viene de la prop "texto" */}
      <Text style={styles.botonTexto}>{texto}</Text>
    </Pressable>
  );
}

// Estilos del botón
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos del componente
  boton: {
    paddingVertical: 10, // Espacio interno arriba y abajo
    paddingHorizontal: 24, // Espacio interno a los lados
    borderRadius: 8, // Esquinas redondeadas
  },
  botonPresionado: {
    opacity: 0.6, // Semitransparente mientras se presiona
  },
  botonTexto: {
    color: 'white', // Texto blanco
    fontWeight: '600', // Semi-negrita
  },
});
