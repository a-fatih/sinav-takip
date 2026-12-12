import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import { useSinavlar } from '../context/SinavContext';
import ExamCard from '../components/ExamCard';

export default function DersDetayEkrani({ route, navigation }) {

const { dersId } = route.params;
const { sinavlar, dersBul, dersSil, sinavGuncelle } = useSinavlar();
const ders = dersBul(dersId);


if (!ders) return null;

const dersinSinavlari = sinavlar.filter((s) => s.dersId === dersId);

function sil() {
    navigation.goBack();
    dersSil(dersId);    
}

function silmeyiOnayla() {
    const mesaj = `"${ders.ad}" dersi ve ${dersinSinavlari.length} sınavı silinecek. Emin misin?`;

    if (Platform.OS === 'web') {
      // Tarayıcıda Alert butonları çalışmadığı için tarayıcının kendi onay kutusu
    if (window.confirm(mesaj)) sil();
    } else {
      // Telefonda
    Alert.alert('Dersi sil', mesaj, [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Sil', style: 'destructive', onPress: sil },
    ]);
    }
}

return (
    <View style={styles.ekran}>
    <FlatList
        data={dersinSinavlari}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
    <ExamCard
    sinav={item}
    dersAdi={ders.ad}
    onTamamla={() => sinavGuncelle(item.id, { tamamlandi: !item.tamamlandi })}
    onPress={() => navigation.navigate('Ekle', { sinavId: item.id })}/>)}
    ListEmptyComponent={<Text style={styles.bosYazi}>Bu derse ait sınav yok.</Text>}
    />

    <TouchableOpacity style={styles.silButonu} onPress={silmeyiOnayla}>
        <Text style={styles.silYazi}>Dersi Sil</Text>
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
ekran: { flex: 1, backgroundColor: '#F5F6FA', padding: 16 },
bosYazi: { textAlign: 'center', color: 'gray', marginTop: 40, fontSize: 16 },
silButonu: {
    borderWidth: 1.5, borderColor: '#DC2626', borderRadius: 12,
    padding: 14, alignItems: 'center', marginTop: 12,
},
silYazi: { color: '#DC2626', fontSize: 16, fontWeight: '600' },
});