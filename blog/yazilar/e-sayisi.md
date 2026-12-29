# e sayısı dil modellerinin içinde ne arıyor?

Pi'yi herkes duymuştur: çemberin sayısı. Onun daha az tanınan bir kardeşi var. Bankadaki faizde, şans oyunlarında ve bugün konuştuğun yapay zekânın içinde karşına çıkıyor. Adı kısacık: **e**, değeri yaklaşık **2,718.** Bu yazıda onu bankada yakalayıp dil modelinin içine kadar takip ediyoruz: orada ne iş yapıyor, **yerine 2 ya da 10 koysak ne olurdu** ve ne zaman başa bela oluyor?

?= e ≈ 2,718: çok sayıda küçük büyümenin vardığı sayı. Dil modeli puanları yüzdeye çevirirken onu kullanıyor, çünkü düzeltme hesabı **en sade** onunla çıkıyor.
?? 1 · Nereden çıkıyor?
? Bankada neden bir duvara çarpıyor? | Faiz sıklaştıkça her seferki **küçülüyor**, toplam 2,7183'ü geçemiyor. | yazilar/img/mini-e-banka.svg | !(1 + 1/n)ⁿ → 2,71828…
? Bankayla ilgisi olmayan yerde ne işi var? | Ortak yan: **çok sayıda küçük adımın** birikmesi. | yazilar/img/mini-e-sans.svg | !rastgele sayı oyunu ;; 1 milyon oyun → 2,7183
? Onu özel yapan ne? | Büyüme hızı, o anki büyüklüğüne **tam eşit.** | yazilar/img/mini-e-hiz.svg | !!2 yavaş · e tam · 3 hızlı
?? 2 · Dil modelinde ne arıyor?
? Dil modelinin neresinde saklanıyor? | Sıradaki kelimenin **yüzdesi** hesaplanırken. Eksi puanlar da artıya dönüyor. | yazilar/img/mini-e-softmax.svg | !puan 2, 1, 0 ;; e²=7,39  e¹=2,72  e⁰=1 ;; %66,5  %24,5  %9,0
? Neden 2 ya da 10 değil de e? | Onlar da olur. Taban değiştirmek **sıcaklığı** değiştirmekle aynı. | yazilar/img/mini-e-taban.svg | !10^puan = e^(2,30·puan)
? Peki e'yi seçmek ne kazandırıyor? | Düzeltme **sade** çıkıyor, fazladan çarpan taşınmıyor. | yazilar/img/mini-e-ogren.svg | !düzeltme = yüzde − istenen
? Modelin başka nerelerinde gizli? | Bu serinin neredeyse her yazısında. | yazilar/img/mini-e-saklan.svg | !sigmoid · tanh · GELU ;; softmax · hata · perplexity
?? 3 · Dikkat ve dene
? Ne zaman başa bela oluyor? | Üssü çok hızlı büyüdüğü için küçük sayı biçimi **taşıyor.** Çaresi tek çıkarma. | yazilar/img/mini-e-tasma.svg | !e¹¹ sığar · e¹² taşar ;; çare: en büyüğü çıkar
? Bu harfi kim koydu? | Bernoulli faiz sorusuyla yaklaştı, harfi **Euler** kullandı. | yazilar/img/mini-e-tarih.svg | !neden "e"? bilinmiyor
? Tabanı kendim nerede değiştiririm? | Tabanı kaydırdığın simülasyonda ve iki derste. | yazilar/img/mini-ders.svg | !!dene: taban 1,2 → 20

## Nereden çıkıyor?

### Bankada neden bir duvara çarpıyor?

**Görev.** Hayalî bir banka düşün. Yılda **%100** faiz veriyor. 1 lira yatırdın, yıl sonunda 2 liran oldu.

Banka faizi yılda bir değil de iki kez, yarımşar yarımşar işletse? Altı ay sonra 1,50 liran olur. İkinci altı ayda faiz artık 1,50'ye işler: 2,25 lira. Daha iyi, çünkü **faizin de faizi** oldu. O zaman daha sık işletelim:

