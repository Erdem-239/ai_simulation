# RNN'ler neden bugünkü dil modellerinde yok?

**Kısa cevap:** iki sorunu vardı. Uzun cümlede **baştaki kelimeyi unutuyordu**, bir de kelimeleri **tek tek** okuduğu için eğitimi **yavaştı.** Transformer ikisini de çözdü, yerini aldı. ChatGPT'nin sonundaki T harfi de Transformer'dan geliyor.

Oysa RNN (yinelemeli sinir ağı) bir zamanlar iyi bir çözümdü. Transformer'dan önce, sinir ağıyla kurulan dil modellerinin çoğu bu ailedendi. Yazıda önce **iyi yanını** göreceğiz: neye çareydi, hafızasını nasıl tutuyor, hatasından nasıl öğreniyor? Sonra o **iki soruna** geçeceğiz.

?= RNN, kelimeleri **sırayla** okuyup yanında **hafıza** taşıyan ağ. Sıra sorununu çözdü. Uzağı öğrenemediği ve yavaş eğitildiği için yerini Transformer'a bıraktı.
?? 1 · Neden doğdu?
? RNN neye çareydi? | **Kelime sırasını görememe derdine.** Önceki basit modeller kelimeleri sayıyor, hangisinin önce geldiğini bilmiyordu. | yazilar/img/mini-rnn-sorun.svg | !pahalı ama lezzetli → giderim ;; lezzetli ama pahalı → gitmem
? Sırayı nasıl hatırladı? | **Yanında hafıza taşıyarak.** Kelimeleri tek tek okur, her kelimede hafızasını yeniler. | yazilar/img/mini-rnn-cozdu.svg | !eski hafıza + yeni kelime ;; → yeni hafıza
?? 2 · Nasıl çalışıyor?
? Bir RNN hücresinin içinde ne var? | **Üç küçük işlem: çarp, topla, sıkıştır.** Yeni kelime (x) ile eski hafıza birleşir, yeni hafıza (h) çıkar. | yazilar/img/mini-rnn-nasil.svg | !hₜ = tanh(Wxh·xₜ + Whh·hₜ₋₁) ;; Whh = eski hafızanın ağırlığı
? RNN ailesinde kimler var? | **LSTM, GRU ve çift yönlü RNN.** Ayrıca aynı hücrenin beş kullanımı var, girdi ve cevap sayısı değişiyor. | yazilar/img/mini-rnn-cesit.svg | !yorum → tek karar: many-to-one ;; çeviri → çok kelime: many-to-many
? Örnek 1: son söz önemliyse ne öğrenir? | **Eskiyi unutmayı.** "Pahalı ama lezzetli"de karar sonda, ağ baştaki sözü kıstı. | yazilar/img/mini-rnn-unut.svg | !eskinin ağırlığı 1,20 → 0,36 ;; "olumlu" cevabı %49 → %98
? Örnek 2: ilk söz önemliyse ne öğrenir? | **Eskiyi hatırlamayı.** Bu kez karar baştaki kelimede, ağ onu sona kadar taşıdı. | yazilar/img/mini-rnn-hatirla.svg | !eskinin ağırlığı 0,20 → 2,31 ;; doğru cevap %50 → %98
?? 3 · Neden sahneden indi?
? Birinci neden: kaçıncı kelimede takılıyor? | **15 kelimeyi öğrendi, 20 kelimeyi öğrenemedi.** Hatanın uyarısı her kelimede kısılıyor, başa varmadan sönüyor. | yazilar/img/mini-rnn-tikan.svg | !19 kelime geride kalan uyarı: ;; milyonda 1,4
? Tek ayar neden yetmiyor? | **Çünkü aynı ayar her kelimeye uygulanıyor.** Oysa bir kelimeyi tutmak, ötekini silmek gerekir. | yazilar/img/mini-rnn-dugme.svg | !ağırlık büyük → yeniyi duymaz ;; ağırlık küçük → eskiyi unutur
? İkinci neden: eğitimi neden bu kadar yavaştı? | **Kelimeler sıra beklediği için.** Ekran kartı binlerce işi aynı anda yapabilir, RNN ona tek tek iş verir. | yazilar/img/mini-rnn-yavas.svg | !100. kelime, önceki 99 kelimeyi bekler
? Peki yerini kim aldı? | **Transformer.** Bütün kelimelere aynı anda bakıyor, iki sorunu da çözüyor. | yazilar/img/mini-rnn-cozum.svg | !RNN → LSTM → Attention → Transformer
?? 4 · Elinin altında dursun
? RNN'i anlatan formül ve terimler hangileri? | Yazının beş anahtar sözü (r: uyarının her kelimede çarpıldığı sayı): | yazilar/img/mini-terim.svg | !!h = gizli durum: ağın o ana kadarki hafızası ;; BPTT = hatayı son kelimeden ilk kelimeye taşımak ;; kaybolan gradyan = r < 1, uyarı söner ;; patlayan gradyan = r > 1, uyarı taşar ;; gradient clipping = taşan uyarının boyunu kısaltmak
? RNN'in yükselişini ve düşüşünü hangi makaleler yazdı? | **Yedi makale.** Tek birini okuyacaksan **Pascanu 2013**, unutma sorununu en açık o anlatıyor. | yazilar/img/mini-calisma.svg | !Elman 1990 → Transformer 2017
? Sönmeyi kendi gözümle nerede görürüm? | **Yazının sonundaki simülasyonda.** Ağırlığı çevir, uyarının nasıl söndüğünü izle. | yazilar/img/mini-ders.svg | !dene: Whh 0,5 · 20 kelime

