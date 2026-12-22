// Her arkadaş çevresinin üç bölümlük hikayesi. Sıra cevre.js içindeki GRUP sırasıyla aynıdır.
// # başlık   = bölüm başı ve mekan numarası   kim:yüz:söz (a, b: çevreden kişiler, r: görüştüğün kişi, 0: anlatıcı)
// ? soru     > tarz puan [bayrak] [$coin] [*son]|cevap|sonuç     x? bayrak varsa   !x? bayrak yoksa
const HIKAYE_METIN = `
#Kayıp kupa
=9
0:0:{a} seni kulübün bahçesinde kenara çekti. Sesi alçak.
a:0:Kırk yıllık kulüp kupası dün gece dolaptan kayboldu. Anahtar sadece üç kişide var.
a:2:Biri {b}, biri ben. Üçüncüsü de {r}. Kimseye söylemedim, önce sana geldim.
?a:Sen {r} için ne dersin?
>D+3 g|{r} böyle bir şey yapmaz, kefilim.|{r} arkasında durduğunu duydu. Gözleri doldu.
>Z+1 s|Suçlamadan önce dolabı görelim.|Dolapta zorlama yok. Biri anahtarı kullanmış.
>C-2 t|Üçünüzü de sorgularım.|{r} bu listeye girdiğini öğrendi. Pek hoşuna gitmedi.
=2
b:0:Biraz konuşabilir miyiz? Kupayı gören biri varmış. Bir kuyumcunun vitrininde.
s?b:0:Dolap zorlanmamış demiştin. Haklıydın, anahtar benim anahtarımdı. Ama ben değildim.
b:2:Anahtarımı bir hafta önce {a} almıştı. Geri de vermedi.
?b:Bunu bilerek ne yapacaksın?
>N+3 k|Önce {a} ile yalnız konuşacağım.|{a} başını eğdi. Anlatacak bir şeyi var belli ki.
>A-1 h|Akşam toplantıda herkesin önünde söylerim.|Haber akşamı beklemeden kulübe yayıldı.
>D+1 k|Sen de gel, birlikte soralım.|Üçünüz bir masaya oturdunuz. Hava ağır.
=3
a:2:Evet, ben aldım. Kulübün borcu vardı, kimse bilmiyordu. Rehin bıraktım, geri alacaktım.
h?a:2:Herkesin önünde rezil oldum. Şimdi anlatsam da kimse dinlemiyor.
?r:Son sözü sana bırakıyorlar. Ne yapalım?
>N+7 $-120 *Borç kapandı|Kupayı birlikte geri alalım, herkes biraz koysun.|Kupa yerine döndü, altına küçük bir plaka eklendi: "Dostlara". {r} elini bırakmadı.
>D+3 *Gerçek ortada|Borcu da kupayı da üyelere açık açık anlat.|{a} istifa etti ama başı dik çıktı. Kulüp ilk kez hesabını yayımladı.
>k?K+5 *Yeni kupa|Eskisi kalsın, yenisini biz yapalım.|Teneke kutudan bir kupa yaptınız. Bu sezon herkes onu kazanmak istiyor.

#Gizli tarif
=1
0:0:Mutfak tayfasının uzun masası. {b} bir kaşık aldı ve kaşığı bıraktı.
b:2:Bu çorba benim. Annemin tarifi. Ve şu an rakip lokantanın menüsünde.
a:0:Bakmayın öyle. Tarifi bilen herkes bu masada.
?b:Sen dışarıdansın. Tarafsız gözle, kim yaptı bunu?
>Z+2 i|Tarifi en son kim, ne zaman pişirdi?|Bir tarih çıktı: iki ay önceki doğum günü. {r} de oradaydı.
>K+1 g|Çorba kaçmış olabilir, kapıya bakalım.|Masa güldü, hava yumuşadı. {b} hariç.
>D-1 r|Belki sormadan bilmek istemediğin biri.|{b} bakışlarını sırayla herkesin üstünde gezdirdi.
=2
r:2:Sana bir şey söylemem lazım. O doğum gününde tarifi bir kağıda yazmıştım. Eve götürmek için.
i?r:0:Tarihi bulduğun an anlayacağını biliyordum zaten.
r:2:Kağıt çantamdan kayboldu. Kimin aldığını tahmin ediyorum, ama {a} bana kızar.
?r:Bunu {b} duyarsa beni masadan kovar.
>D+4 a|Bu akşam birlikte söyleyelim, yanında olurum.|{r} derin bir nefes aldı. "Tamam. Ama elimi bırakma."
>N+3 a|Önce kağıdın izini bulalım, sonra konuşuruz.|Lokantanın aşçısı, {a} ile eskiden aynı mutfakta çalışmış.
>Y-2 y|Kimse bilmesin. Unut gitsin.|{r} sustu. Ama bu sefer sessizliği sana doğruydu.
=1
a:2:Kağıdı ben buldum. İşsiz bir arkadaşa verdim, bir haftalık diye. Menüye koymuş.
y?b:2:Bunu haftalardır biliyormuşsunuz. Hem {r} hem sen.
?b:Ben annemin çorbasını geri istiyorum. Nasıl olacak bu?
>a?R+7 *Annenin çorbası|Menüye onun adını yazsınlar.|Lokantanın menüsünde artık {b} ve annesinin adı var. İlk kaşıkta herkes sustu.
>C+4 $-60 *Büyük kazan|Mahalleye bedava dağıtalım, tarif herkesin olsun.|Sokağa kazan kuruldu. Tarif artık çalınamaz, çünkü herkes biliyor.
>Z+2 *Boş sandalye|Kırgınlık geçsin diye biraz ara verin.|Masada bir sandalye boş kaldı. Bazı tarifler zaman istiyor.

#Son maç
=4
a:0:Mahalle turnuvası var. Kazanan spor salonunun kirasını bir yıl ödetecek. Kaybedersek salon kapanıyor.
b:2:Ve ilk beşten biri sakat. Herkes biliyor, kimse söylemiyor. Bizim {r}.
?a:Oynatalım mı, oynatmayalım mı? Sen ne dersin?
>N+4 k|Önce {r} ne istiyor, onu soralım.|{r} dizine baktı, sonra sana. "Kimse sormamıştı."
>C+1 o|Oynasın, bu maç bir kere olur.|{r} bandajı sıkıca sardı. Fazla sıkıca.
>D+2 d|Sakatsa oynamasın, nokta.|{r} kapıyı çarptı. Akşam mesaj attı: "Haklıydın."
=9
b:0:Rakip takımın kaptanı {a} ile konuşmuş. Para teklif etmiş. Yenilelim diye.
a:2:Kabul etmedim! Ama reddettim de diyemem. Düşüneceğim dedim.
?b:Bunu {r} bilmiyor. Söyleyelim mi?
>D+4 s|Hemen söyle. Takım bilmeli.|{r} bütün takımı topladı. Kimse bağırmadı, bu daha kötüydü.
>Z+1 b|Maçtan sonra. Şimdi odak lazım.|Sır üç kişide kaldı. Sır üç kişide pek durmaz.
>C+2 t|Teklifi biz kaydedelim, tuzak kuralım.|{a} telefonunu masaya koydu. Kayıt açık.
=4
0:0:Son saniyeler. Bir sayı geridesiniz. Bütün mahalle ayakta.
b?a:2:Biri duyurmuş. Herkes beni satılmış sanıyor.
?r:Top bende olacak. Ne yapayım?
>k?R+6 *Son top|Sana güveniyorum. İçinden geleni yap.|{r} şut atar gibi yaptı ve pası {b} yakaladı. Salon kurtuldu.
>t?A+5 *Kayıt altında|Mola al. Kaydı hakeme dinletelim.|Rakip diskalifiye oldu. Kaybederek kazanmak böyle bir şeymiş.
>N+4 *Salon biziz|Sonuç ne olursa olsun yanındayım.|Top çemberden döndü. Ertesi gün mahalle kirayı kendi arasında topladı.

#Sahte afiş
=12
a:0:Bu gece adıma parti var. Afişi gördüm, süper. Tek sorun, ben böyle bir parti yapmıyorum.
b:0:Üç yüz bilet satılmış. Parayı biri topluyor ve o biri biz değiliz.
?a:Üç yüz kişi kapıda beklerken ne yaparız?
>C+4 y|Partiyi gerçekten yapalım.|{r} telefonuna sarıldı. İki saatte ses sistemi bulundu.
>D+1 i|İptal ettiğinizi hemen duyurun.|Duyuru geldi, öfke de. Ama kimse kapıda kalmadı.
>Z+2 p|Parayı takip edelim. Hesap kimin?|Hesap adı takma. Ama açıklamada bir şaka var, {r} bu şakayı tanıyor.
=0
b:2:O şakayı sadece bir kişi yapar. Eskiden ekiptendi. {r} ile de bir geçmişi var.
p?r:2:Açıklamayı görünce anladım. Sana söylemedim çünkü utandım.
r:2:Bana mesaj attı. Parayı bölüşelim, kimse bilmesin diyor.
?r:Cevap yazmadım. Ne yazayım?
>D+3 h|Hayır yaz. Kısa ve net.|"Hayır." Üç nokta belirdi, kayboldu, bir daha belirmedi.
>Z+2 t|Evet de, buluşmaya biz de gelelim.|Buluşma yeri belli oldu: karaoke salonu, gece yarısı.
>N+4 n|Neden yapmış olabilir? Onu sor.|Cevap uzun geldi. İşsiz kalmış. Kimseye söyleyememiş.
=12
0:0:Gece yarısı. Neon ışıkların altında eski bir arkadaş, elinde bir zarf.
t?a:2:Demek tuzak. Bir zamanlar bana kardeşim derdin.
?a:Para burada. Polis mi, kapı mı?
>n?N+7 *Işıkçı aranıyor|Parayı geri ver ve ekibe geri dön.|Bir sonraki gerçek partide ışıklar onun elindeydi. Afişte dört isim yazıyordu.
>D+3 *Kapanış şarkısı|Parayı ver, bir daha görüşmeyelim.|Biletler iade edildi. {r} o gece dans etmedi ama hafiflemişti.
>y?A+5 *Efsane gece|Üç yüz kişi eğlendi. Bunu her yıl yapalım.|Sahte parti gerçek bir geleneğe dönüştü. Kimse ilk yılın hikayesine inanmıyor.

#Gece nöbeti
=2
a:0:Acile isimsiz bir zarf bırakılıyor. Her ay. İçinde borcunu ödeyemeyen hastaların faturaları, ödenmiş.
b:0:Bütün hastane kim olduğunu merak ediyor. Başhekim de. O biraz fazla merak ediyor.
?a:Sence aramalı mıyız?
>N+3 k|Belli ki bulunmak istemiyor. Bırakın.|{r} sana baktı ve hemen başka yere baktı.
>Z+2 a|İz sürmek hastayı da korur.|Zarfların hepsi aynı kırtasiyeden. {r} evinin iki sokak ötesinden.
>K+1 s|Noel Baba erken gelmiş.|Güldüler. {r} biraz geç güldü.
=9
r:0:Yürüyelim mi? Sana göstermem gereken bir şey var.
a?r:2:Kırtasiyeyi sormuşsun. Duydum.
r:2:Zarfları ben bırakıyorum. Babam bir faturayı ödeyemediği için geç kalmıştık. O gün söz verdim.
?r:Ama param bitti. Bu ay on dört fatura var.
>N+5 $-100 y|Bu ay ben de varım.|Zarfı birlikte kapattınız. El yazıları ilk kez iki farklı renkte.
>D+3 d|Bunu tek başına taşıyamazsın. Söyle onlara.|"Bilirlerse büyüsü kaçar." Ama bunu düşüneceğini söyledi.
>R+3 g|Seni zaten seviyordum. Şimdi işim zor.|Başını omzuna koydu. Faturalar bekleyebilirdi, beş dakika.
=2
b:2:Başhekim kameralara bakmış. Yarın toplantı var. {r} kuralları çiğnemiş sayılabilir.
?r:Toplantıya girsem mi, sussam mı?
>d?D+7 *On dört zarf|Gir ve hepsini anlat.|Toplantı bittiğinde herkes cebinden bir şey çıkardı. Artık her ay on dört değil, kırk zarf var.
>y?C+6 *İki el yazısı|İkimiz de girelim. Yarısı benim.|Başhekim iki yazıya baktı ve dosyayı kapattı. "Kamera bozukmuş" dedi.
>N+3 *Sessiz iyilik|Sus. Onlara bir ay ara verdir.|Zarflar bir ay gelmedi. Sonra yine geldi. Bu kez bırakan {a} imiş.

#Sızan video
=0
b:2:Yarın sabah bir video yayımlanacak. Bu masadan birinin kötü bir anı. Kimin, bilmiyoruz.
a:0:Gazeteci sadece "ünlüler masası" yazmış. Herkes kendi hatasını düşünüyor. Bak yüzlerine.
?b:Sen olsan ne yapardın?
>D+3 o|Herkes en kötü anını şimdi anlatsın.|Uzun bir gece oldu. En çok susan {r} oldu.
>Z+1 g|Gazeteciyi arayın, kaynağını sorun.|Kaynak söylemedi. Ama "içeriden" dedi.
>A-1 b|Bana bir şey olmaz, ben ünlü değilim.|{r} güldü ama gözleri gülmedi.
=6
r:2:Videodaki benim. Bir garsona bağırdım. İki yıl önce, çok kötü bir gündü.
o?r:2:O gece anlatmalıydım. Herkes anlattı, ben anlatamadım.
r:2:Menajerler sahte bir hikaye hazırladı. Hastaydı diyecekler.
?r:Bana gerçeği söyle. Ne yapmalıyım?
>D+5 d|O garsonu bul. Kameradan önce ondan özür dile.|Garsonu buldunuz. Şimdi küçük bir kafesi var.
>N+2 n|Sen bugün o insan değilsin. Yanındayım.|{r} o gece telefonunu kapattı. İlk kez uyudu.
>Y-3 y|Hastaydı desinler. İşe yarar.|{r} sana uzun uzun baktı. "Sen de mi?"
=2
0:0:Sabah. Video yayında. Telefonlar susmuyor.
a:0:Sızdıranı da bulduk. {b}. Kendi videosu çıkmasın diye.
y?b:2:Hepimiz yalan söylüyoruz işte. Bana mı kızacaksınız?
?r:Kameralar kapıda. İki dakikam var.
>d?D+7 *İki kahve|Garsonu da yanına al, birlikte çıkın.|Manşet tek cümleydi: "Affetti." Kafede o hafta yer bulunmadı.
>N+4 *Kapalı telefon|Hiç çıkma. Bir hafta dünyadan kaybolalım.|Bir haftada dünya başka bir videoya geçti. Siz deniz kenarındaydınız.
>C+3 *Masada temizlik|Çık ve sızdıranı da söyle.|Masa ikiye bölündü. {r} rolünü kaybetti ama uykusunu geri aldı.

#Yıkım kararı
=11
a:0:Mahalledeki eski sinemayı yıkıyorlar. Yerine otopark. Projede bizim büronun imzası var.
b:2:İmza {r} adına. Ama {r} böyle bir projeyi görmedi bile.
?a:Bunu önce kime söylemeli?
>D+4 r|{r} bilmeli. Şimdi.|{r} imzaya baktı. "Benim. Ama ben atmadım."
>Z+2 b|Belediyedeki dosyayı isteyelim.|Dosya kalın. İçinde bir de tarih var: {r} o gün şehir dışındaymış.
>C+1 e|Sosyal medyada patlatalım.|Bir gecede kırk bin paylaşım. Büronun telefonu kilitlendi.
=10
0:0:Yıkılacak sinemanın içindesiniz. Perde hâlâ asılı.
a:2:İmzayı ben attım. Büro batıyordu. {r} şehir dışındaydı, yetişmesi lazımdı.
e?a:2:Paylaşımlardan sonra oğlum bana okulda sorulanları anlattı.
r:2:On yıllık arkadaşımsın. Bir telefon edebilirdin.
?r:Dava açarsam {a} biter. Açmazsam sinema biter.
>Z+4 p|Üçüncü yol: binayı tescil ettirelim.|Eski bir fotoğraf buldunuz. Mimarı ünlü biriymiş, kimse bilmiyormuş.
>D+2 d|İmzanı geri çek, gerisi {a} için sonuç.|{r} dilekçeyi yazdı. Eli titredi ama yazdı.
>N+3 k|Önce ikiniz konuşun. Ben dışarıdayım.|Bir saat sonra ikisi de ağlamış çıktı.
=10
0:0:Kepçe sokağın başında. Mahalle kaldırımda.
?r:Bize on dakika verdiler. Son bir şey söyleyen var mı?
>p?C+7 *Gala gecesi|Tescil kararını oku. Yüksek sesle.|Kepçe geri döndü. Açılış filmini mahalle seçti. En ön sırada iki kişilik yeriniz var.
>k?N+5 *Perdeyi kurtarmak|Bina gitsin, perdeyi alalım.|Perdeyi parka astınız. Her cuma çimlerde film var, projeksiyon {a} elinde.
>D+2 *Son seans|Vedalaşalım. Bazen kaybedilir.|Kapının kolu şimdi {r} masasında duruyor. "Hatırlamak için" diyor.

#Kapalı dosya
=2
a:0:Yirmi yıl önce bir ihbar mektubu kaybolmuş. Bugün arşivden çıktı. Üstünde bir isim var.
b:2:Haber yaparsam bir adam aklanır, bir aile dağılır. O aileden biri de {r}.
?b:Gazeteci olarak sormuyorum. İnsan olarak ne dersin?
>D+3 s|{r} bunu gazeteden öğrenmesin.|{r} mektubu iki kere okudu. "Bu dayımın yazısı."
>Z+2 a|Mektup gerçek mi, önce onu bilelim.|Uzman baktı: kağıt eski, mürekkep de. Gerçek.
>N+2 b|Adam hâlâ içeride mi?|Hayır. Çıkmış. Ama kimse ona iş vermemiş.
=9
r:2:Dayım sussun istemişler. O da susmuş. Bir masum on bir yıl yattı.
b?r:0:O adamı sormuşsun. İlk soran sen oldun, biliyor musun?
a:0:Dayın hayatta. İstersen onunla konuşabilirsin. Kayıt altında ya da değil.
?r:Benimle gelir misin?
>N+5 g|Kapıda beklerim. İstersen içeri de girerim.|Yaşlı adam kapıyı açınca sadece şunu dedi: "Yirmi yıldır bekliyordum."
>C+3 k|Kayıt cihazını al.|Konuştu. Her şeyi. Kırmızı ışık bir saat yandı.
>Z+1 m|Bir mektup yaz. O da öyle yapmış.|Cevap üç gün sonra geldi. Dört sayfa.
=3
b:0:Haber hazır. Tek bir cümle eksik. Ailenin sözü.
?r:Ne diyeyim? Yirmi yıl için ne denir?
>g?D+7 *On bir yıl|Özür dile. Aile adına, isminle.|Adam gazeteyi kesip cüzdanına koydu. Bir ay sonra bir iş buldu, referansı {r}.
>k?C+5 *Tam kayıt|Hiçbir şey deme, kaydı yayımlasınlar.|Dava yeniden açıldı. Dayı mahkemede ayağa kalktı ve kimse onu susturmadı.
>Y-4 *Tekrar arşive|Haberi yayımlamasınlar.|{b} dosyayı kapattı. Ama anahtarı sana verdi. Ağırlığı hâlâ cebinde.

#Duvardaki şiir
=2
a:0:Kafenin tuvalet duvarına her hafta bir dize yazılıyor. Sekiz haftadır. Müşteriler sırf onun için geliyor.
b:0:Bir yayınevi sahibini arıyor. Kitap yapacaklarmış. İyi para.
?a:Kim olduğunu bulalım mı?
>R+2 d|Altına bir dize de siz yazın, cevap versin.|Ertesi hafta cevap geldi: "Geç kaldın ama geldin."
>Z+2 y|Yazıyı müşterilerin siparişleriyle karşılaştıralım.|İki isim kaldı. Biri {r}.
>K+1 k|Tuvalete kamera koyamayız, onu söyleyeyim.|Kahkaha koptu. {r} kahvesini döktü.
=6
r:0:Bunu sana göstermemem lazımdı.
0:0:{r} bir defter açtı. Sekiz dize, altı çizili. Dokuzuncusu yarım.
d?r:1:Altına yazan sendin, değil mi? El yazından tanıdım.
r:2:Kitap istemiyorum. İsmim olursa bir daha yazamam.
?r:Beni ele verecek misin?
>N+4 s|Sır bende. Dokuzuncuyu bitir yeter.|O gece bitirdi. Yalnız sana okudu.
>C+2 c|Bence korkuyorsun. Ve yazık olur.|Uzun bir sessizlik. "Korkuyorum tabii."
>A-3 a|Bu para kaçmaz, söyleyelim.|Defteri kapattı. Fazla hızlı kapattı.
=2
b:2:Biri çıkmış, şiirler benim diyor. Yayıncıya sözleşme imzalatacak.
a?b:0:Sen biliyormuşsun gibi bakıyorsun.
?r:Şimdi ne yapacağım?
>s?R+7 *Dokuzuncu dize|Duvara git ve sonuncuyu yaz. Herkes görsün.|Kafe sustu. Sahtekar kapıdan çıkarken {r} hâlâ yazıyordu.
>c?C+6 *Kapakta bir isim|Adını söyle. Yanındayım.|Kitap çıktı. İthaf sayfasında tek harf var: senin adının ilk harfi.
>K+3 *Beyaz boya|Duvarı boyayalım, kimse kazanmasın.|Duvar bembeyaz. İki hafta sonra köşede küçücük bir dize belirdi.

#Eksik yolcu
=0
a:0:Son uçuşta bir yolcu inmedi. Listede var, koltuk boş, kapı kapalıydı.
b:2:Kayıtlara göre o yolcu {r} için gelmiş. Adı da sende yazıyor mu, bak.
?a:Bu ismi tanıyor musun?
>D+2 t|Hayır. Ama {r} tanıyor mu, sorarım.|{r} ismi duyunca oturdu. "Kardeşim."
>Z+3 l|Listeyi kim onayladı?|İmza {b}. "Alışkanlıkla" onaylamış.
>K-1 u|Belki paraşütle atlamıştır.|Kimse gülmedi. {r} hiç gülmedi.
=9
r:2:Altı yıldır konuşmuyoruz. Gelecekti. Son anda kapıdan dönmüş.
l?b:2:Binmedi. Ben indi sandım. Hata benim.
r:2:Bana bir not bırakmış: "Yine yapamadım."
?r:Ben mi gideyim, o mu gelsin?
>C+5 g|Yarın ilk uçakta iki yer var.|{r} valiz hazırlamadı. Sadece bir fotoğraf aldı.
>N+4 a|Ara. Sadece sesini duysun.|Telefon açıldı. İkisi de bir dakika konuşmadı. Yetti.
>Z+1 b|Altı yıl bekledi, bir hafta daha bekler.|{r} başını salladı ama bavulu kapının yanında durdu.
=5
0:0:Rüzgarlı bir tepe. Altı yıl, on adımlık mesafe.
b?a:0:Kardeşi dayanamamış, bu kez kendi gelmiş.
?r:Ne diyeceğimi bilmiyorum.
>g?R+7 *Yan koltuk|Deme. Yürü.|On adım, beş adım, sıfır. {a} arkada uçağın motorunu susturdu.
>a?N+6 *Uzun arama|Telefonda sustuğunuz yerden devam edin.|"Alo" dedi {r}, yüzüne bakarak. Kardeşi güldü.
>K+4 *Rötar|"Altı yıl rötar yaptın" de.|Şaka kötüydü. İkisi de kahkahadan ağladı.

#Boş koltuk
=10
b:0:Her gösteride üçüncü sıra, yedi numara satılıyor ama boş kalıyor. İki yıldır.
a:0:Biletleri aynı kart alıyor. Sahne arkası buna uğur diyor. Ben ürperiyorum.
?b:Sen de merak ettin, belli.
>C+3 o|Bu gece ben oturayım o koltuğa.|Koltuğun altında bir zarf buldun. Üstünde {r} yazıyor.
>Z+2 k|Kartın sahibini bulabilir miyiz?|Kart bir vakfa ait. Vakıf on yıl önce kapanmış.
>N+3 b|Belki biri için ayrılıyordur.|{r} sahneye baktı. "Belki."
=12
r:2:O koltuk hocamın. Beni sahneye ilk o çıkardı. Son gösterimi izleyemedi.
o?r:0:Zarfı buldun demek. Her ay bir mektup yazıyorum. Okumasını beklemiyorum.
k?r:0:Vakıf onundu. Kartı bana bırakmış.
a:2:Yeni müdür o koltuğu satışa açıyor. Yarından itibaren.
?r:Bir koltuk için kavga edilir mi?
>R+4 m|Edilir. Hatta adını yazalım.|Küçük bir pirinç plaka sipariş ettiniz.
>D+2 s|Belki vedalaşma vaktidir.|{r} uzun uzun sustu. "Belki de haklısın."
>K+3 p|Koltuğu çalalım.|Bir tornavida, iki suç ortağı. Eğlenceli bir gece olacak.
=10
0:0:Perde birazdan açılacak. Müdür üçüncü sıraya doğru yürüyor.
?r:Şimdi ya da hiç.
>p?C+6 *Koltuk firarda|Ben müdürü oyalarım, sen koltuğu al.|Koltuk şimdi evinizde. Biraz gıcırdıyor. En sevdiğiniz yer orası.
>m?R+7 *Yedi numara|Plakayı tak ve müdüre hikayeyi anlat.|Müdür oturdu, ağladı, kalktı. O koltuk bir daha satılmadı.
>N+5 *Son alkış|Bu gece ona oyna. Sonra bırak.|Işıklar yandığında üçüncü sıra yedi numarada bir çocuk oturuyordu ve ayakta alkışlıyordu.

#Gece ışıkları
=9
a:0:Ormanda geceleri ışık var. Bir haftadır. Hayvanlar bizim barınağa doğru kaçıyor.
b:2:Kaçak kesim olabilir. Ya da daha kötüsü. {r} tek başına bakmaya gitmek istiyor.
?a:Onu durdurabilecek tek kişi sensin.
>C+4 b|Durdurmam. Birlikte gideriz.|{r} sırıttı ve sana bir fener fırlattı.
>N+3 h|Önce hayvanlara bakalım, orman bekler.|Topal bir tilki kucağında uyudu. {r} fotoğrafını çekti.
>Z+2 j|Jandarmaya koordinat verelim.|"Bakarız" dediler. Bakmadılar.
=5
0:0:Çalıların arkasındasınız. Işıklar yaklaşıyor. Üç kişi, bir kamyonet.
r:0:Ağaç kesmiyorlar. Bak. Fidan dikiyorlar.
b:2:Tanıyorum birini. Eskiden avcıydı. Geçen yangında evini kaybetti.
?r:Çıkalım mı ortaya?
>N+4 c|Çıkalım. Çay ister misiniz diyelim.|Çay vardı. Termos elden ele dolaştı.
>Z+2 s|Hayır. Gizli kalmak istiyorlar.|Sessizce geri döndünüz. Sabah kapılarında üç çift yeni eldiven vardı.
>D+1 i|İzinsiz dikim de suç, biliyorsun.|{r} sana baktı. "Bazen kanun geç uyanıyor."
=9
a:2:Belediye alanı imara açıyor. Fidanlar sökülecek. Dört yüz tane.
?r:Dört yüz fidan. Bir gecede ne yapılır?
>c?C+7 *Dört yüz saksı|Herkes bir tane alsın, evine götürsün.|O gece mahallede dört yüz kapı çalındı. Sizin salondakinin adı şimdiden var.
>s?Z+5 *Nadir tür|Fidanlardan biri koruma altında olabilir.|Bir tanesi gerçekten öyleymiş. Bir fidan, dört yüz fidanı kurtardı.
>D+3 *Kök salmak|Sabah hepimiz orada duralım.|Dozer üç saat bekledi. Sonra şoför indi ve kürek istedi.

#Şişedeki mektup
=5
b:0:Ağa bir şişe takıldı. İçinde mektup var. Tarih otuz yıl öncesinin.
a:0:"Seni bu koyda beklerim, her yıl aynı gün" yazıyor. İmza yok. Tarih, bu cumartesi.
?b:Gidip bakalım mı?
>R+4 g|Elbette. Ya biri hâlâ bekliyorsa?|{r} gözlerini kaçırdı. "Ben de bunu düşündüm."
>Z+2 a|Kimin yazdığını bulalım önce.|Limandaki eski defterde bir isim: {a} için tanıdık.
>D+1 k|Otuz yıl geçmiş. Umut vermeyelim.|{r} mektubu katladı. Ama atmadı.
=1
a:2:Yazıyı tanıdım. Amcamın. O cumartesiyi kaçırmış, fırtına varmış. Otuz yıl sustu.
g?b:0:Koya baktık. Kayada kazılı otuz çizgi var. Biri her yıl gelmiş.
r:1:Yani biri gerçekten bekliyor.
?a:Amcam seksen yaşında. Kalbi zayıf. Söyleyelim mi?
>D+4 s|Söyle. Karar onun.|Amca şapkasını istedi. "Hangi gömleğim temiz?"
>N+3 b|Önce bekleyen kişiyi bulalım.|Bakkal gülümsedi. "Şu mavi panjurlu ev."
>Y-2 y|Söyleme. Üzülür.|{r} o akşam az konuştu.
=5
0:0:Cumartesi. Koy sakin. Kayaların üstünde ince bir siluet.
y?a:2:Amcam mektubu cebimde bulmuş. Bana çok kızdı. Ama geldi.
?r:Biz ne yapalım şimdi?
>s?R+7 *Otuz birinci çizgi|Hiçbir şey. Uzaktan izleyelim.|İki yaşlı insan yan yana oturdu. Kayaya otuz birinci çizgi atılmadı, gerek kalmadı.
>b?N+6 *Mavi panjurlu ev|Tekneyi yanaştır, son adımda yardım edelim.|El ele çıktılar kıyıya. O evde artık iki terlik var.
>K+4 *Yeni şişe|Biz de bir mektup atalım denize.|Mektupta ne yazdığını otuz yıl kimse bilmeyecek. Tarihi ise ikiniz biliyorsunuz.

#Son bölüm
=4
a:0:Eski bir oyun bulduk. Tek kopya. Son bölümü kimse geçememiş. Çünkü bir şifre istiyor.
b:0:Yapımcısı ortadan kaybolmuş. Jenerikte tek bir teşekkür var: {r}.
?a:Tesadüf mü bu?
>D+3 s|{r}, bilmediğimiz bir şey mi var?|"Çocukluğumdan biri. Uzun hikaye."
>Z+3 k|Koda bakalım, orada iz vardır.|Kodda bir yorum satırı: "o hatırlar".
>K+1 g|Belki {r} geleceğe gitmiştir.|{r} güldü. Sonra bir an gerçekten düşündü.
=6
r:2:Komşu çocuğuydu. Birlikte oyun yapardık. Taşındık, mektuplarına cevap yazmadım.
k?r:0:"O hatırlar." Hatırlıyorum. Ama hangisini istiyor, bilmiyorum.
?r:Şifre bizim aramızda bir kelime olmalı.
>N+4 n|Onunla en mutlu olduğun günü anlat.|Ağaç ev. Yağmur. Bir köpek. "Fındık!" diye bağırdı.
>Z+2 m|Eski mektuplar duruyor mu?|Bir kutu dolusu. En altta açılmamış bir tane.
>C+1 d|Hepsini deneyelim, sabaha kadar.|İki yüz on dört deneme. Sıfır sonuç. Çok kahve.
=4
0:0:Ekran yanıp sönüyor. Herkes sandalyesinin ucunda.
d?b:0:İki yüz on beşinci deneme. Bu sefer {r} yazıyor.
?r:Yazıyorum. Elimi tut.
>n?R+7 *Fındık|Bas tuşa.|Kapı açıldı. Oyunun içinde bir ağaç ev, bir köpek ve bir telefon numarası. Numara hâlâ çalışıyordu.
>m?D+6 *Açılmamış zarf|Önce o mektubu aç.|Mektupta şifre değil bir davet vardı. İki hafta sonra dört kişilik bir takım oldunuz.
>K+3 *Bitmeyen oyun|Bitirmeyelim. Sonu kalsın.|Oyunu rafa kaldırdınız. Bazı kapıların kapalı durması güzelmiş.

#Tahliye kağıdı
=1
a:2:Çarşıdaki bütün dükkanlara aynı kağıt geldi. Otuz gün. Çıkın diyorlar.
b:0:Mal sahibi değişmiş. Yeni sahibin adı gizli. Ama vekaleti bir akraba takip ediyormuş. {r} ile aynı soyad.
?a:Sen {r} ile konuşur musun? Biz çekiniyoruz.
>D+3 k|Konuşurum. Hem de bugün.|{r} kağıda baktı. "Kuzenim. Bana hiç söylemedi."
>N+3 d|Önce dükkanları gezeyim, kime ne olacak bileyim.|Her dükkanda bir çay. Akşama yedi çay, yedi hikaye.
>A-1 b|Hallederim ben, dert etmeyin.|Büyük söz verdin. Şimdi herkes sana bakıyor.
=3
r:2:Kuzenimle görüştüm. Bana da pay teklif etti. Susmam için.
d?r:0:Yedi hikayeyi ona da anlattım. Dördüncüde saatine baktı.
b?a:0:Halledeceğim demiştin. Yirmi gün kaldı.
?r:O para bütün borçlarımı kapatır, bilesin.
>D+4 h|Karar senin. Ama o çarşıda büyüdün.|{r} çeki ikiye katladı ve masada bıraktı.
>Z+3 o|Payı al. İçeriden dur, oy hakkın olur.|{r} yavaşça gülümsedi. "Hiç böyle düşünmemiştim."
>N+2 n|Ne seçersen seç, yanındayım.|"Bunu söylemen daha da zorlaştırdı."
=1
0:0:Otuzuncu gün. Çarşının ışıkları sırayla yanıyor. Kimse taşınmamış.
?a:Kamyon sokağın başında. Son fikri olan?
>o?Z+7 *Yüzde on|{r} oyunu kullansın.|Yüzde onla satış durdu. Kuzen küplere bindi. Çarşı o gece dükkanları kapatmadı.
>h?C+6 *Yedi çay|Kamyonun önüne masa kuralım. Çay da olsun.|Şoför indi, sekizinci çayı içti ve geri gitti. Haberler bunu üç gün gösterdi.
>N+3 *Yeni sokak|Beraber taşınalım. Çarşı bina değil ki.|Yan sokakta yedi yeni tabela. Aynı ustalar, aynı kavga, daha iyi ışık.

#Çalıntı tez
=11
a:0:Bir tez geldi önüme. Parlak. Fazla parlak. Çünkü yarısını on yıl önce {r} yazmış.
b:2:Yazan öğrenci bursla okuyor. Bu duyulursa biter.
?a:Etik kurul yarın. Ne yapardın?
>Z+3 o|Önce öğrenciyi dinlerdim.|Öğrenci kaynağı gösterdiği sayfayı bulamadı. Elleri titriyordu.
>D+3 r|{r} bilmeli, eser onun.|{r} okudu ve sessizce "Benimkinden iyi olmuş" dedi.
>C-1 k|Kural kuraldır, kurula gitsin.|Dosya kapandı ve mühürlendi. {r} buna sevinmedi.
=2
r:0:Öğrenciyle buluştum. Benim o tezi neden yarım bıraktığımı sordu.
o?r:0:Onu dinlemişsin. Bana "ilk siz" dedi senin için.
r:2:Doğrusunu istersen, danışmanım fikrimi çalmıştı. Ben de bıraktım.
?r:Şimdi aynı yerdeyim. Bu kez masanın öbür tarafında.
>D+4 a|O zaman susmuştun. Şimdi konuş, ikisi için de.|{r} eski bir dosyayı raftan indirdi. Üstü toz.
>N+4 b|Öğrenciye senin görmediğin şansı ver.|Bir hafta boyunca birlikte dipnot yazdılar.
>Z+2 u|Bir fikir kimin olur ki zaten?|Bu soruyu üç saat tartıştınız. Kahve bitti.
=11
0:0:Kurul salonu. Uzun masa. Öğrenci en uçta.
b:0:Karar için son söz {r} için ayrıldı.
?r:Bana bak ve doğru mu yapıyorum söyle.
>b?N+7 *Ortak imza|Tezi birlikte yayımlayın.|Kapakta iki isim yan yana. {r} on yıl sonra tezini bitirdi.
>a?D+6 *Eski dosya|Kendi hikayeni anlat onlara.|Salon sustu. O gün iki dosya açıldı, eskisi daha kalındı.
>Z+3 *İkinci şans|Baştan yazsın, bir yıl süre verin.|Bir yıl sonra kapıda bir zarf: "Bu seferki tamamen benim."

#Gece yarışı
=0
b:0:Eski pistte gece yarışları başlamış. Yasak. Ve kazanan arabanın numarası kırk iki.
a:2:Kırk iki benim eski numaram. O arabayı on yıl önce hurdaya vermiştim.
?a:Biri benim adımla yarışıyor. Kim olabilir?
>C+3 p|Bu gece piste gidip görelim.|Kırk iki numara toz içinde geçti. Direksiyondaki kaskın altından bir gülüş.
>Z+2 h|Hurdacıya soralım, kime satmış?|Defterde bir isim: {r}.
>N+2 k|Seni üzen araba mı, isim mi?|{a} omuz silkti. "İkisi de galiba."
=9
r:2:Tamam. Direksiyondaki benim. Arabayı hurdadan ben aldım, iki yılda onardım.
h?r:0:Defteri gördüğünü biliyordum. Hurdacı çok konuşur.
r:0:{a} benim çocukluk kahramanımdı. Numarayı değiştirmeye elim varmadı.
?r:Bu cumartesi son yarış. Bırakmamı mı isteyeceksin?
>D+3 b|Evet. Orada ışık yok, bariyer yok. Korkuyorum.|{r} anahtarı avucuna koydu. "Bir geceliğine sende dursun."
>N+4 a|{a} bilsin. Belki o konuşmalı.|{a} arabayı görünce kaputuna dokundu ve uzun süre çekmedi elini.
>C+1 y|Yanında ben de olurum.|{r} yüzüne baktı. "Hayır. Sen olmazsın. İşte o zaman anladım."
=9
0:0:Cumartesi gecesi. Motorlar çalışıyor. Kırk iki en önde.
y?r:0:Seni yanımda istemeyince düşündüm. Kendimi niye istiyorum orada?
?r:Ne yapıyoruz?
>a?R+7 *Gündüz pisti|Anahtarı {a} alsın. Gerçek pistte, gündüz.|Pist sahibi ikisine de kask verdi. Kırk iki numara on yıl sonra yasal olarak birinci oldu.
>b?D+6 *Kontak kapalı|Anahtar bende. Eve gidelim.|O gece virajda bir araba bariyersiz yoldan çıktı. Şoför iyi. {r} sana sarılıp uzun süre bırakmadı.
>C+3 *Ceza makbuzu|Polisi aradım. Beş dakikan var.|Pist kapandı, araba kurtuldu. {r} üç gün konuşmadı, dördüncü gün teşekkür etti.
`;
const HIKAYE = HIKAYE_METIN.trim().split(/\n\s*\n/).map(b => {
  const h = { b: [] }; let c = null;
  for (const l of b.split('\n')) {
    let m; if (l[0] === '#') { h.ad = l.slice(1); continue; } if (l[0] === '=') { h.b.push(c = { y: +l.slice(1), k: [], o: [] }); continue; }
    if ((m = l.match(/^\?(\w):(.+)$/))) { c.s = [m[1], m[2]]; continue; }
    if ((m = l.match(/^>(?:(\w)\?)?([A-Z])([+-]\d+)(?: \$-(\d+))?(?: (\w))?(?: \*([^|]+))?\|([^|]+)\|(.+)$/))) { c.o.push({ ger: m[1], t: m[2], p: +m[3], f: m[5], coin: +(m[4] || 0), son: m[6], m: m[7], r: m[8] }); continue; }
    if ((m = l.match(/^(?:(\w)\?)?([ab0r]):([012]):(.+)$/))) { c.k.push({ ger: m[1], kim: m[2], yuz: +m[3], m: m[4] }); continue; }
    throw Error('hikaye satırı okunamadı: ' + l);
  } h.son = h.b[2].o.map(o => o.son); return h;
});
