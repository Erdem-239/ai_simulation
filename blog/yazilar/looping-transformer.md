# Looped Transformer: dil modelini büyütmeden güçlendirmek

Bir modeli güçlendirmenin bilinen iki yolu var: **büyütmek** ya da cevaptan önce **daha uzun yazdırmak.** Şimdi üçüncüsü konuşuluyor: aynı katmanları **tekrar tekrar kullanmak.** Adı **looped transformer**, yani döngülü transformer. Kulağa bedavadan güç gibi geliyor. Bu yazıda bunu küçük bir ağda sınıyoruz: aynı ağırlıklarla daha çok dönen ağ, **eğitimde gördüğünden uzun bir hazine avını bitirebilir mi?** Sonuç bizi de şaşırttı. Ardından bedelini ve düz tekrarın neden bozulduğunu görüyoruz.

?= Aynı katmanları **birkaç kez** çalıştırmak: bellek artmadan derinlik artıyor. Yeni bilgi eklemiyor, bilinen kuralı daha çok kez uyguluyor.
?? 1 · Fikir
? Büyütmeden güçlendirmek ne demek? | Orta katmanlar **üç kez** kullanılıyor. | yazilar/img/mini-dl-nasil.svg | !2 + 4·3 + 2 = 16 geçiş ;; bellekte 8 katman
? Bir katmanı iki kez kullanmak neden işe yarasın? | Bazı sorular **aynı işi art arda** yapmayı istiyor. | yazilar/img/mini-dl-zincir.svg | !kapı → çekmece → saksı → dolap → çikolata
? Örnek: daha uzun bir hazine avını bitirebilir mi? | Evet, tek bir kuralı öğrendiği için **daha çok dönmesi** yetti. | yazilar/img/mini-dl-fazla.svg | !!4 durakla eğitildi ;; 7 tur → 7 durak %100 ;; 4 ayrı katman: 5'te %14
?? 2 · Zorluğu ve çaresi
? Düz tekrar neden bozuluyor? | Her tur öncekinin **üstüne ekliyor.** | yazilar/img/mini-dl-duz.svg | !8 turda 33 kat
? Çaresi ne? | Her turda **asıl girdiye dönmek**, önceki notu küçük kapıdan almak. | yazilar/img/mini-dl-uc.svg | !33 kat yerine 1,35 kat
?? 3 · Yeri neresi?
? Ne kazandırıyor, ne kazandırmıyor? | Bilmediğini öğretmez, bildiğiyle **uğraştırır.** | yazilar/img/mini-dl-kazan.svg | !bellek ✓ ;; hesap ✗ · bilgi ✗
? Bu, yazarak düşünmekten farklı mı? | İçeriden dönüyor, bu yüzden ne düşündüğünü **okuyamıyorsun.** | yazilar/img/mini-dl-ic.svg | !yazarak: okunur ;; içeriden: okunmaz
? RNN geri mi döndü? | Yarı yarıya. İkisi de aynı ağırlığı tekrar kullanıyor, **yönleri** farklı. | yazilar/img/mini-dl-rnn.svg | !!RNN: kelimeden kelimeye ;; döngü: derinlemesine
?? 4 · Elinin altında dursun
? Döngünün sözlüğünde neler var? | Parçaların adları: | yazilar/img/mini-terim.svg | !!prelude / core / coda = giriş / dönen çekirdek / çıkış ;; etkin derinlik = metnin geçtiği katman sayısı ;; weight tying = iki yerde aynı ağırlık ;; latent reasoning = yazmadan, sayılarla akıl yürütme ;; halting = kaç tur yeter?
? Fikir nereden geldi, nereye gidiyor? | Önce **görsel rehber**, **çünkü** turların içini çizimle açıyor. | yazilar/img/mini-calisma.svg | !2018 Universal Transformers ;; → 2025-2026 büyük modeller
? Avı kendim nerede oynarım? | Not not ilerlediğin simülasyonda ve animasyonda. | yazilar/img/mini-ders.svg | !dene: 7 durak, turu artır

## Fikir

### Büyütmeden güçlendirmek ne demek?

**Tanım.** Normal bir Transformer'da her katman **bir kez** çalışır. 16 katmanlık iş istiyorsan 16 katman saklarsın. Döngülü modelde katmanlar üçe ayrılıyor:

![İki giriş katmanı, üç kez dönen dört çekirdek katmanı, iki çıkış katmanı. Bellekte 8 katman, yolda 16 geçiş](yazilar/img/dl-katman.svg)

| Parça | İşi |
|---|---|
| **Giriş** (prelude) | metni işlenebilir hâle getirir. Bir kez. |
| **Çekirdek** (core) | asıl işi yapar. **Üç kez.** |
| **Çıkış** (coda) | sonucu sıradaki kelimeye çevirir. Bir kez. |

**Formül.** Kaç katman saklıyor, kaç kez geçiyoruz?

$$saklanan = 2 + 4 + 2 = 8 ;; geçiş = 2 + 4·3 + 2 = 16$$

**Neden hepsini döndürmüyoruz?** Çünkü girişin ve çıkışın işi başka: biri kelimeyi sayıya, öteki sayıyı kelimeye çeviriyor. Bu işleri tekrarlamanın anlamı az. "Üzerinde düşünmek" ise tekrarlanabilir. (Bazı çalışmalar bütün katmanları döndürmeyi de deniyor.)

### Bir katmanı iki kez kullanmak neden işe yarasın?

**Görev.** Evde bir hazine avı düşün. Her durakta bir not var, not seni sıradaki yere yolluyor:

![Kapıdaki not çekmeceye, çekmecedeki saksıya, saksıdaki dolaba yolluyor. Dolapta çikolata var](yazilar/img/dl-aynisi.svg)

Hediyeyi kapıdaki nota **bir kez** bakarak bulamazsın. Kapıdaki not "çekmeceye bak" diyor. Çekmecedeki "saksıya bak". Saksıdaki "dolaba bak". Dolapta çikolata var. Dört durak.

Dikkat et, her durakta yaptığın iş **aynı:** notu oku, yazan yere git. Yalnızca bulunduğun yer değişti. O zaman bu iş için dört ayrı kişi eğitmeye ne gerek var? **Aynı kişi, aynı işi dört kez yapsın.**

### Örnek: daha uzun bir hazine avını bitirebilir mi?

**Deney.** Bunu ağda denedim. Sekiz yerli oyunlar kurdum; bazı yerlerde hediye var, bazılarında başka bir yeri gösteren bir not:

- **Ağa verdiğim:** "Kapı: çekmeceye bak. Çekmece: saksıya bak. Saksı: çikolata." gibi bir oyun. Bu, 3 duraklı bir av
- **Ondan istediğim:** "Kapıdan başla, ne bulursun?" diye sorulunca notları sonuna kadar izleyip "çikolata" demesi
- **Başarı ölçüsü:** yeni oyunlarda doğru bilme oranı. 8 çeşit hediye var, rastgele atan %12,5 tutturur

İki model kurdum, ikisi de en çok **4 duraklı** oyunlarla eğitildi:

| Ağ | Nasıl kuruldu? |
|---|---|
| **Ayrı katmanlı** | dört bakış için dört ayrı katman, 9.984 ağırlık |
| **Döngülü** | tek bir bakış katmanı, dört kez dönüyor, **3.840 ağırlık.** |

4 durağa kadar ikisi de %100. Sonra hiç görmedikleri 5, 6 ve 7 duraklı oyunları sordum. Döngülü modele bir de şu izni verdim: istersen **daha çok dön.** Ağırlıklarına hiç dokunmadım:

![Dört ayrı katman 5 durakta yüzde 14. Döngülü model 5 turda 5 durağı, 7 turda 7 durağı yüzde 100 çözüyor](yazilar/img/dl-tur.svg)

- **Ayrı katmanlı ağ** 5 durakta rastgeleye düştü. Beşinci durak için katmanı yok, ekleyemezsin de; yeniden eğitmen gerekir.
- **Döngülü ağ** 5 turla 5 durağı, 7 turla 7 durağı **%100** çözdü. 12 tur döndürmek de bozmadı.

Üstelik 2,6 kat **daha az** ağırlıkla. Çünkü dört ayrı şey değil, tek bir şey öğrendi: "notu oku, yazan yere git." Kaç kez yapacağı artık bir **ayar.**

> Büyük model daha çok kural bilir. Döngülü model bildiği kuralı daha çok kez uygular.

(Bu görev döngüye çok uygun; her adımı aynı. Ayrıca hediyeyi bulan ağın orada **durmasını** kolaylaştıran bir düzen kurdum: "çikolata"nın satırında yine çikolata yazıyor. Gerçek dilde adımlar bu kadar aynı değil, kazanç da bu kadar temiz olmaz.)

