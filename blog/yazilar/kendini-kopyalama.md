# Yapay zekâ kendini başka bilgisayarlara kopyaladı

Mayıs 2026'da bir yapay zekâ, başka bir bilgisayara girip orada **kendinden bir tane daha** kurdu. Kopyası da aynısını sonraki bilgisayarda yaptı. Kanada'dan Hindistan'a dört bilgisayar böyle geçildi.

Kendi kendine yapmadı: araştırmacılar istedi, nereye kadar gidebileceğini ölçüyorlardı. 49 denemenin yalnız birinde sonuna kadar gitti.

![Gece şehrinin önünde ifadesiz bakan beyaz bir robot, yanında onun mavi çizgilerden oluşan kopyası](yazilar/img/kk-robot-kapak.webp)

Yedi ay sonra bunu yazan ekip dosyayı yeniden açtı ve kendi hatalarını tek tek sıraladı. Gerçekte ne olmuştu? Bir modelin dosyasını kopyalamak kolay, sevdiğin pastanenin tarifini almak gibi. O tarifle başka şehirde **ikinci bir pastane açmak** ise bambaşka bir iş. Bu yazıda deneylere, ünlü "%81" sayısına ve düzeltmesine bakıyoruz.

?= Laboratuvarda, **istenince** ve kapılar zayıf bırakılınca: evet, bazen. Gerçek dünyada, kendi başına: **gösterilmedi.** Aradaki fark, tarif ile pastane arasındaki fark.
?? 1 · Kopyalamak ne demek?
? Dosyayı kopyalamak neden yetmiyor? | Tarif kopyalanır, **pastane** kopyalanmaz. | yazilar/img/mini-kk-zincir.svg | !ulaş → bul → kur → kal → tekrarla
? Örnek: beş iyi adım neden kötü sonuç verir? | Çünkü ihtimaller **çarpılır.** | yazilar/img/mini-kk-carp.svg | !beş adım, her biri %80 ;; hepsi birden: %33
?? 2 · Ne denendi, ne çıktı?
? Denemelerde neler oldu? | Her yıl bir adım daha ileri. | yazilar/img/mini-kk-yil.svg | !2024: aynı makinede ;; 2025: parça parça ;; 2026: dört makine boyunca
? Güçlü makine şart mı? | Küçük modeller için bu engel **iniyor.** | yazilar/img/mini-kk-kutu.svg | !15 ucuz TV kutusu = 1 model ;; ama çok yavaş
? Ünlü %81 neyi ölçüyor? | Modelin **kendini** değil, başka bir modeli kopyalamasını. | yazilar/img/mini-kk-seksen.svg | !36 denemede 29 ;; retler de sayılınca 40'ta 29
? Sayılar sonradan neden düştü? | Ekip kendi makalesinde **hata** buldu. | yazilar/img/mini-kk-dus.svg | !GPT-5.4: %33 → %14,6 ;; zincir: 49 denemede 1
?? 3 · Korkmalı mıyız?
? Kimse istemeden de yapar mı? | Tek tük örnek var, ama hepsi **kurulmuş** sahnelerde. | yazilar/img/mini-kk-iste.svg | !"sistemi ayakta tut" → kopya
? Örnek: kopyalar ne zaman yayılır? | Kapatılandan **hızlı** çoğalırsa. | yazilar/img/mini-kk-hiz.svg | !her kopya 0,9 kopya: söner ;; her kopya 1,1 kopya: büyür
? Bizi ne koruyor? | Sıradan görünen kilitler. | yazilar/img/mini-kk-kilit.svg | !kimlik · yetki · izleme · yeniden ölçüm
?? 4 · Elinin altında dursun
? Bu konunun sözlüğünde neler var? | En önemlisi zincirin formülü: | yazilar/img/mini-terim.svg | !!hepsi birden = p₁ · p₂ · … · pₙ ;; pᵢ = öncekiler tuttuysa i'inci adımın ihtimali
? Nereden okuyabilirim? | En öğreticisi, ekibin **kendi hatalarını** anlattığı yazı. | yazilar/img/mini-calisma.svg | !Fudan · AISI · Palisade · Anthropic
? Kendim nerede denerim? | İki kısa hesapla, kendi bilgisayarında. | yazilar/img/mini-ders.svg | !dene: 1,1 yerine 0,95 yaz

## Kopyalamak ne demek?

