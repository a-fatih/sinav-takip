import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { kalanGun, geriSayimYazisi } from '../utils/tarih';

export default function ExamCard({ sinav, dersAdi, onPress, onTamamla }) {
const gun = kalanGun(sinav.tarih);


let renk = '#4F46E5'; 
    if (gun !== null && gun <= 3) renk = '#EA580C';
    if (gun === null || gun < 0) renk = '#DC2626';
    if (sinav.tamamlandi) renk = 'gray'; 

return (
    <TouchableOpacity style={styles.kart} onPress={onPress}>
    <View style={styles.bilgi}>
        <Text style={[styles.kartBaslik, sinav.tamamlandi && styles.ustuCizili]}>
        {sinav.baslik}
        </Text>
        <Text style={styles.kartTarih}>{dersAdi} · {sinav.tarih}</Text>
        <Text style={[styles.geriSayim, { color: renk }]}>
        {sinav.tamamlandi ? 'Tamamlandı' : geriSayimYazisi(gun)}
        </Text>
    </View>

    <TouchableOpacity onPress={onTamamla} style={styles.onayButonu}>
        <Ionicons
        name={sinav.tamamlandi ? 'checkmark-circle' : 'ellipse-outline'}
        size={30}
        color={sinav.tamamlandi ? '#16A34A' : 'gray'}
        />
    </TouchableOpacity>
    </TouchableOpacity>
);
}

const styles = StyleSheet.create({
kart: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'white', padding: 16, borderRadius: 12, marginBottom: 10,
},
  bilgi: { flex: 1 }, // kalan bütün genişliği kapla, yuvarlak sağa yaslansın
kartBaslik: { fontSize: 17, fontWeight: '600' },
ustuCizili: { textDecorationLine: 'line-through', color: 'gray' },
kartTarih: { fontSize: 14, color: 'gray', marginTop: 4 },
geriSayim: { fontSize: 14, fontWeight: '700', marginTop: 6 },
onayButonu: { paddingLeft: 12 },
});