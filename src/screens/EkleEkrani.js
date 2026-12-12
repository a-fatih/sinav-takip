import { useSinavlar } from '../context/SinavContext';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { tarihCevir } from '../utils/tarih';
import { onayla } from '../utils/onayla';

export default function EkleEkrani({ navigation, route }) {
const { sinavEkle, sinavGuncelle, sinavSil, sinavlar, dersler } = useSinavlar();
const sinavId = route.params?.sinavId;
const mevcut = sinavlar.find((s) => s.id === sinavId);
const [baslik, setBaslik] = useState(mevcut ? mevcut.baslik : '');
const [tarih, setTarih] = useState(mevcut ? mevcut.tarih : '');
const [dersId, setDersId] = useState(
    mevcut ? mevcut.dersId : (dersler.length > 0 ? dersler[0].id : '')
);
const [hata, setHata] = useState('');


function kaydet() {
    
    if (baslik.trim() === '') {
    setHata('Lütfen bir başlık yaz.');
    return; 
    }
    if (tarihCevir(tarih.trim()) === null) {
    setHata('Tarih geçersiz. GG.AA.YYYY şeklinde yaz (ör. 25.12.2026).');
    return;
    }

        if (dersId === '') {
    setHata('Lütfen bir ders seç.');
    return;
    }

    
        if (mevcut) {
    sinavGuncelle(sinavId, { baslik: baslik.trim(), tarih: tarih.trim(), dersId: dersId });
    } else {
    sinavEkle(baslik.trim(), tarih.trim(), dersId);
    }
    navigation.goBack();
}
    function silmeyiOnayla() {
    onayla('Sınavı sil', `"${mevcut.baslik}" silinecek. Emin misin?`, () => {
    navigation.goBack();
    sinavSil(sinavId);
    });
}


return (
    <View style={styles.ekran}>
        <Text style={styles.etiket}>Ders</Text>

    {dersler.length === 0 && (
    <TouchableOpacity onPress={() => navigation.navigate('DersEkle')}>
        <Text style={styles.hata}>Önce bir ders eklemelisin. Eklemek için dokun →</Text>
    </TouchableOpacity>
    )}


    <View style={styles.cipler}>
    {dersler.map((ders) => (
        <TouchableOpacity
        key={ders.id}
        onPress={() => setDersId(ders.id)}
        style={[styles.cip, ders.id === dersId && styles.cipSecili]}
        >
        <Text style={[styles.cipYazi, ders.id === dersId && styles.cipYaziSecili]}>
            {ders.ad}
        </Text>
        </TouchableOpacity>

        
    ))}
    </View>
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

    {mevcut && (
    <TouchableOpacity style={styles.silButonu} onPress={silmeyiOnayla}>
    <Text style={styles.silYazi}>Sınavı Sil</Text>
    </TouchableOpacity>
    )}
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
cipler: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
cip: {
    borderWidth: 1.5, borderColor: '#4F46E5', borderRadius: 20,
    paddingVertical: 8, paddingHorizontal: 14,
},
cipSecili: { backgroundColor: '#4F46E5' },
cipYazi: { color: '#4F46E5', fontWeight: '600' },
cipYaziSecili: { color: 'white' },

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
silButonu: {
    borderWidth: 1.5, borderColor: '#DC2626', borderRadius: 12,
    padding: 14, alignItems: 'center', marginTop: 12,
},
silYazi: { color: '#DC2626', fontSize: 16, fontWeight: '600' },

});