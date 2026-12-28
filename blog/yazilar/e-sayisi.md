# e sayısı dil modellerinin içinde ne arıyor?

Pi'yi herkes duymuştur: çemberin sayısı. Onun daha az tanınan bir kardeşi var. Bankadaki faizde, rastgele sayılarda ve bugün konuştuğun yapay zekânın içinde karşına çıkıyor. Adı kısacık: **e**. Değeri yaklaşık **2,718.**

## Bir bankayla başlayalım

Hayalî bir banka düşün. Yılda **%100** faiz veriyor. 1 lira yatırdın, yıl sonunda 2 liran oldu.

Peki banka faizi yılda bir değil de iki kez, yarımşar yarımşar işletse? Altı ay sonra 1,50 liran olur. İkinci altı ayda faiz artık 1,50'ye işler: yıl sonunda 2,25. Daha iyi. O zaman daha sık işletelim:

```
yılda bir    → 2,00 lira
iki kez      → 2,25
her ay       → 2,61
her gün      → 2,7146
her saat     → 2,7181
```

Sıklık arttıkça para artıyor ama **sonsuza gitmiyor.** Bir duvara yaklaşıyor. O duvarın adı e.

![Faiz ne kadar sık işlerse işlesin 1 lira yıl sonunda 2,718'i geçemiyor](yazilar/img/e-duvar.svg)

Jacob Bernoulli bu soruyla 1683'te uğraştı. Sayıya "e" harfini veren ise Leonhard Euler oldu; ilk kez 1731'de bir mektubunda kullandı. Neden bu harfi seçtiği bilinmiyor.

## Bir deney: 1'i geçmek için kaç sayı?

Bilgisayara 0 ile 1 arasında rastgele sayılar seçtirip toplattım. Toplam 1'i geçince dursun, kaç sayı kullandığını yazsın. Bazen 2 sayı yetiyor, bazen 3 ya da 4 gerekiyor. Ortalaması kaç?

- **10 denemede:** 3,3
- **100 denemede:** 2,79
- **1.000 denemede:** 2,717
- **1 milyon denemede:** 2,7183

Ortada ne banka var ne faiz. Sayı yine aynı.

## Neden bu kadar özel?

Bir şeyin **büyüme hızı, o anki büyüklüğüne eşitse** orada e vardır.

Bunu 2ˣ ve 3ˣ ile karşılaştır. x = 1 noktasında:

- 2ˣ: değeri 2, hızı **1,39.** Kendisinden yavaş büyüyor.
- 3ˣ: değeri 3, hızı **3,30.** Kendisinden hızlı büyüyor.
- eˣ: değeri 2,718, hızı da **2,718.**

Matematikçiler için bu büyük kolaylık: hızını hesaplamak istediğinde yeni bir şey bulman gerekmiyor, sayının kendisi cevap.

## Yapay zekânın içinde ne işi var?

Dil modeli sıradaki kelime için olasılık değil, **puan** üretir. Puanlar eksi de olabilir, toplamları 1 etmez. Yüzdeye çevirmek için her puan e'nin üssüne konur, sonra toplama bölünür. Buna **softmax** deniyor. Puanlar 2, 1 ve 0 olsun:

```
e² = 7,39    → %66,5
e¹ = 2,72    → %24,5
e⁰ = 1,00    → %9,0
```

Eksi puanlar bile artıya döndü, sıra bozulmadı, toplam %100 oldu.

Peki illa e mi olmalı? **Hayır.** Aynı işi 2 ile de 10 ile de yapabilirsin:

- **2 ile:** %57, %29, %14. Daha kararsız bir model.
- **10 ile:** %90, %9, %1. Çok daha emin bir model.

Sayıyı değiştirmek, "sıcaklık" denen ayarı değiştirmekle aynı şey. e seçilmesinin nedeni sihirli olması değil, **hesabı kolaylaştırması.** Model öğrenirken milyarlarca kez "bu sayıyı azıcık oynatsam sonuç ne kadar değişir?" diye sorar. e'li fonksiyonların cevabı en sade olanıdır.

> e, büyümenin kendi kendini beslediği yerde ortaya çıkar. Yapay zekâ onu sihirli olduğu için değil, hesabı en sade yaptığı için kullanır.

## Kendin dene

- [Softmax ve Sıcaklık dersi](../yapay-zeka/index.html#ders=softmax): puanları ve sıcaklığı kaydır, yüzdelerin nasıl değiştiğini gör.
- [Yapı Taşları](../yapay-zeka/index.html#ders=matematik): üstel fonksiyonun ve logaritmanın türevi, alıştırmalarla.

Rastgele sayı deneyini de kendin yapabilirsin:

```
import random
n = 1000000
sayac = 0
for _ in range(n):
    toplam = 0
    while toplam <= 1:
        toplam += random.random()
        sayac += 1
print(sayac / n)   # 2,718 civarı
```

## Kaynak

- MacTutor Matematik Tarihi Arşivi, [The number e](https://mathshistory.st-andrews.ac.uk/HistTopics/e/)
- Faiz, rastgele sayı ve yüzde hesaplarını kendim yaptım.
