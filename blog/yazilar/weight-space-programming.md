# Ağırlığı eğitmeden düzenlemek: Weight-Space Programming

Bir modelin davranışını değiştirmenin bilinen yolu eğitmek: örnek ver, hatayı ölç, ağırlıkları azar azar kaydır. Kasım 2026'da ortaya atılan bir fikir bu adımı atlıyor: **bir dil modeli, başka bir modelin ağırlıklarını okuyup doğrudan değiştirsin.** Adı Weight-Space Programming, yani ağırlık uzayında programlama. Bu yazıda iddiaya, iki bağımsız sınamaya ve kendi küçük denememe bakıyoruz.

?= Eğitmeden ağırlık düzenlemek **bazı durumlarda çalışıyor**, ama şimdilik yeni şey öğretmekten çok belirli bir arızayı onarıyor.
?? 1 · İddia
? Ne öne sürüldü? | Ağırlıkların çok küçük bir kısmını değiştirerek **büyük bir sıçrama.** | yazilar/img/kapak-weight-space-programming.svg | !değişen: %0,016 ;; başarı: %7,9 → %48,1
? Kazanç nereden geliyor? | Yeni matematikten değil, **döngüye girme arızasının** düzelmesinden. | yazilar/img/mini-dl-duz.svg | !arıza yoksa başarı sınırlı
?? 2 · Sınamalar
? Başkaları tekrarlayabildi mi? | Evet, ama sonuç aramadan aramaya **çok değişiyor.** | yazilar/img/mini-dus-oy.svg | !aynı görev: +29,45 · +5,00 · +27,30
? Model ağırlığı gerçekten okuyabiliyor mu? | Bir ölçüde. Etkisiz düzenlemede bile çoğu zaman **"değişir" diyor.** | yazilar/img/mini-ink-izle.svg | !ağırlığı görünce 0,73 ;; sözlü tarifle 0,58
? Kendi küçük denemem ne gösterdi? | Davranışı değiştirmek kolay, **doğruya** çevirmek zor. | yazilar/img/mini-yag-sizinti.svg | !!120 düzenleme → 20 değişiklik → 3 temiz → 0 doğru
?? 3 · Sonuç
? Nerede duruyoruz? | "Eğitimin yerini alır" demek için **çok erken.** | yazilar/img/mini-ink-iddia.svg | !çalışmalar birkaç haftalık
? Kaynaklar neler, nerede denerim? | Üç yazı ve nöronları kendin susturabildiğin bir ders. | yazilar/img/mini-calisma.svg | !dene: "Eğitmeden düzenle"

## İddia

### Ne öne sürüldü?

**İddia.** Takehi, Teoh, Zhang ve Khattab'ın yazısındaki en çok konuşulan sonuç, GPT-6 Astra'nın küçük bir modeli düzenlemesi:

| Ne? | Değer |
|---|---|
| Düzenleyen model | GPT-6 Astra |
| Düzenlenen model | Qwen3.5-0.8B |
| Değişen ağırlık | yaklaşık **%0,016** |
| MATH-500 başarısı | %7,9 → **%48,1** |

### Kazanç nereden geliyor?

**Açıklama.** Kazanç büyük ölçüde modelin **akıl yürütürken döngüye girmesini** düzeltmekten geliyor. Yani düzenleme modele yeni matematik öğretmekten çok, bildiğini kullanmasını engelleyen bir arızayı gideriyor. Belirgin bir arızası olmayan modellerde başarı sınırlı kalıyor.

## Sınamalar

### Başkaları tekrarlayabildi mi?

**Sınama.** Şanghay Yapay Zekâ Laboratuvarı, Tongji ve Fudan'dan bir ekip aynı fikri 7 testte ve iki model boyunda denedi:

| Soru | Bulgu |
|---|---|
| Kazanç gerçek mi? | evet; MATH-500'de **29,45 puana** kadar, yalnızca 1.023 sayı değiştirerek |
| Her seferinde aynı mı? | hayır; aynı görevde üç deneme **+29,45, +5,00 ve +27,30** puan verdi |
| Hep işe yarıyor mu? | hayır; 16 denemenin 6'sında güvenilir bir iyileşme doğrulanamadı ve özgün ağırlıklar korundu |

### Model ağırlığı gerçekten okuyabiliyor mu?

**Sınama.** Şuayp Talha Kocabay daha temel bir soru sordu: bir model, bir düzenlemenin **ne yapacağını** ağı çalıştırmadan tahmin edebilir mi?

| 27 milyarlık model neyi görüyor? | Dengeli doğruluk |
|---|---|
| ağırlıkları | **0,73** |
| düzenlemenin yalnızca sözlü tarifini | 0,58 |

Demek ki ağırlıklarda okunabilen bir bilgi var. Ama iki uyarı da var:

- Modelin **kendi** ağırlıklarını daha iyi okuduğuna dair kesin bir kanıt çıkmadı.
- Hiçbir etkisi olmayan düzenlemelerde bile okuyucular, vakaların %53–88'inde "davranış değişir" dedi.

Çalışma, örneklem sayısının küçük olduğunu da belirtiyor.

### Kendi küçük denemem ne gösterdi?

**Deney.** Aynı soruyu sitedeki minik modelde sordum. Bu model "kuş ne yer?" sorusunu eğitimde görmemişti ve "ot" diye uyduruyordu; doğru cevap "yem". 24 gizli nöronun her birini 5 farklı çarpanla ölçekledim, yani 24 · 5 = 120 düzenleme:

| Kaç düzenleme? | Ne yaptı? |
|---|---|
| **120** | denendi |
| **20** | bu cevabı değiştirdi |
| **3** | değiştirdi ve öteki 8 soruyu bozmadı |
| **0** | doğru cevabı verdi; üçü de "balık" dedi |

Bu çok basit bir kopya; büyük modellerdeki çalışmalarla kıyaslanmaz. Ama bir şeyi iyi gösteriyor:

> Davranışı değiştiren düğmeyi bulmak ile doğru davranışı bulmak ayrı işler. İkisini de, yan etkileri de ölçmek gerekiyor.

## Sonuç

### Nerede duruyoruz?

Fikir ilginç ve en azından bazı durumlarda çalışıyor. Bugünkü sonuçlar daha çok "belirli bir arızayı onarma" yönünde. "Eğitimin yerini alır" demek için çok erken: çalışmalar birkaç haftalık.

| Umut veren | Düşündüren |
|---|---|
| Çok az sayıyı değiştirmek yetebiliyor | Sonuç denemeden denemeye oynuyor |
| Ağırlıklarda okunabilen bir bilgi var | Etkisiz düzenlemeyi de etkili sanabiliyor |
| Belirli bir arızayı onarabiliyor | Arıza yoksa kazanç sınırlı |

### Kaynaklar neler, nerede denerim?

- [Sparks of weight-space programming](https://rikiyat.github.io/blog/weight-space-programming/) (Takehi ve ark., 2 Kasım 2026). Yukarıdaki sayıları, bu yazıyı aktaran aşağıdaki makaleden aldım.
- [Exploring Weight-Space Programming](https://arxiv.org/abs/2611.09382) (Hu ve ark., Kasım 2026)
- [Weight-Space Reading](https://www.alphaxiv.org/abs/2611.weight-space-reading-language-models) (Kocabay, Kasım 2026)

**Kendin dene.** [İnce Ayar dersinde](../yapay-zeka/index.html#ders=ft) Ekstra bölümündeki "Eğitmeden düzenle" başlığını aç, nöronları kendin sustur ve taramayı çalıştır.
