import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function EkleEkrani({ navigation }) {
return (
    <View style={styles.ekran}>
    <Text style={styles.yazi}>Burası ekleme ekranı olacak</Text>

    <TouchableOpacity style={styles.buton} onPress={() => navigation.goBack()}>
        <Text style={styles.butonYazi}>Geri Dön</Text>
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
ekran: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
},
yazi: {
    fontSize: 18,
    marginBottom: 20,
},
buton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
},
butonYazi: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
},
});