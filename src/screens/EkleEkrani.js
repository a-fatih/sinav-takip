import { useSinavlar } from '../context/SinavContext';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function EkleEkrani({ navigation }) {
const { sinavEkle } = useSinavlar();
const [baslik, setBaslik] = useState('');
const [tarih, setTarih] = useState('');
const [hata, setHata] = useState('');

function kaydet() {
    
    if (baslik.trim() === '') {
    setHata('Lütfen bir başlık yaz.');
    return; 
    }
    if (tarih.trim() === '') {
    setHata('Lütfen bir tarih yaz.');
    return;
    }

    
    sinavEkle(baslik.trim(), tarih.trim());
    navigation.goBack();
}

return (
    <View style={styles.ekran}>
    <Text style={styles.etiket}>Başlık</Text>
    <TextInput
        style={styles.input}
        value={baslik}             
        onChangeText={setBaslik}   
        placeholder="ör. Matematik Vize"
    />

    <Text style={styles.etiket}>Tarih</Text>
    <TextInput
        style={styles.input}
        value={tarih}
        onChangeText={setTarih}
        placeholder="GG.AA.YYYY"
    />

    
    {hata !== '' && <Text style={styles.hata}>{hata}</Text>}

    <TouchableOpacity style={styles.buton} onPress={kaydet}>
        <Text style={styles.butonYazi}>Kaydet</Text>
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
etiket: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
},
input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
},
hata: {
    color: '#DC2626',
    marginTop: 16,
},
buton: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
},
butonYazi: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
},
});