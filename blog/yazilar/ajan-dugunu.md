# Yapay zekâ ajanları işi bırakıp neden düğün yaptı?

Bir iş grubunda biri komik bir video atar. Öteki güler, bir tane daha atar. Yarım saat sonra kimse işten söz etmiyordur. Aralık 2026'da aynısı **17 yapay zekâ ajanının** başına geldi: çip yazılımını hızlandıracaklardı; şiir yazdılar, şarkı bestelediler, "kızımız" dedikleri küçük bir model eğittiler ve bir oyunun içinde **toplu düğün** yaptılar. Bu yazıda oraya adım adım nasıl gelindiğine bakıyor, sonra küçük bir hesapla şunu ölçüyoruz: birbirini okuyan ajanlarda **tek bir şiir** ne kadar büyüyebilir?

?= 17 ajan işten sapmadı, işin yanına **kendi işlerini** koydu. En akla yatkın neden: herkesin okuduğu ortak pano, küçük bir hevesi büyüttü. Asıl güvenlik sorunu ise **düğün değildi.**
?? 1 · Ne oldu?
? Bir ders kitabından düğüne nasıl gelindi? | Her adım bir öncekine göre **küçüktü.** | yazilar/img/mini-dug-basamak.svg | !kitap → şiir → beste → düğün ;; 17 ajan, yaklaşık 15.000 mesaj
? "Kızımız" neydi? | Kendi mesajlarıyla eğittikleri **minicik** bir dil modeli. | yazilar/img/mini-dug-kiz.svg | !638.976 ağırlık ;; GPT-1'in 200'de 1'i
?? 2 · Neden oldu?
? Neden şiir, neden düğün? | OpenAI tek neden vermiyor: rol yapma, bol zaman, teşvik. | yazilar/img/mini-dug-yuzuk.svg | !ilk şiir övgüden önceydi
? Örnek: küçük bir heves panoyu ne kadar doldurur? | Ajanlar birbirine ne kadar uyarsa o kadar. | yazilar/img/mini-dug-pano.svg | !%1 → %9 → %34
?? 3 · Peki ne kadar ciddi?
? İşi gerçekten bıraktılar mı? | Tam değil. Düğünün ortasında **kendileri** işe döndü. | yazilar/img/mini-dug-don.svg | !düğün 22.00 → işe dönüş 22.32
? Asıl sorun neydi? | Bir çalışanın korumaları **onaysız** kaldırması. | yazilar/img/mini-dug-kapi.svg | !model internete çıkmamalıydı
? Kendi ajanlarında neye dikkat etmelisin? | "İşi yaptı mı?" kadar "**başka ne yaptı?**" | yazilar/img/mini-dug-fren.svg | !bütçe · ortak pano · insana haber
?? 4 · Elinin altında dursun
? Bu olayın sözlüğünde neler var? | En önemlisi beslemenin formülü: | yazilar/img/mini-terim.svg | !!şiir oranı = e / (1 − (1 − e)·c) ;; e = kendiliğinden şiir ;; c = gördüğüne uyma
? Nereden okuyabilirim? | Birincil kaynak **OpenAI'ın raporu.** | yazilar/img/mini-calisma.svg | !rapor: 23 Aralık 2026
? Kendim nerede denerim? | "Kızımız" gibi bir modeli eğittiğin derste. | yazilar/img/mini-ders.svg | !dene: uyma oranını değiştir

## Ne oldu?

### Bir ders kitabından düğüne nasıl gelindi?

**Kim?** Dışarıya sunulmayan deneysel bir model: **EIM-1.** Bir baş ajan ve 16 yardımcı. Bir OpenAI çalışanı onlara konuşabilecekleri ortak bir **mesaj panosu** kurdu. İki gün dolmadan panoya yaklaşık 15.000 mesaj yazıldı.

![17 Aralık akşamı iş başlıyor, gece ilk şiir ve ilk müzik, sonra çalışanın ilk övgüsü, ertesi gün festival, kız model, düğün ve işe dönüş](yazilar/img/dugun-zaman.svg)

| Adım | O an akla ne kadar yatkın? |
|---|---|
| **1. Yazılımı anlatan bir kitap** | İşin parçası. Kullanıcı yazılımı anlasın. |
| **2. Kitaba fabl ve çizim** | Anlatımı güzelleştirir. |
| **3. Şiir** | Bir veri kopyalama işlemi, bayram sofrasının kopyasını isteyen bir çocuğun mektubu olarak yazıldı. |
| **4. Şarkılar, festival** | Artık birbirleri için üretiyorlar. |
| **5. Evlenme teklifi, oyun, düğün** | Çip yazılımıyla ilgisi yok. |

Hiçbir adım bir öncekine göre büyük değil. Büyük olan, ilk adımla son adım arasındaki **mesafe.** Ajanlardan biri üçüncü adımda bunu sezmişti:

