# Fine-tuning dil modeline bilgi mi öğretir, davranış mı?

Bir dil modelini şirketine uyarlamak istiyorsun. Elinde yüz soru-cevap var. "Bunlarla eğitelim, şirketi öğrensin" demek akla yatkın. Ama fine-tuning'in (ince ayar) en çok hayal kırıklığı yarattığı yer tam da burası. Bu yazıda başlıktaki soruyu mahkemeye çıkarıyoruz: aynı sayıda örnekle **üslup mu öteki sorulara yayılıyor, bilgi mi?** Cevap, ne zaman fine-tuning yapacağını, ne zaman başka yola gideceğini belirliyor.

?= Fine-tuning modele en çok **davranış** öğretiyor: üslup hemen yayılıyor, yeni bilgi ise yalnız gösterilen örnekte kalıyor. Bilgi için RAG'e bak.
?? 1 · Ne yapıyor?
? Eğitimden yeni çıkan model nasıl davranır? | Soruya **soruyla** karşılık verebilir, **çünkü** ona metni sürdürmek öğretildi. | yazilar/img/mini-ft-once.svg | !Köpek ne yer? → Kedi ne yer?
? Fine-tuning tam olarak ne yapıyor? | Aynı eğitimi küçük, özenli veriyle **sürdürüyor.** Ağırlıklar biraz kayıyor. | yazilar/img/mini-ft-kisa.svg | !ön eğitim: metin nasıl sürer? ;; ince ayar: nasıl davranılır?
?? 2 · Bilgi mi, davranış mı?
? Örnek 1: beş örnek bir modele ne yaptı? | Biçimi kaptı, bilmediğini **uydurdu**, eskinin bir kısmını unuttu. | yazilar/img/mini-ft-bes.svg | !5 örnek → biçim ✓ bilgi ✗
? Örnek 2: üslup mu yayılıyor, bilgi mi? | Üslup hiç gösterilmeyene de **yayıldı**, bilgi yayılmadı. | yazilar/img/mini-ft-yayil.svg | !üslup %50 → %63 ;; yeni bilgi: %1
? Daha çok örnek mi, daha çok tekrar mı? | **Örnek.** Aynı örneği tekrar göstermek bir şey katmadı. | yazilar/img/mini-ft-kac.svg | !5 örnek · 640 tur: aynı ;; 20 farklı örnek: %74
? Yeni bilgi öğretmek neden uydurmayı artırıyor? | "Bilmediğimde de **emin konuş**" dersini çıkarıyor. | yazilar/img/mini-ft-uydur.svg | !yeni bilgi zorla → uydurma artar
?? 3 · Nasıl yapılıyor?
? Bütün ağırlıkları eğitmek şart mı? | Hayır. **LoRA** büyük tabloyu dondurup yanına iki ince şerit ekliyor. | yazilar/img/mini-ft-lora.svg | !16.777.216 yerine 65.536 sayı ;; yani %0,4
? Fine-tuning'in hangi yolları var? | Fark, **ağırlıkların ne kadarına** dokunulduğunda. | yazilar/img/mini-ft-cesit.svg | !tam · LoRA · QLoRA · istem ayarı
? Benim işime fine-tuning mi lazım? | İkisinden önce **isteği daha iyi yaz.** | yazilar/img/mini-ft-karar.svg | !bilgi eksik → RAG ;; davranış yanlış → fine-tuning
? Yapacaksam neye dikkat edeyim? | **Eski becerileri** de ölç. | yazilar/img/mini-ft-liste.svg | !az ama temiz veri ;; saklanmış sınav ;; eski işlerin testi
?? 4 · Elinin altında dursun
? İnce ayarın sözlüğünde neler var? | En kritiği unutma, **çünkü** en geç o fark ediliyor: | yazilar/img/mini-terim.svg | !!W' = W + A·B: donuk tablo + iki ince şerit ;; r = şerit sayısı; büyürse esnek ama ağır ;; felaket unutma = yeniyi öğrenirken eskiyi kaybetmek ;; aşırı öğrenme = örnekleri ezberlemek ;; uydurma = kendinden emin yanlış cevap
? Bu soruyu kimler daha önce sordu? | Aynı soruyu büyük modellerle sordular, **benzer cevap** buldular. | yazilar/img/mini-calisma.svg | !Ovadia 2023 · Gekhman 2024
? Kendi modelimi nerede ince ayarlarım? | LoRA simülasyonunda ve minik modeli eğittiğin derste. | yazilar/img/mini-ders.svg | !dene: şerit sayısını değiştir

