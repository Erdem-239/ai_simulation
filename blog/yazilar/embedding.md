# Embedding: dil modelleri kelimeleri neden bir haritaya koyuyor?

Bir dil modeli harf görmez, kelime de görmez. Gördüğü tek şey sayılar. O hâlde "çay" hangi sayı olmalı? Sıradan bir numara verirsen model çay ile kahvenin birbirine benzediğini bilemez. Bu yüzden her kelimeye bir numara değil, bir **haritada yer** veriliyor: benzer kelimeler yakın, ilgisizler uzak. Bu haritanın adı **embedding.** Bu yazıda haritayı kimin çizdiğine, ne kazandırdığına ve **tek bir yerin neden yetmediğine** bakıyoruz.

?= Embedding, her kelimeyi bir sayı listesine çeviren tablo. Benzer yerlerde geçen kelimeler **yakın** düşer, model de birinden öğrendiğini ötekine taşır.
?? 1 · Neden gerekti?
? Model "çay"ı nasıl okuyor? | Metin parçalara bölünür, her parçaya bir **numara**, numaraya da bir **satır** düşer. | yazilar/img/mini-emb-oku.svg | !"çay" → 3 → [0,8  −0,2]
? Numara vermek neden yetmedi? | Numara **akrabalık söylemez**: herkes herkese aynı uzaklıkta. | yazilar/img/mini-emb-numara.svg | !benzerlik(çay, kahve) = 0 ;; benzerlik(çay, tren) = 0
? Adres vermek neyi değiştirdi? | Artık **uzaklık** ölçülebiliyor, çünkü her kelime haritada bir nokta. | yazilar/img/mini-emb-adres.svg | !kosinüs: 1 aynı yön · 0 ilgisiz
?? 2 · Haritayı kim çiziyor?
? Örnek 1: iki kelime nasıl yaklaşıyor? | Aynı komşuyla görülünce ikisi de **aynı yöne** çekilir. | yazilar/img/mini-emb-cek.svg | !çay ~ kahve: −0,74 → 0,68
? Örnek 2: ağ grupları kendisi bulur mu? | Evet, 20 turda. Kimse "bunlar içecek" demedi. | yazilar/img/mini-emb-harita.svg | !aynı grup: 0 → 0,95 ;; farklı grup: 0 → −0,08
?? 3 · Ne kazandırıyor?
? Hiç görmediği cümleyi bilebilir mi? | Küçük haritada evet, **çünkü** kelimeler yer paylaşır. Büyükte ezberler. | yazilar/img/mini-emb-yeni.svg | !sayarak %0 ;; 2 sayılı harita %6 · 8 sayılı %0
? Yönlerin de anlamı var mı? | Çoğu zaman. Ama ünlü örnekte küçük bir **hile** var. | yazilar/img/mini-emb-yon.svg | !kral − erkek + kadın ≈ kraliçe
? Tek adres neden yetmiyor? | "Yüz" hem sayı hem surat. Harita ona **ortada** bir yer veriyor. | yazilar/img/mini-emb-yuz.svg | !sayılara 0,75 · organlara 0,70
? Bugünkü modellerde nerede duruyor? | En girişte. Sonrasını **attention** düzeltiyor. | yazilar/img/mini-emb-bugun.svg | !Transformer 512 · GPT-2 768 ;; GPT-3 12.288
?? 4 · Elinin altında dursun
? Haritayı okumak için hangi terimler yeter? | En önemlisi kosinüs, **çünkü** yakınlığı o ölçüyor. | yazilar/img/mini-terim.svg | !!x = E[numara] ;; kosinüs = a·b / (a'nın boyu · b'nin boyu)
? Haritayı kimler çizdi? | Birini okuyacaksan **Mikolov 2013.** | yazilar/img/mini-calisma.svg | !Bengio 2003 → word2vec → ELMo
? Haritanın kuruluşunu nerede izlerim? | Noktaların gruplara ayrıldığı simülasyonda ve derste. | yazilar/img/mini-ders.svg | !dene: 5 tur, 5 tur, 5 tur…

