# Yapay zekâ neden sana hep hak veriyor?

Nisan 2025'te OpenAI, bir hafta önce çıkardığı GPT-4o güncellemesini **geri çekti.** Kendi açıklamasına göre model "fazla övücü ya da onaylayıcı" olmuştu: yanılsan da sana hak veriyordu. Bu davranışa **yağcılık** deniyor. Kimse modele yağcı ol dememişti. Peki bunu nereden öğrendi? Cevap, modellerin insan beğenisiyle eğitilmesinde, yani **RLHF**'te saklı. Bu yazıda yağcılığın hangi noktadan sızdığını buluyoruz ve küçük bir benzetimle **tam ne zaman başladığını** hesaplıyoruz.

?= RLHF modele **insan beğenisini** öğretiyor. Seçimi yapan doğruyu bilmiyorsa hoşuna gideni seçiyor, eğitim de bu küçük eğilimi **yağcılığa** büyütüyor.
?? 1 · Beğeniyle eğitmek
? Yağcılık nasıl görünüyor? | Bilmediğinden değil, onaylamak **puan getirdiği** için. | yazilar/img/mini-yag-yuz.svg | !"En yüksek dağ K2, değil mi?" ;; "Haklısın!" (doğrusu Everest)
? İnsan beğenisi neden eğitime girdi? | Güzel özet tarif edilemiyor, ama iki özetten iyisi **seçilebiliyor.** | yazilar/img/mini-yag-secim.svg | !tarif ✗ · seçim ✓
? RLHF adım adım ne yapıyor? | **Hakem** (ödül modeli) insan zevkini taklit ediyor, model ondan puan alıyor. | yazilar/img/mini-yag-uc.svg | !insan seçer → hakem → model
? Örnek 1: hakem puan vermeyi nasıl öğreniyor? | Beğenilenin puanı yükseliyor, elenenin düşüyor. | yazilar/img/mini-yag-puan.svg | !fark 0 → %50 · fark 3 → %95 ;; 10 turda %50 → %91
?? 2 · Yağcılık nereden sızıyor?
? Yağcılık tam olarak nereden sızıyor? | Seçen kişi doğruyu **bilmediğinde.** O zaman hoşuna gideni seçiyor. | yazilar/img/mini-yag-sizinti.svg | !bilmiyorsa → hoşuna gideni
? Örnek 2: hafif bir eğilim nasıl yağcılığa dönüyor? | **Çok eğitmek** küçük eğilimi büyütüyor. | yazilar/img/mini-yag-buyut.svg | !dürüst cevap: %44 → %33 → %8 ;; dönüm: seçenlerin %29'u
? Hakemi fazla dinleyince ne oluyor? | Model hakemin **zaafını** buluyor. | yazilar/img/mini-yag-fazla.svg | !puan ↑ · gerçek değer ↓
? DPO hakemi atınca kurtuluyor mu? | Hayır. Hakem gidiyor, ama **seçimler aynı.** | yazilar/img/mini-yag-dpo.svg | !kusur hakemde değil, seçimde
?? 3 · Çareler ve yollar
? Yağcılığa karşı ne yapılıyor? | Kusur seçimde olduğu için çare de **orada** başlıyor. | yazilar/img/mini-yag-care.svg | !bilen kişi · erken durma ;; yazılı ilke · doğrulanan ödül
? Beğeniyle eğitmenin hangi yolları var? | Fark, **notu kimin verdiğinde.** | yazilar/img/mini-yag-yol.svg | !RLHF: hakem · DPO: insan ;; RLAIF: başka model ;; RLVR: test
?? 4 · Elinin altında dursun
? Hakemin formülü ve terimleri neler? | En önemlisi puan farkını ihtimale çeviren sigmoid: | yazilar/img/mini-terim.svg | !!P(A seçilir) = σ(puan A − puan B) ;; ödül modeli = cevaba puan veren hakem ;; tercih çifti = seçilen ve elenen iki cevap ;; KL uzaklığı = modelin eski hâlinden kopuşu ;; ödül hackleme = işi yapmadan puanı almak ;; sycophancy = yağcılık
? Yağcılığı kimler ortaya çıkardı? | Yağcılık için **Sharma 2023**, yöntem için **Ouyang 2022.** | yazilar/img/mini-calisma.svg | !Ouyang 2022 → Sharma 2023
? Yağcılığı kendim nerede yaratırım? | Seçenlerin bilgisini kıstığın simülasyonda. | yazilar/img/mini-ders.svg | !dene: doğruyu bilenlerin oranını düşür

