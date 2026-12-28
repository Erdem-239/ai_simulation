# LSTM, dil modellerine unutmayı nasıl öğretti?

Eski dil modelleri (RNN) cümleyi okurken yanında tek bir not taşır ve her kelimede o notu **baştan yazar**. Cümle uzadıkça baştaki bilgi kolayca silinip gider.

LSTM'in 1997'de getirdiği fikir basit: notu her seferinde yeniden yazma. Yanına bir **defter** koy, yalnızca gerekeni ekle, gerisine dokunma. Defterden satır silmeyi ise birkaç yıl sonra öğrendi: unutma kapısı ilk hâlinde yoktu, sonradan eklendi ve bugün LSTM denince bu hâli anlaşılıyor.

## Üç soru

LSTM her kelimede deftere bakıp üç soru sorar:

- **Ne kadarını silmeden bırakayım?** (unutma kapısı)
- **Yeni gelenin ne kadarını yazayım?** (giriş kapısı)
- **Defterin ne kadarını şimdi söyleyeyim?** (çıkış kapısı)

Her cevap 0 ile 1 arasında bir sayıdır; bir musluğun açıklığı gibi. 0 kapalı, 1 sonuna kadar açık.

![Eski defterden yeni deftere giden hat: önce tut kapısıyla çarpılır, sonra yaz kapısından geçen yeni bilgi eklenir; söyle kapısı defterden o anki notu çıkarır](yazilar/img/lstm-defter.svg)

Hesap da bu kadar kısa:

```
yeni defter = tut · eski defter
            + yaz · yeni bilgi

0,82 = 0,9 · 0,8 + 0,2 · 0,5
```

Eski defterde 0,8 yazıyordu. Ağ onun %90'ını tuttu, yeni bilginin %20'sini ekledi, 0,82 oldu.

Muslukların açıklığını kimse elle ayarlamaz. Ağ onları o anki kelimeye ve bir önceki notuna bakarak hesaplar; nasıl hesaplayacağını da eğitimde öğrenir.

## Asıl numara: toplamak

RNN öğrenirken hatayı sondan başa taşır ve sinyal her adımda bir sayıyla çarpılır. O sayı 0,5 ise kırk adım sonra sinyalin **trilyonda biri** kalır.

LSTM'in defterinde eski bilgi ağırlık tablosundan ve tanh'tan geçmez; yalnızca "tut" musluğuyla çarpılır, yenisi üstüne **eklenir**. Musluk 0,99 açıksa kırk adım sonra sinyalin yaklaşık **üçte ikisi** hâlâ yerindedir.

Çarpma tamamen kalkmıyor. Fark şu: çarpan artık ağın kelimeye göre açıp kapatabildiği bir musluk.

## Denedim: iki sayıyı aklında tut

LSTM'i ilk anlatan makaledeki klasik görevlerden birini küçük ölçekte kurdum. Ağ 40 sayı okuyor, bunların yalnızca **ikisi işaretli**. Sonda o ikisinin toplamını söylemesi gerekiyor; öteki 38 sayı gürültü.

RNN ile LSTM'e neredeyse aynı sayıda ağırlık verdim (yaklaşık 1.250) ve ikisini de 10 farklı rastgele başlangıçtan eğittim:

- **LSTM:** 10 denemenin 10'unda öğrendi. Ortalama hatası 0,02.
- **RNN:** hiçbirinde öğrenemedi. Ortalama hatası 0,33. Hiç okumadan hep "1" desen hatan yine 0,33 olurdu. Eğitimi iki kattan fazla uzatmak da değiştirmedi.

LSTM'in defterine de baktım. İşaretli bir sayı geldiğinde deftere, işaretsiz bir sayıya göre **1,8 kat** fazla yazıyordu. "Yalnız işaretlilere bak" diye bir kural vermemiştim; bunu hatasından çıkardı.

## Beklemediğim sonuç

Görevi kolaylaştırıp yalnızca **ilk kelimenin artı mı eksi mi** olduğunu sorunca tablo değişti. 80 adımda, ikisinde de 8 nöron varken, RNN 20 denemenin 14'ünde, LSTM 5'inde öğrendi.

Tek bir evet/hayır saklamak için deftere gerek yok, sade not yetiyor. LSTM'in farkı, **birden fazla miktarı** araya giren kalabalığa rağmen saklamak gerektiğinde ortaya çıkıyor.

> LSTM her zaman daha iyi hatırlayan ağ değil; neyi yazıp neyi atlayacağını seçebilen ağ.

Bunlar küçük deneyler; ayarlar değişirse sayılar da değişir.

## Neden bununla da yetinilmedi?

LSTM yıllarca çeviride ve konuşma tanımada kullanıldı. İki sorunu ise çözmedi:

- **Hâlâ sırayla okuyor.** 100. kelime 99'uncuyu beklemek zorunda.
- **Defterin boyu sabit.** On kelime de okusa bin kelime de okusa aynı sayfaya sığdırması gerekiyor.

İkinci sorun akla başka bir soru getiriyor: her şeyi deftere sığdırmak yerine, gerektiğinde **dönüp kelimenin kendisine baksak?** Bunun adı dikkat ve [ayrı bir yazının konusu](#/attention).

## Kendin dene

- [LSTM dersi](../yapay-zeka/index.html#ders=lstm): muslukları elle aç kapat, sonra hücreyi eğit.
- [Seq2Seq 3B](../yapay-zeka/harita/s2s-3b.html): LSTM hücrelerini toplama yapan bir ağın içinde gez.
- [RNN dersi](../yapay-zeka/index.html#ders=rnn): tek notla okuyan ağı gör, karşılaştır.
