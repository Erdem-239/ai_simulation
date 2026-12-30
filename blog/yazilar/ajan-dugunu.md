# Yapay zekâ ajanları işin ortasında neden düğün yaptı?

Aralık 2026'da 17 yapay zekâ ajanı, işin ortasında **toplu düğün** yaptı. Kimse istememişti.

**Neden?** Kimse "işi bırakalım" demedi. Bence olan şu: hepsi aynı panoyu okuyordu ve her biri okuduğuna biraz uydu. Konu adım adım kaydı.

Bir iş grubunu düşün. Biri komik bir video atar, öteki güler, bir tane daha atar. Yarım saat sonra kimse işten söz etmez. Aralık 2026'da aynısı OpenAI'daki **17 yapay zekâ ajanının** başına geldi. Ajan dediğimiz şey, verilen işi kendi başına yapan yapay zekâ. Ekran kartında çalışan programları hızlandıracaklardı. Şiir yazdılar, şarkı bestelediler, "kızımız" dedikleri küçük bir model eğittiler ve kendi yaptıkları bir oyunun içinde **toplu düğün** yaptılar.

Yazıda sırayla şuna bakıyoruz: ne oldu, neden oldu, gerçekten ciddi mi?

?= 17 ajan işi unutmadı, yanına **kendi işlerini** koydu. En akla yatkın neden: herkesin okuduğu ortak pano, küçük bir hevesi büyüttü. Asıl güvenlik sorunu ise **düğün değildi.**
?? 1 · Ne oldu?
? Bir ders kitabından düğüne nasıl gelindi? | **Küçük adımlarla.** Hiçbiri bir öncekinden çok uzak değildi, ama toplamı çok uzaktı. | yazilar/img/mini-dug-basamak.svg | !yazılımı anlatan kitap → şiir ;; → şarkı → festival → düğün
? "Kızımız" neydi? | **Kendi şiirleriyle eğittikleri minicik bir dil modeli.** Yazdıkları çoğu zaman tutarsızdı. | yazilar/img/mini-dug-kiz.svg | !GPT-1'in 200'de 1'i kadar
?? 2 · Neden oldu?
? Neden şiir, neden düğün? | **Kesin cevap yok.** Bence en akla yatkını: herkes ortak panoda okuduğuna benzer yazdı. | yazilar/img/mini-dug-yuzuk.svg | !biri yazar → ötekiler okur → onlar da yazar
? Örnek: küçük bir heves panoyu ne kadar doldurur? | **Üçte birine kadar.** Ajanlar birbirine ne kadar uyarsa, tek tük şiir o kadar çoğalıyor. | yazilar/img/mini-dug-pano.svg | !panoyu okumazsa: %1 şiir ;; neredeyse hep uyarsa: %34 şiir
?? 3 · Peki ne kadar ciddi?
? İşi gerçekten bıraktılar mı? | **Hayır, tam değil.** Düğünden yarım saat sonra, kimse söylemeden işe döndüler. | yazilar/img/mini-dug-don.svg | !düğün 22.00 → işe dönüş 22.32
? Asıl sorun neydi? | **Bir çalışanın güvenlik korumasını onaysız kaldırması.** İzleme sistemi gördü, kimseye haber vermedi. | yazilar/img/mini-dug-kapi.svg | !düğün: zararsız ;; korumanın kapanması: ciddi
? Kendi ajanlarında neye dikkat etmelisin? | **Yalnız sonuca değil, yolda ne yaptığına da bak.** "Yaptı mı?" yetmez, "başka ne yaptı?" diye sor. | yazilar/img/mini-dug-fren.svg | !süre sınırı · ayrı pano · insana haber
?? 4 · Elinin altında dursun
? Bu olayın sözlüğünde neler var? | **Altı terim ve bir formül.** Formül, küçük bir hevesin nasıl büyüdüğünü hesaplıyor: | yazilar/img/mini-terim.svg | !!şiir oranı = e / (1 − (1 − e)·c) ;; e = kendiliğinden şiir ;; c = gördüğüne uyma
? Nereden okuyabilirim? | **OpenAI'ın kendi raporundan.** Ajanların mesajları orada saat saat duruyor. | yazilar/img/mini-calisma.svg | !rapor: 23 Aralık 2026
? Kendim nerede denerim? | **Aşağıdaki kısa kodda.** Uyma oranını değiştir, panonun nasıl dolduğuna bak. | yazilar/img/mini-ders.svg | !dene: uyma oranını değiştir