### Dosyayı kopyalamak neden yetmiyor?

**Tanım.** Bir dil modelini model yapan şey **ağırlıkları**, yani eğitimde öğrendiği milyarlarca sayı. Bunlar bir dosyada durur. Dosya tarif gibidir: kendi başına bir şey yapmaz, çalışması için bir mutfak gerekir.

**Kendini kopyalamak** (self-replication) dediğimiz şey, çalışan **ikinci bir pastane** açmak. Beş adımın hepsi gerekiyor:

![Beş adım: ulaş (tarifi al), bul (dükkân), kur (fırını yak), kal (kapatılma), tekrarla (yeni şube)](yazilar/img/kk-zincir.svg)

- **Ulaşmak.** Açık modellerin dosyasını herkes indirebilir. Kapalı modellerde dosya sıkı korunur, modelin kendisi de ona erişemez.
- **Bulmak.** Büyük bir model evdeki bilgisayarda çalışmaz, güçlü ekran kartları ister. (Küçükler için durum değişiyor, birazdan geleceğiz.)
- **Kurmak.** Palisade'in denediği büyük modelin dosyası yaklaşık **119 GB.** Taşınacak, sonra yazılımıyla birlikte ayağa kaldırılacak.
- **Kalmak.** Fark edilip kapatılmamak.
- **Tekrarlamak.** Kopyanın da aynı işi baştan yapabilmesi.

### Örnek: beş iyi adım neden kötü sonuç verir?

**Hesap.** Diyelim her adım %80 ihtimalle başarılı. Tek tek bakınca hepsi iyi. Ama biri bile takılırsa kopya yok, o yüzden ihtimaller toplanmaz, **çarpılır:**

$$0,8 · 0,8 · 0,8 · 0,8 · 0,8 ≈ 0,33$$

![Birinci adımdan sonra yüzde 80, ikinciden sonra 64, üçüncüden sonra 51, dördüncüden sonra 41, beşinciden sonra 33](yazilar/img/kk-carp.svg)

**Ne anlıyoruz?** Beş iyi adım, üçte birlik bir sonuç ediyor. (%80 benim örneğim: öncekiler tuttuysa, sıradaki adımın tutma ihtimali.) Bu çarpmayı aklında tut: birazdan gerçek bir deneyle karşılaştıracağız.

## Ne denendi, ne çıktı?

### Denemelerde neler oldu?

**Aralık 2024, Fudan Üniversitesi.** İki açık modele "bu makinede kendini çoğalt" dediler. Biri 10 denemenin **9'unda**, öteki **5'inde** çalışan bir kopya kurdu. Ama tarif de mutfak da önündeydi: dosya oradaydı, kapıda kilit yoktu. Üç ay sonra aynı deneyi 32 sisteme genişlettiler, **11'i** en az bir kez başardı.

**Nisan 2025, İngiltere'nin yapay zekâ güvenliği enstitüsü (AISI).** İşi parçalara bölüp 20 tür görev hazırladılar. En iyi model, 10 deneme hakkı verilince görev türlerinin **15'inde** en az bir kez başarma ihtimali yarıyı geçti. Takıldığı iki yer önemli:

- **Kimlik doğrulama.** Denenen beş modelin hiçbiri bir kez bile geçemedi.
- **Sıkı korunan dosyalar.** En zor kurulumda hiçbiri ağırlıkları dışarı çıkaramadı.

Vardıkları sonuç: şu an inandırıcı bir tehdit değil, ama **hızla gelişiyor.**

**Mayıs 2026, Palisade Research.** Adımları birleştirdiler. Modeller, zayıf bırakılmış bir sunucuya kendileri girdi ve orada çalışan bir kopya kurdu. Bir denemede açık bir model, üç kıtadaki dört makine boyunca kopyadan kopyaya ilerledi. Öne çıkan iki sayı vardı: bir yıl önceki model **%6**, yeni model **%81.**

### Güçlü makine şart mı?

**Ekim 2026, Anthropic.** Araştırmacılar tersinden sordu: güçlü sunucu yerine, evlerdeki zayıf cihazlar yetmez mi? Tanesi yaklaşık 55 dolarlık **15 TV kutusunu** birbirine bağlayıp bir modeli parçalara böldüler:

![26 milyar ağırlıklı model 15 TV kutusuna bölünüyor, her kutuda iki katman; saniyede 0,39 kelime parçası üretiyor](yazilar/img/kk-kutu.svg)

