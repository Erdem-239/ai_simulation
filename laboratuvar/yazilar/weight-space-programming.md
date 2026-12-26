# Ağırlığı eğitmeden düzenlemek: Weight-Space Programming

Bir modelin davranışını değiştirmenin bilinen yolu eğitmek: örnek ver, hatayı ölç, ağırlıkları azar azar kaydır. Kasım 2026'da ortaya atılan bir fikir bu adımı atlıyor: **bir dil modeli, başka bir modelin ağırlıklarını okuyup doğrudan değiştirsin.** Adı Weight-Space Programming, yani ağırlık uzayında programlama.

## İddia

Takehi, Teoh, Zhang ve Khattab'ın yazısındaki en çok konuşulan sonuç şu: GPT-6 Astra, küçük bir model olan Qwen3.5-0.8B'nin ağırlıklarının yaklaşık **%0,016'sını** değiştirerek MATH-500 testindeki başarısını **%7,9'dan %48,1'e** çıkarıyor.

Bu sayının önemli bir açıklaması var. Kazanç büyük ölçüde modelin **akıl yürütürken döngüye girmesini** düzeltmekten geliyor. Yani düzenleme modele yeni matematik öğretmekten çok, bildiğini kullanmasını engelleyen bir arızayı gideriyor. Belirgin bir arızası olmayan modellerde başarı sınırlı kalıyor.

## Birinci sınama: tekrarlanıyor mu?

Şanghay Yapay Zekâ Laboratuvarı, Tongji ve Fudan'dan bir ekip aynı fikri 7 testte ve iki model boyunda denedi:

- Kazanç gerçek: MATH-500'de **29,45 puana** kadar, yalnızca 1.023 sayı değiştirerek.
- Ama sonuç aramadan aramaya değişiyor: aynı görevde üç ayrı deneme **+29,45, +5,00 ve +27,30** puan verdi.
- 16 denemenin 6'sında güvenilir bir iyileşme doğrulanamadı ve özgün ağırlıklar korundu.

## İkinci sınama: model ağırlığı gerçekten okuyabiliyor mu?

Şuayp Talha Kocabay daha temel bir soru sordu: bir model, bir düzenlemenin **ne yapacağını** ağı çalıştırmadan tahmin edebilir mi?

- Ağırlıkları gören 27 milyarlık model 0,73 dengeli doğruluğa ulaştı; düzenlemenin yalnızca sözlü tarifini görünce 0,58'de kaldı. Ağırlıklarda okunabilen bir bilgi var.
- Modelin **kendi** ağırlıklarını daha iyi okuduğuna dair kesin bir kanıt çıkmadı.
- Hiçbir etkisi olmayan düzenlemelerde bile okuyucular, vakaların %53–88'inde "davranış değişir" dedi.

Çalışma, örneklem sayısının küçük olduğunu da belirtiyor.

## Kendi küçük denemem

Aynı soruyu sitedeki minik modelde sordum. Bu model "kuş ne yer?" sorusunu eğitimde görmemişti ve "ot" diye uyduruyordu; doğru cevap "yem". 24 gizli nöronun her birini 5 farklı çarpanla ölçekledim:

- **120** düzenlemeden **20**'si bu cevabı değiştirdi.
- Bunların yalnızca **3**'ü öteki 8 soruyu bozmadı.
- Doğru cevabı veren düzenleme sayısı: **0**. Üçü de "balık" dedi.

Bu çok basit bir kopya; büyük modellerdeki çalışmalarla kıyaslanmaz. Ama bir şeyi iyi gösteriyor:

> Davranışı değiştiren düğmeyi bulmak ile doğru davranışı bulmak ayrı işler. İkisini de, yan etkileri de ölçmek gerekiyor.

## Nerede duruyoruz?

Fikir ilginç ve en azından bazı durumlarda çalışıyor. Bugünkü sonuçlar daha çok "belirli bir arızayı onarma" yönünde. "Eğitimin yerini alır" demek için çok erken: çalışmalar birkaç haftalık.

## Kendin dene

- [İnce Ayar dersi](../yapay-zeka/index.html#ders=ft): Ekstra bölümünde "Eğitmeden düzenle" başlığını aç, nöronları kendin sustur ve taramayı çalıştır.

## Kaynaklar

- [Sparks of weight-space programming](https://rikiyat.github.io/blog/weight-space-programming/) (Takehi ve ark., 2 Kasım 2026). Yukarıdaki sayıları, bu yazıyı aktaran aşağıdaki makaleden aldım.
- [Exploring Weight-Space Programming](https://arxiv.org/abs/2611.09382) (Hu ve ark., Kasım 2026)
- [Weight-Space Reading](https://www.alphaxiv.org/abs/2611.weight-space-reading-language-models) (Kocabay, Kasım 2026)
