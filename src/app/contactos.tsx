import Boton from '@/components/Boton'; // Nuestro botón reutilizable
import Footer from '@/components/Footer'; // Nuestro pie de página
import Header from '@/components/Header'; // Nuestro encabezado
import { useEffect, useState } from 'react'; // useState: guardar estado. useEffect: ejecutar código al entrar o cuando algo cambia
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native'; // Alert: cuadro de diálogo nativo. TextInput: campo donde el usuario escribe

// Tipo de cada contacto: describe la forma de cada elemento de la lista
type Contacto = {
  id: string; // Identificador único (FlatList lo usa para saber qué elemento es cuál)
  nombre: string; // Nombre del contacto
  telefono: string; // Número de teléfono
  email: string; // Correo electrónico
};

// Contactos con los que EMPIEZA la lista (luego se pueden agregar más desde el formulario)
const CONTACTOS_INICIALES: Contacto[] = [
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
 * Muestra un formulario para agregar contactos y la lista con FlatList.
 */
export default function Contactos() { // export default: Expo Router usa esta función como la pantalla
  // ---------- 1. ESTADOS ----------
  // La lista ahora es ESTADO: así, al agregar un contacto, la pantalla se redibuja
  const [contactos, setContactos] = useState(CONTACTOS_INICIALES);

  // Un estado por cada campo del formulario: guarda lo que el usuario va escribiendo
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(''); // Mensaje de error ('' = no hay error)
  const [segundos, setSegundos] = useState(0); // Segundos que lleva el usuario en esta pantalla

  // ---------- 2. EFECTOS (siempre después de los estados) ----------
  // Alerta al entrar a la pantalla ([] = se ejecuta una sola vez)
  useEffect(() => {
    // Alert.alert(título, mensaje): muestra el cuadro de diálogo nativo (no funciona en web)
    Alert.alert('⚠️ Atención', 'Los contactos que agregues se borran al cerrar la app');
  }, []);

  // Alerta si hay más de 12 contactos ([contactos] = se ejecuta cada vez que cambia la lista)
  useEffect(() => {
    if (contactos.length > 12) { // Solo avisa si la lista es grande
      // Template string (backticks `): ${...} inserta el valor dentro del texto
      Alert.alert('📋 Lista grande', `Ya tienes ${contactos.length} contactos`);
    }
  }, [contactos]);

  // Contador de segundos: arranca al entrar y se apaga al salir de la pantalla
  useEffect(() => {
    // setInterval ejecuta la función cada 1000 ms (1 segundo) y devuelve su identificador
    const intervalo = setInterval(() => {
      setSegundos((s) => s + 1); // Forma con función: usa el valor ACTUAL (evita quedarse pegado en 1)
    }, 1000);

    // Limpieza (cleanup): React la ejecuta al salir de la pantalla y apaga el intervalo
    return () => clearInterval(intervalo);
  }, []); // [] = el intervalo se crea una sola vez

  // ---------- 3. FUNCIONES ----------
  /**
   * Agrega un contacto nuevo con lo escrito en el formulario.
   * Se ejecuta al tocar "Agregar". Si falta el nombre o el teléfono, muestra un error.
   */
  function agregarContacto() {
    // Si falta el nombre o el teléfono (|| = basta con que falte uno), muestra un error y no agrega nada
    if (nombre.trim() === '' || telefono.trim() === '') {
      setError('El nombre y el telefono son Obligatorios'); // Guarda el mensaje para mostrarlo
      return; // Sale de la función: lo de abajo no se ejecuta
    }

    const nuevo: Contacto = { // Crea el contacto con lo que hay en los campos
      id: String(Date.now()), // Id único: la fecha/hora actual en milisegundos
      nombre: nombre.trim(), // trim() quita espacios al inicio y al final
      telefono: telefono.trim(),
      email: email.trim(),
    };

    setContactos([nuevo, ...contactos]); // Nuevo arreglo: el nuevo primero + todos los anteriores (...)

    setNombre(''); // Limpia los campos para escribir otro
    setTelefono('');
    setEmail('');
    setError(''); // Borra el mensaje de error (si había uno)
  }

  /**
   * Pide confirmación y, si el usuario acepta, elimina el contacto de la lista.
   * Recibe el contacto completo para poder mostrar su nombre en la alerta.
   */
  function eliminarContacto(contacto: Contacto) {
    Alert.alert(
      'Borrar contacto', // Título de la alerta
      `¿Seguro que quieres borrar a ${contacto.nombre}?`, // Mensaje con el nombre (template string)
      [
        // Botón Cancelar: sin onPress, solo cierra la alerta
        { text: 'Cancelar', style: 'cancel' },
        // Botón Borrar: en rojo (iOS); al tocarlo, recién ahí se elimina el contacto
        // filter crea un arreglo nuevo con todos MENOS el contacto que tiene ese id
        { text: 'Borrar', style: 'destructive', onPress: () => setContactos(contactos.filter((c) => c.id !== contacto.id)) },
      ]
    );
  }

  // ---------- 4. LO QUE SE DIBUJA ----------
  return ( // Lo que devuelve la función es lo que se dibuja en pantalla
    // Contenedor principal: ocupa toda la pantalla
    <View style={styles.pantalla}>
      {/* Encabezado con el título de esta pantalla */}
      <Header titulo="Contactos" />

      {/* Formulario: un TextInput por campo + botón para agregar */}
      <View style={styles.formulario}>
        {/* value: lo que muestra el campo. onChangeText: se ejecuta con cada letra que escribes */}
        <TextInput
          style={styles.input}
          placeholder="Nombre" // Texto gris de ayuda cuando el campo está vacío
          value={nombre}
          onChangeText={setNombre}
        />
        {/* keyboardType="phone-pad": en el celular abre el teclado numérico */}
        <TextInput
          style={styles.input}
          placeholder="Teléfono"
          value={telefono}
          onChangeText={setTelefono}
          keyboardType="phone-pad"
        />
        {/* keyboardType="email-address": teclado con @ ; autoCapitalize="none": sin mayúscula inicial */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Mensaje de error: solo aparece si error no está vacío */}
        {error !== '' && <Text style={styles.error}>{error}</Text>}

        {/* Pasamos la función SIN paréntesis: Boton la ejecutará al tocarlo */}
        <Boton texto="Agregar" onPress={agregarContacto} />
      </View>

      {/* FlatList recibe los datos y una función que dibuja cada elemento */}
      <FlatList
        ListHeaderComponent={() => ( // Arriba de la lista: total de contactos y tiempo en pantalla
          // View: un componente solo puede retornar UN elemento, así que envolvemos los dos Text
          <View>
            {/* Total de contactos */}
            <Text style={styles.total}>{contactos.length} contactos</Text>
            {/* Se actualiza cada segundo gracias al intervalo del useEffect */}
            <Text style={styles.total}>Llevas {segundos} segundos en Contactos</Text>
          </View>
        )}
        data={contactos} // Ahora usa el ESTADO, no la constante
        keyExtractor={(item) => item.id} // Qué campo usar como clave única de cada fila
        renderItem={({ item }) => ( // Cómo se dibuja CADA elemento (item = un contacto)
          <View style={styles.fila}>
            {/* Círculo con la inicial del nombre */}
            <View style={styles.avatar}>
              <Text style={styles.inicial}>{item.nombre[0]}</Text>
            </View>
            {/* Nombre, teléfono y email, uno debajo del otro (flex: 1 ocupa el espacio libre) */}
            <View style={styles.datos}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.telefono}>{item.telefono}</Text>
              <Text style={styles.telefono}>{item.email}</Text>
            </View>
            {/* Botón para eliminar: le pasamos el contacto completo (item) para mostrar su nombre en la alerta */}
            <Boton texto='Borrar' color='#999' onPress={() => eliminarContacto(item)}></Boton>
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
    color: '#0f3f97', // Azul oscuro
    fontWeight: '600', // Semi-negrita
  },

  pantalla: {
    flex: 1, // Ocupa todo el alto disponible
  },
  formulario: {
    padding: 16, // Espacio interno en todos los lados
    gap: 8, // Espacio entre cada campo
    borderBottomWidth: 1, // Línea abajo para separarlo de la lista
    borderBottomColor: '#ddd', // Gris claro
  },
  input: {
    borderWidth: 1, // Borde alrededor del campo
    borderColor: '#ccc', // Gris
    borderRadius: 8, // Esquinas redondeadas
    paddingHorizontal: 12, // Espacio interno a los lados
    paddingVertical: 8, // Espacio interno arriba y abajo
    fontSize: 16, // Tamaño del texto que escribes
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
  datos: {
    flex: 1 // Ocupa todo el espacio libre de la fila (empuja el botón Borrar a la derecha)
  },
  error: {
    color: 'red' // Texto rojo para el mensaje de error
  }
});
