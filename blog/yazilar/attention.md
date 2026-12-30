# Attention, dil modellerini ezberlemekten nasıl kurtardı?

İki garson düşün. Biri siparişleri **ezberliyor**, öteki **adisyona yazıp bakıyor.** İki kişilik masada fark yok, on altı kişilik masada ezberleyen çuvallıyor. LSTM birinci garsondu, **attention** (dikkat) ikincisi. 2017'de bir makale daha ileri gitti: ezberleyen garsonu tamamen işten çıkardı. Adı **"Attention Is All You Need"**, ve ChatGPT'nin T'si oradan geliyor. Bu yazı o makalenin hikâyesi: ona kadar ne eksikti, o neyi attı, neyi korudu ve yerine ne koymak zorunda kaldı?

?= Attention, cümleyi tek özete sıkıştırmak yerine soru gelince **ilgili kelimeye dönüp bakmak.** 2017'deki makale bunu merkeze alıp LSTM'i attı: Transformer.
?? 1 · Neden doğdu?
? Ezberlemek yerine bakmak ne demek? | Soru gelince işe yarayan kelimeye **dönmek.** Her soruda o kelime başkadır. | yazilar/img/mini-att-is.svg | !ezber: hepsini taşı ;; bakmak: gerekince dön
? Modeller neden ezberlemek zorundaydı? | Okuyan ile yazan arasında **tek bir özet** taşınıyordu. Cümle uzayınca yetmedi. | yazilar/img/mini-att-sorun.svg | !cümle → [özet] → çeviri
? Attention araya girince ne değişti? | Yazan taraf özete değil, **bütün kelimelerin notlarına** baktı. | yazilar/img/mini-att-cozdu.svg | !!seçim okurken değil, soru gelince
?? 2 · Nasıl çalışıyor?
? Nereye bakılacağı nasıl hesaplanıyor? | Paylar toplamı 1 eder, **çünkü** dikkat bölüştürülen bir şeydir. | yazilar/img/mini-att-nasil.svg | !1. puanla ;; 2. paya çevir (softmax) ;; 3. paylarla karıştır
? Kim kime bakabilir? | Çeşitleri ayıran, **kimin kime bakabildiği.** | yazilar/img/mini-att-cesit.svg | !self · masked · cross · multi-head
? Örnek 1: Can'ın hesabı ne kadar? | Dikkat ötekilere de küçük bir pay verdiği için tam 300 çıkmaz. | yazilar/img/mini-att-ornek1.svg | !puan farkı 4 → pay %92 → 289 ₺ ;; fark açılınca → 299,8 ₺
? Örnek 2: doğru yere bakmayı kim öğretti? | **Hatası.** Doğru yere bakmak hatayı azalttığı için o puan yükseldi. | yazilar/img/mini-att-ornek2.svg | !fark = pay − istenen ;; 0,333 − 1 = −0,667 → puanı artır
?? 3 · Attention Is All You Need (2017)
? Attention varken LSTM neden ayak bağıydı? | Attention iki LSTM'in arasındaydı, kelimeler hâlâ **sırayla** işleniyordu. | yazilar/img/mini-att-tikan.svg | !50 kelime ;; LSTM'li: 50 adım ;; yalnız attention: 1 adım
? "Attention Is All You Need" neyi değiştirdi? | LSTM'i attı, encoder-decoder düzenini **korudu.** | yazilar/img/mini-att-makale.svg | !− LSTM ;; + multi-head, √d, sıra bilgisi
? LSTM'i atmanın bedeli ne oldu? | Sırayı bilmiyor. **Yalnızca attention yetmiyor.** | yazilar/img/mini-att-bedel.svg | !sıra bilgisi yok: %50 ;; sıra bilgisiyle: %100 ;; hesap n² ile artar
? BERT ve GPT bu makaleden nasıl doğdu? | Her iş iki yarıyı birden istemediği için **bölüştüler.** | yazilar/img/mini-att-cozum.svg | !BERT = okuyan yarı ;; GPT = yazan yarı ;; T5 = ikisi
?? 4 · Elinin altında dursun
? Makaleyi okumak için hangi formül ve terimler yeter? | Makaledeki tek satır ve çevresi: | yazilar/img/mini-terim.svg | !!Attention = softmax(Q·Kᵀ / √d) · V ;; encoder / decoder = okuyan / yazan yarı ;; softmax = puanları toplamı 1 olan paya çevirir ;; maske = bakılması yasak kelimenin payını 0 yapar ;; darboğaz = her şeyi tek özete sığdırma derdi
? Bu makaleye kimler götürdü, kimler itiraz etti? | Merkezde **Attention Is All You Need.** | yazilar/img/mini-calisma.svg | !Bahdanau 2014 → Vaswani 2017 ;; → GPT ve BERT 2018
? Dikkatin kaydığını nerede izlerim? | Masaya soru sorduğun simülasyonda ve üç derste. | yazilar/img/mini-ders.svg | !dene: puan farkını 0'a indir

