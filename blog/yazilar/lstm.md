# LSTM, dil modellerine unutmayı nasıl öğretti?

RNN'in elinde geçmiş için **tek bir ayar düğmesi** vardı: açarsa eskiye takılıyor, kısarsa unutuyordu. LSTM o düğmeyi her kelimede yeniden ayarlanan **kapılara** çevirdi. Bu yazıda tek nöronlu bir LSTM'e alışveriş listesi okutuyoruz: neyi yazacağını, neyi atlayacağını ve en önemlisi **ne zaman sileceğini** nasıl öğrendi, nerede tıkanıyor?

?= LSTM, RNN'in tek düğmesini kelimeye bakan **üç kapıya** çevirdi ve yanına bir **defter** koydu. Böylece neyi tutup neyi sileceğini öğrendi.
?? 1 · Neden doğdu?
? Unutmak neden işe yarar? | Eskiyen bilgi silinmezse **yeni cevabı bozar.** | yazilar/img/mini-lstm-is.svg | !iyi hafıza = tutmak + silmek
? RNN neden doğru unutamıyordu? | **Çünkü** tek düğmesi vardı ve her kelimeye aynı ayarı uyguluyordu. | yazilar/img/mini-lstm-sorun.svg | !Whh: bütün kelimelerde aynı
?? 2 · Nasıl çalışıyor?
? LSTM neyi farklı yaptı? | Hafızayı baştan yazmak yerine **deftere ekledi.** Uyarı bu yüzden sönmeden taşınıyor. | yazilar/img/mini-lstm-cozdu.svg | !40 kelime sonra kalan ;; RNN (0,5): trilyonda 1 ;; LSTM (0,99): 0,67
? Kapılar içeride ne hesaplıyor? | Bir defter (c), üç kapı: **tut, yaz, söyle.** Kapı 0 ise kapalı, 1 ise açık. | yazilar/img/mini-lstm-nasil.svg | !c = tut·c + yaz·yeni ;; h = söyle·tanh(c)
? Unutma kapısı baştan beri var mıydı? | Hayır, sonradan eklendi. **Çünkü** hiç bitmeyen metinde defter taşıyordu. | yazilar/img/mini-lstm-cesit.svg | !!1997: silemiyor ;; sonra: unutma kapısı ;; GRU: iki kapı
?? 3 · Örneklerle
? Örnek 1: önce tutmayı öğreniyor | Yaz kapısı elmada açılıyor, armutta **kapanıyor.** | yazilar/img/mini-lstm-ornek1.svg | !3 elma → 5 armut → 2 elma ;; cevap: 3 → 3 → 5
? Örnek 2: sonra silmeyi öğreniyor | Yeni liste gelince defteri siliyor, **çünkü** eskisi kalırsa cevap yanlış çıkar. | yazilar/img/mini-lstm-ornek2.svg | !tut kapısı 0,64 → 0,001
?? 4 · Sınırı ve sonrası
? Defter nereye kadar yetiyor? | Kapı açık başlarsa çok uzağa. Ama defterin **boyu sabit.** | yazilar/img/mini-lstm-tikan.svg | !açık başla: 300 kelime ✓ ;; yarı açık başla: 13'te takılır
? Defterin yerini ne aldı? | Deftere sığdırmak yerine kelimelere **dönüp bakıyorlar.** | yazilar/img/mini-lstm-cozum.svg | !LSTM → attention → Transformer
?? 5 · Elinin altında dursun
? Kapıların dilini hangi terimler açıyor? | En önemlisi defter satırı, **çünkü** uzağı taşıyan oradaki artı işareti: | yazilar/img/mini-terim.svg | !!kapı = σ(W·[xₜ, hₜ₋₁] + b): ne kadar açık? ;; hücre durumu (c) = defter ;; gizli durum (h) = o anki not ;; forget / input / output gate = tut / yaz / söyle ;; forget bias = tut kapısını baştan açık tutan sayı
? Unutma kapısının hikâyesini hangi makaleler yazdı? | Tek makale okuyacaksan **Greff 2015**, **çünkü** parçaları söküp hangisinin gerektiğini gösteriyor. | yazilar/img/mini-calisma.svg | !1997 → Transformer 2017
? Kapıları kendim nerede açıp kaparım? | Kapıları elle ayarladığın simülasyonda, LSTM dersinde ve 3B mimaride. | yazilar/img/mini-ders.svg | !dene: tut kapısını kıs

