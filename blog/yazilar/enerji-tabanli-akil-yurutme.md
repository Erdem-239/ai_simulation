# Enerji tabanlı modeller Sudoku'yu neden bu kadar iyi çözüyor?

Sudoku çözerken yanlış yaptığını nasıl anlarsın? Aynı satırda iki tane 7 görürsün. **Çözümü bulmak** zor, **bir çözümün kötü olduğunu görmek** kolaydır. Kasım 2026'da küçük bir enerji tabanlı model zor Sudoku'ların **%99,9'unu** çözdüğünü bildirdi. Bu yazıda önce "enerji"yi en küçük hâliyle kuruyoruz, sonra hiç eğitim yapmadan, **yalnız kuralları yazarak** kendi Sudoku çözücümüzü çalıştırıyoruz. Sonuç hem etkileyici hem de uyarıcı.

?= Enerji, cevabın **ne kadar kötü** olduğunun puanı. Model cevabı yazmıyor, yokuş aşağı yürüyüp buluyor. Sudoku'da çok iyi, çünkü orada denetlemek kolay.
?? 1 · Fikir
? Bulmak zorken denetlemek neden kolay? | Çözümü bilmek gerekmiyor, **kuralları bilmek** yetiyor. | yazilar/img/mini-en-fark.svg | !bulmak: zor ;; denetlemek: kolay
? Enerji ne demek? | Bir **uyumsuzluk puanı.** Doğru cevap çukurun dibinde. | yazilar/img/mini-en-arazi.svg | !kötü cevap = tepe ;; doğru cevap = dip
?? 2 · Örneklerle
? Örnek 1: cevaba nasıl yürünüyor? | Her adımda **yokuş aşağı.** Dibe yaklaştıkça adım küçülüyor. | yazilar/img/mini-en-yuru.svg | !enerji = (x − 3)² ;; 0 → 1,50 → 2,25 → … → 3
? Örnek 2: Sudoku'nun enerjisi nasıl yazılır? | Her satır, sütun ve kutuda her rakam **bir kez.** | yazilar/img/mini-en-sudoku.svg | !(olasılıkların toplamı − 1)² ;; 30 adımda çözüldü
? Takılırsa ne yapıyor? | Yeniden başlıyor, **enerjisi en düşük** olanı seçiyor. | yazilar/img/mini-en-bes.svg | !25 ipucu: tek deneme %81 ;; beş deneme %100
? Ne zaman duracağını nereden biliyor? | **Eğim sıfırlanınca.** Zor soruda daha uzun yürüyor. | yazilar/img/mini-en-dur.svg | !eğim ≈ 0 → dur
?? 3 · Sınırı
? O zaman neden öğrenmeye gerek var? | Yol yanlış çukurlarla dolu, **çukurun şeklini** öğrenmek gerekiyor. | yazilar/img/mini-en-zor.svg | !17 ipucu, elle yazılan enerji: %2,5
? Bu, 1985'te de yapılmamış mıydı? | Yapılmıştı. O eski enerjinin öğrenilen hâli de **rekor** aldı. | yazilar/img/mini-en-eski.svg | !Sudoku: %99,996
? Sudoku dışında da işe yarar mı? | Serbest metinde **gösterilmedi.** | yazilar/img/mini-en-disari.svg | !!kuralı belli iş ✓ ;; şiir yazmak ?
?? 4 · Elinin altında dursun
? Enerjinin sözlüğünde neler var? | Formülü ve terimleri: | yazilar/img/mini-terim.svg | !!cevap ← cevap − adım · eğim ;; enerji = soru ile cevabın uyumsuzluk puanı ;; yerel çukur = en derin olmayan, ama çıkılamayan çukur ;; kısıt = cevabın uyması gereken kural ;; gevşetme = "biraz 7, biraz 3" diyebilmek ;; Hopfield ağı = enerjisi olan ilk ağlardan, 1982
? Tartışmanın iki makalesi ne diyor? | Biri "enerjiyle olmalı", öteki "bu bulmacalar **ölçmeye yetmez**" diyor. | yazilar/img/mini-calisma.svg | !Kasım 2026, aynı ay
? Kendi Sudoku'mu nerede eritirim? | Gerçekten çalışan küçük bir çözücüde. | yazilar/img/mini-ders.svg | !dene: 30 ipucu, sonra 17

## Fikir

### Bulmak zorken denetlemek neden kolay?

