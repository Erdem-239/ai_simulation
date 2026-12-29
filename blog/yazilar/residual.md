# Residual: derin dil modellerinde uyarı neden sönmüyor?

Bir dilekçe masadan masaya dolaşıyor. Her memur onu silip kendi cümleleriyle baştan yazarsa, otuzuncu masada ne istediğin kalmaz. Oysa her memur yalnızca **altına bir not eklerse** dilekçen aynen durur. Derin ağlardaki **residual** bağlantı tam bu kural: silme, ekle. Ama kâğıt da zamanla dolup taşar; onu toparlayan ikinci parçanın adı **layer norm.** Bu yazıda ikisini ayrı ayrı söküp deniyoruz ve şaşırtıcı bir şey görüyoruz: tek başına ikisi de batıyor.

?= Residual gelen bilgiyi silmez, üstüne ekler: uyarı başa kadar gider. Layer norm eklene eklene büyüyen sayıları toparlar. **Çok derin ağda biri olmadan öteki yetmiyor.**
?? 1 · Neden gerekti?
? Katman ekledikçe ağ neden kötüleşti? | Fazla katman en azından **zarar vermemeliydi.** Ama eğitim hatası bile arttı. | yazilar/img/mini-re-kotu.svg | !20 katman > 56 katman ;; (ResNet makalesi, 2015)
? Silmek yerine eklemek neyi değiştirdi? | Katman bütün cevabı değil, yalnız **düzeltmeyi** öğreniyor. | yazilar/img/mini-re-ekle.svg | !çıktı = gelen + düzeltme
?? 2 · İçi nasıl çalışıyor?
? Örnek 1: uyarı on katmandan nasıl geçer? | Toplamadaki **1**, uyarıya kapanmayan bir yol açıyor. | yazilar/img/mini-re-bir.svg | !yaz: 0,5¹⁰ = 0,001 ;; ekle: 1,5¹⁰ = 58
? Ekleye ekleye taşmaz mı? | Taşar. 64 katmanda **186 milyar** kat. | yazilar/img/mini-re-tas.svg | !1,5⁶⁴ ≈ 186.000.000.000
? Layer norm neyi düzeltiyor? | Sayıları **aynı boya** getiriyor: ortalama 0, yayılım 1. | yazilar/img/mini-re-norm.svg | !2, 4, 9 → −1,02 · −0,34 · 1,36
?? 3 · Gerçekten işe yarıyor mu?
? Örnek 2: 64 katmanla rakam okuyabilir mi? | Tek başına ikisi de **%10**, yani rastgele. Birlikte **%100.** | yazilar/img/mini-re-dene.svg | !düz: %96 ;; ikisi birlikte: %100
? Uyarı ilk katmana gerçekten ulaşıyor mu? | Düz yığında ağırlıklar biraz küçükse uyarı **yok oluyor.** | yazilar/img/mini-re-uyari.svg | !düz: 0,00000000004 ;; ikisi birlikte: 19
? Toparlamayı nereye koymalı? | Yolun **üstüne değil yanına**, çünkü yolun kendisi açık kalmalı. | yazilar/img/mini-re-yer.svg | !64 katman: sonda %72, başta %100
?? 4 · Dil modellerinde nerede?
? Transformer'ın neresinde duruyor? | "Add & Norm" kutuları. Her katmanda **iki kez.** | yazilar/img/mini-re-tf.svg | !x + Attention(norm(x)) ;; x + FFN(norm(x))
? Bu fikir nereden geldi, nereye gitti? | LSTM zaman boyunca, residual katman boyunca **ekliyor.** | yazilar/img/mini-re-zincir.svg | !LSTM → Highway → ResNet → Transformer
?? 5 · Elinin altında dursun
? Konuşurken hangi terimler geçiyor? | En çok geçeni **skip connection**, residual'ın öteki adı. | yazilar/img/mini-terim.svg | !!residual = düzeltme · layer norm = aynı boya getirmek · pre-norm = önce toparla, sonra ekle
? Bunları kim buldu? | Birini okuyacaksan **ResNet (2015).** | yazilar/img/mini-calisma.svg | !He → Ba → Vaswani → Xiong
? Uyarıyı kendim nerede söndürürüm? | Katman sayısını ve ağırlıkları çevirdiğin simülasyonda. | yazilar/img/mini-ders.svg | !dene: 64 katman, ağırlık 0,7

