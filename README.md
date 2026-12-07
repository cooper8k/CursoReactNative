# 📱 Curso React Native: mi primera app

Mini curso práctico para aprender **React Native** desde cero, construyendo una app real paso a paso con **Expo** y **TypeScript**.

Este README es el **apunte completo del curso**: cada lección tiene la explicación, el código clave, los ejercicios y los errores que fueron apareciendo por el camino. Todo el código del proyecto está comentado línea por línea.

---

## Índice

- [Tecnologías](#️-tecnologías)
- [Cómo ejecutarlo](#-cómo-ejecutarlo)
- [Estructura del proyecto](#️-estructura-del-proyecto)
- [Lección 1: Componentes básicos](#lección-1-componentes-básicos)
- [Lección 2: Estilos, estado y eventos](#lección-2-estilos-estado-y-eventos)
- [Lección 3: Componentes reutilizables (Header y Footer)](#lección-3-componentes-reutilizables-header-y-footer)
- [Lección 4: Navegación](#lección-4-navegación)
- [Lección 5: Props](#lección-5-props)
- [Lección 6: Listas con FlatList](#lección-6-listas-con-flatlist)
- [Lección 7: Formularios con TextInput](#lección-7-formularios-con-textinput)
- [Lección 8: ScrollView](#lección-8-scrollview)
- [Lección 9: useEffect y Alert](#lección-9-useeffect-y-alert)
- [Lección 10: Pedir datos a una API con fetch](#lección-10-pedir-datos-a-una-api-con-fetch)
- [Lección 11: CRUD completo (GET, POST, PUT, PATCH, DELETE)](#lección-11-crud-completo-get-post-put-patch-delete)
- [Lección 12: Pruebas con Jest](#lección-12-pruebas-con-jest)
- [Lección 13: Conectar la app a una API real (microservicio propio)](#lección-13-conectar-la-app-a-una-api-real-microservicio-propio)
- [Dudas frecuentes que surgieron](#-dudas-frecuentes-que-surgieron)
- [Errores comunes (y cómo se arreglaron)](#-errores-comunes-y-cómo-se-arreglaron)
- [Git y GitHub](#-git-y-github)
- [Próximas lecciones](#-próximas-lecciones)

---

## 🛠️ Tecnologías

- [Expo](https://expo.dev) SDK 58
- [React Native](https://reactnative.dev) 0.88 + React 19
- [Expo Router](https://docs.expo.dev/router/introduction/): navegación basada en archivos
- TypeScript
- [Jest](https://jestjs.io) + [React Native Testing Library](https://callstack.github.io/react-native-testing-library/): pruebas

## 🚀 Cómo ejecutarlo

```bash
npm install       # instala las dependencias
npx expo start    # inicia el servidor de desarrollo
```

Después escanea el código QR con la app **[Expo Go](https://expo.dev/go)** en tu celular, o pulsa `w` para abrirla en el navegador.

Para comprobar que no hay errores de tipos:

```bash
npx tsc --noEmit
```

Para revisar el estilo del código (lint):

```bash
npx eslint .      # usa eslint.config.js (ignora la carpeta example/)
```

Para correr las pruebas (Lección 12):

```bash
npm test          # se queda escuchando; sale con q
```

## 🗂️ Estructura del proyecto

```
src/
├── app/                 ← cada archivo es una pantalla (ruta)
│   ├── _layout.tsx      ← navegación (Stack)
│   ├── index.tsx        ← "/"           Inicio: saludo, contador y botones
│   ├── perfil.tsx       ← "/perfil"     Perfil: foto, galería y texto con scroll
│   ├── ajustes.tsx      ← "/ajustes"    Ajustes: botón para volver
│   ├── contactos.tsx    ← "/contactos"  Lista de contactos con formulario y alertas
│   ├── usuarios.tsx     ← "/usuarios"   CRUD de usuarios contra una API (GET/POST/PUT/PATCH/DELETE)
│   └── productos.tsx    ← "/productos"  Productos del microservicio propio en Spring
├── services/            ← llamadas HTTP (capa de servicio, NO son rutas)
│   ├── usuarios.ts      ← obtener, crear, actualizar, marcarFavorito, eliminar (JSONPlaceholder)
│   └── productos.ts     ← obtener, crear, actualizar, eliminar (Spring en la PC)
└── components/          ← piezas reutilizables
    ├── Header.tsx       ← encabezado con menú (prop: titulo)
    ├── Footer.tsx       ← pie de página
    └── Boton.tsx        ← botón (props: texto, onPress, color)

__tests__/               ← pruebas con Jest (fuera de src/app)
├── usuarios-test.ts     ← pruebas del servicio de usuarios (fetch falso)
└── Boton-test.tsx       ← pruebas del componente Boton
```

> ⚠️ En Expo Router, **todo archivo dentro de `src/app/` se convierte en una ruta**. Por eso los componentes, estilos y utilidades van **fuera** de esa carpeta.

---

## Lección 1: Componentes básicos

📄 `src/app/index.tsx`

En React Native no hay HTML: se usan **componentes** que se convierten en elementos nativos de Android e iOS.

| Componente | Equivale a (web) | Para qué sirve |
|---|---|---|
| `View` | `div` | Contenedor |
| `Text` | `p`, `span` | **Todo** texto debe ir dentro de un `Text` |
| `Image` | `img` | Imágenes |
| `Pressable` | `button` | Zona que se puede tocar |

```tsx
// Resaltar solo una parte del texto: un Text dentro de otro
<Text>
  Hola <Text style={{ fontWeight: 'bold' }}>Angel</Text>, bienvenido
</Text>

// Imagen remota: width y height son OBLIGATORIOS
<Image source={{ uri: 'https://picsum.photos/200' }} style={{ width: 150, height: 150 }} />

// Imagen local: se carga con require()
<Image source={require('@/assets/images/icon.png')} style={{ width: 150, height: 150 }} />
```

> 💡 `@/` es un alias configurado en `tsconfig.json` que apunta a `src/`, y `@/assets/` apunta a `assets/`.

---

## Lección 2: Estilos, estado y eventos

📄 `src/app/index.tsx`

### Estilos con `StyleSheet`

```tsx
const styles = StyleSheet.create({
  h1: { fontSize: 32, fontWeight: 'bold' },
});
```

- Se parece a CSS, pero en **camelCase** (`fontSize`, no `font-size`) y **sin unidades** (`32`, no `32px`).
- Los estilos **no se heredan** como en la web.
- `gap` da espacio entre los hijos.

### Estado con `useState`

```tsx
const [saludos, setSaludos] = useState(0);
// [valorActual, funcionParaCambiarlo] = useState(valorInicial)
```

Cuando cambias el estado con `setSaludos(...)`, React **vuelve a dibujar** la pantalla. Nunca asignes directamente (`saludos = 5`).

### Eventos con `onPress`

```tsx
<Pressable
  onPress={() => setSaludos(saludos + 1)}
  style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
>
  <Text>Saludar</Text>
</Pressable>
```

`style` puede ser una función que recibe `{ pressed }`, para cambiar el aspecto mientras se mantiene presionado.

### Render condicional

```tsx
{saludos > 0 && <Text>¡Me has saludado {saludos} veces! 🎉</Text>}
```

Las llaves `{ }` permiten escribir JavaScript dentro del JSX.

### Ejercicios realizados

- ✅ Botón "Reiniciar" que vuelve el contador a 0
- ✅ Mensaje "Contador reiniciado" usando **un segundo estado** (`reiniciado`), para no confundir "nunca saludé" con "acabo de reiniciar", ya que en los dos casos el contador vale 0

```tsx
<Boton texto="Reiniciar" color="red" onPress={() => {
  setSaludos(0);        // varias acciones: () => { accion1; accion2; }
  setReiniciado(true);
}} />
{reiniciado && <Text>Contador reiniciado 🔄</Text>}
```

---

## Lección 3: Componentes reutilizables (Header y Footer)

📄 `src/components/Header.tsx`, `src/components/Footer.tsx`

Un componente es una función que devuelve JSX. Se escribe una vez y se usa en todas las pantallas:

```tsx
<View style={styles.pantalla}>
  <Header />
  <View style={styles.container}>...</View>   {/* flex: 1 → empuja el Footer abajo */}
  <Footer />
</View>
```

| Concepto | Qué hace |
|---|---|
| `flexDirection: 'row'` | Hijos en **fila**. En React Native el valor por defecto es **columna** (al revés que en la web) |
| `justifyContent: 'space-between'` | Primer hijo a la izquierda, último a la derecha |
| `flex: 1` | Ocupa todo el espacio que sobra |
| `SafeAreaView edges={['top']}` | Evita que el Header quede bajo el notch o la barra de estado |
| `SafeAreaView edges={['bottom']}` | Evita que el Footer quede bajo la barra de gestos |

En `_layout.tsx` se ocultó el header automático de Expo Router para usar el nuestro:

```tsx
<Stack screenOptions={{ headerShown: false }} />
```

> 💡 **Buena práctica:** cuando cambias un color de fondo, revisa que el texto encima se siga leyendo (contraste).

---

## Lección 4: Navegación

📄 `src/app/perfil.tsx`, `src/app/ajustes.tsx`, `src/components/Header.tsx`

### Rutas basadas en archivos

El **nombre del archivo** define la ruta. No hay que declararla en ningún sitio:

```
src/app/index.tsx    →  "/"
src/app/perfil.tsx   →  "/perfil"
src/app/ajustes.tsx  →  "/ajustes"
```

### Comparación con react-router-dom

| React Router DOM | Expo Router |
|---|---|
| `<Routes>` / `<Route>` | La estructura de archivos de `src/app/` |
| Layout con `<Outlet />` | `_layout.tsx` |
| `path="/usuario/:id"` | Archivo `usuario/[id].tsx` |
| `useParams()` | `useLocalSearchParams()` |
| `<Link to="/x">` | `<Link href="/x">` |
| `useNavigate()` | `router.push('/x')` |
| `path="*"` (404) | Archivo `+not-found.tsx` |

### Formas de navegar

```tsx
<Link href="/perfil">Perfil</Link>              // enlace normal
<Link dismissTo href="/">Inicio</Link>          // vuelve atrás hasta Inicio (no apila otra)
router.back()                                   // igual que el botón "atrás" del celular
router.push('/contactos')                       // navegar desde código (en un onPress)
```

Las pantallas se **apilan** como cartas (por eso el layout es un `Stack`). "Atrás" quita la de arriba.

### Ejercicios realizados

- ✅ Pantalla Ajustes con Header, Footer y título
- ✅ Enlace "Ajustes" en el Header
- ✅ Botón "← Volver" con `router.back()`

---

## Lección 5: Props

📄 `src/components/Boton.tsx`, `src/components/Header.tsx`

Las **props** son los datos que un componente recibe desde afuera, como los parámetros de una función.

### 1. Definir qué recibe

```tsx
type BotonProps = {
  texto: string;        // obligatoria
  onPress: () => void;  // obligatoria: una función
  color?: string;       // el ? la hace opcional
};
```

### 2. Recibirlas (desestructuración + valor por defecto)

```tsx
export default function Boton({ texto, onPress, color = '#208AEF' }: BotonProps) {
  return (
    <Pressable onPress={onPress} style={[styles.boton, { backgroundColor: color }]}>
      <Text>{texto}</Text>
    </Pressable>
  );
}
```

### 3. Pasarlas

```tsx
<Boton texto="Saludar" onPress={() => setSaludos(saludos + 1)} />
<Boton texto="Reiniciar" color="red" onPress={...} />
```

| Tipo de dato | Cómo se pasa |
|---|---|
| Texto | `texto="Hola"` (con comillas) |
| Número, función, variable | `onPress={...}` (con llaves) |

### Bonus realizado: prop `titulo` en el Header

```tsx
type HeaderProps = { titulo?: string };

export default function Header({ titulo = 'My app' }: HeaderProps) { ... }

<Header />                    // muestra "My app" (valor por defecto)
<Header titulo="Perfil" />    // muestra "Perfil"
```

> ⚠️ Crear el tipo no basta: hay que **conectarlo** a la función con `: HeaderProps`.

---

## Lección 6: Listas con FlatList

📄 `src/app/contactos.tsx`

```tsx
<FlatList
  data={contactos}                                  // 1. QUÉ datos mostrar
  keyExtractor={(item) => item.id}                  // 2. clave ÚNICA de cada elemento
  renderItem={({ item }) => <Text>{item.nombre}</Text>}  // 3. CÓMO dibujar cada uno
  ItemSeparatorComponent={() => <View style={styles.separador} />}
  ListHeaderComponent={() => <Text>{contactos.length} contactos</Text>}
/>
```

| Prop | Dónde aparece |
|---|---|
| `ListHeaderComponent` | Arriba, antes del primer elemento |
| `ItemSeparatorComponent` | Entre cada elemento |
| `ListFooterComponent` | Abajo, después del último |
| `ListEmptyComponent` | En lugar de la lista, si `data` está vacío |

### ¿Por qué FlatList y no `.map()`?

`.map()` dibuja **todos** los elementos a la vez. `FlatList` solo dibuja **los que se ven** y ya trae scroll. Con listas largas, la diferencia en rendimiento es enorme.

### Ejercicios realizados

- ✅ 11 contactos en la lista
- ✅ Campo `email` agregado al tipo y mostrado en cada fila
- ✅ Bonus: total de contactos con `ListHeaderComponent`

---

## Lección 7: Formularios con TextInput

📄 `src/app/contactos.tsx`

### TextInput controlado

```tsx
const [nombre, setNombre] = useState('');

<TextInput value={nombre} onChangeText={setNombre} placeholder="Nombre" />
```

Escribes → `onChangeText` guarda en el estado → `value` muestra el estado. Así puedes limpiar el campo con `setNombre('')`.

| Prop | Qué hace |
|---|---|
| `keyboardType="phone-pad"` | Teclado numérico |
| `keyboardType="email-address"` | Teclado con `@` |
| `autoCapitalize="none"` | Sin mayúscula inicial |

### Agregar y eliminar en un arreglo del estado

```tsx
// Agregar: crear un arreglo NUEVO (spread ...)
setContactos([nuevo, ...contactos]);

// Eliminar: filter devuelve un arreglo NUEVO sin ese elemento
setContactos(contactos.filter((c) => c.id !== id));
```

> ⚠️ `contactos.push(nuevo)` **no funciona**: React solo redibuja si recibe un arreglo **distinto**.

### Validación

```tsx
if (nombre.trim() === '' || telefono.trim() === '') {
  setError('El nombre y el teléfono son obligatorios');
  return;
}
```

| Operador | Significa | Uso |
|---|---|---|
| `&&` (Y) | Las **dos** condiciones | — |
| `\|\|` (O) | **Al menos una** | ✅ Campos obligatorios: basta con que falte uno |

### Ejercicios realizados

- ✅ Teléfono obligatorio (corrigiendo `&&` → `||`)
- ✅ Mensaje de error en rojo, que se borra con `setError('')` al agregar bien
- ✅ Bonus: botón "Borrar" en cada fila con `filter`

---

## Lección 8: ScrollView

📄 `src/app/index.tsx`, `src/app/perfil.tsx`

Un `View` **no se desplaza**: si el contenido no cabe, se corta. `ScrollView` sí.

### Un ScrollView tiene dos cajas

```tsx
<ScrollView
  style={styles.scroll}                     // la VENTANA → flex: 1
  contentContainerStyle={styles.container}  // el CONTENIDO → flexGrow: 1, alineación, gap, padding
  showsVerticalScrollIndicator={false}      // oculta la barrita de la derecha
>
```

| Va en `style` | Va en `contentContainerStyle` |
|---|---|
| `flex: 1` | `flexGrow: 1`, `alignItems`, `justifyContent`, `gap`, `padding` |

- **`flexGrow: 1`** (y no `flex: 1`) en el contenido: crece **al menos** hasta llenar la ventana, pero puede ser más largo. Con `flex: 1` el scroll no funciona.
- `alignItems` / `justifyContent` en `style` provocan un **error al ejecutar**.

### ScrollView horizontal (galería)

```tsx
<ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ alignSelf: 'stretch' }}>
  <Image source={{ uri: 'https://picsum.photos/120?random=1' }} style={styles.foto} />
  ...
</ScrollView>
```

- `horizontal` equivale a `horizontal={true}`.
- `?random=1`, `?random=2`... hacen que cada URL sea distinta y así no se repite la misma foto.
- `alignSelf: 'stretch'` hace que un hijo ignore el `alignItems: 'center'` del padre y ocupe todo el ancho.

### ScrollView vs FlatList

| | Úsalo para |
|---|---|
| `ScrollView` | Contenido fijo y variado (textos, botones, imágenes) |
| `FlatList` | Listas de datos, sobre todo largas |

> ⚠️ No pongas una `FlatList` dentro de un `ScrollView` **de la misma dirección**. Uno vertical con otro horizontal dentro sí está bien (como las filas de Netflix).

### Ejercicios realizados

- ✅ ScrollView en Inicio y en Perfil
- ✅ `showsVerticalScrollIndicator={false}`
- ✅ Bonus: galería horizontal de 5 fotos en Perfil

---

## Lección 9: useEffect y Alert

📄 `src/app/contactos.tsx`

`onPress` ejecuta código cuando el usuario **toca algo**. `useEffect` lo ejecuta en respuesta a la **pantalla misma**: cuando aparece o cuando cambia un valor.

### Anatomía de `useEffect`

```tsx
useEffect(() => {
  // 1. El efecto: código que se ejecuta

  return () => {
    // 2. (Opcional) Limpieza: se ejecuta al salir de la pantalla
  };
}, [dependencias]); // 3. ¿Cuándo se vuelve a ejecutar?
```

| Dependencias | Cuándo se ejecuta | Uso típico |
|---|---|---|
| `[]` | **Una vez**, al entrar a la pantalla | Aviso inicial, cargar datos |
| `[contactos]` | Al entrar **y cada vez que cambia** `contactos` | Reaccionar a cambios |
| *(sin arreglo)* | En **cada** render | ⚠️ Casi nunca (bucles infinitos) |

| Compose | React Native |
|---|---|
| `LaunchedEffect(Unit) { }` | `useEffect(() => { }, [])` |
| `LaunchedEffect(contactos) { }` | `useEffect(() => { }, [contactos])` |
| `DisposableEffect { onDispose { } }` | el `return () => { }` del efecto |

> ⚠️ **Reglas de los Hooks:** `useState` y `useEffect` van **solo en el nivel superior del componente**. Nunca dentro de una función (como `agregarContacto`), un `if` o un `for`.

**Orden del componente:** 1️⃣ estados → 2️⃣ efectos → 3️⃣ funciones → 4️⃣ `return`. Un efecto con `[contactos]` **debe ir después** del `useState` de `contactos`.

### `Alert`: el cuadro de diálogo nativo

```tsx
import { Alert } from 'react-native';

// Simple: título + mensaje (trae un botón OK)
Alert.alert('⚠️ Atención', 'Los contactos que agregues se borran al cerrar la app');

// Con botones: tercer parámetro
Alert.alert('Borrar contacto', `¿Seguro que quieres borrar a ${contacto.nombre}?`, [
  { text: 'Cancelar', style: 'cancel' },                       // solo cierra
  { text: 'Borrar', style: 'destructive', onPress: () => ... }, // rojo en iOS; ejecuta la acción
]);
```

- Con **un solo** parámetro, ese texto se muestra como **título**.
- 📱 `Alert.alert` **no funciona en web**: pruébalo en Expo Go o en un emulador.

### Template strings

```tsx
'Ya tienes ${contactos.length} contactos'  // ❌ comillas simples: muestra ${...} tal cual
`Ya tienes ${contactos.length} contactos`  // ✅ backticks: inserta el valor
```

### Limpieza y el closure obsoleto

```tsx
useEffect(() => {
  const intervalo = setInterval(() => {
    setSegundos((s) => s + 1);          // ✅ usa el valor ACTUAL
    // setSegundos(segundos + 1);       // ❌ se queda en 1
  }, 1000);

  return () => clearInterval(intervalo); // al salir de la pantalla, apaga el intervalo
}, []);
```

- **Sin limpieza**, el intervalo sigue corriendo al salir de la pantalla (fuga de memoria), y se acumula uno nuevo cada vez que entras.
- **Closure obsoleto:** con `[]`, el efecto se crea una sola vez y "fotografía" `segundos = 0`. La forma con función `(s) => s + 1` le pide a React el valor actual.
- 💡 **Rendimiento:** el contador redibuja toda la pantalla cada segundo. Lo ideal es moverlo a su propio componente (`<Cronometro />`).

### Ejercicios realizados

- ✅ Alerta al entrar a Contactos (`useEffect` con `[]`)
- ✅ Alerta cuando hay más de 12 contactos (`useEffect` con `[contactos]`)
- ✅ Confirmación antes de borrar (`Alert` con botones Cancelar / Borrar)
- ✅ Bonus: contador "Llevas X segundos en Contactos" con `setInterval` y limpieza

---

## Lección 10: Pedir datos a una API con fetch

📄 `src/app/usuarios.tsx`, `src/components/Header.tsx`

Los datos ya no están escritos en el código: se piden a un **servidor**. Usamos [JSONPlaceholder](https://jsonplaceholder.typicode.com/users), una API pública de prueba que devuelve JSON igual que un `@RestController` de Spring.

### `fetch` + `async / await`

```tsx
async function cargarUsuarios() {                // async ≈ suspend fun en Kotlin
  const respuesta = await fetch(url);            // 1. Petición GET (espera SIN congelar la app)
  const datos: Usuario[] = await respuesta.json(); // 2. Lee el cuerpo y lo convierte en objetos
}
```

| Tú ya conoces | Aquí |
|---|---|
| Spring `RestTemplate.getForObject(...)` | `fetch(url)` + `.json()` |
| Kotlin `suspend fun` / `delay(1500)` | `async function` / `await new Promise((r) => setTimeout(r, 1500))` |
| DTO / `data class` | `type Usuario = { ... }` (nombres **iguales** al JSON) |

### Manejo de errores

```tsx
try {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {                            // ⚠️ fetch NO falla con 404/500
    throw new Error(`Error ${respuesta.status}`); // lo lanzamos nosotros → catch
  }
  setUsuarios(await respuesta.json());
} catch (e) {
  setError('No se pudieron cargar los usuarios');
} finally {
  setCargando(false);                             // SIEMPRE: si no, la ruedita gira para siempre
}
```

- `fetch` solo lanza error si **no hay conexión**. Con 404 o 500 hay que revisar `respuesta.ok` (status 200-299).
- **Probar errores a propósito:** URL mala (`/userss`) o modo avión.

### Los 3 estados de una pantalla con datos

```tsx
const [usuarios, setUsuarios] = useState<Usuario[]>([]); // <Usuario[]>: tipo explícito porque empieza vacío
const [cargando, setCargando] = useState(true);
const [error, setError] = useState('');
```

```tsx
{cargando ? (
  <ActivityIndicator size="large" />              // ⏳ cargando
) : error !== '' ? (
  <Text style={styles.error}>{error}</Text>       // ❌ error
) : (
  <FlatList data={usuarios} ... />                // ✅ listo
)}
```

- **Ternario `? :`** = "si esto, A; si no, B". Encadenado ≈ `when { }` de Kotlin.
- Usamos ternario (y no `if (cargando) return ...`) para que **Header y Footer se vean siempre**.
- `ActivityIndicator` es la ruedita de carga (≈ `CircularProgressIndicator`).

### `useEffect` no puede ser `async`

```tsx
useEffect(async () => { ... }, []);   // ❌
useEffect(() => { cargarUsuarios(); }, []); // ✅ la función async va aparte
```

### Reintentar

`cargarUsuarios` resetea **su propio estado** al empezar (`setCargando(true)` + `setError('')`), así cualquiera puede llamarla: el `useEffect` al entrar o el botón `<Boton texto="Reintentar" onPress={cargarUsuarios} />`.

### Ejercicios realizados

- ✅ Pantalla Usuarios con `fetch`, `try/catch/finally` y `FlatList`
- ✅ Estados de cargando (`ActivityIndicator`) y error, probados con URL mala y retraso artificial
- ✅ Link "Usuarios" en el Header (accesible desde cualquier pantalla)
- ✅ Bonus: botón "Reintentar"

---

## Lección 11: CRUD completo (GET, POST, PUT, PATCH, DELETE)

📄 `src/services/usuarios.ts`, `src/app/usuarios.tsx`

### Capa de servicio

Todas las llamadas HTTP viven en `src/services/usuarios.ts` (fuera de `src/app/`, `.ts` porque no tiene JSX). La pantalla solo llama funciones: no sabe de URLs, headers ni `respuesta.ok`. **Pantalla ≈ Controller, servicio ≈ cliente HTTP.** Si mañana cambias a tu API Spring, solo cambia `BASE_URL`.

```ts
const BASE_URL = 'https://jsonplaceholder.typicode.com';

export type Usuario = { id: number; name: string; email: string; phone: string; favorito?: boolean };
export type NuevoUsuario = Omit<Usuario, 'id'>; // ≈ DTO de creación (sin id)

export async function obtenerUsuarios(): Promise<Usuario[]> { ... }          // GET
export async function crearUsuario(datos: NuevoUsuario): Promise<Usuario> { ... } // POST
export async function actualizarUsuario(u: Usuario): Promise<Usuario> { ... }    // PUT
export async function marcarFavorito(id: number, favorito: boolean) { ... }      // PATCH
export async function eliminarUsuario(id: number): Promise<void> { ... }         // DELETE
```

- `export` / `import { ..., type Usuario }`: compartir funciones y tipos entre archivos.
- `Promise<T>`: lo que devuelve una función `async` (≈ `suspend fun ...: T`, `CompletableFuture<T>`).
- `Omit<T, 'campo'>`: el tipo sin ese campo. `Partial<T>`: todos los campos opcionales.
- El servicio **lanza** errores (sin `try/catch`); la pantalla decide qué mostrar.

### Cada método en la pantalla

| Método | Acción | Cambio en el estado |
|---|---|---|
| **GET** | Al entrar / Reintentar | `setUsuarios(datos)` |
| **POST** | Botón "Crear" | `setUsuarios((lista) => [nuevo, ...lista])` (agregar) |
| **PUT** | "Editar" → "Guardar" | `lista.map((u) => u.id === act.id ? act : u)` (reemplazar) |
| **PATCH** | Estrella ⭐ | `lista.map((u) => u.id === id ? { ...u, favorito } : u)` (un campo) |
| **DELETE** | "Borrar" + confirmación | `lista.filter((u) => u.id !== id)` (quitar) |

- **Primero el servidor, después la pantalla:** `await` a la API y recién ahí se cambia el estado. Si falla, la pantalla no muestra un cambio falso.
- **Después de un `await`, usa la forma con función** `setUsuarios((lista) => ...)` (evita el closure obsoleto).

### PUT vs PATCH

| | PUT | PATCH |
|---|---|---|
| Qué mandas | El objeto **completo** (`{ ...editando, name, email }`) | **Solo** lo que cambia (`{ favorito }`) |
| Si falta un campo | Una API real lo **borra** | No se toca |
| Caso típico | Formulario de edición | Interruptor (favorito, activo, leído) |

### Un formulario para crear y editar

```tsx
const [editando, setEditando] = useState<Usuario | null>(null); // null = modo crear

{editando ? (
  <View style={styles.botones}>
    <Boton texto="Guardar" onPress={guardarEdicion} />   // PUT
    <Boton texto="Cancelar" onPress={limpiarFormulario} />
  </View>
) : (
  <Boton texto="Crear" onPress={crear} />               // POST
)}
```

- `Usuario | null` ≈ `Usuario?` en Kotlin.
- `if (!editando) return;` → después de esa línea TypeScript sabe que `editando` no es `null` (≈ smart cast).
- El formulario va **fuera** de la `FlatList`: dentro de un `ListHeaderComponent={() => ...}` el teclado se cierra con cada letra.

### Otros conceptos

- **`hitSlop={10}`** en un `Pressable`: agranda el área táctil sin cambiar cómo se ve.
- **`!usuario.favorito`**: invierte el valor (`undefined → true`, `true → false`) = alternar (*toggle*).
- **`catch { }`** sin `(e)` es válido si no usas el error.

### ⚠️ Limitaciones de la API falsa (JSONPlaceholder)

- No guarda nada: al volver a entrar, todo vuelve a como estaba.
- El POST siempre devuelve `id: 11` → usamos `{ ...creado, id: Date.now() }` para no repetir keys.
- Editar un usuario creado en la app da **error 500** (no existe en el servidor). El `catch` lo maneja.
- La respuesta del PATCH trae los datos originales del servidor → solo cambiamos `favorito` en la pantalla.

Con una API propia (Spring + PostgreSQL) nada de esto pasa.

### Ejercicios realizados

- ✅ Parte A: capa de servicio, GET con el servicio y DELETE con confirmación
- ✅ Parte B: formulario para crear (POST)
- ✅ Parte C: editar con el mismo formulario (PUT)
- ✅ Bonus: marcar favorito con la estrella (PATCH)

---

## Lección 12: Pruebas con Jest

Una **prueba** (test) es código que revisa que otro código hace lo que debe. Si mañana cambias algo y lo rompes sin darte cuenta, la prueba falla y te avisa.

> 🧠 Si vienes de Java: **Jest ≈ JUnit + Mockito**, en una sola herramienta.

### Configuración paso a paso

#### Paso 1: Instalar los paquetes

```bash
npx expo install jest-expo jest @types/jest @testing-library/react-native "--" --dev
```

| Paquete | Para qué sirve |
|---|---|
| `jest` | El motor de pruebas: encuentra los tests, los ejecuta y muestra el resultado (≈ JUnit) |
| `jest-expo` | Configuración de Jest lista para Expo: sabe leer TypeScript, JSX y los módulos nativos |
| `@types/jest` | Los **tipos** de TypeScript: sin ellos `describe`, `test` o `expect` salen en rojo |
| `@testing-library/react-native` | Sirve para probar **componentes**: los dibuja, busca textos y simula toques |

- `"--" --dev` le pasa `--dev` a npm para guardarlos en **`devDependencies`**: solo se usan al desarrollar y **no van dentro de la app**.
- Se usa `npx expo install` (y no `npm install`) porque elige las versiones compatibles con el SDK de Expo. Por ejemplo, `jest-expo` **58** va con Expo SDK **58**.

> ⚠️ **Si `expo install` falla en Windows** con *Cannot find module '...\node_modules\npm\bin\npm-cli.js'*, instala con npm directamente. Usa las mismas versiones que Expo eligió (aparecen en el `package.json`):
>
> ```bash
> npm install --save-dev jest-expo@~58.0.16 jest@~30.5.2 @types/jest@30.0.0 @testing-library/react-native
> ```
>
> Si los paquetes quedaron en `dependencies`, este comando también los mueve a `devDependencies`.

#### Paso 2: `package.json`, el script y el preset

```json
"scripts": {
  "lint": "expo lint",
  "test": "jest --watchAll"
},
"jest": {
  "preset": "jest-expo"
},
```

- **`"test": "jest --watchAll"`** crea el comando `npm test`. Con `--watchAll`, Jest se queda escuchando y **vuelve a correr las pruebas cada vez que guardas** un archivo. Se sale con `q`.
- **`"jest": { "preset": "jest-expo" }`** le dice a Jest: "este es un proyecto de Expo, usa su configuración". Sin esto, Jest no entiende el código de React Native y falla.
- ⚠️ Cuidado con las **comas**: en JSON cada elemento lleva coma **excepto el último**.

#### Paso 3: `tsconfig.json`, los tipos de Jest

```json
"compilerOptions": {
  "strict": true,
  "types": ["jest"],
  ...
}
```

- Le dice a TypeScript que cargue los tipos de Jest. Así `describe`, `test`, `expect`, `beforeEach` y `jest.fn()` existen en el editor, con autocompletado.
- Sin esta línea, el editor muestra *Cannot find name 'describe'*, aunque las pruebas igual correrían.

#### Paso 4: ¿Dónde van los tests?

```
__tests__/              ← en la raíz del proyecto, FUERA de src/app
└── usuarios-test.ts    ← el nombre termina en -test.ts (o -test.tsx si hay JSX)
```

- Jest busca solo los archivos dentro de `__tests__/` y los que terminan en `-test`, `.test` o `.spec`.
- **Nunca dentro de `src/app/`**, porque Expo Router convertiría el test en una pantalla.
- Separar los tests del código es la misma idea que `src/main` y `src/test` en Maven.

#### Paso 5: Correr las pruebas

```bash
npm test
```

```
PASS  __tests__/usuarios-test.ts
PASS  __tests__/Boton-test.tsx
Tests: 5 passed, 5 total
```

### Anatomía de un test: preparar, actuar, comprobar

Cada test sigue el patrón **AAA**:

```ts
test('devuelve la lista de usuarios cuando el servidor responde OK', async () => {
    // ARRANGE (preparar): datos y mocks
    const usuariosFalsos = [{ id: 1, name: 'Ana', email: 'ana@mail.com', phone: '111' }];
    (fetch as jest.Mock).mockResolvedValue(respuestaFalsa(usuariosFalsos));

    // ACT (actuar): llamar a la función real
    const resultado = await obtenerUsuarios();

    // ASSERT (comprobar): ¿hizo lo que debía?
    expect(resultado).toEqual(usuariosFalsos);
});
```

### Jest vs JUnit + Mockito

| Jest | JUnit / Mockito | Qué hace |
|---|---|---|
| `describe('...', () => {})` | Clase de test | Agrupa tests relacionados |
| `test('...', async () => {})` | `@Test` | Un caso de prueba |
| `beforeEach(() => {})` | `@BeforeEach` | Se ejecuta antes de cada test |
| `jest.fn()` | `mock()` | Función falsa que recuerda cómo la llamaron |
| `.mockResolvedValue(x)` | `when(...).thenReturn(x)` | Qué devuelve el mock (como promesa) |
| `expect(a).toEqual(b)` | `assertEquals` | Mismo **contenido** (`.equals()`) |
| `expect(a).toBe(b)` | `assertSame` | **Mismo** objeto/valor (`==`) |
| `toHaveBeenCalledTimes(1)` | `verify(m, times(1))` | Cuántas veces se llamó |
| `toHaveBeenCalledWith(x)` | `verify(m).metodo(x)` | Con qué argumentos se llamó |
| `.not.toHaveBeenCalled()` | `verify(m, never())` | Nunca se llamó |
| `await expect(p).rejects.toThrow('msg')` | `assertThrows` | La promesa falla con ese error |

### Probar un servicio: `fetch` falso

Los tests **no deben depender de internet**: serían lentos y fallarían si la API se cae. Por eso reemplazamos `fetch` por un mock y nosotros decidimos qué "responde el servidor":

```ts
// Respuesta falsa con lo único que usa el servicio: ok, status y json()
function respuestaFalsa(datos: unknown, ok = true, status = 200) {
    return { ok, status, json: async () => datos };
}

// Antes de cada test, fetch es un mock nuevo y limpio
beforeEach(() => {
    globalThis.fetch = jest.fn();
});
```

- **Camino feliz:** `respuestaFalsa(usuariosFalsos)`. Se comprueban los datos y la URL llamada.
- **Camino triste:** `respuestaFalsa(null, false, 404)`, con `await expect(obtenerUsuarios()).rejects.toThrow('Error 404')`.
- ⚠️ El **`await`** antes de `expect(...).rejects` es obligatorio. Sin él, el test termina antes de que la promesa falle y **pasa aunque esté mal**.
- `(fetch as jest.Mock)` le dice a TypeScript que ese `fetch` es un mock, para poder usar `mockResolvedValue`.
- Se usa **`globalThis`** y no `global`: `global` solo existe en Node y TypeScript no lo conoce.

### Probar un componente: Testing Library

```tsx
import { fireEvent, render, screen } from '@testing-library/react-native';

import Boton from '@/components/Boton';

test('llama a onPress al tocarlo', async () => {
    const alTocar = jest.fn();                               // espía
    await render(<Boton texto="Guardar" onPress={alTocar} />); // dibuja en memoria

    await fireEvent.press(screen.getByText('Guardar'));      // simula el toque

    expect(alTocar).toHaveBeenCalledTimes(1);
});
```

| Herramienta | Qué hace |
|---|---|
| `render(<X />)` | Dibuja el componente en memoria (sin teléfono). En la v14 es **asíncrono**: `await render(...)` |
| `screen.getByText('...')` | Busca el elemento con ese texto. Si no existe, **lanza error** y el test falla |
| `fireEvent.press(el)` | Simula un toque. También lleva `await` |
| `<>...</>` | Fragment: para dibujar varios componentes en un solo `render` |

> 🧠 Testing Library prueba **lo que ve y hace el usuario** ("ve *Guardar*, lo toca, pasa algo"), no cómo está hecho el componente por dentro (Pressable, estilos...). Así los tests no se rompen al cambiar detalles internos.

> 💡 **¿El test de verdad comprueba algo?** Rómpelo a propósito: cambia `'Ana'` por `'Pedro'` solo en el `expect`. Si sigue en verde, el test no sirve.

### Ejercicios realizados

- ✅ Configuración: paquetes, script `test`, preset `jest-expo` y tipos en `tsconfig.json`
- ✅ Ejercicio 1: tests del servicio `obtenerUsuarios` con `fetch` falso (OK y error 404)
- ✅ Ejercicio 2: tests del componente `Boton` (muestra el texto y llama a `onPress`)
- ✅ Bonus: dos botones, solo se ejecuta la función del que se toca

---

## Lección 13: Conectar la app a una API real (microservicio propio)

Hasta ahora usábamos JSONPlaceholder, una API falsa que no guarda nada. Ahora la app consume un **microservicio de productos en Spring Boot**, sin autenticación, que corre en la PC y guarda de verdad en la base de datos.

### El contrato de la API

| Método | Ruta | Body | Función del servicio |
|---|---|---|---|
| GET | `/api/productos` | — | `obtenerProductos()` |
| POST | `/api/productos` | `{ nombre, descripcion, precio }` | `crearProducto(datos)` |
| PUT | `/api/productos/{id}` | `{ nombre, descripcion, precio }` | `actualizarProducto(id, datos)` |
| DELETE | `/api/productos/{id}` | — | `eliminarProducto(id)` |

Se copia el **mismo patrón** de la Lección 11 (`src/services/usuarios.ts`) y se adapta a los campos de la API nueva:

```ts
export type Producto = { id: number; nombre: string; descripcion: string; precio: number };
export type NuevoProducto = Omit<Producto, 'id'>; // ≈ DTO de entrada: sin id
```

- **De `curl` a `fetch`:** `-X POST` es `method`, `-H` es `headers` y `-d` es `body`. Es la misma petición.
- **PUT con el id en la URL y los datos sin id en el body**, así que `actualizarProducto` recibe los dos por separado.
- **DELETE sin `.json()`:** Spring responde vacío (204) y leer un body vacío lanza *Unexpected end of JSON input*.

### ⚠️ `localhost` no funciona desde el celular

En el celular, `localhost` es **el propio celular**, no la PC. Por eso se usa la **IP de la PC en el WiFi**:

```ts
const BASE_URL = 'http://192.168.101.18:8080/api/productos';
```

- La IP se ve con `ipconfig` → "Dirección IPv4". Si cambias de WiFi, cambia la IP.
- El celular tiene que estar en el **mismo WiFi** que la PC.
- Si aun así no conecta, puede ser el **Firewall de Windows**, que bloquea el puerto 8080.
- **CORS**: solo afecta al **navegador** (`w`). En Expo Go no importa. Para probar en la web, el controller de Spring necesita `@CrossOrigin`.

### Rutas tipadas de Expo Router

Al crear `src/app/productos.tsx`, el `<Link href="/productos">` daba error de TypeScript. Expo Router genera la lista de rutas válidas (`.expo/types/router.d.ts`) **solo cuando el servidor está corriendo**. Solución: `npx expo start` (y si sigue en rojo, *TypeScript: Restart TS Server* en VS Code).

### Menú con scroll horizontal

Con 5 enlaces el menú del Header no cabía en el celular, así que quedó dentro de un `ScrollView horizontal`:

```tsx
<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.menu}>
  {/* ...Links... */}
</ScrollView>
```

### Parte B: crear, editar y borrar

Es el mismo patrón de la Lección 11, pero ahora **el servidor guarda de verdad**. Un solo formulario sirve para crear y para editar. El estado `editando` decide cuál de los dos modos está activo:

```tsx
const [precio, setPrecio] = useState('');                         // El precio es TEXTO en el formulario
const [editando, setEditando] = useState<Producto | null>(null);  // null = modo crear
```

```tsx
{editando ? (
    <View style={styles.botones}>
        <Boton texto="Guardar" onPress={guardarEdicion} />   {/* PUT */}
        <Boton texto="Cancelar" onPress={limpiarFormulario} />
    </View>
) : (
    <Boton texto="Crear" onPress={crear} />                  {/* POST */}
)}
```

#### El precio: texto en el formulario, número en la API

El `TextInput` solo maneja **strings**, pero la API espera `precio: number`. Hay que convertirlo en los dos sentidos:

| Momento | Conversión | Ejemplo |
|---|---|---|
| Al **enviar** (crear / guardar) | `Number(precio.replace(',', '.'))` | `"1,5"` → `1.5` |
| Al **editar** (llenar el formulario) | `String(producto.precio)` | `1.5` → `"1.5"` |
| Al **mostrar** en la lista | `item.precio.toFixed(2)` | `1.5` → `"1.50"` |

Si escriben `abc`, `Number('abc')` da `NaN`, y `JSON.stringify` lo envía como `null`. Por eso se valida **antes** de llamar al servidor:

```tsx
const precioNumero = Number(precio.replace(',', '.'));
// isNaN: true si no es un número válido. También rechazamos 0 o negativos
if (isNaN(precioNumero) || precioNumero <= 0) {
    Alert.alert('Precio inválido', 'Escribe un precio mayor a 0. Ej: 1.40');
    return; // ⚠️ Sin return, el Alert se muestra pero la función SIGUE y envía el NaN
}
```

- `keyboardType="decimal-pad"` en el input del precio abre el teclado numérico.
- `Alert.alert` **no detiene** la función. Lo único que la corta es `return` (igual que en Java).

#### Ya no hace falta el truco de `Date.now()`

Con JSONPlaceholder usábamos `{ ...creado, id: Date.now() }` porque siempre devolvía `id: 11`. **Con una API real eso es un error**: el producto quedaría en pantalla con un id que no existe en la base de datos, y editarlo o borrarlo daría **404**. Lo correcto es usar lo que devuelve el servidor:

```tsx
const creado = await crearProducto({ nombre, descripcion, precio: precioNumero });
setProductos((lista) => [creado, ...lista]); // creado ya trae el id real de la BD
```

#### Actualizar la lista sin volver a pedirla

| Acción | Cómo cambia la lista |
|---|---|
| Crear (POST) | `[creado, ...lista]` lo agrega arriba |
| Editar (PUT) | `lista.map((p) => (p.id === actualizado.id ? actualizado : p))` reemplaza solo ese |
| Borrar (DELETE) | `lista.filter((p) => p.id !== id)` deja todos menos ese |

La lista solo se cambia **dentro del `try`, después del `await`**. Así, si el servidor falla, la pantalla no muestra algo que no se guardó.

#### Detalles que evitan bugs

- **`limpiarFormulario()`** vacía los campos y hace `setEditando(null)`. La usan crear, guardar, Cancelar y borrar.
- **Borrar el producto que se está editando:** si no sales del modo edición, Guardar haría un PUT a un id borrado y daría 404.
  ```tsx
  if (editando?.id === id) limpiarFormulario(); // ?. → si editando es null, no da error
  ```
- **`confirmarBorrado`:** un `Alert` con botones Cancelar/Borrar. El borrado solo ocurre si tocan "Borrar".
- **`editar` no es `async`:** solo llena el formulario, no llama al servidor.
- **Layout de la fila:** un `View` es **columna** por defecto. El precio se ve **debajo** de la descripción porque está **dentro** del `View` de `datos`; si está fuera, queda al lado (la fila tiene `flexDirection: 'row'`).

#### ¿Dónde se calcula un total con IVA?

Si más adelante hay un carrito, el **backend** calcula el total oficial (con `BigDecimal` en Java). El front solo muestra una vista previa y envía **ids y cantidades**, nunca precios ni totales. Si el front enviara el precio, cualquiera podría modificarlo.

### Ejercicios realizados

- ✅ Servicio `src/services/productos.ts` con las 4 funciones CRUD
- ✅ Parte A: pantalla `/productos` con GET, 3 estados y `ListEmptyComponent`
- ✅ Enlace en el Header con menú deslizable
- ✅ Parte B: formulario para crear (POST), editar (PUT) y borrar (DELETE) con confirmación
- ✅ Validación del precio (`isNaN`, mayor que 0) y teclado `decimal-pad`
- ✅ Precio debajo de la descripción con 2 decimales

**Bonus pendientes:**
- `leerFormulario()`: sacar la validación repetida de `crear` y `guardarEdicion` a una sola función que devuelva `NuevoProducto | null`
- Estado `guardando` para desactivar el botón mientras espera (evita crear dos veces con doble toque)

---

## ❓ Dudas frecuentes que surgieron

### ¿Los estilos van en el mismo archivo o en uno aparte?

**En el mismo `.tsx`, abajo y fuera de la función.** Es lo habitual en React Native.

```tsx
export default function Index() { ... }   // 1. componente arriba

const styles = StyleSheet.create({ ... }); // 2. estilos abajo, FUERA de la función
```

- **Fuera de la función:** si van dentro, se vuelven a crear cada vez que se redibuja la pantalla.
- **Separarlos en `Componente.styles.ts`** también es válido (es una preferencia), pero hay que ser **consistente** en todo el proyecto.
- **Estilos compartidos** (colores, tamaños) → un archivo de tema aparte.
- **Si algo visual se repite → conviértelo en componente** (como `Boton`).
- **Los archivos `.css` no funcionan** en Android ni en iOS.

### ¿Qué es un archivo `.tsx`?

**TypeScript + JSX.** Regla fácil: **si el archivo tiene etiquetas `< >` es `.tsx`; si no, `.ts`**.

### ¿Cómo se comenta en un `.tsx`?

```tsx
import { router } from 'expo-router'; // ✅ zona JavaScript: //

return (
  // ✅ todavía es JavaScript (antes del primer <): //
  <View>
    {/* ✅ dentro del JSX: {/* */} */}
    <Header />
    // ❌ esto NO es un comentario: es texto y rompe la app
  </View>
);
```

- Dentro de `{ }` (por ejemplo en un `onPress={() => { ... }}`) estás en JavaScript y puedes usar `//`.
- Pon los comentarios JSX **en la línea de arriba** del elemento, no al lado.
- `/** ... */` (JSDoc) antes de una función hace que VS Code lo muestre al pasar el mouse.

### ¿Cuándo `onPress={fn}` y cuándo `onPress={() => fn()}`?

```tsx
onPress={agregarContacto}                    // ✅ no necesita datos: se pasa por nombre
onPress={() => eliminarContacto(item.id)}    // ✅ necesita un dato: se envuelve en () =>
onPress={eliminarContacto(item.id)}          // ❌ se ejecuta al dibujar
```

### ¿`() => ( )` o `() => { }`?

```tsx
() => ( <Text>Hola</Text> )            // ✅ devuelve el Text
() => { return <Text>Hola</Text>; }    // ✅ también, con return
() => { <Text>Hola</Text> }            // ❌ no devuelve nada (no se dibuja)
```

- `( )` → para **devolver** algo que se dibuja (`renderItem`, `ListHeaderComponent`).
- `{ }` → para **ejecutar acciones** (`onPress` con varios `set...`).

### ¿Dónde va el `useState`?

**Dentro del componente, arriba, antes del `return`.** Nunca fuera de la función, ni dentro de un `if` o de un `onPress`.

### ¿Dónde están GET, POST, PUT y DELETE en `fetch`?

**GET es el valor por defecto**: por eso `fetch(url)` no muestra ningún método. Los demás se indican en el **segundo parámetro** (objeto de opciones).

| Método | Para qué | En Spring | En `fetch` |
|---|---|---|---|
| **GET** | Leer | `@GetMapping` | `fetch(url)` |
| **POST** | Crear | `@PostMapping` + `@RequestBody` | `method: 'POST'` + `body` |
| **PUT** | Reemplazar completo | `@PutMapping("/{id}")` | `method: 'PUT'` + `body` (todo el objeto) |
| **PATCH** | Modificar algunos campos | `@PatchMapping("/{id}")` | `method: 'PATCH'` + `body` (solo lo que cambia) |
| **DELETE** | Borrar | `@DeleteMapping("/{id}")` | `method: 'DELETE'` (sin body) |

```tsx
// POST: crear
const respuesta = await fetch('https://jsonplaceholder.typicode.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',   // Sin esto, Spring responde 415 Unsupported Media Type
    'Authorization': `Bearer ${token}`,  // Si la API pide JWT
  },
  body: JSON.stringify({ name: 'Angel', email: 'angel@mail.com' }), // objeto → texto JSON
});
if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`); // también aplica a POST/PUT/DELETE
const creado = await respuesta.json(); // texto JSON → objeto

// DELETE: el id va en la URL
await fetch('https://jsonplaceholder.typicode.com/users/1', { method: 'DELETE' });
```

- `JSON.stringify(obj)` convierte objeto → texto (lo contrario de `.json()`). En Spring lo hace Jackson solo.
- **Capa de servicio:** en apps reales los `fetch` no van sueltos en las pantallas, sino en `src/services/` (fuera de `src/app/`), con una `BASE_URL` única y funciones como `obtenerUsuarios()`, `crearUsuario()`, `eliminarUsuario(id)`. La pantalla ≈ Controller, el servicio ≈ cliente HTTP.
- **axios** es una alternativa a `fetch`: convierte el JSON solo y **sí** lanza error con 404/500.
- ⚠️ **JSONPlaceholder no guarda nada:** responde a POST/PUT/DELETE como si funcionaran, pero un GET posterior devuelve lo mismo. Para un CRUD real hace falta una API propia (Spring + PostgreSQL).

### ¿`useEffect` es una notificación?

No: `useEffect` decide **cuándo** se ejecuta algo, y `Alert` es **lo que se ve**. Además, hay dos tipos de aviso:

| | Alerta dentro de la app | Notificación del sistema (push) |
|---|---|---|
| Dónde aparece | Encima de la app, mientras la usas | En la barra de notificaciones, aunque la app esté cerrada |
| Cómo se hace | `Alert.alert` o `Modal` | `expo-notifications` + permisos del usuario |

---

## 🐛 Errores comunes (y cómo se arreglaron)

| Error | Causa | Solución |
|---|---|---|
| *View config not found for component `view`* | `<view>` en minúscula | `<View>`: los componentes empiezan con **mayúscula** |
| *Text strings must be rendered within a `<Text>`* | Texto suelto (o un `//`) dentro de un `View` | Meterlo en `<Text>` / comentar con `{/* */}` |
| *Too many re-renders* | `onPress={setSaludos(0)}` | `onPress={() => setSaludos(0)}` |
| *Property 'href' is missing* | Etiqueta `<Link` a medio escribir | Completar: `<Link href="/x">...</Link>` |
| *Identifier expected* | Llave `}` sobrante dentro de una etiqueta | Borrarla |
| *ScrollView child layout must be applied through contentContainerStyle* | `alignItems` en `style` del ScrollView | Moverlo a `contentContainerStyle` |
| El ScrollView no se desplaza | `flex: 1` en el contenido | `flexGrow: 1` |
| El Footer queda a media pantalla | Al View del medio le falta `flex: 1` | Agregar `style={styles.container}` |
| El mensaje de error no desaparece | No se limpia el estado | `setError('')` al agregar bien |
| La validación deja pasar campos vacíos | `&&` en lugar de `\|\|` | Usar `\|\|` |
| `ListEmptyComponent` no se ve | Prop equivocada (el autocompletado engaña) | `ListHeaderComponent` |
| `<Header titulo={123} />` no da error | El tipo estaba creado pero no conectado | `function Header(...: HeaderProps)` |
| *Invalid hook call* | `useEffect` dentro de `agregarContacto` | Moverlo al nivel superior del componente |
| Se ve `${contactos.length}` literal | Comillas simples `' '` | Backticks `` ` ` `` |
| La alerta salta con cada tecla | `useEffect` sin arreglo de dependencias | Agregar `[contactos]` |
| *Cannot access 'contactos' before initialization* | Efecto con `[contactos]` antes del `useState` | Estados primero, efectos después |
| El contador se queda en 1 | `setSegundos(segundos + 1)` dentro del intervalo | `setSegundos((s) => s + 1)` |
| Pantalla en blanco (sin error de TS) | El `return (` del JSX quedó **dentro** de `cargarUsuarios` por una `}` mal puesta | Cerrar la función antes del `return`; el `return` va al nivel de los `useState` |
| *')' expected* | Faltaba `)}` al final del ternario | Cerrar cada `(` y `{` abiertos |
| *Text strings must be rendered...* por un `;` | `)};` dentro del JSX: el `;` es texto | `)}` sin punto y coma |
| Se ve `Error [object Promise]` | `${respuesta.json()}` en el mensaje | `${respuesta.status}` |
| Espacio extra en un texto | `> {item.name}` o `Usuarios </Link>` | Sin espacios junto a las etiquetas |
| Un botón no hace nada / no aparece | La función existe pero **nadie la llama** (faltaba el botón en la fila) | Preguntarse "¿quién llama a esta función?" (VS Code la muestra en gris) |
| La explicación no aparece al pasar el mouse | Comentario `/* */` (un asterisco) | JSDoc: `/** */` (dos asteriscos) |
| *Encountered two children with the same key* | El POST de JSONPlaceholder siempre devuelve `id: 11` | Id único: `{ ...creado, id: Date.now() }` |
| Error al editar un usuario recién creado | La API falsa no lo guardó (500) | Normal con API falsa; el `catch` lo maneja |
| *Cannot find name 'beforeEach'* / *'jest'* | Jest no estaba instalado o faltaba `"types": ["jest"]` | Instalar los paquetes (Paso 1) y configurar `tsconfig.json` (Paso 3) |
| *Cannot find module '...\node_modules\npm\bin\npm-cli.js'* | `npx expo install` no encontró npm en Windows | `npm install --save-dev` con las versiones que eligió Expo |
| *Cannot find name 'global'* (pero los tests pasan) | `global` es de Node y `"types": ["jest"]` no carga los tipos de Node | `globalThis.fetch = jest.fn()` |
| Los cambios del test "no existen" | El archivo no estaba guardado | Ctrl+S (la pestaña muestra ● si falta guardar) |
| *Type '"/productos"' is not assignable to type ...* | La lista de rutas tipadas estaba desactualizada | `npx expo start` (regenera las rutas) |
| El menú del Header no cabe en el celular | Demasiados enlaces en una fila | `ScrollView horizontal` |
| Editar o borrar un producto recién creado da 404 | Se usaba `id: Date.now()` en vez del id real | Usar `creado` tal cual lo devuelve la API |
| Se envía `precio: null` con `abc` | `Number('abc')` es `NaN` y faltaba el `return` tras el `Alert` | Validar con `isNaN` y cortar con `return` |
| *Expected 2 arguments, but got 1* en `actualizarProducto` | Faltaba el id como primer parámetro | `actualizarProducto(editando.id, datos)` |
| El precio sale al lado y no debajo | El `<Text>` estaba fuera del `View` de `datos` (la fila es `row`) | Moverlo dentro de `datos` |
| 26 errores en el editor después de actualizar Expo (pero `tsc` pasa) | El servidor de TypeScript de VS Code quedó desactualizado | *TypeScript: Restart TS Server* o *Reload Window* |

> 💡 TypeScript **no** detecta todo: `<view>` (existe en SVG), `() => { <Text/> }` o `alignItems` en `style` pasan el chequeo de tipos y fallan al ejecutar la app.

---

## 🔀 Git y GitHub

```bash
git add .
git commit -m "Lección X: descripción"
git push
```

Guardar el progreso al terminar cada lección permite volver a una versión que funcionaba si algo se rompe.

> Los avisos `LF will be replaced by CRLF` son normales en Windows: git solo ajusta los saltos de línea.

---

## 🔜 Próximas lecciones

- Teclado que no tape los campos (`KeyboardAvoidingView`)
- Guardar datos de forma permanente

---

Proyecto de aprendizaje creado por [@cooper8k](https://github.com/cooper8k).
