# RoPE: dil modellerinin sıra bilgisi bir dönme hareketinde saklı

"Kedi köpeği kovaladı" ile "Köpek kediyi kovaladı" bizim için iki ayrı olay. Attention için ise **aynı kelime torbası**, çünkü kelimelere aynı anda bakıyor ve kimin önce geldiğini görmüyor. Llama ve Qwen gibi birçok dil modeli bu eksiği tuhaf bir yolla kapatıyor: kelimelere numara vermek yerine **onları döndürüyor.** Bu yazıda dönmenin sırayı nasıl sakladığını elle hesaplıyoruz ve bu numaranın nerede bittiğini ölçüyoruz.

?= RoPE, kelimeye numara vermek yerine okunu sırası kadar **döndürüyor.** İki ok arasındaki açı yalnızca mesafeye bağlı kaldığı için model "benden kaç önce?"yi görüyor.
?? 1 · Neden gerekti?
? Sıra bilgisi olmazsa ne oluyor? | Attention **kelime torbası** görüyor, kimin önce geldiği hiçbir yerde yazmıyor. | yazilar/img/mini-rope-torba.svg | !"3 önceki neydi?" → %27
? Numara vermek neden yetmedi? | Tablo bitiyor. Üstelik lazım olan sıra değil, **mesafe.** | yazilar/img/mini-rope-numara.svg | !mutlak: "17. kelimeyim" ;; göreli: "benden 3 önce"
?? 2 · Dönerek nasıl saklıyor?
? Döndürmek sırayı nasıl saklıyor? | Her ok **sırası kadar** dönüyor. | yazilar/img/mini-rope-don.svg | !puan = cos(aradaki açı) ;; 0° → 1 · 90° → 0 · 180° → −1
? Örnek 1: 2 ile 5, 102 ile 105 | Ortak dönüş sadeleşiyor, geriye **3 kelimelik fark** kalıyor. | yazilar/img/mini-rope-ayni.svg | !2 ile 5: 90° → 0 ;; 102 ile 105: 90° → 0
? Neden tek ok yetmiyor? | 30°'lik ok 12 kelimede **başa dönüyor**, bu yüzden farklı hızlarda çok ok var. | yazilar/img/mini-rope-hiz.svg | !θᵢ = 10000^(−2i/d)
? Örnek 2: "3 kelime öncesine bak" nasıl öğreniliyor? | **Tek bir açıyla.** 3 önceki ok tam orada duruyor. | yazilar/img/mini-rope-uc.svg | !soru oku 0° → 90°
?? 3 · Nereye kadar?
? Öğrendiğini metnin sonunda da biliyor mu? | Evet, **çünkü** mesafeler tanıdık. | yazilar/img/mini-rope-uzak.svg | !2.000. konumda ;; RoPE %100 · sıra tablosu %19
? RoPE'nin de sınırı var mı? | **Hiç görmediği mesafeler** araya girince şaşırıyor. | yazilar/img/mini-rope-sinir.svg | !8 kat pencere: %41
? Sıra bilgisi başka nasıl verilebilir? | Fark, bilginin **karta mı, puana mı** eklendiğinde. | yazilar/img/mini-rope-baska.svg | !sinüs · öğrenilen tablo ;; göreli konum · ALiBi
? Pencereyi uzatmak için ne yaptılar? | Dönüşü **yavaşlattılar**, uzun metin tanıdık açılara sığdı. | yazilar/img/mini-rope-uzat.svg | !PI · YaRN
?? 4 · Elinin altında dursun
? Dönmenin formülleri ve terimleri neler? | En önemlisi cos(açı farkı), **çünkü** mutlak yeri silen o: | yazilar/img/mini-terim.svg | !!a = p · θ: p'inci kelimenin dönüşü ;; puan = |q|·|k| · cos((p − j)·θ + φ) ;; konum kodlaması = sıra bilgisini modele vermek ;; taban (10000) = okların hızlarını yayan sayı ;; bağlam penceresi = bir seferde görülen parça sayısı
? Dönme fikrine hangi makaleler götürdü? | Merkezde **RoFormer (2021).** | yazilar/img/mini-calisma.svg | !göreli konum → RoFormer → YaRN
? Okları kendim nerede çeviririm? | Okları çevirdiğin simülasyonda, RoPE animasyonunda ve derste. | yazilar/img/mini-ders.svg | !dene: iki kelimeyi birlikte kaydır

## Neden gerekti?

### Sıra bilgisi olmazsa ne oluyor?

