import { Stack } from 'expo-router'; // Stack: navegador que apila pantallas una encima de otra

/**
 * Layout raíz de la app.
 * Define cómo se navega entre las pantallas de src/app/: con un Stack,
 * cada pantalla nueva se apila encima de la anterior.
 */
export default function RootLayout() { // _layout.tsx envuelve a todas las pantallas de src/app/
  // headerShown: false oculta el header automático de Expo Router,
  // porque ahora usamos nuestro propio <Header />
  return <Stack screenOptions={{ headerShown: false }} />; // screenOptions aplica la opción a todas las pantallas
}