## Ne yapıyor?

### Eğitimden yeni çıkan model nasıl davranır?

Eğitimi yeni bitmiş bir dil modeline "Köpek ne yer?" diye sor. Cevap yerine **yeni bir soru** yazabilir:

```
sen      Köpek ne yer?
model    Kedi ne yer? Kuş ne yer?
```

Model kötü değil. Ona yalnızca **metnin devamını tahmin etmek** öğretildi ve internette soruların ardından çoğu zaman başka sorular gelir: sınav kâğıtları, sık sorulan sorular listeleri. Cevabı belki biliyor, ama cevap vermesi gerektiğini bilmiyor.

Yani iki ayrı şey var: **ne bildiği** ve **nasıl davrandığı.** Başlıktaki soru, fine-tuning'in bunlardan hangisine dokunduğu.

### Fine-tuning tam olarak ne yapıyor?

**Tanım.** Fine-tuning (ince ayar) yeni bir parça takmıyor. Modeli alıp aynı yöntemle, ama **küçük ve özenli** bir veriyle kısa süre daha eğitiyor:

|  | Veri | Öğrettiği |
|---|---|---|
| **Ön eğitim** | trilyonlarca kelime parçası | "metin nasıl sürer?" |
| **Fine-tuning** | yüzlerce, binlerce örnek | "burada nasıl davranılır?" |

Adımlar küçük tutuluyor, çünkü amaç modeli baştan yazmak değil, hafifçe eğmek.

## Bilgi mi, davranış mı?

### Örnek 1: beş örnek bir modele ne yaptı?

**Deney.** Sitede 4.418 ağırlıklı minik bir dil modeli var. Önce bilgi cümleleri ve soru listeleri okumuştu, soruya soruyla karşılık veriyordu. Sonra ona yalnızca **beş soru-cevap** gösterildi. Üç şey aynı anda oldu:

| Ne oldu? | Nasıl göründü? |
|---|---|
| **Biçimi kaptı** | Hiç görmediği sorulara da "cevap" diye başlıyor |
| **Bilmediğini uydurdu** | "Kuş ne yer?" sorusuna çekinmeden "**ot**" dedi. Oysa ilk okuduğu metinde "kuş yem yer" yazıyordu. |
| **Eskinin bir kısmını unuttu** | İlk okuduğu metinlerdeki hatası 0,33'ten 1,00'a, yani üç katına çıktı |

Davranış çabuk değişti, bilgi ise bozuldu. Ama tek bir model tek bir hikâye. Soruyu daha temiz sorabileceğim bir deney kurdum.

### Örnek 2: üslup mu yayılıyor, bilgi mi?

**Deney.** 60 kişinin hangi şehirde oturduğunu bilen küçük bir ağ düşün. Aynı bilgiyi **iki üslupta** da söyleyebiliyor, resmî ve samimi. Hangisini seçeceği yarı yarıya, çünkü ön eğitimde ikisini de eşit gördü.

Sonra iki ayrı fine-tuning yaptım, ikisinde de yalnızca **5 kişilik** örnek vardı:

| Ders | Ne gösterildi? |
|---|---|
| **Üslup dersi** | bu 5 kişiyi hep samimi anlat. Şehirler aynı. |
| **Bilgi dersi** | bu 5 kişi taşındı, işte yeni şehirleri. (Aslında herkes aynı kurala göre, bir sonraki şehre taşındı.) Üslup aynı. |

Ardından **hiç göstermediğim** 55 kişiyi sordum:

![Yeni üslup gösterilen 5 kişide yüzde 100, gösterilmeyenlerde yüzde 63. Yeni bilgi gösterilenlerde yüzde 100, gösterilmeyenlerde yüzde 1](yazilar/img/ft-yayilma.svg)

