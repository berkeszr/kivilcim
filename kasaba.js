// Kasaba verisi: mahalleler, binalar, hedefler ve evli çift sahneleri. {a} {b}: çift, {s}: senin eşin, {ben}: sen
const MAHALLE = [
  { ad: 'Merkez', img: 23, l: [[21.7, 78], [21.7, 78], [16.5, 83], [21.7, 78], [21.7, 78]], y: [21.6, 39.8, 57.8, 76, 94] },
  { ad: 'Yeşilvadi', img: 20, l: [[26, 74.3], [26, 74.3], [26, 74.3], [26, 74.3], [26, 74.3]], y: [21.4, 38.7, 56.2, 73.9, 91.9], k: 1 },
  { ad: 'Göl kıyısı', img: 21, l: [[29.1, 70.6], [28.2, 71.4], [27.3, 71.9], [26.6, 72.8], [25.6, 73.6]], y: [21.7, 38.2, 55.7, 73.7, 92.4], k: 1.3, fiyat: 500, sv: 1 },
  { ad: 'Güz tepesi', img: 22, l: [[27.9, 71.9], [27, 73], [26.2, 73.5], [25, 74.3], [24.3, 75]], y: [25.5, 40, 55.7, 72.4, 90.7], k: 1.7, fiyat: 1200, sv: 2 },
  { ad: 'Sahil', img: 24, l: [[27.5, 72.5], [27.5, 72.5], [27.5, 72.5], [27.5, 72.5], [27.5, 72.5]], y: [22, 39.5, 57, 74.3, 92], k: 2.2, fiyat: 2500, sv: 3 },
  { ad: 'Karlı yamaç', img: 25, l: [[26.7, 73.5], [26.7, 73.5], [26.7, 73.5], [26.7, 73.5], [26.7, 73.5]], y: [21.3, 39, 56.5, 74.4, 92.5], k: 2.8, fiyat: 5000, sv: 4 },
  { ad: 'Çarşı', img: 26, l: [[24, 76], [24, 76], [24, 76], [24, 76], [24, 76]], y: [21.5, 39, 56.5, 74, 91.5], fiyat: 600, sv: 1, is: 1 }
];
const EVAD = ['', 'Kulübe', 'Aile evi', 'Villa', 'Konak'], EVFIYAT = [0, 250, 450, 1000, 2200], EVGELIR = [4, 10, 18, 32, 55];
const RENKAD = ['Kırmızı', 'Mavi', 'Yeşil', 'Sarı'];
// [ad, fiyat, gereken çift, işe yaradığı şey, seviye artınca]
const BINA = {
  cop: ['Çöpçatan bürosu', 300, 1, 'Bekarları birbiriyle tanıştırıp evlendirebilirsin.', 'Aynı anda bir çift daha'],
  kaf: ['Kasaba kafesi', 400, 1, 'Çiftler burada buluşur, herkesin mutluluğu artar.', 'Mutluluk 5 daha artar'],
  dug: ['Düğün salonu', 600, 2, 'Her düğünde takı toplanır: 200 coin.', 'Takı 200 coin artar'],
  kut: ['Kütüphane', 700, 3, 'Mesai kazancın yüzde 10 artar.', 'Yüzde 10 daha'],
  res: ['Restoran', 900, 4, 'Her çift günde 4 coin daha kazandırır.', 'Çift başına 4 coin daha'],
  sag: ['Sağlık ocağı', 1100, 5, 'Enerji sınırın 10 yükselir.', '10 enerji daha'],
  oku: ['Okul', 1300, 6, 'Çocuklu aileler günde çocuk başına 8 coin daha kazandırır.', 'Çocuk başına 8 coin daha'],
  sin: ['Sinema', 1600, 8, 'Çift buluşmaları ve ziyaretler dostluğu daha hızlı büyütür.', 'Daha da hızlı'],
  lun: ['Lunapark', 2200, 10, 'Bütün kasabanın mutluluğu 6 artar.', '6 mutluluk daha'],
  bel: ['Belediye', 3000, 12, 'Kiralar her sabah kendiliğinden toplanır, gelir yüzde 15 artar.', 'Yüzde 15 daha'],
  fir: ['Fırın', 450, 1, 'Evdeki bedava yemek 15 enerji daha verir.', '15 enerji daha'],
  cic: ['Çiçekçi', 500, 1, 'Marketteki hediyeler yüzde 6 daha ucuzlar.', 'Yüzde 6 daha'],
  pos: ['Postane', 700, 2, 'Rehberine bir kişi daha sığar.', 'Bir kişi daha'],
  ham: ['Hamam', 950, 3, 'Sevgilinle ya da eşinle bağın her sabah 1 artar.', '1 daha'],
  spo: ['Spor salonu', 1100, 4, 'Enerji sınırın 10 yükselir.', '10 enerji daha'],
  muz: ['Müze', 1400, 5, 'Gezmeye gelenler her sabah 25 coin bırakır.', '25 coin daha'],
  gar: ['Tren garı', 1800, 6, 'Maaşın yüzde 6, işletme kazançların yüzde 10 artar.', 'Bir o kadar daha'],
  tiy: ['Tiyatro', 2100, 7, 'Şenlik ödüllerin yüzde 50 artar.', 'Yüzde 50 daha'],
  goz: ['Gözlemevi', 2600, 9, 'Bütün zamanlama oyunları biraz yavaşlar.', 'Biraz daha yavaş'],
  sta: ['Stadyum', 3800, 12, 'Bütün kasabanın mutluluğu 6 artar.', '6 mutluluk daha']
};
// Yolun ortasındaki süs yerleri: [ad, fiyat, resim genişliği]. Her biri o mahalledeki çiftlerin mutluluğunu 1 artırır
const SUS = { heykel: ['Aşıklar heykeli', 260, 12], saat: ['Saat direği', 180, 9], tak: ['Çiçekli kemer', 220, 17], golet: ['Nilüfer göleti', 320, 17], tezgah: ['Pazar tezgahı', 150, 15], oyun: ['Çocuk parkı', 300, 17], cam: ['Dilek ağacı', 240, 14], bank: ['Banklı lamba', 120, 12] };
const SUSYER = m => m === 0 ? [30.5, 69] : [30.5, 48, 65.5, 83];
const BINASIRA = ['cop', 'kaf', 'dug', 'kut', 'res', 'sag', 'oku', 'sin', 'lun', 'bel', 'fir', 'cic', 'pos', 'ham', 'spo', 'muz', 'gar', 'tiy', 'goz', 'sta'];
const KSV = [[0, 'Mezra'], [8, 'Köy'], [30, 'Kasaba'], [75, 'İlçe'], [150, 'Şehir'], [280, 'Büyükşehir'], [450, 'Metropol']];
const COCUK = ['Deniz', 'Umut', 'Ada', 'Toprak', 'Nehir', 'Rüzgar', 'Güneş', 'Çınar', 'Yağmur', 'Derin', 'Ege', 'Defne', 'Kuzey', 'Mavi', 'Bulut', 'Ilgaz'];

