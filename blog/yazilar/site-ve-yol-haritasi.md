# Bu site nasıl kurulu? Yol haritası

Yapay zekâ konularını tek tek öğrenmek zor değil; zor olan **hangisinin hangisine dayandığını** görmek. Yol haritası bunun için var: her ders bir kart, kartlar arasındaki kablolar da "önce şunu bilmen iyi olur" demek.

?= Sayılardan Transformer'a uzanan bir yol, her durağında **oynayabileceğin bir simülasyon.** Baştan sona gitmek zorunda değilsin.
?? 1 · Harita
? Yol nereden nereye gidiyor? | Türevden başlayıp Transformer'a, oradan dil modellerine ve görüntü üretimine. | yazilar/img/kapak-site-ve-yol-haritasi.svg | !temeller → nöral ağlar → diziler ;; → Transformer → iki kol
? Bir dersin içinde ne var? | Hikâye, anlatım, **simülasyon** ve test. Sıra hep aynı. | yazilar/img/mini-har-dort.svg | !giriş → simülasyon → bitirme testi
?? 2 · Nereden gireyim?
? Nereden başlamalı? | Ne bildiğine göre **üç kapı** var. | yazilar/img/mini-par-hangi.svg | !sıfırdan: Lineer Regresyon ;; temelin varsa: XOR ;; merakın varsa: GPT Test
? Derslerin dışında ne var? | 3B haritalar, makaleler, başka alanlar ve günlük haberler. | yazilar/img/mini-calisma.svg | !harita · makale · fizik · gündem

## Harita

### Yol nereden nereye gidiyor?

| Durak | İçinde ne var? |
|---|---|
| **1. Temeller** | sayılar, türev, lineer regresyon, aktivasyon fonksiyonları |
| **2. Nöral ağlar** | XOR, sinir ağı, optimizerlar, aşırı öğrenme, görüntü ağları, softmax, RNN |
| **3. Dizi modelleme** | LSTM, vektörler, tokenizasyon, kelime temsili, Seq2Seq |
| **4. Transformer** | self-attention, multi-head, Transformer bloğu |
| **5. Yapay zekâ devrimi** | 2017 makalesi, BERT ve GPT |
| **6. Devrimin iki kolu** | bir yanda dil modelleri (ince ayar, RAG, ajanlar), öbür yanda görüntü üretimi (VAE, GAN, diffusion) |

Baştan sona gitmek zorunda değilsin. Merak ettiğin karta tıkla; oraya giden yol kendiliğinden aydınlanıyor.

### Bir dersin içinde ne var?

| Sıra | Bölüm | Ne işe yarıyor? |
|---|---|---|
| 1 | giriş ve hikâye | kavram hangi dertten doğdu? |
| 2 | gerçek hayat ve anlatım | nerede kullanılıyor, nasıl çalışıyor? |
| 3 | **simülasyon** | asıl kısım: kendin oyna |
| 4 | örnek çalışmalar ve bitirme testi | oturdu mu? |

**Sayılar gerçek mi?** Simülasyonlardaki küçük ağların çoğu, sen düğmeye bastığında tarayıcında gerçekten eğitiliyor. Örnek ya da şematik olan sayılar sayfada belirtiliyor. Bir deney beklediğim gibi çıkmadığında da olduğu gibi yazıyorum; öğretici olan çoğu zaman o oluyor.

## Nereden gireyim?

### Nereden başlamalı?

| Durumun | Ders | Önce kısa bir yazı |
|---|---|---|
| Hiç bilmiyorsan | [Lineer Regresyon](../yapay-zeka/index.html#ders=linreg) |  |
| Temelin varsa | [XOR](../yapay-zeka/index.html#ders=xor) | [XOR yazısı](#/xor) |
| "ChatGPT nasıl çalışıyor?" diyorsan | [GPT Test](../yapay-zeka/index.html#ders=gpt) | [7+5= yazısı](#/7-arti-5) |
| Hepsini bir arada görmek istersen | [Yol Haritası](../yapay-zeka/index.html) |  |

### Derslerin dışında ne var?

- **Transformer haritası:** 3B mimariler ve matris çarpımlarını adım adım gösteren animasyonlar.
- **Makaleler:** 1805'ten bugüne önemli çalışmaların zaman çizelgesi.
- **Diğer alanlar:** [Bilgisayar bilimi](../bilgisayar-bilimi/) ve [Kepler-186 f](../fizik/), yani evrenin başlangıcından bugüne uzanan fizik. Ötekilerin kapısı şimdilik kilitli.
- **Haber ve gündem:** her gün derlenen [yapay zekâ haberleri](#/gundem).
