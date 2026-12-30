# Aktivasyon fonksiyonları: sinir ağları onlarsız neden tek bir çizgiye döner?

Bir sinir ağının neredeyse bütün işi çarpma ve toplama. Dil modellerinde bundan milyarlarca var. Ama aralara serpiştirilmiş küçücük bir işlemi çıkarırsan bütün o katmanlar çöker ve geriye **tek bir katman** kalır. O işlemin adı **aktivasyon fonksiyonu.** Bu yazıda neden şart olduğuna, ağın onun sayesinde nasıl öğrendiğine ve yanlışını seçince **kaçıncı katmanda pes ettiğine** bakıyoruz.

?= Aktivasyon, nöronun sonucunu **büken** küçük işlem. Bükülme olmazsa yüz katman tek katmana iner. Yanlış büküm seçilirse de derin ağ öğrenemez.
?? 1 · Neden şart?
? Bir nöronda ne iş yapıyor? | Nöronun bulduğu sonucun **ne kadarının ileri geçeceğini** belirler. | yazilar/img/mini-akt-is.svg | !ReLU(2) = 2 → ilet ;; ReLU(−1) = 0 → sus
? Onsuz yüz katman neden tek katman eder? | Düz çizgilerin üst üste konması **yine düz çizgi** verir. | yazilar/img/mini-akt-sorun.svg | !3(2x + 1) − 4 = 6x − 1
? Küçük bir büküm neyi değiştiriyor? | Araya büküm girince çizgi **kırılır**, **çünkü** kırık çizgi tek bir düz hesapla yazılamaz. | yazilar/img/mini-akt-cozdu.svg | !−4, −4, −1, 5 ;; önce düz, sonra çıkıyor
? Hangi bükümler var? | Birden fazla çeşit var, **çünkü** her yerde aynı büküm işe yaramaz. | yazilar/img/mini-akt-cesit.svg | !sigmoid 0…1 · tanh −1…1 ;; ReLU = max(0, z) · GELU ≈ yumuşak ReLU
?? 2 · Örneklerle
? Örnek 1: iki düğme ve bir ampul | Ampul yalnız tek düğme basılıyken yanacak. Düz çizgi hem çıkıp hem inemez; ReLU ile olur. | yazilar/img/mini-akt-ampul.svg | !çıktı = ReLU(s) − 2·ReLU(s − 1) ;; s: basılı düğme sayısı
? Örnek 2: ağ bunu kendisi öğrenebilir mi? | Büküm varsa evet, **çünkü** bir cevabı düzeltirken ötekini bozmaz. | yazilar/img/mini-akt-ogren.svg | !20 denemede: ReLU 20 · bükümsüz 0
?? 3 · Hangisini seçmeli?
? Yanlış bükümle ağ kaçıncı katmanda pes ediyor? | Sigmoid derinde öğrenemez, **çünkü** eğimi uyarıyı her katmanda kısar. | yazilar/img/mini-akt-tikan.svg | !sigmoid 8 katmanda pes ;; tanh 20 katmanda pes ;; ReLU dayanıyor
? Bugünkü dil modelleri hangisini kullanıyor? | Her biri öncekinin **eksiğini kapattı.** | yazilar/img/mini-akt-cozum.svg | !sigmoid → ReLU → GELU → SwiGLU
?? 4 · Elinin altında dursun
? Eğriler hangi formüllerle yazılıyor? | En önemlisi eğim, **çünkü** ağın öğrenip öğrenmeyeceğini o belirliyor: | yazilar/img/mini-terim.svg | !!sigmoid eğimi: s·(1 − s), en çok 0,25 ;; tanh eğimi: 1 − tanh², en çok 1 ;; ReLU eğimi: 1 ya da 0 ;; doyma = uçlarda düzleşme, öğrenme durur ;; ölü nöron = hep 0 veren, uyanamayan nöron ;; kapı = 0 ile 1 arası çarpan
? XOR'dan SwiGLU'ya hangi makaleler yön verdi? | Tek makale okuyacaksan **Glorot 2010**, **çünkü** tıkanmayı katman katman ölçüyor. | yazilar/img/mini-calisma.svg | !Perceptrons → SwiGLU
? Çizginin kırıldığını nerede izlerim? | Örnek 2'yi tur tur eğitebileceğin simülasyonda ve iki derste. | yazilar/img/mini-ders.svg | !dene: önce aktivasyonsuz, sonra ReLU

