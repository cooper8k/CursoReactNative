import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { FlatList, StyleSheet, Text, View } from 'react-native'; // FlatList: lista optimizada para muchos elementos

// Tipo de cada contacto: describe la forma de cada elemento de la lista
type Contacto = {
  id: string; // Identificador único (FlatList lo usa para saber qué elemento es cuál)
  nombre: string; // Nombre del contacto
  telefono: string; // Número de teléfono
  email: string;
};

// Datos de la lista: un arreglo de objetos (más adelante vendrán de internet o de un formulario)
const CONTACTOS: Contacto[] = [
  { id: '1', nombre: 'Ana López', telefono: '555-1234', email: 'correo1@gamil.com' },
  { id: '2', nombre: 'Bruno Díaz', telefono: '555-5678', email: 'correo2@gamil.com' },
  { id: '3', nombre: 'Carla Méndez', telefono: '555-9012', email: 'correo3@gamil.com' },
  { id: '4', nombre: 'Diego Ruiz', telefono: '555-3456', email: 'correo4@gamil.com' },
  { id: '5', nombre: 'Elena Torres', telefono: '555-7890', email: 'correo5@gamil.com' },
  { id: '6', nombre: 'Fernando Gil', telefono: '555-2345', email: 'correo6@gamil.com' },
  { id: '7', nombre: 'Gabriela Soto', telefono: '555-6789', email: 'correo7@gamil.com' },
  { id: '8', nombre: 'Hugo Vargas', telefono: '555-0123', email: 'correo8@gamil.com' },
  { id: '9', nombre: 'Angel Prado', telefono: '555-3434', email: 'correo9@gamil.com' },
  { id: '10', nombre: 'Pedro Pascal', telefono: '555-5442', email: 'correo10@gamil.com' },
  { id: '11', nombre: 'Ana De Armas', telefono: '555-3452', email: 'correo11@gamil.com' },
];

/**
 * Pantalla de contactos (ruta "/contactos").
 * Muestra una lista de contactos usando FlatList.
 */
export default function Contactos() { // export default: Expo Router usa esta función como la pantalla
  return ( // Lo que devuelve la función es lo que se dibuja en pantalla
    // Contenedor principal: ocupa toda la pantalla
    <View style={styles.pantalla}>
      {/* Encabezado con el título de esta pantalla */}
      <Header titulo="Contactos" />

      {/* FlatList recibe los datos y una función que dibuja cada elemento */}
      <FlatList
        ListHeaderComponent={() => (
          <Text style={styles.total}>{CONTACTOS.length} contactos</Text>
        )}
        data={CONTACTOS} // El arreglo con los datos
        keyExtractor={(item) => item.id} // Qué campo usar como clave única de cada fila
        renderItem={({ item }) => ( // Cómo se dibuja CADA elemento (item = un contacto)
          <View style={styles.fila}>
            {/* Círculo con la inicial del nombre */}
            <View style={styles.avatar}>
              <Text style={styles.inicial}>{item.nombre[0]}</Text>
            </View>
            {/* Nombre y teléfono, uno debajo del otro */}
            <View>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.telefono}>{item.telefono}</Text>
              <Text style={styles.telefono}>{item.email}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separador} />} // Línea entre cada fila
        style={styles.lista} // La lista ocupa el espacio libre (empuja el Footer abajo)
      />

      {/* Pie de página abajo (reutilizado) */}
      <Footer />
    </View>
  );
}

// Estilos de la pantalla de contactos
const styles = StyleSheet.create({ // StyleSheet.create agrupa todos los estilos de esta pantalla
  total: {
    paddingHorizontal: 16, // Alineado con las filas
    paddingVertical: 12, // Espacio arriba y abajo
    fontSize: 14, // Letra un poco pequeña
    color: '#0f3f97', // Gris
    fontWeight: '600', // Semi-negrita
  },

  pantalla: {
    flex: 1, // Ocupa todo el alto disponible
  },
  lista: {
    flex: 1, // Ocupa todo el espacio que dejan Header y Footer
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
    backgroundColor: '#dd0505', // Rojo, igual que el Header
    alignItems: 'center', // Centra la inicial horizontalmente
    justifyContent: 'center', // Centra la inicial verticalmente
  },
  inicial: {
    color: 'white', // Letra blanca
    fontSize: 18, // Letra mediana
    fontWeight: 'bold', // Negrita
  },
  nombre: {
    fontSize: 16, // Letra normal
    fontWeight: '600', // Semi-negrita
  },
  telefono: {
    fontSize: 14, // Letra un poco más pequeña
    color: '#666', // Gris
  },
  separador: {
    height: 1, // Línea de 1 punto de alto
    backgroundColor: '#ddd', // Gris claro
    marginLeft: 72, // Empieza después del avatar (16 + 44 + 12)
  },
});
