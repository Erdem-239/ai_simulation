# Q, K, V: attention'ın kalbindeki üç harf

Biri sorar, biri eşleşir, biri bilgiyi verir. ChatGPT dahil bugünkü dil modellerinin merkezindeki hesap bu üç harfle yazılıyor. Örneğimiz tek bir cümle: "Kedi süt içti çünkü **o** acıkmıştı." Buradaki "o" kim? Biz hemen "kedi" diyoruz. Bu yazıda modelin aynı cevabı **nasıl bulduğunu** küçük sayılarla baştan sona hesaplıyoruz. Sonra tabloları birbirine karıştırıp soruyoruz: **gerçekten üçüne de ihtiyaç var mı?**

?= Her kelimeden üç kart çıkıyor: **Q** ne aradığı, **K** nasıl bulunacağı, **V** ne vereceği. Q ile K eşleşiyor, V karışıyor.
?? 1 · Neden üç harf?
? Üç harf ne iş yapıyor? | Aramak, bulunmak ve vermek **ayrı işler.** | yazilar/img/mini-qkv-is.svg | !Q: sorar ;; K: eşleşir ;; V: bilgiyi verir
? Tek kart neden üçe bölündü? | Bir kelimenin **aradığı** şey, kendinde **olandan** farklı olabilir. | yazilar/img/mini-qkv-sorun.svg | !o → arar: canlı ;; o → kendisi: zamir
?? 2 · Nasıl çalışıyor?
? Üç harf tek formülde nasıl buluşuyor? | √d'ye bölünüyor, **çünkü** uzun kartlarda dikkat tek kelimeye kilitleniyor. | yazilar/img/mini-qkv-nasil.svg | !softmax(Q·Kᵀ / √d) · V
? Kartlar nereden geliyor, kimler paylaşıyor? | Q, K, V nereden geliyor, K ile V'yi **kaç başlık paylaşıyor?** | yazilar/img/mini-qkv-cesit.svg | !self · cross ;; MHA · GQA · MQA · MLA
? Örnek 1: "o" kim? | o'nun sorusu yalnızca **kedinin etiketiyle** eşleşiyor. | yazilar/img/mini-qkv-ornek1.svg | !puan 4/√2 = 2,83 ;; pay: kedi 0,85 · ötekiler 0,05
? Örnek 2: tabloları kim doldurdu? | **Hatası.** Boş soruyla başlayan "o", canlı aramayı kendisi öğrendi. | yazilar/img/mini-qkv-ornek2.svg | !Q: (0 ; 0) → (0,53 ; −0,18)
?? 3 · Sınırları
? Gerçekten üçü de gerekli mi? | Q ile K **mutlaka ayrı** olmalı, **çünkü** aramak yönlü bir iş. | yazilar/img/mini-qkv-tikan.svg | !Q = K olunca: %39
? Üç harfin zayıf yanı ne? | K ve V konuşma uzadıkça **belleği doldurur.** | yazilar/img/mini-qkv-bellek.svg | !8 GB'a sığan ;; MHA: 15 bin parça ;; GQA: 61 bin parça
? Belleği küçültmek için ne yaptılar? | Saklanan K ve V olduğu için **onları** küçülttüler. | yazilar/img/mini-qkv-cozum.svg | !!paylaştır: MQA, GQA ;; sıkıştır: MLA
?? 4 · Elinin altında dursun
? Üç harfin çevresinde hangi terimler var? | Tek satırlık formülün parçaları: | yazilar/img/mini-terim.svg | !!Q = X·W_Q   K = X·W_K   V = X·W_V ;; iç çarpım = iki kartın ne kadar uyuştuğu ;; başlık = Q, K, V hesabının bağımsız bir kopyası ;; logit = softmax'tan önceki ham puan ;; KV cache = eski kelimelerin saklanan K ve V'leri
? Üç harfi kim buldu, kim hafifletti? | Tek makale okuyacaksan **Vaswani 2017**, **çünkü** formül orada. | yazilar/img/mini-calisma.svg | !key-value bellek → DeepSeek-V2
? Soruyu değiştirince ne olduğunu nerede denerim? | "o"nun sorusunu değiştirdiğin simülasyonda ve üç derste. | yazilar/img/mini-ders.svg | !dene: canlı ↔ içilir

