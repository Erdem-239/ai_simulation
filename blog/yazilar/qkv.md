# Q, K, V: attention'ın kalbindeki üç harf

Biri sorar, biri eşleşir, biri bilgiyi verir. Bugünkü dil modellerinin merkezindeki hesap bu üç harfle yazılıyor.

"Kedi süt içti çünkü **o** acıkmıştı." Buradaki "o" kelimesinin "kedi"ye bakması gerekiyor. Bunu ona kimse söylemiyor; bir hesapla buluyor. Hesabın üç parçası var: **Q, K ve V.**

## Üç kart

Her kelime üç ayrı kart çıkarır:

- **Q (sorgu):** "Ben ne arıyorum?"
- **K (anahtar):** "Bende ne var?"
- **V (değer):** "Beni seçersen sana ne veririm?"

Kütüphane gibi düşün. Aradığın konu Q, kitabın sırtındaki etiket K, kitabın içindeki yazı V.

## Dört adımda hesap

Kartları iki sayıyla sınırlayalım. İlk sayı "canlı mı", ikincisi "içilir mi" olsun. Sayılar örnek için elle seçildi; gerçek modelde yüzlerce sayı vardır ve anlamları bu kadar temiz değildir.

**1. Sor.** "o" bir canlı arıyor: Q = (2 ; 0)

**2. Karşılaştır.** Q'yu her kelimenin K'sıyla çarpıp topla:

```
kedi  (2 ; 0,5)   → 2·2   + 0·0,5 = 4
süt   (0 ; 2)     → 2·0   + 0·2   = 0
o     (0,5 ; 0,5) → 2·0,5 + 0·0,5 = 1
içti, çünkü (0;0) → 0
```

**3. Yüzdeye çevir.** Skorlar önce küçültülür, sonra softmax ile yüzde olur.

![o kelimesinin dikkati: kedi yüzde 77, o yüzde 9, süt, içti ve çünkü yaklaşık yüzde 5'er](yazilar/img/qkv-yuzde.svg)

**4. Karıştır.** Her kelimenin V'si kendi yüzdesiyle çarpılıp toplanır. "o" artık dörtte üçü "kedi"den gelen yeni bir karta sahip.

## Neden üç ayrı tablo?

Tek kart kullansak her kelime en çok **kendine benzeyene** bakardı. Oysa "o" kendine benzeyen bir kelime aramıyor, kendisini açıklayan bir kelime arıyor. "Aradığım" ile "bende olan" farklı şeyler olduğu için Q ve K ayrılıyor.

V'nin ayrı olmasının nedeni de benzer: bir şeyi **bulmaya** yarayan bilgi, bulunca **taşımak** istediğin bilgi olmak zorunda değil. Kitabın sırtındaki etiketi okumazsın, içini okursun.

Bu üç kartı çıkaran tablolar eğitimde öğrenilir. Başta rastgeledirler; doğru yere bakmak hatayı azalttığı için zamanla yararlı sorular sormayı öğrenirler.

## Skorlar neden küçültülüyor?

Kartlar uzadıkça skorlar büyür, büyük skorlar da yüzdeyi tek kelimeye kilitler. Rastgele kartlarla ölçtük: kart boyu 256 iken denemelerin **%69'unda** bütün dikkat (%99'dan fazlası) tek kelimeye gitti. Kilitlenen dikkat zor öğrenir.

Çözüm, skoru kart boyunun kareköküne bölmek. Formüldeki √d buradan gelir:

```
dikkat = softmax( Q · Kᵀ / √d ) · V
```

Ürkütücü görünen bu satır, yukarıdaki dört adımın kısaltılmışı.

> Q ve K nereye bakılacağını, V oradan ne alınacağını belirler.

Hesapta bir eksik var: "kedi köpeği kovaladı" ile "köpek kediyi kovaladı" arasındaki farkı göremiyor. O eksiği [RoPE yazısı](#/dikkatte-konum) anlatıyor.

## Kendin dene

- [Self-Attention dersi](../yapay-zeka/index.html#ders=attention): Q, K, V tablolarını canlı sayılarla izle, kendi kendine öğrenmesini seyret.
- [Matris çarpımı animasyonu](../yapay-zeka/harita/matris-animasyon.html#gpt2): aynı hesap GPT-2 boyutunda.

## Kaynak

- Vaswani ve arkadaşları (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
