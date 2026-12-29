# XOR: tek nöron neden çözemez?

Kural çocuk oyuncağı: iki girdiden **yalnızca biri** açıksa cevap 1, ikisi de aynıysa 0. Yine de yapay zekâ tarihinin en ünlü engellerinden biri oldu. Minsky ve Papert 1969'da tek katmanlı ağların bunu çözemeyeceğini gösterdi; sinir ağlarına ilgi uzun süre azaldı. Bu yazıda engeli kanıtlıyor, iki nöronla aşıyor ve ağın bunu **kendi başına kaçta kaç bulduğunu** ölçüyoruz.

?= Tek nöron **tek bir düz çizgi** çizer, XOR ise bir çizgiyle ayrılmaz. Araya iki nöron koyunca iki çizgi olur ve soru çözülür.
?? 1 · Sorun
? XOR ne istiyor? | İki girdi **farklıysa** 1, aynıysa 0. | yazilar/img/mini-akt-ampul.svg | !0,0 → 0 · 1,0 → 1 ;; 0,1 → 1 · 1,1 → 0
? Tek nöron neden çözemiyor? | Çizdiği çizgi en az bir noktayı **yanlış tarafta** bırakıyor. Kanıtı tek satır. | yazilar/img/mini-akt-sorun.svg | !z(0,0) + z(1,1) = z(1,0) + z(0,1)
?? 2 · Çözüm
? Gizli katman ne yapıyor? | Soruyu **iki kolay soruya** bölüyor. | yazilar/img/kapak-xor.svg | !en az biri açık (VEYA) ;; ama ikisi birden değil (VE)
? Örnek: ağ yanlışını nasıl düzeltiyor? | Hatayı, o hataya **katkısı olan** ağırlığa yüklüyor. | yazilar/img/mini-qkv-ornek2.svg | !(1,1) cevabı ;; 0,993 → 0,508 → 0,075
? Ağ bu ağırlıkları kendisi bulabiliyor mu? | Çoğu zaman. Bazen **kötü bir köşede** sıkışıyor. | yazilar/img/mini-akt-ogren.svg | !12 başlangıç: 9 çözdü, 3 takıldı
? Kaç nöron yeter? | İkisi yetiyor, ama **fazlası** bulmayı kolaylaştırıyor. | yazilar/img/mini-ft-kac.svg | !2 nöron: %82 ;; 4 nöron: %100
?? 3 · Neden önemliydi?
? Bu küçük bulmaca neden bir dönemi durdurdu? | Çözüm biliniyordu, ama gizli katmanı **eğitmenin** yaygın bir yolu yoktu. | yazilar/img/mini-dus-ne.svg | !çözüm var ≠ öğrenilebiliyor
? Sonra ne geldi ve nelere yol açtı? | **Geri yayılım** gizli katmanı eğitti, oradan derin ağlara gidildi. | yazilar/img/mini-akt-cozum.svg | !1969 → 1986 → 2012
?? 4 · Elinin altında dursun
? Hangi formül ve terimler yeter? | Üç formül, altı terim: | yazilar/img/mini-terim.svg | !!z = w₁·x₁ + w₂·x₂ + b ;; perceptron = tek nöronluk ağ ;; doğrusal ayrılabilir = tek çizgiyle bölünebilen ;; gizli katman = girdi ile cevap arasındaki nöronlar ;; geri yayılım = hatayı geriye dağıtmak ;; düzlük (plateau) = eğimin sıfıra yakın olduğu yer
? Hikâyeyi hangi makaleler yazdı? | Önce **Rumelhart 1986**, **çünkü** kapıyı o açtı. | yazilar/img/mini-calisma.svg | !Rosenblatt 1958 → Rumelhart 1986
? Çizgiyi kendim nerede çekerim? | Elinle çizgi çektiğin simülasyonda, sonra ağı eğittiğin iki derste. | yazilar/img/mini-ders.svg | !dene: tek çizgiyle dört nokta

## Sorun

### XOR ne istiyor?

**Tanım.** İki girdi var, her biri 0 ya da 1:

| $x_1$ | $x_2$ | Cevap | Neden? |
|---|---|---|---|
| 0 | 0 | **0** | ikisi aynı |
| 1 | 0 | **1** | yalnızca biri açık |
| 0 | 1 | **1** | yalnızca biri açık |
| 1 | 1 | **0** | ikisi aynı |