## Neden üç harf?

### Üç harf ne iş yapıyor?

**Tanım.** [Attention yazısındaki](#/attention) garsona dönelim. Adisyonda iki sütun vardı:

| İsim (K) | Yemek (V) |
|---|---|
| Ali | çorba |
| Ayşe | pizza |
| Can | balık |

"Can ne istedi?" diye sorulunca garson **soruyu** isimlerle karşılaştırır, eşleşen satırın **yemeğini** söyler. Üç parça üç ayrı iş yapıyor:

| Harf | Sorduğu soru |
|---|---|
| **Q (query, sorgu)** | "Ne arıyorum?" Garsona sorulan isim |
| **K (key, anahtar)** | "Beni ne ile bulursun?" İsim sütunu |
| **V (value, değer)** | "Bulunca sana ne veririm?" Yemek sütunu |

Dikkat et: aramayı **isimle** yapıyoruz ama cevap olarak **yemeği** alıyoruz. K ile V'nin ayrılma nedeni bu.

### Tek kart neden üçe bölündü?

Attention "her kelimeye puan ver, paya çevir, karıştır" diyordu. İki şey açıkta kalmıştı.

**Birincisi, puanın kendisi.** Hangi kelimenin işe yaradığını veren hesap ne olacak?

**İkincisi, tek kartın üç iş yapması.** 2014'teki attention'da her kelimenin tek notu vardı: hem aranırken ona bakılıyor hem de bulununca o veriliyordu. Garson isim ile yemeği **aynı sütuna** yazmış gibi düşün. Aramayı kolaylaştıracak şey ile taşınacak bilgi birbirine karışıyordu.

Kelimeler kendi cümlesine bakmaya başlayınca (self-attention) dert büyüdü. "Kedi süt içti çünkü **o** acıkmıştı" cümlesinde "o" bir zamir, ama aradığı şey zamir değil, bir **canlı.** Yani aradığı ile kendisinde olan farklı.

2017'deki Transformer makalesi her kelimeden **üç ayrı kart** çıkardı:

![Solda tek not hem aranıyor hem veriyor. Sağda kedi kelimesinden Q, K ve V olmak üzere üç kart çıkıyor](yazilar/img/qkv-kart.svg)

|  | Tek not | Q, K, V |
|---|---|---|
| **"o" ne arıyor?** | kendine benzeyeni | ne istiyorsa onu |
| **Nasıl bulunuyor?** | notun tamamıyla | yalnız K ile |
| **Ne veriyor?** | notun tamamını | yalnız V'yi |

**Kartlar nasıl çıkıyor?** Kartları çıkaran üç **tablo** var: $W_Q$, $W_K$, $W_V$. Kelimenin sayıları bu tablolarla çarpılınca kartlar çıkıyor. Tablolar bütün kelimelerde aynı, ama eğitimde öğreniliyor.

## Nasıl çalışıyor?

### Üç harf tek formülde nasıl buluşuyor?

**Formül.** Dört adım, tek satır:

$$Attention(Q, K, V) = softmax(\frac{Q·K^T}{√d})·V$$

Burada $d$ kartın boyu, yani kaç sayıdan oluştuğu.

| Adım | Hesap | Ne oluyor? |
|---|---|---|
| **1. Eşleştir** | $Q·K^T$ | karşılıklı çarp, topla |
| **2. Küçült** | $/ √d$ | puanlar kart boyuyla büyümesin |
| **3. Paya çevir** | $softmax$ | toplamı 1 |
| **4. Karıştır** | $·V$ | paylı ortalama |

Dört adımı bir de başka bir örnekle izle: "Harry karşısında Draco'yu gördü. Yanında Ron ve Hermione vardı." **Harry'nin rakibi kim?** Üstte mimari ilerliyor, altta o anda yapılan hesap görünüyor. Hesap kısa olsun diye yalnız dört ismi aldım.

{{video ../blog/yazilar/video/qkv-harry.mp4 ../blog/yazilar/video/qkv-harry.jpg 55 saniye, sessiz. Tablolardaki sayılar elle seçildi. Benzer bir örneği kendin döndürüp gezmek için: [Self-Attention 3B](../yapay-zeka/harita/att-3b.html)}}

**Neden çarpıp topluyoruz?** Çünkü iki kart aynı yerde büyük sayı taşıyorsa sonuç büyük, taşımıyorsa küçük çıkar. Yani çarpım bir **benzerlik ölçüsü:**

$$(4; 0)·(1; 0) = 4·1 + 0·0 = 4 ;; (4; 0)·(0; 1) = 4·0 + 0·1 = 0$$

Soldaki uyuyor, sağdaki ilgisiz.

**Neden √d'ye bölüyoruz?** Kart uzadıkça toplanan çarpım sayısı artar ve puanlar büyür. Büyük puanlar da softmax'ı tek kelimeye **kilitler.** **Deney.** Burada eğitim yok. Bir Q ve sekiz K kartını rastgele sayılarla doldurdum, puanları softmax'tan geçirdim ve bunu 4.000 kez tekrarladım. Dikkatin %99'dan fazlası **tek bir** karta gittiyse "kilitlendi" saydım:

![Kart boyu 4 iken denemelerin yüzde 1'inde, 64'te 36'sında, 256'da 64'ünde, 1024'te 81'inde dikkat tek kelimeye kilitleniyor](yazilar/img/qkv-kok.svg)

Kilitlenen dikkat zor öğrenir, çünkü paylar 0 ya da 1'e yapışınca puanı azıcık oynatmak hiçbir şeyi değiştirmez; geriye giden uyarı söner. [Aktivasyon yazısındaki](#/aktivasyon) sigmoid'in uçlarda düzleşmesiyle aynı dert. √d tam olarak bu büyümeyi geri alıyor.

### Kartlar nereden geliyor, kimler paylaşıyor?

**Kartlar nereden geliyor?**

- **Self-attention:** Q, K ve V aynı cümleden.
- **Cross-attention:** Q bir metinden, K ve V başka metinden. Çeviride yazan taraf sorar, kaynak cümle cevaplar.

**Kaç başlık var, K ve V paylaşılıyor mu?** Büyük modeller bu hesabı aynı anda birkaç kez yapar; her birine **başlık** (head) denir:

![MHA'da her başlığın kendi K ve V'si var, GQA'da dörtlü grup paylaşıyor, MQA'da hepsi tek K ve V kullanıyor](yazilar/img/qkv-cesit.svg)

| Tür | K ve V nasıl? |
|---|---|
| **MHA** (multi-head) | her başlığın kendi Q, K, V'si var. En esneği, en çok bellek isteyeni. |
| **MQA** (multi-query, 2019) | her başlık kendi sorusunu sorar, ama hepsi **tek** K ve V'ye bakar |
| **GQA** (grouped-query, 2023) | ikisinin ortası, başlıklar gruplar hâlinde paylaşır. Llama 3 gibi birçok modelde bu var. |
| **MLA** (multi-head latent, 2024) | K ve V'yi paylaştırmak yerine **sıkıştırıp** saklar. DeepSeek-V2 getirdi. |

Neden K ve V paylaşılıyor da Q paylaşılmıyor? Çünkü bellekte **saklanan** K ile V. Q o an sorulup atılıyor.

### Örnek 1: "o" kim?

**Görev.** "Kedi süt içti çünkü **o** acıkmıştı." Kolay olsun diye dört kelimeyle ve iki sayılık kartlarla gidelim. İlk sayı "canlı", ikincisi "içilir" anlamına gelsin. Gerçek modelde onlarca sayı var ve anlamları bu kadar temiz değil.

Her kelimenin girdisi üç sayı: canlı mı, içilir mi, zamir mi?

| Kelime | canlı | içilir | zamir |
|---|---|---|---|
| kedi | 1 | 0 | 0 |
| süt | 0 | 1 | 0 |
| içti | 0 | 0 | 0 |
| o | 0 | 0 | 1 |

Üç tablo da elle yazılmış:

| Girdi | $W_Q$ | $W_K$ | $W_V$ |
|---|---|---|---|
| canlı | 0, 0 | 1, 0 | 3, 1 |
| içilir | 0, 0 | 0, 1 | 0, 2 |
| zamir | **4, 0** | 0, 0 | 0, 0 |

"o" yalnızca **zamir** satırını açıyor, bu yüzden Q'su o satırın kendisi: **(4 ; 0)**, yani "canlı bir şey arıyorum". Kedi de "canlı" satırını açıyor: K = (1 ; 0), V = (3 ; 1).

![o'nun Q kartı kedinin K'sıyla 4, ötekilerle 0 puan alıyor. √2'ye bölününce 2,83. Pay kediye yüzde 85, ötekilere yüzde 5'er](yazilar/img/qkv-adim.svg)

```
4 / √2 = 2,83

e²·⁸³ = 16,9      e⁰ = 1, üç kez      toplam 19,9
pay:  kedi 0,85   süt 0,05   içti 0,05   o 0,05

o'nun yeni kartı = 0,85·(3 ; 1) + 0,05·(0 ; 2) = (2,55 ; 0,95)
```

Kedinin V'si (3 ; 1) idi. "o" cümleye boş bir zamir olarak girdi, **neredeyse kedi** olarak çıktı. Sonraki katman artık "o acıkmıştı" yerine "kedi acıkmıştı" gibi çalışabilir.

### Örnek 2: tabloları kim doldurdu?

**Görev.** $W_Q$'daki 4'ü ben yazdım. Gerçekte o satır başta rastgele. Bakalım ağ kendisi bulabiliyor mu: "o"nun Q'sunu **(0 ; 0)** ile başlatalım, yani hiçbir şey aramasın. K'lar yerinde dursun ki tek bir kartı izleyebilelim.

Her puan 0 olduğu için dört kelimeye de 0,25 pay düşüyor. Doğrusu kediye 1. Fark ne kadarsa, o kelimenin K'sı kadar itiyoruz:

| Kelime | Pay | İstenen | Fark | K |
|---|---|---|---|---|
| kedi | 0,25 | 1 | **−0,75** | (1; 0) |
| süt | 0,25 | 0 | +0,25 | (0; 1) |
| içti, o | 0,25 | 0 | +0,25 | (0; 0), etkisiz |

$$itilme = \frac{(−0,75; +0,25)}{√2} = (−0,53; +0,18) ;; yeni\ Q = (0,53; −0,18)$$

Tek adımda "o" iki şey öğrendi: **canlı ara** (birinci sayı arttı), **içilir şeyden kaçın** (ikinci sayı eksiye indi). Çünkü kedinin payı az, sütünki fazlaydı. Tekrarladıkça:

![Kedinin payı yüzde 25'ten 30 turda yüzde 93'e çıkıyor, süt yüzde 1'e iniyor](yazilar/img/qkv-ogren.svg)

10 turda %78, 30 turda **%93.** Kimse ona "zamirler canlı arar" demedi; hatası, tablonun zamir satırını o yöne itti.

## Sınırları

### Gerçekten üçü de gerekli mi?

**Deney.** Üç tablo yerine iki ya da bir tablo yetse daha hafif olurdu. Denemek için bir masa oyunu kurdum. 40 isim var ve **herkes belirli bir arkadaşının ne yediğini merak ediyor:** Ali Ayşe'yi, Ayşe Can'ı…

- **Ağa verdiğim:** 8 kişilik rastgele bir masa: kim ne yiyor? Bir de soran kişinin adı, mesela Ali
- **Ondan istediğim:** Ali'nin merak ettiği kişiyi (Ayşe) masada bulup onun yemeğini söylemesi. Kimin kimi merak ettiğini ona söylemiyorum, yanıldıkça kendisi çıkarıyor
- **Başarı ölçüsü:** yeni masalarda doğru bilme oranı. 8 çeşit yemek var, rastgele atan %12,5 tutturur

Aynı ağı dört kez kurdum: bir kez üç tablo ayrı, sonra bazı tablolar ortak:

![Üç tablo ayrıyken yüzde 100. K ile V aynıyken geniş kartta 100, dar kartta 83. Q ile K aynıyken yüzde 39](yazilar/img/qkv-ortak.svg)

**Q ile K aynı olunca** başarı %39'a düştü. Nereye baktığına bakınca neden görünüyor:

| Ali'nin dikkati nereye gitti? | Pay |
|---|---|
| kendine | **%35** |
| aradığı kişiye (Ayşe) | %31 |
| onu arayan kişiye | %25 |

Çünkü tek kartta çarpım **iki yönde de aynı** çıkar: Ali·Ayşe = Ayşe·Ali. Ali Ayşe'yi arıyorsa Ayşe de Ali'yi arıyor olmak zorunda. Üstelik her kart en çok kendine benzer. Q ile K'yı ayırmak bu yüzden şart: **aramak yönlü bir iş.**

**K ile V aynı olunca** ise sonuç beklediğimden iyiydi. Kart 16 sayıyken yine %100, çünkü ismi de yemeği de aynı karta sığdırabildi; yalnızca daha yavaş öğrendi. Kart 4 sayıya inince %83'te kaldı. Demek ki V'nin ayrılması **yer darken** önem kazanıyor.

### Üç harfin zayıf yanı ne?

Üç kartın ayrı olması gerektiğini gördük. Ama ayrı olmaları da her derdi çözmüyor.

**Tek başlık tek soru sorar.** Bu kez Ali **iki** arkadaşını birden merak etsin. Toplam ağırlık sayısı aynı kalsın diye tek başlığın kartını iki kat uzun tuttum:

|  | Birinci arkadaş | İkinci arkadaş |
|---|---|---|
| **1 başlık** (kart 32) | %99 | **%16,** neredeyse rastgele |
| **2 başlık** (kart 16'şar) | %100 | %100 |

Paylar toplamı 1 olduğu için tek başlık ikisine birden tam bakamıyor. Yarı yarıya bakıp karıştırmak yerine birini seçip ötekini bıraktı. İki başlık olunca her biri bir soruyu üstlendi.

**K ve V belleği dolduruyor.** Metin üreten model, eski kelimelerin K ve V'sini her seferinde yeniden hesaplamasın diye **saklar.** Buna **KV cache** deniyor. Llama 3 8B boyutlarında bir modelde (32 katman, 16 bit sayılar):

|  | Kelime parçası başına | 8 GB'a sığan |
|---|---|---|
| **MHA:** her başlığa ayrı K, V | 524 KB | 15 bin parça |
| **GQA:** dörtlü paylaşım | 131 KB | **61 bin parça** |

Uzun sohbetlerde belleği dolduran çoğu zaman bu birikimdir, çünkü her yeni kelimeyle büyür.

> Q o an sorulup unutulur. K ve V ise konuşma boyunca saklanır.

### Belleği küçültmek için ne yaptılar?

![Attention 2014, Q K V 2017, MQA ve GQA 2019-2023, MLA 2024. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/qkv-zincir.svg)

| Çare | Ne yaptı? |
|---|---|
| **Multi-head (2017), tek soru derdi için** | Q, K, V ile aynı makalede geldi. Bugün neredeyse her dil modelinde var. |
| **MQA (2019) ve GQA (2023), bellek için** | K ile V'yi başlıklar arasında paylaştırdılar. MQA kaliteden biraz verebiliyordu, GQA ortasını buldu ve pek çok yeni modelde MHA'nın **yerini aldı.** |
| **MLA (2024), paylaşmadan küçültmek için** | K ve V'yi sıkıştırılmış hâlde saklayıp gerektiğinde açıyor |
| **Prompt cache** | aynı uzun metni tekrar tekrar gönderdiğinde, hesaplanmış K ve V'ler saklanıp yeniden kullanılabiliyor. Bazı servislerin tekrarlanan metni ucuza saymasının nedeni bu. |

Q, K, V'nin tek başına çözemediği bir şey daha var: çarpım yalnızca kartın **içeriğine** bakıyor, kelimenin **kaçıncı sırada** olduğuna değil. "Kedi köpeği kovaladı" ile "köpek kediyi kovaladı" ona aynı torba gibi görünüyor. Attention yazısında yazı tura attıran dert de buydu. Zincirin o halkasını **RoPE** yazısında, Q ile K'yı döndürerek kapatacağız.

## Elinin altında dursun

### Üç harfin çevresinde hangi terimler var?

| Formül | Ne yapıyor? | Boyu |
|---|---|---|
| $Q = X·W_Q$, $K = X·W_K$, $V = X·W_V$ | kartları çıkarır | $n × d$ |
| $puan = \frac{Q·K^T}{√d}$ | eşleştirir, küçültür | $n × n$ |
| $pay = softmax(puan)$ | satır toplamı 1 | $n × n$ |
| $çıktı = pay·V$ | karıştırır | $n × d$ |

($n$: kelime sayısı, $d$: kart boyu.)

| Terim | Anlamı |
|---|---|
| **İç çarpım** (dot product) | karşılıklı sayıları çarpıp toplamak; iki kartın ne kadar uyuştuğu |
| **Ölçekleme** (scaling) | √d'ye bölmek. Formülün adındaki "scaled" bu. |
| **Başlık** (head) | Q, K, V hesabının bağımsız bir kopyası |
| **$W_O$** | başlıkların sonuçlarını birleştiren son tablo |
| **Logit** | softmax'tan önceki ham puan |
| **Maske** | gelecekteki kelimelerin puanını eksi sonsuz yapmak |
| **KV cache** | eski kelimelerin saklanan K ve V'leri |
| **Yönlülük** (asimetri) | A'nın B'ye bakmasının, B'nin A'ya bakmasını gerektirmemesi. Q ile K ayrı olduğu için var. |

### Üç harfi kim buldu, kim hafifletti?

- **Miller ve arkadaşları (2016)**, [Key-Value Memory Networks](https://arxiv.org/abs/1606.03126). Belgelerden soru cevaplarken aramayı bir kartla, okumayı başka kartla yaptı.
- **Daniluk ve arkadaşları (2017)**, [Frustratingly Short Attention Spans](https://arxiv.org/abs/1702.04521). Dil modelinde tek notun üç iş yaptığını söyleyip K, V ve tahmini ayırdı.
- **Vaswani ve arkadaşları (2017)**, [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Bugünkü Q, K, V formülünü, √d'yi ve multi-head'i bir araya getirdi.
- **Shazeer (2019)**, [Fast Transformer Decoding](https://arxiv.org/abs/1911.02150). MQA: bütün başlıklara tek K ve V.
- **Ainslie ve arkadaşları (2023)**, [GQA](https://arxiv.org/abs/2305.13245). Gruplar hâlinde paylaşım.
- **DeepSeek-AI (2024)**, [DeepSeek-V2](https://arxiv.org/abs/2405.04434). MLA ile K ve V'yi sıkıştırdı.

Birini okuyacaksan **Vaswani 2017'nin 3.2 bölümü**, çünkü bu yazıdaki her adım orada birkaç paragrafta duruyor.

### Soruyu değiştirince ne olduğunu nerede denerim?

{{iframe ../blog/sim/index.html#qkv 500}}

"Canlı" düğmesini artır, bakış kediye kayıyor. Sıfırlayıp "içilir"i artır, süte kayıyor. Sonra "Q = K (tek kart)"a bas: "o" kendinde olanı arıyor, onda da hiçbir şey olmadığı için herkese eşit bakıyor.

**İlgili dersler**

- **[Self-Attention dersi](../yapay-zeka/index.html#ders=attention):** Q, K, V hesabını adım adım, kendi seçtiğin kelimeyle izle.
- **[Multi-Head dersi](../yapay-zeka/index.html#ders=multihead):** birden çok başlığın aynı cümlede nerelere baktığını gör.
- **[Embedding dersi](../yapay-zeka/index.html#ders=embedding):** kartlar çıkmadan önce kelime nasıl sayıya dönüyor?

**Kodla dene**

Q'yu `(0, 4)` yap ve bakışın süte kaydığını gör:

```
from math import exp, sqrt
Q = (4, 0)                                             # "o" ne arıyor?
K = {"kedi": (1, 0), "süt": (0, 1), "içti": (0, 0), "o": (0, 0)}
V = {"kedi": (3, 1), "süt": (0, 2), "içti": (0, 0), "o": (0, 0)}
puan = {w: (Q[0]*k[0] + Q[1]*k[1]) / sqrt(2) for w, k in K.items()}
T = sum(exp(p) for p in puan.values())
pay = {w: exp(p) / T for w, p in puan.items()}
print({w: round(p, 2) for w, p in pay.items()})        # kedi 0.85
print([round(sum(pay[w]*V[w][i] for w in V), 2) for i in (0, 1)])
```

(Sayılar bu yazı için yapılan küçük deneylerden. Küçük ağlar, ikişer başlangıç; ayarlar değişirse sayılar da değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