RNN sırayı bedavaya biliyordu, çünkü kelimeleri tek tek okuyordu. Attention ise puanı yalnızca iki kartın **içeriğinden** hesaplıyor (Q · K). Kelimenin kaçıncı sırada durduğu bu hesaba hiç girmiyor.

Küçük bir attention katmanında "kedi kovaladı köpek" ile tersini denedim: her kelimenin çıktısı iki cümlede **birebir aynıydı.**

**Deney.** Bunun neye mal olduğunu görmek için basit bir görev kurdum. Yazının geri kalanındaki deneyler de hep bu görev:

- **Ağa verdiğim:** sekiz çeşit kelimeden rastgele dizilmiş 16 kelime: … su, **taş**, gül, kum, **?**
- **Ondan istediğim:** sondan geriye sayıp **3 kelime öncekini** söylemesi (burada "taş")
- **Başarı ölçüsü:** yeni dizilerde doğru bilme oranı. Rastgele atan %12,5 tutturur

Sıra bilgisi verilmeyen ağ **%27'de** kaldı. Rastgeleden biraz iyi, çünkü en azından cümlede hangi kelimelerin çok geçtiğini sayabiliyor. Ama hangisinin 3 önce geldiğini bilemiyor.

### Numara vermek neden yetmedi?

**İlk fikir.** İlk akla gelen, her sıraya bir kart hazırlayıp kelimenin kartına eklemek: "birinci sıradaki kedi". GPT-2 böyle yapıyordu, 1.024 sıra için 1.024 ayrı kart öğrendi. İki derdi var:

- **Tablo bitiyor.** 1.025. kelime için kart yok.
- **Yanlış şeyi öğretiyor.** "17. sıradayım" bilgisi nadiren lazım. "Sıfat, kendinden sonraki ismi anlatır" gibi kurallarda önemli olan **aradaki mesafe.** Tabloyla ağ bu kuralı 17. sıra için ayrı, 18. sıra için ayrı öğrenmek zorunda.

Demek ki öyle bir işaret lazım ki, iki kelime **birlikte** kayınca aralarındaki ilişki değişmesin.

## Dönerek nasıl saklıyor?

### Döndürmek sırayı nasıl saklıyor?

**Tanım.** 2021'de Jianlin Su ve arkadaşları RoPE'yi (rotary position embedding, dönen konum) önerdi. Fikir şu: kartın her iki sayısını bir **ok** gibi düşün ve oku, kelimenin sırası kadar **döndür.**

Adım başına 30° olsun. 2. kelime 60°, 5. kelime 150° döner:

![Solda 2. ve 5. kelimenin okları arasında 90 derece var. Sağda 102. ve 105. kelimenin okları başka yöne bakıyor ama aralarında yine 90 derece var](yazilar/img/rope-ok.svg)

Metnin başında da olsan yüz kelime ilerisinde de olsan, **üç kelimelik mesafe hep aynı açı.** Oklar başka yöne bakıyor, ama birbirlerine göre duruşları aynı. İki kişinin dönme dolapta art arda iki kabinde oturması gibi: dolap döner, aradaki mesafe değişmez.

**Formül.** Bu açının puana nasıl geçtiği de basit. Aynı boyda iki okun çarpımı, aradaki açının kosinüsüdür:

$$puan = cos(aradaki\ açı)$$

| Oklar | Açı | Puan | Anlamı |
|---|---|---|---|
| aynı yön | 0° | 1 | tam uyuyor |
| dik | 90° | 0 | ilgisiz |
| zıt yön | 180° | −1 | hiç uymuyor |

Yani attention'ın kullandığı Q · K çarpımı mesafeyi **kendiliğinden** hissediyor. Karta bir şey eklenmedi, ayrı bir tablo da öğrenilmedi.

### Örnek 1: 2 ile 5, 102 ile 105

**Hesap.** Her iki kelimenin de oku başta (1 ; 0) olsun. $a$ derece dönünce ok (cos a ; sin a) olur:

| Kelime | Dönüş | Ok | Çarp, topla |
|---|---|---|---|
| **2.** | 60° | (0,5; 0,866) |  |
| **5.** | 150° | (−0,866; 0,5) | 0,5·(−0,866) + 0,866·0,5 = **0** |
| **102.** | 3060° = 8 tur + 180° | (−1; 0) |  |
| **105.** | 3150° = 8 tur + 270° | (0; −1) | (−1)·0 + 0·(−1) = **0** |

