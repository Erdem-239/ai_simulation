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
? Nasıl eğitildi? | Önce büyük kuruldu, sonra **küçültüldü.** | yazilar/img/mini-ink-ders.svg | !384 → 128 uzman ;; sonra büyüğünden ders
? Söylenenlerin hangisine güvenmeli? | Mimari ortada. Birincilikler **üreticinin kendi ölçümü.** | yazilar/img/mini-ink-iddia.svg | !mimari ✓ ;; birincilik: bekle
? Neyi bekleyebilirim, neyi bekleyemem? | Döngü bilgi eklemez, bildiğiyle **uğraştırır.** | yazilar/img/mini-dl-kazan.svg | !iyi iş çıkarma ✓ ;; ansiklopedi ✗
? Daha az yazıp daha çok dönen model nasıl denetlenir? | **Bilinmiyor.** İçeride dönen sayılar okunmuyor. | yazilar/img/mini-ink-izle.svg | !3 tur: belki sorun değil ;; 30 tur: ?
?? 4 · Elinin altında dursun
? Kimlik kartını okumak için hangi terimler yeter? | Kimlik kartının altı terimi: | yazilar/img/mini-terim.svg | !!MoE = her parça için birkaç uzmanı çalıştırmak ;; router = hangi uzman çağrılacak? ;; kayan pencere = yalnız son parçalara bakan attention ;; budama = eğitilmiş modelden parça atmak ;; damıtma = büyük modeli taklit ederek öğrenmek ;; niceleme = ağırlığı daha az bitle saklamak
? Kendi Inkling'imi nerede kurarım? | Giriş, çekirdek ve turu değiştirdiğin simülasyonda ve turda. | yazilar/img/mini-ders.svg | !!dene: tur 1 → 3 → 8

## Kimlik

### Modelin içi nasıl görünüyor?

Aşağıdan yukarı oku. Metin alttan giriyor, üstten sıradaki kelime çıkıyor. Giriş ve çıkış katmanları birer kez, mavi kutunun içi üç kez çalışıyor. Çizim, modelin yayımlanan yapı dosyasından ve açık kodundan çıkarıldı:

![Inkling 2 Mini mimarisi: metin 6 giriş katmanından geçiyor, ortadaki 12 katmanda üç kez dönüyor, 6 çıkış katmanından sonra sıradaki kelime çıkıyor. Yanlarda önceki turun notu, eski katmanların özeti ve MoE katmanının içi](yazilar/img/ink-mimari.svg)

Bütün kutuları bilmen gerekmiyor. Mavi kutudaki her katman iki iş yapıyor:

1. **Attention:** önceki kelimelere bakıyor.
2. **MoE:** 128 küçük uzmandan 8'ine danışıyor.

Turuncu kapılar, bu iki işin de önüne önceki okumanın (turun) notunu koyuyor. İlk turda not yok, ikinciden itibaren geliyor. Mavi **AttnRes** kutuları da eski katmanların ne bulduğunu hatırlatıyor.

| Kutu | Ne yapıyor? |
|---|---|
| **RMSNorm** | sayıların boyunu aynı düzeye getiriyor |
| **Kısa evrişim (4)** | son 4 parçayı birbirine karıştırıyor |
| **⊕** | bulunanı eldeki karta ekliyor |
| **Logit sınırı (30)** | son puanların aşırı büyümesini önlüyor |

### 24 katman nasıl 48 oluyor?

![6 giriş katmanı, üç turda da aynı olan 12 çekirdek katmanı, 6 çıkış katmanı](yazilar/img/ink-katman.svg)

**Hesap.** Saklanan katman ile yapılan geçiş aynı şey değil:

$$saklanan = 6 + 12 + 6 = 24 ;; geçiş = 6 + 12·3 + 6 = 48$$

**Ablasıyla karşılaştır.** Aynı ailede döngüsüz bir abla var: Inkling 2 Small. O da 48 katmanlı, ama **594 milyar** ağırlığı var. Mini'ninki 26,4 milyar. Aradaki farkın tek nedeni döngü değil elbette, ama fikri iyi anlatıyor: derinliği saklamadan **yaşamak.**

Bir kelime parçasının bu yolu nasıl geçtiğini izle. Üstte mimarinin neresinde olduğumuz, altta o an olan iş var:

