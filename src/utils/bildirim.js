import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { tarihCevir } from './tarih';

// Bildirimler tarayıcıda çalışmaz; web'deysek hiçbir şey yapmayacağız
const webMi = Platform.OS === 'web';

// Uygulama açıkken bildirim gelirse de gösterilsin
if (!webMi) {
Notifications.setNotificationHandler({
    handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
    }),
});
}

// Kullanıcıdan bildirim izni ister
export async function bildirimIzniIste() {
if (webMi) return false;

  // Android'de bildirimlerin bir "kanal"a ait olması gerekiyor
if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('sinavlar', {
    name: 'Sınav hatırlatmaları',
    importance: Notifications.AndroidImportance.HIGH,
    });
}

const { status } = await Notifications.requestPermissionsAsync();
return status === 'granted';
}

// Sınavdan 1 gün önce saat 09:00'a hatırlatma kurar.
// Kurulan bildirimin id'sini döner (iptal edebilmek için). Kurulamazsa null.
export async function hatirlatmaKur(baslik, dersAdi, tarihYazisi) {
if (webMi) return null;

const sinavTarihi = tarihCevir(tarihYazisi);
if (sinavTarihi === null) return null;

  // Sınav tarihinden 1 gün geri git, saati 09:00 yap
const zaman = new Date(sinavTarihi);
zaman.setDate(zaman.getDate() - 1);
zaman.setHours(9, 0, 0, 0);

  // Bu zaman geçmişte kaldıysa (ör. sınav yarın ve saat 09:00'u geçti) kurma
if (zaman <= new Date()) return null;

try {
    return await Notifications.scheduleNotificationAsync({
    content: {
        title: 'Yarın sınavın var! 📚',
        body: `${dersAdi} · ${baslik}`,
    },
    trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: zaman,
        channelId: 'sinavlar',
    },
    });
} catch (hata) {
    console.log('Hatırlatma kurulamadı:', hata);
    return null;
}
}

// Daha önce kurulmuş bir hatırlatmayı iptal eder
export async function hatirlatmaIptal(bildirimId) {
if (webMi || !bildirimId) return;
try {
    await Notifications.cancelScheduledNotificationAsync(bildirimId);
} catch (hata) {
    console.log('Hatırlatma iptal edilemedi:', hata);
}
}