## Neden şart?

### Bir nöronda ne iş yapıyor?

**Görev.** Bir kâğıt düşün. Ortada turuncu noktalar var, çevrelerinde griler. Ağdan istediğimiz tek şey, bir noktanın yerine bakıp **turuncu mu gri mi** olduğunu söylemesi. Bu yazıda ağları hep bu görevle deneyeceğiz.

Nöron, sinir ağının en küçük parçası. Kâğıda bir çizgi çekiyor ve her nokta için bir sayı buluyor. Nokta çizginin bir yanındaysa sayı artı, öteki yanındaysa eksi:

| Nokta | Nöronun bulduğu toplam | Anlamı |
|---|---|---|
| **A** | 2 | çizginin bu yanında |
| **B** | −1 | öteki yanında |

**Tanım.** Aktivasyon fonksiyonu bu toplama bakıp **ileriye ne kadarının geçeceğine** karar veriyor. Hangisini seçtiğine göre cevap değişiyor:

| Toplam | ReLU ne der? | Sigmoid ne der? |
|---|---|---|
| 2 | 2, "ilet" | 0,88, "%88 açık" |
| −1 | 0, "sus" | 0,27, "%27 açık" |

- **ReLU** bir eşik gibi: toplam eksiyse nöron susar, artıysa olduğu gibi iletir.
- **Sigmoid** bir kısma düğmesi gibi: sonucu 0 ile 1 arasına sığdırır, bu yüzden "ne kadar?" sorusuna cevap verir.

**Formül.** Aktivasyonlu bir nöron iki iş yapıyor, önce topluyor, sonra büküyor:

![Bir nöron: girdiler ağırlıklarla çarpılıp toplanır, çıkan z aktivasyon fonksiyonundan geçip g(z) olur](yazilar/img/akt-noron.svg)

$$z = w_1·x_1 + w_2·x_2 + b ;; çıktı = g(z)$$

Burada $x$ girdiler, $w$ onlara verilen ağırlıklar, $b$ eklenen sabit bir sayı, $z$ ham toplam. $g$ ise aktivasyon fonksiyonu: kendisi bir şey öğrenmez, ağırlıkların öğrenebilmesi için çizgiyi büker.

Bu küçük karar iki işe yarıyor. Her nöron yalnızca kendi konusunda konuştuğu için ağ **işi bölüşebiliyor.** Çizgiler büküldüğü için de **düz olmayan** şeyleri öğrenebiliyor. İkincisi neden bu kadar önemli, şimdi ona bakalım.

### Onsuz yüz katman neden tek katman eder?

**Deneme.** Bir nöronun temel işi basit: girdileri ağırlıklarla çarp, topla. İki katmanı art arda bağlarsak daha akıllı bir şey elde eder miyiz?

$$y = 2x + 1 ;; z = 3y − 4$$

Birinciyi ikincide yerine koy:

$$z = 3·(2x + 1) − 4 = 6x − 1$$

İki katman kurduk, elimizde yine **tek bir düz çizgi** var. Yüzüncüyü de eklesek değişmez, çünkü çarpma ve toplamayı üst üste koymak hep yeni bir çarpma ve toplama verir.

**Gerçek ağda da böyle mi?** Kâğıttaki 200 noktayı aktivasyonsuz üç ağa öğrettim: 1, 2 ve 5 katmanlı. Üçü de **aynı çizgiyi** buldu.

![Bir, iki ve beş katmanlı aktivasyonsuz ağların üçü de noktaları aynı düz çizgiyle bölüyor, üçü de yüzde 49 doğru](yazilar/img/akt-cember-duz.svg)

Turuncular ortada toplandığı için düz bir çizgi onları ayıramıyor. Üçü de noktaların **%49'unu** bildi. Yazı tura atsan %50 bilirdin. Bu yüzden katmanların arasına çizgiyi **bükecek bir şey** gerekiyor.

### Küçük bir büküm neyi değiştiriyor?

**Deneme.** Aynı iki katmanı alıp aralarına ReLU koyalım (eksiyse sıfırla, artıysa dokunma):

$$z = 3·ReLU(2x + 1) − 4$$

| $x$ | −2 | −1 | 0 | 1 | Ne oluyor? |
|---|---|---|---|---|---|
| **aktivasyonsuz** | −13 | −7 | −1 | 5 | hep 6 artıyor |
| **ReLU ile** | −4 | −4 | −1 | 5 | önce düz, sonra çıkıyor |

