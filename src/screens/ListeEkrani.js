import { useSinavlar } from '../context/SinavContext';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import ExamCard from '../components/ExamCard';
import { tarihCevir } from '../utils/tarih';




export default function ListeEkrani({ navigation }) {
    const { sinavlar, dersBul, sinavGuncelle } = useSinavlar();
const siraliSinavlar = [...sinavlar].sort((a, b) => {
    const aTamam = !!a.tamamlandi;
    const bTamam = !!b.tamamlandi;

    if (aTamam !== bTamam) {
      return aTamam ? 1 : -1; // tamamlanan aşağı gitsin
    }
    return (tarihCevir(a.tarih) ?? 0) - (tarihCevir(b.tarih) ?? 0);
});
return (
    <View style={styles.ekran}>
    <FlatList
        data={siraliSinavlar}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
<ExamCard
    sinav={item}
    dersAdi={dersBul(item.dersId)?.ad ?? 'Ders yok'}
    onTamamla={() => sinavGuncelle(item.id, { tamamlandi: !item.tamamlandi })}
    onPress={() => navigation.navigate('Ekle', { sinavId: item.id })} 

/>
)}
        ListEmptyComponent={<Text style={styles.bosYazi}>Henüz sınav yok. + ile ekle.</Text>}
    />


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
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 45,     
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
},
ekleYazi: {
    color: 'white',
    fontSize: 32,
    lineHeight: 34,
},
bosYazi: {
    textAlign: 'center',
    color: 'gray',
    marginTop: 40,
    fontSize: 16,
},
});