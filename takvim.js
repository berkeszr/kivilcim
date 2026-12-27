// Takvim, şenlikler, gezgin satıcı ve bahçe verisi. Mevsim 14 gün, yıl 56 gün.
const MEVGUN = 14, YILGUN = 56, SENGUN = 5, BAYGUN = 12, SATGUN = [3, 9];
// 5. günün şenliği, mevsim sırasıyla: [ad, davet, nasıl oynanır, tür]
const SENLIK = [
  ['Çiçek Avı', 'Kasabanın her köşesine çiçek saklandı. En çok toplayan kazanır.', 'Çiçeklere doğru yürü, üstünden geçince toplarsın. Komşular da peşinde.', 'av'],
  ['Balık Yarışı', 'Sahilde oltalar hazır. En ağır üç balık kürsüye çıkar.', 'Düğmeye basılı tutunca olta yükselir, bırakınca iner. Balığı yeşil bölgede tut.', 'balik'],
  ['Hasat Sergisi', 'Herkes masasına en güzel üç şeyini koyuyor. Üç jüri gezip puan veriyor.', 'Çantandan ve bahçenden üç şey seç. Jürinin zevkini bilirsen kazanırsın.', 'sergi'],
  ['Kartopu Savaşı', 'Meydan beyaz, eldivenler hazır. Kimse kuru dönmeyecek.', 'Komşulara dokun, kartopu at. Yerde gölge görünce kaç, sana atıyorlar.', 'kar']
];
// Bahçe: [ad, tohum fiyatı, büyüme günü, mevsimler, satış, açıklama, hasatta çantaya giren hediye, enerji]
const EKIN = {
  lale: ['Lale', 12, 2, '013', 0, 'Hasatta bir demet çiçek olur, buluşmaya götür.', 'ci', 0],
  domates: ['Domates', 15, 3, '01', 45, 'Sat ya da mutfakta ye.', '', 30],
  cilek: ['Çilek', 25, 4, '0', 85, 'İlkbaharın en iyi parası.', '', 25],
  aycicek: ['Ayçiçeği', 30, 5, '1', 120, 'Yazın yüzünü güneşe döner, kazandırır.', '', 0],
  kabak: ['Kabak', 35, 5, '2', 130, 'Hasat Sergisi\'nde jüri bayılır.', '', 40],
  uzum: ['Üzüm', 28, 4, '12', 100, 'Sıkıp kavanoza koyarlar, iyi para eder.', '', 25],
  lahana: ['Kış lahanası', 22, 4, '3', 95, 'Kara aldırmaz.', '', 35],
  gul: ['Mavi gül', 90, 6, '0123', 260, 'Yalnız gezgin satıcıda bulunur. Hediye olarak herkes sever.', 'mg', 0]
};
// Kulaktan kulağa: laf yayıldıkça geçtiği basamaklar
const SOYLENTI = [[0, 'Bir kişi gördü', 'Şimdilik tek bir kişi biliyor.'], [25, 'Bir masa konuşuyor', 'Kafede bir masada adın geçti.'], [50, 'Mahalle fısıldıyor', 'Lafın sevgiline ulaşması an meselesi.'], [75, 'Kasabada duymayan kalmadı', 'Bugün yarın kapıda olur.']];

// Mevsim bileti: 10 seviye, her seviye BILETSV puan, günde en çok BILETGUN puan. Altın yol coin ile açılır.
// Ödül: c coin, h hediye, t mavi gül tohumu, e eşya, r kıyafet rengi. A, B, C o mevsimin üç eşyası, R rengi
const BILETSV = 40, BILETGUN = 60, BILETFIYAT = 500, BILETPUAN = { uyku: 10, gazete: 4, tan: 6, num: 4, date: 12, mesai: 8, hediye: 2, alis: 4, kutla: 15, senlik: 30, hasat: 4, ek: 2, sula: 1, karis: 6, mis: 6, cd: 12, sus: 6, amac: 8, mudur: 8, oda: 10, agir: 4 };
const BILET = [[['c', 40], ['r', 'R']], [['h', 'ck'], ['c', 60]], [['c', 50], ['h', 'mg']], [['h', 'ci'], ['c', 80]], [['e', 'A'], ['e', 'B']], [['c', 60], ['h', 'pe']], [['h', 'ki'], ['c', 100]], [['c', 80], ['h', 'mg']], [['t', 1], ['c', 150]], [['c', 150], ['e', 'C']]];
const BILETMEV = [['m_kafes', 'm_bonsai', 'm_kemer', 'kiraz'], ['m_flamingo', 'm_sorf', 'm_dondurma', 'turkuaz'], ['m_kabakf', 'm_sallanan', 'm_firin', 'bakir'], ['m_kardan', 'm_karkure', 'm_cam', 'buz']];