Sana dolu bir Sudoku versem doğru mu diye bir dakikada bakarsın: satırlar, sütunlar, kutular. Boş bir Sudoku versem yarım saat uğraşırsın. İkisi aynı bulmaca, ama biri **denetlemek**, öteki **bulmak.**

Alıştığımız dil modelleri cevabı **üretmeyi** öğrenir: soruyu gör, cevabı yaz. Enerji tabanlı model ise başka bir şey öğrenir: soru ve cevabı birlikte görüp **ne kadar uyuşmadığını** söylemeyi. Cevabı sonra bu puanı kullanarak arar.

### Enerji ne demek?

**Tanım.** Fizikteki gibi bir şey değil, bir **uyumsuzluk puanı.** Bütün olası cevapları engebeli bir arazi gibi düşün. Kötü cevaplar tepelerde, iyi cevaplar çukurlarda, doğru cevap en derin çukurun dibinde.

Model cevabı doğrudan söylemiyor. Arazide bir yere bırakılıyor ve **yokuş aşağı** yürüyor.

## Örneklerle

### Örnek 1: cevaba nasıl yürünüyor?

**Formül.** Araziyi en basit hâliyle kuralım:

$$enerji = (x − 3)^2 ;; eğim = 2·(x − 3) ;; x ← x − 0,25·eğim$$

En düşük olduğu yer $x$ = 3, yani cevap 3. Ama modelin bunu bilmediğini, yalnızca **bastığı yerin eğimini** hissettiğini düşün. Sağdaki kural, eğimin ters yönüne dörtte biri kadar adım atmak:

| $x$ | Eğim | Atılan adım | Yeni $x$ |
|---|---|---|---|
| 0 | −6 | +1,50 | 1,50 |
| 1,50 | −3 | +0,75 | 2,25 |
| 2,25 | −1,5 | +0,38 | 2,63 |
| 2,63 | −0,75 | +0,19 | 2,81 |
| 2,81 | −0,38 | +0,09 | **2,91** |