## Neden doğdu?

### Unutmak neden işe yarar?

**Görev.** Telefonda biri sana alışveriş listesi okuyor. Sen elmaları almakla görevlisin:

> 3 elma, 5 armut, 2 elma… dur, vazgeçtim, **yeni liste:** 4 elma, 6 armut.

Farkına varmadan üç şey yaparsın. Elmayı **yazar**, armudu **atlar**, "yeni liste" denince eskisini **silersin.** Sonda "kaç elma?" diye sorulunca da 4 dersin.

Silmeseydin 5 elma defterde kalır, cevabın **9** olurdu. Hiçbir şeyi unutmayan bir hafıza iyi bir hafıza değil: eskiyen bilgi yeni cevabı bozuyor.

LSTM'in yaptığı tam olarak bu: kelime kelime okurken **neyi yazacağına, neyi tutacağına, neyi sileceğine** karar vermek. Bu sayede uzun bir metinde işine yarayanı taşıyabiliyor.

### RNN neden doğru unutamıyordu?

**Formül.** RNN'in hafızası her kelimede baştan hesaplanıyordu:

$$h_t = tanh(W_{xh}·x_t + W_{hh}·h_{t-1})$$

Burada $W_{hh}$, [RNN yazısındaki](#/rnn) ses düğmesi. İki derdi vardı:

- **Her kelimeye aynı ayar.** Armutta "dokunma", elmada "ekle", yeni listede "sil" demek gerekiyor. Tek düğme üçünü birden söyleyemez.
- **Uyarı yolda sönüyordu.** Hata geriye giderken her adımda $W_{hh}$ ve tanh'ın eğimiyle çarpıldığı için baştaki kelimeye ulaşamıyordu. Bizim küçük ağ 20 kelimede takılmıştı.

**Tanım.** LSTM'i (long short-term memory) 1997'de Sepp Hochreiter ve Jürgen Schmidhuber ikinci dert için önerdi. Adı "uzun kısa süreli bellek" demek: RNN'in çabuk silinen kısa notunu **uzun süre taşıyabilen** bir hücre.

## Nasıl çalışıyor?

### LSTM neyi farklı yaptı?

İki derde iki ayrı çözüm getirdi.

**Birinci dert, tek ayar.** RNN'de $W_{hh}$ bütün kelimelerde aynıydı. LSTM sabit bir sayı yerine, değerini **o anki kelimeye bakarak hesaplayan** kapılar koydu:

![RNN elma, armut ve yeni listede aynı Whh sayısını kullanıyor. LSTM elmada yazıyor, armutta atlıyor, yeni listede siliyor](yazilar/img/lstm-cozdu.svg)

**İkinci dert, sönen uyarı.** RNN'de hafıza her kelimede yeniden hesaplanıyor, uyarı da geri dönerken bu hesabın içinden geçip kısılıyordu. LSTM hafızayı ayrı bir **deftere** taşıdı ve onu baştan yazmak yerine **üstüne ekledi:**

$$RNN:\ h_t = tanh(… + W_{hh}·h_{t-1}) ;; LSTM:\ c_t = tut·c_{t-1} + yeni\ bilgi$$

Soldaki her adımda ezilir. Sağdaki, tut 1'e yakınsa **kalır.**

Defterin yolunda tanh ve ağırlık çarpımı olmadığı için uyarı da neredeyse kısılmadan geri dönebiliyor.

(İlk LSTM 1997'de ikinci derdi çözdü ve kapıları getirdi. Silme kapısı birkaç yıl sonra eklendi, hikâyesi biraz aşağıda.)

### Kapılar içeride ne hesaplıyor?

Şimdi hücrenin içine bakalım. LSTM iki şey taşır: **defter** ($c$) ve o an söylediği **not** ($h$):

![Bir LSTM hücresi: eski defter önce tut kapısıyla çarpılır, sonra yaz kapısından geçen bilgi eklenir, söyle kapısı defterden o anki notu çıkarır](yazilar/img/lstm-hucre.svg)

**Kapılar:**

| Kapı | Formül | 0 ise | 1 ise |
|---|---|---|---|
| **tut** (forget) | $σ(W_t·[x_t, h_{t-1}] + b_t)$ | sil | olduğu gibi tut |
| **yaz** (input) | $σ(W_y·[x_t, h_{t-1}] + b_y)$ | atla | tamamını yaz |
| **söyle** (output) | $σ(W_s·[x_t, h_{t-1}] + b_s)$ | sus | tamamını söyle |
| **yeni** (candidate) | $tanh(W_c·[x_t, h_{t-1}] + b_c)$ |  |  |

**Defter ve not:**

$$c_t = tut·c_{t-1} + yaz·yeni ;; h_t = söyle·tanh(c_t)$$

Burada $x_t$ t'inci kelime, $h_{t-1}$ önceki adımın notu; kapılar ikisine birden bakar. $W$'ler ve $b$'ler öğrenilen ağırlıklar. Her kapının kendi takımı var, çünkü her biri başka bir soruya cevap veriyor. $σ$ (sigmoid) sonucu 0 ile 1 arasına sığdırır; kapıda onun kullanılması bundan.

**Neden uzağı taşıyor?** Asıl numara defter satırındaki **artı işareti.** Ekleme uyarıyı kısmadığı için geriye giden yolda, defter boyunca yalnızca **tut** ile çarpma kalıyor:

|  | Her adımda çarpan | 40 kelime sonra kalan |
|---|---|---|
| **RNN** | 0,5 | trilyonda 1 |
| **LSTM** | tut = 0,99 | **0,67** |

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Uyarı defter boyunca neredeyse kısılmaz, uzağı öğrenir | Defterin boyu sabit, uzun metinde sıkışır |
| Neyi yazıp neyi sileceğine kelimeye bakarak karar verir | Kelimeleri hâlâ sırayla okur, eğitimi yavaş |
| Alakasız kelimeyi atlayabilir | Aynı boydaki RNN'den dört kat çok ağırlık taşır |

(İngilizce kaynaklarda tut kapısı "forget gate", yani unutma kapısı diye geçer. Adı ters duruyor: 1 olunca unutmaz, tutar. O yüzden burada tut diyorum. Yaz "input gate", söyle "output gate" demek.)

### Unutma kapısı baştan beri var mıydı?

Aileyi birbirinden ayıran, kaç kapısı olduğu ve hangi soruyu sorduğu:

![RNN'de kapı yok. 1997'deki LSTM'de yaz ve söyle var. Bugünkü LSTM'de tut da var. GRU'da iki kapı var](yazilar/img/lstm-cesit.svg)

| Tür | Farkı |
|---|---|
| **1997'deki ilk LSTM** | silme kapısı yoktu, defter yalnızca birikiyordu. Uzağı taşımak için yeterliydi, ama metin hiç bitmiyorsa defter dolup taşıyordu. |
| **Bugünkü LSTM** | Felix Gers ve arkadaşları 1999-2000'de **unutma kapısını** ekledi. Bugün LSTM denince bu anlaşılıyor. |
| **GRU (2014)** | defter ile notu birleştirir, tut ve yaz'ı tek kapıya indirir: ne kadar tutarsa o kadar az yazar. Dört ağırlık takımı yerine üç taşıdığı için dörtte bir daha hafif. |
| **Çift yönlü LSTM** | biri baştan, biri sondan okuyan iki LSTM. Kelimenin sonrasını da gördüğü için metin **anlama** işlerinde kullanılır, yazı üretmede kullanılmaz. |

RNN'deki one-to-many, many-to-many gibi kullanımların hepsi LSTM ile de yapılır, çünkü değişen yalnızca hücrenin içi.

## Örneklerle

### Örnek 1: önce tutmayı öğreniyor

**Görev.** Tek nöronlu bir LSTM'e baştaki listeyi okutalım. Ağ her satırda üç sayı görüyor: **miktar**, **elma mı?** (1 ya da 0) ve **yeni liste mi?** (1 ya da 0). Miktarları 10'a böldüm, çünkü tanh büyük sayılarda doyuyor.

Ağı rastgele listelerle 12.000 tur eğittim. Ona "armudu atla" ya da "yeni listede sil" gibi bir kural vermedim, yalnızca her listenin doğru cevabını gösterdim. Eğitim bitince kapıları şöyle açıp kapıyor:

![Tut kapısı elma ve armutta 0,94-0,99, yeni listede 0,001. Yaz kapısı elmada 0,16, armutta 0,004. Cevap 3,2, 3,1, 5,1, 0, 4, 4](yazilar/img/lstm-liste.svg)

İlk üç satırı elle izleyelim. Defter küçük sayılar tutuyor; sonda yaklaşık 58 ile çarpılınca elmaya dönüyor:

```
3 elma    c = 0,943 · 0      + 0,158 · 0,333    = 0,053    3 elma
5 armut   c = 0,992 · 0,053  + 0,004 · (−0,035) = 0,052    hâlâ 3
2 elma    c = 0,956 · 0,052  + 0,156 · 0,236    = 0,087    5 elma
```

- **Elmada** yaz kapısı 0,16 açıldı ve miktar deftere eklendi.
- **Armutta** yaz kapısı 0,004'e indi. Yani 5 sayısı kapıda kaldı, çünkü elma değildi. Tut kapısı da 0,99 olduğu için eski bilgi bozulmadı.

RNN'in zorlandığı tam olarak buydu: **boşta tutmak, önemlide yazmak.** Kapı kelimeye baktığı için ikisi aynı ağda yan yana durabiliyor.

**Peki daha uzun listede?** İşi zorlaştırdım:

- **Ağa verdiğim:** 40 sayılık bir liste. Yalnızca ikisi işaretli: 0,3 · 0,8 · **0,5** · 0,1 · … · **0,2** · 0,9
- **Ondan istediğim:** sonda, işaretli iki sayının toplamını söylemesi (burada 0,7), öteki 38'ini atlaması
- **Başarı ölçüsü:** hatası, listeye hiç bakmadan hep aynı cevabı vermekten açıkça küçükse "öğrendi"

RNN ile LSTM'e yaklaşık aynı sayıda ağırlık (1.250) verdim ki yarış adil olsun, ikisini de 10 farklı başlangıçtan eğittim:

- **LSTM:** 10 denemenin **10'unda** öğrendi.
- **RNN: 0'ında.** Hatası, listeye hiç bakmadan hep aynı cevabı vermekle aynıydı.

### Örnek 2: sonra silmeyi öğreniyor

**Görev.** Birinci örnekte iş **tutmaktı.** Ama defter hep tutarsa yeni liste geldiğinde eskisi üstüne biner ve cevap 4 yerine 9 çıkar. O yüzden şimdi tersine bakıyoruz: ağ **silmeyi** nasıl öğrendi?

```
yeni liste    c = 0,001 · 0,087 + 0,003 · (−0,925)  ≈ 0       defter boş
4 elma        c = 0,935 · 0     + 0,165 · 0,425     ≈ 0,07    4 elma
```

Tut kapısı 0,001'e indiği için 5 elmanın hepsi bir adımda gitti.

**Kapıya bunu kim söyledi?** Hatası. Ağ başta "yeni liste"de defterin **%64'ünü** tutuyordu, çünkü ağırlıkları rastgeleydi. Kuralı basitleştirip tek adıma bakalım. Cevap ≈ tut · eski defter olsun, defterde 5 yazsın, tut 0,64 olsun. İki satırda da cevap 0,64 · 5 = 3,2 çıkar, ama istenen farklı:

| Satır | İstenen | Cevap | Hata | Hata · defter | Tut ne olmalı? |
|---|---|---|---|---|---|
| yeni liste | 0 | 3,2 | +3,2 | **+16** | küçülmeli |
| armut | 5 | 3,2 | −1,8 | **−9** | büyümeli |

RNN yazısındaki kuralın aynısı: sonuç artıysa küçült, eksiyse büyüt. RNN'de tek düğme olduğu için bu iki istek birbiriyle çekişirdi. LSTM'de kapı **kelimeye bakıyor**, bu yüzden ikisi de dediğini yaptırabiliyor:

![Eğitim ilerledikçe tut kapısı armutta 0,82'den 0,99'a çıkıyor, yeni listede 0,64'ten 0,001'e iniyor](yazilar/img/lstm-tut.svg)

İlk 100 turda "yeni liste"deki tut 0,64'ten 0,23'e düştü, 1.000 turda 0,016'ya, sonunda 0,001'e indi. **Unutmayı öğrenmek** işte bu: silmeyi değil, **ne zaman silineceğini** öğrenmek.

**Unutma kapısı olmasaydı?** Üç ağı aynı elma işinde yarıştırdım: bugünkü LSTM, silme kapısı sökülmüş LSTM (1997'deki hâli) ve RNN. Ağırlık sayıları birbirine yakın (22-25).

- **Ağa verdiğim:** içinde ara ara "yeni liste" geçen alışveriş listeleri. Eğitimde hep 8 satırlık, sınavda 8, 40 ve 200 satırlık
- **Ondan istediğim:** sonda, **son listede** kaç elma olduğunu söylemesi
- **Başarı ölçüsü:** ortalama kaç elma şaştığı. 0 kusursuz demek

![8, 40 ve 200 kelimede ortalama hata. LSTM 0,1 ile 0,2 arasında, RNN 0,4'ten 0,8'e, 1997'deki LSTM 0,8'den 1,9'a](yazilar/img/lstm-uzun.svg)

Unutma kapısı olan ağ 200 kelimede bile elmanın **beşte biri** kadar şaşıyor. Olmayanın hatası büyüyor, çünkü defteri tam boşaltamıyor ve her listeden biraz artık kalıyor. (Kimi zaman deftere eksi sayı yazıp eskisini götürmeyi öğreniyor, ama bu dolambaçlı yol daha hatalı.)

## Sınırı ve sonrası

### Defter nereye kadar yetiyor?

LSTM uyarının sönmesini çözdü mü? **Kapı açıksa evet.** Peki ya eğitimin başında kapı yarı kapalıysa?

**Birinci engel: kapı yarı açık başlarsa.** RNN'in takıldığı soruyu bu kez LSTM'e sordum: ilk kelime kedi ya da köpek, ardından boş kelimeler, sonda "başta hangisi vardı?" Değiştirdiğim tek şey tut kapısının eğitime ne kadar açık **başladığı**, çünkü uyarının yolda ne kadar kısılacağını o belirliyor. Şekildeki sayı, 1.500 turda öğrenemediği ilk cümle uzunluğu:

![Tut 0,50 ile başlayınca 13 kelimede, 0,73 ile 29'da, 0,88 ile 80-85 arasında takılıyor. 0,98 ile 300 kelimede hâlâ öğreniyor](yazilar/img/lstm-esik.svg)

Tut 0,5 ile başlayınca LSTM **13 kelimede** takıldı. RNN'den bile önce. Nedeni aynı: 0,5'i on iki kez kendisiyle çarparsan geriye **dört binde bir** kalır.

O zaman RNN'de de $W_{hh}$'yi 1'e yakın başlatsak yetmez miydi? Uzağı hatırlamak için yeterdi. Ama o ayar her kelimede geçerli olduğu için ağ bu kez silmekte zorlanırdı. LSTM'in farkı kapının açık **başlayıp gerekince kapanabilmesi.**

**İkinci engel: defterin boyu sabit.** On kelime de okusa bin kelime de okusa hepsini aynı boydaki deftere sığdırmak zorunda. Bizim listede tek sayı yetti. Bir romanda ise neyi atacağına **sonra ne sorulacağını bilmeden** karar vermesi gerekiyor. Attığını da geri getiremiyor.

**Üçüncü engel: hâlâ sırayla okuyor.** Yüzüncü kelimenin kapıları doksan dokuzuncu adımın notuna bakıyor. Bu yüzden RNN gibi o da kelimeleri aynı anda işleyemiyor, ekran kartının gücü boşta kalıyor.

**Her işte daha mı iyi?** Hayır, bunu ben de beklemiyordum. Yalnızca **ilk kelimenin artı mı eksi mi** olduğunu sorduğum 80 adımlık bir denemede, ikisinde de 8 nöron varken RNN 20 denemenin 14'ünde, LSTM 5'inde öğrendi. Tek bir evet/hayır için defter de kapı da gerekmiyor; öğrenilecek fazla ağırlık işi zorlaştırıyor.

> LSTM her zaman daha iyi hatırlayan ağ değil. Neyi yazıp neyi atlayacağını, neyi ne zaman sileceğini seçebilen ağ.

### Defterin yerini ne aldı?

RNN'in iki derdini LSTM çözmüştü. LSTM'in üç engeli de kendinden sonrakileri doğurdu:

![RNN 1990, LSTM 1997, Attention 2014, Transformer 2017. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/lstm-zincir.svg)

**Yarı açık kapı** kolaydı: tut kapısının sabitini ($b_t$) baştan 1 ya da daha büyük verirsin, kapı açık başlar. Öteki ikisi yeni fikirler istedi.

**Attention (2014): deftere sığdırma, dönüp bak.** LSTM çeviri yaparken bütün cümleyi sabit boydaki bir deftere sıkıştırıyordu. **Attention** (dikkat) başka bir şey söyledi: eski kelimelerin notlarını atma, sırada dursun; ihtiyaç olunca **hangisine ne kadar bakacağına** o an karar ver.

| "Kim uyudu?" | Puan | Pay |
|---|---|---|
| kedi | 4 | **%91** |
| bahçe | 1 | %4,5 |
| süt | 1 | %4,5 |

(Puanlar uydurma, yalnızca hesabı göstermek için. Puanı paya çeviren işlemin adı softmax.) Sıkıştırılmış bir özet yerine **kelimenin kendi notuna** bakıldığı için uzun cümle artık daha az dert. Attention ilk başta LSTM'in **yanına** eklendi, onun yerini almadı.

**Transformer (2017): yalnızca bak.** Geriye sıra beklemek kalmıştı. **Transformer** şunu sordu: madem dönüp bakabiliyoruz, defteri taşımaya ne gerek var? LSTM'i çıkardı, yalnızca attention'ı bıraktı. Kelimeler eğitimde aynı anda işlenebildiği için ekran kartları tam güçle çalıştı. **Dil modellerinde LSTM'in yerini alan bu**; ChatGPT'nin T'si de oradan geliyor.

**LSTM geriye ne bıraktı?**

| Miras | Bugün nerede? |
|---|---|
| **Seq2Seq (2014)** | biri okuyan, biri yazan iki LSTM. Bugünkü encoder-decoder düzeninin öncülerinden. |
| **Google'ın çeviri sistemi (2016)** | [GNMT](https://arxiv.org/abs/1609.08144), üst üste LSTM katmanlarını attention ile birleştirdi. Makaleye göre basit cümlelerde çeviri hatası, şirketin önceki sistemine göre yaklaşık %60 azaldı. |
| **Kapı fikri** | SwiGLU gibi bugünkü dil modellerinin içindeki parçalarda da yaşıyor |

Başlıktaki sorunun cevabına gelelim. LSTM unutmayı öğretti, **çünkü** onu sabit bir ayar olmaktan çıkarıp her kelimede yeniden verilen bir karara çevirdi ve bu kararı hatasından düzeltilebilir yaptı.

Zincirin bir sonraki halkası **attention.** Serinin ilerisinde ona ayrı bir yazı var.

## Elinin altında dursun

### Kapıların dilini hangi terimler açıyor?

| Formül | Ne söylüyor? |
|---|---|
| $kapı = σ(W·[x_t, h_{t-1}] + b)$ | 0 ile 1 arası: "ne kadar açık?" |
| $c_t = tut·c_{t-1} + yaz·yeni$ | önce sil, sonra ekle |
| $h_t = söyle·tanh(c_t)$ | defterden okunan not |
| $uyarı ≈ tut·tut·tut…$ | defter boyunca geriye ne kalıyor? |

| Terim | Anlamı |
|---|---|
| **Hücre durumu** (cell state, c) | defter. LSTM'i RNN'den ayıran hat. |
| **Gizli durum** (hidden state, h) | o anki not; kapılar ve cevap bunu kullanır |
| **Forget gate, input gate, output gate** | tut, yaz, söyle. Kaynaklarda f, i, o harfleriyle geçer. |
| **Aday bilgi** (candidate, c̃) | yazılmaya aday yeni içerik; bizdeki "yeni" |
| **Forget bias** | tut kapısını baştan açık tutmak için verilen sabit sayı |
| **Sabit hata akışı** (constant error carousel) | 1997 makalesindeki ana fikir; tut = 1 iken uyarının hiç sönmeden akması |

### Unutma kapısının hikâyesini hangi makaleler yazdı?

- **Hochreiter, Schmidhuber (1997)**, "Long Short-Term Memory". Defteri, yaz ve söyle kapılarını getirdi.
- **Gers, Schmidhuber, Cummins (2000)**, "Learning to Forget: Continual Prediction with LSTM". Unutma kapısını ekledi. Bu yazıdaki "yeni liste" deneyi aynı dertten yola çıkıyor.
- **Graves, Schmidhuber (2005)**, "Framewise Phoneme Classification with Bidirectional LSTM and Other Neural Network Architectures". Çift yönlü LSTM'i konuşma seslerinde denedi.
- **Sutskever, Vinyals, Le (2014)**, [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215). İki LSTM ile çeviri: biri okur, öteki yazar.
- **Bahdanau, Cho, Bengio (2014)**, [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473). **Attention'ı** getirdi: sabit deftere sığdırmak yerine kelimelere dönüp bakmak.
- **Vaswani ve arkadaşları (2017)**, [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Transformer; dil modellerinde LSTM'in yerini aldı.
- **Jozefowicz, Zaremba, Sutskever (2015)**, [An Empirical Exploration of Recurrent Network Architectures](https://proceedings.mlr.press/v37/jozefowicz15.html). On binden fazla hücre biçimini denedi. Tut kapısına 1 sabiti vermenin LSTM ile GRU arasındaki farkı kapattığını buldu.
- **Greff ve arkadaşları (2015)**, [LSTM: A Search Space Odyssey](https://arxiv.org/abs/1503.04069). LSTM'in parçalarını tek tek söküp denedi; en çok unutma kapısı ile çıkıştaki bükümün eksikliği zarar verdi.

Birini okuyacaksan **Greff 2015**, çünkü bizim "kapıyı söküp dene" deneyimizin büyük ölçekli hâli.

### Kapıları kendim nerede açıp kaparım?

{{iframe ../blog/sim/index.html#lstm 570}}

Önce "Hep aynı ayar"a bas: bu, RNN'in durumu, cevap tutmuyor. Sonra "Silme yok"u dene: cevap 9 çıkıyor. En son "yeni liste"nin tut kapısını kendin kapat.

**İlgili dersler**

- **[LSTM dersi](../yapay-zeka/index.html#ders=lstm):** kapıların hesabını canlı sayılarla izle. Örnek 1'de ağ, 29 boş adım sonra "kedi mi, köpek mi?" sorusunu hatırlıyor.
- **[Seq2Seq dersi](../yapay-zeka/index.html#ders=seq2seq):** Örnek 2'deki "darboğaz" deneyi, sabit defterin kaç sayı taşıyabildiğini ölçüyor.
- **[Seq2Seq 3B mimari](../yapay-zeka/harita/s2s-3b.html):** LSTM hücrelerini 7 + 5'i toplayan bir ağın içinde gez.

**Kodla dene**

Eğitilmiş ağın kapıları aşağıda. `0.001`'i `1` yap, yani silmeyi kapat ve son cevabın 4'ten 9'a doğru nasıl kaydığını gör:

```
kelimeler = ["3 elma", "5 armut", "2 elma", "yeni liste", "4 elma", "6 armut"]
tut  = [0.943, 0.992, 0.956, 0.001, 0.935, 0.992]
yaz  = [0.158, 0.004, 0.156, 0.003, 0.165, 0.005]
yeni = [0.333, -0.035, 0.236, -0.925, 0.425, 0.072]
c = 0
for k, t, y, n in zip(kelimeler, tut, yaz, yeni):
    c = t * c + y * n
    print(k, round(c * 58, 1))     # 58: defteri elmaya çevirir
```

(Sayılar bu yazı için yapılan küçük deneylerden. Küçük ağlar; ayarlar değişirse sayılar da değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
