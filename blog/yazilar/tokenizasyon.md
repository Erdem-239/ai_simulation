# Tokenizasyon: dil modelleri neden harfleri görmüyor?

Bir dil modeline "bu kelimede kaç tane r var?" diye sorunca şaşırtıcı hatalar yapabiliyor. Bir nedeni basit: model **harfleri görmüyor.** Metni ona parçalar hâlinde veriyoruz. O parçalara **token** deniyor.

## Neden harf harf değil?

Harf harf okutsak metin çok uzardı. Kelime kelime okutsak sözlük devasa olurdu; Türkçede daha da kötü, çünkü "kitap", "kitaplar", "kitaplarımızdan" ayrı kelimeler sayılırdı.

Çözüm ikisinin arası: **sık geçen harf grupları.**

## Parçalar nasıl bulunuyor?

En yaygın yöntemin adı BPE ve tek bir kuralı var: metinde **en sık yan yana gelen iki parçayı birleştir,** sonra baştan başla.

30 kelimelik küçük bir Türkçe metinde denedik. İlk birleşen parçalar:

```
d + a  → da
a + r  → ar
l + ar → lar
l + er → ler
```

Hiç dilbilgisi öğretmedik. Program çoğul ekini ve bulunma ekini **yalnızca sayarak** buldu. Daha önce hiç görmediği "evlerimizde" kelimesini de içindeki "ler" ve "de" ile parçaladı.

## Türkçe daha mı pahalı?

![Kitaplarımızdan birini okudum: GPT-2 sözlüğünde 15 parça, yeni sözlükte 10. Aynı cümlenin İngilizcesi ikisinde de 7 parça](yazilar/img/token-turkce.svg)

Aynı cümleyi iki gerçek sözlükle ölçtük. "Kitaplarımızdan birini okudum." GPT-2'nin sözlüğünde **15** parça, GPT-4o'nun kullandığı daha büyük sözlükte **10.** İngilizcesi ("I read one of our books.") ikisinde de **7.**

Bu yalnızca bir merak konusu değil:

- Ücret token başına alınıyorsa aynı fikir **daha pahalıya** geliyor.
- Modelin okuyabildiği alan token ile ölçülüyorsa **daha az metin** sığıyor.

Fark yeni sözlüklerde azalıyor, çünkü içlerine daha çok Türkçe parça giriyor. "larımız" artık tek parça.

(Bunlar birkaç cümlelik ölçümler. "Türkçe her zaman şu kadar pahalı" demek için çok daha fazla metin gerekir.)

## Garipliklerin kaynağı

- **Harf saymak** zor, çünkü model "çilek"i harfler olarak değil bir iki numara olarak görüyor.
- **Uzun sayılar** tuhaf bölünüyor: 12345, "123" ve "45" oluyor. Basamakları alt alta getirmek zorlaşıyor.
- **Baştaki boşluk** bile numarayı değiştiriyor: "kedi" ile " kedi" iki ayrı parça olabilir.

> Model senin yazdığını okumuyor. Yazdığının parçalara bölünmüş hâlini okuyor.

## Kendin dene

- [Tokenizasyon dersi](../yapay-zeka/index.html#ders=tok): kendi metnini yapıştır, parçaların tek tek birleşmesini izle.