## Neden doğdu?

### Ezberlemek yerine bakmak ne demek?

**Görev.** Masada dört kişi var:

> Ali çorba, Ayşe pizza, Can balık, Ece salata istedi.

"Can ne istemişti?" diye sorulunca adisyonun tamamını baştan okumazsın. Gözün doğrudan **Can'ın satırına** gider. "Ayşe?" denince başka satıra kayar. Adisyon aynı, soru değişti; o yüzden baktığın yer de değişti.

**Tanım.** Attention'ın yaptığı bu: eldeki kelimeler arasından **o soruya yarayanlara çok, ötekilere az** bakmak. Bir dil modelinde de "Kedi süt içti çünkü **o** acıkmıştı" cümlesindeki "o" işlenirken bakılacak yer "kedi"dir.

### Modeller neden ezberlemek zorundaydı?

**O günkü düzen.** 2014'te sinir ağıyla çeviri iki LSTM ile yapılıyordu. Bu düzenin adı [encoder-decoder](#/encoder-decoder):

- **Encoder** (okuyan): Türkçe cümleyi kelime kelime okur, sonunda defterini **tek bir özete** çevirir.
- **Decoder** (yazan): yalnızca o özete bakıp İngilizce cümleyi kelime kelime yazar.

İki garson gibi: salondaki siparişleri dinliyor, mutfağa tek cümleyle özet geçiyor. Mutfaktaki masayı hiç görmüyor.

