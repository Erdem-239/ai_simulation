# Paralelleştirme: dil modelleri binlerce kişiye nasıl yetişiyor?

Yapay zekâ cevabını kelime kelime yazar, bir sonrakine geçmek için öncekini bitirmesi gerekir. Yani bir cevabın içinde **atlanamayan bir sıra** var. Üstelik bu makineler pahalı ve binlerce kişi aynı anda yazıyor. Nasıl yetişiyorlar? Cevap tek bir numara değil, bir **lokanta mutfağı** dolusu numara. Bu yazıda mutfağı geziyoruz: hangi numara hangi derdi çözüyor ve biri nasıl **ters tepip mutfağı yavaşlatıyor?**

?= Cevabın sırası bozulamıyor, ama **boş duran yerler** doldurulabiliyor. Dil modelleri binlerce kişiye böyle yetişiyor.
?? 1 · Boşluğu doldur
? Bir cevabı neden parçalara bölüp hızlandıramıyoruz? | Beşinci kelime **dördüncüye bağlı.** | yazilar/img/mini-par-sira.svg | !sıra bozulmaz ;; boşluk doldurulur
? Örnek: aynı mutfak, iki oturma düzeni | Biten kalksın, sıradaki **hemen otursun.** | yazilar/img/mini-par-masa.svg | !3 yer, 7 müşteri ;; grupla: 18 adım ;; kalkınca otur: 10 adım
? 200 müşteriyle ne oluyor? | Aynı donanım, yalnız **oturma düzeni** değişti. | yazilar/img/mini-par-kopya.svg | !!doluluk %36 → %89 ;; iş 2,5 kat kısaldı
?? 2 · Böl ve öne geç
? Yemek bir mutfağa sığmazsa? | **Modelin kendisi** bölünüyor. | yazilar/img/mini-par-bol.svg | !tensör: her katman ortadan ;; boru hattı: katmanlar sırayla
? Okuyanla yazanı neden ayırıyorlar? | Uzun soru okuyan, yanındakini **bekletiyor.** | yazilar/img/mini-par-ayir.svg | !okuma → ayrı kart ;; yazma → ayrı kart
? Çırağa taslak yazdırmak ne kazandırıyor? | Küçük model yazar, büyük model **tek seferde denetler.** | yazilar/img/mini-par-cirak.svg | !!isabet %80 → 2,4 kat ;; isabet %20 → 0,9 kat ✗
?? 3 · Karar
? Hangi dert için hangi numara? | Her numara **başka bir derdi** çözüyor. | yazilar/img/mini-par-hangi.svg | !çok kişi → birlikte işle ;; sığmıyor → böl ;; tek cevap yavaş → çırak
? Bedava mı? | Hayır. Toplam hız ile kişi başına hız **çekişiyor.** | yazilar/img/mini-par-cekis.svg | !128 kişi: toplam 26,6 kat ;; kişi başına 0,21
?? 4 · Elinin altında dursun
? Mutfağın sözlüğünde neler var? | En çok duyacağın ikisi TTFT ve throughput: | yazilar/img/mini-terim.svg | !!TTFT = ilk kelime ne kadar sonra geldi? ;; TPOT = sonraki kelimeler ne sıklıkla geliyor? ;; throughput = herkese birlikte saniyede kaç kelime? ;; continuous batching = biten kalkar, sıradaki oturur ;; KV cache = saklanan K ve V'ler ;; speculative decoding = çırak yazar, usta denetler
? Bu numaraları kimler buldu? | Önce **spekülatif çözümleme**: sıra kuralının etrafından dolanıyor. | yazilar/img/mini-calisma.svg | !GPipe 2018 → DistServe 2024
? Mutfağı kendim nerede işletirim? | Çırağın isabetini değiştirdiğin simülasyonda. | yazilar/img/mini-ders.svg | !dene: isabeti %80'den indir

## Boşluğu doldur

### Bir cevabı neden parçalara bölüp hızlandıramıyoruz?

**Sorun.** On kişilik bir ekip bir duvarı on kat hızlı örebilir. Ama "Kedi süt içti çünkü…" cümlesinin devamını on kişiye bölemezsin. Beşinci kelimeyi yazmak için dördüncünün ne olduğunu bilmek gerekiyor.

