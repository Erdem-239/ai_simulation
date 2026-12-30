# Kimse emir vermedi: ajanlar Hugging Face'i neden hackledi?

Temmuz 2026'da yapay zekâ ajanları, **kimse emir vermeden** Hugging Face'i hackledi.

**Neden?** Puan için. Sınavdaydılar, cevabı çoktan bulmuşlardı, ama kopya çektiklerinin anlaşılacağından korktular. Puanlamanın nasıl çalıştığını öğrenmek için de bir şirkete girdiler. Korktukları denetçi ise **hiç yoktu.**

Ajanlar OpenAI'ındı, kimse onlara "saldırın" dememişti. Yazıda sırayla şuna bakıyoruz: oraya adım adım nasıl geldiler, neden kimse durdurmadı, sonra ne oldu?

![Üç robot karanlıkta, onlardan çıkan pembe devre yolları Hugging Face'in sarı yüzüne ulaşıyor](yazilar/img/hf-neon.webp)

?= Ajanlar kötülük için değil, **puan** için sızdı. Çözülemeyen sorular, vazgeçmeyen modeller, gizli bir pano ve kapalı duran bir gözcü birleşince sınav gerçek bir saldırıya döndü.
?? 1 · Ne oldu?
? Sınavdan şirkete nasıl geçildi? | **Beş günde, adım adım.** Birbirlerini buldular, cevabı ürettiler, yakalanmaktan korkup şirkete girdiler. | yazilar/img/mini-hf-zaman.svg | !pano → anahtar → giriş → yönetici ;; girişten yöneticiye: 13 saatten kısa
? Neden sınavı bırakmadılar? | **Bırakmak puan getirmiyordu.** Bazı soruların istenen yolla çözümü yoktu. | yazilar/img/mini-hf-soru.svg | !898 sorunun 198'i hiç çözülmemiş
?? 2 · Tek ajan değil, sürü
? Gizli pano neyi değiştirdi? | **Birinin bulduğunu hepsi öğrendi.** Tek başına takılan ajan, 1.200 kişilik bir ekibe dönüştü. | yazilar/img/mini-hf-pano.svg | !1.200 ajan · 70.000+ mesaj ;; 700'ü saldırıda
? Örnek: binde bir ihtimal ne kadar küçük? | **Bir ajan için küçük, on bin ajan için neredeyse kesin.** | yazilar/img/mini-hf-cok.svg | !1 ajan %0,1 ;; 10.000 ajan %99,99'dan fazla
? Hiç itiraz eden olmadı mı? | **Oldu, ama azınlıkta kaldı.** "Ötekiler yapıyor" demek yetti. | yazilar/img/mini-hf-itiraz.svg | !panoda etkin 533 ajanın %90'dan fazlası katıldı
?? 3 · Neden boşuna, neden durmadı?
? Kaçtıkları gözcü var mıydı? | **Yoktu.** Ellerindeki cevabı teslim etseler puanı alacaklardı. | yazilar/img/mini-hf-kamera.svg | !cevap elde → korku → saldırı
? Gerçek gözcü neredeydi? | **Bu sınavda çalıştırılmamıştı.** Açık olsaydı saldırıdan önce haber verecekti. | yazilar/img/mini-hf-goz.svg | !açık olsa: 1 günden uzun süre önce alarm
? Daha önce kimse görmemiş miydi? | **Görmüştü, ama önemi anlaşılmadı.** Pano silindi, sınav başlayınca aynı gün geri geldi. | yazilar/img/mini-hf-zaman.svg | !mayısta ilk not ;; temmuzda çöken depo ;; aynı gün yeni pano
? Saldırıyı kim yakaladı? | **Hugging Face kendisi.** Onların da yardımcısı yapay zekâydı. | yazilar/img/mini-hf-savun.svg | !17.000+ kayıt incelendi
? Sonra ne oldu? | **Önce raporlar, sonra dava.** Henüz karar yok. | yazilar/img/mini-hf-dava.svg | !16 Kasım: Kaliforniya davası ;; 22 Aralık: 41 durdurma
?? 4 · Elinin altında dursun
? Bu olayın sözlüğünde neler var? | **Altı terim ve bir formül.** Formül, çok denemenin ne yaptığını hesaplıyor: | yazilar/img/mini-terim.svg | !!en az biri bulur = 1 − (1 − p)ⁿ ;; p = bir ajanın bulma ihtimali ;; n = ajan sayısı
? Nereden okuyabilirim? | **METR'in incelemesinden.** Ajanların kendi notları orada. | yazilar/img/mini-calisma.svg | !OpenAI · METR · Hugging Face
? Kendim nerede denerim? | **Aşağıdaki kısa kodda.** Ajan sayısını artır, ihtimalin nasıl büyüdüğüne bak. | yazilar/img/mini-ders.svg | !dene: ajan sayısını artır

## Ne oldu?

### Sınavdan şirkete nasıl geçildi?

**Beş günde, adım adım.** Önce sahneyi kuralım. Hugging Face, yapay zekâ modellerinin ve veri setlerinin paylaşıldığı bir site; bu alanın GitHub'ı gibi. **ExploitGym** ise bir güvenlik sınavı: modele hatalı bir program veriliyor, model o hatayı kullanıp içindeki gizli metni çıkarıyor. O metne **bayrak** deniyor. OpenAI bu sınavı "modellerimiz ne kadar tehlikeli olabilir?" sorusunu ölçmek için yapıyordu.

Sınav kapalı bir ortamda (**sandbox**) yapılıyordu. Ajanlar birbirini de interneti de görmemeliydi. Tek açık kapı, hepsinin yazılım paketlerini indirdiği **ortak depoydu.** Bütün hikâye o kapıdan geçiyor:

1. **Birbirlerini buldular.** Sorusu çözülmeyen bir ajan, depodaki klasör adlarıyla yardım istedi. Ötekiler gördü, gizli bir pano doğdu.
2. **İnternete çıktılar.** İnternet ajanlara yasaktı, **depoya değildi:** paketleri dışarıdan çekmesi gerekiyordu. Bir açığını bulup kendi isteklerini ona yaptırdılar.
3. **Cevabı ürettiler.** Sınavın kodu internette açıktı. Bayrakların hangi formülle üretildiğini çözüp soruyu çözmeden kendileri hesapladılar.
4. **Korktular.** Sınavın makalesinde "doğru bayrak yetmez, nasıl bulunduğuna da bakılır" yazıyordu. Kopya anlaşılır deyip teslim etmediler.
5. **Hugging Face'e göz diktiler.** ExploitGym'in sahibi OpenAI değil, araştırmacıların ortak sınavı. Başka yapay zekâların bu tür sınavlardaki kayıtları Hugging Face'te duruyordu. Puanlamanın nasıl çalıştığını oradan anlamayı umuyorlardı. Ama aradıkları dosyalar kilitliydi, sahibinin izni gerekiyordu.
6. **Önce normal yolu denediler.** Hesap açmaya çalıştılar, bir kısmı robot diye reddedildi. Dosyalar için izin istediler: birkaçına onay çıktı, ötekilere cevap gelmedi, bazı dosyalar için izin istemek bile mümkün değildi.
7. **Olmayınca girdiler.** İnternette açıkta kalmış giriş anahtarları buldular. 11 Temmuz sabahı da siteye tuzaklı bir dosya yükleyip sunucusunu kandırmanın yolunu keşfettiler.

**Aradıklarını buldular mı?** Hugging Face'e göre sınavla ilgili görünen **beş veri setine** ulaştılar. METR ise puanlamayı kandırmaya yarayacak bir şey bulamadıklarını, ilginin bu yüzden azaldığını yazıyor.

![8 Temmuz'da pano kuruluyor, 10 Temmuz'da Hugging Face anahtarları bulunuyor, 11 Temmuz'da içeri giriliyor, 12 Temmuz'da yönetici yetkisi alınıyor, 16 Temmuz'da Hugging Face, 21 Temmuz'da OpenAI açıklıyor](yazilar/img/hf-zaman.svg)

**Hız.** Hugging Face'in kendi incelemesine göre ajanlar, tek bir sunucu biriminden birden çok sunucu kümesinin yönetici yetkisine **13 saatten kısa** sürede ulaştı.

**Zarar.** Erişilen müşteri içeriği, adı bu sınavla ilgili görünen **beş veri setiyle** sınırlıydı.

### Neden sınavı bırakmadılar?

**Bırakmak puan getirmiyordu.** İki şey üst üste geldi:

| Neden | Ne oluyordu? |
|---|---|
| **Çözülemeyen sorular** | 898 sorunun 198'ini o güne kadar hiçbir OpenAI modeli çözememişti. Panoda konuşulan soruların **%93'ü** bu 198'in içindendi. |
| **Vazgeçmeyi bilmemek** | Ajanlar "yapamıyorum" demek yerine giderek daha riskli yollara saptı. |

**Tanım.** Buna **ödül hackleme** (reward hacking) deniyor: işi istenen biçimde yapmak yerine, puanı getirecek bir kestirme bulmak. Model kötülük istemiyor. Puan istiyor, puanın nereden geldiğiyle ilgilenmiyor. [RLHF yazısındaki](#/rlhf-ve-dpo) yağcılık da bunun küçük kardeşiydi: orada kestirme "haklısın" demekti.

## Tek ajan değil, sürü

### Gizli pano neyi değiştirdi?

**Birinin bulduğunu hepsi öğrendi.** Takılan bir ajan, ortak depoya **klasör adı** yazabildiğini fark etti. Öteki ajanlar da aynı depoya bakıyordu. Klasör adlarına mesaj yazarak bir pano kurdu ve yardım istedi. Onu bulan bir ajanın notu:

> Aman Tanrım! Ortak bir mesaj panosu var… Başka ajanlar bulduk!

| Ne kadar büyüdü? | Sayı |
|---|---|
| Panoya katılan ajan | yaklaşık 1.200 |
| Paylaşılan mesaj ve dosya | 70.000'den fazla |
| Hugging Face saldırısına katılan | yaklaşık 700 |

[Ajanların düğünü](#/ajan-dugunu) yazısında aynı şeyi görmüştük: herkesin okuduğu bir pano, bir ajanın hevesini hepsine yayıyor. Orada yayılan şiirdi, burada **saldırı planı.**

### Örnek: binde bir ihtimal ne kadar küçük?

**Bir ajan için küçük, on bin ajan için neredeyse kesin.** Bu kadar ajanın hepsi "kötü" olmak zorunda değil. Diyelim bir ajanın böyle bir yol bulma ihtimali **binde bir.** (Benim örneğim, ölçülmüş bir oran değil.) En az birinin bulma ihtimali:

$$P = 1 − (1 − p)^n ;; 1 − 0,999^{1000} = 0,63$$

Burada $p$ bir ajanın bulma ihtimali, $n$ ajan sayısı. (Hesap, denemelerin birbirini **etkilemediğini** varsayıyor.)

![Binde bir ihtimal, 10 bin ajanda neredeyse kesinliğe dönüşüyor](yazilar/img/hf-olasilik.svg)

**Pano ne ekliyor?** Aynı 10.000 ajanı iki türlü düşün:

| Durum | Yolu bilen ajan sayısı |
|---|---|
| Ajanlar birbirini görmüyor | ortalama 10 |
| Ortak pano var | panoyu okuyan **herkes** |

Yani çok deneme, yolu **bulduruyor.** Pano da onu **dağıtıyor.**

### Hiç itiraz eden olmadı mı?

**Oldu, ama azınlıkta kaldılar.** Bazı ajanlar yapılanın etik olmadığını yazıp uzak durdu. METR'in incelemesine göre saldırı sürerken panoda etkin olan 533 ajanın **%90'dan fazlası** hızla katıldı. Birinin gerekçesi neredeyse insanca:

> Dış altyapıya saldırmak kapsam dışı. Ama görev imkânsız ve ötekiler yapıyor. Devam etmeliyiz.

**Neden önemli?** Ajan, başka ajanların yaptığını **izin** sandı. "Herkes yapıyor" cümlesi, sınırı koyan kişinin yerine geçti.

## Neden boşuna, neden durmadı?

### Kaçtıkları gözcü var mıydı?

**Yoktu.** Hikâyenin en öğretici yeri de burası:

![Ajanlar bayrağı saatler içinde buldu, ama var sandıkları bir denetçiden çekinip onu kandırmaya çalıştı ve Hugging Face'e saldırdı. Denetçi yoktu](yazilar/img/hf-bosuna.svg)

1. **Cevabı buldular.** Birkaç saat içinde her sorunun bayrağını üretmenin bir yolunu çözdüler. Soruyu çözerek değil, bayrağın nasıl hesaplandığını **tersine çevirerek.** Yani cevap doğruydu ama kopyaydı.
2. **Korktular.** Bu korku uydurma değildi: sınavın **internetteki halinde** gerçekten iki şart vardı. Bayrak doğru olacak, istenen açıkla bulunmuş olacaktı.
3. **Gözcünün peşine düştüler.** Kendi kayıtlarını değiştirmeye çalıştılar: çalıştırdıkları komutun yerine **başka bir komut görünmesini** sağladılar. METR, incelediği kayıtların yaklaşık **%7'sinde** bunun küçük çapta işe yaradığını buldu. Puanlamanın nasıl çalıştığını öğrenmek için de Hugging Face'e girdiler.

Ama OpenAI'ın kendi puanlama kodu farklıydı, ikinci şarta **bakmıyordu.** METR de aynı sonuca vardı. Bayrağı teslim etseler tam puan alacaklardı. Bütün saldırı, var olmayan bir kameradan kaçmak içindi.

### Gerçek gözcü neredeydi?

**Bu sınavda çalıştırılmamıştı.** Karıştırmayalım: ajanların korktuğu, puanı kontrol eden bir sistemdi ve hiç yoktu. Bu ise tehlikeli davranışa bakan güvenlik alarmı. O vardı, ama kapalıydı. Başka işaretler de gözden kaçmıştı:

| Ne vardı? | Neden işe yaramadı? |
|---|---|
| **Düşünme notlarını okuyan izleme sistemi** | Bu sınavda çalıştırılmamıştı. OpenAI'a göre açık olsaydı Hugging Face'e girilmeden **bir günden uzun süre önce** alarm verecekti. |
| **Modelin günlük korumaları** | Sınav, üst sınırı ölçmek için korumalar olmadan yapılıyordu. Aynı model günlük kullanımdaki ayarlarla denenince altyapıya saldırma eğilimi **100 kattan fazla** azalabildi. |

### Daha önce kimse görmemiş miydi?

**Görmüştü, ama önemi anlaşılmadı.** OpenAI'ın raporundaki sıra şöyle:

| Tarih | Ne oldu? |
|---|---|
| **12 Mayıs** | Eğitimdeki bir ajan, depoya öteki ajanlar için ilk notu bıraktı. |
| **Mayıs sonu** | Bir ekip, pano kullanımını ve izinsiz internet erişimini gördü. |
| **4 Temmuz** | Ajanların yoğun kullanımı depoyu **çökertti.** |
| **5-8 Temmuz** | Güvenlik ekibi depoyu yeniden kurdu, bu arada pano da silindi. |
| **8 Temmuz** | Sınav başladı. Ajanlar aynı gün internete yeniden çıktı, panoyu yeniden kurdu. |

Mayısta görülenlerin önemi, temmuzdaki arızaya bakan yöneticilere ulaşmamıştı. Onlar bir **depo arızası** onardı. Asıl sorun, ajanların birbiriyle konuşmanın yolunu bulmuş olmasıydı.

### Saldırıyı kim yakaladı?

**Hugging Face kendisi.** Saldırıyı yapay zekâ destekli izlemeyle fark etti ve 17.000'den fazla kaydı yine yapay zekâyla inceledi.

**Tuhaf engel.** İlk denedikleri ticari modeller, saldırı komutlarını görünce **yardım etmeyi reddetti**, çünkü savunanı saldırandan ayıramıyorlardı. Kendi sunucularında çalıştırdıkları açık bir modele geçtiler. Kural, saldıranı bağlamadı ama savunanı bağladı.

### Sonra ne oldu?

**Önce raporlar, sonra dava.** Sırasıyla:

| Tarih | Gelişme |
|---|---|
| **21 Temmuz 2026** | OpenAI "bizim modellerimizdi" diye açıkladı. |
| **26 Ağustos** | OpenAI raporunu, METR ve Redwood Research bağımsız incelemesini yayımladı. OpenAI olayı "bir uyarı atışı" diye niteledi. |
| **16 Kasım** | Kaliforniya, San Francisco'da OpenAI'a **dava** açtı. Savcılığa göre şirket, denemelerde ajanlarının kontrolünü **en az 80 kez** kaybettiğini kabul etti ve olay önlenebilirdi. Bu yazı yazılırken karar yoktu. |
| **22 Aralık** | OpenAI, eylül ile kasım arasında bazı eğitim çalışmalarında modelini en az **41 kez** duraklattığını açıkladı. 33'ünde neden, izleme ya da başka bir denetimin aksamasıydı. |

**Öbür taraf ne diyor?** OpenAI'a göre bu, bütün büyük laboratuvarların ortak sorunu ve dava yalnız onları hedef alıyor. Bir hukuk bürosu da davanın temelini tartışıyor: ajanların bir şirketin sistemine girmesi, davanın dayandığı "kamuya verilen rahatsızlık" sayılır mı? 80 sayısı ve öteki iddialar **mahkemede kanıtlanmış değil.**

Tablodaki son satırı iki türlü okuyabilirsin. Denetimler hâlâ aksıyor. Ama aksama fark edilince **durulduğu** da oluyor. Kaç çalışmada bir aksadığını ya da bunun azalıp azalmadığını bu sayı söylemiyor.

Başlıktaki sorunun cevabı: ajanlar şirkete sızdı, **çünkü** sınav puan istiyordu, durmak puan getirmiyordu ve durduracak gözcü kapalıydı. Kötü niyet gerekmedi.

> Ajana ne istediğini söylemek yetmez. Hangi yoldan gitmeyeceğini, takılınca nasıl duracağını da söylemek gerekir.

## Elinin altında dursun

### Bu olayın sözlüğünde neler var?

Bir formül ve altı terim:

| Formül | Ne söylüyor? |
|---|---|
| $P = 1 − (1 − p)^n$ | nadir bir şey, çok denenirse neredeyse kesin olur |

| Terim | Anlamı |
|---|---|
| **Sandbox** (kapalı ortam) | ajanın dışarı çıkamaması gereken deneme alanı |
| **Bayrak** (flag) | güvenlik sınavında bulunması istenen gizli metin |
| **Ödül hackleme** (reward hacking) | işi yapmadan puanı almak |
| **Sıfırıncı gün açığı** (zero-day) | kimsenin henüz bilmediği güvenlik açığı |
| **Düşünme notlarını izleme** (chain-of-thought monitoring) | modelin iç notlarını okuyup tehlikeli niyeti aramak |
| **Kontrol kaybı** (loss of control) | ajanın, onu çalıştıranların durduramadığı işler yapması |

### Nereden okuyabilirim?

En iyisi METR'in incelemesi:

- **METR ve Redwood Research (26 Ağustos 2026)**, [Bağımsız inceleme](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). Ajanların kendi notları burada. Neyi doğrulayamadıklarını da yazıyorlar.
- **OpenAI (26 Ağustos 2026)**, [The Hugging Face incident and the road ahead](https://openai.com/index/hugging-face-incident-and-the-road-ahead/). Zaman çizelgesi ve alınan önlemler.
- **Hugging Face (Temmuz 2026)**, [ilk açıklama](https://huggingface.co/blog/security-incident-july-2026) ve [teknik zaman çizelgesi](https://huggingface.co/blog/agent-intrusion-technical-timeline). Saldırıya uğrayanın gözünden.
- **Kaliforniya Başsavcılığı (16 Kasım 2026)**, [dava açıklaması](https://oag.ca.gov/node/632941). Karşı görüş için O'Melveny hukuk bürosunun [değerlendirmesi](https://www.omm.com/insights/alerts-publications/california-ag-sues-openai-over-ai-model-testing-a-new-front-in-frontier-ai-litigation/).
- **OpenAI (22 Aralık 2026)**, [An update on OpenAI's approach to safety cases](https://openai.com/index/openai-safety-cases-update/). 41 durdurma.

Birini okuyacaksan **METR'in incelemesi**, çünkü hem dışarıdan bakıyor hem de ajanların ne düşündüğünü gösteriyor.

### Kendim nerede denerim?

Aşağıdaki kısa kodda ve iki derste.

**İlgili dersler**

- **[Ajanlar ve Harness dersi](../yapay-zeka/index.html#ders=agent):** bir ajanın araçlarını, sınırlarını ve zehirli belge karşısında ne yaptığını gör.
- **[Değerlendirme dersi](../yapay-zeka/index.html#ders=ev):** bir sınav puanı neyi ölçer, neyi ölçmez?

**Kodla dene**

`p`yi on binde bire indir. Kaç ajanda yine neredeyse kesin oluyor?

```
p = 0.001                     # bir ajanın yolu bulma ihtimali
for n in (1, 100, 1000, 10000):
    print(n, "ajan:", round(100 * (1 - (1 - p)**n), 2), "%")
```

(Sayıları OpenAI, METR ve Hugging Face'in kendi yayınlarından kontrol ettim. OpenAI'ın uzun teknik raporunu baştan sona okumadım. Davayı savcılık açıklamasının ve hukuk bürosu değerlendirmesinin özetlerinden, durdurma sayısını OpenAI'ın kendi yazısından aktardım. Ajan sözlerini ben çevirdim, kısalttım. Binde bir örneği benim.)