Sıradan bir yerde de karşına çıkar: merdivenin iki ucundaki lamba düğmesi. İkisi aynı yöndeyse lamba sönük, farklıysa yanıktır.

### Tek nöron neden çözemiyor?

**Formül.** Bir nöron girdileri ağırlıklarla çarpıp toplar ve "sonuç sıfırdan büyük mü?" diye sorar:

$$z = w_1·x_1 + w_2·x_2 + b ;; cevap = [ z > 0 ]$$

Burada $w_1$ ve $w_2$ ağırlıklar, $b$ eklenen sabit sayı (eşik), köşeli parantez "doğruysa 1, değilse 0" demek. Bu, düzleme **tek bir düz çizgi** çekmekle aynı şey: bir taraf 1, öbür taraf 0.

![Solda tek çizgi bir noktayı yanlış tarafta bırakıyor, sağda iki çizgi doğru ayırıyor](yazilar/img/xor-sinir.svg)

XOR'da 1'ler bir köşegende, 0'lar öbür köşegende. Hangi çizgiyi çekersen çek en az bir nokta yanlış tarafta kalıyor.

**Kanıt.** Ağırlıklar ne olursa olsun şu eşitlik geçerli:

$$z(0,0) + z(1,1) = z(1,0) + z(0,1)$$

XOR ise soldaki ikisinin sıfırın altında, sağdaki ikisinin üstünde olmasını istiyor. İki eksinin toplamı, iki artının toplamına eşit olamaz. Yani sorun yetersiz eğitim değil; **tek nöronla çözüm yok.**

## Çözüm

### Gizli katman ne yapıyor?

**Fikir.** Araya iki nöron koyunca her biri daha kolay bir soruya bakıyor. Çıkış nöronu bunları birleştiriyor: *en az biri açık, ama ikisi birden değil.* Çalışan bir örnek:

| Nöron | Sorduğu soru | Formül |
|---|---|---|
| $h_1$ (VEYA) | en az biri açık mı? | $[ 10·x_1 + 10·x_2 − 5 > 0 ]$ |
| $h_2$ (VE) | ikisi de açık mı? | $[ 10·x_1 + 10·x_2 − 15 > 0 ]$ |
| $y$ (XOR) | biri açık, ama ikisi değil mi? | $[ 10·h_1 − 10·h_2 − 5 > 0 ]$ |

**Dene.** Dört satırı bu formüllere koyunca:

| $x_1$, $x_2$ | $h_1$ | $h_2$ | $y$ |
|---|---|---|---|
| 0, 0 | 0 | 0 | **0** |
| 1, 0 | 1 | 0 | **1** |
| 0, 1 | 1 | 0 | **1** |
| 1, 1 | 1 | 1 | **0** |

Gizli katman soruyu çözmüyor aslında; **soruyu çözülebilir bir biçime sokuyor.** Derin ağların yaptığı da bu işin üst üste tekrarı.

### Örnek: ağ yanlışını nasıl düzeltiyor?

**Görev.** Yukarıdaki ağırlıkları ben yazdım. Bir tanesini, $h_2$'nin ağırlığını (doğrusu −10) silip **0** yapalım; ağ onu geri bulabiliyor mu? Ötekiler yerinde dursun ki tek bir sayıyı izleyebilelim.

**Formül.** Sert "0 ya da 1" yerine yumuşak bir geçiş, sigmoid ($σ$) kullanıyoruz, çünkü sert basamakta azıcık oynatmak cevabı değiştirmez ve ağ hangi yöne gideceğini bilemez:

$$ŷ = σ(10·h_1 + v·h_2 − 5) ;; yeni\ v = v − 5·(ŷ − y)·h_2$$

Burada $ŷ$ ağın cevabı, $y$ istenen cevap, 5 ise adımın boyu. Hatayı $h_2$ ile çarpıyoruz, çünkü $v$ cevabı ancak $h_2$ kadar değiştirebilir. İlk üç satırda $h_2$ = 0 olduğu için onlar $v$'ye karışmıyor; bütün iş (1,1) satırında:

| Tur | $v$ | (1,1) için cevap | İstenen | Hata |
|---|---|---|---|---|
| 0 | 0 | 0,993 | 0 | +0,993 |
| 1 | −4,97 | 0,508 | 0 | +0,508 |
| 2 | −7,51 | 0,075 | 0 | +0,075 |
| 3 | −7,88 | 0,053 | 0 | +0,053 |
| 7 | **−8,67** | **0,025** | 0 | +0,025 |

Hata artı olduğu için $v$ küçülüyor ve −10'a doğru iniyor. Başta hızlı, sonra yavaş, çünkü hata küçüldükçe adım da küçülüyor. Bütün ağırlıklar için bu payı geriye doğru hesaplama işinin adı **geri yayılım** (backpropagation).

### Ağ bu ağırlıkları kendisi bulabiliyor mu?

**Deney.** Çoğu zaman evet. Aynı ağı 12 farklı rastgele başlangıçtan eğittim: **9'u çözdü, 3'ü takıldı.** Takılanlarda ağın yapısı yeterliydi, ama öğrenme kötü bir köşede sıkıştı.

> Bir çözümün var olması, eğitimin onu bulacağı anlamına gelmiyor.

### Kaç nöron yeter?

**Deney.** Çözüm için iki gizli nöron yetiyor. Peki **bulmak** için? Her boydan 400 ağı rastgele başlangıçlarla eğittim:

![Bir nöron yüzde 0, iki nöron yüzde 82, üç nöron yüzde 98, dört ve sekiz nöron yüzde 100](yazilar/img/xor-basari.svg)

Tek nöron hiç çözemedi, kanıt da bunu söylüyordu. İki nöron 400 denemenin %82'sinde, dört nöron **hepsinde** çözdü. Fazladan nöron çözüm için gerekmiyor, ama yola daha çok seçenek katıyor: biri kötü başlasa öteki işi üstleniyor.

Bugünün dev modellerinin gereğinden geniş olmasının bir nedeni de bu fikirle akraba: bol ağırlık, iyi bir çözüme **ulaşmayı** kolaylaştırıyor.

| Gizli katmanın artıları | Eksileri |
|---|---|
| Düz çizgiyle ayrılmayanı ayırır | Eğitim her başlangıçta aynı yere varmaz |
| Soruyu kolay parçalara kendisi böler | Hangi parçayı neden seçtiğini okumak zor |
| Genişledikçe eğitmek kolaylaşır | Genişledikçe ezberlemesi de kolaylaşır |

## Neden önemliydi?

### Bu küçük bulmaca neden bir dönemi durdurdu?

**Dönem.** 1958'de Frank Rosenblatt **perceptron**'u tanıttı: örneklerden öğrenen tek katmanlı bir ağ. Beklenti büyüktü. 1969'da Minsky ve Papert "Perceptrons" kitabında böyle ağların neleri **asla** yapamayacağını matematikle gösterdi. XOR, bunun en küçük örneği.

**Asıl dert.** Gizli katmanın XOR'u çözeceği biliniyordu. Bilinmeyen, o katmanın ağırlıklarını ağa nasıl **buldurulacağıydı:** cevap yanlışsa suç hangi gizli nöronda? Bu sorunun yaygın kabul gören bir cevabı yoktu.

### Sonra ne geldi ve nelere yol açtı?

![Perceptron 1958, XOR engeli 1969, Geri yayılım 1986, Derin ağlar 2012. Aralarında her birinin bıraktığı dert yazıyor](yazilar/img/xor-zincir.svg)

| Ne geldi? | Hangi derde? | Nasıl? |
|---|---|---|
| **Geri yayılım** (1986) | gizli nöronun suçu ne kadar? | hatayı sondan başa, ağırlıklarla çarparak dağıtmak |
| **Yeni aktivasyonlar** | derinde sönen uyarı | sigmoid yerine ReLU gibi bükümler |
| **Hafızalı ağlar** (RNN) | sıra ve değişken boy | aynı hücreyi her kelimede yeniden kullanmak |

1986'da Rumelhart, Hinton ve Williams geri yayılımla gizli katmanların kendi kendine işe yarar parçalar bulduğunu gösterdi. (Fikrin kendisi daha eskiydi; yaygınlaştıran bu çalışma oldu.) Bugünkü dil modelleri de aynı yöntemle eğitiliyor.