// Misafirlik ve ev sahipliği: [konuşan a ya da b, söz, [cevap, tarz], ...]
const SOHBET = [
  ['a', 'Dürüst söyle, perdeler çirkin mi? {b} seçti.', ['Çirkin değil. Cesur.', 'K'], ['Biraz ağır ama size yakışmış.', 'D'], ['Bu evde en güzel şey siz ikinizsiniz.', 'N']],
  ['b', '{a} horluyor. Söylüyorum, inanmıyor. Sen hakem ol.', ['Kaydet, kanıtla.', 'C'], ['Horlamak, evin kalp atışıdır.', 'Z'], ['Ben bu davaya karışmam, kahve alırım.', 'K']],
  ['a', 'Evlenince her şey değişir dediler. Senin için ne değişti?', ['Akşamları eve koşarak dönmek.', 'R'], ['Artık kumanda savaşı var.', 'K'], ['Henüz bilmiyorum, öğreniyorum.', 'D']],
  ['b', 'Biz bu hafta ilk büyük kavgamızı ettik. Bulaşık yüzünden.', ['Kavga bulaşıktan çıkmaz, birikmiştir.', 'Z'], ['İkinizi de dinlerim, kim başlıyor?', 'N'], ['Tek kullanımlık tabak alın, bitsin.', 'K']],
  ['a', 'Balkona domates diktik. Üç tane çıktı. Birini sana ayırdık.', ['Bu domatesi çerçeveletirim.', 'K'], ['Bunu benimle paylaşmanız çok hoş.', 'N'], ['Ben geçen yıl yarım ton topladım.', 'A']],
  ['b', 'Düğün videosunu izleyelim mi? Üç saat. Kesilmemiş.', ['Aç. Sonuna kadar buradayım.', 'N'], ['Öne sararsak yarım saatte bitiririz.', 'D'], ['Dans ettiğiniz yeri aç, birlikte dans edelim.', 'C']],
  ['a', 'Komşular bizim çok gürültü yaptığımızı söylüyor.', ['Mutluluk biraz gürültülüdür.', 'R'], ['Bir akşam onları da çağırın, bitsin.', 'Z'], ['Daha da açın müziği!', 'C']],
  ['b', 'Bir gün hepimiz yaşlanınca aynı sokakta oturur muyuz?', ['Bastonla yarış yaparız.', 'K'], ['Bunu çok isterim.', 'R'], ['O sokağı satın alırım, merak etme.', 'A']],
  ['a', '{b} için sürpriz doğum günü yapacağım. Sır tutabilir misin?', ['Mezara kadar. Pasta bende.', 'N'], ['Yüzüm her şeyi belli eder, bana söylemeyecektin.', 'D'], ['Havai fişek patlatalım!', 'C']],
  ['b', 'Annem yarın geliyor. Bir hafta kalacak. Nefes alamıyorum.', ['Bir akşamınızı bana kaçırın.', 'C'], ['Ona bir görev verin, mutlu olsun.', 'Z'], ['Zor. Dinliyorum, anlat.', 'N']],
  ['a', 'Kedi mi alalım köpek mi? Evin geleceği sana bağlı.', ['Kedi. En azından kira istemez.', 'K'], ['Hangisine her sabah kalkarsınız, onu alın.', 'Z'], ['İkisi de! Hayat kısa.', 'C']],
  ['b', 'Sen nasıl tanıştınız diye sorma, {a} her seferinde başka anlatıyor.', ['En güzelini seçip ona inanırım.', 'R'], ['Gerçeği senden dinleyeyim.', 'D'], ['Ben sizi evrenin tanıştırdığını düşünüyorum.', 'Z']]
];
// Çift buluşması: konuşan a, b ya da s (senin eşin)
const CIFTSOZ = [
  ['a', 'Siz ilk nerede tanıştınız? Aynı anda söyleyin!', ['Yeri unuttum ama yüzünü hatırlıyorum.', 'R'], ['Üç deyince. Bir, iki, kaçtım.', 'K'], ['Tarihi, saati, hava durumunu bile söylerim.', 'A']],
  ['s', 'Bu ikisi birbirine hâlâ ilk günkü gibi bakıyor. Biz?', ['Biz daha iyisini yapıyoruz: bakışmadan anlaşıyoruz.', 'Z'], ['Gel, onlara nasıl bakılır gösterelim.', 'F'], ['Son günlerde az baktım. Telafi edeceğim.', 'D']],
  ['b', 'Hesabı kim ödesin? En yaşlı mı, en aç mı, kaybeden mi?', ['Kaybeden. Oyunu ben seçerim.', 'C'], ['Bugün benden, itiraz istemem.', 'N'], ['Garson kime acırsa o.', 'K']],
  ['a', 'Çift olarak yarışma yapalım. Kazanan tatlıları alır.', ['Biz kaybetmeyi bilmiyoruz.', 'A'], ['Varız! {s}, omuzlarıma çık.', 'C'], ['Tatlıları paylaşsak herkes kazanır.', 'N']],
  ['s', '{a} sana komik geldi galiba, çok güldün.', ['Şakaya güldüm, gözüm sendeydi.', 'R'], ['Kıskanınca daha da güzel oluyorsun.', 'F'], ['Haklısın, biraz abarttım.', 'D']],
  ['b', 'Evliliğin sırrı ne sence? Biz arıyoruz hâlâ.', ['Özür dilemeyi ilk öğrenen kazanır.', 'Z'], ['Ayrı yorgan.', 'K'], ['Her gün bir kere durup dinlemek.', 'N']],
  ['a', 'Bir fotoğraf çekelim. Herkes eşine baksın!', ['Zaten hep ona bakıyorum.', 'R'], ['Benim iyi tarafım sağ. Bütün taraflarım da iyi.', 'A'], ['Dil çıkaralım, ciddi olanı çok sıkıcı.', 'K']],
  ['s', 'Onların evi bizimkinden büyükmüş. Duydun mu?', ['Bizimki sıcak. Büyüğü ısıtmak zor.', 'Z'], ['Biz de büyütürüz. Birlikte.', 'N'], ['Kale alırım sana. Kuleli.', 'A']],
  ['b', 'Masada bir itiraf turu yapalım. Küçük bir şey.', ['Geçen hafta son çikolatayı ben yedim.', 'D'], ['İtiraf: bu akşamı iple çektim.', 'R'], ['Ben hiç hata yapmadım, geçelim.', 'A']],
  ['a', 'Birlikte bir yaz tatili planlayalım mı? Dördümüz.', ['Çadır, ateş, ayı ihtimali. Tamam mı?', 'C'], ['Bütçeyi konuşalım, sonra hayal kuralım.', 'Z'], ['Yatağın deniz tarafı bizim!', 'K']]
];
// Sabah kapıya gelenler: çiftlerin dertleri. tür: kriz, istek
const KRIZ = [
  ['a', '{b} yıldönümümüzü unuttu. Bavulumu topladım.', ['Unutmak sevmemek değil. Önce ona kızgınlığını anlat.', 'N'], ['Bavulu aç. İçine onun eşyalarını koy.', 'K'], ['Ne hissettiğini açıkça söyle, bavulsuz.', 'D']],
  ['b', '{a} bütün gün telefonda. Ben o telefondan daha az ilginç miyim?', ['Bir akşam iki telefonu da bana bırakın.', 'Z'], ['Telefonu balkondan at!', 'C'], ['Bunu bana değil ona söylemelisin.', 'D']],
  ['a', 'Eski sevgilisi {b} için bir şiir yazmış. Şiir de güzel.', ['Sen de yaz. Kötü olsun, senin olsun.', 'R'], ['Kafiyesi var mıydı? Varsa endişelen.', 'K'], ['Güven, kanıt istemeden durabilmektir.', 'Z']],
  ['b', 'Para yüzünden kavga ettik. İkimiz de haklıyız galiba.', ['Haklı olmayı bırakın, bir liste yapın.', 'Z'], ['İkinizi de dinleyeyim, acele yok.', 'N'], ['Bence de ikiniz haklısınız. İkiniz de haksızsınız.', 'D']],
  ['a', '{b} başka şehirde iş buldu. Bana dün söyledi.', ['Asıl acıtan iş değil, geç söylemesi. Ona bunu anlat.', 'D'], ['Git peşinden! Harita küçük.', 'C'], ['Gece konuşma, sabah kahveyle konuş.', 'N']]
];
