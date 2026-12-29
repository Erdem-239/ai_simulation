# Dil modellerine 7+5= yazınca ne olur?

Bir dil modeline `7+5=` yazınca `12` cevabı geliyor. İçeride bir hesap makinesi yok. Model tek bir iş yapıyor: **sıradaki karakteri tahmin etmek.** Bu yazıda çok küçük bir GPT'nin içinden bakıyoruz: cevap nasıl çıkıyor, model toplamayı **öğreniyor mu, ezberliyor mu** ve bu soru büyük modellerde nereye varıyor?

?= Model hesap yapmıyor, her turda **sıradaki en olası karakteri** seçiyor. Yeni bir toplamı bilip bilmemesi, rakamlara **isim gibi mi, miktar gibi mi** baktığına bağlı.
?? 1 · Ne oluyor?
? İçeride bir hesap makinesi var mı? | Yok. **Tahmin** var: "böyle bir yazı nasıl sürerdi?" | yazilar/img/kapak-7-arti-5.svg | !kural uygulamaz ;; olasılık hesaplar
? Cevap tek seferde mi çıkıyor? | Hayır. Her karakter **ayrı bir tur.** Seçilen, yazının sonuna eklenip baştan başlanıyor. | yazilar/img/mini-par-sira.svg | !7+5= → 1 ;; 7+5=1 → 2 ;; 7+5=12 → bitti
?? 2 · Nasıl çalışıyor?
? Bir turun içinde ne oluyor? | Karakterler sayıya çevriliyor, `=` geriye bakıyor, 40 karaktere **puan** veriliyor. | yazilar/img/mini-att-nasil.svg | !dikkat: 7'ye %52 · 5'e %43
? Örnek: puan nasıl yüzdeye dönüyor? | Küçük puan farkı, **büyük yüzde farkına** dönüşüyor. | yazilar/img/mini-e-softmax.svg | !puan 6, 1, 0 ;; → %99,1 · %0,7 · %0,2
?? 3 · Ne öğrendi?
? Öğrendi mi, ezberledi mi? | Başlangıca göre değişiyor. Eğitimde **tam puan almak yetmiyor.** | yazilar/img/mini-dus-oy.svg | !hiç görmediği 20 toplamda ;; 2 ile 20 arası doğru
? Kuralı kapmak neye bağlı? | Rakama nasıl baktığına, **çünkü** isim gibi gören ağ 7'nin 8'e yakın olduğunu bilmiyor. | yazilar/img/mini-qkv-is.svg | !80 toplam gördü, yenisini sordum ;; isim: %0 · miktar: %92
?? 4 · Büyüyünce ne oluyor?
? Büyük modeller toplamayı biliyor mu? | Kısa sayılarda evet, uzadıkça **düşüyor.** | yazilar/img/mini-dus-hata.svg | !GPT-3: 2 basamak %100 ;; 5 basamak %9,3
? Sonra ne geldi ve nelere yol açtı? | Ara adımı yazdırmak ve **gerçek hesap makinesini** çağırtmak. | yazilar/img/mini-har-dongu.svg | !GPT-3 → scratchpad → Toolformer
?? 5 · Elinin altında dursun
? Hangi formül ve terimler yeter? | Bir formül, altı terim: | yazilar/img/mini-terim.svg | !!yüzde = e üssü puan / hepsinin toplamı ;; token = modelin bir seferde yazdığı parça ;; autoregressive = kendi yazdığını okuyup sürdüren ;; genelleme = görmediğini de bilmek ;; ezber (overfitting) = yalnız gördüğünü bilmek ;; softmax = puanı yüzdeye çeviren işlem
? Bu soruyu hangi makaleler sordu? | Önce **GPT-3'ün** 3.9.1 bölümü, **çünkü** toplama sınavı orada. | yazilar/img/mini-calisma.svg | !GPT-3 2020 → Toolformer 2023
? Bunu kendim nerede denerim? | Ağı burada eğitip görmediği toplamları sorabilirsin. | yazilar/img/mini-ders.svg | !dene: isim ↔ miktar

## Ne oluyor?

### İçeride bir hesap makinesi var mı?

**Tanım.** Dil modeli, bir yazının **nasıl süreceğini** tahmin eden programdır. `7+5=` onun için bir işlem değil, yarım kalmış bir yazı.

