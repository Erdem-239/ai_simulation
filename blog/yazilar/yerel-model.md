# Yerel dil modeli: senin bilgisayarın kaldırır mı?

Yeni bir dolap alırken üç şey sorarsın: kapıdan **sığar mı**, taşıması ne kadar **sürer**, evde **işe yarar mı?** Yapay zekâ modelini kendi bilgisayarına kurmak da aynı üç soru. İnternet gerekmiyor, abonelik yok, yazdıkların evden çıkmıyor. Ama önce kapıyı ölçmek lazım. Bu yazıda tek satırlık bir hesap var, bir de merakım: altı sürümü indirip çalıştırdım, Türkçe sınava soktum. En şaşırtıcısı, dolabı sökünce ne kaybettiğimiz oldu.

?= 16 GB belleği olan sıradan bir bilgisayar, küçük bir modeli **ekran kartı olmadan** çalıştırabiliyor. 4 bite indirmek denememizde hiç puan kaybettirmedi, 2 bite indirmek modeli **bozdu.**
?? 1 · Sığar mı?
? Model neden bu kadar yer kaplıyor? | Milyarlarca sayı, hepsi **aynı anda** bellekte durmalı. | yazilar/img/mini-yr-yer.svg | !bellek ≈ ağırlık × bayt × 1,2
? Örnek: 12 milyarlık model hangi bilgisayara sığar? | 4 bitle **16 GB'a.** Hesap ile gerçek dosya tuttu. | yazilar/img/mini-yr-sigar.svg | !hesap: 7,2 GB ;; gerçek dosya: 7,0 GB
?? 2 · Sökersek bozulur mu?
? 4 bit ne demek? | Her sayıyı daha **kaba** yazmak. | yazilar/img/mini-yr-bit.svg | !dosya: 9,3 GB → 2,8 GB
? Örnek: yuvarlayınca Türkçesi bozuluyor mu? | 4 bitte hayır, 2 bitte **çöküyor.** | yazilar/img/mini-yr-sinav.svg | !16, 8, 4 bit: 40'ta 32 ;; 2 bit: 40'ta 21
?? 3 · Hızlı mı, iyi mi?
? Hızı ne belirliyor? | İşlemciden çok **bellek hızı.** | yazilar/img/mini-yr-hiz.svg | !hız ≤ bellek hızı ÷ dosya boyu
? Küçük model işime yarar mı? | Basit işte evet, **bilgi sormakta** dikkat. | yazilar/img/mini-yr-is.svg | !küçük: 32 · orta: 34 · büyük: 36
? Kendi bilgisayarımda bilgim gerçekten evde mi kalıyor? | Model evde. **Programın** ayarına da bak. | yazilar/img/mini-yr-ev.svg | !interneti kapat, dene
? Nereden başlamalı? | Sığanın **bir küçüğüyle.** | yazilar/img/mini-yr-bas.svg | !belleğine bak → kur → 4 bit → dene
?? 4 · Elinin altında dursun
? Bu konunun sözlüğünde neler var? | En önemlisi şu iki hesap: | yazilar/img/mini-terim.svg | !!bellek ≈ ağırlık × bayt × 1,2 ;; hız ≤ bellek hızı ÷ dosya boyu ;; 4 bit = yarım bayt
? Nereden okuyabilirim? | Modelin **kendi kartı**, haberlerden önce. | yazilar/img/mini-calisma.svg | !dosya boyu + lisans orada
? Kendim nerede denerim? | Belleğini gir, sığıyor mu gör. | yazilar/img/mini-ders.svg | !dene: 16 GB, 12 milyar, 4 bit

## Sığar mı?

### Model neden bu kadar yer kaplıyor?

**Tanım.** Bir dil modeli, eğitimde öğrendiği sayılardan oluşur. Bunlara **ağırlık** deniyor. "12B" yazan bir modelde 12 milyar ağırlık var (B, İngilizcede milyar). Model her kelimede bunların çoğunu okuyor, o yüzden hepsi **bellekte** (RAM) hazır durmalı. Diskte durması yetmiyor.

$$bellek ≈ ağırlık × bayt × 1,2$$

