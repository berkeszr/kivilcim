// Görünüm ve ev eşyaları. Yeni parça eklemek için resmini img/ içine koyup buraya bir satır yazman yeter.
// Aksesuar: [ad, coin, tarz, tür, genişlik (yüz enine göre), kayma, saçı keser mi]
const AKS = {
  a_hava: ['Havacı gözlüğü', 90, 'C', 'g', 1.02, .02], a_kalp: ['Kalpli gözlük', 60, 'K', 'g', 1.05, 0], a_retro: ['Retro gözlük', 70, 'Z', 'g', 1.05, 0], a_kedi: ['Kedi gözü gözlük', 80, 'F', 'g', 1.06, -.02],
  a_fotr: ['Fötr şapka', 130, 'R', 's', 1.42, 0, 1], a_bere: ['Ponponlu bere', 50, 'M', 's', 1.1, .1, 1], a_kovboy: ['Kovboy şapkası', 140, 'C', 's', 1.6, .02, 1], a_cicek: ['Çiçek tacı', 75, 'R', 's', 1.12, .02, 0], a_tac: ['Altın taç', 500, 'A', 's', .8, -.28, 0], a_kasket: ['Kasket', 85, 'D', 's', 1.25, .02, 1], a_kulak: ['Beyaz kulaklık', 160, 'K', 'k', 1.5, 0], a_ressam: ['Ressam beresi', 70, 'Z', 's', 1.25, -.1, 1],
  a_papyon: ['Papyon', 60, 'A', 'b', .62, .42], a_kolye: ['Kalpli altın kolye', 180, 'F', 'b', .78, .62], a_inci: ['İnci kolye', 200, 'N', 'b', .72, .55], a_fular: ['Kırmızı fular', 65, 'C', 'b', .95, .62]
};
const TUR = { g: ['Gözlük', 'gozluk'], s: ['Şapka', 'sapka'], k: ['Şapka', 'sapka'], b: ['Boyun', 'boyun'] };
const RENK = { kirmizi: ['Kırmızı', '#c83c3c'], mavi: ['Mavi', '#1e5a96'], yesil: ['Yeşil', '#288c3c'], sari: ['Sarı', '#f0be28'], pembe: ['Pembe', '#f0aac8'], siyah: ['Siyah', '#2d282d'], beyaz: ['Beyaz', '#f5f0eb'], mor: ['Mor', '#783ca0'] };
const RENK_FIYAT = 40;
KADRO.forEach((c, i) => c.renk = Object.keys(RENK)[(i * 5 + c.yas) % 8]);
// Ev eşyası: [ad, coin, genişlik %, başlangıç x, y, etki açıklaması, etki kodu]
const ESYA = {
  m_puf: ['Turuncu puf', 120, 13, 48, 65, 'Esprilerin date\'te daha iyi tutar', 'K'], m_bitki: ['Dev monstera', 90, 13, 70, 73, 'İlgi gösterdiğinde daha içten görünürsün', 'N'], m_neon: ['Neon kalp', 150, 8, 45, 47, 'Flörtlerin daha etkili olur', 'F'],
  m_pikap: ['Pikap', 260, 13, 62, 47, 'Derin sohbetlerin daha iyi gider', 'Z'], m_kahve: ['Espresso arabası', 240, 11, 56, 41, 'Sabahları 10 fazla enerjiyle kalkarsın', 'enerji10'], m_kosu: ['Koşu bandı', 300, 15, 26, 73, 'Sabahları 20 fazla enerjiyle kalkarsın', 'enerji20'],
  m_akvaryum: ['Akvaryum', 320, 14, 72, 52, 'Sakinleştirir, zamanlama oyunları yavaşlar', 'sakin'], m_tv: ['Televizyon', 350, 16, 44, 56, 'Birlikte vakit geçirince bağ 1 fazla artar', 'vakit1'], m_somine: ['Şömine', 480, 15, 62, 60, 'Birlikte vakit geçirince bağ 2 fazla artar', 'vakit2'], m_piyano: ['Piyano', 600, 17, 58, 72, 'Romantik sözlerin daha derinden işler', 'R'],
  m_kedi: ['Tarçın adında bir kedi', 180, 10, 40, 66, 'İlişkinin gün içinde soğumasını önler', 'kedi'], m_kopek: ['Karamel adında bir köpek', 220, 11, 34, 72, 'Sokakta tanıştıkların daha kolay ısınır', 'kopek']
};
const TEMA = { klasik: ['Eski kiralık daire', 0, 0, 6, 'Buraya taşındığın hali', 0], iskandinav: ['Aydınlık İskandinav', 450, 10, 20, 'Bembeyaz duvarlar, açık meşe. Birlikte vakit 1 fazla bağ getirir', 1], bohem: ['Renkli bohem', 600, 11, 21, 'Kilimler, sarmaşıklar, ışıklar. Birlikte vakit 2 fazla bağ getirir', 2], penthouse: ['Zümrüt penthouse', 1200, 12, 22, 'Kadife, mermer, pirinç. Birlikte vakit 3 fazla bağ getirir', 3] };