![Yılda bir 2 lira, iki kez 2,25, her ay 2,61, her gün 2,7146, her saat 2,7181. Hepsi 2,7183 çizgisinin altında](yazilar/img/e-duvar.svg)

Para artıyor ama **sonsuza gitmiyor**, bir duvara yaklaşıyor. İki şey birbirini dengeliyor: faiz daha sık işliyor, ama her seferinde daha küçük bir faiz işliyor.

$$(1 + \frac{1}{n})^n → 2,71828…$$

Burada $n$, faizin yılda kaç kez işlediği. Büyüdükçe sonuç sağdaki sayıya yaklaşıyor.

**Tanım.** O duvarın adı $e$.

### Bankayla ilgisi olmayan yerde ne işi var?

Buraya kadar e bir banka sayısı gibi duruyor. Bankayı tamamen bırakıp iki oyun oynayalım.

**Birinci oyun: 1'i geç.** Bilgisayara 0 ile 1 arasında rastgele sayılar seçtirip toplattım. Toplam 1'i geçince dursun ve kaç sayı kullandığını yazsın. Bazen 2 yetiyor, bazen 3 ya da 4 gerekiyor. Ortalaması kaç?

| Kaç oyun? | Ortalama kaç sayı? |
|---|---|
| 10 | 3,3 |
| 100 | 2,79 |
| 1.000 | 2,717 |
| 1 milyon | **2,7183** |

**İkinci oyun: piyango.** Kazanma şansın 100'de 1 olan bir piyangoya 100 kez katıl. En az bir kez kazanacağını sanırsın. Oysa **hiç kazanamama** ihtimalin %37 kadar. Bilgisayara 20 bin kez oynattım: %36,7. Bu sayı da neredeyse tam olarak **1 bölü e.** Şans 1.000'de 1 olup 1.000 kez katılsan yine aynı.

Faizle, rastgele sayıyla, piyangoyla ne ilgisi var? Ortak yan şu: üçünde de **çok sayıda küçük adım** üst üste birikiyor. Öyle her yerde e'nin çıkması şaşırtıcı değil.

### Onu özel yapan ne?

Yapay zekâyı asıl ilgilendiren özelliği şu: **$e^{x}$'in büyüme hızı, o anki değerine eşit.**

2ˣ, $e^{x}$ ve 3ˣ'i aynı noktada, x = 1'de karşılaştıralım. Hız derken "x'i azıcık artırsam değer ne kadar artar?" sorusunu kastediyorum:

![2 üssü x'in değeri 2, hızı 1,39. e üssü x'in ikisi de 2,72. 3 üssü x'in değeri 3, hızı 3,30](yazilar/img/e-hizlar.svg)

2 kendinden yavaş, 3 kendinden hızlı büyüyor. Arada tam eşit olduğu tek bir sayı var, o da e.

Bunun kıymeti şu: hızını hesaplamak istediğinde yeni bir şey bulman gerekmiyor, **sayının kendisi cevap.** Bir dil modeli eğitilirken bu soru durmadan soruluyor.

## Dil modelinde ne arıyor?

### Dil modelinin neresinde saklanıyor?

**Görev.** "Bugün hava çok ___" cümlesini tamamlayan model, her kelimeye bir yüzde vermez. Önce **puan** üretir: güzel 2, sıcak 1, masa 0. Bu puanlar eksi de olabilir ve toplamları 100 etmez. Yüzdeye çevirmek için her puan e'nin üssüne konur, sonra toplama bölünür:

| Kelime | Puan | $e$ üssü puan | Yüzde |
|---|---|---|---|
| güzel | 2 | 7,39 | 7,39 / 11,11 = **%66,5** |
| sıcak | 1 | 2,72 | 2,72 / 11,11 = **%24,5** |
| masa | 0 | 1,00 | 1,00 / 11,11 = **%9,0** |
| **Toplam** |  | 11,11 | %100 |

**Formül.** Bu işlemin adı **softmax:**

$$yüzde_i = \frac{e^{puan_i}}{Σ_j e^{puan_j}}$$

Üsse koymanın üç kazancı var:

- **Eksi kalmıyor.** $e^{-3}$ bile 0,05, yani artı. Eksi yüzde olmaz.
- **Sıra bozulmuyor.** Puanı yüksek olanın yüzdesi de yüksek.
- **Fark katlanıyor.** Puan 1 artınca pay, yanındakine göre 2,72 **katına** çıkıyor.

[Attention yazısındaki](#/attention) "puanı paya çevirme" adımı da bu. Yani e, modelin yalnız sonunda değil, her attention hesabında da çalışıyor.

### Neden 2 ya da 10 değil de e?

**Deneme.** Dürüst cevap: **onlar da olurdu.** Aynı puanları üç ayrı tabanla yüzdeye çevirelim:

![Taban 2 ile yüzde 57, 29, 14. Taban e ile 67, 24, 9. Taban 10 ile 90, 9, 1](yazilar/img/e-tabanlar.svg)

Taban 2 olunca model **kararsız**, 10 olunca **çok emin.** Sıra hep aynı, yalnızca eminlik değişiyor.

Tanıdık geldi mi? ChatGPT gibi modellerde buna **sıcaklık** (temperature) deniyor. İkisi gerçekten aynı şey:

$$10^{puan} = e^{2,30·puan} ;; 2^{puan} = e^{0,69·puan}$$

Soldaki, sıcaklığı 1/2,30 = 0,43 yapmak demek; sağdaki 1/0,69 = 1,44. Yani taban ne olursa olsun, hepsi e'nin farklı sıcaklıktaki hâli. Demek ki e "daha doğru" yüzde vermiyor. O zaman neden herkes onu kullanıyor?

### Peki e'yi seçmek ne kazandırıyor?

**Görev.** Cevap yüzdede değil, **öğrenmede.** Doğru kelime "sıcak" çıkmış olsun. Model puanlarını düzeltecek: her puanı ne kadar oynatmalı?

e ile bu sorunun cevabı şaşırtıcı ölçüde sade:

$$düzeltme = yüzde − istenen$$

| Kelime | Yüzde | İstenen | Düzeltme | Puan ne olmalı? |
|---|---|---|---|---|
| güzel | 0,665 | 0 | +0,665 | düşür |
| sıcak | 0,245 | 1 | **−0,755** | yükselt |
| masa | 0,090 | 0 | +0,090 | azıcık düşür |

Tek bir çıkarma. Çünkü üsse koyma ile logaritma alma (hatanın ölçüsü) birbirini götürüyor ve e'nin hızı kendisine eşit olduğu için **geriye fazladan bir çarpan kalmıyor.** Taban 10 olsaydı her düzeltmenin önünde bir 2,30 taşırdık. Yanlış olmazdı, ama milyarlarca hesapta boşuna taşınan bir sayı olurdu.

Bu düzeltmeyi tekrarlayınca:

![Doğru kelimenin yüzdesi 10 turda 24'ten 94'e çıkıyor, öteki ikisi düşüyor](yazilar/img/e-ogrenme.svg)

10 turda "sıcak" %24'ten **%94'e** çıktı. LSTM ve attention yazılarındaki "pay eksi istenen" kuralı da buydu. O sadelik e'den geliyor.

> e sihirli olduğu için değil, hesabı en sade yaptığı için orada.

### Modelin başka nerelerinde gizli?

Bir kez tanıyınca her yerde görüyorsun:

| Nerede? | Nasıl? | Ne işe yarıyor? |
|---|---|---|
| **sigmoid** | $\frac{1}{1 + e^{-z}}$ | LSTM'in kapıları |
| **tanh** | $\frac{e^z − e^{-z}}{e^z + e^{-z}}$ | RNN'in hafızası |
| **GELU** | çan eğrisi, $e^{−z^2/2}$ | GPT-2'nin aktivasyonu |
| **attention** | softmax | puandan paya |
| **hata** (loss) | $−ln(doğrunun\ yüzdesi)$ | ne kadar şaşırdı? |
| **perplexity** | $e^{ortalama\ hata}$ | kaç seçenekte kaldı? |

(ln, e'nin tersi: "e'nin hangi üssü bu sayıyı verir?" Doğru kelimeye %50 veren modelin hatası ln 2 = 0,69, perplexity'si e^0,69 = 2. Yani iki seçenek arasında kalmış gibi.)

## Dikkat ve dene

### Ne zaman başa bela oluyor?

**Sorun.** e'nin gücü, çok hızlı büyümesi. Derdi de aynı. Dil modelleri yer kazanmak için sık sık **16 bitlik** sayılar kullanıyor; yaygın bir türünün (float16) taşıyabildiği en büyük sayı 65.504:

| Hesap | Sonuç | 16 bite sığar mı? |
|---|---|---|
| $e^{11}$ | 59.874 | evet |
| $e^{12}$ | 162.755 | **hayır,** "sonsuz" olur |

Puan 12'yi bulunca hesap **sonsuz bölü sonsuza** dönüyor ve sonuç anlamsızlaşıyor.

**Çare.** Güzel bir numara: bütün puanlardan **en büyüğünü çıkar.** Yüzdeler hiç değişmez, çünkü softmax yalnız puanların **farkına** bakıyor:

|  | 1. kelime | 2. kelime | 3. kelime | Durum |
|---|---|---|---|---|
| **Puanlar** | 14 | 13 | 12 | $e^{14}$ taşar |
| **En büyüğü çıkar** | 0 | −1 | −2 | üsleri 0 ile 1 arasında |
| **Yüzdeler** | %66,5 | %24,5 | %9,0 | yukarıdakinin aynısı |

Bu tek satırlık çıkarma, softmax'ın yaygın kütüphanelerdeki hâlinde kendiliğinden yapılıyor.

### Bu harfi kim koydu?

Jacob Bernoulli 1683'te faiz sorusuyla uğraşırken bu sayının 2 ile 3 arasında olduğunu gösterdi. Ona bir ad vermedi. "e" harfini Leonhard Euler kullandı; ilk kez 1731'de bir mektubunda. Kendi adının baş harfi olduğu söylenir, ama Euler bunu hiç yazmadı; **nedeni bilinmiyor.**

Bernoulli bankadaki bir soruyu kovalıyordu. Üç yüz yıl sonra aynı sayı, bir makinenin sıradaki kelimeden ne kadar emin olduğunu hesaplıyor.

Başlıktaki sorunun cevabı: e dil modellerinin içinde **puanları yüzdeye çeviriyor**, ve orada duruyor **çünkü** hatadan öğrenmeyi en sade hesaba indiren sayı o.

### Tabanı kendim nerede değiştiririm?

{{iframe ../blog/sim/index.html#esayisi 415}}

Tabanı 1,2'ye indir: model üç kelime arasında neredeyse kararsız. 20'ye çıkar: tek kelimeye kilitleniyor. Yanında, aynı sonucu veren sıcaklık değeri yazıyor. "Banka" düğmesiyle duvarı da sınayabilirsin.

**İlgili dersler**

- **[Softmax ve Sıcaklık dersi](../yapay-zeka/index.html#ders=softmax):** puanları ve sıcaklığı kaydır, yüzdelerin nasıl değiştiğini gör.
- **[Yapı Taşları](../yapay-zeka/index.html#ders=matematik):** üstel fonksiyonun ve logaritmanın türevi, alıştırmalarla.

**Kodla dene**

"1'i geç" oyununu kendin oyna. Bankayla hiç ilgisi yok, ama cevap yine e:

```
import random
oyun, sayac = 1000000, 0
for _ in range(oyun):
    toplam = 0
    while toplam <= 1:
        toplam += random.random()
        sayac += 1
print(sayac / oyun)      # 2,718 civarı
```

(Faiz, oyun, piyango ve yüzde sayıları bu yazı için hesaplandı. Tarih bilgisinin kaynağı: MacTutor Matematik Tarihi Arşivi, [The number e](https://mathshistory.st-andrews.ac.uk/HistTopics/e/).)
