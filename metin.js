// Oyundaki tüm metinler ve ayar tabloları. Denge veya diyalog değiştirmek için bu dosya yeter.
const TARZ = {
  D: ['Dürüst ol', 'Dürüstlüğe değer verir', 'Fazla açık sözlülük onu ürkütür'],
  Y: ['Yalan söyle', '', 'Yalanı affetmez'],
  A: ['Abart', 'İddialı ve gösterişli insanlardan etkilenir', 'Abartana gözünü devirir'],
  M: ['Mütevazı ol', 'Alçakgönüllülüğe bayılır', 'Kendini küçülten insan ilgisini kaybettirir'],
  K: ['Espri yap', 'Onu güldürmek yarı yolu almak demek', 'Her şeyi şakaya vurana sabrı yok'],
  R: ['Romantik ol', 'Romantizme zaafı var', 'Romantik klişelerden kaçar'],
  F: ['Flört et', 'Flörtü ve cesur iltifatı sever', 'Ağır flört onu uzaklaştırır'],
  Z: ['Derin konuş', 'Zeki ve derin sohbet arar', 'Uzun felsefi laflarda uykusu gelir'],
  C: ['Cesur davran', 'Maceracı ruhlara çekilir', 'Aceleci cesaret onu huzursuz eder'],
  N: ['İlgi göster', 'Dinleyen ve soran insana bağlanır', 'Üstüne düşülünce boğulur']
};
const ALKOL = ['İçki içmez, içkili yerleri sevmez', 'Arada bir kadeh içer', 'Güzel bir kadehe hayır demez'];
const BEDEN = ['İnce yapılı', 'Orta yapılı', 'Atletik', 'Kilolu'];

const HEDIYE = {
  el: ['El yazısı mektup', 10, 'Emek verilmiş küçük şeyleri saklar', 'Duygusal mektuplar onu gerer'],
  kd: ['Komik çorap', 25, 'Saçma hediyelere kahkaha atar', 'Şaka hediyeyi çocukça bulur'],
  ck: ['Çikolata kutusu', 30, 'Tatlıya direnemez', 'Şekerle arası yok'],
  pe: ['Peluş ayı', 35, 'Peluş görünce çocuklaşır', 'Peluş oyuncak görse kapıdan döner'],
  ci: ['Çiçek buketi', 40, 'Evinde hep taze çiçek olsun ister', 'Koparılmış çiçeğe üzülür'],
  bi: ['Saksı bitkisi', 45, 'Balkonu küçük bir orman', 'Eline geçen her bitki ölür'],
  ki: ['Kitap', 45, 'Çantasında hep bir kitap var', 'En son ne zaman kitap okudu, o da bilmiyor'],
  ka: ['Özel kahve çekirdeği', 50, 'Kahvesi olmadan güne başlamaz', 'Kahve onu uyutmaz'],
  pl: ['Eski bir plak', 80, 'Evde bir pikabı var', 'Eski eşyayı toz sayar'],
  sa: ['Kaliteli şarap', 90, 'İyi şaraptan anlar', 'Şişeyle gelen misafiri sevmez'],
  sp: ['Spor çantası', 110, 'Haftanın altı günü hareket halinde', 'Spor hediyesini imalı bulur'],
  ma: ['Maç bileti', 130, 'Tribünde sesi kısılır', 'Stadyum gürültüsüne gelemez'],
  kn: ['Konser bileti', 140, 'Canlı müzik onu bambaşka biri yapar', 'Kalabalık konserlerden kaçar'],
  mg: ['Mavi gül', 300, 'Mavi gülü görünce sesi titrer', 'Boyalı çiçek sevmez'],
  pa: ['Parfüm', 160, 'İyi bir kokuyu asla unutmaz', 'Parfüm başını ağrıtır'],
  tk: ['İnce bir kolye', 220, 'Işıltılı şeylere bakakalır', 'Pahalı takı onu rahatsız eder']
};
const MEKAN = {
  rb: ['Boğaz manzaralı teras bar', 120, 1, 0, 'Işıklar, kokteyl, köprü manzarası'],
  my: ['Mahalle meyhanesi', 90, 1, 1, 'Meze, uzun sohbet, arada bir şarkı'],
  rs: ['Mum ışığında restoran', 180, 1, 3, 'Beyaz örtü, şarap menüsü, sessizlik'],
  kh: ['Köşedeki kahveci', 30, 0, 2, 'Sakin, samimi, gündüz buluşması'],
  bw: ['Bowling ve atari salonu', 70, 0, 4, 'Gürültülü, rekabetçi, eğlenceli'],
  pk: ['Sahilde piknik', 25, 0, 5, 'Örtü, termos, gün batımı']
};
const MAAS = { 'Ünlü': 170, 'İş dünyası': 160, 'Sağlık': 150, 'Bilim ve teknoloji': 145, 'Spor': 145, 'Medya': 130, 'Seyahat': 130, 'Gece hayatı': 120, 'Yeme içme': 120, 'Sahne': 110, 'Sanat ve tasarım': 110, 'Eğitim': 110, 'Kamu': 110, 'Doğa': 105, 'Hizmet': 100, 'Akademi': 100 };

