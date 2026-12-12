import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { useSinavlar } from '../context/SinavContext';

export default function DersEkleEkrani({ navigation }) {
const { dersEkle } = useSinavlar();
const [ad, setAd] = useState('');

const [hata, setHata] = useState('');

function kaydet() {
    if (ad.trim() === '') {
    setHata('Lütfen dersin adını yaz.');
    return;
    }
    dersEkle(ad.trim(),);
    navigation.goBack();
}

return (
    <View style={styles.ekran}>
    <Text style={styles.etiket}>Ders adı</Text>
    <TextInput
        style={styles.input}
        value={ad}
        onChangeText={setAd}
        placeholder="ör. Mobil Uygulama Geliştirme"
    />

    {hata !== '' && <Text style={styles.hata}>{hata}</Text>}

    <TouchableOpacity style={styles.buton} onPress={kaydet}>
        <Text style={styles.butonYazi}>Dersi Kaydet</Text>
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
ekran: { flex: 1, backgroundColor: '#F5F6FA', padding: 16 },
etiket: { fontSize: 14, fontWeight: '600', marginTop: 16, marginBottom: 6 },
input: {
    backgroundColor: 'white', borderWidth: 1, borderColor: '#E5E7EB',
    borderRadius: 10, padding: 12, fontSize: 16,
},
hata: { color: '#DC2626', marginTop: 16 },
buton: {
    backgroundColor: '#4F46E5', padding: 14, borderRadius: 12,
    alignItems: 'center', marginTop: 24,
},
butonYazi: { color: 'white', fontSize: 16, fontWeight: '700' },
});