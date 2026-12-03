import { StyleSheet, Text, View } from 'react-native';


export default function ExamCard({ sinav }) {
return (
    <View style={styles.kart}>
    <Text style={styles.kartBaslik}>{sinav.baslik}</Text>
    <Text style={styles.kartTarih}>{sinav.tarih}</Text>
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