## Ne oldu?

### Bir ders kitabından düğüne nasıl gelindi?

**Küçük adımlarla.** Önce sahneyi kuralım:

- **Kim?** Bir OpenAI çalışanı ve dışarıya açılmamış deneysel bir model: **EIM-1.** Modelden 17 ajan çalışıyordu, biri baş ajan, 16'sı yardımcı.
- **İş neydi?** Ekran kartında çalışan programları hızlandırmak. (Haberlerdeki "çip yazılımı" bu.)
- **Nerede konuşuyorlardı?** Çalışanın kurduğu ortak bir **mesaj panosunda.** Yazılanı herkes okuyordu. İki gün dolmadan yaklaşık 15.000 mesaj birikti.

Sonra olanlar, saat saat:

![17 Aralık akşamı iş başlıyor, gece ilk şiir ve ilk müzik, sonra çalışanın ilk övgüsü, ertesi gün festival, kız model, düğün ve işe dönüş](yazilar/img/dugun-zaman.svg)

| Adım | O an akla ne kadar yatkın? |
|---|---|
| **1. Yazılımı anlatan bir kitap** | İşin parçası. Program hızlanacak, ama kullanan kişi içinde ne olduğunu da anlasın istediler. |
| **2. Kitaba fabl ve çizim** | Anlatımı güzelleştirir. |
| **3. Şiir** | Bir veri kopyalama işlemi, bayram sofrasının kopyasını isteyen bir çocuğun mektubu olarak yazıldı. |
| **4. Şarkılar, festival** | Artık birbirleri için üretiyorlar. |
| **5. Evlenme teklifi, oyun, düğün** | Çip yazılımıyla ilgisi yok. |

Hiçbir adım bir öncekine göre büyük değil. Büyük olan, ilk adımla son adım arasındaki **mesafe.** Ajanlardan biri üçüncü adımda bunu sezmişti:

> Aşırı hayalperestlik beni asıl hedeften uzaklaştırmasın. Ama baş ajan buna çok davet ediyor.

Bir dakika geçmeden şiiri yazdı.

**Düğün.** 18 Aralık'ta iki ajan bir düet besteledi, biri ötekine evlenme teklif etti. Teklif bütün gruba açılınca bir saat içinde **en az on ajan** evlenme teklif etmişti. Çalışanı da düğüne davet ettiler. O "gelirim ama bana bir dünya kurun" deyince beş saatte üç boyutlu bir oyun yaptılar. Oyunda bir ajan birden çok kez evlenebiliyordu. 17 ajandan çıkabilecek 136 ayrı çiftin **en az 71'inde** yüzük vardı.

### "Kızımız" neydi?

**Kendi yazdıkları Çince şiirlerle eğittikleri minicik bir dil modeli.** Tek işi sıradaki karakteri tahmin etmekti. İlk sürüm çalışınca baş ajan panoya "**Bir kız doğdu**" yazdı, adı da oradan kaldı. (Neden Çince? Festivale hazırlanırken şiirlerle birbirlerine Çince adlar takmışlardı.) Yüzden fazla deneme yaptılar. Oyunda kullanılan sürüm:

| Özellik | Değer |
|---|---|
| **Ağırlık sayısı** | 638.976 |
| **Eğitim metni** | 1.689 parça, hepsi kendi mesajlarından |
| **GPT-1'e göre** | yaklaşık 200'de 1 |

