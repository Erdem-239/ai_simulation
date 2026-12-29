# Encoder-decoder: dil modellerinde biri okur, biri yazar

Şoföre yol tarif edeceksin, ama tarifi telefonda duyan sensin. Dinliyorsun, aklında tek bir özete çeviriyorsun, sonra şoföre adım adım söylüyorsun. 2014'te çeviri yapan sinir ağları tam böyle çalışıyordu: biri **okuyor**, biri **yazıyor**, aralarında tek bir özet var. Bu düzenin adı **encoder-decoder.** Bu yazıda özetin nasıl oluştuğuna, **kaçıncı adımda dağıldığına** ve onu kurtaran garip bir numaraya bakıyoruz: cümleyi tersten okumak.

?= Encoder cümleyi okuyup sabit boyda bir özete çevirir, decoder o özetten yenisini yazar. Boyları farklı iki cümleyi eşleştirir, ama **özet uzun cümleye yetmez.**
?? 1 · Neden gerekti?
? Boyu tutmayan iki cümle nasıl eşleşir? | Her kelimeye bir cevap düzeni çeviriye uymaz, **çünkü** kelime sayısı ve sırası değişir. | yazilar/img/mini-ed-boy.svg | !Köprüden sonra sağa dön (4) ;; Turn right after the bridge (5)
? İşi ikiye bölmek neyi çözdü? | Okuma **bitmeden** yazma başlamıyor. İki yarı yalnız özetle bağlı. | yazilar/img/mini-ed-iki.svg | !oku → özet → yaz
?? 2 · Özetin içi
? Bir cümle sayılara nasıl sığıyor? | Okuyan ağın **son hâli** özet, yazan ağın **ilk hâli** oluyor. | yazilar/img/mini-ed-ozet.svg | !özet = encoder'ın son defteri
? Örnek 1: üç dönüş tek sayıya sığar mı? | Sığar. Ama sayının basamağı sınırlıysa **5 dönüşten sonra** taşar. | yazilar/img/mini-ed-sayi.svg | !sağ, sol, sağ → 0,75 ;; 6 dönüşte %64, 10'da %4
? Ne zaman duracağını nereden biliyor? | **Dur** da bir kelime. Onu yazınca susuyor. | yazilar/img/mini-ed-dur.svg | !sağ → düz → DUR
?? 3 · Ne kadar dayanıyor?
? Örnek 2: tarif uzayınca ne oluyor? | Kısa tarif kusursuz, 16 adımda küçük özet **%6'ya** düşüyor. | yazilar/img/mini-ed-uzun.svg | !8 adım: %95 ;; 12 adım: %64 ;; 16 adım: %6
? Tersten okumak neden işe yaradı? | İlk yazılacak adım **en taze** hatırlanan adım oluyor. | yazilar/img/mini-ed-ters.svg | !16 adım: %6 → %47
? Bir yanlış dönüş gerisini neden bozuyor? | Yazan, kendi yazdığına bakarak devam ediyor, **çünkü** elinde başka bir şey yok. | yazilar/img/mini-ed-hata.svg | !13. adım: doğrusu verilirse %67 ;; kendi başına %34
?? 4 · Sonra ne oldu?
? Özet yetmeyince ne geldi? | **Attention:** özetle yetinme, her adımın notuna dön. | yazilar/img/mini-ed-dikkat.svg | !aynı ağ, 16 adım: %6 → %100
? Bugün okuyan ve yazan nerede? | Transformer ikisini de korudu, **GPT yalnız yazanı** aldı. | yazilar/img/mini-ed-bugun.svg | !BERT okur · GPT yazar · T5 ikisi
?? 5 · Elinin altında dursun
? Konuşurken hangi terimler geçiyor? | En çok geçeni **darboğaz**, çünkü bütün cümle tek özetten geçiyor. | yazilar/img/mini-terim.svg | !!encoder = okuyan · decoder = yazan · context vector = özet
? Bu düzeni kim kurdu? | Birini okuyacaksan **Sutskever 2014.** | yazilar/img/mini-calisma.svg | !Cho 2014 → Seq2Seq → Bahdanau
? Tarifi kendim nerede veririm? | Adımları seçtiğin, gerçekten eğitilmiş küçük bir ağın yazdığı simülasyonda. | yazilar/img/mini-ders.svg | !dene: 5 adım, sonra 14 adım

## Neden gerekti?

### Boyu tutmayan iki cümle nasıl eşleşir?

