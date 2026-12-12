import { createContext, useContext, useState } from 'react';

const SinavContext = createContext(null);


export function SinavProvider({ children }) {
const [sinavlar, setSinavlar] = useState([
    
    { id: '1', baslik: 'Matematik Vize', tarih: '20.12.2026' },
]);


function sinavEkle(baslik, tarih) {
    const yeniSinav = {
    id: Date.now().toString(),
    baslik: baslik,
    tarih: tarih,
    };
    
    setSinavlar([...sinavlar, yeniSinav]);
}


return (
    <SinavContext.Provider value={{ sinavlar, sinavEkle }}>
    {children}
    </SinavContext.Provider>
);
}


export function useSinavlar() {
return useContext(SinavContext);
}