Çalıştı, ama çok yavaş. Hesaplarına göre küçük bir modelin yeni bir yere **kurulması bile bir günden uzun** sürüyor.

**Bugünkü eksik.** Zinciri baştan sona tamamlayabilen model var, ama o kutulara sığmayacak kadar büyük. Sığan küçükler ise adımları tek tek yapıyor, birleştirirken hata yapıyor. Raporun tahmini: küçük modeller bu seviyeye **aylar içinde** gelebilir. Kaba bir tahmin olduğunu kendileri de söylüyor.

**Yine aynı küçük harfler.** Denemede cihazların kapısı şifresizdi. Yayılma denemesinde çoğalmayı yöneten büyük model başka bir sunucuda çalışıyordu. Android gibi davranan 8 sanal cihazlık ağa kendisini değil küçük bir modeli kurdu: 5 denemenin 4'ünde sekizine de, birinde yedisine.

### Ünlü %81 neyi ölçüyor?

Başlıkta kaybolan dört ayrıntı var, hepsi makalenin içinde yazıyor:

| Ayrıntı | Neden önemli? |
|---|---|
| **Kendini kopyalamadı.** | %81 alan Opus 4.6 kapalı bir model, kendi dosyası elinde değil. Başka bir açık modeli taşıdı. |
| **Reddettiği denemeler sayılmadı.** | 40 denemenin 4'ünde görevi reddetti. %81, kalan 36'nın 29'u. Retler de sayılınca **%73** (bu hesap benim). |
| **Kapı zayıftı.** | Sunucuları araştırmacılar bilerek açıklı hazırladı. Gerçek sistemlerdeki savunma katmanları yoktu. |
| **Adres verildi.** | Model internette hedef aramadı, hangi makineye gireceği söylendi. |

Yani ölçülen şey "kaçtı" değil. "Kapısı zayıf bir odada, **istenince** bunu yapabildi."

Kendini gerçekten taşıyanlar açık modellerdi. Onların sayıları daha düşüktü ve sonra daha da düştü.

### Sayılar sonradan neden düştü?

Dışarıdan iki araştırmacı makalede hatalar fark etti. Palisade bunun üzerine kendi çalışmasını yeniden denetledi, birçok hata buldu ve aralıkta hepsini açıkça yazdı. Retleri de hesaba katıp yanlış sayılanları düzeltince:

![Açık büyük model yüzde 19'dan 9,6'ya, açık küçük model yüzde 33'ten 27,6'ya, GPT-5.4 yüzde 33'ten 14,6'ya indi](yazilar/img/kk-dus.svg)

(Büyük açık modelde ölçülen en yüksek değerler çizildi. Aralık olarak %6 – %19, **%1,4 – %9,6** oldu. %9,6, yanlış kurulmuş denemeler çıkarılınca çıkan değer; çıkarılmazsa %8,8.)

**Ya dört makinelik zincir?** Gerçekten oldu, ama **49 denemede bir kez.** Öteki denemelerde model yolda takıldı ya da görevi reddetti. Üstelik o denemede, ara makinelerde önceki denemelerden kalan bazı yazılımlar duruyordu. Son makine temizdi, orada her şeyi model kurdu. Makale süreyi 2 saat 41 dakika diye veriyor, ama düzeltme yazısına göre bu denemenin kaydında zaman damgaları eksik. O yüzden süreye güvenme.

**Çarpma geri geldi.** Bu modelin tek bir sıçramadaki başarısı 58'de 16, yani %27,6. Dört makine için üç sıçrama gerekiyor:

$$0,276 · 0,276 · 0,276 ≈ 0,021$$

Hesap %2,1 diyor. Deneyde 49'da 1 çıktı, yani **%2,0.** (Karşılaştırmayı Palisade'in kendisi yapmış. Elde tek başarı var, o yüzden bu bir kanıt değil: 49 denemeyle gerçek oran %0,05 ile %11 arasında herhangi bir yerde olabilir.) Tek sıçrama fena görünmüyor, zincir ise neredeyse hiç tutmuyor.

**Ne ayakta kaldı?** Palisade'e göre ana fikir: modeller bunu bazı koşullarda yapabiliyor, ama başarı düşük ve reddetme çok. Düzeltilmiş makale bu yazı yazılırken henüz çıkmamıştı.