![x sıfırdan başlayıp 1,5, 2,25 diye çukurun dibine, 3'e yaklaşıyor](yazilar/img/en-yuruyus.svg)

Dibe yaklaştıkça adımlar kendiliğinden küçüldü, çünkü eğim azaldı. Tanıdık geldi mi? Sinir ağı eğitirken yapılanın aynısı. Tek fark: eğitimde **ağırlıklar** kayar, burada ağırlıklar sabit, **cevap** kayıyor.

### Örnek 2: Sudoku'nun enerjisi nasıl yazılır?

**Formül.** Şimdi gerçek bir bulmaca. Her boş kareye tek bir rakam değil, dokuz rakamın her biri için bir **olasılık** koyuyoruz. Başta hepsi kararsız. Enerji de kuralların kendisi:

$$enerji = Σ (toplam − 1)^2$$

Burada *toplam*, bir rakamın bir satırdaki (ya da sütundaki, kutudaki) olasılıklarının toplamı. Bunu 9 satır, 9 sütun ve 9 kutuda, 9 rakamın her biri için hesaplayıp hepsini topluyoruz.

Bir satırda 7'lerin toplamı 2 ise "iki tane 7 var", ceza 1. Sıfır ise "7 yok", ceza yine 1. Tam 1 ise ceza yok. Bütün kurallar sağlanınca enerji **sıfır.**

Dikkat et, burada **hiç öğrenme yok.** Sinir ağı da yok. Yalnızca kuralları yazdım ve yokuş aşağı yürüttüm:

![Enerji 40 adımda 53'ten sıfıra iniyor. Bozulan kural sayısı 145'ten 30. adımda sıfıra düşüyor](yazilar/img/en-iz.svg)

30 ipuculu bir bulmaca **30 adımda** çözüldü. Kimse "bu kareye bak, sonra şuna" demedi. Bir karedeki 7 güçlenince satırdaki öteki 7'ler zayıflıyor, bu başka kareleri netleştiriyor; hepsi **birlikte** yerine oturuyor.

### Takılırsa ne yapıyor?

**Sorun.** Arazide birden çok çukur olabilir. Yanlış bir çukura düşersen eğim sıfırdır, yürüyecek yer yoktur, ama enerji de **sıfır değildir.** İşte enerjinin en güzel yanı: model **yanlış yerde olduğunu bilir.**

**Çare.** Başka yerlerden yeniden başla, enerjisi en düşük olanı seç. Rastgele 12'şer bulmacada denedim:

| Bulmaca | Tek deneme | Beş denemenin en iyisi |
|---|---|---|
| 40 ipucu | %100 | %100 |
| 30 ipucu | %95 | %100 |
| 25 ipucu | %81 | **%100** |

[Reasoning yazısındaki](#/reasoning) oylamayla karşılaştır. Orada hangisinin doğru olduğunu bilmediğimiz için **çoğunluğa** bakıyorduk, çoğunluk yanlışsa batıyorduk. Burada beş denemenin dördü yanlış olsa bile **tek doğruyu tanıyoruz**, çünkü enerjisi sıfır.

### Ne zaman duracağını nereden biliyor?

**Kural.** Eğim sıfıra yaklaşınca. Bulmaca kolaysa çabuk dibe varır, zorsa daha uzun yürür; kaç adım gerektiğini kimsenin söylemesi gerekmez.

[Döngülü Transformer yazısında](#/looping-transformer) "kaç tur yeter?" sorusu açık kalmıştı. Kasım 2026'daki "Energy-Based Reasoners" makalesinin fikri tam burada: döngülü model "sıradaki adımda ne yapayım?"ı öğrenir ve ilerleyip ilerlemediğini bilmez. Enerjili model "bu **ne kadar iyi?**"yi öğrenir, adım da durma işareti de oradan kendiliğinden çıkar.

## Sınırı

### O zaman neden öğrenmeye gerek var?

**Deney.** Kuralları elle yazmak yetiyorsa neden model eğitelim? Çünkü yetmiyor. Bir de gerçekten zor, 17 ipuculu bir bulmaca verdim. 17, tek çözümlü bir Sudoku'nun alabileceği en az ipucu:

![40 ipucunda yüzde 100, 30'da 95, 25'te 81, 17 ipuculu zor bulmacada tek denemede yüzde 2,5, beş denemede yüzde 12](yazilar/img/en-zorluk.svg)

200 denemenin yalnızca **5'i** çözdü: %2,5. Beş hakla bile %12. Enerji doğru, dip doğru yerde, ama yol **yanlış çukurlarla** dolu.

**Öğrenmenin işi.** Tam burada başlıyor: çukurların **şeklini** düzeltmek. Doğru cevabın çukuru geniş ve derin, yanlışlarınki sığ olsun ki yokuş aşağı yürüyen çoğu zaman doğruya varsın. Makaledeki model bunu öğreniyor:

| Energy-Based Reasoners, zor Sudoku (Sudoku-Extreme) | Sonuç |
|---|---|
| tek deneme | %99,4 |
| beş deneme | **%99,9** |
| cevaplarken harcadığı hesap | en yakın rakibinden 345 kat az |

(Bizim bulmacalarımızla onlarınki aynı değil, sayıları yan yana koyma; yön aynı, ölçek farklı.)

### Bu, 1985'te de yapılmamış mıydı?

Yapılmıştı. John Hopfield ve David Tank 1980'lerde "bulmacayı enerjiye çevir, yokuş aşağı yürü" fikrini yayımladı. Bizim yukarıda elle yazdığımız enerji de onların akrabası.

Asıl çarpıcı olan şu: aynı ay, Kasım 2026'da çıkan başka bir makale o eski enerjinin **öğrenilen küçük bir hâlini** kurdu. Zor Sudoku'ların **%99,996'sını** çözdüğünü, üstelik eğitiminin bir ekran kartında **42 milisaniye** sürdüğünü bildirdi. Göz kırpmaktan kısa.

Yazarların kendi çıkardığı ders de bir uyarı: Sudoku ve labirent gibi bulmacalar enerji yöntemine o kadar uygun ki, bunlarda rekor kırmak "bu model akıl yürütüyor" demeye **yetmiyor.**

> Bir cevabı üretmeyi öğrenmekle, bir cevabın iyi olup olmadığını öğrenmek iki ayrı beceri.

### Sudoku dışında da işe yarar mı?

Başlıktaki "neden bu kadar iyi?"nin cevabı, sınırını da söylüyor. Sudoku'da:

| Sudoku'nun özelliği | Neden işe yarıyor? |
|---|---|
| **Kural belli** | "İyi cevap" tek satırda yazılabiliyor |
| **Doğrulamak ucuz** | Enerjiyi hesaplamak anlık |
| **Cevap yumuşatılabiliyor** | "Biraz 7, biraz 3" demek anlamlı, yavaş yavaş kaydırılabiliyor |

"Bana güzel bir şiir yaz"da üçü de yok. İyi şiirin enerjisi ne? Kelimeyi "biraz kedi, biraz masa" yapıp kaydırabilir miyiz? Bu fikrin serbest metinde işlediği **henüz gösterilmedi.** Öğrenilen enerji yanlış da olabilir: model emin adımlarla yanlış çukura iner ve orada mutlu durur. [Yağcılık yazısındaki](#/rlhf-ve-dpo) kandırılan hakemin aynısı.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Yanlış yerde olduğunu bilir, yeniden başlar | Yanlış çukura takılabilir |
| Kaç adım gerektiğine kendi karar verir | "İyi cevap" tarif edilemiyorsa işlemez |
| Küçük modelle zor bulmaca çözer | Serbest metinde henüz gösterilmedi |

Yine de rota planlama, molekül tasarımı, çizelge hazırlama gibi **kuralı belli** işlerde bu fikrin önü açık.

Başlıktaki sorunun cevabı: enerji tabanlı modeller Sudoku'da bu kadar iyi, **çünkü** Sudoku denetlemesi kolay bir bulmaca ve onlar üretmeyi değil **denetlemeyi** öğreniyor. Güçleri de sınırları da aynı yerden geliyor.

## Elinin altında dursun

### Enerjinin sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $cevap ← cevap − adım·eğim$ | yokuş aşağı bir adım |
| $seçilen = enerjisi\ en\ düşük\ aday$ | beş başlangıçtan biri |

| Terim | Anlamı |
|---|---|
| **Enerji** (energy) | soru ile cevabın uyumsuzluk puanı |
| **Eğim inişi** (gradient descent) | yokuş aşağı küçük adımlar |
| **Yerel çukur** (local minimum) | en derin olmayan, ama içinden çıkılmayan çukur |
| **Hopfield ağı** | enerjisi olan ilk sinir ağlarından; 1982 |
| **Kısıt** (constraint) | cevabın uyması gereken kural |
| **Gevşetme** (relaxation) | "ya 7 ya 3" yerine "biraz 7, biraz 3" deyip kaydırılabilir yapmak |

### Tartışmanın iki makalesi ne diyor?

- **Energy-Based Reasoners (2026)**, [arXiv 2611.08977](https://arxiv.org/abs/2611.08977). Döngülü akıl yürüten modeller, açık bir enerji üzerinde yürümeli: ilerleme ölçülür, durma kendiliğinden gelir.
- **Classical Energies Learn to Reason 1,000x Faster than Looped Models (2026)**, [arXiv 2611.17309](https://arxiv.org/abs/2611.17309). Enerji iyi fikir, hatta 80'lerdeki hâli bile yetiyor. Bu yüzden Sudoku iyi bir akıl yürütme sınavı değil.

İkisi aynı ay çıktı ve birbirini tamamlıyor. Birini okuyacaksan **ikincisi**, çünkü bir rekorun ne kadar az şey söyleyebileceğini gösteriyor.

### Kendi Sudoku'mu nerede eritirim?

{{iframe ../blog/sim/index.html#enerji 655}}

Bu gerçekten çalışan bir çözücü. "Çöz"e bas, soluk rakamların nasıl netleştiğini ve enerjinin eridiğini izle. Zor bulmacada çoğu zaman takılacak: enerji sıfıra inmeyecek ve kırmızı kareler kalacak. "Yeniden başlat"la şansını dene.

**İlgili dersler**

- **[Lineer Regresyon dersi](../yapay-zeka/index.html#ders=linreg):** yokuş aşağı yürümeyi en basit hâliyle gör.
- **[Optimizerlar dersi](../yapay-zeka/index.html#ders=opt):** adım boyu yanlış seçilince ne olduğunu izle.

**Kodla dene**

`adim`ı 0.25'ten 1.1'e çıkar: yokuş aşağı yürümek yerine karşı tepeye sıçrıyor.

```
x, adim = 0.0, 0.25
for i in range(8):
    egim = 2 * (x - 3)
    x = x - adim * egim
    print(i + 1, round(x, 2), "enerji", round((x - 3)**2, 3))
```

(Sudoku denemeleri bu yazı için yapıldı: rastgele bulmacalarda 12'şer bulmaca ve 20'şer başlangıç, zor bulmacada tek bulmaca ve 200 başlangıç. Az ipuculu rastgele bulmacaların birden çok çözümü olabilir, herhangi biri doğru sayıldı. Makale rakamları yazarların kendi bildirdikleri; makalelerin tamamı okunmadı.)
