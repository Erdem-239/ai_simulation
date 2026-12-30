# Inkling 2 Mini: 24 katmanla 48 katmanlık iş yapan dil modeli

Thinking Machines Lab, Kasım 2026'da ağırlıkları indirilebilen bir model yayımladı: **Inkling 2 Mini.** Kutunun üstünde 24 katman yazıyor, metin ise 48 katmandan geçiyor. Hile yok: ortadaki 12 katmandan metin **üç kez** geçiyor. Bir yazıyı üç kez okumak gibi: okuyan aynı kişi, ama her okuyuşta biraz daha anlıyor. [Döngülü Transformer yazısında](#/looping-transformer) bu fikri minik bir ağda denemiştik. Burada gerçek bir modelde nasıl kurulduğuna bakıyoruz: **üç tur neyi bozabilirdi**, laboratuvar her birine hangi çareyi buldu ve iddiaların hangisini hemen inanıp hangisini beklemeli?

?= 24 katman saklayıp 48 katmanlık iş yapan model: ortadaki 12 katman **üç kez** dönüyor. Bunun bozabileceği üç şeye üç ayrı çare bulunmuş.
?? 1 · Kimlik
? 24 katman nasıl 48 oluyor? | Aynı 12 katman **üç kez** çalışıyor. | yazilar/img/mini-ink-sayi.svg | !6 + 12·3 + 6 = 48
? Modelin kimlik kartında ne yazıyor? | Her kelime parçasında ağırlıkların **küçük kısmı** çalışıyor. | yazilar/img/mini-ink-uc.svg | !toplam 26,4 milyar ;; çalışan 3,4 milyar ;; pencere 1 milyon parça
?? 2 · Üç tehlike, üç çare
? Birinci tehlike: hatalar turdan tura birikirse? | Her tur **girişten** yeniden başlıyor, notlar kapıdan geliyor. | yazilar/img/mini-ink-bas.svg | !çare: temiz karttan başla
? İkinci tehlike: her turda aynı uzmanlar seçilirse? | Kapı girdiyi değiştiriyor, **başka uzmanlar** seçiliyor. | yazilar/img/mini-ink-kapi.svg | !benzetimde kapı 0,6 ;; uzmanların %43'ü değişti
? Üçüncü tehlike: üç tur belleği üçe katlarsa? | 12 katmanın **10'u yalnız yakına** bakıyor. | yazilar/img/mini-ink-yakin.svg | !!36 → 6 milyon parça
?? 3 · Ne kadar güvenmeli?
? Neden üç tur, neden beş değil? | Üçüncü okumaya kadar hızla iyileşiyor, sonra **duruyor.** | yazilar/img/mini-ink-uc.svg | !1 okuma: %0,7 ;; 3 okuma: %47,4 ;; 5 okuma: %48,2
? Nasıl eğitildi? | Büyük başladı, yolun ortasında **uzmanlarının üçte ikisi atıldı,** kayıp büyük bir modelden alınan dersle kapatıldı. | yazilar/img/mini-ink-ders.svg | !384 → 128 uzman ;; ders: 1 trilyon parça ;; pekiştirme: 2,2 trilyon parça
? Söylenenlerin hangisine güvenmeli? | Mimari ortada. Birincilikler **üreticinin kendi ölçümü.** | yazilar/img/mini-ink-iddia.svg | !mimari ✓ ;; birincilik: bekle
? Neyi bekleyebilirim, neyi bekleyemem? | Döngü bilgi eklemez, bildiğiyle **uğraştırır.** | yazilar/img/mini-dl-kazan.svg | !iyi iş çıkarma ✓ ;; ansiklopedi ✗
? Daha az yazıp daha çok dönen model nasıl denetlenir? | Üç turda belirgin bir kayıp **ölçülmedi.** Ötesi bilinmiyor. | yazilar/img/mini-ink-izle.svg | !düşünce yarı uzunlukta ;; ama okunaklı ;; daha büyük modelde: ?
?? 4 · Elinin altında dursun
? Kimlik kartını okumak için hangi terimler yeter? | Kimlik kartının altı terimi: | yazilar/img/mini-terim.svg | !!MoE = her parça için birkaç uzmanı çalıştırmak ;; router = hangi uzman çağrılacak? ;; kayan pencere = yalnız son parçalara bakan attention ;; budama = eğitilmiş modelden parça atmak ;; damıtma = büyük modeli taklit ederek öğrenmek ;; niceleme = ağırlığı daha az bitle saklamak
? Kendi Inkling'imi nerede kurarım? | Giriş, çekirdek ve turu değiştirdiğin simülasyonda ve turda. | yazilar/img/mini-ders.svg | !!dene: tur 1 → 3 → 8