**Sorun.** Çeviri yapmak istiyoruz:

| Dil | Cümle | Kelime |
|---|---|---|
| Türkçe | Köprüden sonra sağa dön | 4 |
| İngilizce | Turn right after the bridge | 5 |

İki dert var. **Kelime sayısı tutmuyor**, 4'e karşı 5. **Sıra da tutmuyor**: Türkçede köprü en başta, İngilizcede en sonda.

[RNN](#/rnn) her kelimeyi okuyunca bir cevap verebiliyordu. Burada işe yaramaz: "Köprüden" kelimesini okuduğunda "Turn" yazması gerekir, ama "dön"ü daha duymadı. Yani **bütün cümleyi okumadan yazmaya başlamamalı.**

### İşi ikiye bölmek neyi çözdü?

**Tanım.** 2014'te iki ekip birbirine yakın zamanlarda aynı fikri yayımladı: işi iki ağa böl.

- **Encoder** (okuyan): cümleyi baştan sona okur, hiçbir şey yazmaz. Sonunda elinde bir **özet** kalır.
- **Decoder** (yazan): cümleyi hiç görmez. Özeti alır, yeni cümleyi kelime kelime yazar.

![Telefondaki tarifi dinleyen yolcu onu tek özete çeviriyor, şoför yalnız özete bakıp adımları sürüyor](yazilar/img/ed-telefon.svg)

Yolcu telefonu dinliyor, şoför telefonu hiç duymuyor. İkisi arasında geçen tek şey özet. Okuma ile yazma ayrıldığı için iki cümlenin boyu da sırası da artık farklı olabilir.

Bu düzenin bir adı da **Seq2Seq**, "sequence to sequence": bir diziyi başka bir diziye çevirmek. Çeviri, özetleme, soru cevaplama hep bu kalıba giriyor.

## Özetin içi

### Bir cümle sayılara nasıl sığıyor?

İki yarı da genellikle birer [LSTM](#/lstm). Kelimeler önce [embedding](#/embedding) tablosundan sayılara çevriliyor, sonrası şöyle:

![Üç encoder hücresi sağ, düz, sol adımlarını okuyor. Son hâli özet oluyor. Decoder özetle başlayıp sağ, düz, sol ve dur yazıyor, her yazdığını kendine geri veriyor](yazilar/img/ed-hucre.svg)

$$özet = encoder(x_1, x_2, …, x_n) ;; y_t = decoder(özet, y_{t-1})$$

Burada $x$'ler okunan kelimeler, $y$'ler yazılanlar. Özet ayrı bir şey değil: encoder'ın son kelimeden sonraki **defteri ve notu.** Decoder aynı defterle işe başlıyor. $y_{t-1}$ ise decoder'ın bir önce yazdığı kelime; onu görmezse nerede kaldığını bilemez.

**Aynısını toplama yaparken izle.** Sitedeki 3B gezintiden bir kayıt. Tarif yerine bir soru var: **7 + 5.** Encoder soruyu parça parça okuyor, özet ortadan geçiyor, decoder "1", "2" ve bitiş işaretini yazıyor:

{{video ../blog/yazilar/video/encoder-decoder.mp4 ../blog/yazilar/video/encoder-decoder.jpg 27 saniye, sessiz. Kendin döndürüp gezmek için: [Seq2Seq 3B mimari](../yapay-zeka/harita/s2s-3b.html)}}

**Nasıl öğreniyor?** İki ağ **birlikte** eğitiliyor. Decoder yanlış yazınca uyarı özetten geçip encoder'a kadar geri gidiyor. Encoder neyi özete koyacağını böyle öğreniyor; ona "şunu sakla" diyen kimse yok.

### Örnek 1: üç dönüş tek sayıya sığar mı?

**Görev.** Tarifi iyice küçültelim: yalnız **sağ** (+1) ve **sol** (−1). Özetimiz de **tek bir sayı** olsun. Okuyan her adımda eski özeti yarıya indirip yeni dönüşü ekliyor:

$$özet = 0,5·eski + yeni$$

Tarif: sağ, sol, sağ.

```
sağ   0,5·0     + 1  =   1
sol   0,5·1     − 1  =  −0,5
sağ   0,5·(−0,5) + 1 =   0,75      ← özet
```

Şoföre yalnızca **0,75** söylüyoruz. Geri açabilir mi? Son dönüş özete tam olarak, öncekiler yarım yarım girdiği için sayının **işareti her zaman son dönüşü** söylüyor:

```
0,75  artı  → sağ     (0,75 − 1) / 0,5   =  −0,5
−0,5  eksi  → sol     (−0,5 + 1) / 0,5   =   1
1     artı  → sağ
```

Üçü de geri geldi, ama **tersten.** Bunu aklında tut, birazdan işimize yarayacak.

**Nerede bozuluyor?** Gerçek bir ağ sonsuz basamak tutamaz. Özeti tek ondalığa yuvarlayıp bütün olası tarifleri denedim:

| Dönüş sayısı | Eksiksiz geri açılan tarifler |
|---|---|
| 5 | %100 |
| 6 | %64 |
| 8 | %16 |
| 10 | **%4** |

![Özetteki pay: son dönüş 1, bir önceki 0,5, sonra 0,25, 0,125. Altıncı dönüşten eskisi yuvarlamada kayboluyor](yazilar/img/ed-sayi.svg)

Beşe kadar kusursuz, sonra hızla dağılıyor. Kaybolanlar **en baştaki** dönüşler, çünkü her yeni adım onları yarıya indiriyor. Sabit boyda bir özete giderek daha çok şey sığdırmaya çalışmanın adı **darboğaz.**

### Ne zaman duracağını nereden biliyor?

Decoder'a kaç kelime yazacağını kimse söylemiyor. Çözüm sade: "dur" da sözlükteki bir kelime (kaynaklarda **EOS**, end of sequence). Decoder her adımda sözlükteki bütün kelimelere pay dağıtıyor, en yükseğini yazıyor. En yüksek pay "dur"a düşünce susuyor. Böylece 3 adımlık tarife 3, 12 adımlığa 12 adım yazabiliyor.

## Ne kadar dayanıyor?

### Örnek 2: tarif uzayınca ne oluyor?

**Deney.** Aynı işi gerçek bir encoder-decoder'a yaptıralım. Sekiz çeşit adım var: sağ, sol, düz, köprü, ışık, park, fırın, okul.

- **Ağa verdiğim:** 1 ile 16 adım arasında rastgele bir tarif: "köprü, sağ, düz, fırın, sol…"
- **Ondan istediğim:** tarif bittikten sonra, bir daha bakmadan, aynı adımları aynı sırayla yazması
- **Başarı ölçüsü:** yeni tariflerin kaçını **baştan sona eksiksiz** yazdığı. Tek adım yanlışsa o tarif yanlış sayılıyor, çünkü yanlış sokağa giren şoför varamaz

Üç ağ eğittim, tek farkları özetin boyu: 32, 64 ve 128 hücre. Her birini üç farklı başlangıçtan 6.000 tur:

![8 adımda üçü de yüzde 95 üstü. 16 adımda 32 hücreli yüzde 6, 64 hücreli 56, 128 hücreli 97](yazilar/img/ed-uzun.svg)

| Adım | 32 hücre | 64 hücre | 128 hücre |
|---|---|---|---|
| 8 | %95 | %100 | %100 |
| 12 | %64 | %95 | %100 |
| 16 | **%6** | %56 | %97 |

Örnek 1'deki tek sayıda gördüğümüzün aynısı: bir yere kadar kusursuz, sonra dağılma. Özeti büyütmek duvarı **ileri itiyor**, kaldırmıyor. Üstelik pahalı: 128 hücreli ağın ağırlığı 32'liğin **11 katı** (149.961'e karşı 13.161).

2014'te Cho ve arkadaşları aynı şeyi gerçek çeviride ölçtü: cümle uzadıkça çevirinin kalitesi hızla düşüyordu.

### Tersten okumak neden işe yaradı?

Sutskever ve arkadaşları 2014'te garip bir şey denedi: cümleyi encoder'a **tersten** okuttular. Yazılacak çeviri düz kaldı. Çeviri puanı (BLEU) 25,9'dan **30,6'ya** çıktı.

**Deney.** Bizim ağda da deneyelim. Her şey aynı, tek fark: tarif encoder'a sondan başa veriliyor. Şoför yine baştan sona yazacak:

![16 adımlık tarifte düz ve ters okuma: 32 hücrede yüzde 6'dan 47'ye, 64'te 56'dan 95'e, 128'de 97'den 99'a](yazilar/img/ed-ters.svg)

**Neden?** Örnek 1'i hatırla: özette en net duran, en son okunan. Decoder'ın ise ilk yazacağı şey **ilk adım.** Düz okuyunca ilk adım en eski, en silik bilgi. Ters okuyunca ilk adım en son okunuyor, yani tam sırası gelmişken **en taze.** Başı doğru yazınca gerisi de daha kolay geliyor.

Makalenin yazarları da benzer bir açıklama yapıyor, ama "tam bir açıklamamız yok" demeyi de ihmal etmiyorlar. Ayrıca bu bir çare değil, **yama:** ilk adımları yaklaştırırken sondakileri uzaklaştırıyor. 32 hücrede sonuç hâlâ %47.

### Bir yanlış dönüş gerisini neden bozuyor?

**Deney.** Aynı 32 hücreli ağa 16 adımlık tarifler verdim ve her adımı ayrı ayrı saydım. Bir kez şoför **kendi yazdığına** bakarak devam etti. Bir kez de her adımdan sonra kulağına **doğru cevabı** fısıldadım, yanlış yazsa bile:

![Kendi yazdığına bakan şoför 13. adımda yüzde 34, doğrusu fısıldanan yüzde 67](yazilar/img/ed-hata.svg)

İlk adımda ikisi aynı, %97. 9. adımda %60'a karşı %84, 13. adımda **%34'e karşı %67.** Aradaki fark, özetin suçu değil, **şoförün kendi hatası:** bir yanlış yazınca bir sonrakini o yanlışa göre seçiyor.

Eğitimde doğruyu fısıldamaya **teacher forcing** deniyor. Eğitimi hızlandırıyor, ama gerçek kullanımda fısıldayan kimse yok. Son adımlardaki toparlanma da tanıdık: en son okunan adımlar özette hâlâ taze.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Girdi ile çıktının boyu ve sırası farklı olabilir | Bütün cümle sabit boyda tek özetten geçer |
| Okuma ve yazma birlikte, baştan sona öğrenilir | Cümle uzadıkça kalite düşer |
| Çeviri, özet, soru cevap aynı kalıba girer | Kelimeler sırayla işlenir, eğitimi yavaştır |

## Sonra ne oldu?

### Özet yetmeyince ne geldi?

**Deney.** Son bir değişiklik: 32 hücreli ağ aynı kalsın, ama encoder her adımda tuttuğu **notu atmasın.** Decoder yazarken özetle yetinmeyip bu notlara dönüp bakabilsin. Bunun adı [attention](#/attention):

![16 adımda tek özet yüzde 6, tersten okuma yüzde 47, attention yüzde 100](yazilar/img/ed-dikkat.svg)

Aynı 16 adımlık tariflerde **%6'dan %100'e.** Ağırlık da pek artmadı: 13.161'den 16.233'e. Özeti büyütmek yerine **özete mahkûm olmamak** yetti. Yolcu artık tarifi ezberlemiyor, not kâğıdını şoföre uzatıyor.

![Tek özet 2014, tersten okuma 2014, attention 2014, Transformer 2017. Aralarında her birinin çözemediği dert yazıyor](yazilar/img/ed-zincir.svg)

### Bugün okuyan ve yazan nerede?

2017'deki "Attention Is All You Need" makalesi bu düzeni **korudu**: altı katmanlı bir encoder, altı katmanlı bir decoder. Attığı şey içlerindeki LSTM'lerdi. Sonra gelenler, her işin iki yarıyı da istemediğini gösterdi:

| Model | Hangi yarı? | Ne için? |
|---|---|---|
| **BERT** (2018) | yalnız okuyan | metni anlamak, sınıflandırmak |
| **GPT** (2018) | yalnız yazan | metin üretmek |
| **T5** (2019) | ikisi birden | çeviri, özetleme |
| **Whisper** (2022) | ikisi birden | sesi okur, metni yazar |

ChatGPT gibi sohbet modelleri yalnız yazan yarıdan geliyor. Soruyu ayrı bir encoder okumuyor; soru da cevap da aynı metnin içinde akıyor.

Başlıktaki cümlenin karşılığı: dil modellerinde biri okuyup biri yazıyordu, **çünkü** iki cümlenin boyu ve sırası tutmuyordu. İşi bölmek bunu çözdü, ama iki yarıyı **tek bir özete** bağladı. Attention o özetin yanına ikinci bir yol açtı, serinin sonraki yazısı da oradan başlıyor.

## Elinin altında dursun

### Konuşurken hangi terimler geçiyor?

| Formül | Ne söylüyor? |
|---|---|
| $özet = encoder(x_1 … x_n)$ | bütün cümle, sabit boyda |
| $y_t = decoder(özet, y_{t-1})$ | özet + son yazdığım → sıradaki |
| $özet = 0,5·eski + yeni$ | Örnek 1'deki oyuncak özet |

| Terim | Anlamı |
|---|---|
| **Encoder** | okuyan yarı; cümleyi özete çevirir |
| **Decoder** | yazan yarı; özetten yeni cümleyi kurar |
| **Seq2Seq** | bir diziyi başka bir diziye çeviren düzenin adı |
| **Context vector** | özet; encoder'dan decoder'a geçen sayılar |
| **Darboğaz** (bottleneck) | her şeyin sabit boyda tek yerden geçmesi |
| **EOS** | "dur" anlamına gelen kelime |
| **Autoregressive** | her adımda kendi yazdığına bakarak devam etmek |
| **Teacher forcing** | eğitimde her adımda doğru cevabı fısıldamak |
| **Beam search** | tek yol yerine en iyi birkaç adayı birlikte yürütmek |

### Bu düzeni kim kurdu?

- **Cho ve arkadaşları (2014)**, [Learning Phrase Representations using RNN Encoder-Decoder for Statistical Machine Translation](https://arxiv.org/abs/1406.1078). Encoder-decoder adını ve GRU hücresini getirdi.
- **Sutskever, Vinyals, Le (2014)**, [Sequence to Sequence Learning with Neural Networks](https://arxiv.org/abs/1409.3215). Dört katmanlı LSTM'lerle çeviri. Bir cümleyi **8.000 sayıya** sığdırıyordu, tersten okuma numarası da burada. Beş ağın ortalaması, o günkü kelime öbeği tabanlı sistemi geçti: 34,8'e karşı 33,3 BLEU.
- **Cho ve arkadaşları (2014)**, [On the Properties of Neural Machine Translation](https://arxiv.org/abs/1409.1259). Cümle uzadıkça kalitenin düştüğünü ölçtü.
- **Bahdanau, Cho, Bengio (2014)**, [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473). Darboğazı attention ile aştı.
- **Wu ve arkadaşları (2016)**, [Google's Neural Machine Translation System](https://arxiv.org/abs/1609.08144). Bu düzenin attention'lı hâlini Google'ın çeviri sistemine taşıdı.

Birini okuyacaksan **Sutskever 2014**, çünkü kısa, sade ve "neden tersten?" bölümü çok eğlenceli.

### Tarifi kendim nerede veririm?

{{iframe ../blog/sim/index.html#yol 615}}

Burada çalışan ağ, yazıdaki 32 hücreli ağın ta kendisi. Önce 5 adımlık bir tarif ver, şaşırmıyor. Sonra "Rastgele 14"e bas ve ilk hatadan sonra yolun nasıl kaydığına bak. En son aynı tarifi "Tersten oku" ve "Attention ile" dene.

**İlgili dersler**

- **[Seq2Seq dersi](../yapay-zeka/index.html#ders=seq2seq):** iki LSTM'i adım adım çalıştır, Örnek 2'deki "darboğaz" deneyinde özetin kaç sayı taşıyabildiğini ölç.
- **[Seq2Seq 3B mimari](../yapay-zeka/harita/s2s-3b.html):** encoder'dan decoder'a geçen özeti hücre hücre gez.

**Kodla dene**

Örnek 1'i kendin çalıştır. Dönüş sayısını 5'ten 8'e çıkar, sonra `round` içindeki 1'i 2 yap:

```
import itertools
def oku(tarif):
    ozet = 0
    for donus in tarif:
        ozet = 0.5 * ozet + donus
    return ozet
def yaz(ozet, n):
    adimlar = []
    for _ in range(n):
        d = 1 if ozet > 0 else -1
        adimlar.append(d)
        ozet = (ozet - d) / 0.5
    return adimlar[::-1]
n = 5
hepsi = list(itertools.product((1, -1), repeat=n))
dogru = sum(yaz(round(oku(t), 1), n) == list(t) for t in hepsi)
print(100 * dogru / len(hepsi), "% eksiksiz")
```

(Deneylerdeki tarifler rastgele; adımlar arasında bir düzen yok. Gerçek cümlede kelimeler birbirini haber verdiği için özet daha çok şey sığdırabilir, yani duvar başka bir yerde çıkar. Sayılar üç başlangıcın ortalaması. Sutskever ve Cho'nun makalelerinde ilgili bölümlere baktım, hepsini baştan sona okumadım.)
