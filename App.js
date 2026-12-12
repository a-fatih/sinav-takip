import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import DersDetayEkrani from './src/screens/DersDetayEkrani';
import ListeEkrani from './src/screens/ListeEkrani';
import EkleEkrani from './src/screens/EkleEkrani';
import DerslerEkrani from './src/screens/DerslerEkrani';
import DersEkleEkrani from './src/screens/DersEkleEkrani';
import { SinavProvider } from './src/context/SinavContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


function Sekmeler() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#4F46E5' }}>
      <Tab.Screen
        name="Sinavlar"
        component={ListeEkrani}
        options={{
          title: 'Sınavlarım',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Dersler"
        component={DerslerEkrani}
        options={{
          title: 'Derslerim',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SinavProvider>
      <NavigationContainer>
        <Stack.Navigator>
          {/* headerShown: false → sekmelerin kendi başlığı var, ikinci başlık olmasın */}
          <Stack.Screen name="Ana" component={Sekmeler} options={{ headerShown: false }} />
          <Stack.Screen name="Ekle" component={EkleEkrani} options={({ route }) => ({ title: route.params?.sinavId ? 'Sınavı Düzenle' : 'Yeni Sınav',})} />
          <Stack.Screen name="DersEkle" component={DersEkleEkrani} options={{ title: 'Yeni Ders' }} />
          <Stack.Screen name="DersDetay" component={DersDetayEkrani} options={({ route }) => ({ title: route.params.dersAdi })} />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </SinavProvider>
  );
}