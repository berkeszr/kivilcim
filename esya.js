// Görünüm ve ev eşyaları. Yeni parça eklemek için resmini img/ içine koyup buraya bir satır yazman yeter.
// Aksesuar: [ad, coin, tarz, tür, genişlik (yüz enine göre), kayma, saçı keser mi]
const AKS = {
  a_hava: ['Havacı gözlüğü', 90, 'C', 'g', 1.02, .02], a_kalp: ['Kalpli gözlük', 60, 'K', 'g', 1.05, 0], a_retro: ['Retro gözlük', 70, 'Z', 'g', 1.05, 0], a_kedi: ['Kedi gözü gözlük', 80, 'F', 'g', 1.06, -.02],
  a_fotr: ['Fötr şapka', 130, 'R', 's', 1.42, 0, 1], a_bere: ['Ponponlu bere', 50, 'M', 's', 1.1, .1, 1], a_kovboy: ['Kovboy şapkası', 140, 'C', 's', 1.6, .02, 1], a_cicek: ['Çiçek tacı', 75, 'R', 's', 1.12, .02, 0], a_tac: ['Altın taç', 500, 'A', 's', .8, -.28, 0], a_kasket: ['Kasket', 85, 'D', 's', 1.25, .02, 1], a_kulak: ['Beyaz kulaklık', 160, 'K', 'k', 1.5, 0], a_ressam: ['Ressam beresi', 70, 'Z', 's', 1.25, -.1, 1],
  a_papyon: ['Papyon', 60, 'A', 'b', .62, .42], a_kolye: ['Kalpli altın kolye', 180, 'F', 'b', .78, .62], a_inci: ['İnci kolye', 200, 'N', 'b', .72, .55], a_fular: ['Kırmızı fular', 65, 'C', 'b', .95, .62]
};
const RENK = { kirmizi: ['Kırmızı', '#c83c3c'], mavi: ['Mavi', '#1e5a96'], yesil: ['Yeşil', '#288c3c'], sari: ['Sarı', '#f0be28'], pembe: ['Pembe', '#f0aac8'], siyah: ['Siyah', '#2d282d'], beyaz: ['Beyaz', '#f5f0eb'], mor: ['Mor', '#783ca0'] };
const RENK_FIYAT = 40;
// Yalnız mevsim biletinden gelen renkler
const BRENK = { kiraz: ['Kiraz çiçeği', '#e2587f'], turkuaz: ['Turkuaz', '#1fa39c'], bakir: ['Bakır', '#b5602c'], buz: ['Buz mavisi', '#9ccbea'] };
const renkNe = k => RENK[k] || BRENK[k];
KADRO.forEach((c, i) => c.renk = Object.keys(RENK)[(i * 5 + c.yas) % 8]);
// Ev eşyası: [ad, coin, genişlik %, başlangıç x, y, etki açıklaması, etki kodu]
const ESYA = {
  m_puf: ['Turuncu puf', 120, 13, 48, 65, 'Esprilerin date\'te daha iyi tutar', 'K'], m_bitki: ['Dev monstera', 90, 13, 70, 73, 'İlgi gösterdiğinde daha içten görünürsün', 'N'], m_neon: ['Neon kalp', 150, 8, 45, 47, 'Flörtlerin daha etkili olur', 'F'],
  m_pikap: ['Pikap', 260, 13, 62, 47, 'Derin sohbetlerin daha iyi gider', 'Z'], m_kahve: ['Espresso arabası', 240, 11, 56, 41, 'Sabahları 10 fazla enerjiyle kalkarsın', 'enerji10'], m_kosu: ['Koşu bandı', 300, 15, 26, 73, 'Sabahları 20 fazla enerjiyle kalkarsın', 'enerji20'],
  m_akvaryum: ['Akvaryum', 320, 14, 72, 52, 'Sakinleştirir, zamanlama oyunları yavaşlar', 'sakin'], m_tv: ['Televizyon', 350, 16, 44, 56, 'Birlikte vakit geçirince bağ 1 fazla artar', 'vakit1'], m_somine: ['Şömine', 480, 15, 62, 60, 'Birlikte vakit geçirince bağ 2 fazla artar', 'vakit2'], m_piyano: ['Piyano', 600, 17, 58, 72, 'Romantik sözlerin daha derinden işler', 'R'],
  m_kedi: ['Tarçın adında bir kedi', 180, 10, 40, 66, 'İlişkinin gün içinde soğumasını önler', 'kedi'], m_kopek: ['Karamel adında bir köpek', 220, 11, 34, 72, 'Sokakta tanıştıkların daha kolay ısınır', 'kopek'],
  m_kanepe: ['Kadife kanepe', 280, 27, 50, 38, 'Ceviz takımından', '', 'ceviz', 1], m_berjer: ['Kulaklı berjer', 170, 15, 26, 50, 'Ceviz takımından', '', 'ceviz', 1], m_sehpa: ['Ceviz sehpa', 110, 15, 50, 52, 'Ceviz takımından', '', 'ceviz', 1], m_kitaplik: ['Ceviz kitaplık', 260, 19, 22, 34, 'Ceviz takımından', '', 'ceviz', 1], m_saat: ['Ayaklı saat', 210, 9, 77, 34, 'Ceviz takımından', '', 'ceviz', 1], m_hali1: ['İpek halı', 230, 40, 50, 60, 'Ceviz takımından', '', 'ceviz', 1],
  m_hasir: ['Hasır koltuk', 150, 16, 72, 54, 'Bohem takımından', '', 'boho', 1], m_yumurta: ['Asılı yumurta koltuk', 290, 17, 78, 46, 'Bohem takımından', '', 'boho', 1], m_minder: ['Yer minderleri', 90, 18, 34, 66, 'Bohem takımından', '', 'boho', 1], m_kilim: ['Dokuma kilim', 140, 34, 50, 72, 'Bohem takımından', '', 'boho', 1], m_fener: ['Fenerler', 80, 12, 62, 70, 'Bohem takımından', '', 'boho', 1], m_kaktus: ['Kaktüs köşesi', 100, 14, 20, 76, 'Bohem takımından', '', 'boho', 1],
  m_lkoltuk: ['Modüler köşe koltuk', 380, 32, 36, 46, 'Modern takımından', '', 'neo', 1], m_camsehpa: ['Cam sehpa', 160, 15, 44, 56, 'Modern takımından', '', 'neo', 1], m_ark: ['Ark lamba', 180, 17, 20, 44, 'Modern takımından', '', 'neo', 1], m_heykel: ['Soyut heykel', 260, 10, 80, 60, 'Modern takımından', '', 'neo', 1], m_bar: ['Mini bar', 340, 20, 74, 38, 'Modern takımından', '', 'neo', 1], m_hali2: ['Geometrik halı', 200, 38, 46, 62, 'Modern takımından', '', 'neo', 1],
  m_salincak: ['Bahçe salıncağı', 260, 23, 27, 76, 'Bahçe takımından', '', 'bahce', 2], m_ates: ['Ateş çukuru', 180, 15, 50, 76, 'Bahçe takımından', '', 'bahce', 2], m_piknik: ['Piknik masası', 210, 22, 74, 77, 'Bahçe takımından', '', 'bahce', 2], m_cesme: ['Taş çeşme', 340, 17, 50, 86, 'Bahçe takımından', '', 'bahce', 2], m_kusevi: ['Kuş evi', 90, 8, 15, 66, 'Bahçe takımından', '', 'bahce', 2], m_sera: ['Mini sera', 420, 19, 80, 88, 'Bahçe takımından. Ekinler her mevsim büyür', 'sera', 'bahce', 2],
  m_gramofon: ['Altın boynuzlu gramofon', 420, 13, 64, 34, 'Koleksiyon parçası', '', 'nadir', 1], m_teleskop: ['Pirinç teleskop', 380, 13, 30, 34, 'Koleksiyon parçası', '', 'nadir', 1], m_disko: ['Disko topu', 350, 12, 50, 64, 'Koleksiyon parçası', '', 'nadir', 1], m_satranc: ['Dev satranç takımı', 460, 20, 70, 68, 'Koleksiyon parçası', '', 'nadir', 1], m_zirh: ['Şövalye zırhı', 520, 10, 84, 40, 'Koleksiyon parçası', '', 'nadir', 1], m_kure: ['Dünya küresi', 330, 12, 18, 60, 'Koleksiyon parçası', '', 'nadir', 1],
  // mevsim biletinden gelenler; mağazada satılmaz
  m_kafes: ['Çiçekli kuş kafesi', 0, 13, 28, 50, 'İlkbahar biletinden', '', 'mev0', 1], m_bonsai: ['Kiraz bonsai', 0, 14, 50, 36, 'İlkbahar biletinden', '', 'mev0', 1], m_kemer: ['Güllü bahçe kemeri', 0, 24, 50, 95, 'İlkbahar biletinden', '', 'mev0', 2],
  m_flamingo: ['Şişme flamingo', 0, 18, 24, 80, 'Yaz biletinden', '', 'mev1', 2], m_sorf: ['Sörf tahtaları', 0, 16, 78, 38, 'Yaz biletinden', '', 'mev1', 1], m_dondurma: ['Dondurma arabası', 0, 22, 77, 80, 'Yaz biletinden', '', 'mev1', 2],
  m_kabakf: ['Gülen balkabakları', 0, 16, 28, 66, 'Sonbahar biletinden', '', 'mev2', 1], m_sallanan: ['Battaniyeli salıncak sandalye', 0, 14, 70, 56, 'Sonbahar biletinden', '', 'mev2', 1], m_firin: ['Taş fırın', 0, 23, 79, 94, 'Sonbahar biletinden', '', 'mev2', 2],
  m_kardan: ['Kardan adam', 0, 15, 22, 93, 'Kış biletinden', '', 'mev3', 2], m_karkure: ['Dev kar küresi', 0, 14, 78, 70, 'Kış biletinden', '', 'mev3', 1], m_cam: ['Süslü çam ağacı', 0, 21, 25, 38, 'Kış biletinden', '', 'mev3', 1]
};
// Takımlar: [ad, parçalar, tamamlanınca ne olur, açıklama]. Etkiler esyaVar içinde bu kodla aranır
const TAKIM = {
  ceviz: ['Ceviz takımı', ['m_kanepe', 'm_berjer', 'm_sehpa', 'm_kitaplik', 'm_saat', 'm_hali1'], 'Birlikte vakit geçirince bağ 2 fazla artar'],
  boho: ['Bohem takımı', ['m_hasir', 'm_yumurta', 'm_minder', 'm_kilim', 'm_fener', 'm_kaktus'], 'Buluşmalara 3 puan önde başlarsın'],
  neo: ['Modern takım', ['m_lkoltuk', 'm_camsehpa', 'm_ark', 'm_heykel', 'm_bar', 'm_hali2'], 'Maaşın yüzde 15 artar'],
  bahce: ['Bahçe takımı', ['m_salincak', 'm_ates', 'm_piknik', 'm_cesme', 'm_kusevi', 'm_sera'], 'Bahçeden kazancın yüzde 50 artar'],
  nadir: ['Koleksiyon', ['m_gramofon', 'm_teleskop', 'm_disko', 'm_satranc', 'm_zirh', 'm_kure'], 'Komşular görmeye gelir, her sabah 50 coin'],
  mev0: ['İlkbahar koleksiyonu', ['m_kafes', 'm_bonsai', 'm_kemer'], 'Her sabah 15 coin'], mev1: ['Yaz koleksiyonu', ['m_flamingo', 'm_sorf', 'm_dondurma'], 'Her sabah 15 coin'],
  mev2: ['Sonbahar koleksiyonu', ['m_kabakf', 'm_sallanan', 'm_firin'], 'Her sabah 15 coin'], mev3: ['Kış koleksiyonu', ['m_kardan', 'm_karkure', 'm_cam'], 'Her sabah 15 coin']
};
const TEMA = { klasik: ['Eski kiralık daire', 0, 0, 6, 'Buraya taşındığın hali', 0], iskandinav: ['Aydınlık İskandinav', 450, 10, 20, 'Bembeyaz duvarlar, açık meşe. Birlikte vakit 1 fazla bağ getirir', 1], bohem: ['Renkli bohem', 600, 11, 21, 'Kilimler, sarmaşıklar, ışıklar. Birlikte vakit 2 fazla bağ getirir', 2], penthouse: ['Zümrüt penthouse', 1200, 12, 22, 'Kadife, mermer, pirinç. Birlikte vakit 3 fazla bağ getirir', 3] };