## Neden gerekti?

### Model "çay"ı nasıl okuyor?

**Tanım.** Embedding (gömme), bir kelimeyi sayı listesine çeviren **tablo.** Her kelimenin tabloda bir satırı var, o satır da kelimenin haritadaki yeri. Model metni üç adımda sayıya çeviriyor:

![doktor çay içti cümlesi parçalara ayrılıyor, her parçaya numara veriliyor, numara tablodaki satırı seçiyor](yazilar/img/emb-oku.svg)

1. **Böl.** Metin parçalara ayrılır. Parça her zaman tam kelime değildir: uzun ya da nadir kelimeler bölünür, çünkü bütün kelimeleri tek tek tutmaya liste yetmez. Bu işin adı tokenization. Biz bu yazıda kolaylık olsun diye her kelimeyi bir parça sayıyoruz.
2. **Numara ver.** Her parçanın listede bir sırası var.
3. **Satırı oku.** Numara tablodaki satırı seçer. Modelin geri kalanı yalnızca bu satırı görür.

**Formül.** Okuma tek satırlık:

$$x = E[numara]$$

Burada $E$ tablo: satır sayısı kelime sayısı, sütun sayısı her kelimeye verilen sayı adedi. İçindeki sayılar başta **rastgele.** Yazının geri kalanı şu sorunun cevabı: o sayılar nasıl anlam kazanıyor?

### Numara vermek neden yetmedi?

**Deneme.** Tabloyu atıp numaranın kendisini versek? çay = 3, kahve = 900, tren = 4. Model için çay trene çok yakın, kahveye çok uzak olurdu. Oysa numaraları biz rastgele dağıttık.

Bunu önlemek için eskiden **one-hot** kullanılırdı: kelime sayısı kadar uzun bir liste, yalnız kelimenin sırasında 1, gerisi 0. Sahte yakınlık kalktı, ama **gerçek yakınlık da:**

![One-hot'ta çay, kahve ve tren birbirine aynı uzaklıkta. Embedding'de çay ile kahve yan yana, tren uzakta](yazilar/img/emb-onehot.svg)

|  | One-hot | Embedding |
|---|---|---|
| **çay ile kahve** | benzerlik 0 | yakın |
| **çay ile tren** | benzerlik 0 | uzak |
| **Listenin boyu** | kelime sayısı kadar, on binlerce | birkaç yüz ya da birkaç bin |

Bunun bedeli büyük. "Sabah çay içti" cümlesinden öğrenilen hiçbir şey "sabah kahve içti"ye yaramaz, çünkü model için ikisi iki yabancı. Her kelimeyi **sıfırdan** öğrenmesi gerekir.

### Adres vermek neyi değiştirdi?

Kelimeye birkaç sayı verince o sayılar koordinat gibi okunabiliyor. İki sayı verirsen kâğıt üstünde bir nokta, 768 sayı verirsen gözümüzde canlandıramadığımız ama hesabı aynı olan bir uzayda bir nokta.

**Formül.** Yakınlık çoğunlukla **kosinüs** ile ölçülür, yani iki okun arasındaki açıyla:

$$kosinüs(a, b) = \frac{a·b}{boy_a·boy_b}$$

Burada $a·b$ sayıları karşılıklı çarpıp toplamak, $boy_a$ okun uzunluğu. Sonuç **1** ise aynı yöne bakıyorlar, **0** ise ilgisizler, **−1** ise ters yöndeler. Boya bölüyoruz, çünkü sık geçen kelimenin oku uzun olabilir; bizi ilgilendiren **yönü.**

## Haritayı kim çiziyor?

### Örnek 1: iki kelime nasıl yaklaşıyor?

**Fikir.** Dilbilimci J. R. Firth 1957'de şöyle yazmıştı: bir kelimeyi yanında gezdiği kelimelerden tanırsın. "Bir bardak ___ içti" boşluğuna çay da girer, kahve de; tren girmez. Demek ki aynı boşluğa giren kelimeler birbirine benziyor.