- **Bayt:** bir ağırlığın kapladığı yer. Normalde 2 bayt (16 bit).
- **1,2:** sohbetin kendisi ve ek yük için pay.

### Örnek: 12 milyarlık model hangi bilgisayara sığar?

16 bitle: 12 × 2 × 1,2 = **29 GB.** Çoğu bilgisayara sığmaz. 4 bitle, yani yarım baytla: 12 × 0,5 × 1,2 = **7,2 GB.** 16 GB'lık bir bilgisayara girer.

Hesap tutuyor mu diye gerçek dosyalara baktım:

| Model | Ağırlık | 4 bit, hesap | 4 bit, gerçek dosya |
|---|---|---|---|
| **Gemma 4 E2B** | 5,1 milyar | 3,1 GB | **2,8 GB** |
| **Gemma 4 E4B** | 8,0 milyar | 4,8 GB | **4,6 GB** |
| **Gemma 4 12B** | 12,0 milyar | 7,2 GB | **7,0 GB** |
| **gpt-oss-20b** | 20,9 milyar | 12,5 GB | **12,1 GB** |

![4 bitlik dosyalar ile 8, 16 ve 32 GB belleğin sınırları: E2B 8 GB'a, E4B ve 12B 16 GB'a, gpt-oss-20b 32 GB'a rahat sığıyor](yazilar/img/yr-sigar.svg)

**Ne anlıyoruz?** Bilgisayarın kendisi de yer ister. İşletim sistemi ve açık programlar için **en az 4 GB** ayır. Payı bol tut: denediğim program, 12 milyarlık modelde dosyanın neredeyse iki katı bellek gösterdi. (Sanırım hızlanmak için sayıları bir kez daha diziyor.)

## Sökersek bozulur mu?

### 4 bit ne demek?

Dolap kapıdan geçmiyorsa sökersin. Modelde sökmenin adı **nicemleme** (quantization): her ağırlığı daha az basamakla yazmak.

| Bit | Bir ağırlık kaç farklı değer alabilir? | E2B dosyası |
|---|---|---|
| **16** | 65.536 | 9,3 GB |
| **8** | 256 | 5,0 GB |
| **4** | 16 | 2,8 GB |
| **2** | 4 | 2,3 GB |

3,14159 yerine 3 yazmak gibi. Tek sayıda fark büyük, ama milyarlarca sayının hataları birbirini epeyce götürüyor. **Nereye kadar?**

### Örnek: yuvarlayınca Türkçesi bozuluyor mu?

**Kurulum.** Aynı modeli (Gemma 4 E2B) dört ayrı sıkılıkta indirdim. Hepsine aynı 40 Türkçe soruyu sordum: 10 genel bilgi, 10 hesap, 10 okuduğunu anlama, 10 dil bilgisi. Ekran kartı yok, rastgelelik kapalı.

![Aynı modelin sınav puanı: 16 bitte 32, 8 bitte 32, 4 bitte 32, 2 bitte 21](yazilar/img/yr-sinav.svg)

**16 bitten 4 bite inince tek puan kaybolmadı.** Dosya üçte birine indi, puan aynı kaldı. 2 bitte ise model dağıldı:

| Soru | 4 bit | 2 bit |
|---|---|---|
| Türkiye'nin en yüksek dağı? | doğru | **"drano"** |
| İstiklal Marşı'nın şairi? | doğru | **"Mehmed Ali Paşa"** |
| Ağaç yaşken…? | doğru | **"ağaç yaşken kâhin"** |

**Ne anlıyoruz?** Dolabı sökmek başka, tahtasını kesmek başka. 4 bit sökmek, 2 bit kesmek.

**Başkaları ne bulmuş?** 2024'te yarım milyondan fazla denemeyle yapılan bir çalışma da iyi yapılmış 4 bitin 8 bite yakın durduğunu gösteriyor. 2 bitteki sert düşüşü ayrıca başka deney yazıları da anlatıyor.

(Sınavı ben yazdım, 40 soru küçük bir sınav. 32 ile 21 arasındaki fark şansla açıklanamayacak kadar büyük, ama 1-2 puanlık farklara bakma. 2 bitlik dosyayı başka bir ekip hazırlamış, onun da payı olabilir.)

## Hızlı mı, iyi mi?

### Hızı ne belirliyor?

Çoğu kişi işlemci sanıyor. Asıl darboğaz **bellek hızı**, çünkü model her kelime parçası için ağırlıkları baştan okuyor. Kitabın tamamını okumadan bir harf yazamayan biri gibi.

$$hız ≤ bellek\ hızı ÷ dosya\ boyu$$

Denediğim makinede bellek saniyede yaklaşık 54 GB okuyordu:

| 4 bitlik model | Dosya | Hesap: en çok | Ölçtüğüm | Kelime olarak |
|---|---|---|---|---|
| **E2B** | 2,8 GB | 19 | **19,3** | saniyede 9 kelime |
| **E4B** | 4,6 GB | 12 | **11,3** | saniyede 5 kelime |
| **12B** | 7,0 GB | 8 | **4,7** | saniyede 2 kelime |

(Hız, saniyede kelime parçası, yani token. Türkçede denediğim metinde bir kelime ortalama 2,2 parça tuttu.)

**Ne anlıyoruz?** Rahat okumak için saniyede 3-4 kelime yeter. Küçük ikisi senden hızlı yazıyor, büyüğü bekletiyor. Ekran kartının belleği çok daha hızlı okuyor. Model oraya sığıyorsa, yayımlanan tahminlere göre hız 4-8 katına çıkabiliyor. (Bunu ben ölçmedim.)

**Beklemediğim şey:** 2 bitlik dosya daha küçük olduğu hâlde 4 bitten **yavaş** çıktı, 9'a karşı 19. Bu kadar sıkıştırılmış sayıyı açmak da iş istiyor. Küçük modellerde bunu başka ölçümler de görmüş. Yani 2 bit hem bozuk hem yavaş.

### Küçük model işime yarar mı?

Üç boyu da aynı sınava soktum, hepsi 4 bit: **32, 34, 36.** Büyüdükçe biraz iyileşiyor, ama fark küçük sınavda kesin konuşturacak kadar değil. Asıl ders, yanlışların **türünde:**

| İşin | Küçük yerel model |
|---|---|
| Metni özetle, düzelt, sınıflandır, taslak yaz | 🟢 bilgi senin metninde, işini görür |
| Basit hesap, tablo okuma | 🟡 çoğunu yapıyor, kontrol et |
| "Bana şunu anlat", güncel bilgi, hukuk, sağlık | 🔴 emin emin yanlış söyleyebilir |

En küçüğü "Tanesi 15 liradan 7 ekmek, 200 lira verdim" sorusuna 95 yerine 115 dedi. Van Gölü'nde üçü de takıldı.

### Kendi bilgisayarımda bilgim gerçekten evde mi kalıyor?

Model dosyası tek başına internete bağlanmaz, yalnızca sayılardan oluşuyor. [Kişisel bilgi yazısındaki](#/kisisel-veri) çekmece, bu kez **senin çekmecen.** Ama modeli çalıştıran **program** ayrı bir şey. En bilinen ikisinin kendi sayfalarına göre:

| Program | Evde kalan | Dışarı gidebilen |
|---|---|---|
| **Ollama** | sorun ve cevaplar | cihaz bilgisi, IP adresi, hangi modeli indirdiğin; **bulut modeli** seçersen sohbet de |
| **LM Studio** | sorun ve cevaplar | güncelleme ve model arama istekleri; **bulut hizmetini** kullanırsan içerik de |

Yani listede yanında "cloud" yazan bir model seçersen artık yerel çalışmıyorsun.

**Kendi sınavın:** interneti kapat, bir soru sor. Cevap geliyorsa model gerçekten evde çalışıyor. İş yerinde yine de kuralı sor, çünkü bilgisayar senin olsa da **veri şirketin** olabilir.

### Nereden başlamalı?

1. **Belleğine bak.** Windows'ta Görev Yöneticisi → Performans → Bellek.
2. Hazır bir program kur. **LM Studio**'da her şey pencerelerle, komut yazmıyorsun. **Ollama** da kolay kuruluyor, komut sevenlere daha yakın.
3. **Sığanın bir küçüğüyle** başla, 4 bitlik sürümü seç.
4. Kendi işinden on örnekle dene, sonra büyüt.

| Belleğin | Başlangıç (Aralık 2026) |
|---|---|
| **8 GB** | Gemma 4 E2B, 2,8 GB |
| **16 GB** | Gemma 4 E4B, 4,6 GB; sabrın varsa 12B, 7,0 GB |
| **32 GB** | gpt-oss-20b, 12,1 GB |

(Bu tablo çabuk eskir, yukarıdaki hesap eskimez. Dördünün de lisansı Apache 2.0, yani ticari kullanıma açık. gpt-oss'u kendim denemedim.)

Başlıktaki sorunun cevabı: **büyük ihtimalle kaldırır**, küçük bir modeli. Dev modelin yerine geçmez, ama evden çıkmaması gereken bir metin için yeterli olabilir.

> Önce sığıyor mu, sonra hızlı mı, en son iyi mi. Bu sırayla sor.

## Elinin altında dursun

### Bu konunun sözlüğünde neler var?

| Formül | Ne söylüyor? |
|---|---|
| $bellek ≈ ağırlık × bayt × 1,2$ | sığar mı? |
| $hız ≤ bellek\ hızı ÷ dosya\ boyu$ | en iyi durumda ne kadar hızlı? |

| Terim | Anlamı |
|---|---|
| **Ağırlık** (parameter) | modelin öğrendiği sayılardan biri |
| **B** (billion) | milyar; 12B = 12 milyar ağırlık |
| **Nicemleme** (quantization) | ağırlıkları daha az bitle yazmak |
| **RAM** ve **VRAM** | bilgisayarın belleği ve ekran kartının belleği |
| **Token** | kelime parçası |
| **GGUF** | yerel programların kullandığı dosya türü |
| **Uzman karışımı** (MoE) | büyük yer kaplayan, ama her seferinde az ağırlık okuyan model |

### Nereden okuyabilirim?

- **Google**, [Gemma 4 E2B model kartı](https://huggingface.co/google/gemma-4-E2B-it). Lisans ve ağırlık sayısı burada.
- **OpenAI**, [gpt-oss-20b model kartı](https://huggingface.co/openai/gpt-oss-20b).
- **ggml-org**, [denediğim dosyalar](https://huggingface.co/ggml-org/gemma-4-E2B-it-GGUF). Her sürümün gerçek boyu.

- **Kurtic ve arkadaşları (2024)**, [Give Me BF16 or Give Me Death?](https://arxiv.org/abs/2411.02355). Sıkıştırmanın bedelini yarım milyondan fazla denemeyle ölçen çalışma.
- **TurkBench (2026)**, [Türkçe sınavı](https://arxiv.org/abs/2601.07020). 8.151 soru, benim 40 sorumun ciddi hâli.
- **Gizlilik sayfaları:** [Ollama](https://ollama.com/privacy), [LM Studio](https://lmstudio.ai/app-privacy).

Bir modeli indirmeden önce **kendi kartına** bak. Dosya boyu ve lisans orada yazıyor, haberlerde çoğu zaman yazmıyor.

### Kendim nerede denerim?

{{iframe ../blog/sim/index.html#yerel 400}}

16 GB'ı seç, 12 milyarda dur, bitleri tek tek dene. Sonra bellek hızını artır.

**İlgili sayfa**

- **[Yerel model donanım rehberi](../yapay-zeka/harita/yerel-model-donanim.html):** hangi model kaç GB, uzun tablo.

**Kodla dene**

Kendi belleğini yaz. 4 bitle en çok kaç milyar ağırlık sığıyor?

```
bellek = 16                   # GB, kendi bilgisayarın
bos = bellek - 4              # sistem ve açık programlar
for bit in (16, 8, 4):
    print(bit, "bit: en çok", int(bos / (bit / 8 * 1.2)), "milyar ağırlık")
```

(Ölçümler: 4 işlemci çekirdekli, 15 GB bellekli, ekran kartsız bir bulut makinesi; llama.cpp. Senin bilgisayarında hız farklı çıkar, sığma hesabı değişmez. Dosya boylarını ve lisansları Hugging Face'teki kartlardan aldım. Programların gizlilik satırlarını, ekran kartı hızını ve başka ölçümleri Gemini araştırdı; makalenin özetini kendim okudum.)