**Sorun.** Dert, [LSTM yazısında](#/lstm) ikinci engel olarak bıraktığımız şey: **özetin boyu sabit.** Beş kelime de olsa elli kelime de olsa aynı boyda bir deftere sığmak zorunda. Üstelik okuyan taraf özetlerken **neyin sorulacağını bilmiyor**, o yüzden her şeyi tutmaya çalışıp hepsini biraz bozuyor. Cümle uzadıkça çeviri bu yüzden bozuluyordu.

### Attention araya girince ne değişti?

Dzmitry Bahdanau ve arkadaşları 2014'te araya **attention** koydu. Okuyan taraf artık özet çıkarmakla kalmıyor, **her kelimenin notunu saklıyor.** Yazan taraf her yeni kelimede dönüp bu notların hepsine bakıyor, o an işine yarayana ağırlık veriyor.

![Solda LSTM bütün siparişleri tek deftere sıkıştırıyor. Sağda attention her siparişi yerinde tutuyor ve soru sorulunca Can'ın satırına bakıyor](yazilar/img/att-garson.svg)

|  | Yalnız özet | Attention ile |
|---|---|---|
| **Ne saklıyor?** | tek bir özet | her kelimenin notu |
| **Ne zaman seçiyor?** | okurken, soruyu bilmeden | **soru gelince** |
| **Cümle uzayınca** | özet bulanıklaşır | not sayısı artar |

İki garsonu yan yana izle:

{{video ../blog/yazilar/video/attention.mp4 ../blog/yazilar/video/attention.jpg 32 saniye, sessiz. Yüzdeler Örnek 1’den, sondaki çubuklar Örnek 2’deki deneyden.}}

En önemli fark tablonun ikinci satırı: karar **soru geldikten sonra** veriliyor. "Drank" yazarken "içti"ye, "milk" yazarken "süt"e bakabiliyor.

Dikkat: LSTM benzeri sıralı ağlar hâlâ yerinde. Attention burada onların **yardımcısı.** Bunun neden yetmediğini örneklerden sonra göreceğiz.

## Nasıl çalışıyor?

### Nereye bakılacağı nasıl hesaplanıyor?

**Formül.** "Can'ın hesabı ne kadar?" sorusuyla gidelim. Üç adım var:

![Ali 0, Ayşe 1, Can 4, Ece 0 puan alıyor. Paylar yüzde 2, 5, 92, 2. Fiyatlarla çarpılıp toplanınca 289 lira çıkıyor](yazilar/img/att-adim.svg)

$$1.\ e_i = puan(soru, h_i) ;; 2.\ a_i = \frac{e^{e_i}}{Σ_j e^{e_j}} ;; 3.\ c = Σ_i a_i·v_i$$

Yani **puanla, paya çevir** (softmax), **paylarla karıştır.**

Burada $h_i$ i'inci kelimenin notu, $v_i$ o kelimeden alınacak bilgi (bizde fiyat), $e_i$ sorunun o nota ne kadar uyduğu. $a_i$ dikkat payı: softmax puanların arasını açar ve toplamı 1 yapar, çünkü birine çok bakmak ötekilere az bakmak demek. $c$ ise cevaba giden bilgi; tek bir satır değil, bütün satırların paylı ortalaması.

(Puanın nasıl hesaplandığını bilerek açık bıraktım. Bugünkü modellerde o hesap **Q, K, V** ile yapılıyor ve ayrı bir yazıyı hak ediyor.)

Neden yalnızca en yüksek puanlıyı seçip geçmiyoruz? Çünkü "ya hep ya hiç" seçiminde azıcık oynatmak sonucu değiştirmez, ağ da hangi yöne düzeleceğini bilemez. Paylı bakışta her puan cevabı biraz etkilediği için hata geriye akabiliyor.

### Kim kime bakabilir?

Hesap hep aynı, değişen **kimin kime bakabildiği:**

![Dört ızgara. Self'te her kelime her kelimeye bakıyor. Causal'da yalnız geçmişe. Cross'ta başka bir metne. Multi-head'de birkaç bakış birden](yazilar/img/att-cesit.svg)

| Tür | Kim kime bakar? |
|---|---|
| **Cross-attention** (encoder-decoder attention) | yazan taraf, okunan metne bakar. 2014'teki attention buydu. |
| **Self-attention** | kelimeler kendi cümlesindeki öteki kelimelere bakar. "o"nun "kedi"yi bulması böyle olur. |
| **Masked (causal) self-attention** | yalnızca kendine ve kendinden öncekilere bakar. Yazan taraf böyle çalışır, çünkü sonraki kelime henüz yazılmadı; ona bakmak kopya olurdu. |
| **Multi-head attention** | aynı anda birkaç ayrı bakış. Paylar toplamı 1 olduğu için tek bakış iki şeyi birden tam göremez; birkaç bakış işi bölüşür. |

"Attention Is All You Need" bunların dördünü de tek modelde kullandı.

Puanın hesabı da iki türlü: **additive** (Bahdanau; küçük bir ağla) ve **dot-product** (Luong ve Transformer; çarpıp toplayarak). İkincisi yaygınlaştı, çünkü ekran kartında çok daha hızlı.

**Gerçek mimaride nasıl görünüyor?** Aşağıdaki tur, GPT-2'nin attention bölümünü adım adım geziyor. Üstte mimarinin neresinde olduğumuz, altta o an yapılan hesap var:

{{video ../blog/yazilar/video/attention-tur-kare.mp4 ../blog/yazilar/video/attention-tur-kare.jpg 53 saniye, sessiz. Boyutlar GPT-2'nin, ağırlıklar örnek. Durdurup gezmek için: [Multi-Head turu](../yapay-zeka/harita/matris-animasyon.html#mh)}}

### Örnek 1: Can'ın hesabı ne kadar?

**Görev.** Fiyatlar 80, 200, 300, 120 lira. Puanlar 0, 1, 4, 0 olsun. Ayşe 1 aldı diyelim, çünkü adı Can'ınkine biraz daha yakın bulundu.

|  | Ali | Ayşe | Can | Ece | Toplam |
|---|---|---|---|---|---|
| **Puan** $e$ | 0 | 1 | 4 | 0 |  |
| **$e$ üssü puan** | 1 | 2,72 | 54,6 | 1 | 59,3 |
| **Pay** $a$ | 0,017 | 0,046 | **0,920** | 0,017 | 1 |
| **Fiyat** $v$ | 80 | 200 | 300 | 120 |  |

$$c = 0,017·80 + 0,046·200 + 0,920·300 + 0,017·120 = 289$$

Doğru cevap 300'dü, 289 çıktı. Neden? Çünkü payın %8'i başka satırlara gitti ve ucuz siparişler ortalamayı aşağı çekti.

Can'ın puanını 4'ten 8'e çıkarınca payı 0,998'e, cevap da **299,8 ₺**'ye çıkıyor.

Softmax puan **farkını** büyüttüğü için küçük bir fark bile bakışı keskinleştiriyor. Demek ki iş, doğru satıra yüksek puan verebilmekte. Peki ağ bunu nereden öğreniyor?

### Örnek 2: doğru yere bakmayı kim öğretti?

**Görev.** Kimse öğretmedi. Ağ yalnızca cevabın yanlış olduğunu görüyor, gerisini hatası yapıyor. Üç siparişle başlayalım. Bütün puanlar 0, yani ağ hepsine eşit bakıyor:

|  | Ali | Ayşe | Can (doğru) |
|---|---|---|---|
| **Pay** | 0,333 | 0,333 | 0,333 |
| **İstenen** | 0 | 0 | 1 |
| **Fark** | +0,333 | +0,333 | −0,667 |
| **Yeni puan** | −0,33 | −0,33 | **+0,67** |

Kural önceki yazılardakiyle aynı: fark artıysa puanı düşür, eksiyse yükselt. (Bakılan yer cevabın kendisi olunca fark bu kadar sade çıkıyor: pay eksi istenen.) Tekrarladıkça:

![On turda Can'ın payı yüzde 33'ten 93'e çıkıyor, Ali ve Ayşe'ninki yüzde 3'e iniyor](yazilar/img/att-ogren.svg)

Bir turda %58, 10 turda **%93.** Başta hızlı, sonra yavaş; çünkü pay doğruya yaklaştıkça fark küçülüyor.

**Gerçek bir ağda da böyle mi?** Burada puanları elle oynattık. Gerçek ağ puanı değil, **puanı üreten ağırlıkları** öğrenir; böylece hiç görmediği bir masada da doğru yere bakabilir. Bunu görmek için iki ağı aynı işte yarıştırdım.

- **Ağa verdiğim:** rastgele kurulmuş bir masa: "Ali çorba, Ayşe pizza, Can balık…". 40 isim ve 8 yemekten her seferinde yenisi kuruluyor, yani ezberlenecek sabit bir masa yok
- **Ondan istediğim:** masadaki bir kişinin adı sorulunca ne istediğini söylemesi
- **Başarı ölçüsü:** hiç görmediği masalarda doğru bilme oranı. 8 yemek olduğu için rastgele atan %12,5 tutturur

Biri LSTM: siparişleri sırayla okuyup defterine sığdırıyor, soruyu en sonda duyuyor. Öteki yalnızca attention: siparişler yerinde duruyor, soru gelince bakıyor. İkisini de 6.000 tur eğittim ve masayı büyüttüm:

![2 siparişte LSTM yüzde 98, 4'te 72, 8'de 39, 16'da 27. Attention hepsinde yüzde 100](yazilar/img/att-deney.svg)

- **LSTM** iki siparişte neredeyse kusursuz, 16 siparişte %27. Defteri aynı boyda kaldığı için her yeni sipariş ötekileri biraz bozuyor.
- **Attention** hepsinde %100. Üstelik ağırlığı üçte biri kadar: 4.096'ya karşı 13.472.

Attention'ı 2 siparişle eğitip 32 siparişlik masada sorduğumda da **%100** bildi, çünkü sıkıştırdığı bir şey yok. (LSTM sonuçları 4 ve 8 siparişte iki denemenin ortalaması; 8'de biri %32, öteki %46 çıktı. Daha uzun eğitimle yükselebilir.)

> Attention modelin hafızasını büyütmedi. Ezberleme zorunluluğunu kaldırdı.

## Attention Is All You Need (2017)

### Attention varken LSTM neden ayak bağıydı?

Deneyimizde attention tek başına yarıştı. Gerçekte ise 2014'teki attention **iki LSTM'in arasında** çalışıyordu:

![2014'te attention'dan önce iki LSTM arasında tek özet. Aynı yıl araya attention girdi ama iki taraf da sırayla ilerliyor. 2017'de LSTM'ler çıkarıldı, bütün bağlar attention](yazilar/img/att-evrim.svg)

(LSTM ile yakın akrabası GRU'yu burada birlikte "LSTM" diye anıyorum; ikisi de sırayla okuyor.)

Ortadaki resme bak. Mor oklar uzağı görme derdini çözmüş, ama **sarı oklar duruyor.** Encoder dördüncü kelimenin notunu yazmak için üçüncüyü bekliyor, o da ikinciyi:

| 50 kelimeyi okumak (bir katmanda) | Kaç adım? |
|---|---|
| LSTM + attention | 50, her biri öncekini bekliyor |
| yalnız attention | **1**, hepsi aynı anda |

Ekran kartları hızını aynı anda binlerce işlem yapmaktan alır. Sıra bekleyen bir modelde bu gücün çoğu boşta kalıyor. Bu yüzden eğitim pahalıydı, daha büyük modellere ve metinlere geçmek zordu.

Yani tıkanan attention değil, **yanındaki LSTM'di.** Akla tek bir soru kalıyordu: her kelimeye doğrudan bakabiliyorsak, sırayla okuyan kısım ne işe yarıyor?

### "Attention Is All You Need" neyi değiştirdi?

**Tanım.** 2017'de Ashish Vaswani ve arkadaşları bu soruya adını taşıyan cevabı verdi: **gereken tek şey attention.** Kurdukları modelin adı **Transformer.**

| Ne yaptı? | Neyi? | Neden? |
|---|---|---|
| **Attı** | LSTM'ler | kelimeler artık sıra beklemesin |
| **Korudu** | encoder-decoder düzeni | biri okur, biri yazar |
| **Korudu** | cross-attention | yazan, okunana bakar |
| **Merkeze aldı** | self-attention | LSTM'in taşıdığı bağı kurar |
| **Ekledi** | multi-head, 8 bakış | tek bakışın yetmediği yerde |
| **Ekledi** | √d'ye bölme | uzun kartlarda puanı dizginler |
| **Ekledi** | sıra bilgisi | LSTM'le birlikte kaybolmuştu |

Burası sık karıştırılıyor: makale encoder ile decoder'ı **atmadı**, içlerindeki LSTM'leri attı. İkisinden birini bırakmak sonradan geldi.

![Encoder'da self-attention ve ileri beslemeli ağ, decoder'da masked self-attention, cross-attention ve ileri beslemeli ağ. BERT encoder yarısını, GPT decoder yarısını aldı](yazilar/img/att-mimari.svg)

Garson hikâyesiyle: eskiden siparişler tek tek deftere geçiriliyordu. Şimdi herkes kendi kartını **aynı anda** masaya koyuyor ve her kart ötekilere bakabiliyor.

(Bir incelik: yazan taraf kullanım sırasında yine kelime kelime yazar, çünkü sonraki kelime öncekine bağlı. Aynı anda işlemek **eğitimde** ve **okurken** geçerli.)

**İşe yaradı mı?** Makaledeki İngilizce-Fransızca çeviri sonuçları (BLEU: çevirinin insan çevirisine benzerlik puanı, yüksek olan iyi):

| Model | BLEU | Eğitim hesabı |
|---|---|---|
| GNMT (LSTM + attention) | 39,9 | 1,4 · 10²⁰ işlem |
| **Transformer** (büyük) | **41,8** | 2,3 · 10¹⁹ işlem |

Daha iyi sonuç, yaklaşık **altıda bir** hesapla. Küçük sürümü sekiz ekran kartıyla 12 saatte, büyüğü 3,5 günde eğitilmişti. Asıl kapı da burada açıldı: aynı bütçeyle daha büyük modeller ve daha fazla metin mümkün oldu.

### LSTM'i atmanın bedeli ne oldu?

LSTM gidince ondan bedavaya gelen bir şey de gitti. Kendi masamızda deneyelim: biri **fikrini değiştirsin.**

**Sırayı bilmiyor.**

> Can balık istedi. Ece salata istedi. Yok, Can **pizza** olsun dedi.

Can'ın adı adisyonda iki kez geçiyor. Doğru cevap sonuncusu. **Deney.** Masaların yarısında sorulan kişi fikrini değiştiriyor. Üç ağı bu masalarla yeniden eğittim, sonra yalnız fikir değiştirilen masalarda ne kadar doğru bildiklerine baktım:

| Ağ | Fikir değişen masalarda doğru |
|---|---|
| yalnız attention | **%50**, yazı tura |
| attention + sıra bilgisi | %100 |
| LSTM + attention | %100 |

Tam yazı tura. Çünkü dikkat bir **torbaya** bakar gibi: içinde "Can balık" da var "Can pizza" da, ama hangisinin sonra geldiği yazmıyor. İki nota aynı puanı veriyor.

Her siparişe "kaçıncı sırada" bilgisini ekleyince sorun bitti. LSTM ile birlikte kullanınca da bitti, çünkü LSTM zaten sırayla okuyor. Makale bu yüzden her kelimeye **positional encoding** (konum bilgisi) ekledi: LSTM'i atmanın bedelini böyle ödedi. Bugünkü birçok model aynı işi başka bir yolla yapıyor, onu [RoPE yazısında](#/dikkatte-konum) açacağız.

**Kalabalıkta pay eriyor.** Doğru kelime ötekilerden hep **4 puan** önde olsun. Can'ın dört kişilik masasında böyle bir fark %92 getirmişti. Ya binlerce kelimede?

![Aynı 4 puanlık farkla pay 10 kelimede yüzde 86, 100'de 36, 1.000'de 5, 10.000'de binde 5](yazilar/img/att-dagil.svg)

Fark aynı, pay eridi; çünkü tek tek küçük olan binlerce pay **birlikte** büyük. Payı %90'da tutmak için 10 kelimede 4,4 puanlık fark yetiyor, 10.000 kelimede 11,4 gerekiyor. Model bunu öğrenebilir, ama uzun metinde ayırt etmek zorlaşır.

**Hesap kare hızla büyüyor.** Self-attention'da her kelime ötekilere baktığı için bakış sayısı kelime sayısının **karesi:** 1.000 kelimede 1 milyon, 2.000'de 4 milyon, 100.000'de 10 milyar. LSTM'de iş metinle aynı hızda artıyordu. Yani beklemeyi kaldırmanın karşılığında, metin uzadıkça **toplam iş** daha hızlı büyüyor. Uzun metinlerin pahalı olmasının bir nedeni bu.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Her kelimeye doğrudan bakar, uzaklık fark etmez | Sırayı bilmez, ayrıca eklemek gerekir |
| Eğitimde bütün kelimeler aynı anda işlenir | Bakış sayısı metnin karesiyle büyür |
| Nereye baktığı paylardan görülebilir | Kalabalıkta pay erir |

**Peki gerçekten "tek gereken" attention mı?** Tam olarak değil. Transformer'da attention'ın yanında her katmanda **ileri beslemeli bir ağ** (aktivasyonuyla birlikte), girdiyi çıktıya ekleyen **kısa yollar** ([residual](#/residual)) ve **normalizasyon** da var. 2021'de bir çalışma, kısa yollar ve ileri beslemeli ağ olmadan üst üste konan attention katmanlarının bütün kelimeleri hızla birbirine benzettiğini gösterdi. Başlığı "başka hiçbir şey yok" diye değil, "**LSTM'e gerek yok**" diye okumak daha doğru.

### BERT ve GPT bu makaleden nasıl doğdu?

![LSTM 1997, Attention 2014, Transformer 2017, GPT ve BERT 2018. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/att-zincir.svg)

Makalenin ana işi çeviriydi, o yüzden iki yarıya da ihtiyacı vardı. Sonra gelenler şunu gösterdi: **her iş iki yarıyı istemiyor.**

| Model | Kullandığı yarı | Ne için? |
|---|---|---|
| **BERT** (2018) | yalnız encoder | metni anlamak: iki yöne de bakar |
| **GPT** (2018) | yalnız decoder | metin yazmak: yalnız geçmişe bakar |
| **T5** (2019) | ikisi birden | çeviri, özet: oku, sonra yaz |

Yarılardan birinin **atılması** burada oldu. Decoder tek başına kalınca bakacağı ayrı bir metin de olmadığı için cross-attention çıktı; soru da cevap da aynı metnin içinde akıyor. ChatGPT'nin GPT'si ve Llama bu **decoder-only** yoldan geliyor.

- **Uzun metin çareleri:** Longformer her kelimeyi yalnızca yakınındakilere ve birkaç özel kelimeye baktırır. FlashAttention sonucu değiştirmez, ekran kartının hafızasını daha akıllı kullanır.
- **Metnin dışı:** resim ve ses parçalarını birbirine baktıran modeller de aynı fikri kullanıyor.

Başlıktaki sorunun cevabı: attention dil modellerini ezberlemekten kurtardı, **çünkü** neyin önemli olduğuna okurken değil, **soru geldiğinde** karar vermelerini sağladı. "Attention Is All You Need" da onu yardımcı olmaktan çıkarıp modelin **merkezine** koydu.

Zincirin sonraki halkası puanın kendisi. "o" kelimesi "kedi"ye bakması gerektiğini **nasıl hesaplıyor?** Bunu [Q, K, V yazısında](#/qkv) açacağız.

## Elinin altında dursun

### Makaleyi okumak için hangi formül ve terimler yeter?

| Formül | Ne söylüyor? |
|---|---|
| $e_i = puan(soru, h_i)$ | ne kadar uyuyor? |
| $a_i = softmax(e)_i$ | puanlardan paya, toplamı 1 |
| $c = Σ_i a_i·v_i$ | paylı ortalama |
| $Attention = softmax(\frac{Q·K^T}{√d})·V$ | makaledeki tek satır |
| $MultiHead = [bakış_1, …, bakış_8]·W_O$ | yan yana koy, birleştir |

| Terim | Anlamı |
|---|---|
| **Encoder / decoder** | okuyan ve yazan yarı |
| **Transformer** | LSTM'siz, attention üzerine kurulu encoder-decoder |
| **Bağlam vektörü** (context vector, c) | dikkatin toplayıp getirdiği bilgi |
| **Dikkat payı** (attention weight, a) | bir kelimeye düşen bakış; hepsi toplanınca 1 eder |
| **Softmax** | puanları paya çeviren işlem. Farkı büyüttüğü için yüksek puanı öne çıkarır. |
| **Hizalama** (alignment) | çeviride hangi kelimenin hangisine karşılık geldiği. Attention'ın ilk adı buydu. |
| **Maske** | bakılması yasak kelimelerin puanını eksi sonsuz yapmak; payları 0 olur |
| **Darboğaz** (bottleneck) | her şeyi sabit boyda tek bir özete sığdırma derdi |
| **Konum bilgisi** (positional encoding) | kelimenin kaçıncı sırada olduğunu nota eklemek |

### Bu makaleye kimler götürdü, kimler itiraz etti?

**Merkezdeki makale:** Vaswani ve arkadaşları (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762). LSTM'i çıkardı, Transformer'ı kurdu. Okurken üç yere bak: **Şekil 1** (mimari), **bölüm 3.2** (formül ve attention'ın üç kullanımı), **Tablo 1** (sıralı ağlara karşı adım sayısı).

**Ona götürenler**

- **Bahdanau, Cho, Bengio (2014)**, [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473). Attention'ı okuyan ile yazan ağın arasına koydu.
- **Luong, Pham, Manning (2015)**, [Effective Approaches to Attention-based Neural Machine Translation](https://arxiv.org/abs/1508.04025). Puanı çarpıp toplayarak hesaplamanın da işe yaradığını gösterdi.

**Ondan doğanlar**

- **Radford ve arkadaşları (2018)**, "Improving Language Understanding by Generative Pre-Training" (GPT). Yalnız decoder.
- **Devlin ve arkadaşları (2018)**, [BERT](https://arxiv.org/abs/1810.04805). Yalnız encoder.
- **Dao ve arkadaşları (2022)**, [FlashAttention](https://arxiv.org/abs/2205.14135). Sonucu değiştirmeden attention'ı hızlandırdı.

**Ona itiraz edenler**

- **Jain, Wallace (2019)**, [Attention is not Explanation](https://arxiv.org/abs/1902.10186). Modelin baktığı yer, kararının nedeni olmak zorunda değil.
- **Dong, Cordonnier, Loukas (2021)**, [Attention is not all you need](https://arxiv.org/abs/2103.03404). Kısa yollar ve ileri beslemeli ağ olmadan attention tek başına çöküyor.

Birini okuyacaksan **Attention Is All You Need**, çünkü bugünkü dil modellerinin çoğu onun üzerine kurulu.

### Dikkatin kaydığını nerede izlerim?

{{iframe ../blog/sim/index.html#attention 480}}

Önce puan farkını 0'a indir: herkese eşit bakıyor, cevap ortalamaya düşüyor. Sonra farkı artır ve payın tek satıra toplanmasını izle. En son masayı 1.000 kişiye çıkar: aynı fark artık yetmiyor.

**İlgili dersler**

- **[Self-Attention dersi](../yapay-zeka/index.html#ders=attention):** bir kelimeye tıkla, kime ne kadar baktığını gör.
- **[Seq2Seq dersi](../yapay-zeka/index.html#ders=seq2seq):** Örnek 2'deki "darboğaz" deneyinde sabit özetin nerede tıkandığını izle.
- **[Multi-Head dersi](../yapay-zeka/index.html#ders=multihead):** aynı cümleye birkaç bakışın birden nasıl çalıştığını gör.

**Kodla dene**

Puanlardaki 4'ü önce 0, sonra 8 yap ve cevabın 300'e nasıl yaklaştığını gör:

```
from math import exp
fiyat = [80, 200, 300, 120]          # Ali, Ayşe, Can, Ece
puan  = [0, 1, 4, 0]                 # soru: Can
e = [exp(p) for p in puan]
pay = [x / sum(e) for x in e]
print([round(p, 3) for p in pay])
print(round(sum(p * f for p, f in zip(pay, fiyat)), 1))   # 288.7
```

(Ölçümler bu yazı için yapılan küçük deneylerden; ayarlar değişirse sayılar da değişir. BLEU ve eğitim rakamları "Attention Is All You Need"in 2. tablosundan. Bu makalenin giriş, mimari ve sonuç bölümlerine bakıldı, baştan sona okunmadı; ötekiler özetlerinden ve genel bilgiden aktarıldı.)