Peki model bir kelime yazarken ekran kartı ne yapıyor? Çoğunlukla **bekliyor.** Tek bir kelimenin hesabı, binlerce işlemi aynı anda yapabilen kartın küçük bir köşesini dolduruyor. Demek ki hedef sırayı bozmak değil, **boş duran yeri doldurmak.** Yazının geri kalanı bunun yolları.

### Örnek: aynı mutfak, iki oturma düzeni

**Yöntem.** İlk akla gelen: bir kişi yerine **birkaç kişinin** sıradaki kelimesini birlikte hesapla (batching). Aynı tencerede üç kişilik pişirmek gibi.

Üç yerimiz ve yedi müşterimiz olsun. Kimi 2 kelimelik cevap istiyor, kimi 8. Grup hâlinde alırsan **en yavaşı** bitene kadar öteki yerler boş kalır:

![Gruplar hâlinde yedi istek 18 adımda bitiyor, çünkü biten yerler boş bekliyor. Biten kalkınca yenisi oturursa 10 adım](yazilar/img/par-masa.svg)

| Düzen | Hesap | Süre |
|---|---|---|
| **Gruplar hâlinde** | 8 + 6 + 4, her grubun en uzunu | 18 adım |
| **Biten kalkınca yenisi** | boşalan yer hemen dolar | **10 adım** |
| **Mümkün olan en iyi** | 27 / 3, toplam iş / yer sayısı | 9 adım |

İkinci düzen, neredeyse mümkün olanın en iyisi. Fikir şaşırtıcı derecede basit: biten kalksın, sıradaki **hemen otursun.** Adı **sürekli toplu işleme** (continuous batching).

### 200 müşteriyle ne oluyor?

**Deney.** Yedi kişi az. Aynı lokantayı bilgisayarda 200 hayalî müşteri ve 8 yerle çalıştırdım. Her müşterinin cevabı başka uzunlukta; bir **adım**, oturan herkese birer kelime yazılması. Baktığım iki sayı var: 200 müşterinin hepsi kaç adımda bitti ve yerler ortalama ne kadar dolu kaldı:

| Düzen | Adım | Yerlerin doluluğu |
|---|---|---|
| teker teker | 27.666 | %12 |
| gruplar hâlinde | 9.632 | %36 |
| **biten kalkınca yenisi** | **3.874** | **%89** |

Aynı donanım, aynı model. Yalnız oturma düzeni değişti, iş 2,5 kat kısaldı. Uzunluklar birbirinden ne kadar farklıysa kazanç o kadar büyük.

Kalabalık yine de sığmazsa en düz yol: modelin **kopyalarını** başka makinelere kurup gelenleri paylaştırmak. Kopya sayısı kadar çok kişiye bakarsın, ama **tek bir kişinin** cevabı hızlanmaz.

## Böl ve öne geç

### Yemek bir mutfağa sığmazsa?

Büyük modeller tek ekran kartına sığmaz. 400 milyar ağırlıklı bir model, 16 bitle **800 GB** demek; güçlü bir kartın belleği ise yüz küsur GB. O zaman modelin kendisi bölünür. İki yolu var:

![Tensör paralelliğinde her katman ikiye bölünüyor ve her katmanda konuşuyorlar. Boru hattında katmanlar sıraya diziliyor, yalnız bir yerde konuşuyorlar](yazilar/img/par-iki.svg)

| Yol | Nasıl çalışıyor? |
|---|---|
| **Tensör paralelliği** | iki aşçı aynı yemeği birlikte yapıyor, her adımda malzemeyi birleştiriyor. Tek cevabı **hızlandırır**, ama kartlar durmadan konuşur. O yüzden aynı makinenin içinde, çok hızlı bağlantıyla yapılır. |
| **Boru hattı** (pipeline) | üretim bandı. İlk katmanlar bir kartta, sonrakiler ötekinde. Az konuşurlar, ayrı makinelerde de olur. Tek cevap pek hızlanmaz, ama bant doluyken **verim** artar. |

Büyük sistemler çoğu zaman ikisini birden kullanır: makine içinde tensör, makineler arasında boru hattı.