## Neden gerekti?

### Katman ekledikçe ağ neden kötüleşti?

Beklenti basitti: daha çok katman, daha güçlü ağ. Mantık da bunu söylüyor. Elinde iyi çalışan 20 katmanlı bir ağ olsun, üstüne 36 katman daha koy. Yeni katmanlar **hiçbir şey yapmasa**, yani geleni aynen geçirse, sonuç en kötü ihtimalle eskisi kadar iyi olur.

2015'te Kaiming He ve arkadaşları tersini gösterdi: 56 katmanlı düz ağ, 20 katmanlıdan **daha kötüydü.** Üstelik yalnız yeni resimlerde değil, **eğitildiği** resimlerde de. Yani sorun ezberlemek değildi. Ağ, "geleni aynen geçir" gibi basit bir şeyi bile öğrenemiyordu.

**Neden zor?** Bir katman geleni ağırlıklarla çarpıp yeni sayılar üretiyor. Aynısını geri vermesi için ağırlıkların çok özel bir düzene oturması gerekiyor. Onlarca katmanın hepsinin birden bunu tutturması ise neredeyse imkânsız.

### Silmek yerine eklemek neyi değiştirdi?

**Tanım.** Residual bağlantı, katmanın girişini alıp çıkışına ekleyen kestirme bir yol:

![Üstte her memur dilekçeyi baştan yazıyor ve metin soluyor. Altta aynı dilekçe duruyor, her memur bir not ekliyor](yazilar/img/re-dilekce.svg)

$$düz:\ çıktı = F(x) ;; residual:\ çıktı = x + F(x)$$

Burada $x$ katmana gelen sayılar, $F(x)$ katmanın yaptığı hesap. Residual'da katman artık bütün cevabı kurmuyor, yalnızca **neyin değişmesi gerektiğini** buluyor. Adı da oradan geliyor: residual, "geriye kalan fark".

"Hiçbir şey yapma" demek de artık çok kolay: $F(x)$ sıfıra yakın olsun yeter, gelen aynen geçer. İşe yaramayan memur kâğıda dokunmadan yanındakine uzatıyor.

![Katmanın şeması: gelen x ikiye ayrılıyor, biri katmandan geçiyor, öteki kestirme yoldan artı işaretine gidiyor](yazilar/img/re-blok.svg)

## İçi nasıl çalışıyor?

### Örnek 1: uyarı on katmandan nasıl geçer?