Aktivasyonsuz ağ her adımda aynı miktarda artıyor, yani düz çizgi. ReLU'lu ağ ise **bir yerde yön değiştiriyor**, çünkü 2x + 1 eksiye düştüğünde ReLU onu sıfırlıyor.

Artık iki katman tek katmana indirgenemiyor: bu kırık çizgiyi tek bir "çarp ve topla" ile yazamazsın. Her yeni nöron yeni kırıklar ekleyebildiği için, yeterince kırıkla istediğin eğriye yaklaşabiliyorsun.

Aynı 200 noktayı bu kez araya ReLU koyduğum ağlara öğrettim. Kaç nöron yeter?

![Ara katmanda 2 nöron varken iki çizgi, 3 nöronla köşeli bir çember, 16 nöronla noktaları tam saran bir sınır çıkıyor. Doğruluk yüzde 80, 98 ve 100](yazilar/img/akt-cember-kirik.svg)

2 nöron %80, 3 nöron %98, 16 nöron %100. Çizgi kırıla kırıla noktaların çevresini sardı. (Her boyutu 10 farklı başlangıçtan eğittim, çizimdekiler en iyileri. Ortancalar %70, %96 ve %100.)

### Hangi bükümler var?

Bükmenin tek yolu yok. En çok karşılaşacağın dördü:

![Sigmoid 0 ile 1 arası S eğrisi, tanh eksi 1 ile 1 arası S eğrisi, ReLU eksileri sıfırlayan kırık çizgi, GELU onun yumuşak hâli](yazilar/img/akt-egriler.svg)

| Ad | Formül | 2 verince | −2 verince | Nerede, neden? |
|---|---|---|---|---|
| **Sigmoid** | $\frac{1}{1 + e^{-z}}$ | 0,88 | 0,12 | LSTM'in kapılarında, çünkü 0 ile 1 arası "ne kadar açık?" demek |
| **tanh** | $tanh(z)$ | 0,96 | −0,96 | RNN'in hafızasında, çünkü sayının sınırsız büyümesini önler |
| **ReLU** | $max(0, z)$ | 2 | 0 | derin ağlarda, çünkü ucuz ve uyarıyı kısmıyor |
| **GELU** | $z·Φ(z)$ | 1,95 | −0,05 | GPT-2 gibi dil modellerinde; ReLU'nun köşesi yumuşatılmış hâli |

(Dikkatin içindeki **softmax** da büker, ama o tek bir sayıya değil bütün listeye birden bakar.)

En basiti ReLU, yalnızca bir yerinden kırık bir çizgi. Bu kadarı yeter mi?

## Örneklerle

### Örnek 1: iki düğme ve bir ampul

Kâğıttaki noktalarda sonucu gördük, ama 200 noktanın hesabını elle yapamayız. O yüzden aynı şeyi yalnız dört satırlık bir göreve indirelim.