### Okuyanla yazanı neden ayırıyorlar?

**Tanım.** Bir cevabın iki evresi var:

| Evre | Ne yapıyor? | Yükü |
|---|---|---|
| **Okuma** (prefill) | sorunun tamamı bir kerede | ağır, kısa |
| **Yazma** (decode) | cevap kelime kelime | hafif, uzun |

Aynı kartta olunca birbirinin önünü kesiyorlar: biri 200 sayfalık belge yüklüyor, yanındakinin akan yazısı **bir an takılıyor.** Bazı sistemler bu iki işi ayrı kartlara veriyor. Hazırlık mutfağı ile servis tezgâhını ayırmak gibi.

### Çırağa taslak yazdırmak ne kazandırıyor?

Sırayı atlayamazsın dedik. Ama **tahmin edebilirsin.** Küçük ve hızlı bir model (çırak) dört kelimeyi önden yazar. Büyük model (usta) dördünü **tek seferde** kontrol eder; tutanları kabul eder, ilk yanlışı kendisi düzeltir. Neden tek seferde olabiliyor? Çünkü kontrol ederken kelimeler zaten yazılı, sıra beklemek gerekmiyor.

**Hesap.** Çırağın her kelimesi %80 ihtimalle tutsun. Ustanın bir adımında kaç kelime kazanırız?

| Kazanılan kelime | İhtimali |
|---|---|
| ustanın kendi kelimesi, her durumda | 1 |
| artı ilk taslak tutarsa | 0,80 |
| artı ilk ikisi tutarsa | 0,64 |
| artı ilk üçü tutarsa | 0,51 |
| artı dördü de tutarsa | 0,41 |
| **Ortalama** | **3,36 kelime** |

$$süre = 1 + 4·0,1 = 1,4 ;; hız = \frac{3,36}{1,4} = 2,4$$

Burada 1 ustanın bir adımı, 0,1 çırağın bir kelimesi.

Peki çırak acemiyse?

