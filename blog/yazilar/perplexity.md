# Perplexity: dil modellerinin şaşkınlık puanı

Dil modeli tek bir oyunla eğitilir: **sıradaki kelimeyi tahmin et.** İnternetten toplanan metinlerle bu oyun milyarlarca kez oynanır; buna ön eğitim (pretraining) denir. Peki modelin oyunda iyileştiğini nasıl anlarız? En eski ölçülerden biri **perplexity**, yani "şaşkınlık".

## Bir sayı, bir zar

Perplexity şunu söyler: model sıradaki parçayı tahmin ederken ortalama **kaç seçenek arasında kalmış gibi** kararsız?

- **2:** yazı tura atıyor.
- **6:** zar atıyor.
- **1:** hiç şaşırmıyor, hep emin ve hep haklı.

Hesabı kısa: doğru parçaya verdiği olasılıkların ortalama kaybını al, e üzerine koy.

```
perplexity = e^kayıp
```

## Minik modelde izleyelim

Yalnızca yedi karakter bilen küçücük bir model var: `1 2 3 4 + = .` Ona beş toplama satırı okutuyoruz: 1+1=2, 1+2=3, 1+3=4, 2+2=4, 3+1=4.

Hiç eğitilmemişken perplexity'si **6,8.** Yedi karakter arasında neredeyse körlemesine seçiyor. Eğitimin sonunda **1,31.**

1'e inmiyor, inemez de: "1+" gördüğünde ardından 1 mi, 2 mi, 3 mü geleceğini kimse bilemez. Metnin kendi belirsizliği tabanı belirler.

## Peki toplamayı öğrendi mi?

Bir satırı bilerek saklamıştık: **2+1=3.** Aynı eğitim boyunca o satırdaki perplexity:

![Eğitim ilerledikçe görülen satırlarda perplexity 6,8'den 1,31'e iniyor; hiç görülmeyen 2+1=3 satırında 7,0'dan önce 3,2'ye inip sonra 42'ye çıkıyor](yazilar/img/perplexity-gorulmeyen.svg)

Önce düşüyor, sonra **42'ye** fırlıyor. Model "2+1=" için **4** diyor, hem de %99,9 eminlikle. Eğitim uzadıkça gördüğünü daha iyi, görmediğini daha kötü tahmin ediyor. Buna aşırı öğrenme deniyor.

Bu yüzden eğitim metninde ölçülen perplexity tek başına bir şey ispatlamaz. Ölçü, modelin **hiç görmediği** metinde alınmalı.

## Neyi ölçmez?

- **Doğruluğu.** İnternette sık geçen bir yanlış, düşük perplexity alır. Ölçülen şey "doğru mu" değil, "beklenir mi".
- **Yararlılığı.** Ön eğitimi bitmiş bir modele soru sorarsan cevap yerine yeni bir soru yazabilir; çünkü metinlerde soruların ardından çoğu zaman soru gelir. Sohbet etmeyi sonraki eğitimde öğrenir.
- **Modeller arası farkı, her zaman.** Bir model "kitaplarımızdan" kelimesini 3, öteki 6 parçaya bölüyorsa sayılar aynı şeyi ölçmez. Karşılaştırmak için aynı metin ve aynı parçalama (ya da parça başına değil kelime başına hesap) gerekir.

## O zaman neden kullanılıyor?

Çünkü ucuz, sürekli ve erken haber veriyor. Eğitim sürerken her an bakabilirsin; düşmüyorsa bir şeyler ters gidiyordur. Modelin işe yarayıp yaramadığını ise ayrı testlerle ölçmek gerekir.

## Büyük modellerde küçük farklar

Kasım 2026'da OpenAI'ın baş bilimcisi Jakub Pachocki, şirket içindeki bir ölçümü paylaştı. Modellerin daha önce görmediği sabit bir kod metninde **kayıp** (perplexity'nin logaritması) şöyleydi:

- **GPT-3.5:** yaklaşık 0,99. Perplexity olarak 2,7.
- **GPT-4:** yaklaşık 0,91. Perplexity olarak 2,5.

Kâğıt üzerinde küçücük bir fark. İki modeli kullananlar için ise büyüktü. Pachocki, kayıp düştükçe bazı yeteneklerin beklenmedik biçimde ortaya çıktığını anlatıyor ve laboratuvarların ortak bir sınır üzerinde anlaşmasını öneriyor.

Temkinli okumak gerek: sayılar şirketin kendi ölçümü, metin herkese açık değil. Başka bir laboratuvarın sayısıyla yan yana konamaz. Hangi yeteneğin hangi eşikte geleceği de önceden bilinmiyor.

> Perplexity modelin ne kadar şaşırdığını söyler. Haklı olup olmadığını söylemez.

## Kendin dene

- [GPT Test dersi](../yapay-zeka/index.html#ders=gpt): benzer bir minik modeli eğit, sonra ona hiç görmediği bir toplamı sor.
- [Aşırı Öğrenme dersi](../yapay-zeka/index.html#ders=ovf): aynı U şeklindeki eğriyi başka bir örnekte gör.
- [Tokenizasyon dersi](../yapay-zeka/index.html#ders=tok): metin parçalara nasıl bölünüyor?

## Kaynak

- Jakub Pachocki, OpenAI (Kasım 2026), "Perplexity and Intelligence". Yazının aslını açamadım; bu bölümdeki sayıları kendim doğrulayamadım.
