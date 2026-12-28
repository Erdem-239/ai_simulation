# Temperature: dil modelleri neden her seferinde farklı cevap veriyor?

Bir modele aynı soruyu iki kez sorunca iki farklı cevap alabilirsin. Fikrini değiştirmedi; **zar attı.**

## Model kelime değil, liste verir

Model her adımda tek bir kelime söylemez. Bütün olası kelimelere birer **olasılık** verir. "Kedi süt ..." için: içti %70, döktü %15, sevdi %10 gibi. Bu listeden bir kelime seçmek ayrı bir iş ve onu nasıl yaptığın, metnin havasını belirliyor.

## Hep en olasıyı seçsek?

En akla yatkın yol bu gibi. Yirmi cümleyle eğitilmiş küçük bir modelde denedik:

```
kedi süt içti . kedi süt içti . kedi süt içti . kedi süt içti .
```

Model bir döngüye girdi. 16 kelimede yalnızca 4 farklı kelime kullandı. Bu yöntem kısa ve kesin cevaplarda iyi, uzun metinde tekrara düşebiliyor.

Daha şaşırtıcısı: en olasıyı seçmek **en olası cümleyi** de vermiyor. Aynı modelde adım adım en iyiyi seçince cümlenin olasılığı %11 çıktı. İki yolu birden takip edip karşılaştırınca **%25'lik** bir cümle bulundu. Satrançta her hamlede en değerli taşı almak gibi: tek tek iyi, toplamda değil.

## Sıcaklık: cesaret ayarı

**Sıcaklık,** olasılıkları seçimden önce sivriltir ya da düzleştirir. Üç adayın puanı 2, 1 ve 0 olsun:

```
sıcaklık 0,5 → %87  %12  %2    temkinli
sıcaklık 1   → %67  %24  %9
sıcaklık 2   → %51  %31  %19   cesur
```

Sıralama değişmez, yalnızca arkadakilerin şansı artar. Küçük modelde sıcaklığı 0,3'ten 1,5'e çıkarınca 300 denemede üretilen farklı cümle sayısı 85'ten **245'e** çıktı. Eğitimde az geçen kelime çiftlerinin payı da **%3,5'ten %23,5'e.** Çeşitlilik ile tuhaflık birlikte geliyor.

## Listeyi kısaltmak

Zarı bütün sözlükle atmak riskli: binlerce saçma kelimenin her birinin şansı küçük ama toplamı küçük değil. Bu yüzden önce liste kısaltılır:

- **Top-k:** en olası k kelimeyi tut. Hep aynı sayıda.
- **Top-p:** olasılıklar toplanıp p'yi (örneğin %90) geçene kadar tut. Model eminse iki kelime kalır, kararsızsa yüz.

## Hangisi ne zaman?

- **Veri çıkarma, kod, sınıflandırma:** düşük sıcaklık.
- **Sohbet:** orta.
- **Fikir üretme, hikâye:** daha yüksek; beş tane üretip seç.

Yaygın bir yanılgı: sıcaklığı sıfıra indirmek modeli **doğru** yapmaz, yalnızca daha **kararlı** yapar. Yanlış biliyorsa her seferinde aynı yanlışı söyler.

> Yaratıcılık ayarı diye bir şey yok. Az olası kelimelere ne kadar şans verdiğin var.

## Kendin dene

- [Üretim Stratejileri dersi](../yapay-zeka/index.html#ders=gen): sıcaklığı kaydır, aynı cümlenin nasıl değiştiğini gör.