Bükümün neden şart olduğunu [Aktivasyon yazısında](#/aktivasyon), sıranın nasıl işe katıldığını [RNN yazısında](#/rnn) açıyorum.

Başlıktaki sorunun cevabı: tek nöron XOR'u çözemez, **çünkü** tek bir düz çizgi çizer ve XOR'un 1'leri çaprazda durur. Araya giren iki nöron soruyu, tek çizgiyle çözülebilen iki parçaya böler.

## Elinin altında dursun

### Hangi formül ve terimler yeter?

| Formül | Ne söylüyor? |
|---|---|
| $z = w_1·x_1 + w_2·x_2 + b$ | bir nöronun topladığı değer; $z = 0$ düz bir çizgidir |
| $z(0,0) + z(1,1) = z(1,0) + z(0,1)$ | tek çizgiyle olmayacağının kanıtı |
| $yeni\ v = v − adım·(ŷ − y)·h_2$ | hatayı, payı olan ağırlığa yüklemek |

| Terim | Anlamı |
|---|---|
| **Perceptron** | örneklerden öğrenen tek katmanlı ağ |
| **Doğrusal ayrılabilir** (linearly separable) | tek bir düz çizgiyle ikiye bölünebilen |
| **Gizli katman** (hidden layer) | girdi ile cevap arasındaki nöronlar |
| **Geri yayılım** (backpropagation) | hatayı sondan başa dağıtıp her ağırlığın payını bulmak |
| **Sigmoid** ($σ$) | sonucu 0 ile 1 arasına yumuşakça sığdıran büküm |
| **Düzlük** (plateau) | eğimin sıfıra yakın olduğu, ağın çok yavaşladığı yer |

### Hikâyeyi hangi makaleler yazdı?

- **McCulloch, Pitts (1943)**, "A Logical Calculus of the Ideas Immanent in Nervous Activity". Nöronu mantık kapısı gibi modelledi.
- **Rosenblatt (1958)**, "The Perceptron". Örneklerden öğrenen ilk ünlü ağ.
- **Minsky, Papert (1969)**, "Perceptrons". Tek katmanın sınırlarını kanıtladı.
- **Rumelhart, Hinton, Williams (1986)**, "Learning Representations by Back-propagating Errors". Gizli katmanı eğitmenin yolunu yaygınlaştırdı.
- **Cybenko (1989)**, "Approximation by Superpositions of a Sigmoidal Function". Yeterince geniş tek bir gizli katmanın sürekli eğrilere istenen kadar yaklaşabildiğini kanıtladı.

Birini okuyacaksan **Rumelhart 1986**, çünkü birkaç sayfada hem yöntemi hem gizli nöronların neyi öğrendiğini anlatıyor.

### Çizgiyi kendim nerede çekerim?

{{iframe ../blog/sim/index.html#xor 685}}

Önce "Tek nöron" ile dört noktayı doğru bölmeyi dene; en fazla üçünü tutturabilirsin. Sonra "İki nöron"a geç ve iki çizginin arasında kalan şeridi ayarla.

**İlgili dersler**

- [XOR dersi](../yapay-zeka/index.html#ders=xor): çizgiyi elinle çekmeyi dene, sonra ağı eğit ve iki nöronun neyi öğrendiğini haritada gör.
- [Neural Network dersi](../yapay-zeka/index.html#ders=neural): takılan başlangıçları seç ve neden takıldıklarına bak.

**Kodla dene**

Sayıları değiştirip dört satırı da doğru yapmaya çalış. Önce tek nöronla dene (`return h1`):

```
def ag(x1, x2):
    h1 = int(10*x1 + 10*x2 - 5 > 0)      # en az biri
    h2 = int(10*x1 + 10*x2 - 15 > 0)     # ikisi de
    return int(10*h1 - 10*h2 - 5 > 0)    # biri, ama ikisi değil
for x in [(0, 0), (1, 0), (0, 1), (1, 1)]:
    print(x, ag(*x))
```

(400 denemelik ölçüm bu yazı için yapıldı: sigmoid nöronlar, 8.000 tur; ayarlar değişirse oranlar da değişir. 12 başlangıçlık deney sitedeki dersin ağından. Kaynaklar genel bilgiden aktarıldı, özgün metinlerin tamamı okunmadı.)
