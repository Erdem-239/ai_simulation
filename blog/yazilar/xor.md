# XOR: tek nöron neden çözemez?

Kural çocuk oyuncağı: iki girdiden **yalnızca biri** açıksa cevap 1, ikisi de aynıysa 0.

- (0, 0) → 0
- (1, 0) → 1
- (0, 1) → 1
- (1, 1) → 0

Bu dört satırlık tablo, yapay zekâ tarihinin en ünlü engellerinden biri oldu. Minsky ve Papert 1969'da tek katmanlı ağların bunu çözemeyeceğini gösterdi; sinir ağlarına ilgi uzun süre azaldı.

## Tek nöron bir çizgi çizer

Bir nöron girdileri ağırlıklarla çarpıp toplar ve "sonuç eşikten büyük mü?" diye sorar. Bu, düzleme **tek bir düz çizgi** çekmek demek: bir taraf 1, öbür taraf 0.

![Solda tek çizgi bir noktayı yanlış tarafta bırakıyor, sağda iki çizgi doğru ayırıyor](yazilar/img/xor-sinir.svg)

XOR'da 1'ler bir köşegende, 0'lar öbür köşegende. Hangi çizgiyi çekersen çek en az bir nokta yanlış tarafta kalıyor.

Bunun kısa bir kanıtı da var. Nöronun topladığı değere z dersek, ağırlıklar ne olursa olsun şu eşitlik geçerli:

```
z(0,0) + z(1,1) = z(1,0) + z(0,1)
```

XOR ise soldaki ikisinin eşiğin altında, sağdaki ikisinin üstünde olmasını istiyor. Küçük iki sayının toplamı, büyük iki sayının toplamına eşit olamaz. Yani sorun yetersiz eğitim değil; **tek nöronla çözüm yok.**

## Gizli katman ne yapıyor?

Araya iki nöron koyunca her biri daha kolay bir soruya bakıyor:

- Birinci nöron: "**en az biri** açık mı?" (VEYA)
- İkinci nöron: "**ikisi de** açık mı?" (VE)

Çıkış nöronu bunları birleştiriyor: *en az biri açık, ama ikisi birden değil.* Bu tam olarak XOR. Çalışan bir örnek:

```
h1 = [10·x1 + 10·x2 −  5 > 0]     (VEYA)
h2 = [10·x1 + 10·x2 − 15 > 0]     (VE)
y  = [10·h1 − 10·h2 −  5 > 0]     (XOR)
```

Gizli katman soruyu çözmüyor aslında; **soruyu çözülebilir bir biçime sokuyor.** Derin ağların yaptığı da bu işin üst üste tekrarı.

## Peki ağ bu ağırlıkları kendisi bulabiliyor mu?

Çoğu zaman evet. Aynı ağı 12 farklı rastgele başlangıçtan eğittim: **9'u çözdü, 3'ü takıldı.** Takılanlarda ağın yapısı yeterliydi, ama öğrenme kötü bir köşede sıkıştı.

> Bir çözümün var olması, eğitimin onu bulacağı anlamına gelmiyor.

## Kendin dene

- [XOR dersi](../yapay-zeka/index.html#ders=xor): çizgiyi elinle çekmeyi dene, sonra ağı eğit ve iki nöronun neyi öğrendiğini haritada gör.
- [Neural Network dersi](../yapay-zeka/index.html#ders=neural): takılan başlangıçları seç ve neden takıldıklarına bak.