**Görev.** Ampul, iki düğmeden **yalnızca biri** basılıyken yansın. İkisi de basılıysa ya da hiçbiri basılı değilse sönük kalsın. Bu ünlü bulmacanın adı **XOR.** Tek nöronun bunu neden çözemediğini [XOR yazısında](#/xor) anlatmıştım; orada iki nöron yetmişti, burada o iki nöronun **neden bükülmesi gerektiğine** bakıyoruz.

Basılı düğmeye 1, basılı olmayana 0 diyelim ve iki nöronlu küçük bir ağı elle kuralım:

$$h_1 = g(x_1 + x_2) ;; h_2 = g(x_1 + x_2 − 1) ;; çıktı = h_1 + v·h_2$$

Burada $h_1$ basılı düğmeleri sayar, $h_2$ "birden fazlası var mı?" diye bakar. $v$ = −2.

**Sonuç.** Aynı ağı bir aktivasyonsuz (g hiçbir şey yapmıyor), bir de ReLU ile çalıştıralım:

| Düğmeler | İstenen | Aktivasyonsuz | ReLU ile |
|---|---|---|---|
| 0, 0 | 0 | **2** | 0 |
| 0, 1 | 1 | 1 | 1 |
| 1, 0 | 1 | 1 | 1 |
| 1, 1 | 0 | 0 | 0 |

Ağırlıklar aynı, tek fark ReLU. Neden işe yaradığı grafikte görünüyor:

![Aktivasyonsuz ağ düz bir çizgi çiziyor, ReLU'lu ağ ortada yükselip inen bir çadır](yazilar/img/akt-cadir.svg)

Bize ortada yüksek, iki uçta alçak bir şekil lazım. Düz çizgi bunu yapamaz, çünkü **ya hep iner ya hep çıkar.** ReLU çizgiyi kırdığı için ortaya bir çadır çıktı.

### Örnek 2: ağ bunu kendisi öğrenebilir mi?

**Görev.** Birinci örnekte v = −2'yi ben seçtim. Gerçek ağda ağırlıkları kimse elle yazmaz. O yüzden v'yi **0'dan** başlatıp ağın kendisinin bulmasına bakalım. Öteki ağırlıklar yerinde dursun ki tek bir sayıyı izleyebilelim.

v = 0 iken ağ yalnızca basılı düğmeleri sayıyor. İki düğme de basılıyken 2 diyor, oysa cevap 0 olmalı. **Hata 2.**

**Kural.** Her soruda hatayı $h_{2}$ ile çarp, topla, v'yi ters yöne it. $h_{2}$ ile çarpıyoruz, çünkü v cevabı ancak $h_{2}$ kadar değiştirebiliyor. (Yarısı kadar itiyorum, yani öğrenme adımı 0,5.)

| Soru | Hata | $h_2$, ReLU ile | $h_2$, aktivasyonsuz |
|---|---|---|---|
| (0,0) | 0 | 0 | −1 |
| (1,1) | 2 | 1 | 1 |

İki ağda da payların toplamı 0 + 2 = 2, yani ilk adım aynı:

$$yeni\ v = 0 − 0,5·2 = −1$$

(Tek düğmenin basılı olduğu iki soruda hata zaten 0, o yüzden yazmadım.) Fark bundan sonra çıkıyor. Tablodaki sayı, o sorudaki hata:

| Tur | ReLU: (0,0) | ReLU: (1,1) | Aktivasyonsuz: (0,0) | Aktivasyonsuz: (1,1) |
|---|---|---|---|---|
| 0 | 0 | 2 | 0 | 2 |
| 1 | 0 | 1 | 1 | 1, takıldı |
| 2 | 0 | 0,5 | 1 | 1 |
| 3 | 0 | 0,25 | 1 | 1 |
| 10 | 0 | **0,002** | 1 | **1** |

![Aktivasyonsuz çizgi bir ucu indirirken öteki ucu kaldırıyor ve 1'de düz kalıyor. ReLU'lu çizgi yalnızca sağ ucu indirip çadıra dönüşüyor](yazilar/img/akt-ogren.svg)

- **Aktivasyonsuz ağ** (1,1)'i düzeltirken (0,0)'ı bozdu. Çünkü $h_{2}$ orada −1 ve v'deki her değişiklik iki ucu **zıt yönde** oynatıyor. İki hata birbirini götürdüğü için ağ duruyor.
- **ReLU'lu ağ** (0,0)'a hiç dokunmadı. Çünkü ReLU orada $h_{2}$'yi **susturuyor**: çıktısı 0 olan nöronun ağırlığını ne yaparsan yap, cevap değişmez.

ReLU'nun yaptığı bu: **bazı nöronlar bazı durumlarda susuyor, böylece ağ bir şeyi düzeltirken ötekini bozmuyor.** Işık anahtarları gibi düşün. Bütün lambalar tek anahtara bağlıysa mutfağı söndürürken salonu da karartırsın. (Sigmoid ve tanh tam susturmaz. Ama düz olmadıkları için onlar da iki ucu farklı miktarda oynatabilir.)

**Peki şansa mı bağlı?** "Belki kötü bir başlangıç seçtin" diyebilirsin. O yüzden bu kez **bütün** ağırlıkları serbest bıraktım. Sekiz nöronlu ağlara yine aynı dört satırı (iki düğmenin dört hâli) gösterdim ve 20 farklı rastgele başlangıçtan 2.000'er tur eğittim. Dört satırın **dördünü de** doğru bilen ağı "çözdü" sayıyorum:

| Ağ | 20 denemede |
|---|---|
| **Aktivasyonsuz, 1 ara katman** | 20 denemenin **0'ında** çözdü |
| **Aktivasyonsuz, 3 ara katman** | yine **0**, çünkü üç düz katman tek düz katman eder |
| **Sigmoid, tanh ya da ReLU ile** | üçünde de **20'de 20.** |

## Hangisini seçmeli?

### Yanlış bükümle ağ kaçıncı katmanda pes ediyor?

XOR'u üç büküm de çözdü. O zaman hangisini seçtiğimiz önemsiz mi? Bu kadar küçük bir ağda evet. Ama dil modelleri onlarca katmanlı. Bu bölümün sorusu şu: **ağ derinleşince büküm hâlâ öğrenmeye izin veriyor mu?**

**Uyarı her katmanda eğimle çarpılıyor.** Ağ, hatasını son katmandan ilk katmana doğru taşıyarak öğrenir. Bu uyarı geçtiği her katmanda aktivasyonun **eğimiyle** çarpılır. Eğim "girdiyi azıcık oynatsam çıktı ne kadar oynar?" demek; çıktı oynamıyorsa o katmana verilecek bir ders de yoktur.

![Sigmoid'in eğimi en çok 0,25; tanh'ın en çok 1; ReLU'nun artı tarafta hep 1](yazilar/img/akt-egim.svg)

| Eğim | $z$ = 0 | $z$ = 2 | $z$ = 5 |
|---|---|---|---|
| **sigmoid** | 0,25 | 0,105 | 0,007 |
| **tanh** | 1 | 0,071 | 0,0002 |
| **ReLU** | kırık | 1 | 1 |

Sigmoid ve tanh uçlarda düzleştiği için z büyüdükçe eğim eriyor. Sigmoid en iyi durumda bile uyarının ancak **dörtte birini** geçiriyor. On katmanda bu dörtte birler çarpılınca 0,25¹⁰ ≈ **milyonda bir** kalıyor.

Bu hesapta ağırlıklar yok, o yüzden bir de gerçek ağda ölçtüm. Katman başına 32 nöronlu, henüz eğitilmemiş ağlar kurdum, bir hata verip onu sondan başa taşıdım. Baktığım sayı, **ilk katmana varan uyarının son katmandakine oranı**: 1 ise yolda hiç kısılmamış, 0'a yakınsa sönmüş (20 denemenin ortancası):

![İlk katmana ulaşan uyarı: ReLU'da 20 katmanda 0,86, tanh'ta 0,2, sigmoid'de trilyonda birden az](yazilar/img/akt-sonme.svg)

20 katmanda ilk katmana ulaşan uyarı ReLU'da **0,86**, tanh'ta **0,20**, sigmoid'de **trilyonda 0,8.** Sigmoid'li ağın ilk katmanları yanlış yaptığını neredeyse hiç duymuyor.

Bu, [RNN yazısındaki](#/rnn) **kaybolan gradyan**ın ta kendisi. Orada uyarı kelimeden kelimeye sönüyordu, burada katmandan katmana.

**Peki tam kaçıncı katmanda?** Bunun için ağları gerçekten eğittim.

Görev, baştaki turuncu ve gri noktalar.

- **Ağa verdiğim:** kâğıda rastgele serpilmiş 200 noktanın yeri (sağa kaç, yukarı kaç)
- **Ondan istediğim:** nokta ortadaki çemberin içinde mi, dışında mı, onu söylemesi
- **Başarı ölçüsü:** 200 noktanın %95'inden fazlasını doğru bilen ağa "öğrendi" diyorum

Görev bilerek kolay, çünkü zorlanmanın görevden değil **derinlikten** geldiğini görmek istiyorum. Değişen iki şey var: katman sayısı ve büküm. Her birini 5 farklı başlangıçtan 1.000'er tur eğittim. Şekildeki sayı, 5 denemenin kaçının öğrendiği:

![Sigmoid 4 katmana kadar 5'te 5, 6 katmanda 2, 8 ve sonrasında 0. Tanh 15 katmana kadar 5'te 5, 20'de 1. ReLU hepsinde 5'te 5](yazilar/img/akt-derin.svg)

**Sigmoid 8 katmanda bitiyor**, tanh 20 katmanda 5 denemenin 1'ine düşüyor, ReLU ise hiç takılmıyor. İşin tuhafı, 8 katmanlı ağın ağırlığı 4 katmanlıdan **daha çok**, sonucu daha kötü. Çünkü ağırlığın olması yetmiyor, ona uyarının ulaşması gerekiyor.

(Küçük ağlar ve kolay bir görev. Büyük ağlarda sınır değişir; ağırlıkları nasıl başlattığın ve normalizasyon gibi yardımcılar da onu oynatır.)

**ReLU kusursuz mu?** Hayır. Örnek 2'de işimize yarayan susma özelliğinin bir bedeli var. Bir nöron **bütün** örneklerde susarsa eğimi de hep 0 olur. Uyarı almadığı için de **bir daha uyanamaz.** Buna ölü nöron deniyor.

**Deney.** Öğrenme adımı, ağın her hatadan sonra ağırlıklarını ne kadar oynattığı. Adım büyükse nöron tek hamlede eksi tarafa fırlayabilir. Aynı çember görevini, iki ara katmanlı (64'er nöron) bir ReLU ağına üç ayrı adımla öğrettim. Sonra **200 noktanın hiçbirinde** açılmayan nöronları saydım:

| Öğrenme adımı | Ölü nöron, 1. katman | Ölü nöron, 2. katman | Doğruluk |
|---|---|---|---|
| 0,5 | %0 | %5 | %98 |
| 2 | %2 | %28 | %98 |
| 5 | %65 | %75 | **%81** |

Birkaç ölü nöron zarar vermiyor, çünkü ötekiler işi üstleniyor. Çoğu ölünce ağın elinde öğrenecek nöron kalmıyor.

> Ağırlıklar ne öğrenildiğini tutar. Aktivasyon, uyarının onlara ulaşıp ulaşamayacağını belirler.

### Bugünkü dil modelleri hangisini kullanıyor?

Her yeni büküm, öncekinin bir eksiğinden doğdu:

![Sigmoid, ReLU, GELU ve SwiGLU. Aralarında her birinin çözdüğü eksik yazıyor](yazilar/img/akt-zincir.svg)

| Büküm | Neyi çözdü? |
|---|---|
| **ReLU (2010'dan sonra), sönen uyarı için** | Derin katmanlarda sigmoid ve tanh'ın **yerini aldı**, çünkü açık nöronda uyarıyı hiç kısmıyor. Yol açtığı şey büyük: 2012'de görüntü tanıma yarışmasını kazanan AlexNet onu kullanıyordu ve derin ağlar bundan sonra yaygınlaştı. |
| **GELU (2016), ölen nöronlar için** | Köşeyi yumuşattı; eksi tarafta bir anda sıfırlanmadığı için oradan da biraz uyarı geçiyor. BERT ve GPT-2 bunu kullandı. |
| **SwiGLU (2020), girdiye göre büküm için** | Aynı girdiden iki kol çıkar: biri bilgiyi taşır, öteki **kapı** gibi ne kadarının geçeceğini söyler. Llama gibi birçok yeni dil modelinde GELU'nun **yerini alan** bu. |

Başlıktaki sorunun cevabı da bu: sinir ağları aktivasyon olmadan tek çizgiye döner, **çünkü** düz hesapları üst üste koymak yine tek bir düz hesap verir. Araya giren küçük büküm bu zinciri kırar.

Sigmoid ise emekli olmadı, yalnızca iş değiştirdi: 0 ile 1 arası bir sayı "ne kadar açık?" demek için biçilmiş kaftan. Serinin sonraki yazısında onu **LSTM'in kapılarında**, RNN'in unutkanlığını çözerken göreceğiz.

## Elinin altında dursun

### Eğriler hangi formüllerle yazılıyor?

| Formül | Eğimi | Akılda kalsın |
|---|---|---|
| $z = w·x + b$ |  | ham toplam |
| $sigmoid(z) = \frac{1}{1 + e^{-z}}$ | $s·(1 − s)$ | eğim en çok 0,25 |
| $tanh(z)$ | $1 − tanh^2(z)$ | eğim en çok 1 |
| $ReLU(z) = max(0, z)$ | 1 ya da 0 | açıkken uyarıyı kısmaz |
| $GELU(z) = z·Φ(z)$ | yumuşak değişir | eksi tarafta da biraz geçirir |
| $SwiGLU = (x·W) ⊙ Swish(x·V)$ |  | biri taşır, öteki kapı olur |

(s, sigmoid'in çıktısı. Φ, çan eğrisinde z'ye kadar biriken pay; 0 ile 1 arasında. Swish de z · sigmoid(z). ⊙ ise sayıları karşılıklı çarpmak.)

| Terim | Anlamı |
|---|---|
| **Doğrusal olmama** (non-linearity) | bükümün teknik adı. Düz çizgiyle anlatılamayan her şey için gerekli. |
| **Eğim** (türev) | girdi azıcık oynayınca çıktının ne kadar oynadığı; geriye giden uyarı bununla çarpılır |
| **Doyma** (saturation) | sigmoid ve tanh'ın uçlarda düzleşmesi. Orada eğim sıfıra yakındır, öğrenme durur. |
| **Kaybolan gradyan** | küçük eğimler çarpıla çarpıla uyarının sönmesi |
| **Ölü nöron** (dying ReLU) | bütün örneklerde 0 veren ve bir daha uyanamayan nöron |
| **Kapı** (gate) | 0 ile 1 arası bir sayıyla çarpıp ne kadarının geçeceğini ayarlamak |

### XOR'dan SwiGLU'ya hangi makaleler yön verdi?

- **Minsky, Papert (1969)**, "Perceptrons". Tek katmanın XOR'u çözemeyeceğini gösterdi.
- **Cybenko (1989)**, "Approximation by Superpositions of a Sigmoidal Function". Sigmoid'li tek ara katmanın, yeterince nöronla sürekli bir eğriye istenen kadar yaklaşabileceğini kanıtladı. Nasıl öğreneceğini ise söylemedi.
- **Glorot, Bengio (2010)**, [Understanding the difficulty of training deep feedforward neural networks](https://proceedings.mlr.press/v9/glorot10a.html). Sigmoid'in derin ağlarda neden doyduğunu ölçtü, ağırlıkları başlatmak için bugün de kullanılan bir yol önerdi.
- **Nair, Hinton (2010)**, "Rectified Linear Units Improve Restricted Boltzmann Machines". ReLU'yu derin öğrenmenin gündemine soktu.
- **Glorot, Bordes, Bengio (2011)**, "Deep Sparse Rectifier Neural Networks". ReLU'lu derin ağların ön eğitim olmadan da iyi öğrendiğini gösterdi.
- **Krizhevsky, Sutskever, Hinton (2012)**, "ImageNet Classification with Deep Convolutional Neural Networks" (AlexNet). Küçük bir deneylerinde ReLU'lu ağ aynı hataya tanh'lıdan **altı kat hızlı** indi.
- **Hendrycks, Gimpel (2016)**, [Gaussian Error Linear Units (GELUs)](https://arxiv.org/abs/1606.08415). Yumuşak ReLU.
- **Shazeer (2020)**, [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202). SwiGLU'yu önerdi. Neden işe yaradığını açıklayamadığını da şakayla itiraf etti.

Birini okuyacaksan **Glorot ve Bengio 2010**, çünkü "sigmoid derinlikte neden pes ediyor?" sorusunu katman katman ölçüyor.

### Çizginin kırıldığını nerede izlerim?

{{iframe ../blog/sim/index.html#aktivasyon 540}}

Önce "Aktivasyonsuz" ile iki tur eğit: çizgi 1'de takılıp kalıyor. Sonra "ReLU ile"ye geç ve altı yedi tur eğit: sol uca hiç dokunmadan çadıra dönüşüyor.

**İlgili dersler**

- **[Aktivasyon Fonksiyonları dersi](../yapay-zeka/index.html#ders=aktivasyon):** eğrileri kaydır, sonra Örnek 1'de 8 katmanlı zincirde sigmoid, tanh ve ReLU'yu yarıştır. Örnek 2 ölü nöronu gösteriyor.
- **[XOR dersi](../yapay-zeka/index.html#ders=xor):** çizgiyi önce elinle çekmeyi dene, sonra ağın bütün ağırlıklarını canlı eğit.

**Kodla dene**

Örnek 2'yi çalıştır, sonra `relu(s - 1)` yerine `(s - 1)` yazıp ağın nasıl takıldığını gör:

```
relu = lambda z: max(0, z)
sorular = [(0, 0), (1, 1), (1, 1), (2, 0)]   # basılı düğme, istenen
v = 0
for tur in range(10):
    v -= 0.5 * sum((s + v*relu(s - 1) - y) * relu(s - 1) for s, y in sorular)
    print(tur + 1, round(v, 3))              # -2'ye yaklaşır
```

(Sayılar bu yazı için yapılan küçük deneylerden. Ayarlar değişirse sınırlar da değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