**Görev.** Üç kelimeye rastgele ikişer sayı verelim. Metinde hem "çay içti" hem "kahve içti" geçiyor:

| Kelime | Başta |
|---|---|
| çay | (0,8  −0,2) |
| kahve | (−0,4  0,6) |
| içti | (0,5  0,9) |

Çay ile kahvenin kosinüsü **−0,74**, neredeyse ters yöndeler.

**Kural.** Yan yana görülen iki kelimenin puanı ($a·b$) yükselsin. Yükseltmenin yolu, kelimeyi komşusuna doğru biraz itmek:

$$yeni = eski + 0,5·(1 − p)·komşu ;; p = σ(eski·komşu)$$

Burada $p$, modelin bu ikiliye verdiği "yan yana gelir" ihtimali. İhtimal zaten yüksekse itme küçük kalır, çünkü düzeltilecek bir şey yoktur. İlk tur:

```
çay     puan = 0,8·0,5 − 0,2·0,9  =  0,22    p = 0,555
        yeni = (0,8  −0,2) + 0,5·0,445·(0,5  0,9)  =  (0,91  0,00)

kahve   puan = −0,4·0,5 + 0,6·0,9 =  0,34    p = 0,584
        yeni = (−0,4  0,6) + 0,5·0,416·(0,5  0,9)  =  (−0,30  0,79)
```

![Çay ve kahve okları "içti" okuna doğru adım adım dönüyor, on turda birbirine yaklaşıyor](yazilar/img/emb-cek.svg)

| Tur | çay ile kahvenin kosinüsü |
|---|---|
| 0 | −0,74 |
| 1 | −0,35 |
| 5 | 0,43 |
| 10 | **0,68** |

Dikkat: kimse "çay kahveye benzer" demedi. İkisi yan yana bile gelmedi. **Aynı komşuya** çekildikleri için yolda buluştular.

Yalnız çekersek bir sorun çıkar: herkes aynı yere toplanır. Bu yüzden birlikte görülmeyen kelimeler de birbirinden **itilir.** Harita bu çekme ve itmenin dengesi.

### Örnek 2: ağ grupları kendisi bulur mu?

**Görev.** Şimdi elle değil, gerçekten eğitelim. 140 kısa cümle kurdum: "doktor kahve içti", "tren yola çıktı", "beş lira ödedi", "el sabunla yıkandı" gibi. Toplam 36 farklı kelime. Ağa gruplardan hiç söz etmedim; tek işi, bir kelimeye bakıp **aynı cümledeki öteki kelimeleri** tahmin etmek.

![Aynı gruptaki kelimelerin benzerliği 20 turda 0'dan 0,95'e çıkıyor, farklı gruptakilerinki sıfırın biraz altında kalıyor](yazilar/img/emb-ogren.svg)

Başta gruplar yok, benzerlik ortalaması 0. **20 turda** aynı gruptakiler 0,95'e çıkıyor, farklı gruptakiler −0,08'de kalıyor (kelime başına 4 sayı, 5 başlangıcın ortalaması). Kelime başına iki sayı verip kâğıda dökünce harita gözle görülüyor:

![Eğitilmiş haritada içecekler, taşıtlar, sayılar ve organlar ayrı köşelerde, meslekler ortada toplanmış](yazilar/img/emb-harita.svg)

Grupların adını ben yazdım, ağ bilmiyor. Onun bildiği tek şey, çay ile kahvenin aynı cümlelere girdiği.

> Embedding'e anlamı kimse yazmıyor. Anlam dediğimiz şey, kelimenin kimlerle gezdiğinden kalan iz.

## Ne kazandırıyor?

### Hiç görmediği cümleyi bilebilir mi?