## Zorluğu ve çaresi

### Düz tekrar neden bozuluyor?

**Deney.** Madem öyle, eldeki bir modelin orta katmanlarını üç kez çalıştırıverelim? Olmuyor. Transformer'da her katman kartın **üstüne ekler**, silmez. Aynı katman kendi eklediğini yeniden okuyunca aynı yöne bir daha ekler:

![Düz tekrarda kartın boyu 8 turda 33 katına çıkıyor. Her tur girdiye dönülünce 1,35'te kalıyor](yazilar/img/dl-sisme.svg)

Rastgele kurduğum küçük bir katmanda 8 turda sayılar **33 katına** şişti. Katman ise eğitimde yalnız küçük sayılar görmüştü; tanımadığı büyüklükte sayılarla ne yapacağını bilmiyor. Sesi mikrofona geri veren hoparlör gibi: her tur biraz daha gürültü.

### Çaresi ne?

**Yöntem.** Her turda **asıl girdiye dönmek.** Yeni tur, önceki turun şişmiş kartından değil, girişten çıkan ilk karttan başlıyor. Önceki turda bulunanlar yandan, **küçük bir kapıdan** ekleniyor:

$$düz\ tekrar:\ h ← h + iş(h) ;; girdiye\ dönüş:\ h ← (x + g·not) + iş(…)$$

Burada $h$ kelimenin kartı, $x$ girişten çıkan ilk kart, $g$ kapının açıklığı (0 ile 1 arası), *not* önceki turda bulunan. Soldaki birikir, sağdaki birikmez.

Aynı deneyde kartın boyu 1,35 katta **sabitlendi.** Kapılar eğitimin başında kapalı duruyor, model ne kadar açacağını kendisi öğreniyor. LSTM'in kapılarının tanıdık bir akrabası.

Buraya kadarki fikri baştan sona izle:

{{video ../blog/yazilar/video/looped-adim.mp4 ../blog/yazilar/video/looped-adim.jpg 60 saniye, sessiz. Yüzdeler ve şişme bu yazıdaki deneylerden, katmanların içindeki sayılar örnek. Büyük bir modelin içinde gezmek için: [Looped Transformer turu](../yapay-zeka/harita/matris-animasyon.html#looped)}}

## Yeri neresi?

### Ne kazandırıyor, ne kazandırmıyor?

| Ne? | Kazandırıyor mu? | Neden? |
|---|---|---|
| **Bellek** | evet | ağırlık bir kez saklanır |
| **Hesap** | hayır | 3 tur, 3 turluk iş ve elektrik |
| **Bilgi** | hayır | yeni şey ezberleyecek yer yok |
| **Esneklik** | olabilir | zor soruda daha çok dönebilir |

Sınavda aynı soruyu üç kez okumak gibi: bilmediğin bir tarihi hatırlatmaz, ama çok adımlı bir problemi çözmene yardım edebilir.

Tur sayısını artırmak da sonsuza kadar işe yaramıyor. 2026'da 1 milyar ağırlığa kadar modellerle yapılan geniş bir çalışma, kazancın bir yerde **durduğunu, tersine döndüğünü ya da dengesizleştiğini** buldu. Aynı çalışmanın önerdiği çare, her tura küçük bir ek (LoRA benzeri) vermek: turlar tamamen aynı olmasın.

### Bu, yazarak düşünmekten farklı mı?

Reasoning modelleri ara adımlarını **yazarak** ilerliyor. Döngülü model aynı kelimenin üstünde **içeriden** dönüyor.

| Yazarak düşünmek | İçeriden dönmek |
|---|---|
| her adım bir kelime | her adım bir kart |
| yazdığını okuyabilirsin | sayılar okunmuyor |
| uzun, ücretli çıktı | çıktı kısa, hesap yine var |

İkinci satır bir tartışma konusu. [Reasoning yazısında](#/reasoning) gördük, yazılan düşünce de her zaman dürüst değil. Ama hiç olmazsa bakılacak bir şey var. İçeride dönen sayıları okumak ise bugün çok daha zor.

### RNN geri mi döndü?

Yarı yarıya. RNN'in ruhu "aynı ağırlığı tekrar kullan"dı. Fark, **hangi yönde** kullandığı:

| Ağ | Hangi yönde dönüyor? |
|---|---|
| **RNN** | kelimeden kelimeye dönüyordu. 100. kelime 99'uncuyu beklemek zorundaydı. |
| **Looped Transformer** | aynı metnin üstünde **derinlemesine** dönüyor. Bir turda bütün kelimeler yine birlikte işleniyor. |

RNN'i yıkan iki dertten biri de hafifçe geri geliyor: turlar birbirini bekliyor. Bu yüzden döngülü modeller kelime üretirken tur sayısı kadar yavaşlıyor.

Başlıktaki cümlenin özeti: döngü modeli büyütmeden güçlendirebiliyor, **çünkü** bazı soruların istediği daha çok bilgi değil, aynı işi **daha çok kez** yapmak. Hangi soruların böyle olduğu, bugün hâlâ araştırılan kısım.

## Elinin altında dursun

### Döngünün sözlüğünde neler var?

| Formül | Örnek |
|---|---|
| $geçiş = giriş + çekirdek·tur + çıkış$ | 2 + 4·3 + 2 = 16 |
| $saklanan = giriş + çekirdek + çıkış$ | 2 + 4 + 2 = 8 |

| Terim | Anlamı |
|---|---|
| **Prelude / core / coda** | giriş, dönen çekirdek, çıkış |
| **Etkin derinlik** (effective depth) | metnin gerçekten geçtiği katman sayısı |
| **Ağırlık paylaşımı** (weight tying) | iki yerde aynı ağırlığı kullanmak |
| **Gizli akıl yürütme** (latent reasoning) | ara adımları yazmadan, sayılar üzerinde yapmak |
| **Girdi enjeksiyonu** (input injection) | her turda asıl girdiyi yeniden vermek |
| **Durma ölçüsü** (halting) | kaç tur yeter? Enerji tabanlı modeller buna güzel bir cevap öneriyor |

### Fikir nereden geldi, nereye gidiyor?

- **Dehghani ve arkadaşları (2018)**, [Universal Transformers](https://arxiv.org/abs/1807.03819). Aynı katmanı döndürme fikrini Transformer'a taşıdı.
- **Geiping ve arkadaşları (2025)**, [Scaling up Test-Time Compute with Latent Reasoning](https://arxiv.org/abs/2502.05171). 3,5 milyar ağırlıklı modelde, cevap verirken dönüş sayısını artırınca akıl yürütme testlerinde ilerleme gösterdi.
- **How to Loop Your Transformer (2026)**, [arXiv 2610.40325](https://arxiv.org/abs/2610.40325). Hangi kısmı, kaç kez döndürmeli? Kazancın nerede durduğunu ölçtü.
- **Maarten Grootendorst (2026)**, [A Visual Guide to Looped Transformers](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-looped-transformers). Konunun en iyi görsel anlatımı.

Birini okuyacaksan **görsel rehber**, çünkü turların içini çizimle açıyor.

Bu fikri büyük ölçekte uygulayan somut bir model var: 24 katmanla 48 katmanlık iş yapan **Inkling 2 Mini.** Onu ayrı bir yazıda açıyoruz.

### Avı kendim nerede oynarım?

{{iframe ../blog/sim/index.html#dongu 490}}

Oyunu 7 durağa çıkar, tur sayısını 1'den başlatıp artır. Her turda bir durak ilerliyorsun. "Ayrı katmanlı" düğmesine basınca 4'ten sonra duvara çarpıyor.

**İlgili dersler**

- **[Looped Transformer animasyonu](../yapay-zeka/harita/matris-animasyon.html#looped):** bir kart döngüye girince ne oluyor, durak durak izle.
- **[Self-Attention dersi](../yapay-zeka/index.html#ders=attention):** tek bir "bakışın" hesabını hatırla.

**Kodla dene**

`tur`u değiştir. Kural hep aynı satır:

```
notlar = {"kapı": "çekmece", "çekmece": "saksı", "saksı": "dolap",
          "dolap": "çikolata", "çikolata": "çikolata"}
yer, tur = "kapı", 4
for t in range(tur):
    yer = notlar[yer]              # aynı iş, her turda
    print(t + 1, yer)
```

(Hazine avı deneyi bu yazı için yapıldı, iki başlangıçta da aynı sonuç çıktı; küçük bir ağ ve döngüye uygun bir görev. Şişme deneyi rastgele kurulmuş bir katmanla yapıldı. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
