import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import ExamCard from '../components/ExamCard';

const SINAVLAR = [
{ id: '1', baslik: 'Matematik Vize', tarih: '2026-12-20' },
{ id: '2', baslik: 'Fizik Quiz', tarih: '2026-12-22' },
{ id: '3', baslik: 'Mobil Ödev', tarih: '2026-12-28' },
];


export default function ListeEkrani({ navigation }) {
return (
    <View style={styles.ekran}>
    <FlatList
        data={SINAVLAR}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExamCard sinav={item} />}
    />

      {/* Sağ alttaki yuvarlak + butonu */}
    <TouchableOpacity
        style={styles.ekleButonu}
        onPress={() => navigation.navigate('Ekle')}
    >
        <Text style={styles.ekleYazi}>+</Text>
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
ekran: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
},
ekleButonu: {
    position: 'absolute', // diğer öğelerin üstünde, sabit konumda dur
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,     // genişliğin yarısı → tam yuvarlak
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
},
ekleYazi: {
    color: 'white',
    fontSize: 32,
    lineHeight: 34,
},
});