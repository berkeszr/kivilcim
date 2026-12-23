// Arkadaş çevreleri: aynı satırdakiler birbirini tanır, dedikodu ve entrika bu bağlardan doğar.
const GRUP = [
  ['Golf kulübü', 'k0 k3 k21 e31 e1 e19'], ['Mutfak tayfası', 'k1 k17 k32 k39 e15 e36'], ['Spor salonu grubu', 'k2 k13 k31 e11 e0 e23 e25'],
  ['Gece hayatı ekibi', 'k4 k38 k40 e39 e26 e4'], ['Hastane nöbet grubu', 'k5 k27 k37 k41 e5 e24'], ['Ünlüler masası', 'k6 k15 k47 k36 e6 e22 e47 e13'],
  ['Mimarlar odası', 'k7 k20 e7 e30 e21'], ['Adliye ve basın', 'k8 k18 k46 k25 e8 e44 e32'], ['Kafe sanat kolektifi', 'k9 k28 e3 e9 e33'],
  ['Gökyüzü kulübü', 'k10 k49 k34 e10 e48'], ['Sahne arkası', 'k12 k44 k26 e2 e28 e37'], ['Doğa ve hayvan dostları', 'k43 k45 k14 k11 e27 e40 e34'],
  ['Deniz insanları', 'k23 e45 e43 e18 e12'], ['Oyun geceleri', 'k16 k33 k29 k22 e16'], ['Mahalle esnafı', 'k24 k48 e46 e17 e38 e29'],
  ['Fakülte çevresi', 'k30 k19 e42 e20 e41'], ['Hız tutkunları', 'k42 k35 e49 e14 e35']
].map(([ad, u]) => ({ ad, u: u.split(' ') }));
const GRUBU = {}; GRUP.forEach(g => g.u.forEach(i => GRUBU[i] = g));
const arkadas = (a, b) => a !== b && GRUBU[a] === GRUBU[b];

Object.assign(MEKAN, {
  lp: ['Lunapark', 65, 0, 8, 'Dönme dolap, atış poligonu, pamuk şeker'],
  gp: ['Şehir parkı', 15, 0, 9, 'Ördekli gölet, bisiklet, kayık'],
  sn: ['Eski sinema', 45, 0, 10, 'Kadife koltuk, patlamış mısır'],
  mz: ['Sanat müzesi', 40, 0, 11, 'Sessiz salonlar, büyük tablolar'],
  kr: ['Karaoke salonu', 85, 1, 12, 'Sahne, neon, cesaret'],
  bz: ['Buz pisti', 60, 0, 13, 'Kar, ışıklar, düşme ihtimali']
});
const EKMEKAN = { 'Spor': 'bz lp', 'Sanat ve tasarım': 'mz gp', 'Gece hayatı': 'kr lp', 'Sahne': 'kr sn', 'Ünlü': 'sn mz', 'İş dünyası': 'mz sn', 'Sağlık': 'gp sn', 'Bilim ve teknoloji': 'sn lp', 'Akademi': 'mz gp', 'Hizmet': 'lp kr', 'Doğa': 'gp bz', 'Medya': 'sn mz', 'Seyahat': 'lp bz', 'Yeme içme': 'kr lp', 'Eğitim': 'gp lp', 'Kamu': 'lp bz' };
KADRO.forEach((c, i) => { let y = EKMEKAN[c.kat].split(' ')[i % 2]; if (y === 'kr' && !c.alkol) y = 'lp'; c.mk.push(y); });

