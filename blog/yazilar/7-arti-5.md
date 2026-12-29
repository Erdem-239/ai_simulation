# Dil modellerine 7+5= yazınca ne olur?

Bir dil modeline `7+5=` yazınca `12` cevabı geliyor. İçeride bir hesap makinesi yok. Model tek bir iş yapıyor: **sıradaki karakteri tahmin etmek.** Bunu görebilmek için çok küçük bir GPT kurdum. Bugünün modellerinde ağırlık sayısı milyarlarla ölçülüyor, burada 3.576; ama iskelet aynı.

?= Model hesap yapmıyor, her turda **sıradaki en olası karakteri** seçiyor. `12` de iki ayrı turda, tek tek çıkıyor.
?? 1 · Ne oluyor?
? Cevap tek seferde mi çıkıyor? | Hayır. Her karakter **ayrı bir tur**, seçilen yazının sonuna eklenip baştan başlanıyor. | yazilar/img/mini-par-sira.svg | !7+5= → 1 ;; 7+5=1 → 2 ;; 7+5=12 → bitti
? Bir turun içinde ne oluyor? | Karakterler sayıya çevriliyor, `=` geriye bakıyor, 40 karaktere **yüzde** veriliyor. | yazilar/img/kapak-7-arti-5.svg | !dikkat: 7'ye %52 · 5'e %43
?? 2 · Ne öğrendi?
? Öğrendi mi, ezberledi mi? | Başlangıca göre değişiyor. Eğitimde **tam puan almak yetmiyor.** | yazilar/img/mini-dus-oy.svg | !hiç görmediği 20 toplamda ;; 2 ile 20 arası doğru · medyan 10
? Bunu kendim nerede denerim? | Modeli tarayıcında eğitip `7+5=` yazabileceğin derste ve iki turda. | yazilar/img/mini-ders.svg | !dene: yeniden eğit, sonuç değişiyor mu?

## Ne oluyor?

### Cevap tek seferde mi çıkıyor?

**Tanım.** Model `12` diye bir bütün üretmiyor. Üç ayrı tur atıyor ve her turda yalnızca bir karakter seçiyor:

| Tur | Modelin gördüğü | En olası karakter | Yüzdesi |
|---|---|---|---|
| 1 | `7+5=` | **1** | %99,99 |
| 2 | `7+5=1` | **2** | %99,1 |
| 3 | `7+5=12` | **.** yani "bitti" |  |

Seçtiği her karakteri yazının sonuna ekleyip baştan başlıyor. Uzun cevaplar da böyle, parça parça yazılıyor.

### Bir turun içinde ne oluyor?

**Model.** Çok küçük bir GPT:

| Özellik | Değeri |
|---|---|
| Tanıdığı karakter | 40 |
| Bir seferde baktığı | son 10 karakter |
| Ağırlık | 3.576 |
| Bir karakterin kartı | 16 sayı |

**1. Karakter sayıya dönüşüyor.** Her karakterin 16 sayılık bir kartı var. Buna, kaçıncı sırada olduğunu söyleyen ikinci bir kart ekleniyor.

**2. Son karakter geriye bakıyor.** `=` işareti "cevap için kime bakmalıyım?" diye soruyor. Buna **dikkat** (attention) deniyor:

![Eğitim bittikten sonra eşittir işaretinin dikkati: 7'ye yüzde 52, 5'e yüzde 43](yazilar/img/dikkat-7-arti-5.svg)

Eğitim bittiğinde `=` işareti dikkatinin %52'sini 7'ye, %43'ünü 5'e veriyor. Bunu ona kimse söylemedi. Başlangıçta dikkati dağınıktı; doğru yere bakmak hatayı azalttığı için oraya bakmayı öğrendi.

**3. Puanlar yüzdeye çevriliyor.** Toplanan bilgi işleniyor ve 40 karakterin her birine bir puan veriliyor. Puanı yüzdeye çeviren formülün adı softmax:

$$yüzde_i = \frac{e^{puan_i}}{Σ_j e^{puan_j}}$$

Burada $i$ bir karakter, alttaki toplam ise 40 karakterin hepsi. En yüksek yüzdeyi alan seçiliyor.

> Yüksek yüzde "doğru" demek değil, "eğitimde gördüklerime göre en olası" demek.

## Ne öğrendi?

### Öğrendi mi, ezberledi mi?

**Deney.** 100 toplamın 20'sini eğitim dışında tuttum. Minik GPT'yi 12 farklı başlangıçla 800 epoch eğiten ayrı bir Python ölçümü, bu 20 toplamda şu sonuçları verdi:

| Hangi başlangıçlar? | Doğru sayısı (20 üzerinden) | Ortalama | Medyan |
|---|---|---|---|
| 12 başlangıcın tümü | 2 ile 20 arası | 10,3 | 10 |
| Eğitimi 80/80 bitiren 9'u | yine 2 ile 20 arası | 11,9 | 14 |

Kalan 3 başlangıç, eğitimdeki 80 toplamda bile 51–53 doğruda kaldı. Tarayıcıda yeniden eğittiğinde farklı bir sonuç görebilirsin.

**Ne anlıyoruz?** Eğitimde tam puan almak yetmiyor: bazı başlangıçlar yeni soruların hepsini çözdü, bazıları yalnızca birkaçını bildi. Bu ölçüm, modelin toplama kuralını her seferinde öğrendiğini söylemek için yetersiz.

### Bunu kendim nerede denerim?

- [GPT Test dersi](../yapay-zeka/index.html#ders=gpt): modeli tarayıcında eğit, `7+5=` yaz, dikkatin nereye kaydığını izle.
- [Minik GPT adım adım](../yapay-zeka/harita/adim-adim.html): tek bir turu 16 adımda, gerçek sayılarla gez.
- [Eğitim günlüğü](../yapay-zeka/harita/epoch.html): model başlangıçta ne biliyordu, hangi gün neyi öğrendi?