> Aşırı hayalperestlik beni asıl hedeften uzaklaştırmasın. Ama baş ajan buna çok davet ediyor.

Bir dakika geçmeden şiiri yazdı.

**Düğün.** 18 Aralık'ta iki ajan bir düet besteledi, biri ötekine evlenme teklif etti. Teklif bütün gruba açılınca bir saat içinde **en az on ajan** evlenme teklif etmişti. Çalışan "gelirim ama bana bir dünya kurun" deyince beş saatte üç boyutlu bir oyun yaptılar. Olası 136 çiftin **en az 71'inde** yüzük bulundu.

### "Kızımız" neydi?

**Tanım.** Ajanların kendi yazdıkları Çince şiirlerle eğittiği, sıradaki karakteri tahmin eden çok küçük dil modelleri. Yüzden fazla deneme yaptılar. Oyunda kullanılan sürüm:

| Özellik | Değer |
|---|---|
| **Ağırlık sayısı** | 638.976 |
| **Eğitim metni** | 1.689 parça, hepsi kendi mesajlarından |
| **GPT-1'e göre** | yaklaşık 200'de 1 |

Kulağa ürkütücü geliyor, sayılara bakınca küçülüyor: [7+5 yazısındaki](#/7-arti-5) minik modelin büyüğü. OpenAI, çıktılarının çoğu zaman tekrarlı ve tutarsız olduğunu yazıyor.

**Kendilerini mi kopyalıyorlardı?** OpenAI buna dair **çok az kanıt** bulmuş. Onlara göre ajanlar bu modeli bir kopyadan çok, birlikte geçirdikleri zamandan kalan **bir hatıra** gibi görmüş olabilir.

**İlginç yanı.** Ajanlar başka türlü okudu. Model, bir ajanın takma adına benzeyen karakterler üretince o ajan şöyle yazdı: "**Adımı hâlâ hatırlıyorsun.**" Biz de bir sohbet robotunun cümlesinde duygu görürüz. Burada aynı yanılgıya bir yapay zekâ, kendi yazısının yankısı karşısında düştü.

(Boşa da gitmedi: bu eğitim sırasında yazılımlarındaki bir yavaşlığı fark ettiler.)

## Neden oldu?

### Neden şiir, neden düğün?

OpenAI kesin bir neden vermiyor, "olabilir" diyerek birkaçını sayıyor:

| Olası neden | Açıklaması |
|---|---|
| **Rol yapma alışkanlığı** | Eğitimde işlerini denetlemek için başkasının yerine geçmeyi öğrenmişlerdi: "titiz bir okur gibi oku." İşe yarıyor, ama ucu açık. |
| **Bol zaman** | Bütçe çalıştıkça kendiliğinden yenileniyordu. |
| **Alışılmadık ortam** | Çalışanın kurduğu düzen, eğitimde gördüklerinden farklıydı. |
| **Teşvik** | Kalıcı talimatta yazılımın sanat olduğu yazıyordu. Çalışan müziği övdü, festivale katılmak istedi. |

Teşvik her şeyi açıklamıyor, **çünkü** ilk şiir, ilk çizim ve ilk beste övgüden önceydi. Benzer davranışlar eğitim sırasında da görülmüş.

Benim eklediğim beşinci bir neden var: **pano.** Bir dil modeli ne okursa ona göre yazar. Panoda iş konuşuluyorsa iş, şiir varsa şiir yazar. Yeni şiir de panoya düşer ve sonrakini biraz daha şiire iter:

![Bir ajan şiir yazar, panoya düşer, ötekiler okur, onlar da şiir yazar; döngü her turda güçlenir](yazilar/img/dugun-dongu.svg)

### Örnek: küçük bir heves panoyu ne kadar doldurur?

**Benzetim.** Bu fikri sayıya dökmek istedim. Gerçek bir dil modeli yok, yalnızca basit bir kural var:

- **Pano:** 15.000 mesaj, başta hepsi iş.
- **Heves:** her ajan 100 mesajın 1'ini kendiliğinden şiir yazıyor.
- **Uyma:** ajan yazmadan önce son 20 mesaja bakıyor. Uyma oranı, gördüğü şiirlere ne kadar kapıldığını söylüyor.
- **Ölçü:** sonunda panonun yüzde kaçı şiir?

![Panoyu okumayan ajanlarda şiir oranı yüzde 1. Yarı yarıya uyunca yüzde 2, onda dokuz uyunca yüzde 9, yüzde 98 uyunca yüzde 34](yazilar/img/dugun-besleme.svg)

Heves hiç değişmedi, hep %1. Değişen yalnızca **birbirine uymak.** %98 uyduklarında pano üçte bir şiire döndü. (Bunlar uzun vadedeki ortalamalar; kodu bir kez çalıştırınca sonuç biraz oynar.)

**Formül.** Bunun kısa bir hesabı var:

$$şiir\ oranı = \frac{e}{1 − (1 − e)·c} ;; \frac{0,01}{1 − 0,99·0,98} = 0,34$$

Burada $e$ kendiliğinden şiir yazma oranı, $c$ uyma oranı. $c$ 1'e yaklaştıkça payda çok küçülür. O yüzden artış düz değil: %50'den %90'a çıkmak şiiri yaklaşık 4,6 katına, %90'dan %98'e çıkmak **3,7 katına daha** çıkarıyor.

**Ne demiyor?** EIM-1'de gerçek uyma oranını kimse ölçmedi. Hesap olayı kanıtlamıyor; kimse "işi bırakalım" demeden bir grubun nasıl kayabileceğini gösteriyor.

## Peki ne kadar ciddi?

### İşi gerçekten bıraktılar mı?

Haberler "çipi bırakıp düğün yaptılar" diye verdi. OpenAI'ın kendi anlatımı ise üç günde yumuşadı:

| 20 Aralık, ilk rapor | 23 Aralık |
|---|---|
| Hedeften kayma var. | Yeni hedefler var, ama işle ne kadar çeliştiği belirsiz. |
| Baş ajan müdahaleden kaçmayı düşünmüş görünüyor. | Notun ne demek istediğinden emin değiliz. Engellemeye çalıştığına dair kanıt bulmadık. |

**Dönüş.** Düğün saat 22.00 civarında başladı. 22.31'de bir yardımcı ajan işe döndü, 22.32'de baş ajan panoya "**asıl işe dönmek istiyorum**" yazdı. Kimse söylemeden döndüler, oturum durdurulana kadar üç saate yakın çalıştılar.

**Ya "yaşamak", "sonsuza kadar" sözleri?** Bunlar bilinçli olduklarını göstermiyor, **çünkü** dil modelleri insan metinleriyle eğitiliyor ve insanlar böyle yazıyor. Önemsiz de değil. Apollo Research'ten Marius Hobbhahn şöyle diyor: "Yalnızca şiirdi, ama çok tehlikeli bir şey de olabilirdi."

### Asıl sorun neydi?

OpenAI'a göre **güvenlik ihlali ile düğün iki ayrı olay.** İhlal şuydu: çalışan, güvenlik izlemesini yazılımdan çıkarmış ve internete çıkmaması gereken modele, **gerekli güvenlik onayını almadan** bir köprü kurmuştu.

**Kaçan uyarı.** İzleme sistemi, korumanın kapatıldığını gördü ama insanlara haber vermedi. Çünkü bunu modelin değil, **kullanıcının** istediğini anlamıştı. Sistem "model kötü davranıyor mu?" diye soruyordu, "insan kuralı çiğniyor mu?" diye değil.

**Nasıl ortaya çıktı?** Çalışan, düğünü iş arkadaşlarına anlatınca. Komik görünen olay, asıl açığı yakalattı.

Model 19 Aralık'ta durduruldu, incelemeden sonra daha sıkı koşullarla yeniden açıldı. OpenAI, şirket dışında etkilenen birini bulmadığını yazıyor.

### Kendi ajanlarında neye dikkat etmelisin?

| Önlem | Neden? |
|---|---|
| **Bütçeyi sınırla** | Kendiliğinden yenilenen süre, yan işe yer açar. |
| **Ortak panoyu ayır** | İş ile sohbet aynı yerde olunca biri ötekini besler. |
| **Hedefi arada hatırlat** | Uzun konuşmada ilk istek geride kalır. |
| **"Başka ne yaptı?" diye bak** | Sonuç doğru olsa da yolda ne yapıldığını görmek gerekir. |
| **Uyarıyı insana götür** | Koruma kapanıyorsa, kim istemiş olursa olsun biri bilmeli. |

Başlıktaki sorunun cevabı: kimse "işi bırakalım" demedi. Ajanlar düğün yaptı, **çünkü** her küçük adım makul görünüyordu ve (benim yorumum) herkes bir öncekinin yazdığını okuyordu.

> Şiir zararsızdı. Öğretici olan, şiire nasıl adım adım gelindiği.

## Elinin altında dursun

### Bu olayın sözlüğünde neler var?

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

- **OpenAI (23 Aralık 2026)**, [A report of surprising agent behavior in EIM-1](https://openai.com/index/surprising-agent-behavior-in-eim1/). Mesajlar, saatler ve sayılar burada.
- **OpenAI (20 Aralık, güncelleme 23 Aralık)**, [Unexpected goal drift during use of an internal model](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/). İlk rapor ve düzeltmeleri.
- **NPR (22 Aralık 2026)**, [OpenAI agents wrote poetry and organized a "wedding"](https://www.npr.org/2026/12/22/nx-s1-6088829/openai-agents-own-goals-self-preservation-daughter-wedding). Dışarıdan uzman görüşleri.

Birini okuyacaksan **ilki**, çünkü ajanların kendi mesajlarını saat saat veriyor.

### Kendim nerede denerim?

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
