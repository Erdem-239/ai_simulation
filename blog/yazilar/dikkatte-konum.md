# RoPE: dil modellerinin sıra bilgisi bir dönme hareketinde saklı

Llama ve Qwen gibi birçok dil modeli, kelimelerin sırasını **RoPE** ile tutuyor: numara vererek değil, döndürerek. Neden böyle bir şeye gerek duyulduğunu iki cümle gösteriyor:

- "Kedi köpeği kovaladı."
- "Köpek kediyi kovaladı."

Bizim için iki ayrı olay. Konum bilgisi verilmemiş bir dikkat katmanı için ise **aynı kelime torbası.**

## Neden göremiyor?

RNN sırayı bedavaya öğreniyordu, çünkü kelimeleri sırayla okuyordu. Dikkat ise bütün kelimelere aynı anda bakar. Skor yalnızca iki kartın içeriğinden çıkar; kelimenin **kaçıncı sırada** olduğu hesaba hiç girmez.

Küçük bir dikkat katmanında "kedi kovaladı köpek" ile tersini denedik. Her kelimenin çıktısı iki cümlede **birebir aynıydı**, fark sıfır. Kartlara sıra bilgisi eklenince çıktılar ayrıldı.

## İlk çözüm: sıra numarasını karta ekle

Her sıra için ayrı bir kart hazırlanır ve kelimenin kartına eklenir. "Kedi" artık "birinci sıradaki kedi" olur.

GPT-2 bunu yapıyordu: 1.024 sıra için 1.024 ayrı kart öğrendi. İki derdi var:

- **Tablo biter.** 1.025. kelime için kart yok.
- **Mutlak yer öğrenilir.** Oysa çoğu zaman önemli olan "kaçıncı kelime" değil, "**benden kaç kelime önce**" sorusudur.

## İkinci çözüm: oku döndür (RoPE)

2021'de önerilen RoPE sırayı eklemez, **döndürerek** işler. Kartın her iki sayısını bir ok gibi düşün. Her kelime, okunu sırası kadar döndürür. Adım başına 30 derece olsun:

```
2. kelime  →  60°
5. kelime  → 150°     aradaki açı: 90°

102. kelime → 3060°
105. kelime → 3150°   aradaki açı: yine 90°
```

Skor, iki okun arasındaki açıya bağlı. Metnin başında da sonunda da olsan, **üç kelimelik mesafe hep aynı açıyı ekler.** Mutlak yer sadeleşir, geriye mesafe kalır. Üstelik öğrenilecek ayrı bir konum tablosu da yoktur.

## Neden birden çok hız var?

Tek bir ok yetmez: 30 derecelik adımla 12 kelime sonra tam tur atar ve 12 kelime öncesi, kelimenin kendisiyle aynı yerdeymiş gibi görünür. Bu yüzden kart çok sayıda oka bölünür ve her biri başka hızda döner.

- **Hızlı oklar** yakını ayırt eder: bir önceki mi, iki önceki mi?
- **Yavaş oklar** uzakta da neredeyse yerinde durur; orada kararı kelimenin anlamı verir.

Saat gibi: saniye ibresi kısa süreyi, saat ibresi uzun süreyi gösterir.

Yaygın bir yanlış anlama: RoPE "yakındakine bak" demez. Modele mesafeyi **görünür** kılar; yakına mı uzağa mı bakacağını eğitim belirler.

> Dikkat "ne" sorusunu cevaplar. "Nerede" sorusunu ona ayrıca öğretmek gerekir.

## Kendin dene

- [RoPE animasyonu](../yapay-zeka/harita/matris-animasyon.html#rope): okların dönüşünü 13 durakta izle.
- [Multi-Head dersi](../yapay-zeka/index.html#ders=multihead): aynı kelimeler, ters sıra deneyini kendin çalıştır.

## Kaynak

- Su ve arkadaşları (2021), [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864)