![Yüzde 20 isabette 0,9 kat yani yavaşlama, 50'de 1,4, 80'de 2,4, 90'da 2,9 kat hız](yazilar/img/par-cirak.svg)

%20 isabette hız **0,9 kata** düştü: mutfak yavaşladı. Taslakların çoğu çöpe gidiyor, onları yazmak için harcanan süre ise geri gelmiyor. Bu yüzden iyi sistemler çırağın isabetini izler, düşünce taslağı kısaltır ya da bırakır. Kod gibi tahmin edilebilir metinde çok işe yarar, şiirde az.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Tek bir kişinin cevabını da hızlandırır | Çırak acemiyse yavaşlatır |
| Sonuç, ustanın tek başına yazacağı dağılımdan gelir | İki model birden bellekte durur |
| Kod gibi tahmin edilebilir metinde çok işe yarar | Şiir gibi sürprizli metinde az kazandırır |

En güzel yanı: sonuç, ustanın tek başına yazacağıyla **aynı dağılımdan** geliyor. Hız için kaliteden verilmiyor. Adı **spekülatif çözümleme** (speculative decoding), yöntemi öneren makale 2-3 kat hızlanma bildiriyor.

## Karar

### Hangi dert için hangi numara?

| Dert | Numara |
|---|---|
| çok kişi var | birlikte işle, biten kalksın, kopyala |
| model tek karta sığmıyor | tensör paralelliği, boru hattı |
| tek kişinin cevabı yavaş | çırak, tensör paralelliği |
| uzun soru ötekileri bekletiyor | okuma ile yazmayı ayır |
| bellek K ve V ile doluyor | sayfa sayfa sakla (PagedAttention), GQA |

### Bedava mı?

**Hesap.** Hayır. Tencereye bir kişilik daha koymak ötekilerin yemeğini biraz geciktirir. Her yeni kişinin adımı %3 uzattığını varsayalım:

| Birlikte işlenen | Toplam kelime hızı | Kişi başına hız |
|---|---|---|
| 1 kişi | 1 | 1 |
| 8 kişi | 6,6 | 0,83 |
| 32 kişi | 16,6 | 0,52 |
| 128 kişi | **26,6** | **0,21** |

128 kişiyle mutfak 27 kat verimli, ama her müşteri yemeğini **beş kat yavaş** yiyor. (%3 benim varsayımım; gerçekte kart ve modele göre değişir.) Şirketlerin bu düğmeyi nereye çevirdiğini çoğunlukla bilmiyoruz. "Hızlı sürüm" ve "ucuz toplu işlem" gibi ayrı fiyatların arkasında büyük ihtimalle bu çekişme var.

> Cevabın sırası bozulamaz. Ama boş bekleyen yerler doldurulabilir. Çıkarımı ucuzlatan numaraların çoğu bunun bir çeşidi.

Başlıktaki sorunun cevabı da bu cümlede: dil modelleri binlerce kişiye **tek tek hızlanarak değil**, boşlukları başkalarının işiyle doldurarak yetişiyor.

## Elinin altında dursun

### Mutfağın sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $kazanılan = 1 + a + a^2 + … + a^k$ | ustanın bir adımında çıkan ortalama kelime |
| $hız = \frac{kazanılan}{1 + k·c}$ | 1'in altındaysa numara ters tepti |

($a$: çırağın isabeti, $k$: taslak boyu, $c$: çırağın bir kelimesinin süresi.)

| Terim | Anlamı |
|---|---|
| **TTFT** (time to first token) | ilk kelime ne kadar sonra geldi? Okuma evresinin ölçüsü |
| **TPOT** (time per output token) | sonraki kelimeler ne sıklıkla geliyor? |
| **Verim** (throughput) | bütün müşterilere birlikte saniyede kaç kelime? |
| **Sürekli toplu işleme** (continuous batching) | biten kalkar, sıradaki oturur |
| **KV cache** | eski kelimelerin saklanan K ve V'leri; belleğin en büyük misafiri |
| **PagedAttention** | bu depoyu küçük sayfalara bölüp boşluk bırakmadan yerleştirmek |
| **Spekülatif çözümleme** | çırak yazar, usta denetler |

### Bu numaraları kimler buldu?

- **Kwon ve arkadaşları (2023)**, [PagedAttention ve vLLM](https://arxiv.org/abs/2309.06180). Belleği sayfalara böldü; bugünün en yaygın açık sunucularından biri.
- **Leviathan ve arkadaşları (2022)**, [Speculative Decoding](https://arxiv.org/abs/2211.17192). Çırak ve usta.
- **Shoeybi ve arkadaşları (2019)**, [Megatron-LM](https://arxiv.org/abs/1909.08053). Tensör paralelliği.
- **Huang ve arkadaşları (2018)**, [GPipe](https://arxiv.org/abs/1811.06965). Boru hattı.
- **Zhong ve arkadaşları (2024)**, [DistServe](https://arxiv.org/abs/2401.09670). Okuma ile yazmayı ayırdı.

Birini okuyacaksan **spekülatif çözümleme**, çünkü "sıra atlanamaz" kuralının etrafından dolanmanın en zekice yolu.

### Mutfağı kendim nerede işletirim?

{{iframe ../blog/sim/index.html#cirak 390}}

Çırağın isabetini %80'den aşağı kaydır, hızın 1'in altına indiği yeri bul. Sonra isabeti %90 yapıp taslak boyunu uzat: bir yere kadar kazandırıyor.

**İlgili dersler**

- **[Sıfırdan Minik GPT dersi](../yapay-zeka/index.html#ders=gpt):** cevabın neden parça parça çıktığını içinden izle.
- **[GPT-2 turu](../yapay-zeka/harita/matris-animasyon.html):** bir kelimenin arkasındaki hesabın tamamı.

**Kodla dene**

```
def hiz(isabet, taslak, cirak=0.1):
    kazanc = sum(isabet**i for i in range(taslak + 1))
    return round(kazanc / (1 + taslak * cirak), 2)
for a in (0.2, 0.5, 0.8, 0.9):
    print(a, [hiz(a, k) for k in (2, 4, 8)])
```

(Oturma düzeni bir benzetim, çırak ve verim sayıları basit hesap; hiçbiri gerçek bir ekran kartında ölçülmedi. Benzetimde her adımın süresi sabit sayıldı. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
