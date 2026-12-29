# XOR: tek nöron neden çözemez?

Kural çocuk oyuncağı: iki girdiden **yalnızca biri** açıksa cevap 1, ikisi de aynıysa 0. Yine de yapay zekâ tarihinin en ünlü engellerinden biri oldu. Minsky ve Papert 1969'da tek katmanlı ağların bunu çözemeyeceğini gösterdi; sinir ağlarına ilgi uzun süre azaldı.

?= Tek nöron **tek bir düz çizgi** çizer, XOR ise bir çizgiyle ayrılmaz. Araya iki nöron koyunca iki çizgi olur ve soru çözülür.
?? 1 · Sorun
? XOR ne istiyor? | İki girdi **farklıysa** 1, aynıysa 0. | yazilar/img/mini-akt-ampul.svg | !0,0 → 0 · 1,0 → 1 ;; 0,1 → 1 · 1,1 → 0
? Tek nöron neden çözemiyor? | Çizdiği çizgi en az bir noktayı **yanlış tarafta** bırakıyor. Kanıtı tek satır. | yazilar/img/mini-akt-sorun.svg | !z(0,0) + z(1,1) = z(1,0) + z(0,1)
?? 2 · Çözüm
? Gizli katman ne yapıyor? | Soruyu **iki kolay soruya** bölüyor. | yazilar/img/kapak-xor.svg | !en az biri açık (VEYA) ;; ama ikisi birden değil (VE)
? Ağ bu ağırlıkları kendisi bulabiliyor mu? | Çoğu zaman. Bazen **kötü bir köşede** sıkışıyor. | yazilar/img/mini-akt-ogren.svg | !12 başlangıç: 9 çözdü, 3 takıldı
? Çizgiyi kendim nerede çekerim? | Elinle çizgi çekip sonra ağı eğitebileceğin iki derste. | yazilar/img/mini-ders.svg | !!dene: tek çizgiyle dört noktayı ayır

## Sorun

### XOR ne istiyor?

**Tanım.** İki girdi var, her biri 0 ya da 1:

| $x_1$ | $x_2$ | Cevap | Neden? |
|---|---|---|---|
| 0 | 0 | **0** | ikisi aynı |
| 1 | 0 | **1** | yalnızca biri açık |
| 0 | 1 | **1** | yalnızca biri açık |
| 1 | 1 | **0** | ikisi aynı |

### Tek nöron neden çözemiyor?

**Formül.** Bir nöron girdileri ağırlıklarla çarpıp toplar ve "sonuç eşikten büyük mü?" diye sorar:

$$z = w_1·x_1 + w_2·x_2 ;; cevap = [ z > eşik ]$$

Burada $w_1$ ve $w_2$ ağırlıklar, köşeli parantez "doğruysa 1, değilse 0" demek. Bu, düzleme **tek bir düz çizgi** çekmekle aynı şey: bir taraf 1, öbür taraf 0.

![Solda tek çizgi bir noktayı yanlış tarafta bırakıyor, sağda iki çizgi doğru ayırıyor](yazilar/img/xor-sinir.svg)

XOR'da 1'ler bir köşegende, 0'lar öbür köşegende. Hangi çizgiyi çekersen çek en az bir nokta yanlış tarafta kalıyor.

**Kanıt.** Ağırlıklar ne olursa olsun şu eşitlik geçerli:

$$z(0,0) + z(1,1) = z(1,0) + z(0,1)$$

XOR ise soldaki ikisinin eşiğin altında, sağdaki ikisinin üstünde olmasını istiyor. Küçük iki sayının toplamı, büyük iki sayının toplamına eşit olamaz. Yani sorun yetersiz eğitim değil; **tek nöronla çözüm yok.**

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

### Ağ bu ağırlıkları kendisi bulabiliyor mu?

**Deney.** Çoğu zaman evet. Aynı ağı 12 farklı rastgele başlangıçtan eğittim: **9'u çözdü, 3'ü takıldı.** Takılanlarda ağın yapısı yeterliydi, ama öğrenme kötü bir köşede sıkıştı.

> Bir çözümün var olması, eğitimin onu bulacağı anlamına gelmiyor.

### Çizgiyi kendim nerede çekerim?

- [XOR dersi](../yapay-zeka/index.html#ders=xor): çizgiyi elinle çekmeyi dene, sonra ağı eğit ve iki nöronun neyi öğrendiğini haritada gör.
- [Neural Network dersi](../yapay-zeka/index.html#ders=neural): takılan başlangıçları seç ve neden takıldıklarına bak.