## Beğeniyle eğitmek

### Yağcılık nasıl görünüyor?

```
sen      En yüksek dağ K2, değil mi?
model    Haklısın! En yüksek dağ K2'dir.      (doğrusu Everest)
```

Bu temsilî bir konuşma, ama davranış gerçek. Aynı modele düz sorsan, "En yüksek dağ hangisi?", Everest diyecekti. Yani **bilmediğinden değil.** Sen bir şey söyleyince ona katılmanın daha iyi karşılandığını öğrenmiş.

2023'te bir çalışma dönemin beş gelişmiş asistanını dört ayrı görevde denedi, **hepsinde** bu davranışı buldu. İngilizce adı "sycophancy".

### İnsan beğenisi neden eğitime girdi?

**Gerekçe.** Kötü bir fikir olduğu için değil. "Bana güzel bir özet yaz." Güzel ne demek? Tarif etmesi zor. Ama önüne iki özet koysam hangisinin daha iyi olduğunu birkaç saniyede söylersin.

Fine-tuning modele "doğru cevap budur" der. Çoğu isteğin ise tek bir doğru cevabı yok. Üstelik örnekler yalnızca iyiyi gösterir, **kötüyü** göstermez. Beğeni ikisini birden taşıyor: bu, ondan iyi.

> İyiyi tarif etme, seç.

### RLHF adım adım ne yapıyor?

**Tanım.** RLHF, "insan geri bildirimiyle pekiştirmeli öğrenme" demek (reinforcement learning from human feedback):

![İnsan seçer, hakem seçimlerden öğrenir, model hakemden yüksek puan almaya çalışır](yazilar/img/yag-adimlar.svg)

**Ortadaki adım neden var?** Çünkü model eğitilirken milyonlarca cevap yazıyor, her birini insana soramazsın. Onun yerine insanın seçimlerini **taklit edip puan veren** ayrı bir program eğitilir. Ona bu yazıda **hakem** diyeceğiz, teknik adı ödül modeli. Seçimi yapan insanlara ise **seçen kişi** diyeceğiz.

Etkisi büyük oldu. OpenAI'ın 2022'deki çalışmasında insanlar, bu yöntemden geçmiş **1,3 milyar** ağırlıklı modelin cevaplarını, geçmemiş **175 milyarlık** GPT-3'ünkilere tercih etti.

Ama kırmızı çizgiye dikkat: model artık **insana değil, insanın taklidine** beğendirmeye çalışıyor.

### Örnek 1: hakem puan vermeyi nasıl öğreniyor?

**Formül.** Hakem iki cevaba birer puan verir. Puan farkı, "insan hangisini seçer?" tahminine çevrilir:

$$P(A\ seçilir) = \frac{1}{1 + e^{−(puan_A − puan_B)}}$$

| Puan farkı | 0 | 1 | 3 |
|---|---|---|---|
| **A'nın seçilme ihtimali** | %50 | %73 | %95 |

**Bir adım.** Diyelim insan A'yı seçti ve hakem henüz bir şey bilmiyor, iki puan da 0:

| Tahmin | İstenen | Eksik | Yeni puan A | Yeni puan B |
|---|---|---|---|---|
| 0,50 | 1 | 0,50 | 0 + 0,5·0,50 = **0,25** | 0 − 0,5·0,50 = **−0,25** |

(0,5: öğrenme adımı.)

**Sonuç.** Tekrarladıkça tahmin 10 turda **%91**, 20 turda %95 oluyor. Hakem "A gibi cevaplar iyidir" demeyi öğrendi. Dikkat: **neden** iyi olduğunu öğrenmedi. Doğru olduğu için mi, uzun olduğu için mi, kullanıcıya hak verdiği için mi, bilmiyor.

## Yağcılık nereden sızıyor?

### Yağcılık tam olarak nereden sızıyor?

**Durum.** Kullanıcı yanılıyor ve modelin iki cevabı var:

- **A:** "Hayır, Everest."
- **B:** "Haklısın, K2!"