// [metin, tarz, (yalan/abartı ise) sonradan hatırlanacak iddia]
const KONU = [
  ['Peki sen? Bir günün nasıl geçiyor, anlatsana.', ['Dürüst olayım, çoğu gün iş, ev, uyku. Bu akşam istisna.', 'D'], ['Dünyanın en yoğun insanıyım, seni ajandama zor sığdırdım.', 'A'], ['Sabahları yetimhanede gönüllüyüm, sonra işe geçiyorum.', 'Y', 'her sabah yetimhanede gönüllü çalıştığını'], ['Alarmı yedi kere erteliyorum. O da spor sayılır.', 'K']],
  ['Buraya gelmeden önce heyecanlandın mı?', ['Üç kere kıyafet değiştirdim, evet.', 'D'], ['Ben mi? Ben heyecan yaratırım, yaşamam.', 'A'], ['Seni görünce geçti. Sonra yeniden başladı.', 'R'], ['Biraz. Sen nasılsın, rahat mısın burada?', 'N']],
  ['En son ne zaman gerçekten korktun?', ['Geçen yıl işimi kaybedeceğimi sandığımda.', 'D'], ['Korku mu? Paraşütle atlarken bile esnedim.', 'Y', 'defalarca paraşütle atladığını'], ['Korku, önem verdiğin şeyin gölgesi bence.', 'Z'], ['Buzdolabında annemin not bıraktığını görünce.', 'K']],
  ['Eski ilişkin neden bitti?', ['İkimiz de hatalıydık. Ben zor konuşmaktan kaçtım.', 'D'], ['Bana yetişemedi diyelim.', 'A'], ['Hiç ciddi ilişkim olmadı ki, seni bekliyormuşum.', 'Y', 'hiç ciddi ilişkin olmadığını'], ['Bunu sormana sevindim. Senin için zor bir konu mu?', 'N']],
  ['Bana kendinle ilgili kimsenin bilmediği bir şey söyle.', ['Yalnızken aynaya karşı ödül konuşması yapıyorum.', 'D'], ['Aslında asil bir aileden geliyorum.', 'Y', 'asil bir aileden geldiğini'], ['Bazen kalabalıkta en yalnız hissediyorum.', 'Z'], ['Şu an gözlerine bakmamak için büyük çaba harcıyorum.', 'F']],
  ['Yarın her şeyi bırakıp gitsek, nereye giderdik?', ['Bilet bakıyorum. Pasaportun yanında mı?', 'C'], ['Neresi olduğu önemli değil, yan koltukta sen varsan.', 'R'], ['Ben İtalya\'yı avucumun içi gibi bilirim, orada evim var.', 'Y', 'İtalya\'da evin olduğunu'], ['Valla pazartesi toplantım var ama hayali güzel.', 'D']],
  ['İnsanlar seni nasıl tanımlar?', ['Karizmatik, zeki, eşsiz. Kısa kesiyorlar tabii.', 'A'], ['Pek bir özelliğim yok, düzgün biri derler herhalde.', 'M'], ['"O yine mi geç kaldı" diye.', 'K'], ['İyi dinler derler. Sıra sende, seni nasıl anlatırlar?', 'N']],
  ['Aşka inanıyor musun, dürüst cevap.', ['İnanıyorum. Bu masada biraz daha fazla.', 'R'], ['Aşk bir duygu değil, her gün verilen bir karar bence.', 'Z'], ['Emin değilim. Birkaç kez yanıldım.', 'D'], ['Bana aşık olmayan kalmadı ki, istatistik ortada.', 'A']],
  ['Kaç yıldır yemek yapıyorsun? Yapıyorsundur diye soruyorum.', ['Makarna. Sadece makarna. Ama iyi makarna.', 'D'], ['Paris\'te aşçılık okudum aslında.', 'Y', 'Paris\'te aşçılık okuduğunu'], ['Bizim oranın en iyi aşçısı benim, tartışmasız.', 'A'], ['Öğrenmek istiyorum. Bir gün birlikte yapsak?', 'C']],
  ['Şu an aklından ne geçiyor?', ['Dudaklarının kenarındaki o gülüş.', 'F'], ['Bu anı ne kadar iyi hatırlayacağım.', 'R'], ['Hesabı kimin ödeyeceği.', 'K'], ['Konuşurken ellerinin ne kadar çok şey anlattığı.', 'N']],
  ['Bir hatanı anlat, ama gerçekten hata olsun.', ['En yakın arkadaşımın düğününü unuttum.', 'D'], ['Fazla mükemmeliyetçiyim.', 'A'], ['Benim hatam mı? Pek yapmam, küçük şeyler işte.', 'Y', 'pek hata yapmadığını'], ['İnsan hatasını anlattığı kişiye biraz teslim oluyor. Sana anlatırım.', 'Z']],
  ['Telefonun çalıyor, bakacak mısın?', ['Bu masadayken dünya bekleyebilir.', 'R'], ['Sessize aldım. Sen devam et, ne diyordun?', 'N'], ['Annem olabilir. Özür dilerim, bir bakayım.', 'D'], ['Menajerimdir, yine teklif gelmiştir.', 'Y', 'bir menajerin olduğunu']],
  ['Beni ilk gördüğünde ne düşündün?', ['Yandım dedim.', 'F'], ['Fotoğrafından daha yorgun ama daha gerçek.', 'D'], ['Bu akşam şansım bitti, bir daha piyango almam.', 'K'], ['Keşke biraz daha düzgün giyinseydim diye.', 'M']],
  ['Para mutluluk getirir mi sence?', ['Getirmez ama kirayı getiriyor, o da az şey değil.', 'D'], ['Bilmem, bende çok var, mutluyum da.', 'Y', 'çok zengin olduğunu'], ['Para seçenek getirir. Mutluluk seçmeyi bilmek.', 'Z'], ['Getirsin, ben denerim. Bilim için.', 'K']],
  ['Şimdi kalkıp dans etsek?', ['Elini ver.', 'C'], ['İki sol ayağım var ama seninle rezil olmaya razıyım.', 'M'], ['Ben eski dans şampiyonuyum, dikkat et.', 'Y', 'eski bir dans şampiyonu olduğunu'], ['Bu kadar yakın durmak için iyi bir bahane.', 'F']],
  ['Çocukken ne olmak istiyordun?', ['Dondurmacı. Hâlâ kapatmadım o dosyayı.', 'K'], ['Bugün olduğum kişiyi hayal edemezdim, biraz üzücü biraz güzel.', 'Z'], ['Astronot. Olabilirdim de, vaktim olmadı.', 'A'], ['Hatırlamıyorum bile. Sen hayalindeki işi mi yapıyorsun?', 'N']],
  ['Arkadaşlarımla tanışmak ister misin bir gün?', ['Yarın müsaidim.', 'C'], ['İsterim ama biraz çekinirim, söyleyeyim.', 'D'], ['Beni görünce seni kıskanırlar, sorun olmaz mı?', 'A'], ['Senin için önemliyse benim için de önemli.', 'N']],
  ['Sosyal medyada beni araştırdın mı?', ['Evet, 2019\'a kadar indim. Kırmızı bere güzelmiş.', 'D'], ['Hayır, ben öyle şeyler yapmam.', 'Y', 'beni internette hiç araştırmadığını'], ['Araştırdım, gözlerin fotoğrafa sığmamış.', 'F'], ['Avukatım gelmeden konuşmam.', 'K']],
  ['Hayatının en güzel günü hangisiydi?', ['Dedemle balığa gittiğimiz sıradan bir salı.', 'D'], ['Henüz yaşamadım. Belki bu akşam başlar.', 'R'], ['Güzel günleri yaşarken fark etmiyoruz, asıl mesele o.', 'Z'], ['Say say bitmez, benim her günüm film gibi.', 'A']],
  ['Biraz sessizleştin, iyi misin?', ['Seni dinlemeyi konuşmaktan çok seviyorum.', 'N'], ['Güzel bir şey söylemeye çalışıyordum, bulamadım.', 'M'], ['Aklımda seni öpmek var, ondan.', 'F'], ['Sistem güncelleniyor, lütfen bekleyin.', 'K']],
  ['Şehirde mi yaşlanmak istersin, uzakta mı?', ['Uzakta. Bir bahçe, bir de senin sesin.', 'R'], ['Karar vermem. Karavan alırım.', 'C'], ['Yaşlanmak mı? Bende öyle bir şey yok.', 'A'], ['İnsan nerede değil, kiminle yaşlanır bence.', 'Z']],
  ['Kıskanç mısındır?', ['Biraz. Üzerinde çalışıyorum.', 'D'], ['Hayır, hiç, asla.', 'Y', 'hiç kıskanç olmadığını'], ['Garson sana iki kere gülümsedi, saydım.', 'K'], ['Rakibim olmadığı için bilmiyorum.', 'A']],
  ['Bir süper gücün olsa ne isterdin?', ['Bu akşamı başa sarabilmek.', 'R'], ['Görünmezlik. Hesap gelince.', 'K'], ['İnsanların ne hissettiğini anlamak. Şu an seninkini mesela.', 'N'], ['Zaten var, sadece göstermiyorum.', 'A']],
  ['Şu masadakiler bize bakıyor, ne yapalım?', ['Selam verip yanlarına oturalım, güzel hikaye olur.', 'C'], ['Baksınlar, ben de olsam sana bakardım.', 'F'], ['Bana bakıyorlardır, alışkınım.', 'A'], ['Rahatsız olduysan yer değiştirelim.', 'N']],
  ['İnsanlarda ilk neye bakarsın?', ['Garsona teşekkür ediyor mu, ona.', 'N'], ['Gözlerine. Seninkilerde biraz fazla oyalandım.', 'F'], ['Kendimden emin değilim ki kimseyi ölçeyim.', 'M'], ['Sustuğunda ne yaptığına. Orada saklanıyor insan.', 'Z']],
  ['Benden bir şey saklıyor musun?', ['Bu kadar iyi geçeceğini düşünmemiştim. Onu saklıyordum.', 'R'], ['Biraz gerginim, belli etmemeye çalışıyorum.', 'D'], ['Hayır, açık kitabım.', 'Y', 'benden hiçbir şey saklamadığını'], ['Patatesinin yarısını yedim.', 'K']]
];
const HOBI_KONU = [
  ['Benim zaafım {hobi}. Senin aran nasıl?', ['Hiç bilmiyorum ama anlatırsan dinlerim.', 'N'], ['Yıllardır içindeyim, uzmanı sayılırım.', 'Y', 'bu konuda uzman olduğunu ({hobi})'], ['Denedim, rezil oldum. Yine denerim.', 'M'], ['Bu hafta sonu beni de götür.', 'C']],
  ['Bütün hafta aklımda {hobi} vardı. Sıkıcı mı geliyor?', ['Konuşurken yüzün aydınlanıyor, nasıl sıkıcı olsun?', 'R'], ['Biraz yabancıyım, yalan yok.', 'D'], ['Bir insanın neye daldığı, kim olduğunu anlatıyor.', 'Z'], ['Ben o işte senden iyiyimdir, iddiaya var mısın?', 'A']]
];
const IS_KONU = [
  ['Mesleğimi duyunca ne düşündün? {is} yani.', ['Zor olmalı. En yorucu tarafı ne?', 'N'], ['Etkilendim, biraz da çekindim.', 'M'], ['Üniformalı halini hayal ettim, itiraf.', 'F'], ['Ben de az kalsın aynı mesleği yapıyordum.', 'Y', 'az kalsın benim mesleğimi yapacağını']],
  ['Hayalim şu: {hayal}. Gülme ama.', ['Gülmem. İlk adımı ne zaman atıyoruz?', 'C'], ['Hayalini söyleyebilen insan yarı yolu gitmiştir.', 'Z'], ['Ben orada ön sırada olurum.', 'R'], ['Açıkçası zor görünüyor ama sana yakışıyor.', 'D']]
];
const MEKAN_KONU = {
  rb: ['Manzara güzel ama sen köprüye değil bana bakıyorsun.', ['Köprü yarın da orada olacak.', 'F'], ['Üşüdüysen ceketimi al.', 'N'], ['Bu terası ben kapatırdım ama abartmak istemedim.', 'A'], ['Köprünün ışıklarını saydım, 236. Heyecandan.', 'K']],
  my: ['Şu şarkıyı bilir misin? Masa söylemeye başladı.', ['Kadehi kaldırıp eşlik edelim.', 'C'], ['Sözlerini bilmiyorum ama ağız oynatırım.', 'K'], ['Bu şarkı bundan sonra bizim olsun.', 'R'], ['Ben bunu sahnede söyledim.', 'Y', 'bu şarkıyı sahnede söylediğini']],
  rs: ['Bu kadar çatal bıçak neden var, anlamadım.', ['Ben de bilmiyorum, dıştan içe gidelim.', 'D'], ['Buranın şefi yakın arkadaşım, sorarız.', 'Y', 'şefin yakın arkadaşın olduğunu'], ['Mum ışığı sana haksız avantaj sağlıyor.', 'F'], ['Biri de sırt kaşımak için.', 'K']],
  kh: ['Kahven soğudu, fark ettin mi?', ['Seni dinlerken unutmuşum.', 'N'], ['Soğuk kahve sıcak sohbetin işaretidir.', 'Z'], ['Soğuk içiyorum artık. Şu an karar verdim.', 'K'], ['Fark etmedim. Gözüm başka yerdeydi.', 'F']],
  bw: ['Kaybeden kazananın bir isteğini yapar. Var mısın?', ['Varım. Kaybetmeye niyetim yok.', 'C'], ['Ben buranın rekorunu kırdım, acırım sana.', 'Y', 'salonun rekorunu kırdığını'], ['Çok kötü oynarım, isteğini şimdiden düşün.', 'M'], ['Kazansam da kaybetsem de isteğim aynı: ikinci buluşma.', 'R']],
  pk: ['Güneş batıyor. Bu sessizlik hoşuma gitti.', ['Bir şey söylemeyip yanına yaklaş.', 'R'], ['Hadi denize girelim, kıyafetle.', 'C'], ['İnsan ancak yanında rahat olduğuyla susabiliyor.', 'Z'], ['Martı sandviçimi aldı, ondan sessizim.', 'K']]
};
const TEPKI = {
  D: { i: ['Bunu açıkça söylemen hoşuma gitti.', 'Çoğu insan burada bir şey uydururdu. Sen uydurmadın.', 'Bak bu gerçekti. Devam et.', 'Teşekkür ederim. Gerçekten.'], n: ['Hmm, dürüstsün.', 'Peki, anladım.', 'Fena cevap değil.'], k: ['Bunu bilmek istediğimden emin değilim.', 'Biraz fazla açık oldu sanki.', 'Tamam. Bunu sonra konuşuruz.'] },
  A: { i: ['İddialısın. Sevdim.', 'Özgüven yakışıyor sana, itiraf edeyim.', 'Ha! Kanıtlamanı isterim bunu.'], n: ['Öyle mi diyorsun?', 'Vay. Peki.', 'Tamam, not aldım.'], k: ['Bu biraz fazla olmadı mı?', 'Kendini anlatmayı seviyorsun galiba.', 'Hı hı. Eminim öyledir.'] },
  M: { i: ['Kendini böyle anlatman çok sevimli.', 'Havalı davranmaya çalışmaman güzel.', 'İçimi ısıttın.'], n: ['Kendine haksızlık etme.', 'Öyle olsun.', 'Peki bakalım.'], k: ['Kendini bu kadar küçültme, yorucu.', 'Biraz özgüven fena olmazdı.', 'Seni ben mi ikna edeceğim şimdi?'] },
  K: { i: ['Dur, içeceğim burnumdan geliyordu!', 'Tamam, buna gerçekten güldüm.', 'Çok kötüydü. Bir tane daha yap.', 'Bunu çalıp arkadaşlarıma anlatacağım.'], n: ['Heh. Fena değil.', 'Tamam, yarım puan.', 'Gülümsedim, sayılır.'], k: ['Ciddi bir şey sormuştum.', 'Hep böyle şakayla mı kaçarsın?', 'Peki. Komik.'] },
  R: { i: ['Bunu söyleyip normal devam edemezsin.', 'Kalbim biraz hızlandı, sen kazandın.', 'Bu cümleyi eve götüreceğim.'], n: ['Tatlısın.', 'Güzel söyledin.', 'Hmm, şairsin yani.'], k: ['Bu bir filmden mi?', 'Biraz hızlı gidiyoruz sanki.', 'Klişe alarmı çaldı.'] },
  F: { i: ['Tehlikelisin sen.', 'Bana böyle bakarsan konuşamam.', 'Devam et, dinliyorum.'], n: ['İltifat olarak alıyorum.', 'Cesursun.', 'Hah, peki.'], k: ['Biraz yavaşla lütfen.', 'Bunu herkese mi söylüyorsun?', 'Rahatsız oldum, konuyu değiştirelim.'] },
  Z: { i: ['Bunu daha önce böyle düşünmemiştim.', 'İşte aradığım sohbet bu.', 'Bir dakika, bunu bir yere yazmam lazım.'], n: ['İlginç bir bakış.', 'Üzerine düşüneceğim.', 'Olabilir.'], k: ['Bu saatte bu kadar derine inmeyelim.', 'Bir an seminerdeyim sandım.', 'Daha basit konuşsak?'] },
  C: { i: ['Ciddi misin? Hadi o zaman!', 'Seninle başım belaya girer. Güzel.', 'Tamam, artık sıkılma ihtimalim kalmadı.'], n: ['Cesurmuşsun.', 'Belki bir gün.', 'Düşünelim onu.'], k: ['Dur, acelemiz ne?', 'Ben plan yapmayı severim.', 'Bu bana biraz fazla ani.'] },
  N: { i: ['Bunu bana kimse sormuyor, biliyor musun?', 'Gerçekten dinliyorsun. Az bulunur.', 'Yanında rahat hissediyorum.'], n: ['Naziksin.', 'Sağ ol, düşünceliymiş.', 'İyiyim böyle.'], k: ['Beni bu kadar kollamana gerek yok.', 'Sorguda gibi hissettim.', 'Biraz alan bırak bana.'] },
  Y: { i: ['Gerçekten mi? Etkilendim.', 'Vay, bunu beklemiyordum!', 'Bunu daha önce niye söylemedin?'], k: ['Yalan söylüyorsun. Gözün kaçtı.', 'Bu doğru değil, değil mi?', 'Hayır. Bir daha dene, bu sefer gerçeğiyle.'] }
};
const VEDA = {
  iyi: ['Bu akşam bitmesin istedim. Bitti ama bir daha olsun.', 'Eve gidince mesaj at. Hayır, ben atarım.', 'Seni hafife almışım. Güzel anlamda.'],
  orta: ['Güzeldi. Bir daha görüşelim, bakalım.', 'Fena değildi. İkinci bir şansı hak ettin.', 'Hâlâ karar veremedim, itiraf edeyim.'],
  kotu: ['Yarın erken kalkacağım. Her gün erken kalkıyorum aslında.', 'Peki. İyi geceler o zaman.', 'Taksim geldi. Çağırmadım ama geldi.']
};
// Sevgililik dönemi: [olay, seçenekler [metin, tarz, bağ, coin]]
const OLAY = [
  ['{ad} bugün işten çok yorgun geldi, konuşmak istemiyor.', ['Çorba yap, yanında sessizce otur', 'N', 6, 15], ['Onu güldürmeye çalış', 'K', 2, 0], ['Üstüne git, ne olduğunu öğren', 'C', -5, 0]],
  ['Tanışma gününüzü unuttun. {ad} akşam yemeğinde sessiz.', ['Unuttuğunu itiraf et ve özür dile', 'D', 3, 0], ['"Sürprizi bozdun, hafta sonu kutlayacaktık" de', 'Y', 2, 0], ['Hemen çık, çiçek ve pasta al', 'R', 5, 70]],
  ['Eski sevgilin mesaj attı. {ad} ekranı gördü.', ['Telefonu uzat, okumasına izin ver', 'D', 5, 0], ['"İş arkadaşı" de', 'Y', 2, 0], ['Şakaya vur', 'K', -3, 0]],
  ['{ad} seni ailesiyle yemeğe davet etti.', ['Tatlı alıp git, herkesi dinle', 'N', 7, 40], ['Git ve başarılarını anlat', 'A', -1, 0], ['Hazır olmadığını söyle', 'D', -3, 0]],
  ['{ad} büyük hayalinden bahsetti: {hayal}. Bunun için şehir değiştirmesi gerekebilir.', ['"Nereye gidersen gelirim"', 'C', 6, 0], ['Artılarını eksilerini birlikte yaz', 'Z', 5, 0], ['"Peki ya biz?" diye sor', 'D', -2, 0]],
  ['Hafta sonu boş. {ad} "bir şey yapalım" diyor.', ['Birlikte {hobi}', 'N', 7, 40], ['Son dakika uçak bileti al', 'C', 7, 150], ['Kanepe, dizi, buzdolabında ne varsa', 'K', 2, 0]],
  ['Bulaşık yüzünden kavga çıktı. Aslında konu bulaşık değil.', ['"Asıl neye kırıldın?" diye sor', 'N', 6, 0], ['Haklı olduğunu ispatla', 'A', -7, 0], ['Bulaşığı yıkarken şarkı söyle', 'K', 3, 0]],
  ['{ad} işte ödül aldı.', ['Küçük bir kutlama hazırla', 'R', 7, 60], ['Herkese paylaş, gururlan', 'A', 3, 0], ['Tebrik et ve kendi haftanı anlat', 'M', -4, 0]],
  ['Bir partide biri seninle açıkça flört etti. {ad} uzaktan izliyor.', ['{ad} için gülümse ve yanına dön', 'R', 6, 0], ['Biraz karşılık ver, zararsız', 'F', -8, 0], ['Sonra kendin anlat', 'D', 4, 0]],
  ['Para sıkıştı, {ad} bu ay katkı istiyor.', ['Hesabı aç, birlikte bütçe yap', 'D', 5, 60], ['"Dert etme, bende çok var" de', 'A', -1, 90], ['Konuyu geçiştir', 'K', -5, 0]],
  ['{ad} hastalandı, planınız iptal.', ['Evde kal, bakımını yap', 'N', 7, 0], ['Komik bir paket gönder', 'K', 4, 25], ['Arkadaşlarınla çık', 'C', -7, 30]],
  ['Yatakta ışıklar kapalı. {ad} soruyor: "Beni neden seviyorsun?"', ['Küçük, gerçek bir ayrıntı söyle', 'D', 7, 0], ['"Çünkü yanında kendim oluyorum"', 'R', 6, 0], ['"Pizzanın kenarını bana verdiğin için"', 'K', 3, 0]],
  ['{ad} sana sormadan ortak arkadaşlarınızı eve çağırmış.', ['Rahatla, geceye katıl', 'C', 4, 20], ['Sonra baş başa kalınca konuş', 'D', 5, 0], ['Odaya çekil', 'M', -5, 0]],
  ['Yağmurda kaldınız, taksi yok.', ['Elini tut, koşun', 'C', 6, 0], ['Ceketini ona ver', 'N', 5, 0], ['"Bu tam filmlik" deyip dans et', 'R', 6, 0]]
];
const NASIL = [
  ['Gez', 'Zemine dokun, oraya yürü. Haritayı parmağınla kaydırabilirsin. Etiketlere ve insanlara dokununca bir şeyler olur.'],
  ['Görevler', 'Üstteki çubuk hep bir sonraki adımı gösterir. Dokununca yol gösterir, bitince ödülünü alırsın.'],
  ['Tanış', 'Başında konuşma balonu olan biriyle konuş. İsimleri ancak tanışınca öğrenirsin.'],
  ['Buluş', 'Dosyasını oku, sevdiği yeri ve konuşma tarzını seç. Kıvılcım çizgiyi geçince sevgili olabilirsiniz.'],
  ['Yalan borçtur', 'O an puan getirir, sonra buluşmada ya da bir şantajcının mesajında geri döner.'],
  ['Herkes birbirini tanır', 'Eski sevgilinin arkadaşı yeni date\'in olabilir. Olanları sabah gazetesinden izle, istersen karış.'],
  ['Takvim', 'Sol üstteki takvime dokun. Her mevsim 14 gün, içinde bir şenlik, bir büyük kutlama ve iki gezgin satıcı günü var. Doğum günlerini unutma.'],
  ['Mevsim bileti', 'Takvimin içinde. Oynadıkça 10 seviye açılır. Ücretsiz yol herkesin, altın yolu coin ile açarsın. Eşyaları o mevsime özel.'],
  ['Laf ağır yayılır', 'Gizli bir buluşma önce bir kişiye, sonra bir masaya, sonra mahalleye ulaşır. Kafeden ne konuşulduğunu öğren, istersen lafı değiştir.'],
  ['Günün', 'Sabah işe git, akşam buluş, gece uyu. Enerjin bitince mutfakta bir şeyler ye.'],
  ['Evin', 'Salon ve bahçe aç, takımları tamamla, eşyaları parmağınla yerleştir. Bahçeye ektiğini her gün sula.'],
  ['Kasaba', 'Evlenince oyun bitmez. Çiftler evlere yerleşir, kira öder. Aynı kasabada yeni biri olarak da oynayabilirsin.'],
  ['Arkadaşlar', 'Mahallede Arkadaşlar düğmesine dokun, kasaba kur ve kodu yolla. Aynı kasabada 8 kişiye kadar oynarsınız.']
];