{{video ../blog/yazilar/video/inkling-tur-kare.mp4 ../blog/yazilar/video/inkling-tur-kare.jpg 42 saniye, sessiz. Şekiller yayımlanan şemadan, tablolardaki sayılar örnek. Durdurup gezmek için: [Inkling 2 Mini turu](../yapay-zeka/harita/matris-animasyon.html#inkling)}}

### Modelin kimlik kartında ne yazıyor?

| Özellik | Değeri |
|---|---|
| **Ağırlık** | 26,4 milyar |
| **Bir parçada çalışan** | 3,4 milyar (üç turu sayınca 5,4 milyar) |
| **Bağlam penceresi** | 1 milyon kelime parçası |
| **Sıkıştırılmış boyu** | yaklaşık 20 GB |

İkinci satır, modelin aynı zamanda bir **uzman karışımı** (MoE) olmasından. Her katmanda 128 küçük uzman var, her kelime parçası için yalnız 8'i çağrılıyor.

Son satırı bölünce ağırlık başına 6 bit çıkıyor. 32 GB bellekli bir bilgisayara sığdığı söyleniyor.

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

### Nasıl eğitildi?

1. **Baştan döngülü.** Var olan bir modele sonradan döngü eklenmedi, ilk günden üç turla eğitildi.
2. **Budama.** Büyük hâlinde 384 uzman vardı, üçte ikisi atıldı, 128 kaldı.
3. **Ders.** Atılanların kaybını onarmak için küçük model, budanmamış büyüğün çıktılarını taklit ederek 1 trilyon parça üzerinde çalıştı. Buna **damıtma** (distillation) deniyor.
4. **Son rötuş.** Bildiğimiz ince ayar ve pekiştirmeli öğrenme.

Sıra ilginç: önce büyük öğren, sonra küçült. Baştan küçük eğitmek yerine bu yolu seçmelerinin nedeni, büyük modelin daha kolay öğrenmesi ve küçüğe iyi bir öğretmen olması.

### Söylenenlerin hangisine güvenmeli?

| Ne kadar güvenilir? | Hangi bilgi? |
|---|---|
| **Bakılabilir** | katman düzeni, uzman sayısı, ağırlıklar |
| **Dışarıdan ölçülen** | Artificial Analysis Index v5.0: Inkling 2 Mini 20,1, Qwen3.8-27B 20,1, Nemotron 3.5 Super VL 13,6. Yani bu sınavda tek birinci değil, berabere. |
| **Üreticinin ölçümü** | "100 milyar altı açık modellerde birkaç kodlama ve ajan testinde birinci" |
| **Bizim bilmediğimiz** | üç turun tek başına ne kadar kazandırdığı |

Son satır önemli. Mini'yi iyi yapan döngü mü, iyi veri mi, büyük öğretmeni mi? Bunu söylemek için **döngüsüz bir ikizini** aynı veriyle eğitip karşılaştırmak gerekir. Bağımsız ölçümler çoğalana kadar birinciliği "iddia" diye okumak doğru olur. Modelin kendi tablosunda bile Qwen3.8-27B'nin önde olduğu satırlar var. Benchmark'ın harness'a ne kadar bağlı olduğunu da [harness yazısında](#/harness) görmüştük.

### Neyi bekleyebilirim, neyi bekleyemem?

| Beklenti | Neden? |
|---|---|
| **Bekleyebilirsin** | boyuna göre iyi akıl yürütme, çok adımlı işlerde dayanıklılık, tek bir güçlü bilgisayarda çalışma |
| **Bekleyemezsin** | ansiklopedi. 26 milyar ağırlıklı bir model, 594 milyarlık ablasının bildiği kadar şeyi **saklayamaz.** Döngü bilgi eklemez, bildiğiyle daha uzun uğraştırır. |
| **Hız konusunda dikkat** | 24 katman saklıyor, ama 48 katmanlık iş yapıyor. Bellek küçük, hesap o kadar küçük değil. |

> Inkling 2 Mini'nin sorusu "ne kadar büyük?" değil, "eldekini kaç kez kullanabilirsin?"

Bilgi gerekiyorsa yanına RAG koyarsın. İkisi iyi anlaşan bir çift: bilgiyi belge getirir, model onunla uğraşır.

### Daha az yazıp daha çok dönen model nasıl denetlenir?

Reasoning modelleri düşüncesini yazıyor. Yazılan her zaman dürüst olmasa da, **bakılacak bir şey** var. Inkling 2 Mini işin bir kısmını içeride, okunmayan sayılarla yapıyor. Yanlış bir yola girdiğinde bunu dışarıdan görmek daha zor.

Laboratuvar bu kaygıyı kendisi de dile getirdi. Kendi testlerinde modelin gizlice başka bir iş yürütemediğini yazıyor. Üç tur için belki büyük bir sorun değil. Ama aynı yol 30 tura giderse, "model ne düşündü?" sorusunun cevabı olmayabilir.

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
- Hugging Face, [Transformers içindeki Inkling 2 Mini kodu](https://github.com/huggingface/transformers/tree/main/src/transformers/models/inkling2_loop). Haritadaki sıra buradan doğrulandı. Çizim düzeni Sebastian Raschka'nın mimari şemalarından esinlendi.
- Maarten Grootendorst (2026), [A Visual Guide to Looped Transformers](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-looped-transformers). Kapıların ve turların çizimi için en iyi yer burası.

(Modelin sayıları yukarıdaki kaynaklardan. Uzman seçimi benzetimi ve bellek hesabı bu yazı için yapıldı; modelin kendisi çalıştırılmadı. Bellek hesabı yalnız çekirdeği sayıyor, giriş ve çıkış katmanları dahil değil.)