Oklar bambaşka, puan aynı. Çünkü iki ok da ilk 100 kelimenin dönüşünü **birlikte** yaşadı ve bu ortak kısım sadeleşti. Geriye yalnızca 3 × 30° = 90° kaldı.

Mesafeye göre puan şöyle:

| Kaç kelime önce? | 0 | 1 | 2 | 3 | 4 | 6 | 12 |
|---|---|---|---|---|---|---|---|
| **Puan** | 1 | 0,87 | 0,5 | 0 | −0,5 | −1 | **1** |

Son sütuna dikkat: 12 kelime önceki, kelimenin **kendisiyle** aynı puanı aldı.

### Neden tek ok yetmiyor?

30° × 12 = 360°. Ok 12 kelimede tam tur atıp başa dönüyor, 12 kelime öncesi ile "burası" ayırt edilemiyor. Bir saate yalnızca saniye ibresi koymak gibi: dakikaları sayamazsın.

Çözüm de saatteki gibi, **birden çok ibre.** Kart çok sayıda oka bölünüyor, her biri başka hızda dönüyor:

![Dört saat. İlki kelime başına 57 derece dönüp 6 kelimede tur atıyor, sonuncusu 47 bin kelimede](yazilar/img/rope-hizlar.svg)

- **Hızlı oklar** yakını ayırır: bir önceki mi, iki önceki mi?
- **Yavaş oklar** uzakta bile neredeyse yerinde durur. Orada kararı mesafe değil, kelimenin **anlamı** verir.

Yaygın bir yanlış anlama: RoPE "yakındakine bak" demez. Mesafeyi yalnızca **görünür** kılar. Yakına mı uzağa mı bakılacağını ağ kendisi öğrenir. Bunu görelim.

**Baştan sona nasıl görünüyor?** Üstte mimari ilerliyor, altta o anda yapılan hesap var. Kelime başına yine 30° döndürüyoruz:

