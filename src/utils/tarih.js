// "GG.AA.YYYY" yazısını Date nesnesine çevirir.
// Tarih geçersizse (ör. 31.02.2026 ya da "abc") null döner.
export function tarihCevir(yazi) {
  const parcalar = yazi.split('.'); // "20.12.2026" → ["20", "12", "2026"]
if (parcalar.length !== 3) return null;

const gun = Number(parcalar[0]);
const ay = Number(parcalar[1]);
const yil = Number(parcalar[2]);

  // DİKKAT: JavaScript'te aylar 0'dan başlar (Ocak = 0, Aralık = 11)
const tarih = new Date(yil, ay - 1, gun);

  // 31.02 yazılırsa JavaScript bunu sessizce 3 Mart'a çevirir.
  // Oluşan tarih yazılanla aynı değilse, tarih geçersiz demektir.
if (
    tarih.getFullYear() !== yil ||
    tarih.getMonth() !== ay - 1 ||
    tarih.getDate() !== gun
) {
    return null;
}
return tarih;
}

// Bugünden o tarihe kaç gün kaldığını verir (geçmişse eksi sayı).
// Tarih geçersizse null döner.
export function kalanGun(yazi) {
const hedef = tarihCevir(yazi);
    if (hedef === null) return null;

const bugun = new Date();
  bugun.setHours(0, 0, 0, 0); // saati sıfırla, sadece günleri karşılaştıralım

  const birGun = 1000 * 60 * 60 * 24;
    return Math.round((hedef - bugun) / birGun);
}

// Gün sayısını okunabilir bir yazıya çevirir
export function geriSayimYazisi(gun) {
if (gun === null) return 'Tarih geçersiz';
if (gun < 0) return `${-gun} gün geçti`;
if (gun === 0) return 'Bugün!';
if (gun === 1) return 'Yarın';
return `${gun} gün kaldı`;
}