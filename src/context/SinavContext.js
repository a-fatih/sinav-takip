import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { bildirimIzniIste, hatirlatmaKur, hatirlatmaIptal } from '../utils/bildirim';

const SinavContext = createContext(null);

export function SinavProvider({ children }) {
const [sinavlar, setSinavlar] = useState([]);
const [dersler, setDersler] = useState([]);
const [yuklendi, setYuklendi] = useState(false);

useEffect(() => {
    async function verileriOku() {
    try {
        const kayitliSinavlar = await AsyncStorage.getItem('sinavlar');
        if (kayitliSinavlar !== null) {
        setSinavlar(JSON.parse(kayitliSinavlar));
        }

        const kayitliDersler = await AsyncStorage.getItem('dersler');
        if (kayitliDersler !== null) {
        setDersler(JSON.parse(kayitliDersler));
        }
    } catch (hata) {
        console.log('Veriler okunamadı:', hata);
    } finally {
        setYuklendi(true);
    }
    }
    verileriOku();
}, []);


useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem('sinavlar', JSON.stringify(sinavlar))
    .catch((hata) => console.log('Sınavlar kaydedilemedi:', hata));
}, [sinavlar, yuklendi]);

useEffect(() => {
    if (!yuklendi) return;
    AsyncStorage.setItem('dersler', JSON.stringify(dersler))
    .catch((hata) => console.log('Dersler kaydedilemedi:', hata));
}, [dersler, yuklendi]);

useEffect(() => {
    bildirimIzniIste();
}, []);


function dersEkle(ad) {
    const yeniDers = {
    id: Date.now().toString(),
    ad: ad,
    };
    setDersler([...dersler, yeniDers]);
}

function dersBul(id) {
    return dersler.find((ders) => ders.id === id);
}


async function sinavEkle(baslik, tarih, dersId) {
    const dersAdi = dersBul(dersId)?.ad ?? '';
    const bildirimId = await hatirlatmaKur(baslik, dersAdi, tarih);

    const yeniSinav = {
    id: Date.now().toString(),
    baslik: baslik,
    tarih: tarih,
    dersId: dersId,
      bildirimId: bildirimId, // ← YENİ: hatırlatmanın kimliği
    };
    setSinavlar((onceki) => [...onceki, yeniSinav]);
}

async function sinavGuncelle(id, degisiklikler) {
    const eski = sinavlar.find((s) => s.id === id);
    if (!eski) return;
    const yeni = { ...eski, ...degisiklikler };

    // Eski hatırlatmayı iptal et
    await hatirlatmaIptal(eski.bildirimId);

    let bildirimId = null;
    if (!yeni.tamamlandi) {
    const dersAdi = dersBul(yeni.dersId)?.ad ?? '';
    bildirimId = await hatirlatmaKur(yeni.baslik, dersAdi, yeni.tarih);
    }

    setSinavlar((onceki) =>
    onceki.map((s) => (s.id === id ? { ...yeni, bildirimId: bildirimId } : s))
    );
}

async function sinavSil(id) {
    const sinav = sinavlar.find((s) => s.id === id);
    if (sinav) await hatirlatmaIptal(sinav.bildirimId);
    setSinavlar((onceki) => onceki.filter((s) => s.id !== id));
}

async function dersSil(id) {
    const silinecekler = sinavlar.filter((s) => s.dersId === id);
    for (const sinav of silinecekler) {
    await hatirlatmaIptal(sinav.bildirimId);
    }
    setDersler((onceki) => onceki.filter((d) => d.id !== id));
    setSinavlar((onceki) => onceki.filter((s) => s.dersId !== id));
}

return (
    <SinavContext.Provider value={{ sinavlar, sinavEkle, sinavGuncelle, sinavSil, dersler, dersEkle, dersBul, dersSil, yuklendi }}>
    {children}
    </SinavContext.Provider>
);
}

export function useSinavlar() {
return useContext(SinavContext);
}