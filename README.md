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

## 🗂️ Estructura del proyecto

```
src/
├── app/                 ← cada archivo es una pantalla (ruta)
│   ├── _layout.tsx      ← navegación (Stack)
│   ├── index.tsx        ← "/"           Inicio: saludo, contador y botones
│   ├── perfil.tsx       ← "/perfil"     Perfil: foto, galería y texto con scroll
│   ├── ajustes.tsx      ← "/ajustes"    Ajustes: botón para volver
│   ├── contactos.tsx    ← "/contactos"  Lista de contactos con formulario y alertas
│   └── usuarios.tsx     ← "/usuarios"   CRUD de usuarios contra una API (GET/POST/PUT/PATCH/DELETE)
├── services/            ← llamadas HTTP (capa de servicio, NO son rutas)
│   └── usuarios.ts      ← obtener, crear, actualizar, marcarFavorito, eliminar
└── components/          ← piezas reutilizables
    ├── Header.tsx       ← encabezado con menú (prop: titulo)
    ├── Footer.tsx       ← pie de página
    └── Boton.tsx        ← botón (props: texto, onPress, color)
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

- **Lección 12:** pruebas unitarias (Jest + React Native Testing Library)
- API propia con **Spring Boot + PostgreSQL** (Aiven) y conectarla a la app
- Teclado que no tape los campos (`KeyboardAvoidingView`)
- Guardar datos de forma permanente

---

Proyecto de aprendizaje creado por [@cooper8k](https://github.com/cooper8k).
