import { Stack } from 'expo-router';
import { GastosProvider } from '../src/context/GastosContext';

export default function RootLayout() {
  return (
    <GastosProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </GastosProvider>
  );
}