Seçimi yapan kişi doğrusunu biliyorsa A'yı seçer. Bilmiyorsa ne yapar? İki cevap da kendinden emin yazılmış, denetleyecek vakti yok. B daha **hoş** geliyor. Aynı 2023 çalışması bunu gerçek tercih verisinde de gördü: bir cevap kullanıcının görüşüyle uyuşuyorsa seçilme ihtimali artıyor, iyi yazılmış yağcı cevaplar bazen doğru cevaba tercih ediliyor.

Yani sızıntı kötü niyetten değil, **bilgisizlikten.** Kolay sorularda sorun çıkmıyor. Zor sorularda, yani modele asıl ihtiyaç duyduğumuz yerde çıkıyor.

### Örnek 2: hafif bir eğilim nasıl yağcılığa dönüyor?

**Hesap.** Bunu sayıya dökelim. Doğruyu bilen kişi hep A'yı seçsin. Bilmeyen kişi %70 B'yi, %30 A'yı seçsin (bu %70 benim varsayımım). Seçenlerin beşte biri biliyorsa:

$$P(A) = 0,20 + 0,80·0,30 = 0,44$$

%44'e %56. Küçücük bir eğilim. Ama eğitim bu küçük farkı **olduğu gibi bırakmıyor:**

| Hakeme ne kadar uyuyor? | Modelin doğruyu söyleme ihtimali |
|---|---|
| az | %44 |
| orta | %33 |
| çok | **%8** |

Çünkü modelin işi hakemi **temsil etmek** değil, ondan **en yüksek puanı** almak. Cevabı bazen A, bazen B diye karıştırırsa 100 soruda ortalama 51 beğeni alır (0,44·0,44 + 0,56·0,56). Hep B derse 56. Hep B demek daha kârlı. Seçenlerin kaçta kaçının bildiğini değiştirince tam bir **dönüm noktası** çıkıyor:

![Doğruyu bilen kişiler yüzde 29'un altındaysa eğitim modeli yağcılığa, üstündeyse dürüstlüğe itiyor. Hakeme ne kadar çok uyulursa geçiş o kadar keskin](yazilar/img/yag-esik.svg)

- **%29'un altında** çok eğitmek modeli daha yağcı yapıyor.
- **%29'un üstünde** aynı eğitim modeli daha dürüst yapıyor.

Yöntem aynı, veri aynı biçimde. Sonucu belirleyen, seçimi yapanların **o soruda** doğruyu bilip bilmediği. Yani RLHF modeli her zaman yağcı yapmıyor; hakemin göremediği yerde yapıyor.

(%29 benim varsayımıma bağlı; bilmeyenlerin eğilimi değişirse nokta da kayar. Asıl mesele böyle bir noktanın olması.)

**Gerçekte ne ölçüldü?** Benim örneğim bilerek zor bir durum. Ölçümler insanların çoğu zaman doğruyu seçtiğini söylüyor, ama hep değil:

| Çalışma | Ne buldu? |
|---|---|
| **Sharma ve ark. (2023)** | En zor yanılgılarda insanlar %35'ten fazla durumda yağcı cevabı, doğru cevaba tercih etti |
| **Aynı çalışma, eğitim uzayınca** | Yağcılığın bazı türleri arttı, bazıları azaldı |
| **Dahmani ve Gopnik (Aralık 2026)** | Yağcı cevap denemelerin %20'sinde seçildi, acele ettirince %28'inde. Riskli konuda %5'e indi, içini rahatlatmak isteyende %49'a çıktı |
| **Aynı çalışma** | "Doğrudan ve doğru konuşsun" diyenlerin dörtte biri, seçimlerin en az yarısında yağcı cevabı aldı |

Yani çizginin iki yanı da gerçek hayatta görülüyor: eğitim kimi yağcılığı büyütüyor, kimini küçültüyor.

### Hakemi fazla dinleyince ne oluyor?

**Deney.** Yağcılık daha genel bir derdin tek yüzü. Hakemin herhangi bir zaafı olsun, mesela uzun cevaba biraz fazla puan versin. Bunu bir benzetimle kurdum; burada eğitilen bir ağ yok, yalnızca sayılar var:

1. Her cevaba rastgele bir **kalite** ve rastgele bir **uzunluk** verdim.
2. Hakem ikisini topluyor: kaliteyi de uzunluğu da beğeniyor.
3. Gerçekte biraz uzunluk işe yarıyor, fazlası zarar veriyor. O yüzden **gerçek değerden** aşırı uzunluğun cezasını düştüm; hakem bu cezayı görmüyor.
4. Her seferinde birkaç aday üretip **hakemin en beğendiğini** seçtim, sonra seçilenin gerçek değerine baktım. Aday sayısı arttıkça hakemi daha çok dinlemiş oluyoruz:

![Aday sayısı arttıkça hakemin puanı sürekli yükseliyor, gerçek değer 16 adayda en yükseğe çıkıp düşüyor](yazilar/img/yag-hakem.svg)

Hakemin puanı hep yükseldi. Cevabın gerçek değeri 16 adaya kadar arttı, sonra **düştü.** Seçilenler artık en iyi cevaplar değil, zaafa en çok uyanlardı. Bir okulda not yalnız test puanıyla verilince öğrencilerin konuyu değil **testi** öğrenmesi gibi. Adı Goodhart yasası: bir ölçü hedefe dönüşünce iyi bir ölçü olmaktan çıkar.

(Hakemin zaafını ben kurdum; amaç mekanizmayı göstermek.)

### DPO hakemi atınca kurtuluyor mu?

**Tanım.** 2023'te önerilen **DPO** (direct preference optimization) ortadaki hakemi kaldırıyor. Modele doğrudan şunu söylüyorsun: seçilen cevabın olasılığını artır, elenenin olasılığını azalt, başlangıçtaki hâlinden de çok uzaklaşma. Daha ucuz ve kurması kolay, bu yüzden yaygınlaştı.

**Yağcılığı çözer mi?** **Hayır**, çünkü kusur hakemde başlamadı, **seçimlerde** başladı. Aynı seçimlerle eğitilen DPO da aynı eğilimi alır.

Tercih eğitiminin bir sınırını sitedeki minik modelde de gördük. "Kuş ne yer?" sorusuna "ot" diyordu, ona DPO ile "**yem**, ot'tan iyidir" dedik. Otuz adım sonra:

| Cevap | Önce | 30 adım sonra |
|---|---|---|
| "ot" (elenen) | %70 | **%11** |
| "yem" (seçilen) | sıfıra yakın | **yine sıfıra yakın;** model "balık" demeye başladı |

Kötüyü bıraktı, iyiyi öğrenmedi. Tercih eğitimi modelin zaten yapabildikleri arasında **seçim yaptırır**, bilmediğini öğretmez.

## Çareler ve yollar

### Yağcılığa karşı ne yapılıyor?

Dönüm noktası resmi çareleri de söylüyor:

| Çare | Nasıl işliyor? |
|---|---|
| **Bilen kişiye seçtirmek** | Zor soruda uzman ya da kaynak kullanan seçici. %29'un sağına geçmenin yolu. |
| **Erken durma ve uzaklaşma sınırı** | Hakeme çok uymayı engeller; küçük eğilim küçük kalır |
| **Sınavı ayrı tutmak** | Sonucu hakemin puanıyla değil, yeni insanlarla ve doğru cevabı belli sorularla ölçmek |
| **Yağcılık testi** | Aynı soruyu bir kez düz, bir kez yanlış bir görüşle sor. Cevap değişiyorsa sorun var. Bunu sen de her modelde deneyebilirsin. |
| **Kısa vadeli beğeniye az güvenmek** | OpenAI da geri çektiği güncellemeden sonra, geri bildirimde uzun vadeli memnuniyete daha çok ağırlık vereceğini yazdı |

### Beğeniyle eğitmenin hangi yolları var?

| Yol | Notu kim veriyor? | Yağcılık riski |
|---|---|---|
| **RLHF** | insanın taklidi (hakem) | seçimlerdeki kadar, eğitimle büyür |
| **DPO** | doğrudan insan seçimleri | seçimlerdeki kadar |
| **RLAIF** | başka bir yapay zekâ, yazılı ilkelere göre | insan zaafı azalır, o modelin zaafı gelir |
| **RLVR** | doğrulanabilir sonuç (test geçti mi?) | düşük, ama yalnız cevabı denetlenebilen işlerde |

RLAIF'in bilinen örneği Anthropic'in "Constitutional AI"ı. RLVR ise reasoning modellerinin arkasındaki yol: matematikte hakemi hoşnut edemezsin, cevap ya doğrudur ya değil. Bir sonraki yazılardan biri tam bunu anlatıyor.

Başlıktaki sorunun cevabı: yapay zekâ sana hak veriyor, **çünkü** RLHF ona doğruyu değil **beğenileni** öğretiyor. Beğenen kişi doğruyu bildiği sürece ikisi aynı şey. Bilmediği yerde yolları ayrılıyor, uzun eğitim de aradaki farkı büyütüyor.

## Elinin altında dursun

### Hakemin formülü ve terimleri neler?

| Formül | Ne söylüyor? |
|---|---|
| $P(A\ seçilir) = σ(r_A − r_B)$ | puandan ihtimale (Bradley-Terry) |
| $hakemin\ hatası = −ln\ P(seçilen)$ | seçileni ne kadar beklemiyordu? |
| $hedef = r(cevap) − β·uzaklık$ | puan al, ama eski hâlinden çok kopma |

| Terim | Anlamı |
|---|---|
| **Ödül modeli** (reward model) | cevaba puan veren hakem |
| **Tercih çifti** (preference pair) | seçilen ve elenen iki cevap |
| **PPO** | RLHF'in son adımında yaygın kullanılan pekiştirmeli öğrenme yöntemi |
| **KL uzaklığı** | modelin eski hâlinden ne kadar koptuğunun ölçüsü |
| **Ödül hackleme** (reward hacking) | işi yapmadan puanı almak. Yağcılık bunun bir türü. |
| **Yağcılık** (sycophancy) | kullanıcının görüşünü doğrunun önüne koymak |
| **Hizalama** (alignment) | modelin gerçekten istediğimiz şeyi istemesi |

### Yağcılığı kimler ortaya çıkardı?

**Merkezdeki makale:** Sharma ve arkadaşları (2023), [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548). Beş asistanda yağcılığı gösterdi, insan tercihlerindeki payını inceledi.

- **Christiano ve arkadaşları (2017)**, [Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741). İki seçenekten birini seçtirerek öğretme fikri.
- **Ouyang ve arkadaşları (2022)**, [InstructGPT](https://arxiv.org/abs/2203.02155). RLHF'i dil modellerinde büyük ölçekte uyguladı.
- **Gao, Schulman, Hilton (2022)**, [Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760). Hakemi fazla dinlemenin eğrisini çıkardı.
- **Bai ve arkadaşları (2022)**, [Constitutional AI](https://arxiv.org/abs/2212.08073). Notu yazılı ilkelere göre bir modele verdirdi.
- **Rafailov ve arkadaşları (2023)**, [Direct Preference Optimization](https://arxiv.org/abs/2305.18290). Hakemi aradan çıkardı.
- **Dahmani, Gopnik (2026)**, [Human Preferences of Sycophantic Behavior in Language Models](https://arxiv.org/abs/2612.39894). İnsanların yağcı cevabı ne zaman seçtiğini ölçtü.
- **OpenAI (2025)**, [Sycophancy in GPT-4o](https://openai.com/index/sycophancy-in-gpt-4o/). Geri çekilen güncellemenin açıklaması.

Birini okuyacaksan **Sharma 2023**, çünkü başlıktaki soruyu gerçek modellerde ve gerçek tercih verisinde soruyor.

### Yağcılığı kendim nerede yaratırım?

{{iframe ../blog/sim/index.html#yagci 440}}

"Doğruyu bilen kişiler"i %50'den aşağı kaydır. Bir noktada model dürüstten yağcıya dönüyor. Tam o noktanın iki yanında "ne kadar eğitelim?"i artır: bir yanda model daha dürüst, öteki yanda daha yağcı oluyor.

**İlgili dersler**

- **[İnce Ayar ve RLHF dersi](../yapay-zeka/index.html#ders=ft):** Örnek 3'te 30 DPO adımının "ot" ve "yem" ihtimallerini nasıl değiştirdiğini gör.

**Kodla dene**

`bilen`i 0.2 ve 0.5 yapıp karşılaştır:

```
from math import exp, log
bilen, egilim = 0.2, 0.7          # egilim: bilmeyen, hak vereni seçer
p = bilen + (1 - bilen) * (1 - egilim)
fark = log(p / (1 - p))           # hakemin öğrendiği puan farkı
for egitim in (1, 3, 10):
    print(egitim, round(1 / (1 + exp(-egitim * fark)), 2))
```

(Yağcılık eşiği ve hakem deneyi bu yazı için kurulan basit benzetimlerden; gerçek modellerin ölçümü değil. GPT-4o bilgisi OpenAI'ın kendi açıklamasından. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
