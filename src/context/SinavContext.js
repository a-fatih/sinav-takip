import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';   

const SinavContext = createContext(null);


const DEPO_ANAHTARI = 'sinavlar';

export function SinavProvider({ children }) {

const [sinavlar, setSinavlar] = useState([]);


const [yuklendi, setYuklendi] = useState(false);


useEffect(() => {
    async function verileriOku() {
    try {
        const kayitliYazi = await AsyncStorage.getItem(DEPO_ANAHTARI);
        if (kayitliYazi !== null) {
        setSinavlar(JSON.parse(kayitliYazi)); 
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
    AsyncStorage.setItem(DEPO_ANAHTARI, JSON.stringify(sinavlar))
    .catch((hata) => console.log('Veriler kaydedilemedi:', hata));
}, [sinavlar, yuklendi]);

function sinavEkle(baslik, tarih) {
    const yeniSinav = {
    id: Date.now().toString(),
    baslik: baslik,
    tarih: tarih,
    };
    setSinavlar([...sinavlar, yeniSinav]);
}

return (
    <SinavContext.Provider value={{ sinavlar, sinavEkle, yuklendi }}>
    {children}
    </SinavContext.Provider>
);
}

export function useSinavlar() {
return useContext(SinavContext);
}