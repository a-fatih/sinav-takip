import { StyleSheet, Text, View } from 'react-native';

export default function ExamCard({ sinav, dersAdi }) {
return (
    <View style={styles.kart}>
    <Text style={styles.kartTarih}>{dersAdi} · {sinav.tarih}</Text>
    <Text style={styles.kartBaslik}>{sinav.baslik}</Text>
    <Text style={styles.kartTarih}>{sinav.tarih}</Text>
    </View>
);
}

const styles = StyleSheet.create({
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