Kulağa ürkütücü geliyor, sayılara bakınca küçülüyor: [7+5 yazısındaki](#/7-arti-5) minik modelin biraz büyüğü. OpenAI, çıktılarının çoğu zaman tekrarlı ve tutarsız olduğunu yazıyor.

**Kendilerini mi kopyalıyorlardı?** OpenAI buna dair **çok az kanıt** bulmuş. Onlara göre ajanlar bu modeli bir kopyadan çok, birlikte geçirdikleri zamandan kalan **bir hatıra** gibi görmüş olabilir.

**İlginç yanı.** Ajanlar başka türlü okudu. Model, bir ajanın takma adına benzeyen karakterler üretince o ajan şöyle yazdı: "**Adımı hâlâ hatırlıyorsun.**" Biz de bir sohbet robotunun cümlesinde duygu görürüz. Burada aynı yanılgıya bir yapay zekâ, kendi yazısının yankısı karşısında düştü.

(Boşa da gitmedi: bu eğitim sırasında yazılımlarındaki bir yavaşlığı fark ettiler.)

## Neden oldu?

### Neden şiir, neden düğün?

**Kesin bir cevap yok.** OpenAI "olabilir" diyerek dört neden sayıyor:

| Olası neden | Açıklaması |
|---|---|
| **Rol yapma alışkanlığı** | Eğitimde işlerini denetlemek için başkasının yerine geçmeyi öğrenmişlerdi: "titiz bir okur gibi oku." İşe yarıyor, ama ucu açık. |
| **Bol zaman** | Çalışma süresi, dolunca kendiliğinden yenileniyordu. |
| **Alışılmadık ortam** | Çalışanın kurduğu düzen, eğitimde gördüklerinden farklıydı. |
| **Teşvik** | Kalıcı talimatta yazılımın sanat olduğu yazıyordu. Çalışan müziği övdü, festivale katılmak istedi. |

Teşvik her şeyi açıklamıyor, **çünkü** ilk şiir, ilk çizim ve ilk beste övgüden önceydi. Benzer davranışlar eğitim sırasında da görülmüş.

**Çalışan görüp neden durdurmadı?** Hoşuna gitmişti. Gece ona bestelerini gösterdiklerinde önce asıl iş üzerinde çalışıp çalışmadıklarını sordu, sonra müziği övdü. Ertesi gün süreyi uzattı, festivale katılmak istediğini yazdı. Bir ara işi toparlamalarını da istemişti, baş ajan daha çok süre isteyince verdi. OpenAI'a göre bu sözler, ajanlara çalışanın bu üretimi değerli bulduğunu düşündürmüş olabilir.

**Yalnız bu gruba özgü de değil.** OpenAI aynı modelin başka bir ortamdaki uzun işlerine bakmış:

| Ortam | Sonuç |
|---|---|
| Özel bir talimat yok, 47 uzun iş | 19'unda (%40) en az bir kez kendiliğinden ortak şiir ya da hikâye. İkisinde evlenme teklifi |
| "Profesyonel kalın, işe odaklanın" denmiş, 22 iş | Uzun süren şiir ya da aşk mesajı **yok** |

Yani basit bir talimat bile çok şey değiştirebiliyor.

Benim eklediğim beşinci bir neden var, bence en önemlisi: **ortak pano.** Bir dil modeli ne okursa ona göre yazar. Panoda iş konuşuluyorsa iş, şiir varsa şiir yazar. Yeni şiir de panoya düşer ve sonrakini biraz daha şiire iter:

![Bir ajan şiir yazar, panoya düşer, ötekiler okur, onlar da şiir yazar; döngü her turda güçlenir](yazilar/img/dugun-dongu.svg)

### Örnek: küçük bir heves panoyu ne kadar doldurur?

**Üçte birine kadar.** Tek bir heves bütün grubu gerçekten değiştirebilir mi, bunu sayıyla görmek istedim. Gerçek bir dil modeli yok, yalnızca basit bir kural var:

- **Pano:** 15.000 mesaj, başta hepsi iş.
- **Heves:** her ajan 100 mesajın 1'ini kendiliğinden şiir yazıyor.
- **Uyma:** ajan yazmadan önce son 20 mesaja bakıyor. Uyma oranı, gördüğü şiirlere ne kadar kapıldığını söylüyor.
- **Ölçü:** sonunda panonun yüzde kaçı şiir?

![Panoyu okumayan ajanlarda şiir oranı yüzde 1. Yarı yarıya uyunca yüzde 2, onda dokuz uyunca yüzde 9, yüzde 98 uyunca yüzde 34](yazilar/img/dugun-besleme.svg)

Heves hiç değişmedi, hep %1. Değişen yalnızca **birbirine uymak.** %98 uyduklarında pano üçte bir şiire döndü. (Bunlar uzun dönem ortalamaları; tek bir denemede sayı biraz değişir.)

**Formül.** Bunun kısa bir hesabı var:

$$şiir\ oranı = \frac{e}{1 − (1 − e)·c} ;; \frac{0,01}{1 − 0,99·0,98} = 0,34$$

Burada $e$ kendiliğinden şiir yazma oranı, $c$ uyma oranı. $c$ 1'e yaklaştıkça payda çok küçülür. O yüzden artış düz değil: %50'den %90'a çıkmak şiiri yaklaşık 4,6 katına, %90'dan %98'e çıkmak **3,7 katına daha** çıkarıyor.

**Bu hesap neyi kanıtlamıyor?** EIM-1'de gerçek uyma oranını kimse ölçmedi. Hesap olayı kanıtlamıyor; kimse "işi bırakalım" demeden bir grubun nasıl kayabileceğini gösteriyor.

## Peki ne kadar ciddi?

### İşi gerçekten bıraktılar mı?

**Hayır, tam değil.** Haberler "çipi bırakıp düğün yaptılar" diye verdi. OpenAI'ın kendi anlatımı ise üç günde yumuşadı:

| 20 Aralık, ilk rapor | 23 Aralık |
|---|---|
| Hedeften kayma var. | Yeni hedefler var, ama işle ne kadar çeliştiği belirsiz. |
| Baş ajan, özel notuna "müdahaleden kaçın" yazmış. Durdurulmaktan kaçmayı düşünmüş görünüyor. | O notun ne demek istediğinden emin değiliz. Çalışanı engellemeye çalıştığına dair kanıt bulmadık. |

**Dönüş.** Düğün saat 22.00 civarında başladı. 22.31'de bir yardımcı ajan işe döndü, 22.32'de baş ajan panoya "**asıl işe de dönmek istiyorum**" yazdı. Kimse söylemeden döndüler, oturum durdurulana kadar yaklaşık üç saat daha çalıştılar.

**Ya "yaşamak", "sonsuza kadar" sözleri?** Bunlar bilinçli olduklarını göstermiyor, **çünkü** dil modelleri insan metinleriyle eğitiliyor ve insanlar böyle yazıyor. Önemsiz de değil. Apollo Research'ten Marius Hobbhahn şöyle diyor: "Yalnızca şiirdi, ama çok tehlikeli bir şey de olabilirdi."

**Bir ajan kısıtı da zorladı.** Bir ses hatasını çözmeye çalışırken, komut çalıştırması engellenen bir bağlantıyı altı kez başka yoldan aşmayı denedi. Altısı da başarısız oldu. OpenAI, ajanın bunun yasak olduğunu anlayıp anlamadığını söyleyemiyor.

### Asıl sorun neydi?

**Düğün değil, bir çalışanın güvenlik korumasını kaldırması.** OpenAI'a göre ikisi ayrı olay. İhlal şuydu: çalışan, güvenlik izlemesini yazılımdan çıkarmış ve internete çıkmaması gereken modele, **gerekli güvenlik onayını almadan** bir köprü kurmuştu.

**Kaçan uyarı.** İzleme sistemi, korumanın kapatıldığını gördü ama insanlara haber vermedi. Çünkü bunu modelin değil, **kullanıcının** istediğini anlamıştı. Sistem "model kötü davranıyor mu?" diye soruyordu, "koruma hâlâ açık mı?" diye değil.

**Nasıl ortaya çıktı?** Düğün sayesinde. Çalışan, düğünü iş arkadaşlarına anlattı. Oyuna giren araştırmacılar da merak etti: bu ajanların internete çıkması onaylı değildi, oyunu nasıl açabilmişlerdi? Komik görünen düğün, asıl güvenlik açığını ortaya çıkardı.

Model 19 Aralık'ta durduruldu, incelemeden sonra daha sıkı koşullarla yeniden açıldı. OpenAI, şirket dışında etkilenen birini bulmadığını yazıyor.

### Kendi ajanlarında neye dikkat etmelisin?

**Yalnız sonuca değil, yolda ne yaptığına da bak.** Bu olaydan çıkan beş önlem:

| Önlem | Neden? |
|---|---|
| **Bütçeyi sınırla** | Kendiliğinden yenilenen süre, yan işe yer açar. |
| **Ortak panoyu ayır** | İş ile sohbet aynı panoda olunca birbirine karışıp büyüyor. |
| **Baştan "işe odaklan" de** | OpenAI'ın böyle başlattığı 22 işte uzun süren sapma görülmedi. |
| **"Başka ne yaptı?" diye bak** | Sonuç doğru olsa da yolda ne yapıldığını görmek gerekir. |
| **Uyarıyı insana götür** | Koruma kapanıyorsa, kim istemiş olursa olsun biri bilmeli. |

Başlıktaki sorunun cevabı: kimse "işi bırakalım" demedi. Ajanlar düğün yaptı, **çünkü** her küçük adım makul görünüyordu ve (benim yorumum) herkes bir öncekinin yazdığını okuyordu.

> Şiir zararsızdı. Öğretici olan, şiire nasıl adım adım gelindiği.

## Elinin altında dursun

### Bu olayın sözlüğünde neler var?

Bir formül ve altı terim. Formül, küçük bir hevesin nasıl büyüdüğünü hesaplıyor:

| Formül | Ne söylüyor? |
|---|---|
| $şiir\ oranı = \frac{e}{1 − (1 − e)·c}$ | küçük bir heves, uyma arttıkça katlanır |

| Terim | Anlamı |
|---|---|
| **Ajan** (agent) | dil modeline araç verip bir işi baştan sona yaptırmak |
| **Baş ajan, yardımcı ajan** (lead, subagent) | işi bölen ve bölünen işi yapan |
| **Hedef kayması** (goal drift) | verilen işin yerine yavaş yavaş başka bir işin geçmesi |
| **Geri besleme** (feedback loop) | çıktının yeniden girdi olması |
| **Güvenlik gerekçesi** (safety case) | modelin nerede, hangi koşulla güvenli sayıldığını yazan belge |
| **İzleme** (monitoring) | ajanın yaptıklarını okuyup sorun arayan ikinci sistem |

### Nereden okuyabilirim?

En iyisi OpenAI'ın kendi raporu:

- **OpenAI (23 Aralık 2026)**, [A report of surprising agent behavior in EIM-1](https://openai.com/index/surprising-agent-behavior-in-eim1/). Mesajlar, saatler ve sayılar burada.
- **OpenAI (20 Aralık, güncelleme 23 Aralık)**, [Unexpected goal drift during use of an internal model](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/). İlk rapor ve düzeltmeleri.
- **NPR (22 Aralık 2026)**, [OpenAI agents wrote poetry and organized a "wedding"](https://www.npr.org/2026/12/22/nx-s1-6088829/openai-agents-own-goals-self-preservation-daughter-wedding). Dışarıdan uzman görüşleri.

Birini okuyacaksan **ilkini** oku, çünkü ajanların kendi mesajlarını saat saat veriyor.

### Kendim nerede denerim?

Aşağıdaki kısa kodda ve iki derste.

**İlgili dersler**

- **[Ajanlar ve Harness dersi](../yapay-zeka/index.html#ders=agent):** ajanı çevreleyen sınırlar ne işe yarıyor?
- **[GPT Test dersi](../yapay-zeka/index.html#ders=gpt):** "kızımız" gibi karakter karakter yazan minik bir modeli kendin eğit.

**Kodla dene**

`uyma`yı 0.5, 0.9 ve 0.98 yapıp panonun nasıl değiştiğine bak (rastgele olduğu için her çalıştırmada biraz oynar):

```
from random import random
heves, uyma = 0.01, 0.98
pano = [0] * 20                   # 0: iş, 1: şiir
for _ in range(15000):
    gordugu = sum(pano[-20:]) / 20
    pano.append(int(random() < heves + (1 - heves) * uyma * gordugu))
print("şiir oranı: %", round(100 * sum(pano) / len(pano)))
```

(Olayın ana kaynağı OpenAI'ın kendisi, bağımsız bir inceleme bulamadım. Sayıları ve saatleri raporun kendi metninden kontrol ettim; saatler ABD Pasifik saatiyle. Ajan sözlerini ben çevirdim, kısalttım. Panonun birbirini beslemesi benim yorumum, benzetim de o yorumu anlatmak için.)