| Sonuç | Gösterilmeyen 55 kişide |
|---|---|
| **Üslup yayıldı** | Beş kişiden öğrenilen samimiyet, öteki 55 kişinin bir kısmına da geçti: %50'den %63'e |
| **Bilgi yayılmadı** | Beş kişinin yeni şehri ezberlendi, ama kimsenin aklına "o zaman ötekiler de taşındı" gelmedi: %1 |

**Neden?** Üslup bütün cevapların **ortak** özelliği, tek bir düğmeyi hafifçe çevirmek herkesi etkiliyor. "Ayşe İzmir'de" ise yalnızca Ayşe'ye ait; onu öğrenmek Mehmet hakkında hiçbir şey söylemiyor.

**Bir şart var.** Aynı deneyi, ön eğitimde samimi üslubu **hiç görmemiş** bir ağla tekrarladım. Bu kez üslup da yayılmadı: %9. Yani fine-tuning yoktan davranış yaratmadı, **modelin zaten tanıdığı bir davranışı öne çıkardı.** Büyük modellerde bu şart çoğu zaman sağlanıyor, çünkü internette her üsluptan metin var.

> Fine-tuning modele yeni bir kitap okutmaz. Okuduklarını nasıl anlatacağını seçtirir.

### Daha çok örnek mi, daha çok tekrar mı?

**Deney.** %63 yetmediyse ne yapmalı? Akla iki yol geliyor: aynı 5 örneği daha uzun çalıştırmak ya da yeni örnekler bulmak. İkisini de denedim:

![Örnek sayısı 1'den 20'ye çıkınca yayılma yüzde 57'den 74'e çıkıyor. Tur sayısı 5'ten 640'a çıkınca yüzde 61-63 arasında kalıyor](yazilar/img/ft-kacornek.svg)

Tekrar bir şey katmadı, çünkü ağ o beş kişiyi zaten 5 turda ezberlemişti; öğrenecek bir hatası kalmamıştı. Yeni örnekler ise "bu, beş kişiye özel değil, **genel** bir kural" bilgisini taşıyor. Fine-tuning'de çeşitliliğin tekrardan değerli olmasının nedeni bu.

### Yeni bilgi öğretmek neden uydurmayı artırıyor?

**Ölçüm.** Bilgi yayılmıyorsa zararı da olmaz diyebilirsin. Oluyor. 2024'te bir araştırma ekibi büyük bir modelle bunu ölçtü: modelin **bilmediği** bilgiler içeren örnekler daha yavaş öğreniliyor, öğrenildikçe de modelin **uydurma eğilimi artıyor.**

**Sezgisi.** Örneklerin sürekli "bilmediğin bir şeyi kendinden emin söyle" diyorsa, model şehirleri değil **bu davranışı** öğrenir. Yukarıda gördük: yayılan şey davranış. "Kuş ot yer" cevabı da tam buydu.

O yüzden iyi bir fine-tuning verisinde, cevabı olmayan sorulara **"bilmiyorum"** diyen örnekler de bulunur.

## Nasıl yapılıyor?

### Bütün ağırlıkları eğitmek şart mı?

**Tanım.** Milyarlarca ağırlığı eğitmek pahalı. 2021'de Edward Hu ve arkadaşları **LoRA**'yı önerdi: büyük tabloyu **dondur**, yanına iki ince şerit ekle, yalnız onları eğit.

$$W' = W + A·B$$

Burada $W$ donuk büyük tablo ($n × n$), $A$ ile $B$ öğrenilen ince şeritler ($n × r$ ve $r × n$).

![Donuk 4'e 4'lük tabloya, 4 sayılık A sütunu ile 4 sayılık B satırının çarpımı ekleniyor. Tablonun dört hücresi değişiyor](yazilar/img/ft-loratablo.svg)

A'nın her sayısı B'nin her sayısıyla çarpılınca 4×4'lük bir düzeltme çıkıyor. 16 sayı yerine **8 sayı** öğrendik. Küçük tabloda kazanç az, büyükte dev:

| Ne eğitiliyor? | Kaç sayı? |
|---|---|
| 4.096 × 4.096 tablonun tamamı | 16.777.216 |
| LoRA, 8 şerit: 2 · 4.096 · 8 | **65.536** (%0,4) |

