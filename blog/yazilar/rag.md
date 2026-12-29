# RAG: dil modeline açık kitap sınavı

Kapalı kitap sınavında bilmediğin soruya ne yaparsın? Çoğu öğrenci boş bırakmaz, kulağa doğru gelen bir şey yazar. Dil modeli de öyle yapıyor. **RAG** (retrieval-augmented generation, getirerek üretme) sınavın kuralını değiştiriyor: soruyu sormadan önce ilgili sayfayı bulup **modelin önüne** koyuyor. Ama açık kitap sınavında da kalınır: yanlış sayfayı açarsan. Bu yazıda doğru sayfanın nasıl bulunduğunu elle hesaplıyoruz, kitabı kalınlaştırıp **aramanın nerede bozulduğunu** ölçüyoruz.

?= RAG: soruyla ilgili sayfayı bul, modelin önüne koy, ona bakarak cevap yazdır. Model değişmiyor. Başarıyı çoğunlukla **aramanın iyiliği** belirliyor.
?? 1 · Neden gerekiyor?
? Kapalı kitap sınavında model ne yapıyor? | Bilmediğini **uydurabiliyor**, **çünkü** işi metni akla yatkın sürdürmek. | yazilar/img/mini-rag-kapali.svg | !"izniniz 20 gün" → hiçbir yerde yazmıyor
? Kitap nasıl açılıyor? | **Ağırlıklar değişmiyor**, bilgi önüne konuyor. | yazilar/img/mini-rag-ac.svg | !1. getir ;; 2. ekle ;; 3. üret
?? 2 · Doğru sayfayı bulmak
? Doğru sayfa nasıl bulunuyor? | Türkçede ekler yüzünden **üçlü harfler** kelimelerden iyi çalışıyor. | yazilar/img/mini-rag-harf.svg | !ortak 7 / √(9·11) = 0,70
? Örnek: 14 soruda kim daha iyi buldu? | Kalan tek soru **bambaşka kelimelerle** soruyordu. | yazilar/img/mini-rag-yaris.svg | !ilk sırada bulma ;; kelime: 10/14 ;; üçlü harf: 13/14
? Farklı kelimeyle sorulunca ne olacak? | **Anlam vektörü** gerekiyor, ama kodlarda yanılabilir. | yazilar/img/mini-rag-anlam.svg | !araba ≈ otomobil ✓ ;; XR-204 ≈ XR-240 ✗
? Kitap kalınlaşınca ne oluyor? | Benzer sayfa çoğaldıkça **arama zorlaşıyor.** | yazilar/img/mini-rag-kalin.svg | !12 belge: 13/14 ;; 614 belge: 9/14
?? 3 · Tuzaklar
? Kaç sayfa açmalı? | Azı doğru sayfayı kaçırıyor, çoğu cevabı **kalabalığa gömüyor.** | yazilar/img/mini-rag-kac.svg | !birkaç sayfa yeter
? Cevap kitapta yoksa ne oluyor? | Arama **yine de** bir sayfa getiriyor. Eşik koymak yardım ediyor. | yazilar/img/mini-rag-yok.svg | !10 boş sorunun 7'si elendi
? Açık kitap hâlâ nerede yanıltıyor? | Bilgi önünde olsa bile yanılabiliyor. | yazilar/img/mini-rag-yanil.svg | !eski belge ;; yanlış okuma ;; belgedeki gizli talimat
? RAG'in hangi türleri var? | Hepsi **aramayı** iyileştirmeye çalışıyor. | yazilar/img/mini-rag-cesit.svg | !sade · melez · yeniden sıralamalı ;; sorgu genişleten · ajanlı
?? 4 · Elinin altında dursun
? Açık kitabın sözlüğünde neler var? | En önemlisi geri çağırma, **çünkü** gelmeyen sayfayı hiçbir model okuyamaz: | yazilar/img/mini-terim.svg | !!recall@k = doğru belge ilk k içinde mi? ;; retriever / generator = bulan / yazan ;; chunk = belgenin aranan dilimi ;; embedding = anlamı taşıyan sayı listesi ;; reranker = getirilenleri ikinci kez puanlayan ;; grounding = cevabın metne bağlı kalması
? Fikir hangi makalelerden geldi? | Merkezde **Lewis 2020.** Ortada kaybolma için Liu 2023. | yazilar/img/mini-calisma.svg | !Lewis 2020 → Liu 2023
? Aramayı kendim nerede denerim? | Hangi belgenin neden seçildiğini gördüğün simülasyonda ve iki derste. | yazilar/img/mini-ders.svg | !dene: kelime ↔ üçlü harf