## Neden doğdu?

### RNN neye çareydi?

**Kelime sırasını görememe derdine.** Ondan önceki basit modeller yalnız kelimeleri sayıyor, sırasına bakmıyordu.

Bunun neden dert olduğunu iki lokanta yorumunda görelim. Kelimeler aynı, sıra farklı, karar ters:

| Yorum | Ne demek istiyor? | Yalnız kelimeleri sayan model |
|---|---|---|
| pahalı ama **lezzetli** | tekrar giderim (olumlu) | pahalı 1, ama 1, lezzetli 1 |
| lezzetli ama **pahalı** | bir daha gitmem (olumsuz) | pahalı 1, ama 1, lezzetli 1 |

Sayan model için iki yorum da aynı. Biri müşteriyi geri getiriyor, öteki kaçırıyor, ama o farkı göremiyor. Sıradan bir sinir ağının da iki eksiği var:

- **Boyu sabit.** [XOR yazısındaki](#/xor) ağın tam iki girişi vardı, üçüncüsünü veremezdik.
- **Hafızası yok.** Bir girdiden ötekine hiçbir şey taşımaz, az önce ne gördüğünü bilmez.

### Sırayı nasıl hatırladı?

**Yanında bir hafıza taşıyarak.** RNN (recurrent neural network, yinelemeli sinir ağı) cümleyi kelime kelime okur ve her adımda bir sonrakine bir **hafıza** aktarır. Bu hafızanın adı **gizli durum**, harfi $h$. Zamana yayınca şöyle görünür:

![RNN zamana yayılmış: aynı hücre pahalı, ama, lezzetli kelimelerini sırayla okuyor, hafızayı sağa aktarıyor ve yukarıya cevap veriyor](yazilar/img/rnn-acik.svg)

Buradaki bütün kutular **aynı hücre.** Bu yüzden cümle istediği kadar uzayabilir, ağın büyümesi gerekmez. Aynı "lezzetli" kelimesi cümlenin başında gelirse başka, "pahalı ama"dan sonra gelirse başka bir iz bırakır. Fikrin en bilinen hâlini 1990'da Jeffrey Elman yayımladı.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Her boyda cümle okur | Uzaktaki kelimeyi hatırlamayı öğrenmekte zorlanır |
| Cümle uzayınca ağ büyümez, çünkü ağırlıklar paylaşılır | Kelimeleri sırayla işler, bu yüzden eğitimi yavaştır |
| Her kelimeyi öncekilerin ışığında okur | Tek yönlü hâli sonraki kelimeleri göremez |

Sağ sütunun ilk iki satırı, yazının ikinci yarısı.

## Nasıl çalışıyor?

### Bir RNN hücresinin içinde ne var?

**Üç küçük işlem: çarp, topla, sıkıştır.** Yeni kelime ile eski hafıza kendi ağırlıklarıyla çarpılıyor, toplanıyor, sonra tanh sonucu −1 ile 1 arasına sıkıştırıyor. Çıkan sayı yeni hafıza. Aynısı formülle: her $t$ adımında yeni hafıza $h_t$ ve cevap $ŷ_t$ şöyle hesaplanır:

$$h_t = tanh(W_{xh}·x_t + W_{hh}·h_{t-1} + b_h) ;; ŷ_t = σ(W_{hy}·h_t + b_y)$$

Burada $W_{xh}$, $W_{hh}$, $W_{hy}$, $b_h$ ve $b_y$ **bütün adımlarda aynı** kalan ağırlıklar, tanh ve $σ$ aktivasyon fonksiyonları. Hücrenin içi (sabit terimler $b$ çizilmedi):

![Bir RNN hücresi: eski hafıza Whh ile, yeni kelime Wxh ile çarpılır, toplanır, tanh'tan geçer ve yeni hafıza olur](yazilar/img/rnn-hucre.svg)

| Sembol | Nedir? | Ne işe yarar? |
|---|---|---|
| $x_t$ | t'inci kelimenin sayısı | yeni gelen bilgi |
| $h_{t-1}$ | önceki adımın hafızası | o ana kadarki iz |
| $W_{xh}$ | yeni kelimenin ağırlığı | yeniye ne kadar kulak verilecek? |
| $W_{hh}$ | eski hafızanın ağırlığı | **geçmişin ses düğmesi:** açarsan uzun duyulur, kısarsan çabuk silinir |
| tanh | −1 ile 1 arasına sıkıştırır | hafıza taşmasın diye, çünkü her adımda yeniden çarpılıyor |
| $W_{hy}$ ve $σ$ | hafızayı 0 ile 1 arasına çevirir | "yüzde kaç olumlu?" |

**Bütün hikâye $W_{hh}$'de.** Aşağıda ağın onu bir kez kısmayı, bir kez açmayı öğrendiğini göreceğiz.

(Bazı kaynaklar $h$ yerine $a$, $W_{hh}$ yerine $W_{aa}$ yazar; aynı şey. Aşağıdaki örneklerde sadelik için $b$'ler 0 ve her şey tek bir sayı. Gerçek ağda $h$ yüzlerce sayıdır, $W$'ler de birer tablo.)

### RNN ailesinde kimler var?

**En ünlü akrabaları LSTM, GRU ve çift yönlü RNN.** Onlara birazdan geleceğiz. Önce aynı hücrenin beş kullanımı: hücre aynı kalır, **kaç girdi verip kaç cevap istediğimiz** değişir:

![one-to-one: tek girdi tek cevap. one-to-many: tek girdi, kelime kelime cevap. many-to-one: üç kelime, tek cevap. many-to-many: her kelimede cevap ya da önce hepsini oku, sonra yaz](yazilar/img/rnn-cesit.svg)

| Tür | Girdi → cevap | Örnek |
|---|---|---|
| **One-to-one** | 1 → 1 | sıradan sinir ağı; taşınacak geçmiş yok |
| **One-to-many** | 1 → çok | resme bakıp altına cümle yazmak |
| **Many-to-one** | çok → 1 | yorum olumlu mu? Bu yazının örnekleri böyle |
| **Many-to-many,** her adımda | çok → aynı sayıda | dil modeli: her kelimede sıradakini tahmin eder |
| **Many-to-many,** önce oku sonra yaz | çok → başka sayıda | çeviri, çünkü iki dilde kelime sayısı tutmaz (encoder-decoder) |

**Hücreye göre.** Ünlü akrabaları:

| Ad | Farkı | Neden var? |
|---|---|---|
| **Çift yönlü** (bidirectional) | ikinci bir ağ cümleyi tersten okur | "yüz lira" ile "yüz ifadesi"ni sonraki kelime ayırır |
| **LSTM** (1997) | ayrı bir hafıza hattı ve kapılar | uzağı taşıyabilmek |
| **GRU** (2014) | iki kapı, daha az ağırlık | aynı fikrin sadesi |

Çift yönlü olan yazı üretmeye uymaz, çünkü gelecek kelimeler henüz yoktur.

### Örnek 1: son söz önemliyse ne öğrenir?

**Eskiyi unutmayı öğrenir.** "Pahalı ama lezzetli" yorumunda karar sondaki kelimede. Ağın bunu nasıl öğrendiğini küçük sayılarla, adım adım izleyelim.

**Görev.** Yorum olumlu mu? pahalı = −1, ama = 0, lezzetli = +1. Ağ henüz bir şey öğrenmedi, ağırlıkları kafadan atılmış: $W_{xh}$ = 0,5, $W_{hh}$ = 1,2, $W_{hy}$ = 0,5.

**1. İleri yol.** Formülü üç kelimede sırayla uygula:

```
h₁ = tanh(0,5·(−1) + 1,2·0)      = −0,462
h₂ = tanh(0,5·0    + 1,2·−0,462) = −0,504
h₃ = tanh(0,5·1    + 1,2·−0,504) = −0,104
ŷ  = σ(0,5·−0,104)               =  0,487
```

![İleri yol: h1 eksi 0,462, h2 eksi 0,504, h3 eksi 0,104, tahmin 0,49. Aynı ağırlıklar her kelimede kullanılıyor](yazilar/img/rnn-ileri.svg)

Ağ "%49 olumlu" dedi. "Lezzetli" geldiği hâlde hafıza **eksi** kaldı, çünkü $W_{hh}$ 1'den büyük ve "pahalı"nın izini silmeden taşıyor.

**2. Hata** (loss). Cevabın istenenden ne kadar uzak olduğu:

$$L = −[ y·ln ŷ + (1 − y)·ln(1 − ŷ) ]$$

Burada $y$ istenen cevap. Bizde $y$ = 1, bu yüzden $L$ = −ln 0,487 = 0,72. Tam doğru cevapta 0 olurdu.

**3. Geri yol** (BPTT, zamanda geri yayılım). Ağ, hangi ağırlığı ne kadar değiştireceğini hatayı **sondan başa** taşıyarak bulur. Taşınan uyarının harfi $δ$:

$$δ_T = (ŷ − y)·W_{hy}·(1 − h_T^2) ;; δ_{t-1} = δ_t·W_{hh}·(1 − h_{t-1}^2)$$

Soldaki son kelimenin ($T$) uyarısı, sağdaki bir kelime geriye geçiş. Geriye giderken de $W_{hh}$ ile çarpılır, çünkü hafıza ileri giderken o yoldan geçmişti:

```
δ₃ = (0,487 − 1) · 0,5 · 0,989  =  −0,254      lezzetli
δ₂ = −0,254 · 1,2 · 0,746       =  −0,227      ama
δ₁ = −0,227 · 1,2 · 0,786       =  −0,214      pahalı
```

![Geri yol: hata lezzetli kelimesinde eksi 0,254, ama kelimesinde eksi 0,227, pahalı kelimesinde eksi 0,214. Aradaki çarpanlar 0,895 ve 0,944](yazilar/img/rnn-geri.svg)

**4. Ağırlığın payı.** Aynı $W_{hh}$ her adımda kullanıldığı için paylar toplanır:

$$\frac{∂L}{∂W_{hh}} = Σ_t δ_t·h_{t-1} = 0,105 + 0,128 = +0,233$$

Sonuç artı: "$W_{hh}$ büyürse hata da büyür". O hâlde $W_{hh}$ **küçülmeli.** Gözle gördüğümüz sorunu ağ bu sayıyla gördü.

**5. Sonuç.** Ağa dört yorum ve doğru cevapları gösterildi: "pahalı ama lezzetli" ve "lezzetli ama lezzetli" olumlu, "lezzetli ama pahalı" ve "pahalı ama pahalı" olumsuz. Dördünü okuyup ağırlıklarını bir kez güncellemesine **bir tur** diyoruz. 100 tur sonra:

| | Önce | 100 tur sonra |
|---|---|---|
| $W_{hh}$ (eski hafıza) | 1,20 | **0,36** |
| $W_{xh}$ (yeni kelime) | 0,50 | **2,11** |
| "pahalı ama lezzetli" | %49 olumlu | **%98** olumlu |
| "lezzetli ama pahalı" | %51 olumlu | **%2** olumlu |

![Eğitimden önce hafıza eksi 0,46, eksi 0,50, eksi 0,10 ve sonuç yüzde 49. Eğitimden sonra eksi 0,97, eksi 0,33, artı 0,96 ve sonuç yüzde 98](yazilar/img/rnn-yorum.svg)

**"Unutmayı öğrendi" ne demek?** Bir kelimeyi silmeyi ezberlemedi, **eskiye ne kadar kulak vereceğini** ayarladı. Biri sana "Sağa dön… yok yok, **sola dön**" derse son söylediğine uyarsın; ağ da $W_{hh}$'yi kısarak aynısını yaptı. "Pahalı"nın izi "ama"da üçte birine iniyor (−0,97'den −0,33'e), "lezzetli" baskın çıkıyor.

### Örnek 2: ilk söz önemliyse ne öğrenir?

**Eskiyi hatırlamayı öğrenir.** Örnek 1'de karar son kelimedeydi, ağ eskiyi unuttu. Aynı lokantada bu kez karar **ilk** kelimede: "Lezzetli, bir de…" diye başlayıp uzayan bir yorum.

**Görev.** İlk kelimeye göre karar ver: "**lezzetli** … …" → olumlu, "**pahalı** … …" → olumsuz. Lezzetli = +1, pahalı = −1, aradaki boş kelimeler 0. Cevap yalnız **ilk kelimede**, o yüzden ağ onu sonuna kadar tutmak zorunda.

**Başlangıç.** $W_{hh}$'yi bilerek küçük, 0,2 yaptım; hatırlamayı baştan bilse öğrendiğini göremezdik. "Lezzetli"nin izi hemen sönüyor: 0,46 → 0,09 → 0,02. Cevap %50, yani yazı tura.

**Ağırlığın payı.** Aynı formül, bu kez **eksi** çıkıyor, çünkü hata az hatırlamaktan doğuyor:

$$\frac{∂L}{∂W_{hh}} = −0,023 − 0,023 = −0,046$$

O hâlde $W_{hh}$ **büyümeli:**

| Tur | $W_{hh}$ | Doğru cevap |
|---|---|---|
| 0 | 0,20 | %50 |
| 10 | 0,66 | %54 |
| 20 | 1,61 | %80 |
| 100 | **2,31** | **%98** |

Aynı kural, iki zıt sonuç: birinde ağ **unutmayı**, ötekinde **hatırlamayı** öğrendi. İkisine de "bir kelime, sonra iki boşluk" okutunca fark görünüyor:

![İlk kelimenin hafızadaki izi: unutan ağda 0,97'den 0,12'ye düşüyor, hatırlayan ağda 0,81'den 0,98'e çıkıyor](yazilar/img/rnn-hafiza.svg)

## Neden sahneden indi?

Buraya kadar RNN işini yaptı: üç kelimelik yorumu anladı, gerekince unuttu, gerekince hatırladı. Baştaki iki sorun **cümle uzayınca** ortaya çıkıyor.

### Birinci neden: kaçıncı kelimede takılıyor?

**Bizim deneyde 15 kelimeyi öğrendi, 20 kelimeyi öğrenemedi.** Önceki örneklerde yorumlar üç kelimeydi. Gerçek yorumlar daha uzun:

> **Lezzetliydi**, hafta sonu kalabalık olsa da arkadaşlarla gittiğimiz ve uzun uzun oturduğumuz o köşedeki küçük lokantanın yemekleri.

"Beğenmiş mi?" sorusunun cevabı en başta.

**Deney.** Örnek 2'deki görevi uzatıyorum: baştaki kelimeyle sondaki sorunun arasına giderek daha çok **boş kelime** giriyor. Boş, çünkü yalnızca mesafenin etkisini görmek istiyorum.

- **Ağa verdiğim:** ilk kelimesi "lezzetli" ya da "pahalı", gerisi boş olan yorumlar
- **Ondan istediğim:** sonda, baştaki kelimeyi hatırlayıp karar vermesi: başta "lezzetli" varsa olumlu, "pahalı" varsa olumsuz
- **Başarı ölçüsü:** doğru cevaba verdiği olasılık. %50 yazı tura, %100 tam emin

![3, 10, 15 ve 20 kelimelik cümleler: hepsi lezzetli ile başlıyor, ardından boş kelimeler geliyor, sonda soru var](yazilar/img/rnn-uzat.svg)

Her uzunluk için aynı noktadan ($W_{hh}$ = 0,5) başlayan **yeni** bir ağı 1.500 tur eğittim. Aşağıda her çizgi bir cümle uzunluğu; yükseliyorsa ağ öğreniyor, %50'de kalıyorsa öğrenemiyor:

![10 ve 15 kelimede ağ öğreniyor, 20 kelimede 1500 tur boyunca yüzde 50'de kalıyor](yazilar/img/rnn-uzunluk.svg)

10 kelimeyi hemen, 15 kelimeyi uzun bir bocalamadan sonra öğrendi. **20 kelimede hiç öğrenemedi.**

**Kaybolan gradyan** (vanishing gradient). Neden, geri yol formülünde saklı. Uyarı her kelimede aynı çarpanla, $r$ ile çarpılıyor:

$$r = W_{hh}·(1 − h^2) ;; n\ kelime\ geriye\ uyarı ≈ r^n$$

$r$ 1'den küçükse uyarı yolda sönüyor. $W_{hh}$ = 0,5 ile başlayan ağda "lezzetli"ye ulaşan, **milyonda 1,4** (yalnız 0,5 ile çarpılsa milyonda 1,9 kalırdı, tanh'ın eğimi de biraz kısıyor):

| Kaç kelime geride? | Kalan uyarı |
|---|---|
| 0 (son kelime) | 1 |
| 5 | 0,03 |
| 10 | 0,001 |
| 19 ("lezzetli") | 0,0000014 |

Bir ağırlık ancak kendisine ulaşan uyarı kadar değişir. Bu yüzden $W_{hh}$ 1.500 turda 0,500'den ancak 0,516'ya geldi. Kısır döngü: küçük olduğu için uyarı ulaşmıyor, uyarı ulaşmadığı için büyüyemiyor.

**Kaybolan mı, patlayan mı?** 1'den azıcık sapmak bile yetiyor, çünkü aynı sayı kendisiyle defalarca çarpılıyor:

![r 0,5 ise sinyal 20 adımda milyonda bire iniyor, 0,9 ise 0,12'ye. r 1,1 ise 6,7 katına, 1,5 ise 3 bin katına çıkıyor](yazilar/img/rnn-sonme.svg)

| | $r$ < 1 | $r$ > 1 |
|---|---|---|
| **Adı** | kaybolan gradyan | patlayan gradyan |
| **20 adım sonra** | $r$ = 0,9 → 0,12 | $r$ = 1,5 → 3.325 |
| **Ne olur?** | uzak kelime öğrenilemez | ağırlıklar savrulur |
| **Çare** | kapılar (LSTM, GRU) | uyarının boyunu kısaltmak (gradient clipping) |

Pratikte sönme daha sık görülür, çünkü $1 − h^2$ hiçbir zaman 1'i geçemez, uyarıyı ancak kısabilir. Bu sayı tanh eğrisinin eğimi; hafıza doldukça eğri düzleşiyor:

![tanh eğrisi ve eğimi: ortada eğim 1, uçlarda sıfıra yakın](yazilar/img/rnn-tanh.svg)

**Peki tam kaçıncı kelimede?** Tek bir sınır yok, başlangıç ağırlığına göre değişiyor. $W_{hh}$ 1'e yakın başlarsa uyarı daha az kısılır, ağ daha uzağı öğrenir:

![Öğrenemediği ilk uzunluk: Whh 0,2 ile başlayınca 9 kelime, 0,5 ile 19, 0,8 ile 63, 0,9 ile yaklaşık 160](yazilar/img/rnn-esik.svg)

(Tek nöronlu bir oyuncağın sayıları. Gerçek cümlede iş daha zor, çünkü araya giren her kelime hafızayı ayrıca değiştirir.)

> RNN'in derdi hafızasının olmaması değil, uzaktaki şeyi hatırlaması gerektiğini öğrenememesi.

### Tek ayar neden yetmiyor?

**Çünkü aynı ayar her kelimeye uygulanıyor.** Düğme dediğimiz şey $W_{hh}$, yani eski hafızanın ağırlığı. Uzağı hatırlasın diye onu büyük tutsak olmaz mı? Olmaz, ağ **eskiye takılır:** eski kelime hafızayı doldurur ve yeni gelene yer kalmaz. İki örnekte eğittiğimiz ağlara, iki önemli kelimesi olan bir yorum okuttum: başta "lezzetli", sonda "pahalı":

![Whh büyükken hafıza sonda hâlâ artı 0,81, yani lezzetli; küçükken eksi 0,97, yani yalnızca pahalı](yazilar/img/rnn-dugme.svg)

Sorun düğmenin **değerinde** değil, **tek** olmasında. Aynı ayar her kelimeye uygulanıyor, oysa ikisi ayrı şey istiyor:

| Gelen kelime | Gereken | RNN'in yaptığı |
|---|---|---|
| boş kelime | eskiyi tut | aynı $W_{hh}$ |
| önemli kelime | yenisini yaz | aynı $W_{hh}$ |

Bu ihtiyaca iki büyük fikir cevap verdi. **LSTM:** "Düğme her kelimede yeniden ayarlansın." **Attention:** "Hiç taşımayalım, gerekince dönüp bakalım."

### İkinci neden: eğitimi neden bu kadar yavaştı?

**Kelimeler sıra beklediği için.** Birinci neden öğrenmeyle ilgiliydi, bu ise hızla. Her hafıza bir öncekini bekliyor:

$$h_{100} ← h_{99} ← h_{98} ← … ← h_1$$

Ekran kartları ise hızını aynı anda binlerce işlem yapmaktan alır. Kelimeler sıra beklediği için bu gücün çoğu boşta kalıyor, milyarlarca kelimelik eğitim de çok pahalıya geliyor.

### Peki yerini kim aldı?

**Transformer.** Ama bir anda olmadı. Her model bir öncekinin tıkandığı yeri açtı:

![RNN 1990, LSTM 1997, Attention 2014, Transformer 2017. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/rnn-zincir.svg)

| Ad | Hangi derde? | Nasıl? |
|---|---|---|
| **LSTM** (1997) | sönen uyarı, tek ayar | ayrı bir defter ve her kelimede ayarlanan kapılar |
| **Attention** (2014) | sabit boya sığmayan hafıza | gerekince eski kelimelere dönüp bakmak |
| **Transformer** (2017) | sıra beklemek | taşımayı tamamen bırakmak |

Dil modellerinde RNN'in yerini alan sonuncusu. Yan yana koyunca:

| | RNN | Transformer |
|---|---|---|
| **İlk kelimeye uzaklık** | $n$ adım | 1 adım |
| **Eğitimde aynı anda** | 1 kelime | bütün kelimeler |
| **Cümle uzayınca maliyet** | $n$ ile artar | $n^2$ ile artar |

**Başlıktaki sorunun cevabı bu tablo.** RNN'ler bugünkü dil modellerinde yok, çünkü uzaktaki kelimeyi öğrenmekte zorlanıyorlar ve eğitimde kelimeleri aynı anda işleyemiyorlar. Son satır ise Transformer'ın bedeli: her kelime bütün kelimelere baktığı için attention'ın işi $n^2$ ile büyüyor. Bu yüzden RNN fikri tamamen rafa kalkmadı; Mamba gibi modeller onu başka bir biçimde yeniden deniyor.

Zincirin bir sonraki halkası **LSTM.** Ama önce sürekli karşımıza çıkan tanh'a, yani **aktivasyon fonksiyonlarına** kısa bir uğrayacağız.

## Elinin altında dursun

### RNN'i anlatan formül ve terimler hangileri?

Beş formül ve altı terim, yazının tamamını taşıyor. Önce formüller:

| Formül | Ne söylüyor? |
|---|---|
| $h_t = tanh(W_{xh}·x_t + W_{hh}·h_{t-1})$ | yeni hafıza = yeni kelime + eski hafıza |
| $ŷ = σ(W_{hy}·h_T)$ | son hafızadan cevap |
| $δ_{t-1} = δ_t·W_{hh}·(1 − h_{t-1}^2)$ | uyarı bir kelime geriye giderken |
| $∂L/∂W_{hh} = Σ_t δ_t·h_{t-1}$ | $W_{hh}$'yi ne yöne iteceğiz? |
| $uyarı ≈ r^n$ | $n$ kelime geride ne kalıyor? |

| Terim | Anlamı |
|---|---|
| **Gizli durum** (hidden state) | ağın o ana kadar okuduklarından taşıdığı hafıza |
| **Ağırlık paylaşımı** | her adımda aynı $W$'ler; cümle bu yüzden her boyda olabilir |
| **BPTT** | hatayı son kelimeden ilk kelimeye taşımak |
| **Kaybolan / patlayan gradyan** | uyarının yolda sönmesi / taşması |
| **Gradient clipping** | taşan uyarının boyunu kısaltmak |
| **Uzun vadeli bağ** (long-term dependency) | cevabın çok gerideki bir kelimede olması |

### RNN'in yükselişini ve düşüşünü hangi makaleler yazdı?

Bu yedi makale, eskiden yeniye:

- **Elman (1990)**, "Finding Structure in Time". Bugün bildiğimiz sade RNN'i tanıttı; ağ kelimeleri sırayla okuyarak dilin yapısından ipuçları çıkardı.
- **Werbos (1990)**, "Backpropagation Through Time: What It Does and How to Do It". Hatayı zamanda geriye taşımanın hesabını açıkça anlattı.
- **Bengio, Simard, Frasconi (1994)**, "Learning Long-Term Dependencies with Gradient Descent is Difficult". Uzak bağların neden öğrenilemediğini gösterdi. Bu yazıdaki 20 kelime deneyinin arkasındaki fikir.
- **Mikolov ve arkadaşları (2010)**, [Recurrent neural network based language model](https://www.isca-archive.org/interspeech_2010/mikolov10_interspeech.html). RNN'i dil modeli yaptı: birkaç RNN birlikte, dönemin güçlü bir kelime sayma modelinin perplexity'sini (şaşırma ölçüsü) yaklaşık yarıya indirdi.
- **Pascanu, Mikolov, Bengio (2013)**, [On the difficulty of training recurrent neural networks](https://arxiv.org/abs/1211.5063). Sönme ve patlamayı inceledi, patlama için gradient clipping'i önerdi.
- **Cho ve arkadaşları (2014)**, [RNN Encoder-Decoder](https://arxiv.org/abs/1406.1078). "Önce oku, sonra yaz" düzenini ve sonradan GRU denen hücreyi getirdi.
- **Vaswani ve arkadaşları (2017)**, [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Transformer; dil modellerinde RNN'in yerini aldı.

Hepsini okuyacak vaktin yoksa **Pascanu 2013** ile başla, çünkü bu yazının ikinci yarısı doğrudan onun konusu.

### Sönmeyi kendi gözümle nerede görürüm?

{{iframe ../blog/sim/index.html#rnn 510}}

Yukarıdaki simülasyonda $W_{hh}$'yi 0,5'te bırakıp cümleyi uzat: iz de uyarı da sönüyor. Sonra 2'ye çıkar: iz kalıyor, ama uyarı yine sönüyor. Tek bir ayarın neden yetmediği burada açıkça görünüyor.

**İlgili dersler**

- **[RNN dersi](../yapay-zeka/index.html#ders=rnn):** hücreyi canlı oynat, "Sinyal zamanda neden küçülüyor?" adımında sönmeyi izle. One-to-many ve many-to-many türlerinin çizimleri de orada.
- **[RNN 3B mimari](../yapay-zeka/harita/rnn-3b.html):** aynı hesabı tablolarıyla adım adım gez.
- **[XOR dersi](../yapay-zeka/index.html#ders=xor):** RNN'den önceki adım: hafızasız bir ağ nasıl öğreniyor?

**Kodla dene**

20 kelimede uyarının ne kadar kaldığını hesapla, sonra Whh'yi 0,8 yap:

```
from math import tanh
Wxh, Whh, n = 0.5, 0.5, 20
h, r = tanh(Wxh * 1), 1        # ilk kelime 1, sonrakiler 0
for _ in range(n - 1):
    r *= Whh * (1 - h*h)       # geriye giden yolun çarpanı
    h = tanh(Whh * h)
print(r)                       # 0.0000014
```

(Sayılar bu yazı için yapılan küçük deneylerden. Küçük, tek nöronlu bir ağ; ayarlar değişirse sınırlar da değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