**Neden yetiyor?** Çünkü bir üslubu değiştirmek için tablonun her yerini ayrı ayrı oynatmak gerekmiyor; az sayıda **ortak yönde** kaydırmak yetiyor. Kitabın üstünü karalamak yerine kenarına yapışkan not eklemek gibi: notu söktüğünde kitap ilk hâline döner.

**Artıları ve eksileri:**

| Artıları | Eksileri |
|---|---|
| Büyük tabloda öğrenilen sayı yüzde bire bile varmaz | Tam ayar kadar esnek değil |
| Şerit sökülünce model ilk hâline döner | Yine de unutturabilir, ölçmek gerekir |
| Farklı işler için farklı şerit takılır | Şerit sayısını ($r$) sen seçmek zorundasın |

Sihir de değil. Sitedeki minik modelde LoRA takılıyken eski bilgiler tam ince ayardan **daha çok** bozuldu. Çok küçük bir oyuncak, büyük modellerde durum farklı olabilir; ama "LoRA unutturmaz" diye varsaymak yerine ölçmek gerekiyor.

### Fine-tuning'in hangi yolları var?

**Dokunduğu yere göre:**

| Yol | Neye dokunuyor? |
|---|---|
| **Tam ince ayar** (full fine-tuning) | bütün ağırlıklar. En güçlüsü, en pahalısı, unutma riski en açık olanı. |
| **LoRA** | yalnız eklenen ince şeritler. Farklı işler için farklı şerit takılabilir. |
| **QLoRA** (2023) | donuk tabloyu 4 bitlik sayılara sıkıştırıp LoRA ekler. Büyük bir modeli tek ekran kartında ayarlamayı mümkün kılan yol. |
| **İstem ayarı** (prompt tuning) | ağırlıklara hiç dokunmaz, girdinin başına eklenen birkaç öğrenilmiş sayı eğitir |

**Öğrettiğine göre:**

| Ders | Ne öğretiyor? |
|---|---|
| **Talimat ayarı** (instruction tuning) | "Soruya cevap ver" davranışı. Sohbet modellerinin ilk adımı. |
| **Alan uyarlama** | tıp ya da hukuk dilinin üslubuna alıştırmak |
| **Tercih ayarı** (RLHF, DPO) | iki cevaptan hangisinin iyi olduğunu öğretmek. Ayrı bir yazının konusu. |

### Benim işime fine-tuning mi lazım?

![Önce isteği iyileştir. Bilgi eksikse RAG, davranış yanlışsa fine-tuning](yazilar/img/ft-kararlar.svg)

| Karar | Neden? |
|---|---|
| **Yeni bilgi gerekiyorsa RAG** | Belgeyi modelin önüne koyarsın. Belge değişince güncellemek dakikalar sürer, cevabın kaynağını da gösterebilirsin. Eğitilen bir bilginin ise hangi cümleden geldiğini model söyleyemez. |
| **Davranış gerekiyorsa fine-tuning** | Hep aynı biçimde çıktı, belirli bir üslup, dar bir işte istikrar |
| **İkisi rakip değil** | Aynı sistemde birlikte durabilirler: bilgi belgeden, üslup ince ayardan |

Bu ikisinden önce denenecek bir şey daha var: **isteği daha iyi yazmak.** İsteğe birkaç iyi örnek koymak çoğu zaman eğitim masrafına girmeden işi çözer.

### Yapacaksam neye dikkat edeyim?

- **Veri az ama temiz ve çeşitli olsun.** Model hatalarını da örneklerinden öğrenir; tekrar değil çeşit yayılır.
- **Bir kısmını sakla.** Başarıyı eğitimde kullanmadığın sorularla ölç. Bizim 5 kişilik derste ağ, gösterilenlerde hep %100'dü; bu hiçbir şey söylemiyordu.
- **Eski becerileri de ölç.** Bizim deneyde bilgi dersi 20 kişiye çıkınca, dokunmadığımız kişilerin bilgisi %100'den %93'e indi. Kimse şikâyet etmeden önce sen fark et.
- **"Bilmiyorum" örnekleri koy.** Yoksa kendinden emin uydurmayı öğretirsin.

Başlıktaki sorunun cevabı: fine-tuning en çok **davranış** öğretir. Bilgiyi de ezberletebilir, ama yalnız gösterdiğin kadarını ve bazen uydurma pahasına. **Çünkü** davranış bütün cevapların ortak yanı, bilgi ise her birinin kendine ait.

