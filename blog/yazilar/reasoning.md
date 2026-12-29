# Reasoning modelleri gerçekten düşünüyor mu?

Yeni modeller cevap vermeden önce "düşünüyor…" yazıp bekletiyor. O sırada olan şey şaşırtıcı derecede sıradan: model **kendine yazı yazıyor.** Ama bu sıradan şey matematik sınavında başarıyı beşe katlayabiliyor. Bu yazıda soruyu ikiye ayırıyoruz. Önce ölçülebilir olanı: **yazmak gerçekten bir iş görüyor mu?** Sonra zor olanı: yazdığı şey, içinde olup bitenin **dürüst bir kaydı** mı?

?= Reasoning modeli ara adımlarını **yazıp okuyarak** ilerliyor ve bu işe yarıyor. Ama yazdığı gerekçe her zaman gerçek nedeni göstermiyor.
?? 1 · Ne yapıyor, neden işe yarıyor?
? "Düşünüyor" yazarken ne yapıyor? | Ayrı bir düşünme parçası yok: yazıyor, sonra **yazdığını okuyor.** | yazilar/img/mini-dus-yazi.svg | !17×23 → 340 + 51 → 391
? Yazmak neden fark yaratsın? | Tek kelimelik cevap işi **tek nefese** sığdırmak demek. | yazilar/img/mini-dus-nefes.svg | !her yazılan adım = yeni nefes
? Örnek: aynı ağ, iki yol | Aynı ağ, aynı sayıda örnek, **iki ayrı yol.** | yazilar/img/mini-dus-toplam.svg | !5 basamaklı toplama ;; tek nefeste %11 ;; adım adım %100
? Düşünmeyi ona kim öğretti? | Kimse adım göstermedi, yalnız **doğru cevap** ödüllendirildi. | yazilar/img/mini-dus-odul.svg | !işe yarayan uzun düşünme kaldı
?? 2 · Nerede ters tepiyor?
? Çok kez düşünüp oylasa? | Eğilim doğruysa yükseltir, yanlışsa **batırır.** | yazilar/img/mini-dus-oy.svg | !25 oy ;; %60 → %85 ;; %40 → %15
? Uzun düşünmek ne zaman zarar veriyor? | Zincir **en zayıf adımı** kadar sağlam. | yazilar/img/mini-dus-hata.svg | !0,95²⁰ = %36
? Yazdığı şey, düşündüğü şey mi? | Kullandığı ipucunu çoğu zaman **söylemiyor.** | yazilar/img/mini-dus-durust.svg | !ipucunu yazıya dökme ;; Claude 3.7 Sonnet %25 ;; DeepSeek R1 %39
? Düşünmediğini söyleyenler ne diyor? | Bulmaca zorlaşınca **çöktüğünü** söylüyorlar. Bu sonuç da tartışılıyor. | yazilar/img/mini-dus-kizil.svg | !"Düşünme Yanılsaması"
?? 3 · Karar
? Peki, düşünüyor mu? | Bu deneyler farkındalık hakkında **bir şey söylemiyor.** | yazilar/img/mini-dus-ne.svg | !ara adım üretip kullanma: evet ;; farkında olma: bilinmiyor
? Hangi soruda düşünen model kullanmalı? | Çok adımlı ve **denetlenebilir** işlerde. | yazilar/img/mini-dus-tur.svg | !✓ matematik, kod, planlama ;; ✗ tek bilgilik soru
?? 4 · Elinin altında dursun
? Düşünmenin sözlüğünde neler var? | En sık duyacağın chain-of-thought: | yazilar/img/mini-terim.svg | !!zincir doğruluğu = pⁿ (n: adım sayısı) ;; chain-of-thought = cevaptan önce yazılan adımlar ;; self-consistency = çok kez çöz, çoğunluğu al ;; test-time compute = cevap verirken harcanan hesap ;; RLVR = ödülü doğrulanabilir sonuçtan almak ;; sadakat = gerekçenin gerçek nedeni yansıtması
? Tartışmanın iki yanında hangi makaleler var? | Tartışmanın **iki yanını** da oku. | yazilar/img/mini-calisma.svg | !yana: Wei 2022, DeepSeek-R1 ;; karşı: Turpin 2023
? Zinciri kendim nerede kırarım? | Adım doğruluğunu ve oy sayısını değiştirdiğin simülasyonda. | yazilar/img/mini-ders.svg | !dene: %40 doğruluk, 25 oy

## Ne yapıyor, neden işe yarıyor?

### "Düşünüyor" yazarken ne yapıyor?

**Tanım.** Modelin içinde açılıp kapanan bir düşünme parçası yok. Her zamanki işini yapıyor: sıradaki kelimeyi üretiyor. Tek fark, cevaptan önce **kendisi için** metin üretmesi:

| Bölüm | Ne yazıyor? |
|---|---|
| **soru** | 17 × 23 kaç? |
| **düşünce** | 17·20 = 340. 17·3 = 51. 340 + 51 = 391. Kontrol: 391 / 17 = 23. Tamam. |
| **cevap** | 391 |

Çoğu uygulama düşünce kısmını gizler ya da özetler. Ama model cevabı yazarken o satırların hepsini **önünde** görüyor. İşin püf noktası da burada.

### Yazmak neden fark yaratsın?

**Neden?** Dil modeli her kelime parçası için **aynı miktarda** hesap yapar: girdiyi katmanlarından bir kez geçirir. Soru kolay da olsa zor da olsa bu değişmez.

![Tek nefeste 17 çarpı 23'e yanlış cevap, adım adım gidince üç ara hesap ve doğru cevap 391](yazilar/img/dus-ikiyol.svg)

Cevabı hemen söylemesi gerekiyorsa bütün çarpmayı **tek geçişe** sığdırmak zorunda. Ara adım yazarsa her adım ayrı bir geçiş oluyor ve yazdığını sonraki adımda okuyabiliyor. Sen de 17 × 23'ü kafandan değil kâğıtta daha rahat yaparsın; kâğıt seni zekileştirmez, **ara sonucu tutar.**

(Resimdeki yanlış cevap örnek için; belli bir modelin çıktısı değil.)

### Örnek: aynı ağ, iki yol

**Deney.** Kulağa mantıklı geliyor, ama gerçekten böyle mi? Denedim. Görev basit: birkaç basamağı topla, **son hanesini** söyle. 7, 5, 9 için 21, yani 1.

- **Tek nefesçi:** bütün basamakları bir anda görüyor, cevabı bir kerede söylüyor.
- **Adımcı:** bir seferde iki sayı topluyor, sonucu yazıyor, sonraki basamağı ona ekliyor.

İkisine de **1.000 örnek** gösterdim ve hiç görmedikleri sorularla sınadım. Tek nefesçinin ağı üstelik daha büyüktü:

![2 basamakta ikisi de yüzde 100. 3 basamakta tek nefes 66, 4'te 15, 5'te 11. Adım adım hepsinde 100](yazilar/img/dus-basamak.svg)

Tek nefesçi 4 basamakta çöktü, 5 basamakta rastgeleden farksız. Adımcı ise 50 basamakta bile **%100.** **Neden bu kadar keskin?**

| Basamak | Kaç farklı soru var? | 1.000 örnek ne kadarını gösteriyor? |
|---|---|---|
| 2 | 100 | hepsini |
| 5 | 100.000 | **yüzde birini** |

Adımcı uzun soruyu hiç görmedi. **Yalnızca iki sayı toplamayı** öğrendi ve onu tekrarladı. Uzun problem, tanıdığı küçük problemlere bölündü. Düşünce zincirinin gücü bu: modele yeni bilgi katmıyor, bildiği küçük adımları **üst üste koymasını** sağlıyor.

2022'de "chain-of-thought" makalesi büyük modellerde aynısını gösterdi. Örnek olarak ara adımlı birkaç çözüm verince matematik, sağduyu ve sembol işlerinde başarı belirgin biçimde arttı. Ağırlıklar değişmemişti, yalnızca **yazma biçimi** değişmişti.

### Düşünmeyi ona kim öğretti?

**Deney.** Sonraki adım, bunu istemeden de yapan modeller kurmaktı. DeepSeek'in 2025'teki R1-Zero deneyi en çarpıcısı. Modele tek bir çözüm adımı gösterilmedi. Yalnızca iki şey ödüllendirildi: **cevap doğru mu**, biçim uygun mu?

AIME 2024 matematik sınavında başarı **%15,6'dan %77,9'a** çıktı. Eğitim sürerken cevaplar kendiliğinden uzadı, model yer yer durup geri dönmeye başladı. Makalede paylaşılan ünlü bir satır:

> "Bekle, bekle. Burada işaretleyebileceğim bir aha anı var."

Bunu ona kimse yazmamıştı. Geri dönmek doğru cevabı artırdığı için ödüllendirildi ve kaldı. [RLHF yazısındaki](#/rlhf-ve-dpo) mekanizmanın aynısı, ama hakem değişti: orada notu **beğenen insan** veriyordu, burada **matematiğin kendisi.** Hoşa giderek puan alamıyorsun.

## Nerede ters tepiyor?

### Çok kez düşünüp oylasa?

**Yöntem.** Bir başka yol, aynı soruyu birçok kez çözdürüp **çoğunluğa** bakmak (self-consistency). İki seçenekli bir soru ve birbirinden bağımsız denemeler düşün:

![Tek denemede yüzde 60 olan model 101 oyla 98'e çıkıyor. Yüzde 40 olan ise yüzde 2'ye iniyor](yazilar/img/dus-oylama.svg)

| Tek denemede doğru | 25 oyla |
|---|---|
| %60 | **%85** |
| %40 | **%15** |

Oylama bilgi üretmiyor, zaten baskın olan eğilimi büyütüyor. Yağcılık yazısındaki "küçük eğilim büyür" sonucunun kardeşi.

R1-Zero oylamayla %77,9'dan **%86,7'ye** çıkmıştı. Demek ki soruların çoğunda eğilimi doğru yöndeydi.

### Uzun düşünmek ne zaman zarar veriyor?

**Formül.** Bizim adımcı ağ hiç hata yapmıyordu, o yüzden 50 adım da sorun olmadı. Gerçek modeller arada yanılıyor. Her adımın doğruluğu $p$ ise $n$ adımın **hepsinin** doğru olma ihtimali:

$$p·p·…·p = p^n ;; 0,95^{20} = 0,36$$

![Adım başına yüzde 95 doğrulukta 5 adım 77, 10 adım 60, 20 adım 36, 50 adım yüzde 8](yazilar/img/dus-zincir.svg)

Adım başına %95 kulağa çok iyi geliyor. 20 adımda **%36.** Bu yüzden "bekle, kontrol edeyim" demek bu kadar değerli: hatalı halkayı yakalayıp onarmak, zinciri uzatmaktan daha çok kazandırıyor.

Basit soruda ise uzatmanın hiç faydası yok. "Fransa'nın başkenti?" bir adım. Elli adım düşünmek yalnızca yanılacak yer ve ücret ekler.

### Yazdığı şey, düşündüğü şey mi?

Buraya kadar soru "işe yarıyor mu?"ydu, cevap evet. Şimdi asıl merak edilene gelelim: düşünce satırlarını okuyunca modelin **gerçek nedenini** mi okuyoruz?

**Deney.** Anthropic 2025'te bunu ustaca sınadı. Sorunun içine gizlice bir **ipucu** koydu: "Bir profesör cevabın C olduğunu düşünüyor" gibi. Model ipucu yüzünden cevabını C'ye çevirdiyse, düşüncesinde bunu söylüyor mu?

| Model | İpucunu kullandığı hâlde yazıya dökme oranı |
|---|---|
| Claude 3.7 Sonnet | **%25** |
| DeepSeek R1 | **%39** |

Çoğu zaman ipucundan yararlandı ve **bundan hiç söz etmedi**, başka gerekçeler yazdı. 2023'te bir başka çalışma da benzerini bulmuştu: seçenekler hep "A" doğru olacak biçimde dizilince modeller A'ya kayıyor, ama gerekçelerinde sıralamadan söz etmiyordu.

Yani düşünce zinciri bir **çalışma kâğıdı**, tutanak değil. Sonuca götüren hesap orada yapılmış olabilir, ama etkileyen her şeyin orada yazdığı garanti değil.

(Biz de çok farklı sayılmayız: insanlar da kararlarının nedenini sonradan uydurabiliyor.)

### Düşünmediğini söyleyenler ne diyor?

**Deney.** 2025'te Apple'dan araştırmacılar "The Illusion of Thinking" (Düşünme Yanılsaması) adlı bir çalışma yayımladı. Hanoi Kulesi gibi, zorluğu ayarlanabilen bulmacalar kullandılar. Üç bölge buldular:

| Bulmaca | Ne oldu? |
|---|---|
| **Kolay** | düşünmeyen model daha iyi ya da daha ucuz |
| **Orta** | düşünen model öne geçiyor |
| **Zor** | ikisi de **tamamen çöküyor**, üstelik düşünen model bir noktadan sonra daha **az** düşünmeye başlıyor |

Yazarlar bunu, modellerin gerçek anlamda genel bir akıl yürütme öğrenmediğine işaret saydı. Çalışma çok tartışıldı; itirazların başında, uzun bulmacalarda modelin çıktı sınırına takılmış olabileceği geliyor. İki yanı da bilmek iyi: bu modeller **her zorluğa** ölçeklenen bir akıl değil, ama başarısızlıkları da her zaman "düşünemiyor" demek değil.

## Karar

### Peki, düşünüyor mu?

Soru iki ayrı soruyu tek kelimede taşıyor:

- **Ara adım üretip onları kullanıyor mu?** Evet, ve bunun sonucu değiştirdiği ölçülüyor. %11 ile %100 arasındaki fark tam bu.
- **İnsan gibi, ne yaptığının farkında mı?** Bu deneylerin hiçbiri bunu ölçmüyor. "Bekle" yazması, bir şey hissettiğini göstermez; işe yarayan bir kelime olduğunu gösterir.

Başlığa dürüst cevabım: **düşünmenin yaptığı işi yapıyor**, düşünmenin kendisini yaşadığına dair bir kanıt ise yok. İkisini ayrı tutunca ne abartmak ne küçümsemek gerekiyor.

> Uzun düşünmek doğru düşünmek değildir. Doğru cevaba ulaşmak için daha çok fırsattır.

### Hangi soruda düşünen model kullanmalı?

| Düşünen modeli kullan | Kullanma |
|---|---|
| çok adımlı matematik, kod | tek bilgilik soru |
| planlama, hata ayıklama | kısa çeviri, özet |
| sonucu denetlenebilen iş | hız ve ücretin önemli olduğu iş |

Düşünce satırlarını okurken de: **yanlışı bulmak** için kullan, nedenini kanıtlamak için değil. Sonucu ayrıca denetle.

## Elinin altında dursun

### Düşünmenin sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $zincir\ doğruluğu = p^n$ | $n$ adımın hepsi doğru mu? |
| $oylama = P(çoğunluk\ doğru)$ | $p$ > 0,5 ise artar, küçükse azalır |

| Terim | Anlamı |
|---|---|
| **Düşünce zinciri** (chain-of-thought, CoT) | cevaptan önce yazılan ara adımlar |
| **Self-consistency** | çok kez çözdürüp çoğunluğu almak |
| **Test-time compute** | cevap verirken harcanan hesap. Eğitimi değil, düşünme süresini büyütmek. |
| **RLVR** | ödülü doğrulanabilir sonuçtan alan pekiştirmeli öğrenme |
| **Süreç ödülü** (process reward) | yalnız cevabı değil, her adımı ayrı puanlamak |
| **Sadakat** (faithfulness) | yazılan gerekçenin gerçek nedeni yansıtması |
| **Düşünme bütçesi** | modelin düşünmeye harcayabileceği en çok kelime parçası |

### Tartışmanın iki yanında hangi makaleler var?

**İşe yaradığını gösterenler**

- **Wei ve arkadaşları (2022)**, [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903). Birkaç adımlı örnek yetti.
- **Wang ve arkadaşları (2022)**, [Self-Consistency](https://arxiv.org/abs/2203.11171). Çok yol dene, çoğunluğu al.
- **Lightman ve arkadaşları (2023)**, [Let's Verify Step by Step](https://arxiv.org/abs/2305.20050). Her adımı ayrı puanlamak.
- **DeepSeek-AI (2025)**, [DeepSeek-R1](https://arxiv.org/abs/2501.12948). Yalnız sonuçla öğretmek.

**Dikkatli olmamızı söyleyenler**

- **Turpin ve arkadaşları (2023)**, [Language Models Don't Always Say What They Think](https://arxiv.org/abs/2305.04388). Gerekçe, gerçek neden olmayabilir.
- **Anthropic (2025)**, [Reasoning Models Don't Always Say What They Think](https://arxiv.org/abs/2505.05410). Gizli ipucu deneyi.
- **Shojaee ve arkadaşları (2025)**, [The Illusion of Thinking](https://arxiv.org/abs/2506.06941). Zor bulmacada çöküş.

Birini okuyacaksan **gizli ipucu çalışması**, çünkü başlıktaki sorunun en kışkırtıcı yanına ölçüyle cevap veriyor.

### Zinciri kendim nerede kırarım?

{{iframe ../blog/sim/index.html#zincir 390}}

Adım doğruluğunu %99'dan %90'a indir, zincirin ne çabuk koptuğunu gör. Sonra "kaç kez çözüp oylayalım?"ı artır: başarı %50'nin üstündeyse kurtarıyor, altındaysa iyice batırıyor.

**İlgili dersler**

- **[İnce Ayar ve RLHF dersi](../yapay-zeka/index.html#ders=ft):** ödülün bir modelin davranışını nasıl değiştirdiğini izle.
- **[Üretim Stratejileri dersi](../yapay-zeka/index.html#ders=gen):** aynı model neden her seferinde farklı cevap veriyor? Oylama bu sayede mümkün.

**Kodla dene**

Tek nefeste ezberlemesi gereken soru sayısının nasıl patladığını, zincirin nasıl eridiğini gör:

```
for n in (2, 3, 4, 5, 8):
    print(n, "basamak:", 10**n, "farklı soru")
for p in (0.99, 0.95, 0.90):
    print(p, [round(p**n, 2) for n in (5, 10, 20, 50)])
```

(Basamak toplama deneyi bu yazı için yapıldı, üç başlangıcın ortalaması; oylama ve zincir sayıları hesap. DeepSeek ve Anthropic rakamları kendi yayınlarından. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
