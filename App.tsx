import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation';
import { TemperatureProvider } from './src/context/TemperatureContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TemperatureProvider>
        <StatusBar style="auto" />
        <AppNavigator />
      </TemperatureProvider>
    </GestureHandlerRootView>
  );
}