|  | Hesap makinesi | Dil modeli |
|---|---|---|
| **Ne yapıyor?** | toplama kuralını uyguluyor | sıradaki karakterin olasılığını hesaplıyor |
| **Kuralı kim yazdı?** | bir mühendis | kimse; örneklerden çıkardı |
| **Yanılır mı?** | hayır | evet, üstelik kendinden emin görünerek |
| **Yalnız toplama mı?** | evet | yazılabilen her şey |

Bunu görebilmek için çok küçük bir GPT kurdum. Bugünün modellerinde ağırlık sayısı milyarlarla ölçülüyor, burada 3.576; ama iskelet aynı.

### Cevap tek seferde mi çıkıyor?

**Tanım.** Model `12` diye bir bütün üretmiyor. Üç ayrı tur atıyor ve her turda yalnızca bir karakter seçiyor:

| Tur | Modelin gördüğü | En olası karakter | Yüzdesi |
|---|---|---|---|
| 1 | `7+5=` | **1** | %99,99 |
| 2 | `7+5=1` | **2** | %99,1 |
| 3 | `7+5=12` | **.** yani "bitti" |  |

Seçtiği her karakteri yazının sonuna ekleyip baştan başlıyor. Uzun cevaplar da böyle, parça parça yazılıyor.

## Nasıl çalışıyor?

### Bir turun içinde ne oluyor?

**Model.** Çok küçük bir GPT:

| Özellik | Değeri |
|---|---|
| Tanıdığı karakter | 40 |
| Bir seferde baktığı | son 10 karakter |
| Ağırlık | 3.576 |
| Bir karakterin kartı | 16 sayı |

**1. Karakter sayıya dönüşüyor.** Her karakterin 16 sayılık bir kartı var. Buna, kaçıncı sırada olduğunu söyleyen ikinci bir kart ekleniyor.

**2. Son karakter geriye bakıyor.** `=` işareti "cevap için kime bakmalıyım?" diye soruyor. Buna **dikkat** (attention) deniyor:

![Eğitim bittikten sonra eşittir işaretinin dikkati: 7'ye yüzde 52, 5'e yüzde 43](yazilar/img/dikkat-7-arti-5.svg)

Eğitim bittiğinde `=` işareti dikkatinin %52'sini 7'ye, %43'ünü 5'e veriyor. Bunu ona kimse söylemedi. Başlangıçta dikkati dağınıktı; doğru yere bakmak hatayı azalttığı için oraya bakmayı öğrendi.

**3. Puan veriyor.** Toplanan bilgi işleniyor ve 40 karakterin her birine bir puan veriliyor. Puanı en yüksek olan yazılıyor.

### Örnek: puan nasıl yüzdeye dönüyor?

**Formül.** Puanı yüzdeye çeviren işlemin adı softmax:

$$yüzde_i = \frac{e^{puan_i}}{Σ_j e^{puan_j}}$$

Burada $i$ bir karakter, alttaki toplam ise bütün karakterler. $e$ yaklaşık 2,718.

**Hesap.** Üç karakterle gidelim. Puanları göstermek için ben uydurdum:

| Karakter | Puan | $e$ üssü puan | Yüzde |
|---|---|---|---|
| **1** | 6 | 403,43 | 403,43 / 407,15 = **%99,1** |
| 2 | 1 | 2,72 | 2,72 / 407,15 = %0,7 |
| . | 0 | 1,00 | 1,00 / 407,15 = %0,2 |

Puanlar arasında 5 fark vardı, yüzdeler arasında uçurum oluştu, çünkü $e$'nin üssü çok hızlı büyüyor. Modelin %99,99 gibi "çok emin" görünmesi bundan.

> Yüksek yüzde "doğru" demek değil, "eğitimde gördüklerime göre en olası" demek.

## Ne öğrendi?

### Öğrendi mi, ezberledi mi?

**Deney.** 100 toplamın 20'sini eğitim dışında tuttum. Minik GPT'yi 12 farklı başlangıçla 800 epoch eğiten ayrı bir Python ölçümü, bu 20 toplamda şu sonuçları verdi:

| Hangi başlangıçlar? | Doğru sayısı (20 üzerinden) | Ortalama | Medyan |
|---|---|---|---|
| 12 başlangıcın tümü | 2 ile 20 arası | 10,3 | 10 |
| Eğitimi 80/80 bitiren 9'u | yine 2 ile 20 arası | 11,9 | 14 |

