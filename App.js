import ExamCard from './src/components/examcard';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const SINAVLAR = [
  { id: '1', baslik: 'Matematik Vize', tarih: '2026-12-20' },
  { id: '2', baslik: 'Fizik Quiz', tarih: '2026-12-22' },
  { id: '3', baslik: 'Ekonomi', tarih: '2026-12-28' },
  { id: '4', baslik: 'Kimya', tarih: '2026-12-26' },
];

export default function App() {
  return (
    <View style={styles.ekran}>
      <Text style={styles.baslik}>Sınavlarım</Text>

      <FlatList
        data={SINAVLAR}                    
        keyExtractor={(item) => item.id}   
        renderItem={({ item }) => (       
          <View style={styles.kart}>
            <Text style={styles.kartBaslik}>{item.baslik}</Text>
            <Text style={styles.kartTarih}>{item.tarih}</Text>
          </View>
        )}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: {
    flex: 1,                    
    backgroundColor: '#F5F6FA',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  baslik: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  kart: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  kartBaslik: {
    fontSize: 17,
    fontWeight: '600',
  },
  kartTarih: {
    fontSize: 14,
    color: 'gray',
    marginTop: 4,
  },
});