{{video ../blog/yazilar/video/rope-adim.mp4 ../blog/yazilar/video/rope-adim.jpg 55 saniye, sessiz. Kartlardaki sayılar örnek, son sahnedeki yüzdeler aşağıdaki deneyden. Büyük bir modelin içinde gezmek için: [RoPE turu](../yapay-zeka/harita/matris-animasyon.html#rope)}}

### Örnek 2: "3 kelime öncesine bak" nasıl öğreniliyor?

**Görev.** Tek ok ve son altı kelimeyle gidelim. Q okunun başlangıç yönünü **$φ$** diye serbest bırakıyorum, çünkü ağın öğreneceği tek şey bu olsun istiyorum. Kaç kelime önceye bakıldığına $d$ dersek:

$$puan(d) = 4·cos(30°·d − φ)$$

$φ$ = 0 iken en yüksek puan d = 0'da, yani ağ **kendine** bakıyor. Doğrusu d = 3. Kural her zamanki gibi: payın fazla olduğu yerden uzaklaş, eksik olduğu yere yaklaş. Bu kez değişen şey puan değil, **okun yönü:**

![Başta dikkat 0. kelimede. 3. turda açı 54 dereceye gelince ikinci kelimeye, 20. turda 90 derecede üçüncü kelimeye kayıyor](yazilar/img/rope-ogren.svg)

Açı 90°'de durdu, çünkü 3 kelime önceki ok tam 90° geride duruyor. Demek ki "3 kelime öncesine bak" kuralının tamamı **tek bir açı.** 5. kelimede de 5.000. kelimede de aynı açı iş görüyor.

Pay %41'de kaldı, komşular da %23-24 alıyor. Tek ok bu kadar keskin olabiliyor; hızlı ve yavaş oklar bir araya gelince bakış keskinleşiyor.

## Nereye kadar?

### Öğrendiğini metnin sonunda da biliyor mu?

**Deney.** RoPE'nin asıl iddiası bu. Dört ağı aynı "3 kelime önceki neydi?" göreviyle eğittim; tek farkları sırayı nasıl öğrendikleri: hiç bilmeyen, öğrenilen tablolu, sinüslü ve RoPE'li. 16 kelimelik parçalar eğitimde hep uzun bir metnin **ilk 48 kelimesinden** geliyordu. Sınavda aynı soruyu metnin daha ilerisinden kesilen parçalarla sordum, yani kelimelerin sıra numarası ağın hiç görmediği kadar büyüktü:

![Sıra tablosu ilk 48 kelimede yüzde 100, dışında yüzde 16-37. Sinüs uzaklaştıkça yüzde 55'e iniyor. RoPE her yerde yüzde 100](yazilar/img/rope-yer.svg)

- **Tablo** bildiği yerde kusursuz, dışına çıkınca çöktü. Çünkü 49. sıranın kartı hiç eğitilmedi.
- **Sinüs** bir süre dayandı, sonra dağıldı. Sinüsün düzeni uzakta da sürüyor, ama ağ onu yalnızca gördüğü yerlere göre okumayı öğrenmiş.
- **RoPE** her yerde %100.

RoPE'nin sonucu şans değil, matematik: puan yalnızca mesafeye bağlı olduğu için 2.000. konum onun gözünde 1. konumla **aynı.**

### RoPE'nin de sınırı var mı?

**Deney.** Var, ama başka bir yerde. Bu kez yeri değil **pencereyi** büyüttüm. Ağ 16 kelimelik pencereyle eğitilmişti, soru aynı kaldı: 3 kelime önceki neydi? Tek fark, geride çok daha fazla kelime olması:

![16 kelimeden 64 kelimeye kadar yüzde 99-100, 128 kelimede 41, 256'da 37, 512'de 16](yazilar/img/rope-pencere.svg)

64 kelimeye kadar sorun yok, 128'de **%41'e** düşüyor. Neden? Ağ eğitimde en çok 15 kelime geriyi gördü. 100 kelime önceki bir ok, dönüp dolaşıp "3 kelime önceki"ne **benzer** bir yöne gelebiliyor ve ağ bunu ayırt etmeyi hiç öğrenmedi. Kelime sayısı arttıkça böyle benzerler çoğalıyor.

Yani RoPE **yeri** bedavaya genelliyor, **mesafeyi** genellemiyor. Kısa metinle eğitilen bir modele birden çok uzun metin verilince bozulmasının bir nedeni bu.

(Bu tek katmanlı, küçük bir ağ. Gerçek modellerde sınır başka yerde çıkar, ama nedeni aynı.)

### Sıra bilgisi başka nasıl verilebilir?

| Yol | Nasıl? |
|---|---|
| **Sinüs** (Transformer, 2017) | her sıraya sabit bir dalga deseni eklenir. Öğrenilmez, bitmez. |
| **Öğrenilen tablo** (BERT, GPT-2) | her sıraya bir kart. Basit, ama tablo boyunda biter. |
| **Göreli konum** (Shaw ve arkadaşları, 2018) | karta değil, puan hesabına "kaç kelime önce" bilgisi katılır. Doğru soruyu soruyor, ama ayrı bir tablo ve ek hesap istiyor. |
| **ALiBi** (2021) | puandan, uzaklıkla orantılı bir ceza düşülür. Çok basit; ama uzağa bakmayı baştan zorlaştırır. |
| **RoPE** (2021) | Q ve K döndürülür. Ek tablo yok, mesafe çarpımın içinden kendiliğinden çıkıyor. |

**RoPE'nin artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Yalnız mesafeye bakar, metnin neresinde olduğun fark etmez | Eğitimde görmediği mesafelerde şaşırır |
| Ek tablo öğrenmez | Pencereyi uzatmak için ayrıca ayar ister |
| Q ile K'nın çarpımına kendiliğinden girer | Tek ok tam tur atınca başa döner, çok ok gerekir |

RoPE'nin öne çıkmasının nedeni bu iki iyi yanın birleşmesi: göreli konumun **doğru sorusu**, sinüsün **sadeliği.**

(V döndürülmez, çünkü V bakılacak yeri değil, taşınacak bilgiyi tutuyor.)

### Pencereyi uzatmak için ne yaptılar?

![Tablo ve sinüs 2017-2018, göreli 2018, RoPE 2021, PI ve YaRN 2023. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/rope-zincir.svg)

**Sorun.** Uzun metinde oklara **hiç görülmemiş açıların** gelmesiydi. Çözüm fikri sade: dönüşü yavaşlat.

| Yöntem | Ne yapıyor? |
|---|---|
| **PI** (position interpolation, 2023) | 4 kat uzun metin mi okunacak? Sıra numaralarını 4'e böl. 8.000. kelime, modelin tanıdığı 2.000. kelime gibi döner. Kısa bir ek eğitim yetiyor. Bedeli: yakın kelimeler birbirine sıkışıyor. |
| **YaRN** (2023) | bütün okları aynı ölçüde yavaşlatmaz. Yakını ayıran hızlı oklara az dokunur, uzağı taşıyan yavaş okları daha çok yavaşlatır. |

Bir modelin "bağlam penceresi 8 binden 128 bine çıktı" haberlerinin arkasında çoğu zaman bu tür bir ayar var.

Başlıktaki cümleye dönersek: sıra bilgisi bir dönme hareketinde saklı, **çünkü** birlikte dönen iki okun arasındaki açı yalnızca aralarındaki mesafeyi hatırlıyor.

## Elinin altında dursun

### Dönmenin formülleri ve terimleri neler?

| Formül | Ne söylüyor? |
|---|---|
| $(u; v) → (u·cos\ a − v·sin\ a;\ u·sin\ a + v·cos\ a)$ | oku $a$ kadar döndür |
| $a = p·θ$ | $p$'inci kelimenin dönüşü |
| $θ_i = 10000^{−2i/d}$ | i'inci okun hızı |
| $puan = boy(q)·boy(k)·cos((p − j)·θ + φ)$ | yalnız mesafe kalır: $p − j$ |

($d$: kartın boyu. $φ$: iki okun döndürülmeden önceki açısı; anlamı o taşıyor.)

| Terim | Anlamı |
|---|---|
| **Konum kodlaması** (positional encoding) | sıra bilgisini modele vermenin genel adı |
| **Mutlak konum** | "Ben 17. kelimeyim." |
| **Göreli konum** | "Benden 3 kelime önce." |
| **Dönme matrisi** (rotation matrix) | oku döndüren 2×2 tablo |
| **Taban** (base) | okların hızlarını yayan 10000 sayısı. Büyütülürse yavaş oklar daha da yavaşlar. |
| **Bağlam penceresi** (context window) | modelin bir seferde görebildiği kelime parçası sayısı |
| **Dışa genelleme** (extrapolation) | eğitimde görülenden uzununda da çalışabilmek |

### Dönme fikrine hangi makaleler götürdü?

**Merkezdeki makale:** Su ve arkadaşları (2021), [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864). RoPE'yi önerdi.

- **Vaswani ve arkadaşları (2017)**, [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Sinüsleri kullandı; farklı hızda dalgalar fikri oradan geliyor.
- **Shaw, Uszkoreit, Vaswani (2018)**, [Self-Attention with Relative Position Representations](https://arxiv.org/abs/1803.02155). Mutlak yer yerine mesafeyi öne çıkardı.
- **Press, Smith, Lewis (2021)**, [Train Short, Test Long](https://arxiv.org/abs/2108.12409). ALiBi: kısa metinle eğitip uzununda çalışmayı hedefledi.
- **Chen ve arkadaşları (2023)**, [Position Interpolation](https://arxiv.org/abs/2306.15595). RoPE'li modellerin penceresini sıraları sıkıştırarak uzattı.
- **Peng ve arkadaşları (2023)**, [YaRN](https://arxiv.org/abs/2309.00071). Hızlı ve yavaş oklara ayrı davrandı.

Birini okuyacaksan **RoFormer'ın 3. bölümü**, çünkü dönme fikri orada iki boyutlu hâliyle başlıyor.

### Okları kendim nerede çeviririm?

{{iframe ../blog/sim/index.html#rope 580}}

Önce "metnin neresi"ni kaydır: iki ok birlikte dönüyor, puan hiç değişmiyor. Sonra mesafeyi 12'ye getir: tek ok başa dönüp kendisiyle karışıyor. Son olarak orta oka geç, 12 kelime önceki artık ayırt ediliyor.

**İlgili dersler**

- **[RoPE animasyonu](../yapay-zeka/harita/matris-animasyon.html#rope):** gerçek sayılarla, okların dönüşünü durak durak izle.
- **[Multi-Head dersi](../yapay-zeka/index.html#ders=multihead):** aynı kelimeleri ters sırada verip sonucun değişmediğini gör.

**Kodla dene**

`yer`i istediğin gibi değiştir, puan aynı kalıyor. Sonra `mesafe`yi 12 yap:

```
from math import cos, sin, radians
yer, mesafe, adim = 100, 3, 30
ok = lambda p: (cos(radians(p*adim)), sin(radians(p*adim)))
a, b = ok(yer), ok(yer + mesafe)
print(round(a[0]*b[0] + a[1]*b[1], 3) + 0.0)    # 3 kelime: 0
```

(Sayılar bu yazı için yapılan küçük deneylerden, ikişer başlangıcın ortalaması; ayarlar değişirse sayılar da değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