Kalan 3 başlangıç, eğitimdeki 80 toplamda bile 51–53 doğruda kaldı. Tarayıcıda yeniden eğittiğinde farklı bir sonuç görebilirsin.

**Ne anlıyoruz?** Eğitimde tam puan almak yetmiyor: bazı başlangıçlar yeni soruların hepsini çözdü, bazıları yalnızca birkaçını bildi. Bu ölçüm, modelin toplama kuralını her seferinde öğrendiğini söylemek için yetersiz.

### Kuralı kapmak neye bağlı?

**Soru.** Aynı eğitimle bir başlangıç 20'de 20, öteki 20'de 2 yapıyorsa, farkı yaratan ne? Bunu ayırmak için daha da küçük iki ağ kurdum. İkisi de aynı toplamları görüyor, tek fark **rakama nasıl baktıkları:**

| Ağ | 7 onun için ne? | 8'e yakın mı? |
|---|---|---|
| **İsim gibi gören** | on ayrı düğmeden biri, tıpkı "Ali" gibi | bilmiyor; 7 ile 8, 7 ile 1 kadar yabancı |
| **Miktar gibi gören** | bir büyüklük, 0 ile 1 arasında bir sayı | evet, hemen yanında |

**Deney.** 100 toplamın bir kısmını gösterdim, **kalanını** sordum:

![İsim gibi gören ağ görmediği toplamlarda hep yüzde 0. Miktar gibi gören 20 toplamla yüzde 19, 40 ile 41, 60 ile 79, 80 ile 92](yazilar/img/yedi-bakis.svg)

Gösterilen toplamlarda ikisi de **%100.** Yani dışarıdan bakınca ikisi de "öğrendi". Ama ilk ağ yalnızca bir **liste ezberledi:** 80 toplam gördükten sonra bile yenilerini bilemedi. İkincisi sayıların sırasını bildiği için aradaki boşlukları doldurabildi.

**Minik GPT hangisi?** İkisinin ortası. Rakamları isim gibi alıyor, ama her birinin 16 sayılık kartını **kendisi** öğreniyor. Kartları büyüklük sırasına dizmeyi başarırsa miktar gibi görmeye başlar. Başlangıçlar arasındaki fark bundan geliyor olabilir; bunu ölçmedim, yalnızca tahmin ediyorum.

## Büyüyünce ne oluyor?

### Büyük modeller toplamayı biliyor mu?

**Ölçüm.** OpenAI 2020'de 175 milyar ağırlıklı GPT-3'e toplama sordu. Önce birkaç çözülmüş örnek gösterdiler, sonra yenisini sordular:

| Toplama | Doğru cevap |
|---|---|
| 2 basamaklı | **%100** |
| 3 basamaklı | %80,4 |
| 4 basamaklı | %25,5 |
| 5 basamaklı | **%9,3** |

**Ezber mi?** Araştırmacılar bunu da kontrol etti: sordukları 2.000 üç basamaklı toplamdan yalnızca **17'si** eğitim metninde geçiyordu. Yanlışlara bakınca da modelin sık sık **eldeyi unuttuğunu** gördüler. Yani liste ezberlemiyor, bir şeyler hesaplamaya çalışıyor, ama uzun sayıda ipin ucunu kaçırıyor.

**Neden uzadıkça zorlaşıyor?** Sen 4.827 + 3.695'i kâğıtta basamak basamak, eldeleri yazarak toplarsın. Modelden ise cevabı **hemen** yazması isteniyor; bütün eldeleri tek nefeste, içinde tutması gerekiyor.

| Dil modeliyle hesabın artıları | Eksileri |
|---|---|
| Soruyu düz yazıyla anlayabilir | Uzun sayılarda yanılır |
| Kısa hesapları doğrudan bilir | Yanıldığında bunu belli etmez |
| Hangi hesabın gerektiğini seçebilir | Aynı iş için hesap makinesi çok daha ucuz |

### Sonra ne geldi ve nelere yol açtı?

![GPT-3 2020, Scratchpad 2021, Toolformer 2023, Reasoning 2025. Aralarında her birinin bıraktığı dert yazıyor](yazilar/img/yedi-zincir.svg)

| Fikir | Hangi derde? | Nasıl? |
|---|---|---|
| **Scratchpad** (2021) | tek nefese sığmayan hesap | modele ara adımlarını yazdırmak |
| **Toolformer** (2023) | adımda yanılmak | modele hesap makinesini **çağırmayı** öğretmek |
| **Reasoning modelleri** | uzun, çok adımlı sorular | cevaptan önce uzun uzun düşünmeyi ödüllendirmek |

