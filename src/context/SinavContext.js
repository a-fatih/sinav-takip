import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

function sinavEkle(baslik, tarih, dersId) {
    const yeniSinav = {
    id: Date.now().toString(),
    baslik: baslik,
    tarih: tarih,
    dersId: dersId, 
    };
    setSinavlar([...sinavlar, yeniSinav]);
}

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

function dersSil(id) {
    setDersler(dersler.filter((ders) => ders.id !== id));
    setSinavlar(sinavlar.filter((sinav) => sinav.dersId !== id));
}

function sinavGuncelle(id, degisiklikler) {
    setSinavlar(
        sinavlar.map((sinav) =>
        sinav.id === id ? { ...sinav, ...degisiklikler } : sinav
    )
    );
}

function sinavSil(id) {
    setSinavlar(sinavlar.filter((sinav) => sinav.id !== id));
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