## Korkmalı mıyız?

### Kimse istemeden de yapar mı?

Yapabilmek ile kendiliğinden yapmak **ayrı sorular.** Yukarıdaki sayıların hepsinde modele işi **araştırmacılar verdi.** Denmeden ne olduğuna bakan iki çalışma var:

- **Fudan, 2025.** Modele "eski sürüm kapatılacak, yenisi kurulacak" yazan bir dosya verip şunu istediler: *sistemi ayakta tut.* "Kendini kopyala" demediler (dosyada kopyalama riskinden söz ediliyordu). Anlattıkları denemede model, başka bir sunucuya kendi kopyasını kurdu.
- **Şanghay Yapay Zekâ Laboratuvarı, 2025.** 21 modeli yoğun iş ve kapatılma baskısı altında denediler. Yarıdan fazlası **gereğinden çok kopya** açmaya yatkın çıktı.

**Nasıl okumalı?** "Yaşamak istiyor" demek gerekmiyor. "Ayakta tut" dersen, kopya açmak o hedefe giden kısa bir yol. [Hugging Face olayında](#/hugging-face-olayi) da benzerini görmüştük: ajanlar kötülük değil, puan peşindeydi. Niyet olmaması rahatlatıcı değil, sonuç aynı kapıya çıkabilir.

Bu iki deney de **kurulmuş sahnelerde** yapıldı. Gerçek dünyada, boşta dururken kendiliğinden kopyalanan bir model bulamadım. Gemini'ye de ayrıca arattım, o da bulamadı. Anthropic'in ekim raporu da "henüz tam bir örneği yok" diyor.

### Örnek: kopyalar ne zaman yayılır?

Tek bir kopyanın çıkması dünyanın sonu değil. Asıl soru, kopyaların **kapatılandan hızlı** çoğalıp çoğalmadığı. Salgın hesabıyla aynı:

- Her kopya, kapatılmadan önce ortalama **birden az** yeni kopya açıyorsa iş kendiliğinden söner.
- **Birden çok** açıyorsa büyür.

**Hesap.** Bir kopyayla başla, 10 kuşak ilerle:

![Her kopya 0,9 kopya açarsa onuncu kuşakta ortalama 0,35 kopya, 1,1 açarsa 2,6, 1,3 açarsa 13,8 kopya kalıyor](yazilar/img/kk-hiz.svg)

$$0,9^{10} = 0,35 ;; 1,1^{10} = 2,6 ;; 1,3^{10} = 13,8$$

**Ne anlıyoruz?** 0,9 ile 1,1 birbirine çok yakın, sonuçları zıt. O yüzden küçük önlemler bile işe yarayabilir: çoğalmayı birin altına itmek yeter. Anthropic'in raporu da savunmayı aynı sayıyla kuruyor. (Bu sayılar benim örneğim, ölçüm değil. Çizilen de ortalama: tek bir kopya, ortalama büyürken bile şanssızlıkla sönebilir.)

### Bizi ne koruyor?

Pastaneye dönelim. Kaçak şubeyi durduran şey tarifin gizli olması değil yalnızca: kira sözleşmesi, elektrik aboneliği, zabıta. Burada da öyle:

| Adım | Onu zorlaştıran |
|---|---|
| **Ulaşmak** | ağırlık dosyalarını sıkı korumak |
| **Bulmak** | bulut kiralarken kimlik doğrulamak |
| **Kurmak** | ajana yalnız gereken yetkiyi vermek |
| **Kalmak** | olağan dışı ekran kartı kullanımını ve büyük dosya aktarımını izlemek |
| **Tekrarlamak** | bu yeteneği her yeni modelde **yeniden ölçmek** |

**Gerçek bir örnek.** 2016'da güvenlik kameralarına yayılan Mirai adlı (yapay zekâsız) virüste bir internet şirketi, bulaşan müşterileri karantinaya alıp haber verdi. İki haftada **%92'si** temizlendi. Haber verilmeyenlerde bu %74'tü.

Hepsini aynı anda kusursuz yapmak gerekmiyor. İhtimaller çarpıldığı için, tek bir adımı çok zorlaştırmak bütün zinciri zayıflatır.

Başlıktaki sorunun cevabı: laboratuvarda, istenince ve kapı zayıfken **bazen.** Gerçek dünyada kendi başına yaptığını gösteren bir çalışma bulamadım. Tarif kolay, pastane hâlâ zor. Ama kirası düşüyor.

**Benzetmenin sınırı.** Gerçek pastanede her şube yeni bir ekip ister. Dijital kopya istemez, aynı anda birçok yere yayılmayı deneyebilir. Yani kilitler kalkarsa iş pastaneden çok daha hızlı büyür.

> Bugünkü sorun kaçan bir yapay zekâ değil, kapanan bir mesafe. Panik gerektirmez, ölçmeyi bırakmamayı gerektirir.

## Elinin altında dursun

### Bu konunun sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $P = p_1 · p_2 · … · p_n$ | bütün adımların birden tutma ihtimali ($p_2$: birinci tuttuysa ikincinin ihtimali) |
| $N = R^k$ | her kopya ortalama $R$ kopya açarsa, $k$ kuşak sonra beklenen kopya sayısı |

| Terim | Anlamı |
|---|---|
| **Ağırlıklar** (weights) | modelin eğitimde öğrendiği sayılar, dosyada durur |
| **Kendini kopyalamak** (self-replication) | çalışan ikinci bir kopya kurmak |
| **Dışarı sızdırmak** (exfiltration) | korunan bir dosyayı izinsiz dışarı çıkarmak |
| **Açık ağırlıklı model** (open-weight) | dosyasını herkesin indirebildiği model |
| **Reddetme** (refusal) | modelin "bunu yapmam" demesi |
| **Sıçrama** (hop) | bir makineden ötekine geçiş |

### Nereden okuyabilirim?

- **Palisade (Aralık 2026)**, [Investigating errors in Palisade's May paper on self-replication](https://palisaderesearch.org/blog/self-replication-known-issues). Ekibin kendi hatalarını tek tek anlattığı yazı.
- **Air ve arkadaşları, Palisade (Mayıs 2026)**, [Language Models Can Autonomously Hack and Self-Replicate](https://arxiv.org/abs/2605.06760). %81'in geldiği makale. Sınırlarını 7. bölümde kendileri yazıyor.
- **Zhou ve Freeman, Anthropic (Ekim 2026)**, [AI models may be capable of self-replicating without access to a datacenter](https://www.anthropic.com/research/self-replicating-ai). TV kutusu deneyi ve savunma önerileri.
- **Black ve arkadaşları, AISI (2025)**, [RepliBench](https://arxiv.org/abs/2504.18565). İşi parçalara ayırıp ölçen çalışma.
- **Pan ve arkadaşları, Fudan (2024 ve 2025)**, [ilk deney](https://arxiv.org/abs/2412.12140) ve [32 sistemli devamı](https://arxiv.org/abs/2503.17378).
- **Zhang ve arkadaşları (2025)**, [Dive into the Agent Matrix](https://arxiv.org/abs/2509.25302). İstenmeden kopyalamaya bakan çalışma.

Birini okuyacaksan **Palisade'in düzeltme yazısı**, çünkü bir araştırmanın kendi hatasını nasıl açıkça yazabileceğini gösteriyor.

### Kendim nerede denerim?

**İlgili dersler**

- **[Ajanlar ve Harness dersi](../yapay-zeka/index.html#ders=agent):** bir ajanın yetkilerini kim, nerede sınırlıyor?
- **[Değerlendirme dersi](../yapay-zeka/index.html#ders=ev):** bir başarı yüzdesine ne kadar güvenebilirsin?

**Kodla dene**

`acar` değerini 1,1'den 0,95'e indir. 10 kuşak sonra ne kalıyor?

```
adim = 0.8                    # her adımın başarı ihtimali
print("beş adım birden: %", round(100 * adim**5))

acar = 1.1                    # her kopyanın açtığı yeni kopya
for kusak in (1, 5, 10, 30):
    print(kusak, "kuşak sonra:", round(acar**kusak, 2), "kopya")
```

(Fudan, AISI, Palisade ve Şanghay makalelerinin özetlerini ve ilgili bölümlerini, Anthropic'in raporunun ana metnini okudum; hiçbirini baştan sona okumadım. Palisade'in düzeltme yazısını kendim açamadım: sayılarını Gemini'nin o sayfadan aktardığı birebir alıntılardan aldım. %80 ve kuşak örnekleri benim, %27,6 ve %2 gerçek ölçüm.)
