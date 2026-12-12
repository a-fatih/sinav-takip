import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useSinavlar } from '../context/SinavContext';

export default function DerslerEkrani({ navigation }) {
const { dersler, sinavlar } = useSinavlar();

return (
    <View style={styles.ekran}>
    <FlatList
        data={dersler}
        keyExtractor={(item) => item.id}
renderItem={({ item }) => {
    const sayi = sinavlar.filter((s) => s.dersId === item.id).length;
    return (
    <TouchableOpacity
    style={styles.kart}
    onPress={() => navigation.navigate('DersDetay', { dersId: item.id, dersAdi: item.ad })}
    >
    <Text style={styles.dersAdi}>{item.ad}</Text>
    <Text style={styles.sayi}>{sayi} sınav</Text>
    </TouchableOpacity>
);
}}
        ListEmptyComponent={<Text style={styles.bosYazi}>Henüz ders yok. + ile ekle.</Text>}
    />

    <TouchableOpacity
        style={styles.ekleButonu}
        onPress={() => navigation.navigate('DersEkle')}
    >
        <Text style={styles.ekleYazi}>+</Text>
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
ekran: { flex: 1, backgroundColor: '#F5F6FA', padding: 16 },
kart: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 10 },
dersAdi: { fontSize: 17, fontWeight: '600' },
bosYazi: { textAlign: 'center', color: 'gray', marginTop: 40, fontSize: 16 },
ekleButonu: {
    position: 'absolute', right: 20, bottom: 20,
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#4F46E5', alignItems: 'center', justifyContent: 'center',
},
ekleYazi: { color: 'white', fontSize: 32, lineHeight: 34 },
sayi: { fontSize: 14, color: 'gray', marginTop: 4 },
});