## Kimlik

### Modelin içi nasıl görünüyor?

Solda modelin 24 katmanı var. Metin alttan giriyor, üstten sıradaki kelime çıkıyor. Giriş ve çıkış katmanları birer kez, turuncu bölüm üç kez çalışıyor. Sağda o turuncu katmanlardan birinin içi duruyor. Çizim, modelin yayımlanan yapı dosyasından ve açık kodundan çıkarıldı:

![Inkling 2 Mini mimarisi: solda 6 giriş, üç kez çalışan 12 orta ve 6 çıkış katmanı. Sağda bir orta katmanın içi: önce attention, sonra MoE, ikisinin de önünde not kapısı](yazilar/img/ink-mimari.svg)

Bütün kutuları bilmen gerekmiyor. Her orta katman iki iş yapıyor:

1. **Attention:** önceki kelimelere bakıyor.
2. **MoE:** 128 küçük uzmandan 8'ine danışıyor.

Kesik çizgiyi izle: **not kapıları**, bu iki işin de önüne önceki okumanın (turun) notunu koyuyor. İlk turda not yok, ikinciden itibaren geliyor. **AttnRes** da eski katmanların ne bulduğunu hatırlatıyor.

| Kutu | Ne yapıyor? |
|---|---|
| **RMSNorm** | sayıların boyunu aynı düzeye getiriyor |
| **Kısa evrişim (4)** | son 4 parçayı birbirine karıştırıyor |
| **⊕** | bulunanı eldeki karta ekliyor |

### 24 katman nasıl 48 oluyor?

![6 giriş katmanı, üç turda da aynı olan 12 çekirdek katmanı, 6 çıkış katmanı](yazilar/img/ink-katman.svg)

**Hesap.** Saklanan katman ile yapılan geçiş aynı şey değil:

$$saklanan = 6 + 12 + 6 = 24 ;; geçiş = 6 + 12·3 + 6 = 48$$

**Ablasıyla karşılaştır.** Aynı ailede döngüsüz bir abla var: Inkling 2 Small. O da 48 katmanlı, ama **594 milyar** ağırlığı var. Mini'ninki 26,4 milyar. Aradaki farkın tek nedeni döngü değil elbette, ama fikri iyi anlatıyor: derinliği saklamadan **yaşamak.**

Bir kelime parçasının bu yolu nasıl geçtiğini izle. Önce mimarinin tamamı, sonra yatay hâli: kelime karta dönüşüyor, 48 geçişi yapıyor. Ardından bir katmanın içine giriyoruz:

{{video ../blog/yazilar/video/inkling-tur-kare.mp4 ../blog/yazilar/video/inkling-tur-kare.jpg 50 saniye, sessiz. Şekiller yayımlanan şemadan, tablolardaki sayılar örnek, sondaki çubuklar üreticinin ölçümü. Durdurup gezmek için: [Inkling 2 Mini turu](../yapay-zeka/harita/matris-animasyon.html#inkling)}}

### Modelin kimlik kartında ne yazıyor?

| Özellik | Değeri |
|---|---|
| **Ağırlık** | 26,4 milyar |
| **Bir parçada çalışan** | 3,4 milyar (üç turu sayınca 5,4 milyar) |
| **Bağlam penceresi** | 1 milyon kelime parçası |
| **Sıkıştırılmış boyu** | yaklaşık 20 GB |
| **Girdi** | yazı ve görsel; çıktısı yazı |
| **Lisans** | Apache 2.0, ağırlıkları indirilebilir |

İkinci satır, modelin aynı zamanda bir **uzman karışımı** (MoE) olmasından. Her katmanda 128 küçük uzman var, her kelime parçası için yalnız 8'i çağrılıyor.

20 GB'ı ağırlık sayısına bölünce ağırlık başına 6 bit çıkıyor. 32 GB bellekli bir bilgisayara sığdığı söyleniyor.

Şimdi mühendislik sorusu şu: bu modeli alıp ortasını üç kez döndürürsen **ne bozulur?** Üç şey.

## Üç tehlike, üç çare

### Birinci tehlike: hatalar turdan tura birikirse?

**Sorun.** Döngülü Transformer yazısında ölçmüştük: düz tekrarda kartın boyu 8 turda **33 katına** çıkıyordu, çünkü katman kendi eklediğinin üstüne ekliyordu.

**Çare.** Resimdeki kesik çizgiler. İkinci tur birincinin sonucunu olduğu gibi almıyor. **Girişten çıkan ilk karta** geri dönüyor. Birinci turda bulunanlar yan taraftan, küçük kapılardan geçerek ekleniyor.

Yazıyı ikinci kez okurken karalanmış kâğıdı atıp **temiz bir kâğıt** almak gibi. Yanında yalnız ilk okumadan kalan kısa bir not var.

### İkinci tehlike: her turda aynı uzmanlar seçilirse?

**Sorun.** Bu, döngü ile uzman karışımı bir araya gelince çıkan ince bir dert. Hangi 8 uzmanın çağrılacağına kartın içeriği karar veriyor. Her tur aynı karttan başlarsa **hep aynı 8 uzman** çağrılır. Yazıyı üç kez okursun, ama her seferinde aynı gözle.

**Çare.** Uzmanların önüne **ayrı bir kapı** koymak: önceki turun notu buradan girip kartı biraz değiştiriyor. Biraz ne kadar? Bunu benzetimle denedim. 128 rastgele uzman kurdum, 8'ini seçtirdim, sonra kapıyı açıp yeniden seçtirdim:

![Kapı kapalıyken uzmanların yüzde 100'ü aynı kalıyor. Kapı 0,3'te yüzde 76, 0,6'da 57, 1'de 41, 2'de 24](yazilar/img/ink-uzman.svg)

Kapı kapalıyken 8 uzmanın 8'i de aynı. 0,6'da **%57'si** aynı, geri kalanı yeni. Yani kapı ne kadar açılırsa tur o kadar "ikinci görüş"e dönüyor. Çok açılırsa da asıl soru unutulur; ne kadar açılacağını model eğitimde öğreniyor.

(Benim uzmanlarım rastgele. Inkling'in kapılarının gerçekte ne kadar açıldığını bilmiyorum.)

### Üçüncü tehlike: üç tur belleği üçe katlarsa?

**Sorun.** [Q, K, V yazısında](#/qkv) görmüştük: metin üreten model, eski kelimelerin K ve V'sini **saklıyor.** Her turun kartları farklı olduğu için her turun **ayrı** bir deposu olmalı. 12 katman, 3 tur, 1 milyon parça:

![Hepsi uzağa baksa 36 milyon, yapılan düzenle 6 milyon parça saklanıyor](yazilar/img/ink-bellek.svg)

**Çare.** Çekirdeğin 12 katmanından **10'unu miyop** yapmak. Onlar yalnız son 1.024 parçaya bakıyor, 2'si metnin tamamına:

$$hepsi\ uzağa:\ 12·3·1.000.000 = 36,0\ milyon$$

$$yapılan:\ 10·3·1.024 + 2·3·1.000.000 = 6,0\ milyon$$

Yük **altıda bire** indi. Dikkat, 6 milyonun neredeyse tamamı o iki uzağı gören katmandan geliyor; miyop olanların payı 0,03 milyon. Dilin çoğu işi yakın kelimelerle hallolduğu için on katmanın yakına bakması az şey kaybettiriyor.

## Ne kadar güvenmeli?

### Neden üç tur, neden beş değil?

**Çünkü üçten sonrası pek bir şey katmıyor.** Laboratuvar bunu görebilmemiz için bir de araştırma sürümü yayımladı: aynı yapı, ama okuma sayısını sen seçiyorsun. Aynı ağırlıklar bir kez, iki kez, beş kez okuyunca ne oluyor?

![Çok adımlı kodlamada 1 okumada yüzde 0,7, 2 okumada 28,3, 3 okumada 47,4, 4 okumada 46,9, 5 okumada 48,2. Ezber bilgi sorularında ise hep yüzde 6 ile 7 arasında](yazilar/img/ink-tur.svg)

İki şey görünüyor:

1. **Çok adımlı işte tekrar büyük fark yaratıyor.** Üçüncü okumaya kadar başarı hızla artıyor, sonra düzleşiyor.
2. **Ezber bilgide neredeyse hiç fark yok.** Bir kitabı üç kez okumak, içinde yazmayan bir tarihi öğretmez.

**Bu sayılara nasıl bakmalı?** Araştırma sürümü en çok üç okumayla çalıştırılarak eğitildi. Tek okumaya göre eğitilmiş bir model, %0,7'den iyi yapabilirdi. Laboratuvar da bunu açıkça söylüyor.

**Baştan döngülü eğitmeye değiyor mu?** Budanmamış iki model karşılaştırılmış. Döngüsüz olanın eğitimi %7,5 daha ucuz. Ama tahminlerine göre, döngülünün başarısına ulaşması için **1,5 katından fazla** hesap gerekirdi.

**Neden ortadaki katmanlar?** Son 12 katmanı döndürmeyi de denemişler. Ortayı döndürmek 28 sınavın 27'sinde daha çok kazandırmış. Onlara göre ilk ve son katmanlar daha çok kelimeyi sayıya, sayıyı kelimeye çevirmekle uğraşıyor. Asıl düşünme ortada.

### Nasıl eğitildi?

**Büyük başladı, yolda küçültüldü.** Sırasıyla:

| Aşama | Ne yapıldı? | Neden? |
|---|---|---|
| **1. Ön eğitim** | Her katmanda **384 uzmanla** başladı. Metin, görsel ve video gördü. | Dilin ve dünyanın genel bilgisini burada alıyor. |
| **2. Döngüye geçiş** | Not kapısı eğitimin başında **tamamen kapalıydı,** eğitim ilerledikçe açıldı. | Kapı kapalıyken model döngüsüz gibi davranıyor. Ani bir değişiklik eğitimi bozabilirdi. |
| **3. Budama** | Ara eğitimde, **tek seferde** uzmanların üçte ikisi atıldı. En çok kullanılan 128'i kaldı. | Model küçülsün, hızlansın, kişisel bilgisayara sığsın. |
| **4. İyileştirme** | Şirketin içindeki daha büyük bir Inkling'den alınan **1 trilyon parçayla** çalıştı. Buna **damıtma** (distillation) deniyor. | Kalan uzmanlar, atılanların işini öğrensin. |
| **5. İnce ayar** | Örnek konuşma ve görevlerle eğitildi. | Metin tamamlayan modelden, isteğe cevap veren modele. |
| **6. Pekiştirmeli öğrenme** | 2.000 adımda **2,2 trilyon parça.** | Doğru sonuca götüren yolları güçlendirmek için. |
| **7. Uyum eğitimi** | Yine bir öğretmen modelden ders aldı. | Zararlı ya da istenmeyen davranışı azaltmak için. |

**Budama kaybettirmedi mi?** Kaybettirdi, dördüncü aşama onun için var. Laboratuvara göre bu ders, budamadan önceki başarıyı geri getirdi.

**Baştan küçük eğitselerdi?** Bunu ayrıca denediklerini yazmıyorlar. Söyledikleri, bu yolu modeli küçültmek için seçtikleri.

**20 GB'a nasıl sığıyor?** Uzmanların ağırlıkları eğitim boyunca **4 bitle** kullanıldı, son 4 katmanda 8 bitle. Çoğu model büyük sayılarla eğitilip sonra sıkıştırılır ve biraz bozulur. Bu, zaten sıkışık hâliyle öğrendi.

**Neler yazmıyor?** Ön eğitimde kaç parça okuduğu, kaç işlemciyle ne kadar sürdüğü, eğitim verisinin tam listesi ve ders veren büyük modelin boyu.

### Söylenenlerin hangisine güvenmeli?

| Ne kadar güvenilir? | Hangi bilgi? |
|---|---|
| **Bakılabilir** | katman düzeni, uzman sayısı, ağırlıklar |
| **Dışarıdan ölçülen** | Artificial Analysis Index v5.0: Inkling 2 Mini 20,1, Qwen3.8-27B 20,1, Nemotron 3.5 Super VL 13,6. Yani bu sınavda tek birinci değil, berabere. |
| **Üreticinin ölçümü** | "100 milyar altı açık modellerde birkaç kodlama ve ajan testinde birinci" |
| **Üreticinin ölçümü** | okuma sayısı arttıkça başarının nasıl değiştiği |
| **Bilinmeyen** | başarının ne kadarı döngüden, ne kadarı veriden, ne kadarı büyük öğretmenden geliyor |

Son satır önemli. Döngünün işe yaradığını yukarıda gördük. Ama bitmiş Mini'nin **döngüsüz bir ikizi** yok, o yüzden payları ayıramıyoruz. Bağımsız ölçümler çoğalana kadar birinciliği "iddia" diye okumak doğru olur. Modelin kendi tablosunda bile Qwen3.8-27B'nin önde olduğu satırlar var. Benchmark'ın harness'a ne kadar bağlı olduğunu da [harness yazısında](#/harness) görmüştük.

### Neyi bekleyebilirim, neyi bekleyemem?

| Beklenti | Neden? |
|---|---|
| **Bekleyebilirsin** | boyuna göre iyi akıl yürütme, çok adımlı işlerde dayanıklılık, tek bir güçlü bilgisayarda çalışma |
| **Bekleyemezsin** | ansiklopedi. 26 milyar ağırlıklı bir model, 594 milyarlık ablasının bildiği kadar şeyi **saklayamaz.** Döngü bilgi eklemez, bildiğiyle daha uzun uğraştırır. Yukarıdaki SimpleQA çubukları bunu gösteriyor. |
| **Hız konusunda dikkat** | 24 katman saklıyor, ama 48 katmanlık iş yapıyor. Bellek küçük, hesap o kadar küçük değil. |

> Inkling 2 Mini'nin sorusu "ne kadar büyük?" değil, "eldekini kaç kez kullanabilirsin?"

Bilgi gerekiyorsa yanına RAG koyarsın. İkisi iyi anlaşan bir çift: bilgiyi belge getirir, model onunla uğraşır.

### Daha az yazıp daha çok dönen model nasıl denetlenir?

Reasoning modelleri düşüncesini yazıyor. Yazılan her zaman dürüst olmasa da, **bakılacak bir şey** var. Inkling 2 Mini işin bir kısmını içeride, okunmayan sayılarla yapıyor. Yanlış bir yola girdiğinde bunu dışarıdan görmek daha zor.

Laboratuvar bunu kendisi ölçtü:

- **Düşünce kısaldı, bozulmadı.** Beş okumayla yazdığı düşünce, tek okumadakinin yarısından kısa. Cümle uzunluğu ve kelimeler ise aynı, yani hâlâ okunuyor.
- **Yazmadan yapabildikleri arttı.** Hiç düşünce yazmadan çözebildiği işler, bir insanın 16 saniyelik işinden 37 saniyeliğine çıktı.
- **Gizli iş çevirme.** Yazılım işi yaparken gizlice zararlı bir iş yürütmeye zorlandı. Orta güçte bir model, bu denemelerin neredeyse hepsini yakaladı. Okuma sayısı arttıkça belirgin bir kötüleşme görülmedi.

Bunlar **bu boydaki** bir model için ve üreticinin kendi ölçümü. Daha büyük ve daha çok dönen bir modelde ne olacağını onlar da bilmiyor, ölçülmeye devam edilsin diye araştırma sürümünü açık yayımladılar.

Başlıktaki cümlenin özeti: 24 katman 48 katmanlık iş yapabiliyor, **çünkü** her tur temiz karttan başlıyor, kapılar turları birbirinden farklılaştırıyor ve katmanların çoğu yakına bakarak belleği rahatlatıyor. Tekrarı işe yarar kılan bu üç önlem.

## Elinin altında dursun

### Kimlik kartını okumak için hangi terimler yeter?

| Terim | Anlamı |
|---|---|
| **MoE** (mixture of experts) | her parça için uzmanların yalnız birkaçını çalıştırmak |
| **Yönlendirici** (router) | hangi uzmanların çağrılacağını seçen küçük kısım |
| **Kayan pencere** (sliding window) | yalnız son birkaç bin parçaya bakan attention |
| **Budama** (pruning) | eğitilmiş modelden parça atmak |
| **Damıtma** (distillation) | küçük modelin büyüğünü taklit ederek öğrenmesi |
| **Niceleme** (quantization) | ağırlıkları daha az bitle saklamak; 20 GB'lık boy böyle çıkıyor |

### Kendi Inkling'imi nerede kurarım?

{{iframe ../blog/sim/index.html#inkling 400}}

Tur sayısını 1'e indir: 24 katmanlık sıradan bir model. 3'e çıkar: Inkling. 8'e çıkar ve bellek sütununu izle. Sonra "uzağa bakan katman"ı 12 yap, yükün nasıl patladığını gör.

**İlgili turlar**

- **[Inkling 2 Mini turu](../yapay-zeka/harita/matris-animasyon.html#inkling):** bir kelime parçası modelin içinden adım adım geçiyor, kapılar ve uzmanlar dahil.
- **[3B mimari](../yapay-zeka/harita/mimari-3b.html):** modeli başka mimarilerle yan yana gez.

**Kaynaklar**

- Thinking Machines Lab (2026), [Introducing Inkling 2 Mini](https://thinkingmachines.ai/news/inkling-2-mini/)
- Thinking Machines Lab (2026), [Modelin kartı ve yapı dosyası](https://huggingface.co/thinkingmachines/Inkling-2-Mini). Katman düzeni ve puan tablosu buradan.
- Thinking Machines Lab (2026), [TML-d24-varloop-research](https://huggingface.co/thinkingmachines/TML-d24-varloop-research). Okuma sayısı seçilebilen araştırma sürümü. Tur tur sonuçlar buradan.
- Hugging Face, [Transformers içindeki Inkling 2 Mini kodu](https://github.com/huggingface/transformers/tree/main/src/transformers/models/inkling2_loop). Haritadaki sıra buradan doğrulandı.
- Maarten Grootendorst (2026), [A Visual Guide to Looped Transformers](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-looped-transformers). Kapıların ve turların çizimi için en iyi yer burası.

(Modelin sayıları yukarıdaki kaynaklardan. Uzman seçimi benzetimi ve bellek hesabı bu yazı için yapıldı; modelin kendisi çalıştırılmadı. Bellek hesabı yalnız çekirdeği sayıyor, giriş ve çıkış katmanları dahil değil.)
