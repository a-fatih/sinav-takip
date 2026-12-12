import { Alert, Platform } from 'react-native';

export function onayla(baslik, mesaj, evetIse) {
if (Platform.OS === 'web') {
    if (window.confirm(mesaj)) evetIse();
} else {
    Alert.alert(baslik, mesaj, [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Sil', style: 'destructive', onPress: evetIse },
    ]);
}
}