Object.assign(MEKAN_KONU, {
  lp: ['Dönme dolabın tepesinde durduk. Aşağı bakamıyorum.', ['Elimi tut, birlikte bakalım.', 'R'], ['Ben de korkuyorum, söyleyeyim.', 'D'], ['Biraz sallayayım mı?', 'C'], ['Aşağısı değil, manzara karşımda.', 'F']],
  gp: ['Şu yaşlı çifte bak. Elli yıldır buraya geliyorlarmış.', ['Bizim bankımız hangisi olsun?', 'R'], ['Elli yıl sabır, bir gün aşk demek.', 'Z'], ['Ben ördeklerle daha çok ilgileniyorum.', 'K'], ['Sen elli yıl sonra nerede olmak istersin?', 'N']],
  sn: ['Film berbattı ama sen güldün, gördüm.', ['Filme değil, senin gülüşüne güldüm.', 'F'], ['Ağladım aslında, karanlıktı.', 'D'], ['Yönetmeni tanırım, kötü bir dönemindeydi.', 'Y', 'o yönetmeni tanıdığını'], ['Kötü film, iyi akşam. Adil takas.', 'K']],
  mz: ['Bu tabloda ne görüyorsun?', ['İki kişi. Biri konuşmaya çekiniyor.', 'Z'], ['Mavi bir leke. Yalan söyleyemem.', 'D'], ['Bunun orijinali bizim evde asılıydı.', 'Y', 'bu tablonun orijinalinin sizin evde asılı olduğunu'], ['Önce sen söyle, seninkini merak ettim.', 'N']],
  kr: ['Sıra bizde. Ya düet, ya hesap sende.', ['Mikrofonu ver.', 'C'], ['Sesim kötü ama kalbim yerinde.', 'M'], ['Bu salonu ben ayağa kaldırırım.', 'A'], ['Söyleyeceğim her söz sana.', 'R']],
  bz: ['Düşersem beni tutar mısın?', ['Tutarım. Tutamazsam yanına düşerim.', 'R'], ['Çocukken milli takımdaydım, rahat ol.', 'Y', 'çocukken buz pateninde milli takımda olduğunu'], ['Ben de ilk defa kayıyorum, birbirimize tutunalım.', 'M'], ['Yarışalım, kaybeden sıcak çikolata alır.', 'C']]
});
// Zamanlama oyunlu aktiviteler: [başlık, anlatım, kusursuz, idare eder, olmadı]
const AKT = {
  bw: ['Atış sırası sende', 'İbre yeşile gelince topu bırak.', 'Strike! Bütün lobutlar yerde.', 'Yedi lobut. Fena değil.', 'Top yan oluğa gitti. Alkış aldın.'],
  lp: ['Atış poligonu', 'İbre yeşildeyken tetiğe bas, büyük ayıyı kazan.', 'Büyük peluş ayı senin. Tabii ki ona verdin.', 'Küçük bir anahtarlık kazandın.', 'Tezgahtarın şapkasını vurdun.'],
  bz: ['Tek ayak dönüş', 'Dengeyi yeşilde yakala.', 'Kusursuz bir dönüş. Kenardakiler alkışladı.', 'Sallandın ama ayakta kaldın.', 'Dizlerinin üstünde durdun. Kar soğukmuş.'],
  kr: ['Şarkının tiz notası', 'Notayı yeşilde yakala.', 'Salon sustu, sonra alkış koptu.', 'Yarım ton aşağı ama duygulu.', 'Bir bardak çatladı sanki.'],
  gp: ['Gölette kayık', 'Kürek ritmini yeşilde tut.', 'Kayık gölün ortasına süzüldü.', 'Biraz daire çizdiniz.', 'Sazlığa girdiniz. Ördekler kızgın.']
};
MEKAN_KONU && NASIL.splice(0, NASIL.length,
  ['Gez', 'Zemine dokun, oraya yürü. Etiketlere ve insanlara dokununca bir şeyler olur.'],
  ['Günün', 'Sabah işe git, akşam buluş, gece uyu. Enerjin bitince yiyecek al ya da yat.'],
  ['Dosya', 'Karşındakinin neyi sevdiği dosyasında yazar. Sevdiği ortamı ise arkadaşlarından öğrenirsin.'],
  ['Yalan borçtur', 'O an puan getirir, sonra buluşmada ya da bir şantajcının mesajında geri döner.'],
  ['Herkes birbirini tanır', 'Eski sevgilinin arkadaşı yeni date\'in olabilir. Nasıl ayrıldığın konuşulur.'],
  ['Görünüm ve ev', 'Butikten giyin, sevdiği tarzı ya da rengi giyersen fark eder. Mobilyacıdan aldığın her eşyanın bir faydası var.'],
  ['Hikayeler', '17 çevrenin her birinde üç bölümlük bir hikaye var. Seçimlerin sonu değiştirir, bulduğun sonlar yeni oyunda da kalır.'],
  ['İlişki', 'Etkile, teklif et, sevgili ol, aynı eve taşın, evlen. İhmal edersen bağ zayıflar.'],
  ['Görevler', 'Üstteki çubuk sana hep bir hedef verir. Dokununca yol gösterir, bitince ödülünü alırsın.'],
  ['Tanışmak', 'Sokakta konuşma balonu olan kişilere dokun. İsimlerini ancak tanışınca öğrenirsin.'],
  ['Kasaba', 'Mahallenin üst ucundan kasabaya çıkılır. Evlenen her çift boş bir eve taşınır, kira öder. Coinle ev yap, büyüt, bina dik, yeni mahalle aç.'],
  ['Yeni karakter', 'Evlenince oyun bitmez. Aynı kasabada yeni biri olarak başla ya da eski karakterine dön. Coinler ortaktır.'],
  ['Komşuluk', 'Evli çiftlere misafirliğe git, yemeğe çağır, sevgilinle çift buluşmasına çık. Dostluk büyüdükçe kapılar açılır.']);
const TEKLIF = [['Sade bir cümleyle', 'D', 0, 'Seninle olmak istiyorum. Sevgilim olur musun?'], ['El yazısı mektupla', 'R', 10, 'Bunu yüzüne söyleyemedim, yazdım. Okur musun?'], ['Şakayla', 'K', 0, 'Seni sevgilim ilan ediyorum. İtiraz süresi üç saniye.'], ['Herkesin önünde', 'A', 0, 'Herkes bir saniye baksın! Bu insana bir sorum var.'], ['Çiçekle, onu dinleyerek', 'N', 40, 'Önce sen söyle: benimle nasıl hissediyorsun? Çünkü ben kalmak istiyorum.'], ['Kolyeyle', 'F', 220, 'Bunu takar mısın? Her bakışında sevgilini hatırla, yani beni.']];
const SIR = ['yurt dışından bir iş teklifi almış', 'geçen yıl nişanı atmış', 'epey borcu varmış', 'eski sevgilisiyle hâlâ mesajlaşıyormuş', 'işinden ayrılmayı düşünüyormuş'];