İkinci yol bugün çok yaygın: iyi kurulmuş bir asistana uzun bir çarpma sorunca sayıyı tahmin etmez, küçük bir program yazıp **çalıştırılmasını ister.** Ara adımların gücünü [Reasoning yazısında](#/reasoning), araç çağırmayı [Harness yazısında](#/harness) ayrıntısıyla açıyorum.

Başlıktaki sorunun cevabı: dil modeline `7+5=` yazınca hesap yapılmaz, **sıradaki en olası karakter** seçilir. Cevap çoğu zaman doğrudur, **çünkü** doğru cevap aynı zamanda en olası devamdır. İkisinin ayrıldığı yerde model yanılır ve bunu fark etmez.

## Elinin altında dursun

### Hangi formül ve terimler yeter?

| Formül | Ne söylüyor? |
|---|---|
| $yüzde_i = \frac{e^{puan_i}}{Σ_j e^{puan_j}}$ | puandan yüzdeye (softmax) |
| $yazı ← yazı + en\ olası\ karakter$ | bir turun sonu; sonra baştan |

| Terim | Anlamı |
|---|---|
| **Token** | modelin bir seferde yazdığı parça; burada tek karakter, büyük modellerde çoğunlukla kelime parçası |
| **Autoregressive** | kendi yazdığını okuyup sürdüren model |
| **Softmax** | puanları, toplamı 1 olan paylara çeviren işlem |
| **Genelleme** (generalization) | eğitimde görmediği soruyu da bilmek |
| **Ezberleme** (overfitting) | yalnız gördüğünü bilmek |
| **Few-shot** | soruyu sormadan önce birkaç çözülmüş örnek göstermek |

### Bu soruyu hangi makaleler sordu?

- **Brown ve arkadaşları (2020)**, [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165). GPT-3. Yukarıdaki toplama tablosu bu makalenin 3.9.1 bölümünden.
- **Nye ve arkadaşları (2021)**, [Show Your Work: Scratchpads](https://arxiv.org/abs/2112.00114). Ara adımları yazdırınca uzun hesapların kolaylaştığını gösterdi.
- **Power ve arkadaşları (2022)**, [Grokking](https://arxiv.org/abs/2201.02177). Küçük bir ağın önce ezberleyip çok sonra kuralı kaptığını gösterdi.
- **Nanda ve arkadaşları (2023)**, [Progress measures for grokking](https://arxiv.org/abs/2301.05217). Toplamayı kapan bir ağın içini açıp hangi yolu kullandığına baktı.
- **Schick ve arkadaşları (2023)**, [Toolformer](https://arxiv.org/abs/2302.04761). Modele hesap makinesi gibi araçları ne zaman çağıracağını öğretti.

Birini okuyacaksan **GPT-3'ün 3.9.1 bölümü**, çünkü iki sayfada "biliyor mu, ezberliyor mu?" sorusunu sınıyor.

### Bunu kendim nerede denerim?

{{iframe ../blog/sim/index.html#toplama 660}}

"Eğit"e bas. Koyu kutular ağın gördüğü toplamlar, yeşil ve kırmızı olanlar hiç görmediği. Önce "isim gibi" ile dene, sonra "miktar gibi"ye geç. 7 + 5 bilerek hiç gösterilmiyor.

**İlgili dersler**

- [GPT Test dersi](../yapay-zeka/index.html#ders=gpt): modeli tarayıcında eğit, `7+5=` yaz, dikkatin nereye kaydığını izle.
- [Minik GPT adım adım](../yapay-zeka/harita/adim-adim.html): tek bir turu 16 adımda, gerçek sayılarla gez.
- [Eğitim günlüğü](../yapay-zeka/harita/epoch.html): model başlangıçta ne biliyordu, hangi gün neyi öğrendi?

**Kodla dene**

Puanları değiştir, yüzdelerin nasıl oynadığını gör:

```
from math import exp
puan = {"1": 6, "2": 1, ".": 0}
toplam = sum(exp(p) for p in puan.values())
for k, p in puan.items():
    print(k, round(100 * exp(p) / toplam, 1))
```

(İsim-miktar deneyi bu yazı için yapıldı; minik GPT'den ayrı, tek ara katmanlı küçük bir ağ. GPT-3 rakamları makalenin kendi tablosundan. Öteki makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
