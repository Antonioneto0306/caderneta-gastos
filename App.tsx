import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListaGastosScreen from './src/screens/ListaGastosScreen';
import FormularioScreen from './src/screens/FormularioScreen';

export type Gasto = {
  id: string;
  descricao: string;
  valor: number;
};

export type RootStackParamList = {
  Lista: undefined;
  Formulario: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [gastos, setGastos] = useState<Gasto[]>([]);

  const adicionarGasto = (gasto: Omit<Gasto, 'id'>): void => {
    setGastos((prev) => [
      { id: Date.now().toString(), ...gasto },
      ...prev,
    ]);
  };

  const excluirGasto = (id: string): void => {
    setGastos((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Lista">
          {(props) => (
            <ListaGastosScreen
              {...props}
              gastos={gastos}
              excluirGasto={excluirGasto}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Formulario">
          {(props) => (
            <FormularioScreen
              {...props}
              adicionarGasto={adicionarGasto}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