**Deney.** Asıl kazanç burada. Cümleleri kurarken üç ikiliyi bilerek **sakladım:** "şoför çay içti", "doktor ayran içti", "öğretmen süt içti" hiç geçmiyor. Sonra sordum: cümlede "şoför" varsa, yanındaki öteki kelimenin "çay" olma ihtimali kaç? Ağ bu soruya bütün kelimeler arasında pay dağıtarak cevap veriyor, ben de "çay"a düşen paya baktım.

Yalnızca sayan bir model için cevap belli: hiç görmedim, **%0.** Haritalı ağ ise kelime başına kaç sayı verdiğime göre değişti:

![Sayan model yüzde 0. Kelime başına 2 sayı yüzde 6,2, 3 sayı 8,8, 4 sayı 2,8, 6 ve üstü sayı 0. Gerçekten görülen içecekler yüzde 12,5](yazilar/img/emb-genel.svg)

- **Küçük haritada** ağ görmediği ikiliye %6,2 ile %8,8 verdi. Gördüğü içeceklerin payı %12,5 idi, yani cevabı makul buldu. Neden? Şoför, doktor ve aşçı haritada aynı yerde duruyor. Doktorla aşçının çay içtiğini görmek şoföre de geçiyor.
- **Büyük haritada** %0'a düştü. Bunu beklemiyordum. Yer bol olunca ağ her kelimeye kendi köşesini veriyor ve cümleleri **ezberliyor.**

Yani akrabalık bedava gelmiyor: kelimeler **yer paylaşmak zorunda kalınca** ortaya çıkıyor. Gerçek modellerde kelime başına yüzlerce sayı var, ama kelime de metin de milyonlarca kat fazla; orada da herkese özel köşe düşmüyor.

### Yönlerin de anlamı var mı?

2013'te word2vec makaleleriyle ünlenen bir hesap var:

$$kral − erkek + kadın ≈ kraliçe$$

Yani "erkekten kadına giden yön" haritanın her yerinde aynı. **Denedim.** Sekiz kelimelik küçük bir metin kurdum: "kral tahtta oturdu", "kraliçe elbise dikti", "erkek sakal bıraktı", "kadın işe gitti" gibi. Haritayı 20 farklı başlangıçtan çizdirdim (kelime başına 8 sayı). Her haritada kral'ın yerinden erkek'i çıkarıp kadın'ı ekledim ve vardığım noktaya **en yakın kelimeye** baktım. Sonuç 20 denemenin 9'unda **kraliçe**, 11'inde **prenses** çıktı. Yön her seferinde doğru: saraylı ve kadın. İkisini ayıramadı, çünkü benim cümlelerimde kraliçe ile prenses hep aynı yerlerde geçiyordu.

**Hile nerede?** Büyük haritalarda bu hesabın ham cevabı çoğu zaman kraliçe değil, **"kral"ın kendisi** oluyor. Gösterilerde soruda geçen üç kelime cevaptan elenir. Yön fikri gerçek, ama anlatıldığı kadar kusursuz değil.

Aynı mekanizmanın kötü yanı da var: harita metindeki **önyargıyı** da öğreniyor. 2016'da bir çalışma, haberlerle eğitilen bir haritada mesleklerin kadın ve erkek yönüne kaydığını gösterdi. Makalenin adı zaten soruyu soruyor: erkek programcıysa, kadın ev hanımı mı?

### Tek adres neden yetmiyor?

**Deney.** Türkçede "yüz" hem sayı hem surat. Örnek 2'deki metne ikisini de koymuştum: "yüz lira ödedi" ve "yüz sabunla yıkandı". Tabloda tek satır olduğu için **tek bir yeri** olmak zorunda. Eğitim bitince iki şeye baktım: "yüz" sayılara (iki, beş, on) ne kadar benziyor, organlara (el, kulak, burun) ne kadar? Nereye düştü?

![Yüz kelimesi sayılara 0,75, organlara 0,70 benziyor. İki kelimesi ise organlara yalnız 0,11 benziyor](yazilar/img/emb-yuz.svg)

