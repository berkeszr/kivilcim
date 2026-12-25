// Karşılaşma ve sohbet yazıları. Her havuzdan çekilen satır, havuz tükenmeden tekrar gelmez (bkz. parca_sahne.js, cek()).
// {o}: karşındakinin adı, {ben}: senin adın, {hobi} {yemek} {muzik} {sinir} {mekan} {is}: karşındakinin bilgileri
const YAZILAR = {
  // konuşma başlamadan önce: seni nasıl fark etti
  sahne: {
    sokak: ['Ayakkabısının bağcığını bağlıyor. Başını kaldırınca göz göze geldiniz.', 'Vitrine bakıyordu, camda seni gördü.', 'Telefonuna bakarak yürürken az kalsın sana çarpıyordu.', 'Bir kediyle ciddi ciddi konuşuyor. Yakalandığını anladı.', 'Elinde iki simit var. Biri fazla gibi.', 'Aynı anda aynı yöne çekildiniz. Sonra yine aynı yöne.', 'Rüzgar elindeki kağıdı uçurdu. Sen yakaladın.', 'Kulaklığını çıkardı. Demek ki konuşmaya değer buldu.', 'Yolu tarif ettiği turist gitti. Sen kaldın.', 'Güneşe karşı gözünü kısmış, seni tanıdığı biri sandı.', 'Bir haritaya ters tutarak bakıyor.', 'Kaldırımdaki çizgilere basmadan yürüyordu. Gördüğünü gördü.'],
    ofis: ['Kahve makinesinin önünde sıra bekliyor. Makine bozuk, o bilmiyor.', 'Asansörde ikiniz. Dokuzuncu kata daha var.', 'Yazıcıyla kavga ediyor. Yazıcı kazanıyor.', 'Toplantıdan çıkmış, yüzünde kurtulmuş insan ifadesi var.', 'Yanlış kata gelmiş ama belli etmemeye çalışıyor.', 'Mutfakta son kurabiyeye aynı anda uzandınız.', 'Pencereden dışarı bakıyor. Mesai bitimine üç saat var.', 'Elinde bir yığın dosya, kapıyı ayağıyla açmaya çalışıyor.'],
    market: ['Aynı kavuna aynı anda uzandınız.', 'Son kalan ekmeği elinde tutuyor. Biraz suçlu.', 'Avokado sıkıyor. Yüzü çok ciddi.', 'Alışveriş listesini evde unutmuş, ezberden gidiyor.', 'Sepetinde sadece dondurma ve pil var.', 'Kasada önünde. Bozuk para arıyor, bulamıyor.', 'Domates seçiyor. Üçünü eledi, dördüncüyle konuşuyor.', 'Yüksek raftaki kavanoza yetişmeye çalışıyor.'],
    park: ['Bankta bir yabancı oturuyor. Göz göze geldiniz.', 'Ördeklere simit atıyor. Ördekler seçici çıktı.', 'Çeşmenin kenarında kitabını kapattı, sana baktı.', 'Bir köpek ikinizin arasında topu kime vereceğini düşünüyor.', 'Çimlere uzanmış bulutlara isim takıyor.', 'Bankın öbür ucunu işaret etti. Yer var.', 'Yaprağın birini havada yakaladı, etrafta gören var mı diye baktı.', 'Koşuyormuş gibi yaptı. Üç adım sonra vazgeçti.'],
    kasaba: ['Posta kutusunu tamir ediyor. Çekiç ters tarafta.', 'Bahçe çitinin üstünden komşunun kedisine laf anlatıyor.', 'Boş arsaya bakıp kafasında ev kuruyor.', 'Elinde bir tabak börek, hangi kapıya götüreceğini şaşırmış.', 'Sokak lambasının altında durmuş, seni süzüyor.', 'Bisikletinin zincirini takmaya çalışıyor, elleri simsiyah.', 'Yağmur yağacak mı diye göğe bakıyor. Sonra sana baktı.', 'Mahalle panosundaki ilanı okuyor. İlan üç yıllık.']
  },
  // ilk tanışma: [açılış sorusu, cevaplar...] cevaplardan üçü rastgele gösterilir
  tan: [
    ['Tanışıyor muyuz?', ['Henüz değil. Ben de bunu düzeltmek istiyordum.', 'F'], ['Hayır, ama yüzün güven verdi.', 'N'], ['Ben ünlüyüm, ondan tanıdık geliyorum.', 'A'], ['Yok. Sadece bakıyordum, yakalandım.', 'D']],
    ['Bana mı bakıyordun, arkamdaki tabelaya mı?', ['Tabela da güzelmiş ama hayır.', 'F'], ['Sana. Biraz utandım şimdi.', 'M'], ['Tabelaya. Üstünde ne yazıyor sence?', 'K'], ['Sana. Dalgın görünüyordun, iyi misin?', 'N']],
    ['Bir şey mi soracaktın?', ['Adını. Gerisini sonra düşünürüm.', 'C'], ['Evet ama yanına gelince unuttum.', 'K'], ['Hayır. Selam vermek istedim, hepsi bu.', 'D'], ['Günün nasıl geçiyor? Gerçekten soruyorum.', 'N']],
    ['Sen buralı değilsin galiba?', ['Yeni sayılırım. Rehbere ihtiyacım var.', 'M'], ['Bu sokağın yarısı benim sayılır.', 'A'], ['İnsan nerede rahatsa oralı oluyor bence.', 'Z'], ['Buralıyım ama bu sokağı ilk kez bu kadar güzel görüyorum.', 'R']],
    ['Saatin var mı? Benimki yine durmuş.', ['Var. Ama seninle durması fena olmaz.', 'R'], ['Üçe çeyrek var. Bir yere mi geç kaldın?', 'N'], ['Var, yanlış gösteriyor. İkimiz de kaybolduk.', 'K'], ['Zaman zaten abartılıyor. Önemli olan kiminle geçtiği.', 'Z']],
    ['Lütfen anket yapmıyor ol.', ['Tek soruluk. Adın ne?', 'F'], ['Yapıyorum. Birinci soru: neden bu kadar yorgunsun?', 'K'], ['Hayır, söz. Sadece konuşacak birini arıyordum.', 'D'], ['Benim zamanım ankete yetmeyecek kadar değerli.', 'A']],
    ['Yardıma mı ihtiyacın var, yoksa cesaret mi topluyorsun?', ['İkincisi. Az kaldı.', 'D'], ['Topladım bile. Kahve?', 'C'], ['Yardım. Güzel birine ne denir, bilemedim.', 'F'], ['Asıl sen yardım ister misin, ellerin dolu.', 'N']],
    ['Bugün üçüncü kez karşılaşıyoruz, farkında mısın?', ['Farkındayım. Dördüncüyü beklemek istemedim.', 'C'], ['Kasaba küçük, sen dikkat çekicisin.', 'F'], ['Tesadüf dediğimiz şey bazen inat ediyor.', 'Z'], ['İlk ikisinde konuşmaya çekindim.', 'M']],
    ['Dur, tahmin edeyim. Yanlış kişi sandın.', ['Doğru kişi olabilir diye düşündüm.', 'R'], ['Evet. Ama düzeltmeye hiç niyetim yok.', 'F'], ['Hayır, seninle konuşmaya geldim. Bu kadar.', 'D'], ['Ben yanılmam. Genelde.', 'A']],
    ['İyi günümdesin. Dün olsa konuşmazdım.', ['Dün ne oldu? Anlatmak istersen.', 'N'], ['O zaman şansımı bugün kullanayım.', 'C'], ['Dün ben de kendimle konuşmuyordum.', 'K'], ['Herkesin öyle bir dünü var.', 'Z']],
    ['O gülümseme bana mıydı?', ['Sanaydı. İade kabul etmiyorum.', 'F'], ['Aklıma fıkra gelmişti ama artık sana.', 'K'], ['Sanaydı. Biraz titrek oldu, kusura bakma.', 'M'], ['Yüzüne baktım, kendiliğinden oldu.', 'R']],
    ['Biri beni takip ediyor sandım. Sen misin?', ['Aynı yöne yürüyordum, ürküttüysem özür dilerim.', 'D'], ['Ben takip etmem, takip edilirim.', 'A'], ['Sen de benim önümden gidiyorsun, şüpheli.', 'K'], ['İstersen önden ben yürüyeyim, rahat et.', 'N']],
    ['Kahve içecek zamanın var gibi duruyorsun. Kıskandım.', ['Var. İkincisini de ben ısmarlarım.', 'C'], ['Zamanım yok aslında, sen durdurdun.', 'R'], ['Var ama param yok. Dürüst olayım.', 'D'], ['Senin neden yok? Kim yoruyor seni?', 'N']],
    ['Bu ceketi nereden aldın? Ciddi soruyorum.', ['Kardeşimin. Haberi yok.', 'K'], ['Özel dikim. Bende her şey özel.', 'A'], ['İkinci el. İyi görünmesine şaşırdım ben de.', 'M'], ['Söylerim ama karşılığında adını isterim.', 'F']],
    ['Sen hiç konuşmadan önce bu kadar bekler misin?', ['Güzel cümle arıyordum. Bulamadım, geldim.', 'D'], ['Sadece önemli olduğunda.', 'R'], ['Sessizlik de bir tür giriş cümlesi.', 'Z'], ['Normalde hayır. Hadi bir yere gidelim.', 'C']],
    ['Şunu tutar mısın? Bir saniye. Tamam, artık tanışıyoruz.', ['İmza da gerekiyor mu?', 'K'], ['Bir saniye az oldu, biraz daha tutabilirim.', 'F'], ['Tabii. Başka taşınacak bir şey var mı?', 'N'], ['Bana güvendin yani. Hoşuma gitti.', 'R']],
    ['Sence yağar mı bugün?', ['Yağsın. Sığınacak yer ararız.', 'C'], ['Dizim ağrımıyor, yağmaz.', 'K'], ['Bilmem. Sen yağmuru sever misin?', 'N'], ['Havadan konuşan iki kişi aslında başka şey konuşuyor.', 'Z']],
    ['Sen de mi birini bekliyorsun?', ['Bekliyordum. Galiba geldi.', 'R'], ['Hayır. Ekildim. Yarım saat oldu.', 'D'], ['Beni genelde beklerler.', 'A'], ['Beklemiyorum ama seninle bekleyebilirim.', 'N']],
    ['Bu mahallede herkes herkesi tanır. Seni tanımıyorum.', ['Eksiği hemen kapatalım.', 'C'], ['Pek göze batan biri değilim.', 'M'], ['Demek dedikodular sana ulaşmamış.', 'A'], ['Tanımak uzun iş. Bugün başlasak?', 'Z']],
    ['Affedersin, yüksek sesle mi düşündüm az önce?', ['Evet. Güzel şeyler düşünüyorsun.', 'F'], ['Yarısını duydum, yarısını ben tamamladım.', 'K'], ['Duydum. İçini dökmek istersen buradayım.', 'N'], ['Duymamış gibi yapacaktım, beceremedim.', 'D']],
    ['Bana iyi bir haber ver. Herhangi bir şey.', ['Sokağın başındaki fırın sıcak ekmek çıkardı.', 'N'], ['Ben geldim.', 'A'], ['Bugün bitmedi. Daha her şey olabilir.', 'Z'], ['Çorabımın ikisi de aynı renk. Uzun zaman sonra ilk.', 'K']],
    ['Yüzün tanıdık. Gazetede çıktın mı sen?', ['Çıktım, manşetten. Kesip saklarsın.', 'A'], ['Çıkmadım. Çıksam da küçük harflerle.', 'M'], ['Hayır. Belki yarın ikimiz birden çıkarız.', 'C'], ['Belki rüyandadır. Tamam, bunu söylemedim say.', 'R']],
    ['Bakma öyle, saçımı bugün ben de beğenmedim.', ['Ben beğendim. Tartışmaya kapalı.', 'F'], ['Benimkini gördün mü? Rahatla.', 'K'], ['Saçına bakmıyordum. Yorgun gibisin.', 'N'], ['Fena değil. Dünkünü görmedim tabii.', 'D']],
    ['Bir soru: pide mi, pizza mı? Dikkatli cevap ver.', ['Pide. Bunun için kavga ederim.', 'C'], ['Yanında kim varsa ona göre değişir.', 'R'], ['İkisi de hamur, hepimiz hamuruz.', 'Z'], ['Pizza. Biliyorum, gidiyorum.', 'D']]
  ],
  // adını söylerken
  ad: ['Ben {o}. Senin adın ne?', 'Adım {o}. Şimdi sıra sende.', '{o} ben. Peki sen kimsin?', 'Bana {o} derler. Sana ne derler?', 'Tamam, kazandın. {o}. Senin adın?', 'Ben {o}, tanıştığıma sevindim. Sen?', 'İsimle başlayalım: {o}. Seninki?', '{o}. Unutursan alınırım. Sen kimsin?', 'Neyse, ben {o}. Sen de bir isim söyle.', 'Genelde bu kadar çabuk söylemem ama, {o}. Ya sen?'],
  ben: ['{ben}. Memnun oldum, {o}.', 'Ben {ben}. Adın sana yakışmış, {o}.', '{ben}. Selam {o}, resmen tanıştık.', 'Ben de {ben}. Unutmam, söz.', '{o}. Güzel. Ben {ben}.', '{ben}. Bu kadar kolay olacağını bilsem dün gelirdim.', 'Adım {ben}. Tuttuğum isimler arasında {o} yoktu, itiraf edeyim.', '{ben}. İki kere söyletme, heyecanlandım.'],
  // isimden sonra işinden söz eder (mesleğin alanına göre)
  is: {
    'Spor': ['Antrenmandan çıktım, bacaklarım beni terk etti.', 'Hayatım kronometre. Şu an durdurdum, haberin olsun.', 'Dün kaybettik. Konuyu açma, ben açtım, kapatıyorum.'],
    'Yeme içme': ['Üstüm başım mutfak kokuyor, bu işin parfümü bu.', 'Bütün gün başkalarını doyuruyorum, öğle yemeğimi unuttum.', 'İnsanı tabağından tanırım. Meslek hastalığı.'],
    'İş dünyası': ['Beş dakikadır telefonum çalmıyor. Bu bir rekor.', 'Bugün dört toplantı yaptım, hiçbirinde konuşmak istemedim.', 'İnsanlar benimle hep bir şey isteyerek konuşur. Sen ne istiyorsun?'],
    'Gece hayatı': ['Gündüz gözüyle pek görülmem, şanslısın.', 'Sabaha kadar çaldım, kulağım hâlâ dans ediyor.', 'Benim günüm sizin geceniz. Şu an sabah kahvaltım.'],
    'Sağlık': ['Nöbetten çıktım. Cümlem yarıda kalırsa uyumuşumdur.', 'Mesleğimi duyan bana ağrıyan yerini gösteriyor. Sakın.', 'Bugün iki kişiyi güldürdüm, iyi gündü.'],
    'Ünlü': ['Fotoğraf istemedin. Bu yeni bir his.', 'Beni tanıyıp tanımadığını anlamaya çalışıyorum. Sakın söyleme.', 'Menajerim şu an beni arıyor. Buradayım, sessiz ol.'],
    'Sanat ve tasarım': ['Şu ışığa bak. Tamam, iş dışında bakmayacağım demiştim.', 'Üç gündür aynı çizgiyi siliyorum. Mola verdim.', 'Bir fikrim vardı, sen gelince kaçtı. Borçlusun.'],
    'Hizmet': ['Bütün gün insan dinliyorum. Garip ama hâlâ seviyorum.', 'Ayaktayım sabahtan beri. Şu duvara yaslanayım.', 'Bugün bir müşteri bana hayat dersi verdi. Bahşiş vermedi.'],
    'Seyahat': ['Dün başka bir şehirdeydim. Yarın da öyle olacak. Bugün buradayım.', 'Yere basmayı özlemişim, birkaç saat bırakın.', 'Bavulum hep yarı dolu durur. Annem buna üzülüyor.'],
    'Sahne': ['Provaya geç kaldım ama sahne beklemeye alışık.', 'Kalabalık önünde konuşurum, tek kişiyle elim ayağıma dolaşır.', 'Akşam gösterim var. Şimdiden midem perende atıyor.'],
    'Bilim ve teknoloji': ['Sabahtan beri tek bir hatayı arıyorum. Noktalı virgülmüş.', 'Temiz hava almam önerildi. Alıyorum. Fena değil.', 'Bir şey icat etmedim bugün. Yarına kaldı.'],
    'Medya': ['İki saat sonra yayın var, sesimi idareli kullanıyorum.', 'Soru sormak benim işim. Dikkat et.', 'Haber yoksa rahat edemiyorum. Bugün haber yok.'],
    'Akademi': ['Okumam gereken kırk sayfa var. Seninle konuşmak daha iyi.', 'Kütüphaneden atıldım. Fazla fısıldamışım.', 'Uzun cümle kurarsam durdur beni.'],
    'Eğitim': ['Bugün yirmi altı çocuk bana aynı anda soru sordu.', 'Cebimden boya kalemi çıkarsa şaşırma.', 'Teneffüs zili duymadan rahatlayamıyorum.'],
    'Doğa': ['Şehirde beş saatten fazla kalınca dalgınlaşıyorum.', 'Tırnağımdaki toprak, evet. Çıkmıyor.', 'Hava yarın dönecek. Kokusundan belli.'],
    'Kamu': ['Bugün ortalık sakin. Bunu yüksek sesle söylememem lazımdı.', 'Telsizim çalarsa koşarım, kişisel algılama.', 'İnsanlar beni görünce ya rahatlıyor ya doğruluyor. Sen ne yaptın?']
  },
  devam: ['Eee, buralarda sık görür müyüm seni?', 'Peki sen? Hep böyle yabancılarla mı konuşursun?', 'Şimdi ne yapıyoruz? Bu kısmı bilmiyorum.', 'Gitmem lazım aslında. Gidemiyorum, fark ettin mi?', 'Bir dahaki sefere tesadüf mü bekleyeceğiz?', 'Yolun ne tarafa?', 'Söyleyecek başka bir şeyin var gibi.', 'Seninle konuşmak kolaymış. Sonra?'],
  devamDost: ['Seninle konuşmak iyi geldi. Buralardayım genelde.', 'Bir komşu daha tanıdım, gün kurtuldu.', 'Kasabada bir yabancı daha eksildi, iyi oldu.', 'Hadi bakalım, daha çok görüşürüz.', 'Benden sana zarar gelmez. Dedikodu gelebilir.', 'Bir gün çay içelim, komşu çayı.', 'Yüzünü unutmam artık. Adını belki.', 'İyi biriymişsin. Bunu not aldım.', 'Bir şeye ihtiyacın olursa seslen, duyarım.', 'Bizim çevrede senin gibi biri eksikti.'],
  num: ['Numaranı verirsen daha sık görürsün.', 'Tesadüfe güvenmem. Numaran?', 'Sana bir şarkı yollayacağım, numara lazım.', 'Bunu bir akşam yemeğinde anlatsana. Arayayım mı?', 'Telefonumda adın yazılı, numaran eksik.', 'Bu konuşma burada bitmesin. Yazabilir miyim sana?', 'Numaranı istiyorum. Süslemedim, kusura bakma.', 'Kahve borcun olsun. Nereden hatırlatayım?', 'Seni aramak için bir bahanem var, numaram yok.', 'Bir dahaki sefere kaldırım değil, bir masa olsun mu?', 'Yazmazsam pişman olurum. Numaranı verir misin?', 'Telefonum sende dursun, adını sen yaz.'],
  sor: ['Biraz kendinden bahsetsene.', 'Boş gününde ne yaparsın?', 'Seni tanıyan biri seni nasıl anlatır?', 'Sen nelere gülersin, neye kızarsın?', 'Bana kimsenin sormadığı bir şeyini anlat.', 'En çok nerede mutlusun?', 'Bir pazar günün nasıl geçer?', 'Sofranda, kulaklığında, aklında ne var?', 'Seni nerede bulurum, kaybedersem?', 'Beş dakikada kendini anlat. Süre başladı.'],
  kac: ['Kaçmam lazım, görüşürüz.', 'Otobüsüm geldi galiba. Hoşça kal.', 'Seni tutmayayım, iyi günler.', 'Ocakta yemek var. Gerçekten.', 'Hadi ben kaçtım, kendine iyi bak.', 'Biri beni bekliyor. Sanırım. Görüşürüz.', 'Ayağım uyuştu, yürümem lazım. İyi günler.', 'Neyse, seni işinden etmeyeyim.', 'Güzel yerinde keseyim. Görüşmek üzere.', 'Yağmur başlamadan gideyim. Hoşça kal.', 'Çamaşırı makinede unuttum. Kaçtım.', 'Yine karşılaşırız. Şimdilik hoşça kal.'],
  // kendini anlatır
  anlat: ['Boş zamanımda {hobi}. Beni ararsan {mekan} tarafındayımdır.', '{hobi}, {muzik}, bir de {yemek}. Üçü varsa gün iyidir. Çoğu akşam {mekan}.', 'Beni en çok ne delirtir, biliyor musun? {sinir}. En çok ne sakinleştirir? {mekan}.', 'Kulağımda hep {muzik} var. Seslenince duymazsam alınma. {mekan} tarafında daha iyi duyarım.', '{yemek} için şehir değiştiririm. Şaka değil. Olmadı {mekan} da olur.', 'Aklım hep aynı yerde: {hobi}. Bir de {mekan}, ama orayı kimseye söyleme.', 'Kısa anlatayım. Seviyorum: {hobi}. Sevmiyorum: {sinir}. Arıyorsan: {mekan}.', 'Sıkıcıyım aslında. {hobi}, {yemek}, uyku. Şansın varsa {mekan} çevresinde görürsün.'],
  evet: ['Yaz o zaman. Ama ilk mesaj "naber" olmasın.', 'Telefonunu ver, ben yazayım. Yanlış yazıp ağlama sonra.', 'Tamam. Ama üç gün bekleme oyununu oynarsan silerim.', 'Olur. Sabahları aramazsan seviniriz ikimiz de.', 'Kaydet. Yanına da çiçek koy, yakışır.', 'Veriyorum, çünkü sordun. Çoğu kişi dolanıyor.', 'İyi. Zaten vermeye bahane arıyordum.', 'Al bakalım. Sesli mesaj atarsan iki dakikayı geçme.', 'Peki, ama ilk buluşmada geç kalan ısmarlar.', 'Yaz. Cevabım geç gelirse uyuyorumdur, küsme.'],
  hayir: ['Acele etmeyelim. Bir daha karşılaşırsak belki.', 'Bugün değil. Ama sormana bozulmadım.', 'Numaramı ezbere bilmiyorum. Bu nazik bir hayırdı.', 'Önce bir kere daha tesadüf olsun, sonra.', 'Hızlısın. Ben biraz yavaşım.', 'Şimdilik burası yeterli. Kasaba küçük nasılsa.', 'Vermeyeyim, sen de beni merak et biraz.', 'Hımm. İkinci sefere daha iyi bir cümle bul.'],
  gitti: ['Adını söylemeden yürüyüp gitti. Yarın yeniden denersin.', 'Kibarca gülümsedi, kulaklığını taktı. Bu kadar.', 'Telefonu çaldı. Çalmıyordu aslında.', '"Neyse" dedi ve gitti. Kısa ama net.', 'Saatine baktı, yolunu değiştirdi. Yarın yeni bir gün.', 'Bir adım geri, sonra köşeyi döndü. Tarzın ona göre değildi.', 'Kedi geçti, kediyle gitti. Olur böyle.'],
  sonAd: ['{o} ile tanıştın. {grup} çevresinden.', 'Artık bir {o} tanıyorsun. {grup} çevresinden.', '{o}, {grup} çevresinden. Selamlaşırsınız bundan sonra.', 'Bir isim daha: {o}. {grup} çevresiyle takılıyor.'],
  // adını bildiğin ama numarası olmayan biriyle yeniden karşılaşma
  yine: [
    ['Yine sen! Kasaba küçük.', ['Küçük olduğu iyi, yoksa seni bulamazdım.', 'F'], ['Yine ben. Beni bekliyordun galiba.', 'A'], ['Bu sefer tesadüf değil, itiraf edeyim.', 'D']],
    ['Bugün de mi buradasın?', ['Dünkü sohbet yarım kalmıştı.', 'N'], ['Buraya kira ödesem yeridir.', 'K'], ['Buradayım. Hadi bir tur atalım.', 'C']],
    ['Seni hatırlıyorum. İyi anlamda.', ['Ben de seni. Unutmak zor.', 'R'], ['Beni hatırlaman büyük incelik.', 'M'], ['Kötü anlamda hatırlayanlar da var, sıraya girsinler.', 'K']],
    ['Adımı unuttuysan söyle, alınmam. Alınırım.', ['{o}. Üç kere tekrar ettim eve giderken.', 'R'], ['Unutur muyum, {o}.', 'F'], ['Yüzleri unutmam, isimlerde kötüyüm. Seninki kaldı.', 'D']],
    ['Geçen gün bir şey diyecektin, demedin.', ['Diyecektim ki seninle konuşmak iyi geliyor.', 'N'], ['Cesaretim yetmedi. Şimdi yetiyor.', 'C'], ['Bazı cümleler ikinci karşılaşmayı bekler.', 'Z']],
    ['Selam. Bugün daha dinç duruyorsun.', ['Bu övgüyü duvara asacağım.', 'K'], ['Uyudum. Sen nasılsın, uyuyor musun bari?', 'N'], ['Ben hep böyleyim, geçen gün ışık kötüydü.', 'A']],
    ['Tam senden bahsediyordum. Şaka, bahsetmiyordum. Azıcık.', ['Kime, ne kadar, hangi tonda?', 'K'], ['Azı bile yeter bana.', 'M'], ['Ben senden epey bahsettim.', 'F']],
    ['Kaderin mizah anlayışı var, yine aynı kaldırım.', ['Kader değil, ben yolumu uzattım.', 'D'], ['Kaldırım aynı, sen her seferinde biraz başkasın.', 'Z'], ['Bir gün kaldırım dışında da buluşalım.', 'C']],
    ['Kahvem bitti, sohbetin var mı?', ['Var. Sıcak ve şekersiz.', 'K'], ['Kahveyi de getireyim, sen otur.', 'N'], ['Bende her şeyin iyisi var.', 'A']],
    ['Bana yine öyle baktın.', ['Başka türlü bakmayı bilmiyorum.', 'F'], ['Fark ettirmemeye çalışıyordum.', 'M'], ['Güzel bir şeye bakınca insan yavaşlıyor.', 'R']]
  ],
  // numarası olan, flört aşamasındaki biriyle sokakta
  flort: [
    ['Seni burada görmek ne güzel! Bir yere mi yetişiyorsun?', ['Hayır, biraz yürüyelim.', 'N'], ['Aklımdaydın, gerçekten.', 'R'], ['Maalesef, kaçmam lazım.', 'D']],
    ['Mesajına cevap yazıyordum, karşıma çıktın.', ['Oku o zaman, kendi sesinden.', 'F'], ['Uzun mu? Korkmalı mıyım?', 'K'], ['Önce sen nasılsın, onu söyle.', 'N']],
    ['Aa! Saçım başım dağınık, bakma.', ['Böyle daha güzelsin.', 'R'], ['Benim de çorabım ters. Ödeştik.', 'K'], ['Bakacağım, kusura bakma.', 'F']],
    ['Arkadaşlarım seni sordu bugün.', ['Umarım iyi şeyler söyledin.', 'M'], ['Ne söylediysen az söylemişsindir.', 'A'], ['Tanıştır, kendim anlatayım.', 'C']],
    ['Bugün berbat geçti. Tam şu ana kadar.', ['Anlat. Vaktim var.', 'N'], ['Kötü gün, iyi bir an için girişmiş demek ki.', 'Z'], ['Dondurma alıyorum. Tartışma yok.', 'C']],
    ['Az önce bir şarkı duydum, sen geldin aklıma.', ['Hangi şarkı? Bizim olsun.', 'R'], ['Umarım cenaze marşı değildir.', 'K'], ['Benim aklıma gelmen için şarkı gerekmiyor.', 'F']],
    ['Seni uzaktan gördüm, önce tanımamış gibi yapacaktım.', ['Ben de aynısını düşündüm, olmadı.', 'D'], ['Beni tanımamak mümkün değil.', 'A'], ['Neden? Bir şey mi oldu?', 'N']],
    ['Şu köşede bir kedi yavrulamış, gelsene.', ['Koş, geliyorum.', 'C'], ['Sen kedilere bakarken ben sana bakarım.', 'F'], ['İnsan küçük şeylere koştuğu yaşta kalıyor.', 'Z']],
    ['Elin buz gibi. Eldiven diye bir şey icat edildi.', ['Bilerek takmıyorum, elini vermen için.', 'F'], ['Unuttum yine. Unutkanım, bil.', 'D'], ['Biri tekini almış. Buz gibi bir hırsız.', 'K']],
    ['Geçen buluşmayı düşünüyorum da...', ['Ben de. En çok gülüşünü.', 'R'], ['İyi mi, kötü mü? Lafı uzatma.', 'C'], ['Eksik bir şey yaptıysam söyle.', 'M']],
    ['İki dakikan var mı? Tek dakika da olur.', ['Bütün öğleden sonram var.', 'R'], ['Bir buçuk vereyim, orta yol.', 'K'], ['Var tabii. Yüzünden belli, bir şey olmuş.', 'N']],
    ['Annem seni sordu. Panik yok.', ['Panik var. Ne dedin?', 'D'], ['Anneler beni sever, istatistik ortada.', 'A'], ['Çiçekle mi geleyim, tatlıyla mı?', 'C']]
  ],
  // sevgili, ev arkadaşı ya da eşle sokakta
  sevgili: [
    ['Sevgilim! Beni mi takip ediyorsun?', ['Evet. Eskiden beri.', 'F'], ['Ekmek almaya çıktım, seni buldum. Kârlıyım.', 'K'], ['Özledim. Dört saat oldu.', 'R']],
    ['Evde söylemeye fırsat olmadı, bugün çok iyi görünüyorsun.', ['Sen böyle söyleyince öyle oluyorum.', 'R'], ['Biliyorum. Ama tekrar et.', 'A'], ['Yorgunluktan öyle görünüyorumdur.', 'M']],
    ['Akşama ne yiyoruz? Dünyanın en zor sorusu.', ['Ben yaparım. Sen ayaklarını uzat.', 'N'], ['Makarna. Üst üste üçüncü gün. Rekor.', 'K'], ['Yemeyelim, dışarı çıkalım.', 'C']],
    ['Bir şey konuşmak istiyordum. Kötü bir şey değil.', ['Dinliyorum. Şu kenara oturalım.', 'N'], ['Kalbim durdu bir an, dürüst olayım.', 'D'], ['Kötü olsa da beraber taşırız.', 'Z']],
    ['Bana bir sır ver. Yeni olsun.', ['Hâlâ yanına gelirken heyecanlanıyorum.', 'R'], ['Son çikolatayı ben yedim.', 'D'], ['Sırrımı sen bozuyorsun, hep seni anlatıyorum.', 'F']],
    ['Komşu yine bizi sordu, "ne yakışıyorsunuz" dedi.', ['Komşunun gözü sağlammış.', 'A'], ['Yakışmak kolay, anlaşmak emek istiyor.', 'Z'], ['Ben sana yakışmaya çalışıyorum.', 'M']],
    ['Elini tutayım mı, yoksa herkes bakar mı?', ['Baksınlar.', 'C'], ['Tut. Bırakma da.', 'R'], ['Bilet keseriz bakanlara.', 'K']],
    ['Bugün seni hiç aramadım. Kızdın mı?', ['Biraz merak ettim. Kızmadım.', 'D'], ['Kızmadım, yoğundun. Yemek yedin mi?', 'N'], ['Ceza olarak bir öpücük.', 'F']]
  ],
  // üç günden uzun süredir aranmamış
  ozlem: ['Aradığın yok, sorduğun yok.', 'Telefonun mu bozuldu, ben mi?', 'Bir selamı çok gördün, haberin olsun.', 'Son mesajın geçen haftadan. Çerçeveletecektim.', 'Yaşıyormuşsun. Güzel. Merak etmiştim de.', 'Beni unutman kaç gün sürüyor, saydım.', 'Aa, sen miydin? Sesini unutmuşum.', 'Sana kızgınım. Gülümsüyorum ama kızgınım.'],
  ozlemSor: ['Bir açıklaman var mı?', 'Eee?', 'Söyle bakalım, neredeydin?', 'Ne diyeceksin buna?'],
  ozlemCvp: [['Haklısın. Yoğunluk bahane, aramalıydım.', 'D'], ['Her gün aklımdaydın, söylemedim sadece.', 'R'], ['Kendimi affettireyim, şimdi yürüyelim.', 'C'], ['Kızmakta haklısın. Sen nasılsın, önce onu anlat.', 'N'], ['Telefonumu bir martı kaptı. Uzun hikaye.', 'K'], ['Ben de kendime kızdım, inan.', 'M']],
  yuruSon: ['{o} ile ayaküstü konuştun.', '{o} ile bir sokak boyu yürüdünüz.', '{o} giderken arkasına bir kere baktı.', 'Beş dakika sürdü. Sana uzun geldi, güzel anlamda.', '{o} ile köşede ayrıldınız.', 'İki laf, bir gülüş. Gün değişti.'],
  // aynı gün ikinci kez
  bugun: ['Bugün zaten konuştunuz. Biraz merak etsin.', 'Az önce vedalaştınız. İkinci veda hep garip olur.', 'Şimdi işi var. Yarın daha çok lafı olur.', 'El salladı ve yürümeye devam etti.', 'Göz kırptı. Bugünlük bu kadar.', 'Telefonda konuşuyor, eliyle "sonra" dedi.', 'Bugünün sohbet hakkı doldu.', 'Selamlaştınız. Aynı gün üçüncü kez.', 'Başını kaldırdı, gülümsedi, işine döndü.', 'Yarına da bir şey kalsın.'],
  // eski sevgililer
  eskiKotu: ['Sen. Kaldırım değiştirecektim, geç kaldım.', 'Harika. Günüm güzel gidiyordu.', 'Bir şey söyleyeceksen kısa olsun.', 'Seni görünce hâlâ sinirim zıplıyor. Tebrikler.', 'Kasaba küçük. Bazen fazla küçük.', 'Bakma öyle. Unutmadım.'],
  eskiIyi: ['Aa. Nasılsın? Garip ama iyi geldi seni görmek.', 'Selam. Kazağım hâlâ sende, değil mi?', 'Geçen o kahvecinin önünden geçtim. Aklıma geldin.', 'İyi görünüyorsun. Biraz kızdım buna.', 'Merhaba yabancı. Yani, eskiden değildin.', 'Tam unutuyordum, çıktın karşıma. Tipik sen.'],
  eskiOzur: ['Sana haksızlık ettim, özür dilerim.', 'Geç kaldı ama söyleyeyim: özür dilerim.', 'Hatalıydım. Bunu duymayı hak ediyordun.'],
  eskiBaris: ['Bunu duymaya ihtiyacım varmış. Teşekkür ederim.', 'Geç oldu ama oldu. Tamam, barıştık.', 'Bunu söylemek sana kolay gelmemiştir. Sağ ol.', 'Peki. İçimde bir düğüm vardı, çözüldü.'],
  eskiKahve: ['Bir kahve? Belki yeniden...', 'Yeniden tanışsak? Baştan, sakince.', 'Seni özledim. Bir kahve içelim mi?'],
  eskiEvet: ['Bir kahve. Sadece kahve.', 'Bunu yapacağıma inanamıyorum. Peki.', 'Olur. Ama bu sefer yavaş.', 'Tamam, son bir bölüm daha izleyelim.'],
  eskiHayir: ['Hayır. O kapıyı kapattım.', 'Güzel bir anı olarak kalalım.', 'Yapma. İkimiz de sonunu biliyoruz.', 'Kendime söz verdim. Hayır.'],
  // rehberindeki birinin arkadaşı
  dost: ['Seni tanıyorum. {d} senden bahsediyor.', 'Dur bir dakika, {d} seni bana fotoğraftan gösterdi.', 'Sen {d} ile görüşen kişisin, değil mi?', '{d} haklıymış, gerçekten böyle yürüyorsun.', 'Seni duydum. Çoğu iyi şeylerdi.', 'Demek meşhur kişi sensin. {d} susmuyor.', 'Aramızda kalsın, {d} seni üç gündür anlatıyor.', '{d} ile çok eskiyiz. Yani gözüm üstünde.'],
  dostSor: ['Hayırdır?', 'Bir şey mi soracaksın?', 'Yüzünde soru işareti var.', 'Söyle, kimseye demem. Muhtemelen.', 'Beni konuşturmaya geldin, belli.'],
  // evliler
  evli: ['{e} için ekmek alıyorum. Evlilik işte.', '{e} liste verdi, listede "gülümse" yazıyor.', 'Bekarken bu saatte uyanmazdım bile.', '{e} perde seçiyor. Üçüncü hafta.', 'Yıl dönümü bugün mü, yarın mı? Lütfen bilen biri olsun.', '{e} horluyor. Bunu kimseye söyleme.', 'Dün gece film seçerken sabah oldu.', 'Evin anahtarını yine içeride unuttuk. İkimiz de.', '{e} ile sabah kahvesi içiyoruz her gün. En sevdiğim saat.', 'Bulaşık sırası bende. Dışarıda biraz daha kalayım.'],
  evliKotu: ['{e} ile bu aralar pek konuşmuyoruz.', 'Evde hava kapalı. Şemsiyem yok.', 'Yürüyüşe çıktım. Üçüncü yürüyüşüm bugün.', '{e} kanepede yatıyor. Ya da ben, unuttum.', 'Aynı evde iki ayrı sessizlik var.', 'Küçük bir şeydi, büyüttük. Şimdi kimse küçültmüyor.'],
  evliTan: ['Selam, yeni komşu musun? Ben {o}.', 'Merhaba, ben {o}. Şu köşedeki evdeyiz.', 'Seni görüyorum hep, tanışmadık. {o}.', 'Komşuluk öldü derler, ben {o}. Ölmedi.', 'Ben {o}. Şeker lazım olursa kapı belli.'],
  evliSor: ['Senden ne haber?', 'Sen nasılsın, yalnız mısın hâlâ?', 'Eee, sende ne var ne yok?', 'Bizi bırak da, sen anlat.', 'Ne arıyorsun buralarda?'],
  evliGor: ['İkinizi bir ara görmek isterim.', 'Bir akşam bir araya gelelim.', 'Kahveye geleyim bir gün.'],
  evliDert: ['Bir derdiniz varsa dinlerim.', 'İçini dökmek istersen buradayım.', 'Yorgun görünüyorsun, anlatmak ister misin?'],
  evliGel: ['Kapımız açık, ne zaman istersen.', 'Gel tabii. Ama börek getir.', 'Gel, bizden başka biriyle konuşmak iyi olur.', 'Bu hafta gel. Bu sefer gerçekten.'],
  evliSag: ['İyi geldi bu. Sağ ol.', 'Kimseye anlatmamıştım. Hafifledim.', 'Belki de eve gidip özür dilemeliyim.', 'Dinlemen yetti, akıl vermedin. Teşekkür ederim.'],
  // aile
  buyuk: ['Yemek yedin mi? Yüzün solgun. Yedin mi?', 'Bu incecik şeyle mi çıktın dışarı?', 'Seni doğduğun günden beri tanırım, bir derdin var.', 'Komşuya seni anlatıyordum. Biraz büyüttüm, bozma.', 'Gel bakayım, boyun mu uzadı? Uzamamış.', 'Aramıyorsun ama ben alışkınım. Alışkın değilim.'],
  kucuk: ['Kendi evim var artık, merak etme. Ama çamaşır getirebilir miyim?', 'Dolapta bir şey var mı? Yani sizde.', 'Bana çocukken anlattığın o hikaye uydurmaymış.', 'Herkes sana benzediğimi söylüyor. Saçımı değiştireceğim.', 'İyiyim, param var, yemek yedim. Sormadan söyleyeyim.', 'Gelme demiştin, geldim. Özledim.'],
  kuzen: ['Aileden biri! Bana gazeteden değil, senden anlat.', 'Bayramdan beri yoksun. Harçlığını ben aldım.', 'Bizim ailede en normal ikimiziz. Yani durum ciddi.', 'Teyzeler seni konuşuyor. Bilgin olsun.', 'Hatırlıyor musun, o vazoyu sen kırmıştın. Suçu ben aldım.', 'Aynı burun! Yanlış kişi olamazsın.'],
  aileSor: ['Bir şeye ihtiyacın var mı?', 'Söyle bakalım, neyin var?', 'Benden ne istersin?', 'Ne lazım sana?']
};
// buluşma sorularına ekler
KONU.push(
  ['Yanlış anlama ama, bu kaçıncı ilk buluşman?', ['Saymayı bıraktım. Bu sayılır ama.', 'D'], ['Bilmem. Hepsini unuttum, sen oturunca.', 'R'], ['Hayatımda ilk kez biriyle buluşuyorum.', 'Y', 'hayatında ilk kez biriyle buluştuğunu'], ['Ajandam doluydu, sana yer açtım.', 'A']],
  ['Sabah insanı mısın, gece mi?', ['Öğlen. Pek anlatılmayan bir grup.', 'K'], ['Gece. Düşünceler o saatte dürüst oluyor.', 'Z'], ['Her sabah beşte kalkıp koşarım.', 'Y', 'her sabah beşte koştuğunu'], ['Sen hangisisin? Ona göre alarm kurarım.', 'N']],
  ['Bana yaptığın en saçma alışverişi anlat.', ['Gece üçte su yatağı aldım. Delindi.', 'K'], ['Hiç giymediğim bir takım. Cesaretim yetmedi.', 'M'], ['Bir tekne. Küçük, on iki metre.', 'Y', 'bir teknen olduğunu'], ['Plansız bir uçak bileti. Yine yaparım.', 'C']],
  ['Son ağladığın film hangisi?', ['Çizgi filmdi. Yarısını göremedim.', 'D'], ['Ben ağlamam, gözüm terler.', 'A'], ['Reklamda ağladım. Peynir reklamı.', 'K'], ['Ağlamak iyi filmin alkışıdır bence.', 'Z']],
  ['Kavga edince susar mısın, bağırır mısın?', ['Susarım. Kötü huyum, uğraşıyorum.', 'D'], ['Önce karşımdakini anlamaya çalışırım. Sen?', 'N'], ['Ben hiç kavga etmem.', 'Y', 'hiç kavga etmediğini'], ['Kapıyı çarparım, sonra anahtarı isterim.', 'K']],
  ['Bir yemek ömür boyu, hangisi?', ['Senin pişirdiğin ne varsa.', 'R'], ['Menemen. Soğan konusunu açma.', 'C'], ['Annemin çorbası. Tarifini hâlâ alamadım.', 'D'], ['Ben ne yesem şeflik düzeyinde yerim.', 'A']],
  ['Seni en çok kim tanır?', ['Kardeşim. Bu yüzden onu susturmam gerek.', 'K'], ['Henüz kimse. Yer boş.', 'F'], ['Eski bir arkadaşım. Az konuşuruz, çok anlarız.', 'Z'], ['Beni herkes tanır da kimse çözemez.', 'A']],
  ['On yıl sonra bugün, neredesin?', ['Bilmiyorum. Bilmemek artık korkutmuyor.', 'D'], ['Bir balkonda, yanımda biri. Yüzü sana benziyor.', 'R'], ['Kendi adımı taşıyan binada.', 'A'], ['Sen neredesin? Belki komşuyuzdur.', 'N']],
  ['Bir kuralım var: masada telefon yok. Sorun olur mu?', ['Kapattım bile.', 'C'], ['Sorun olur ama denerim.', 'D'], ['Senden iyi bir ekran yok zaten.', 'F'], ['Telefonum yok zaten, ilkelerim var.', 'Y', 'telefon kullanmadığını']],
  ['Beni şaşırt.', ['Bu masayı bir hafta önce ayırttım.', 'R'], ['Sırtımda ejderha dövmesi var.', 'Y', 'sırtında ejderha dövmesi olduğunu'], ['Kalk, tatlıyı başka yerde yiyoruz.', 'C'], ['Kulağımı oynatabiliyorum. Bak. Oynamadı.', 'K']],
  ['Mahallede senin için ne derler sence?', ['"Selam verir" derler. Yeter bana.', 'M'], ['Efsane derler, kısık sesle.', 'A'], ['Umurumda değil dersem yalan olur.', 'D'], ['İnsan başkasının cümlesinde hep biraz yanlıştır.', 'Z']],
  ['Bu akşam bir şeyi itiraf etsen, ne olurdu?', ['Seni öpmeyi düşündüm. İki kere.', 'F'], ['Cüzdanımı evde unuttum sandım, ter döktüm.', 'K'], ['Gergindim. Sen rahatlattın.', 'D'], ['Benim yerime sen etsen? Dinlemek istiyorum.', 'N']],
  ['Yalnız yaşamak mı zor, beraber yaşamak mı?', ['Yalnızken ekmek bayatlıyor, beraberken yetmiyor.', 'K'], ['Yalnızlık alışkanlık yapar, zor olan bırakmak.', 'Z'], ['Beraber. Ama denemek isterim.', 'C'], ['Bilmem, kendimle geçinmesi kolay değil.', 'M']],
  ['Hiç tanımadığın birine iyilik yaptın mı?', ['Geçen gün birinin otobüs parasını verdim.', 'D'], ['Her ay bir öğrenci okutuyorum.', 'Y', 'her ay bir öğrenci okuttuğunu'], ['Anlatınca küçülüyor, anlatmasam?', 'M'], ['Sana biri yaptı mı? Onu merak ettim.', 'N']],
  ['Yağmurda yürür müsün, kaçar mısın?', ['Seninle yürürüm.', 'R'], ['Kaçarım. Ayakkabım yeni.', 'D'], ['Çıkarım ayakkabıyı, koşarım.', 'C'], ['Bana yağmaz, çekinir.', 'A']],
  ['Bana soru sormadın hiç, fark ettin mi?', ['Haklısın. Seni bu hafta en çok ne güldürdü?', 'N'], ['Heyecandan unuttum, özür dilerim.', 'M'], ['Cevaplarını gözlerinden okuyordum.', 'F'], ['Sorguya çevirmek istemedim, dürüst olayım.', 'D']]
);
HOBI_KONU.push(
  ['Biri bana "{hobi}" dese hemen gelirim. Sen neye hemen gelirsin?', ['Sen çağırırsan, neresi olursa.', 'R'], ['Bedava yemeğe.', 'K'], ['Hiç bilmediğim bir şeye.', 'C'], ['Pek bir şeye. Zor çıkarım evden.', 'D']],
  ['Arkadaşlarım {hobi} yüzünden benimle dalga geçiyor.', ['İnsanı sevdiği şey korur. Bırak gülsünler.', 'Z'], ['Bana öğret, iki kişi olalım.', 'N'], ['Haklılar mı, bir göster bakalım.', 'F'], ['Ben o işin kitabını yazdım.', 'Y', 'bu işin kitabını yazdığını ({hobi})']],
  ['Hayatımdan {hobi} çıksa geriye ne kalır, bilmiyorum.', ['Gülüşün kalır. Az şey mi?', 'R'], ['Bende o kadar tutku yok, imrendim.', 'M'], ['Bolca boş zaman ve temiz bir ev.', 'K'], ['Beni kalan yere yazarsın.', 'A']],
  ['Boş günüm: {hobi}. Senin boş günün nasıl?', ['Uyku, sonra uyku için dinlenme.', 'K'], ['Boş günüm olmaz, aranan biriyim.', 'A'], ['Sıradan. Anlatınca utanıyorum.', 'M'], ['Bu hafta seninki gibi olsun, geleyim mi?', 'C']]
);
IS_KONU.push(
  ['{is} olduğumu söyleyince herkes aynı şakayı yapıyor. Hadi, yap.', ['Yapmayacağım. Yorulmuşsundur.', 'N'], ['Hazırladığım şakayı çöpe attım şu an.', 'K'], ['Şakaya gerek yok, zaten etkilendim.', 'F'], ['Yapacaktım, dürüst olayım.', 'D']],
  ['Bu işi bırakmayı düşündüğüm günler oluyor.', ['Bırakmak da bir cesaret, kalmak da.', 'Z'], ['Bırak. Yarın sabah başka bir yerdeyiz.', 'C'], ['Seni o noktaya getiren ne oldu?', 'N'], ['Ben hayatta hiç pes etmedim.', 'Y', 'hayatta hiç pes etmediğini']],
  ['İşte beni gören tanımaz. Sen de iki kişi misin?', ['İşte ciddi, evde pijamalı bir palyaço.', 'K'], ['Hayır, her yerde aynı sıkıcı insan.', 'M'], ['Bir kişiyim ama yeterince büyüğüm.', 'A'], ['Hepimiz. Önemli olan hangisi eve dönüyor.', 'Z']]
);
// tepkilere ekler: i sevdi, n idare eder, k sevmedi
for (const [t, k, l] of [
  ['D', 'i', ['Lafı dolandırmıyorsun. İyi.', 'Bu cevap not almaya değer.']], ['D', 'n', ['Açık konuşuyorsun, tamam.', 'Olabilir, insanlık hali.', 'Beklediğim cevap değildi ama olur.']], ['D', 'k', ['Bazı şeyler içimizde kalsa da olur.', 'Uf. Alıştıra alıştıra söyleseydin.']],
  ['A', 'i', ['Bu özgüveni şişeleyip satmalısın.', 'Abartıyorsun ve işe yarıyor. Sinir bozucu.', 'Böyle konuşana ya gülerim ya vurulurum.']], ['A', 'n', ['Kendi reklamını sen mi çekiyorsun?', 'Mütevazı günündesin yani.', 'Peki, efsane.']], ['A', 'k', ['Aynayla konuşmayı kessek mi?', 'Bana yer kaldı mı bu masada?', 'Bunu kaç kişiye söyledin bugün?']],
  ['M', 'i', ['Ne tatlı bir cevap bu.', 'Gösterişsiz insan özlemişim.', 'Sen kendini az anlat, ben görüyorum.']], ['M', 'n', ['O kadar da değilsindir.', 'Sen öyle diyorsan.', 'Hadi ama, biraz övün.']], ['M', 'k', ['İltifat mı bekliyorsun şu an?', 'Omuzlarını dikleştir, ciddiyim.', 'Hep böyle mi konuşursun kendinle?']],
  ['K', 'i', ['Karnıma ağrı girdi, dur.', 'Bunu beklemiyordum, kahkaha attım resmen.', 'Sen tehlikeli derecede komiksin.']], ['K', 'n', ['Kötüydü. Ama cesurdu.', 'Bunu babam da yapıyor.', 'Ucuzdu, güldüm yine de.']], ['K', 'k', ['Bir kere de ciddi olsan.', 'Anlamadım. Anlatma da.', 'Şakanın sırası mıydı?']],
  ['R', 'i', ['Yüzüm kızardı, bakma.', 'Bunu bir daha söyle, yavaş.', 'Kim yazıyor bunları sana? Kovma onu.']], ['R', 'n', ['Bir kitap ayracına yazılır bu.', 'Tatlı. Biraz şekerli.', 'Aww. Neyse.']], ['R', 'k', ['Fazla şerbetli oldu.', 'Bunu kartpostaldan mı okudun?', 'Yavaş. Daha yeni konuşuyoruz.']],
  ['F', 'i', ['Bunu söylerken gözünü kaçırmadın. Güzel.', 'Peki, şimdi ben ne diyeceğim?', 'Dikkatimi dağıttın, haberin olsun.']], ['F', 'n', ['Hmm. Devamını sonra getir.', 'Bunu duymamış gibi yapıyorum. Duydum.', 'Fena giriş değil.']], ['F', 'k', ['Buna gerek yoktu.', 'Bu cümle daha önce işe yaradı mı hiç?', 'Bir adım geri gidelim.']],
  ['Z', 'i', ['Bunu gece yatakta düşüneceğim, sağ ol.', 'Konuşurken büyüyorsun, garip.', 'Sen boş konuşmuyorsun.']], ['Z', 'n', ['Bunu iki kere okumam lazım.', 'Doğru olabilir. Olmayabilir de.', 'Derin sular. Yüzme bilirim ama.']], ['Z', 'k', ['Soru basitti aslında.', 'Beynim yanıyor, dur.', 'Bunu bir çay bardağına yazsınlar.']],
  ['C', 'i', ['Ayakkabılarımı bağlayayım, geliyorum.', 'Böyle insanlara bayılıyorum.', 'Hayır demem gerekirdi. Evet.']], ['C', 'n', ['Hevesine bayıldım, dizlerim bayılmadı.', 'Önce bir çay içelim.', 'Aklımın bir köşesine yazdım.']], ['C', 'k', ['Sakin. Kimse kovalamıyor.', 'Ben daha ısınmadım.', 'Bu enerji beni yordu.']],
  ['N', 'i', ['Sorman bile yetti.', 'İçim ısındı, abartmıyorum.', 'Buna alışırsam kötü olur.']], ['N', 'n', ['İyi niyetlisin, belli.', 'Teşekkür ederim, idare ediyorum.', 'Düşünmen güzel.']], ['N', 'k', ['Annem gibi konuştun.', 'İyiyim ben, gerçekten. Sorma.', 'Biraz nefes alayım, olur mu?']],
  ['Y', 'i', ['Yok artık! Anlatsana.', 'Sende neler varmış da haberimiz yok.', 'Ağzım açık kaldı.']], ['Y', 'k', ['Hikayenin ortasında yüzün değişti.', 'Bunu sana sorsam yarın da aynı mı anlatırsın?', 'Uydurdun. Kulağın kızardı.']]
]) TEPKI[t][k].push(...l);