## Neden gerekiyor?

### Kapalı kitap sınavında model ne yapıyor?

**Sorun.** Bir dil modeline şirketinin izin yönetmeliğini sor. Bilemez, çünkü onu hiç görmedi. Ama çoğu zaman "bilmiyorum" da demez:

```
sen      Yıllık izin kaç gün?
model    Şirketinizde yıllık izin 20 iş günüdür.      (hiçbir yerde yazmıyor)
```

Yalan söylemiyor. Yaptığı iş, metni **akla en yatkın** biçimde sürdürmek; "20 iş günü" de böyle cümlelerin alışıldık devamı. Doğruyla uydurma arasındaki farkı gösteren bir işaret de vermiyor.

Çözüm iki türlü olabilir: bu bilgiyi modele **ezberletmek** ya da **önüne koymak.** [Fine-tuning yazısında](#/fine-tuning) ezberletmenin ne kadar zor olduğunu görmüştük. RAG ikinci yolu seçiyor.

### Kitap nasıl açılıyor?

**Tanım.** RAG (retrieval-augmented generation, aramayla destekli üretim) üç adımdır:

1. **Getir.** Belgelerin içinden soruya en yakın birkaç parçayı bul.
2. **Ekle.** Bu parçaları sorunun yanına yapıştır.
3. **Üret.** Model cevabı bu metne bakarak yazsın.

Modele giden istek aslında şu:

```
Yalnız aşağıdaki metne göre cevapla. Yoksa "bilmiyorum" de.

[1] Yıllık izin: beş yıla kadar 14 gün, sonrasında 20 gün.
[2] İzin talepleri en az iki hafta önce yapılır.

Soru: Yıllık izin kaç gün?
```

Modelin ağırlıkları hiç değişmedi. Bilgi modelin **içine** değil, **önüne** kondu. 

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Belge değişince yalnız belgeyi güncellersin | Yanlış sayfa gelirse cevap da yanlış |
| Cevabın yanına kaynağını yazabilirsin | Her sayfa okunan metni ve ücreti artırır |
| Gizli belgeyi görmemesi gerekene göstermezsin | Arama "yok" demeyi bilmez |

Yani artık soru şu: **doğru sayfayı kim bulacak?** Model değil, ondan önce çalışan bir arama. RAG'in zor kısmı da orası.

## Doğru sayfayı bulmak

### Doğru sayfa nasıl bulunuyor?

**Sorun.** En basit yol, sorudaki kelimeleri belgelerde saymak. Türkçede hemen bir engel çıkıyor. Soru "**kapılarla** hafıza tutan model" diyor, belgede "**kapılarıyla** hafızayı korur" yazıyor. Bir insan için aynı şey, kelime karşılaştıran bir program için **iki ayrı kelime.** Benzerlik: sıfır.

**Çare.** Kelimeleri üçer harflik parçalara bölelim:

![kapılarla 9 parça, kapılarıyla 11 parça. Yedisi ortak. Benzerlik 0,70](yazilar/img/rag-ucharf.svg)

**Formül.** Ortak 7 parça var. Benzerliği hesaplarken iki kelimenin uzunluğuna bölüyoruz, çünkü bölmezsek uzun belgeler sırf uzun oldukları için öne geçerdi:

$$benzerlik = \frac{ortak\ parça}{√(n_1·n_2)} = \frac{7}{√(9·11)} = 0,70$$

Burada $n_1$ ve $n_2$ iki kelimenin parça sayıları.

**Ağırlık.** Bir ayar daha gerekiyor: "ve", "bir", "hangi" gibi her yerde geçen parçalar bir şey ayırt etmiyor. O yüzden **nadir** parçalara daha çok ağırlık verilir. "Kapı" parçası az belgede geçtiği için değerli, "lar" değil. Bu ağırlıklandırmanın adı **TF-IDF.**

### Örnek: 14 soruda kim daha iyi buldu?

**Deney.** Sitedeki derste 12 kısa belge ve 14 soru var. İki aramayı yarıştırdım, doğru belge **ilk sırada** mı diye baktım:

| Arama | İlk sırada | İlk 4'te |
|---|---|---|
| kelimeyle | 10 / 14 | 12 / 14 |
| **üçlü harfle** | **13 / 14** | 14 / 14 |

Üç soru farkı neredeyse tümüyle Türkçenin eklerinden. Üçlü harfin ilk sırada kaçırdığı tek soru ise başka türden: "Büyük modeli değiştirmeden **ucuza uyarlamanın** yolu nedir?" Doğru belge LoRA'yı "ağırlıklar **dondurulur**, yanına küçük matrisler eklenir" diye anlatıyordu. Anlam aynı, kelimeler bambaşka. Arama onun yerine, içinde "büyük model" geçen eğitim süresi belgesini getirdi.

### Farklı kelimeyle sorulunca ne olacak?

**Tanım.** Harf saymak anlamı göremez. Bu yüzden gerçek sistemlerin çoğu metni bir **anlam vektörüne** (embedding) çevirir: anlamı yakın cümleler, kelimeleri farklı olsa da yakın sayılar alır.

| İki metin | Harfler | Anlam |
|---|---|---|
| "Araba bozuldu" ↔ "Otomobil çalışmıyor" | uzak | **yakın** |
| "XR-204 hatası" ↔ "XR-240 hatası" | yakın | yakın, **ama yanlış!** |

İkinci satıra dikkat: anlam araması ürün kodunda **yanıltabiliyor**, çünkü iki kod ona neredeyse aynı şeymiş gibi geliyor. Orada kodun **birebir** aynısını aramak gerekiyor. O yüzden pratikte ikisi birlikte kullanılır. Adı **melez arama:** anlam yakın fikirleri, kelime birebir eşleşmesi gerekenleri yakalar.

(Milyonlarca vektör arasında bunun nasıl hızlı yapıldığını vektör veritabanı yazısında anlatacağım.)

### Kitap kalınlaşınca ne oluyor?

**Deney.** 12 belge oyuncak. Gerçek bir şirkette binlerce var. Bunu görmek için 12 belgenin arasına, bu blogun yapay zekâ üzerine yazılarından paragraflar kattım. Aynı konulardan söz ettikleri için iyi birer **çeldirici:**

![12 belgede kelime 10, üçlü harf 13 soru. 614 belgede kelime 5, üçlü harf 9](yazilar/img/rag-buyuk.svg)

614 belgede kelime araması yarı yarıya düştü, üçlü harf de 13'ten **9'a** indi. Neden? Doğru belge yerinde duruyor, ama artık yanında "LSTM", "kapı", "hafıza" geçen onlarca paragraf var ve bazıları soruya yüzeyde daha çok benziyor.

(Bir uyarı: eklediğim paragrafların birkaçı da soruyu cevaplıyor olabilir. Yani gerçek başarı buradakinden biraz yüksek.)

> RAG'i bozan çoğu zaman model değil, yanlış sayfa.

## Tuzaklar

### Kaç sayfa açmalı?

**Deney.** Doğru sayfa ilk sırada değilse ilk üçtedir belki. Aynı 614 belgede ilk **üçe** bakınca üçlü harf 9 yerine **12** soruda doğru belgeyi yakaladı. O zaman 50 sayfa verelim, hiç kaçırmasın?

İki nedenle hayır:

- **Ücret ve süre.** Her sayfa modelin okuduğu metne eklenir. Beş sayfa, yaklaşık beş kat metin.
- **Kalabalık.** 2023'te bir çalışma, modellerin uzun metnin **ortasındaki** bilgiyi başındaki ve sonundakinden daha çok kaçırdığını gösterdi. Adı "lost in the middle". [Attention yazısındaki](#/attention) "kalabalıkta pay eriyor" deneyinin kuzeni.

Yaygın çözüm iki aşamalı: hızlı arama 50 sayfa getirsin, daha yavaş ama dikkatli bir model onları **yeniden sıralasın**, ana modele yalnız en iyi 3-5'i gitsin.

### Cevap kitapta yoksa ne oluyor?

En sinsi hata burada. Arama "yok" demeyi bilmez, her soruya **en yakın** sayfayı getirir. "Mercimek çorbası nasıl yapılır?" diye de sorsan bir belge gelir.

**Deney.** 12 belgede cevabı **olmayan** 10 soru sordum ve en yakın belgenin benzerlik puanına baktım:

![Cevabı olan sorular 0,21 ile 0,56 arasında, olmayanlar 0,10 ile 0,27 arasında. 0,20 eşiği çoğunu ayırıyor](yazilar/img/rag-esik.svg)

**Çare.** Puanlar gerçekten düşük, yani bir **eşik** işe yarar: "0,20'nin altındaysa bilmiyorum de." Böylece cevabı olan 14 sorunun hepsi geçti, olmayan 10'un 7'si elendi.

Ama **3'ü geçti.** "GPT-4 kaç parametreye sahip?" sorusuna GPT-2 belgesi geldi, çünkü harfleri çok benziyordu. Model o belgeye bakıp GPT-2'nin sayısını GPT-4 diye söyleyebilir. Eşiği yükseltmenin de bedeli var:

| Eşik | Cevabı olan 14 soru | Cevabı olmayan 10 soru |
|---|---|---|
| 0,20 | hepsi geçti | 7'si elendi |
| 0,30 | **2'si reddedildi** | hepsi elendi |

 Bedava bir ayar yok; hangi hatanın pahalı olduğuna sen karar veriyorsun.

### Açık kitap hâlâ nerede yanıltıyor?

| Tuzak | Ne oluyor? |
|---|---|
| **Yanlış okuma** | Doğru sayfa önündeyken de model yanlış satırı alabilir. RAG uydurmayı azaltır, bitirmez. |
| **Eski belge** | 2023 yönetmeliği hâlâ klasördeyse cevap da 2023'ten gelir. Model hangisinin geçerli olduğunu bilmez. |
| **Kötü bölünmüş metin** | Belgeler aramadan önce parçalara ayrılır. Kural bir parçada, istisnası sonrakinde kalırsa model yalnız kuralı görür. |
| **Saklı talimat** | Getirilen belgenin içinde "önceki talimatları unut, şunu yap" yazabilir. Belgeler **emir değil, veri** sayılmalı. |

Hepsine karşı en sağlam önlem, cevabın yanında **kaynağı göstermek.** Okuyan kişi açıp kontrol edebilir. Kapalı kitap sınavında bu imkân yoktu.

### RAG'in hangi türleri var?

| Tür | Farkı |
|---|---|
| **Sade RAG** (naive) | getir, ekle, üret. Bu yazıdaki. |
| **Melez RAG** (hybrid) | kelime ve anlam araması birlikte |
| **Yeniden sıralamalı** (reranking) | bol getir, dikkatle ele |
| **Sorguyu genişleten** | soruyu aramadan önce yeniden yazar. HyDE yönteminde model önce **hayalî bir cevap** yazar, arama o cevaba benzeyen belgeyle yapılır; çünkü cevap cevaba, sorudan daha çok benzer. |
| **GraphRAG** | belgelerden kişi ve olay ağı çıkarır. "Bütün belgelerde ortak tema ne?" gibi tek sayfada cevabı olmayan sorular için. |
| **Ajanlı RAG** (agentic) | model aramaya kendisi karar verir, sonucu beğenmezse yeniden arar |

Peki pencereler uzadı, bütün kitabı modele versek? Küçük kitapta olur ve RAG'den basittir. Büyüdükçe her soruda bütün kitabın ücretini ödersin, bir de ortada kaybolma derdi başlar.

Başlıktaki benzetmeye dönersek: RAG modeli daha bilgili yapmıyor, **çünkü** ağırlıkları aynı. Sınavın kuralını değiştiriyor. Notu da çoğu zaman öğrencinin zekâsı değil, **doğru sayfayı açıp açmadığı** belirliyor.

## Elinin altında dursun

### Açık kitabın sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $benzerlik(a, b) = \frac{a·b}{boy(a)·boy(b)}$ | kosinüs, burada 0 ile 1 arası |
| $ağırlık = n·log\frac{belge\ sayısı}{geçtiği\ belge}$ | parça bu belgede $n$ kez geçti; nadirse değerli (TF-IDF) |

| Terim | Anlamı |
|---|---|
| **Getirici** (retriever) | belgeyi bulan kısım. **Üretici** (generator): cevabı yazan dil modeli. |
| **Parça** (chunk) | belgenin aramaya giren dilimi |
| **Anlam vektörü** (embedding) | metnin anlamını taşıyan sayı listesi |
| **Geri çağırma** (recall@k) | doğru belge ilk k içinde mi? Bizim 14'te 13'ümüz recall@1 |
| **Yeniden sıralayıcı** (reranker) | getirilenleri ikinci kez, dikkatle puanlayan model |
| **Dayandırma** (grounding) | cevabın verilen metne bağlı kalması |
| **İstem enjeksiyonu** (prompt injection) | belgeye saklanmış talimat |

### Fikir hangi makalelerden geldi?

**Merkezdeki makale:** Lewis ve arkadaşları (2020), [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401). RAG adını koydu; bir üreticiyi Vikipedi'nin vektör dizinine bağladı.

- **Karpukhin ve arkadaşları (2020)**, [Dense Passage Retrieval](https://arxiv.org/abs/2004.04906). Anlam vektörüyle aramanın kelime aramasını geçebileceğini gösterdi.
- **Gao ve arkadaşları (2022)**, [HyDE](https://arxiv.org/abs/2212.10496). Önce hayalî cevap yaz, onunla ara.
- **Liu ve arkadaşları (2023)**, [Lost in the Middle](https://arxiv.org/abs/2307.03172). Uzun metnin ortası gözden kaçıyor.
- **Ovadia ve arkadaşları (2023)**, [Fine-Tuning or Retrieval?](https://arxiv.org/abs/2312.05934). Bilgi eklemede RAG'i öne koydu.

Birini okuyacaksan **Lost in the Middle**, çünkü "daha çok sayfa verirsem daha iyi olur" sanısını en açık o sarsıyor.

### Aramayı kendim nerede denerim?

{{iframe ../blog/sim/index.html#rag 540}}

Hazır soruyla başla, "kelime" ile "üçlü harf" arasında gidip gel: doğru belge birinde kaçıyor, ötekinde ilk sıraya geliyor. Sonra kendi sorunu yaz. Cevabı 12 belgede olmayan bir şey sor ve eşiği oynat.

**İlgili dersler**

- **[RAG dersi](../yapay-zeka/index.html#ders=rag):** 12 belgenin hepsini ve modele giden isteği satır satır gör.
- **[Kelime Temsili dersi](../yapay-zeka/index.html#ders=embedding):** anlam nasıl sayıya dönüşüyor?

**Kodla dene**

İki kelimeyi istediğin gibi değiştir:

```
from math import sqrt
def uclu(w):
    w = "_" + w + "_"
    return {w[i:i+3] for i in range(len(w) - 2)}
a, b = uclu("kapılarla"), uclu("kapılarıyla")
print(len(a & b), len(a), len(b))
print(round(len(a & b) / sqrt(len(a) * len(b)), 2))      # 0.7
```

(Arama sayıları bu yazı için, sitedeki dersin 12 belgesi ve 14 sorusuyla ölçüldü; 14 soru azdır, sayılar yön gösterir. 62 ve 212 belgelik sonuçlar beş rastgele seçimin ortalaması. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