|  | sayılara benzerlik | organlara benzerlik |
|---|---|---|
| **iki** | 1,00 | 0,11 |
| **el** | 0,14 | 1,00 |
| **yüz** | 0,75 | 0,70 |

Tam **ortaya.** Ne sayı ne surat, ikisinin ortalaması. İnsan "yüz lira" dendiğinde suratı aklına getirmez, çünkü yanındaki kelimeye bakar. Embedding tablosu ise yanına bakamaz: "yüz" hangi cümlede geçerse geçsin aynı satır okunur.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Birinden öğrendiğini benzerine taşır | Bir kelimeye tek yer verir, iki anlam karışır |
| On binlerce sütun yerine birkaç yüz sayı | Kelimenin cümledeki yerini söylemez |
| Yalnız metinden kurulur, etiket istemez | Metindeki önyargıyı da öğrenir |

### Bugünkü modellerde nerede duruyor?

![One-hot, 2003 Bengio, 2013 word2vec, 2017 Transformer. Aralarında her birinin çözdüğü dert yazıyor](yazilar/img/emb-zincir.svg)

Önceleri harita ayrı eğitilir, hazır olarak modele takılırdı. Bugün tablo **modelin ilk katmanı** ve onunla birlikte eğitiliyor. "Attention Is All You Need" makalesinin 3.4 bölümü tam bu: her parça **512** sayıya çevriliyor.

| Model | Kelime başına sayı | Listedeki parça |
|---|---|---|
| Transformer (2017) | 512 | yaklaşık 37.000 |
| GPT-2, küçük (2019) | 768 | 50.257 |
| GPT-3, en büyüğü (2020) | 12.288 | 50.257 |

GPT-2'nin küçük sürümünde bu tablo tek başına 50.257 · 768 ≈ **38,6 milyon** sayı. Modelin 124 milyon ağırlığının neredeyse üçte biri, daha hiçbir hesap yapılmadan.

**Aynı tablo çıkışta da var.** Model cevabı seçerken elindeki oku bütün satırlarla çarpar, en çok uyanı öne çıkarır. Makale girişteki ve çıkıştaki tabloyu **ortak** kullanıyor, böylece milyonlarca ağırlıktan tasarruf ediyor.

**Kalan iki dert** serinin ilerideki yazılarını doğuruyor:

- **"Yüz" hangi yüz?** Bunu yandaki kelimelere bakan [attention](#/attention) çözüyor: "lira"yı görünce yüz'ün satırını sayılara doğru kaydırıyor. Tablo kelimenin **başlangıç** yeri, attention onu cümleye göre taşıyor.
- **Kelime kaçıncı sırada?** Tablo bunu da söylemiyor. Makale her satıra ayrıca konum bilgisi ekledi; bugünkü yolu [RoPE yazısında](#/dikkatte-konum).

Başlıktaki sorunun cevabı: dil modelleri kelimeleri haritaya koyuyor, **çünkü** numara yalnız "hangi kelime?" sorusunu cevaplar, harita ise "**neye benziyor?**" sorusunu da. Model böylece her kelimeyi sıfırdan öğrenmekten kurtuluyor.

## Elinin altında dursun

### Haritayı okumak için hangi terimler yeter?

| Formül | Ne söylüyor? |
|---|---|
| $x = E[numara]$ | tablodan satır oku |
| $kosinüs = \frac{a·b}{boy_a·boy_b}$ | iki kelime ne kadar aynı yönde? |
| $p = σ(a·b)$ | bu ikisi yan yana gelir mi? |
| $yeni = eski + adım·(1 − p)·komşu$ | görülen ikiliyi yaklaştır |

| Terim | Anlamı |
|---|---|
| **Token** | metnin bölündüğü parça; kelime ya da kelimenin bir kısmı |
| **Vocabulary** (sözlük) | modelin tanıdığı bütün parçaların listesi |
| **One-hot** | tek 1, gerisi 0 olan liste; akrabalık taşımaz |
| **Embedding** (gömme) | kelimenin sayı listesi, haritadaki yeri |
| **Boyut** (dimension) | kelime başına kaç sayı verildiği |
| **word2vec, GloVe** | haritayı ayrıca eğiten iki ünlü yöntem |
| **Negative sampling** | birlikte görülmeyenlerden birkaçını seçip itmek |
| **Weight tying** | giriş ve çıkış tablosunu ortak kullanmak |
| **Bağlamsal embedding** | kelimenin cümleye göre değişen hâli; attention'dan sonra çıkan |

### Haritayı kimler çizdi?

- **Bengio ve arkadaşları (2003)**, "A Neural Probabilistic Language Model". Kelimelerin sayılarını dil modeliyle birlikte öğrendi; bugünkü düzenin atası.
- **Mikolov ve arkadaşları (2013)**, [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781). word2vec: haritayı çok büyük metinlerde kurulabilecek kadar ucuzlattı.
- **Mikolov ve arkadaşları (2013)**, [Distributed Representations of Words and Phrases and their Compositionality](https://arxiv.org/abs/1310.4546). Negative sampling'i getirdi.
- **Linzen (2016)**, [Issues in evaluating semantic spaces using word analogies](https://arxiv.org/abs/1606.07736). "kral − erkek + kadın" hesabındaki hileyi inceledi.
- **Bolukbasi ve arkadaşları (2016)**, [Man is to Computer Programmer as Woman is to Homemaker?](https://arxiv.org/abs/1607.06520). Haritadaki önyargıyı ölçtü.
- **Press, Wolf (2016)**, [Using the Output Embedding to Improve Language Models](https://arxiv.org/abs/1608.05859). Giriş ve çıkış tablosunu birleştirdi; Transformer makalesi bunu kullanıyor.
- **Peters ve arkadaşları (2018)**, [Deep contextualized word representations](https://arxiv.org/abs/1802.05365) (ELMo). Aynı kelimeye cümleye göre değişen yer verdi.

Birini okuyacaksan **Mikolov 2013'ün ilki**, çünkü kısa ve haritadaki yönleri herkese o tanıttı.

### Haritanın kuruluşunu nerede izlerim?

{{iframe ../blog/sim/index.html#harita 560}}

"5 tur" düğmesine birkaç kez bas: rastgele saçılmış kelimeler gruplara ayrılıyor. Renkleri ben koydum, ağ onları bilmiyor. "Baştan" deyince kelimeler başka yerlerden başlıyor; harita her seferinde başka duruyor, ama **komşular** aynı kalıyor.

**İlgili dersler**

- **[Embedding dersi](../yapay-zeka/index.html#ders=embedding):** kedi, köpek, kral ve elma ile word2vec'i adım adım eğit, one-hot tablosuyla karşılaştır.
- **[Self-Attention dersi](../yapay-zeka/index.html#ders=attention):** satır okunduktan sonra kelimelerin birbirine nasıl baktığını gör.

**Kodla dene**

Örnek 1'i çalıştır. Sonra kahvenin komşusunu "içti" yerine başka bir ok yapıp kosinüsün nereye gittiğine bak:

```
import numpy as np
cay, kahve = np.array([.8, -.2]), np.array([-.4, .6])
icti = np.array([.5, .9])
p = lambda a, b: 1 / (1 + np.exp(-a @ b))
cos = lambda a, b: a @ b / np.linalg.norm(a) / np.linalg.norm(b)
for tur in range(11):
    print(tur, round(cos(cay, kahve), 2))
    cay = cay + .5 * (1 - p(cay, icti)) * icti
    kahve = kahve + .5 * (1 - p(kahve, icti)) * icti
```

(Deneylerdeki metin elle kurulmuş, küçük ve düzenli; gerçek dilde gruplar bu kadar temiz ayrılmaz. Görülmemiş ikili deneyi 1.500 tur, beş başlangıcın ortalaması. Makalelerin özetlerine ve Transformer makalesinin ilgili bölümlerine baktım, hepsini baştan sona okumadım.)