Eğitimde hata en sonda bulunuyor, düzeltme uyarısı **sondan başa** yürüyor. [RNN](#/rnn) yazısında bu uyarının kelimeden kelimeye nasıl söndüğünü görmüştük. Burada aynı yolculuk **katmandan katmana.**

**Görev.** Her katmanın uyarıyı yarıya indirdiğini düşünelim ($F$'nin eğimi 0,5). Son katmana giren uyarı 1 olsun, üç katman geriye gidelim:

```
Baştan yaz      1 → 0,5 → 0,25 → 0,125
Üstüne ekle     1 → 1,5 → 2,25 → 3,375
```

Neden 1,5? Çünkü $x + F(x)$'in eğimi iki parçadan oluşuyor: $x$'ten gelen **1** ve katmandan gelen 0,5. İşin sırrı o 1'de. Üç katmanı açınca:

$$(1 + 0,5)^3 = 1 + 1,5 + 0,75 + 0,125$$

En baştaki **1**, hiçbir katmana uğramadan dosdoğru gelen yol. Katmanların eğimi sıfıra bile düşse o 1 yerinde duruyor. Yani uyarı, **kestirme yoldan** başa her zaman ulaşıyor.

On katmanda fark uçuruma dönüyor: baştan yazınca **0,001**, ekleyince **58.**

### Ekleye ekleye taşmaz mı?

Taşar, hem de fena. Örnek 1'i ilerletelim:

![Katman sayısına göre uyarı: baştan yazınca aşağı, üstüne ekleyince yukarı fırlıyor. 64 katmanda biri sıfıra, öteki 186 milyara gidiyor](yazilar/img/re-makas.svg)

| Katman | Baştan yaz (0,5 ile çarp) | Üstüne ekle (1,5 ile çarp) |
|---|---|---|
| 3 | 0,125 | 3,4 |
| 10 | 0,001 | 58 |
| 20 | milyonda 1 | 3.325 |
| 64 | **sıfır sayılır** | **186 milyar** |

Biri sönüyor, öteki patlıyor. Üstelik yalnız geri dönen uyarı değil, **ileri giden sayılar** da böyle büyüyor, çünkü her katman bir şeyler ekliyor, kimse çıkarmıyor. Dilekçenin altı notlarla doldu, asıl isteğin arasında kayboldu.

Demek ki residual tek başına yarım çözüm. Yanına toparlayan biri lazım.

### Layer norm neyi düzeltiyor?

**Tanım.** Layer norm, bir kelimenin o katmandaki sayılarını alıp **aynı boya** getiriyor: ortalamalarını 0, yayılımlarını 1 yapıyor.

$$norm(x) = \frac{x − ortalama}{yayılım}$$

**Elle hesap.** Sayılar 2, 4, 9 olsun:

```
ortalama   (2 + 4 + 9) / 3                =  5
yayılım    √((9 + 1 + 16) / 3)            =  2,94
sonuç      −3/2,94   −1/2,94   4/2,94     =  −1,02   −0,34   1,36
```

Aynı sayılar yüz kat büyüse, 200, 400, 900 olsa? Sonuç **yine −1,02 · −0,34 · 1,36.** Kim ne kadar taşırsa taşırsın, sonraki katman hep aynı boyda sayılar görüyor. Kimin kimden büyük olduğu bilgisi ise duruyor.

Gerçek katmanda bunun ardından iki öğrenilen ayar daha geliyor (kazanç ve kayma). Ağ isterse sayıları yeniden büyütebiliyor, ama bunu **kendisi seçerek** yapıyor.

## Gerçekten işe yarıyor mu?

### Örnek 2: 64 katmanla rakam okuyabilir mi?

**Deney.** İki parçayı ayrı ayrı söküp takalım.

- **Ağa verdiğim:** elle yazılmış 1.400 rakam. Her biri 8×8'lik küçük, gri bir resim, yani 64 sayı
- **Ondan istediğim:** resimdeki rakamı söylemesi, 0'dan 9'a
- **Başarı ölçüsü:** **eğitildiği** resimlerin yüzde kaçını doğru okuduğu. On rakam olduğu için rastgele söyleyen **%10** tutturur

Neden yeni resimlere değil de eğitildiklerine bakıyorum? Çünkü soru "ezberledi mi?" değil, "bu kadar derin bir ağ **öğrenebiliyor mu?**"

Dört ağ kurdum. Katmanlar, ağırlıklar ve eğitim (1.500 tur) hep aynı, yalnızca bu iki parça değişiyor. Üçer farklı başlangıcın ortalaması:

![64 katmanda düz ağ yüzde 96, yalnız layer norm yüzde 10, yalnız residual yüzde 10, ikisi birlikte yüzde 100](yazilar/img/re-dene.svg)

| Katman | Düz | Yalnız layer norm | Yalnız residual | İkisi birlikte |
|---|---|---|---|---|
| 8 | %100 | %100 | %100 | %100 |
| 16 | %100 | %100 | %100 | %100 |
| 32 | %98 | %91 | %37 | **%100** |
| 64 | %96 | %10 | %10 | **%100** |

- **Yalnız residual:** Örnek 1'deki patlama gerçek oldu. 32 katmanda dağılmaya başlıyor, 64'te rastgele seçimden farkı yok.
- **Yalnız layer norm:** sayılar aynı boyda, ama her katman geleni silip yeniden yazıyor. 64 katmanda o da öğrenemiyor.
- **İkisi birlikte:** 64'te de, denediğim en derin ağ olan 100 katmanda da **%100.**

**Şaşırtıcı olan:** en kötüsü düz ağ değil, **yarım çözümler.** Düz ağ 64 katmanda hâlâ ayakta. Ama 100 katmanda o da dağılıyor: üç başlangıçta %11, %73 ve %94, yani işi şansa kalıyor.

### Uyarı ilk katmana gerçekten ulaşıyor mu?

**Ölçüm.** Bu sefer eğitim yok. 64 katmanlı ağları kurup bir kez hata hesaplattım ve şuna baktım: son katmandaki uyarı **1** ise ilk katmana ne kadarı ulaşıyor? Bir de başlangıç ağırlıklarını %30 küçültüp tekrarladım. Onar başlangıcın ortası:

| 64 katman | Olağan başlangıç | Ağırlıklar %30 küçük |
|---|---|---|
| Düz | 0,2 | **0,00000000004** |
| Yalnız residual | 99 trilyon | 8 milyar |
| İkisi birlikte | 28 | 19 |

Düz ağın uyarısı **ayara çok bağlı.** Olağan başlangıç, sönmesin diye özenle seçilmiş bir boy. Biraz şaşınca uyarı yok oluyor, çünkü fark 64 kez üst üste çarpılıyor. İkisi birlikteyken ise 28 olmuş, 19 olmuş, pek fark etmiyor.

Başlıktaki sorunun cevabı bu: uyarı sönmüyor, **çünkü** residual ona hiçbir katmana uğramayan bir yol bırakıyor, layer norm da o yolda biriken sayıları dizginliyor.

**Dürüst olalım:** hikâyenin tamamı uyarı değil. "Yalnız layer norm"da uyarı ilk katmana rahatça ulaşıyordu (0,8), ağ yine öğrenemedi. ResNet makalesi de derin düz ağların zorluğunun sönen uyarıdan kaynaklanmasını **olası görmüyor**, çünkü kendi ağlarında uyarının sağlıklı olduğunu ölçmüş. Uyarının ulaşması şart, ama tek başına yetmiyor.

### Toparlamayı nereye koymalı?

İki yer var:

![Solda layer norm toplamadan sonra, ana yolun üstünde. Sağda katmanın girişinde, ana yol boş](yazilar/img/re-yer.svg)

$$post-norm:\ norm(x + F(x)) ;; pre-norm:\ x + F(norm(x))$$

**Post-norm** önce ekleyip sonra toparlıyor. "Attention Is All You Need" makalesi böyle yazmış. **Pre-norm** önce toparlayıp katmana veriyor, ana yola hiç dokunmuyor.

**Deney.** Örnek 2'yle aynı görev, tek fark toparlamanın yeri:

| Katman | Post-norm | Pre-norm |
|---|---|---|
| 16 | %100 | %100 |
| 32 | %99 | %100 |
| 64 | **%72** | **%100** |

Çünkü post-norm kestirme yolun **tam üstüne** oturuyor: dosdoğru gelen o "1" her katmanda bir kez daha ölçekleniyor. 6 katmanlı ilk Transformer'da bu fark etmiyordu. Katman sayısı artınca alan pre-norm'a geçti, GPT-2'den (2019) beri büyük modellerin çoğu böyle kuruluyor.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Çok derin ağlar eğitilebilir | Tek başına residual taşar, norm da gerekir |
| Residual'ın öğrenilen ağırlığı yok, bedava sayılır | Giriş ile çıkışın boyu aynı olmak zorunda |
| Başlangıç ayarına daha az bağımlı | Derinlik her işte daha iyi sonuç demek değil |

## Dil modellerinde nerede?

### Transformer'ın neresinde duruyor?

Makaledeki ünlü çizimde her kutunun üstünde küçük bir **"Add & Norm"** yazar. "Add" residual, "Norm" layer norm:

![Transformer katmanı: ana yol aşağıdan yukarı kesintisiz gidiyor. Attention ve FFN yan yoldan iki kez not ekliyor](yazilar/img/re-transformer.svg)

Her katmanda iki ekleme var. [Attention](#/attention) öteki kelimelerden topladığını ekliyor, **FFN** (her kelimeyi tek başına işleyen küçük ağ) kendi bulduğunu ekliyor. İkisi de kelimenin sayılarını silmiyor.

Gerçek boyutlarda adım adım izle. Üstte mimarinin neresinde olduğumuz, altta o an yapılan hesap var:

{{video ../blog/yazilar/video/residual-tur-kare.mp4 ../blog/yazilar/video/residual-tur-kare.jpg 39 saniye, sessiz. Boyutlar GPT-2'nin, ağırlıklar örnek; sondaki sonuç Örnek 2'den. Durdurup gezmek için: [GPT-2 turu](../yapay-zeka/harita/matris-animasyon.html)}}

Bu yüzden Transformer'ı şöyle de okuyabilirsin: her kelimenin **bir satırı** var, katmanlar sırayla o satıra not düşüyor. Kelimenin [embedding](#/embedding)'i en başta yazılan ilk not. Kaynaklarda bu ana yola **residual stream** deniyor.

Boyların hep aynı kalması da buradan geliyor. Toplayabilmek için $x$ ile $F(x)$ aynı uzunlukta olmalı; ilk Transformer'da bu yüzden her şey **512** sayı.

### Bu fikir nereden geldi, nereye gitti?

![LSTM 1997 zaman boyunca ekliyor, Highway 2015 kapılı kestirme, ResNet 2015 kapısız toplama, Transformer 2017 norm ile birlikte](yazilar/img/re-zincir.svg)

[LSTM](#/lstm) aynı numarayı 1997'de **zaman boyunca** yapmıştı: defteri silip baştan yazmak yerine üstüne ekle. 2015'te Highway Networks bunu katmanlara taşıdı, ama LSTM gibi kapılarla. Aynı yıl ResNet kapıları da attı, geriye sade bir artı işareti kaldı ve **152 katmanlı** bir ağ eğitildi. 2017'de Transformer onu layer norm'la yan yana, her katmana iki kez koydu.

Bugün Llama gibi modellerde toparlama daha da sade: **RMSNorm** ortalamayı çıkarmıyor, yalnızca yayılıma bölüyor. Residual ise 2015'teki hâliyle duruyor.

"Attention Is All You Need"e giden yolun parçaları böylece tamamlanıyor: okuyan ve yazan iki yarı, kelimeleri birbirine baktıran attention, sırayı söyleyen konum ve hepsini üst üste dizebilmeyi sağlayan bu küçük artı işareti.

## Elinin altında dursun

### Konuşurken hangi terimler geçiyor?

| Formül | Ne söylüyor? |
|---|---|
| $çıktı = x + F(x)$ | silme, üstüne ekle |
| $eğim = 1 + F'(x)$ | uyarıya hep açık bir yol |
| $norm(x) = \frac{x − ortalama}{yayılım}$ | sayıları aynı boya getir |
| $x + F(norm(x))$ | bugünkü katman (pre-norm) |

| Terim | Anlamı |
|---|---|
| **Residual** | katmanın eklediği fark, düzeltme |
| **Skip connection** | girişi çıkışa taşıyan kestirme yol; residual bağlantının öteki adı |
| **Layer norm** | bir kelimenin sayılarını ortalama 0, yayılım 1 yapmak |
| **Batch norm** | aynı işi örnekler arasında yapmak; ResNet bunu kullanıyordu |
| **RMSNorm** | ortalamayı çıkarmadan yalnız ölçeklemek |
| **Post-norm / pre-norm** | toparlamayı eklemeden sonra / katmandan önce yapmak |
| **Residual stream** | bütün katmanların not eklediği ana yol |
| **Degradation** | katman ekledikçe eğitimin bile kötüleşmesi |

### Bunları kim buldu?

- **Srivastava, Greff, Schmidhuber (2015)**, [Highway Networks](https://arxiv.org/abs/1505.00387). Katmanlar arasına LSTM gibi kapılı kestirme yollar koydu.
- **He ve arkadaşları (2015)**, [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385). ResNet. Kapısız toplama, 152 katman; ağların birleşimi ImageNet'te **%3,57** hata yaptı.
- **Ba, Kiros, Hinton (2016)**, [Layer Normalization](https://arxiv.org/abs/1607.06450). Toparlamayı örnekler arasında değil, tek örneğin içinde yaptı; böylece RNN'lerde de kullanılabildi.
- **Vaswani ve arkadaşları (2017)**, [Attention Is All You Need](https://arxiv.org/abs/1706.03762). İkisini her alt katmanda birleştirdi.
- **Zhang, Sennrich (2019)**, [Root Mean Square Layer Normalization](https://arxiv.org/abs/1910.07467). Ortalamayı çıkarmadan da olduğunu gösterdi.
- **Xiong ve arkadaşları (2020)**, [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745). Pre-norm'un neden daha rahat eğitildiğini açıkladı.

Birini okuyacaksan **ResNet**, çünkü ilk sayfasındaki "56 katman 20'den kötü" grafiği bütün sorunu tek bakışta anlatıyor.

### Uyarıyı kendim nerede söndürürüm?

{{iframe ../blog/sim/index.html#residual 610}}

Hesap tarayıcında, rastgele kurulan gerçek katmanlarla yapılıyor. "Baştan yaz"da katmanı 64'e çek, uyarının nasıl söndüğünü gör. Ağırlıkların boyunu 1,6 yap, bu sefer taşsın. Sonra "Ekle ve ölçekle"ye geç ve aynı iki kaydırıcıyla uyarıyı bozmaya çalış.

**İlgili dersler**

- **[Transformer dersi](../yapay-zeka/index.html#ders=transformer):** residual, layer norm ve FFN'i tek katmanda birleştir, residual'ı söküp uyarıyı karşılaştır.
- **[Transformer 3B mimari](../yapay-zeka/harita/tf-3b.html):** ana yolu ve üstüne eklenen kutuları gez.

**Kodla dene**

Üç kurulumda uyarının ilk katmana ne kadar ulaştığını ölç. `boy` değerini 0.7'den 1.0'a çıkar:

```
import numpy as np
rng = np.random.default_rng(0)
L, W, boy = 64, 32, 0.7
agirlik = rng.normal(size=(L, W, W)) * boy * np.sqrt(2 / W)
def norm(h):
    return (h - h.mean()) / h.std()
def ilk_katmana(kural):
    h, acik, olcek = rng.normal(size=W), [], []
    for w in agirlik:
        u = norm(h) if kural == "ikisi" else h
        olcek.append(h.std() if kural == "ikisi" else 1)
        z = w @ u
        acik.append(z > 0)
        f = np.maximum(z, 0)
        h = f if kural == "duz" else h + f
    uyari = np.ones(W)
    for w, a, s in zip(agirlik[::-1], acik[::-1], olcek[::-1]):
        geri = w.T @ (uyari * a) / s
        uyari = geri if kural == "duz" else uyari + geri
    return np.sqrt((uyari * uyari).mean())
for kural in ("duz", "residual", "ikisi"):
    print(kural, ilk_katmana(kural))
```

(Kodda layer norm'un geri yolunu kısalttım, yalnız ölçeği hesaba katıyor; sayılar yazıdakinden biraz farklı çıkar, tablo aynı kalır. Deneydeki ağ küçük, 32 nöron genişliğinde ve her blokta tek katman var. Gerçek ResNet blokları iki üç katmanlı ve batch norm'lu olduğu için sayılar oraya birebir taşınmaz. Bu kolay görevde derinliğin faydası da yok: yeni resimlerde 2 katman %98,5, 100 katman %91 doğru okudu. Ölçtüğüm şey derin ağın daha akıllı olması değil, eğitilebilir kalması. Makalelerin ilgili bölümlerine baktım, hepsini baştan sona okumadım.)
