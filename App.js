import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';


import ListeEkrani from './src/screens/ListeEkrani';
import EkleEkrani from './src/screens/EkleEkrani';
import { SinavProvider } from './src/context/SinavContext';


const Stack = createNativeStackNavigator();

export default function App() {
  return (

    <SinavProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Liste"
            component={ListeEkrani}
            options={{ title: 'Sınavlarım' }}
          />
          <Stack.Screen
            name="Ekle"
            component={EkleEkrani}
            options={{ title: 'Yeni Sınav' }}
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </SinavProvider>
  );

}