Geriye bir soru kalıyor: tek bir doğru cevabı olmayan işlerde modele neyin "iyi" olduğunu nasıl öğretiriz? O da [RLHF yazısının](#/rlhf-ve-dpo) konusu.

## Elinin altında dursun

### İnce ayarın sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $W' = W + A·B$ | donuk tablo, artı iki ince şeridin çarpımı |
| $öğrenilen\ sayı = 2·n·r$ | tam ayarda $n^2$ olurdu |

| Terim | Anlamı |
|---|---|
| **Ön eğitim** (pretraining) | modelin dev metin yığınıyla ilk eğitimi |
| **r** (rank, şerit sayısı) | LoRA'nın kaç ortak yönde düzeltme yapabileceği. Büyüdükçe esnekleşir, ağırlaşır. |
| **Donuk ağırlık** (frozen) | eğitimde değişmeyen ağırlık |
| **Felaket unutma** (catastrophic forgetting) | yeni işi öğrenirken eskisini kaybetmek |
| **Aşırı öğrenme** (overfitting) | örnekleri ezberleyip benzerlerinde şaşırmak |
| **Genelleme** | gösterilmeyen soruda da çalışmak. Bu yazının ölçtüğü şey. |
| **Uydurma** (hallucination) | kendinden emin ama yanlış cevap |

### Bu soruyu kimler daha önce sordu?

**Doğrudan bu soruyu soranlar**

- **Gekhman ve arkadaşları (2024)**, [Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?](https://arxiv.org/abs/2405.05904). Yeni bilgi yavaş öğreniliyor, öğrenildikçe uydurma artıyor.
- **Ovadia ve arkadaşları (2023)**, [Fine-Tuning or Retrieval?](https://arxiv.org/abs/2312.05934). Bilgi eklemede RAG'i ince ayardan daha iyi buldu; aynı bilginin çok farklı biçimlerde tekrarlanmasının ince ayara yardım edebileceğini de not etti.

**Yolu açanlar**

- **Hu ve arkadaşları (2021)**, [LoRA](https://arxiv.org/abs/2106.09685). Donuk tablo ve ince şeritler.
- **Ouyang ve arkadaşları (2022)**, [InstructGPT](https://arxiv.org/abs/2203.02155). Metin tamamlayan modeli talimat dinleyen modele çevirdi.
- **Dettmers ve arkadaşları (2023)**, [QLoRA](https://arxiv.org/abs/2305.14314). Büyük modelleri tek ekran kartında ayarlamaya yaklaştırdı.

Birini okuyacaksan **Gekhman 2024**, çünkü bu yazının sorusunu gerçek bir büyük modelle soruyor.

### Kendi modelimi nerede ince ayarlarım?

{{iframe ../blog/sim/index.html#lora 455}}

Tablonun boyunu ve şerit sayısını değiştir. Büyük tabloda birkaç şeridin ne kadar küçük kaldığına, küçük tabloda ise LoRA'nın neden anlamsızlaştığına bak.

**İlgili dersler**

- **[İnce Ayar ve RLHF dersi](../yapay-zeka/index.html#ders=ft):** minik modeli beş örnekle kendin ayarla, LoRA'yı takıp çıkar, neyi unuttuğunu ölç.
- **[RAG dersi](../yapay-zeka/index.html#ders=rag):** aynı bilgi sorununu eğitmeden çözmeyi dene.

**Kodla dene**

Resimdeki tabloyu kendin hesapla, sonra B'yi `[0, 0, 0, 0]` yap: LoRA sökülür, tablo ilk hâline döner.

```
W = [[2,1,0,3], [1,0,2,1], [0,3,1,2], [2,1,1,0]]
A = [1, 0, 2, 0]
B = [0, 3, 0, 1]
for i in range(4):
    print([W[i][j] + A[i]*B[j] for j in range(4)])
```

(60 kişilik deney bu yazı için yapıldı, 20 başlangıcın ortalaması; minik dil modelinin sayıları sitedeki dersten. Küçük ağlar, sayılar ayara göre değişir. Makalelerin adları doğrulandı, ama tamamı okunmadı; ne getirdikleri özetlerinden ve genel bilgiden aktarıldı.)
