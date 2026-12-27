# AI Simülasyon Sitesi — proje notları

Türkçe, tek sayfalık (statik HTML/CSS/JS, build adımı yok) bir AI/ML eğitim
sitesi. Ana dosyalar: `index.html` (tüm ders modülleri + Yol Haritası +
AIpedia + sidebar, tek dosyada `<div class="model" id="model-...">` bloklar
halinde), `js/app.js` (Yol Haritası/tech-tree + sidebar + genel sayfa
mantığı), `js/lesson-*.js` (belirli derslerin simülasyon kodu), `css/style.css`.
GitHub Pages'ten `main` dalından yayınlanır.

## NİHAİ HEDEF (kullanıcı, 2026-11-11) — yön kaybolmasın

Bu site tek başına bir "yapay zekâ sitesi" olarak kalmayacak; kullanıcının
**kişisel blog / öğrenme alanı**nın ilk parçası: çalışmalarını, projelerini,
öğrendiklerini ve düşüncelerini, bu tür canlı simülasyonlarla birlikte
paylaşabileceği bir yer. Sıra: **yapay zekâ → computer science → elektrik-
elektronik → fizik → biyoloji …**, her biri **şimdiki sistemle** (Yol Haritası
ağacı + 8 aşamalı ders şablonu + sahneli simülasyon kalıpları + testler).

- **AI bir "çatı" DEĞİL.** Alanlar birbirinin altında değil, **birbirinden
  bağımsız**; ama birbirini **besler** (ortak zemin: bilim). Alanlar arası
  geçiş/atıf olabilir, hiyerarşi yok.
- **Mimari sonuç (henüz yapılmadı, acele etme):** bugünkü tek dev `index.html`
  alan başına çoğaltılamaz; ileride ortak **motor** (ağaç, ders şablonu, sahne
  oynatıcıları, test) ile alana özel **içerik** ayrılacak, üstüne basit bir ana
  sayfa/blog katmanı gelecek. Dosya bağlantıları göreli kalsın ki taşınabilsin.
- **Domain henüz yok**; site GitHub Pages'te (`main`). Adres yapısı (tek depo mu
  çok depo mu, depo adı) ikinci alana geçmeden netleştirilecek; depo adı
  değişirse eski bağlantılar kırılır.
- **Yakın plan (kullanıcı):** (1) yapay zekâ sitesini bitir (ya da şu haliyle
  yeter) ve **genel siteyi LinkedIn'de paylaş**; (2) ardından **2–3 günde bir**
  tek tek dersleri özel olarak paylaş. Bu yüzden her ders kendi başına
  paylaşılabilir/okunabilir olmalı (güçlü Giriş + Hikâye, doğrudan bağlantı:
  `index.html#ders=KEY`), ve site herkese açık olduğundan kişisel notlar/hedefler
  (ör. "makaleyi okuyabilmek") site metnine yazılmaz.

## Ders modülü içerik şablonu (devam eden bir iş)

Kullanıcı tüm ders modüllerinin (Yol Haritası'ndaki her düğüm = bir ders)
genel olarak şu 6 maddelik akışı izlediğini/izlemesi gerektiğini tarif etti:

1. **Giriş** — bir görsel + konu hakkında kısa açıklama
2. **Hikâye** — modülün/kavramın keşif hikâyesi
3. **Gerçek Hayatta Nerede** — kısa örnek kartları
4. **Nedir & Nasıl Çalışır** — ne olduğu, neden ihtiyaç duyulduğu, kısaca nasıl çalıştığı
5. **Simülasyon** — etkileşimli/canlı kısım
6. **Kendini Test Et** — soru-cevap accordion'ları

Bunun dışında kalan, konuyu uzatan/derinleştiren her şey ayrı bir
**➕ Ekstra / Derinleşme** kümesinde toplanıyor — sıradaki her modülde bu
küme (varsa) her zaman **5'ten sonra, 6'dan hemen önce** yer alır, tutarlı
bir "1→2→3→4→5→Ekstra→6" sırası için.

**Uygulama şekli**: her küme `.tpl-cl` bileşeniyle (bkz. `css/style.css`
— `.sechead.rnn-toggle`/`.rnn-secbody` ile birebir aynı toggle mekaniği,
ayrı bir sınıf adıyla ki sol panel alt-navigasyonu — `.sechead` tabanlı —
bu kümelerle kirlenmesin) açılıp kapanabilen, aşamaya göre renkli
(1-mavi, 2-turuncu, 3-yeşil, 4-mor, 5-camgöbeği, 6-kırmızı, ekstra-noktalı
gri) bir kutuya sarılıyor. Varsayılan durum **hepsi kapalı** (kullanıcı
tercihi, güncellendi — HTML'de her `.tpl-head`/`.tpl-body` çifti baştan
`closed` sınıfıyla geliyor; `js/lesson-linreg.js`'teki tek satırlık toggle
bunu açar/kapar). Önceki "hepsi açık" kararının gerekçesi olan
canvas/Three.js yanlış boyutlanma riski kontrol edildi: sayfadaki
canvas'lar sabit `width`/`height` HTML özniteliğiyle çiziliyor (konteyner
`clientWidth`'ine bakmıyor) ve tek istisna olan 3B kayıp yüzeyi
(`initLoss3D`, `js/app.js`) zaten sayfa yüklenişinde `.model` katmanı
`display:none` iken tek seferlik kuruluyor — yani tpl-cl açık/kapalı
durumundan bağımsız olarak hep aynı sabit-boyut fallback'i kullanıyor;
tpl-cl'nin kapalı gelmesi ek bir regresyon yaratmıyor. Bir modülde bir küme
hiç yoksa, o küme yine de boş bir `.tpl-cl` olarak eklenir, kırmızı
`<span class="tpl-empty-tag">BOŞ — eklenebilir</span>` rozeti ve
`.tpl-empty` içinde neyin eklenebileceğine dair kısa bir not taşır —
eksiklik gizlenmiyor, görünür kılınıyor.

JS tarafı: `js/lesson-linreg.js` içinde (adı yanıltıcı olsa da bu dosya
TÜM sayfalar için globaldir, `.acc-head`/`.sechead.rnn-toggle` gibi genel
toggle'ları da burada kuruyor) `.tpl-head`/`.tpl-body` için
`.sechead.rnn-toggle` ile aynı mantıkla bir click listener var.

**Şu ana kadar uygulanan yer**: sadece **Temeller Çağı** — ve orada da
sadece **Lineer Regresyon** ile **Aktivasyon Fonksiyonları**. **Yapı
Taşları** (mat) bilinçli olarak DIŞARIDA bırakıldı — o sayfa 6 maddelik
akışa uymuyor, kategori→modül→alıştırma şeklinde ayrı bir "ders kitabı"
yapısında (kendi `.acc-category`/`.acc-module` sistemi var).

**Sıradaki plan** (kullanıcı açıkça "bunu bütün çağlara sırayla
uygulayacağız, istendiğinde hatırla" dedi): aynı `.tpl-cl` şablonu
sırayla diğer çağlara/modüllere de uygulanacak — Nöral Çağ (Neural
Network, RNN/BPTT), Dizi Modelleme Çağı (Vanishing/Exploding, LSTM/GRU,
Kelime Temsili, Seq2Seq), Transformer Çağı (Self-Attention, Multi-Head,
Transformer Bloğu), vb. Her modülde önce mevcut içerik hangi kümeye
denk düştüğü tespit edilmeli (genelde zaten yakın bir sırada duruyor,
sadece sınır çizmek yeterli oluyor), varsa "ekstra" bir tanjant varsa o
5'ten sonra 6'dan önceye taşınmalı, eksik kümeler için boş+notlu
placeholder eklenmeli. Bu iş her modülde ayrı bir PR olarak, kullanıcıyla
birlikte (kullanıcı içeriği tekrar ederken/incelerken) ilerliyor —
tek seferde tüm siteyi otomatik dönüştürmeye kalkma.

**Kapsam güncellemesi**: ilerleyiş katı bir "çağ sırasıyla ileri" akışı
değil — kullanıcı Temeller Çağı ile Nöral Çağ arasında "git gel"
yapabileceğini belirtti (bir çağ bitmeden diğerine geçip geri dönmek
normal). Şu an aktif odak: kullanıcı **RNN (BPTT)** modülünün içeriğini
kendi düzenliyor/düzeltiyor; o modülde oturttuğu düzeni netleştirdikten
sonra bu düzeni hem GERİYE DÖNÜK olarak diğer (zaten işlenmiş) modüllere
hem de İLERİYE doğru **LSTM/GRU**'ya entegre edeceğiz. Yani RNN, Nöral
Çağ'ın geri kalanı için de bir şablon/referans noktası olacak — RNN'de
netleşen yapıyı bekleyip ona göre hareket et, aceleyle tahmin ederek diğer
modüllere uygulamaya başlama.

**Güncelleme — XOR'un 5️⃣ Simülasyon'u da bir referans noktası oldu**:
kullanıcı uzun bir oturumda **XOR modülünün geri yayılım kartlarını**
(RNN kart anatomisinden esinlenerek) baştan ayrıntılandırdı ve
"taslağı XOR üzerinden kuracağız, bu sayfayı en son haline getirip
burası için özel bir şablon yazacağız — şu anki 6 maddelik şablonun
5. maddesinin (Simülasyon) güncellenmiş, daha ayrıntılı hâli" dedi.
Yani plan: **önce XOR sayfasını kendi içinde tamamla, sonra bu yapıyı
resmî bir alt-şablon olarak yaz** (RNN ile aynı ilişki — bekle, netleş,
sonra genelleştir; aceleyle diğer modüllere taşımaya kalkma).

XOR'un geri yayılım kartlarında şu ana kadar oturan somut bileşenler
(gelecekte şablonlaştırılacak envanter):
1. **Kart başlığı `.xe-formul`** — kartın en üstünde, o kartın hesapladığı
   halkanın MathJax formülü duruyor (RNN'deki gibi; eski `girdi:/çıktı:`
   makine-dili şeridi `.xe-flow` kaldırıldı).
2. **Canlı tek satır `.xe-head-eq`** — RNN'deki `.rc-card` mantığının
   aynısı: `sembol = yerine konmuş sayılar = sonuç`, epoch ilerledikçe
   güncelleniyor; hemen altında "💡 Ne öğrendik" callout'u.
3. **`#xeTreeWrap` — bütün geri yayılımı gösteren TEK ağaç**: kartların
   ÜSTÜNDE, gövde (L→p→z_y) + z_y'de dallanma (çıktı ağırlıkları + gizli
   nöronlar) + yapraklar (dokuz gradyan, canlı). `.acc` ile açılıp
   kapanabilir (varsayılan açık), başlıkta sağ üstte **⛶ tam ekran**
   düğmesi (`.xt-full` — `position:fixed; inset:0`, Esc/✕ ile kapanır,
   Esc önce açık pop-up'ı kapatır, sonra tam ekrandan çıkar).
4. **Türetme pop-up'ları (`data-pop` + `.xt-src`)** — ağaçtaki her
   ok/kutu ve kart başlığındaki her formül üstüne gelince (tıklayınca
   sabitlenir) o türevin K1–K6 kurallarıyla adım adım nasıl bulunduğunu
   gösteriyor; sonunda **"🔗 Peki gradyan buradan nasıl çıkıyor?"**
   bloğuyla türevden gradyana geçişi (çarpma + dört noktanın ortalaması)
   canlı sayılarla tamamlıyor — bu son adım, kullanıcının "türev ile
   sonuç arasında bir boşluk var, bir anda geçmiş gibi oluyor" tespitiyle
   eklendi, atlanmamalı.
5. Paylaşılan **K1–K6 türev kuralları** kutusu, hem kart detaylarından
   hem pop-up'lardan referans veriliyor.
6. Her şey responsive (dar ekranda taşmıyor, tablo/agaç yatay kaydırılır)
   ve canlı (epoch ilerledikçe hem kartlar hem ağaç hem pop-up'lar
   güncellenir).

**Önemli site-geneli ders (bugün yaşandı)**: sayfadaki görünen
`v202X-XX-XX HH:MM TR` sürüm etiketini güncellemek, script/stylesheet
etiketlerindeki `?v=` cache-bust parametresini OTOMATİK güncellemiyor
— ikisi ayrı sistemler. `index.html`'de her ikisi de aynı damgayı
taşıyor (`<script src="...js?v=YYYYMMDDHHMM">` ve görünen metin); bir
JS/CSS dosyası değiştiğinde **ikisi de aynı anda** bump edilmeli, yoksa
GitHub Pages'in önbellek penceresinde kullanıcılar eski JS'i çalıştırmaya
devam eder ve yeni özellik "hiç çalışmıyormuş" gibi görünür (bkz. git
geçmişi — tam ekran düğmesinin ilk PR'ı tam da bu yüzden canlıda
çalışmadı).

## Zincir Kuralı modülü (Türev Kuralları → Modül 4) — sahne güncellemeleri

Türev Kuralları kategorisinin içerik denetimi (kullanıcı "örnekleri
incele, gereksiz/fazlalık var mı, rakamlar doğru mu" dedi) sonucunda
Zincir Kuralı modülünün "Sahne 1" ve "Sahne 3" sahneleri sırayla
güncellendi:

1. **Sahne 1 — bisiklet vitesi → canlı f(g(x))=(2x+1)³ örneği (PR
   #274)**: eski "Sahne 1 — Bisiklet vitesi" (`gears()` IIFE,
   `js/lesson-turev.js`) ile "Sahne 2 — Döviz zinciri" aynı fikri
   (zincirleme oranların çarpımı) iki farklı senaryoda tekrarlıyordu,
   hiçbiri gerçek bir bileşke fonksiyonu türetmiyordu. Bisiklet sahnesi
   kaldırıldı, yerine **teğet çizgisi canlı gösteren** bir sahne geldi
   (`chainLive()` IIFE): `x` kaydırılabilir, iç halka `g(x)=2x+1`, dış
   halka `f(u)=u³`, zincir kuralıyla `dy/dx = f′(g(x))·g′(x)` canlı
   hesaplanıp sarı teğet çizgisi olarak çiziliyor. Bisiklet sahnesindeki
   değerli "vanishing gradient / 0.25²⁰≈10⁻¹²" içgörüsü SİLİNMEDİ, daha
   doğal bir yerine (Sahne 3 — Sigmoid'in callout'u) taşındı.
2. **Sahne 1'e h→0 doğrulaması eklendi (PR #275)**: kullanıcının
   "y=2x+1³'te direkt eğimi bulsak" sorusuna verilen yanıttan (x=1'de
   sembolik türev = limit tanımı = 54, ikisi de eşleşiyor) esinlenerek,
   aynı sahnenin İÇİNE (id'siz, `border-left:3px solid #5aa0e0` ile
   ayrılan) bir doğrulama alt-bloğu eklendi: `h` kaydırılabilir, sekant
   eğimi `(y(x+h)-y(x))/h` canlı hesaplanıp `h→0` yaklaşırken sembolik
   türeve yakınsadığı gösteriliyor.
3. **Sahne 3 (Sigmoid zinciri) — MathJax açıklama paneli (PR #276)**:
   canvas üzerindeki düz-metin kutucuklar (z→u=e⁻ᶻ→s=1+u→σ=1/s) hangi
   işlemin neyle çarpıldığını göstermekte yetersizdi ("karışık kutucuklar
   birbirine girmiş, mathjax kullanmazsan anlaşılmıyor" — kullanıcı
   geri bildirimi). Canvas'ın sağındaki boş alana gerçek MathJax'lı bir
   panel eklendi: üç halkanın sembolik yerel türevleri + zincir kuralı
   formülü + z kaydırıldıkça canlı güncellenen sayısal yerine-koyma
   satırı (`#tzSigLive`, `js/lesson-turev.js`'teki `sig()` IIFE'sinde
   `requestAnimationFrame` ile debounce'lanmış `MathJax.typesetClear`+
   `typesetPromise` çağrısı — `js/app.js`'teki `typesetMath()`/`.dt-tree`
   deseniyle aynı mantık).
   - **Mobil ders**: canlı formülün render edilen SVG'si mobil (375px)
     panel genişliğini aşıyor, site-geneli `mjx-container{overflow-x:
     auto; max-width:100%}` kuralı (`css/style.css` satır 17) yüzünden
     kesilmiş GÖRÜNMÜYOR, sadece görünmeyen/kolay-gözden-kaçan bir iç
     mini-kaydırma-çubuğunun ardında saklanıyor — `scrollWidth`/
     `clientWidth` gibi yüzeysel DOM kontrolleri bunu yakalamıyor, gerçek
     `<svg>` `getBoundingClientRect()` genişliğini konteynerinkiyle
     karşılaştırmak gerekiyor. Düzeltme iki parçalı: (a) tek satırlık
     formül ikiye bölündü (çarpanlar / sonuç), (b) `#tzSigLive
     mjx-container` için `@media(max-width:720px)` içine (satır ~570)
     `font-size:75% !important` eklendi (`.xe-cards .eq mjx-container`
     ile aynı scoped-font-size deseni, satır ~758).
4. **Sahne 3 — canvas'ı sil, kanıt notlarıyla AYNI dış/iç anlatısına
   geç (PR #280 → PR #290)**: PR #276'nın MathJax paneli (madde 3)
   z→u=e⁻ᶻ→s=1+u→σ=1/s dört-halkalı bir zincir kullanıyordu — ama
   `.afx` sistemi (bkz. aşağıki not) kurulunca sigmoid'in kanıt
   notları σ(z)=(1+e⁻ᶻ)⁻¹ yazıp **sadece dışın türevi × içinin türevi**
   (iki parça, u/s YOK) diyordu. PR #280'de canvas'ın YANINA `.afx-mount
   data-fn="sigmoid"` eklendi ama canvas'ın KENDİSİ (hâlâ u/s dilinde)
   dokunulmadan kaldı — iki farklı anlatı aynı sahnede yan yana durmaya
   devam etti. Kullanıcı "elle kağıtta çözdüm ama buraya bakınca hiçbir
   şey anlamıyorum" deyince kök neden netleşti: **canvas'ın KENDİSİ**
   sorunluydu, sadece yanına doğru anlatıyı eklemek yetmemişti. PR
   #290'da canvas TAMAMEN kaldırıldı (kutu/ok çizimi zaten hiçbir eğri/
   grafik çizmiyordu — salt metin içeriyordu, MathJax'e taşınınca
   kayıp olmadı) — yerine `.afx-rule` kutusunun 2-3-4. adımlarıyla
   (dışın türevi / içinin türevi / çarp) BİREBİR aynı formülleri
   canlı sayılarla gösteren bir MathJax paneli geldi, hiç u/s
   kullanmadan. **Ders**: bir sahnenin YANINA doğru referans içerik
   eklemek (afx-mount), sahnenin KENDİ ana gövdesindeki eski/çelişen
   anlatıyı otomatik düzeltmiyor — ikisi aynı sayfada yan yana kalırsa
   kullanıcı için "iki farklı ders" gibi görünüp kafa karıştırıyor;
   yeni bir referans eklerken ESKİ içeriğin onunla tutarlı olup
   olmadığı da ayrıca kontrol edilmeli.
5. **σ(z) adımı eksikti (PR #292)**: PR #290'ın yeni panelinde
   "✅ Kontrol — σ(1−σ)" satırı σ ve 1−σ sayılarını gösteriyordu ama
   bu sayıların NEREDEN geldiği (σ(z)'nin kendisi) panelde hiçbir yerde
   AYRI bir adım olarak hesaplanmıyordu — dışın/içinin türevi adımları
   sadece `(1+e⁻ᶻ)` üzerinden gidiyordu, σ hiç görünmüyordu. Kullanıcı
   ekran görüntüsüyle "bu sayılar nereden geliyor?" diye sorunca fark
   edildi. Düzeltme: panelin başına `🧮 Önce σ(z) — ileri geçişte
   zaten hesaplanan değer` adımı eklendi, Kontrol satırı da
   `σ(1−σ)=σ×(1−σ)` açılımıyla o adıma açıkça bağlandı. **Ders**: canlı
   (z'ye göre güncellenen) bir panelde SONRAKİ bir adımda kullanılan
   HER sayının, panelin kendi İÇİNDE daha ÖNCE bir yerde AÇIKÇA
   hesaplanmış/gösterilmiş olması gerekir — "bu değer zaten ortada"
   varsayımı (ör. σ'nin ileri geçişte hesaplandığı bilgisi) izleyici
   için GEÇERSİZ, ekranda görünmeyen hiçbir sayı "biliniyor" sayılamaz.
6. **Panelin 5 adımı kapanır/açılır yapıldı, hepsi başlangıçta kapalı
   (PR #296)**: kullanıcı "bu sorularda kapanır açılır olsun, hepsi
   başlangıçta kapalı gelsin" dedi (bu panelin ekran görüntüsüyle —
   önce "Kendini Test Et"teki `.acc-soru` kutularına dair sanıldı,
   zaten 34/34 kapalı/collapsible olduğu doğrulanıp kullanıcıya
   bildirildi; kullanıcının ikinci, daha spesifik ekran görüntüsü asıl
   hedefin BU panel olduğunu netleştirdi). Panel z kaydırıcısıyla canlı
   güncellendiği (madde 5) için doğrudan `read.innerHTML` = madde 5'in
   ürettiği HTML dizesini her `input` olayında YENİDEN yazmak, dizenin
   içinde hep hardcoded `closed` sınıfı olduğundan kullanıcının az önce
   açtığı bir kutuyu her sürüklemede otomatik geri kapatırdı. Çözüm:
   `js/lesson-turev.js`'teki `sig()` IIFE'sinde 5 `.afx-head closed`/
   `.afx-body closed` kutusu (id'leri `tzSig-s0`..`tzSig-s4`) SADECE BİR
   KEZ, IIFE kurulurken inşa edilip `stepEls` dizisinde önbelleğe
   alınıyor; `render()` artık dıştaki `.afx-head`/`.afx-body`'ye hiç
   dokunmadan sadece bu 5 yaprak div'in `innerHTML`'ini güncelleyip
   `typesetLive(stepEls)` çağırıyor. Toggle için yeni JS yazılmadı —
   `.afx-head`/`.afx-body` zaten `js/lesson-linreg.js`'te olay-
   delegasyonlu (global, DOM'a sonradan eklenen elemanları da kapsayan)
   bir dinleyiciyle yönetiliyordu (PR #278'den beri, `.afx-mount`
   klonları için kurulmuştu), o dinleyici bu yeni kutuları da otomatik
   kapsadı. **Ders**: canlı/periyodik güncellenen bir panele collapsible
   davranış eklerken, "iskelet" (toggle durumu taşıyan dış yapı) ile
   "veri" (her güncellemede değişen sayılar) ayrı tutulmalı — iskelet
   bir kez kurulup veri güncellemeleri sadece en İÇTEKİ yaprak
   elemanlara yazılmalı, aksi halde her güncelleme kullanıcının
   etkileşim durumunu (açık/kapalı) sıfırlar. **Not: bu madde PR #298'de
   GERİ ALINDI** — bkz. madde 7, kapsam yanlış anlaşılmıştı. Yukarıdaki
   teknik (iskelet-bir-kez/yaprak-güncelleme) genel bir desen olarak
   doğru/geçerli kalıyor, sadece BU panelde artık kullanılmıyor.
7. **Madde 6 yanlış hedefe uygulanmıştı — asıl istenen "Sahne N" sahne
   bloklarının kendisiydi (PR #298)**: kullanıcı madde 6 canlıya alınca
   ekran görüntüsüyle düzeltti: "burayı açılır kapanır değil sahne1,
   sahne2 sahne 3'ü falan onları kapanır açılır yapacaktın" — yani "bu
   sorularda kapanır açılır olsun" derken Sigmoid panelinin 5 mini-adımını
   değil, Türev ve Zincir Kuralı modüllerindeki **"Sahne N —" başlıklı
   `.pts` bloklarının kendisini** kastediyordu. `AskUserQuestion` ile
   kapsam netleştirildi: (1) TÜM "Sahne N" blokları site genelinde
   (sadece Zincir Kuralı değil), (2) madde 6'nın 5 mini-adım
   accordion'ı kaldırılıp panel PR #292'deki gibi tek akan MathJax
   metnine geri döndürülsün.
   - Site genelinde tam olarak **6 örnek** bulundu (hepsi bu iki
     modülde): Türev modülünde (`ytmod-3`) Sahne 1 (köprü), Sahne 2
     (kurabiye), Sahne 3 (en ucuz köprü); Zincir Kuralı modülünde
     (`ytmod-4`) Sahne 1 (teğet), Sahne 2 (döviz), Sahne 3 (sigmoid).
     Aynı modüllerdeki "Sahne" ETİKETİ TAŞIMAYAN `.pts` blokları (sezgi
     açılışı, "h→0 tanımı", pratik kurallar özeti) kasıtlı olarak
     DOKUNULMADI — sadece başlığı "Sahne N —" ile başlayanlar.
   - Yeni bileşen `.sahne-head`/`.sahne-body` (`css/style.css`,
     `.tpl-head`/`.tpl-body` ile birebir aynı toggle mekaniği ve
     varsayılan-kapalı deseni, ayrı sınıf adıyla). `<h3>` başlığı
     `<span>metin</span><span class="chev">▸</span>` yapısına çevrilip
     `sahne-head closed` sınıfı aldı; başlıktan sonraki TÜM içerik
     (paragraf, kaydırıcı, canvas, panel, callout — nested `.pts`/`.acc`
     alt-bloklar dahil) `<div class="sahne-body closed">` içine alındı.
     Toggle listener `js/lesson-linreg.js`'e `.tpl-head` ile aynı
     doğrudan-`querySelectorAll` desenle eklendi (bu bloklar statik HTML,
     sonradan klonlanmıyor — `.afx-head`'in delegasyon gerekçesi burada
     geçerli değil).
   - Sigmoid panelinin (`#tzSigRead`) 5 `.afx-head`/`.afx-body` mini-
     kutusu kaldırıldı, `js/lesson-turev.js`'teki `sig()` PR #292'deki
     tek-akan-metin haline geri döndürüldü — dış Sahne bloğu artık
     kendi açılıp kapandığı için panelin İÇİNDE ayrı bir toggle
     katmanına gerek kalmadı (iki seviyeli iç içe accordion, kullanıcının
     "koru, iç içe iki seviye olsun" DEĞİL "kaldır" seçeneğini seçmesiyle
     netleşti).
   - **Regresyon (geri dönüşte fark edilip düzeltildi)**: `#tzSigRead`
     PR #296'da `.afx-body` içine taşındığı için mobilde site-geneli
     `.afx-body mjx-container{font-size:82%}` kuralından faydalanıyordu;
     düz metne dönüşte bu sınıf da kayboldu, 375px'te iki formül (310px/
     265px, konteyner 243px) taşmaya başladı. Kök neden: panelin ASIL
     mobil-küçültme kuralı `.afx-body` değil, PR #292'den beri var olan
     `.afx-live mjx-container{font-size:78%}` (`css/style.css` ~satır
     632) idi — bu sınıf Phase 10'da (`#tzSigRead`'i adım-accordion'a
     çevirirken) `id="tzSigRead" style="..."` olarak sadeleştirilip
     unutulmuştu. `class="work afx-live"` geri eklenince taşma düzeldi.
     **Ders**: bir elementin class listesini "sadeleştirirken" (görünürde
     kullanılmayan bir sınıfı kaldırırken) o sınıfın media-query içinde
     SESSİZCE bir mobil davranış taşıyıp taşımadığı kontrol edilmeli —
     masaüstünde hiçbir fark yaratmayan bir sınıf kaybı, sadece dar
     ekranda ortaya çıkan bir regresyona yol açabilir.
   - `js/app.js`: `openScene()` (mini-ağaçtan bir sahneye tıklayınca
     scroll+aç) artık scroll'dan ÖNCE hedef `.sahne-body`/`.sahne-head`
     kapalıysa açıyor — aksi halde artık varsayılan kapalı gelen bir
     Sahne'ye mini-ağaçtan tıklamak, kullanıcıyı görünmeyen/gizli bir
     kutuya scroll ederdi. Aynı düzeltmenin yanında `MOD_SCENES`'teki
     `ytmod-4` Sahne 3 etiketi de PR #290'dan kalma eski (u/s dilinde)
     başlıktan güncel metne çevrildi (fark edilen ayrı bir küçük
     tutarsızlık, aynı PR'da düzeltildi).

## RNN modülü — "5️⃣ Bütün Resim" aşaması (PR #300)

Kullanıcı "biz rnn için bizim genel uyguladığımız şablonu uygulamış
mıydık uyguladıysak neden bütün resim kısmı yok rnn de" diye sordu —
inceleyince XOR ve Neural Network modüllerinin ikisinin de artık
**"5️⃣ Bütün Resim"** diye ayrı bir aşaması olduğu (1→2→3→4→Bütün
Resim→Simülasyon→Ekstra→Test, 7 aşamalı) ama RNN'in hâlâ eski 6
aşamalı yapıda kaldığı ortaya çıktı — XOR/NN'e bu aşamanın NE ZAMAN
eklendiği (hangi PR) CLAUDE.md'de kayıtlı değildi, muhtemelen bu
dosyanın kapsamadığı daha erken bir oturumda yapılmıştı.

**Kapsam/içerik kararı (`AskUserQuestion` ile netleştirildi — iki tur)**:
1. RNN'in Simülasyon'u içinde zaten var olan ama gizli/toggle'lı duran
   `.ru-acc-row` (İleri+Geri Yayılım'ın "eski/filtrelenebilir görünüm"
   diye adlandırılmış düz formül-listesi hâli — `moOldViewToggle`
   butonuyla açılıyordu, many-to-one'da varsayılan KAPALI) kullanıcının
   seçtiği "var olanı taşı" seçeneğiyle yeni aşamaya taşındı: içerik
   Simülasyon'dan çıkarılıp "5️⃣ Bütün Resim"e kondu, artık kendi
   aşamasında olduğu için gizlenmeye gerek kalmadı (toggle butonu ve
   `moOldViewOpen` state'i tamamen kaldırıldı).
2. **Düzeltme**: kullanıcı canlıya bakınca "hiç yaparken var olan bütün
   resim sekmesindeki yapılanalra bakmadın mı benziyo mu hiç" dedi —
   taşınan içerik (düz MathJax formül listesi, iki accordion) XOR'un
   gerçek kutu+ok diyagramına (`#xeTreeWrap`) GÖRSEL olarak hiç
   benzemiyordu, sadece kavramsal olarak örtüşüyordu. İkinci bir
   `AskUserQuestion` ile "XOR tarzı diyagrama çevir" onayı alındı,
   içerik XOR'un `.xf-*`/`.xt-*` bileşenleri yeniden kullanılarak
   gerçek bir diyagrama dönüştürüldü. **Ders**: "var olanı taşı" dar
   anlamda doğru olsa bile, kullanıcı aynı anda (önceki turda) "XOR'la
   aynı üslup" emsalini göstermişse, taşınan içeriğin GÖRSEL olarak da
   o emsale benzeyip benzemediği ayrıca kontrol edilmeli — kavramsal
   eşdeğerlik görsel tutarlılığın yerine geçmiyor.

**Mimari — RNN'in zaman-tekrarlı zincirine uyarlanan XOR dili**:
- **İleri yol** (`.xf-akis`, aynı `.xf-box`/`.xf-chip`/`.xf-ok` sınıfları):
  XOR'un tek-geçişli zincirinden farklı olarak RNN 3 zaman adımını ART
  ARDA tekrarlıyor — x₁,h₀→z_h⁽¹⁾→h₁→(x₂ eklenir)→z_h⁽²⁾→h₂→(x₃)→
  z_h⁽³⁾→h₃→z_y→ŷ→L. Her ok tıklanabilir chip (`data-pop`).
- **Geri yol** (`.xt-tree`, aynı `.xt-node`/`.xt-kids`/`.xt-kid`/
  `.xt-box`/`.xt-edge` sınıfları): XOR'un 2 seviyeli DAL YAPISI yerine
  (gövde → iki bağımsız nöron dalı) RNN'de DOĞRUSAL ama DERİN bir
  "tarak" şekli var — her zaman adımında aynı dallanma tekrarlanıyor
  (bir dal o adımın gizli ağırlıklarına — W<sub>xh</sub>, W<sub>hh</sub>,
  b<sub>h</sub> — üç yaprak verir, bir dal BPTT ile bir önceki zaman
  adımına devam eder). Kök (L) ile en derin yaprak (t=1'in W<sub>xh</sub>
  katkısı) arası 9 seviye iç içe `.xt-kids` — XOR'dan çok daha derin
  ama daha dar bir ağaç; zincirin uzunluğu BPTT'nin "zaman içinde geri"
  doğasını görsel olarak da taşıyor. t=1'de h₀ sabit (eğitilebilir
  değil) olduğu için zincir orada doğal olarak sonlanıyor — W<sub>hh</sub>'nin
  t=1 katkısı (h₀=0 çarpanı yüzünden) her zaman 0, bu pop-up notunda
  açıkça belirtiliyor.
- **Toplam 11 yaprak** (W<sub>hy</sub>, b<sub>y</sub> + 3 zaman adımı ×
  {W<sub>xh</sub>, W<sub>hh</sub>, b<sub>h</sub>} = 2+9) — XOR'un "dokuz
  yaprak" kavramının doğrudan analoğu, callout'ta açıkça "W<sub>xh</sub>/
  W<sub>hh</sub>/b<sub>h</sub> her zaman adımında yeniden kullanıldığı
  için 9 kez yaprak veriyor ama gerçek gradyan üç yaprağın TOPLAMI"
  diye vurgulanıyor.
- **28 `data-pop`/`xtsrc-` türetme pop-up'ı** eklendi — paylaşılan
  `[data-pop]` motoru ve `.xt-wrap`/`.xt-full-btn` tam ekran mekanizması
  (`js/lesson-linreg.js`) SINIF/ÖZNİTELİK tabanlı olduğu için (bkz.
  üstteki Civ VII notundaki emsal) **sıfır yeni JS** gerekmeden otomatik
  çalıştı — sadece doğru `class`/`data-pop`/`id="xtsrc-KEY"` deseniyle
  HTML yazmak yeterliydi.

**JS — mevcut hesaplama kodu korunup sadece hedefleri değişti**:
`js/app.js`'teki büyük `render()` fonksiyonunda (eskiden `ruFeq1`..
`ruBeq9` id'lerini dolduran) hesaplama bloğu DOKUNULMADAN kaldı — sadece
`setTxt()` çağrılarının hedef id'leri yeni ağacın `rf*`/`rt*` kutularına
yönlendirildi (ör. `ruZ1val`→`rfzh1v`, `ruB3xval`→`rtWxh3v`). Guard da
`if($('ruFwd'))`'den `if($('rfzh1'))`'a güncellendi — eski id DOM'dan
kalktığı için guard hiç geçmiyordu, fark edilip düzeltildi.

**Diyagram↔ağaç vurgu bağlantısı yeniden kuruldu, DAHA GRANÜLER**:
Tek hücre diyagramında (`rnn-fc-right`, `#cellSvg`) bir düğüme tıklayınca
(İleri▶/◀BPTT adım butonları) `apply()` fonksiyonu önceden `ruFeq*`/
`ruBeq*` id'lerine `eq-hl-f`/`eq-hl-b` sınıfı ekleyip ilgili satırı
vurguluyordu; `buildM2o()`'daki `fSteps`/`bSteps` dizilerinin `eq:`
alanları yeni id'lere taşındı. Eski format bazı adımları (ör. hem z<sub>h</sub>
hesaplama hem b<sub>h</sub> satırı) AYNI id'de birleştiriyordu — yeni
ağaçta bunlar ayrı kutular olduğu için eşleme DAHA GRANÜLER hale geldi
(z<sub>h</sub><sup>(n)</sup> düğümü ile b<sub>h</sub> yaprağı artık
ayrı ayrı vurgulanıyor). `.xf-box`/`.xt-box` için `eq-hl-f`/`eq-hl-b`
CSS kuralı da yeni eklendi (`css/style.css`) — eskisi sadece düz `.eq`
satırları için tanımlıydı, kutu şeklindeki elemanlarda hiç çalışmazdı.
`apply()`'daki `ruFwdAcc`/`ruBwdAcc`'i açan özel kod da kaldırıldı
(o accordion'lar artık yok), yerine jenerik "Bütün Resim tpl-cl'sini
aç" mantığı kondu (vurgu, dış aşama kapalıyken görünmez olmasın diye).

**Yapısal temizlik**: Simülasyon'daki eski 2-sütunlu sürüklenebilir
düzen (`rnn-fc-left` + `rnnColResizer`, içerik taşındığı için solda
gösterecek bir şey kalmadı) HTML'den tamamen silindi, ona ait ayrı
resizer JS IIFE'si de kaldırıldı (`getElementById` zaten `null` dönüp
güvenle no-op oluyordu ama kodu da temizlemek daha doğruydu).
`rnnFwdCols`'a statik `rfc-diagram-only` sınıfı eklendi (zaten var olan
CSS kuralı — tek sütun, ortalanmış diyagram).

**Pop-up'lara eksik kalan "canlı köprü" eklendi (PR #302)**: ağaç
canlıya alınınca kullanıcı XOR'un `∂L/∂p` pop-up'ını örnek gösterip
"daha ayrıntılı, sen çok kısa anlatmışsın" dedi. Kök neden türetme
METNİ değildi (RNN'in çoğu türevi zaten tek-adımlı K3 uygulaması,
XOR'un `Lp` gibi çok-adımlı cebirsel örneklerinden doğal olarak daha
kısa) — eksik olan, XOR'un HER arka-plan pop-up'ının sonunda olan ama
RNN'e hiç taşınmamış **"🔗 Peki gradyan buradan nasıl çıkıyor?"**
canlı sayı köprüsüydü (`js/lesson-xor-epoch.js`'teki `zin()`/`ara()`/
`yaprak()` deseni, `[data-zincir]` hedefli, her `render()`'da
`.xp-zin` elemanlarının `innerHTML`'ini günceller). RNN'in 19 arka-
plan pop-up'ının hepsine `<div class="xp-zin" data-zincir="r_KEY">`
eklendi, `js/app.js`'e aynı `zin()`/`ara()` + RNN'e özgü yeni bir
`uclu()` yardımcısı kondu. **Fark**: XOR 4 örneğin (batch) ORTALAMASINI
gösterirken, RNN'de tek örnek var ama aynı ağırlık (W<sub>xh</sub>/
W<sub>hh</sub>/b<sub>h</sub>) 3 zaman adımında kullanıldığı için 3
katkının TOPLAMINI gösteriyor (`t=1/2/3: değer` satırları, geçerli
adım "← bu adım" ile işaretli, sonunda toplam satırı). **Ders**:
"daha ayrıntılı olsun" geri bildirimi otomatik olarak "metni uzat"
anlamına gelmiyor — önce XOR'un referans örneğindeki YAPISAL
bileşenleri (burada: türetme + canlı-sayı-köprüsü, iki ayrı parça)
tek tek karşılaştırıp HANGİ parçanın eksik olduğunu tespit etmek
gerekiyor; RNN'in türetme metni zaten yeterliydi, eksik olan tamamen
farklı bir bileşendi (canlı köprü).

**İleri yola da aynı köprü eklendi (PR #304)**: kullanıcı PR #302
canlıya alınınca "z_y'nin üstüne geldiğimde z_y hangi çarpımlarla
oluştu yazsın, bu attığım örnek gibi ama daha ayrıntılısı" dedi —
PR #302 SADECE geri yayılım (`.xt-*`) pop-up'larına canlı köprü
eklemişti, ileri yol (`.xf-*`) pop-up'ları (z_h⁽¹⁾, tanh, z_y, ŷ, L
— 9 tanesi) hâlâ sadece formül+açıklama seviyesindeydi, XOR'un KENDİ
ileri yol pop-up'ları da zaten hiç canlı köprü taşımıyordu (incelenince
`xtsrc-f_zh`/`f_zy` gibi `.xp-zin` div'lerinin HTML'de durduğu ama
hiçbir JS'in onları doldurmadığı görüldü — XOR'un kendisinde de eksik/
yarım kalmış bir yer, RNN için örnek alınmadı). İleri yolun 9
pop-up'ına **"📐 Şu anki sayılarla nasıl hesaplanıyor?"** başlıklı
(geri yayılımın 🔗 ikonundan kasıtlı olarak farklı, 📐 ikonuyla) bir
köprü eklendi — her biri o değerin HANGİ çarpım/toplamlardan oluştuğunu
gerçek sayılarla gösteriyor (ör. `z_y = W_hy·h₃ + b_y = (0.80)(0.588)
+ 0.20 = 0.670`). `js/app.js`'te `zinF()`/`araF()` adıyla (geri
yayılımın `zin()`/`ara()`'sından ayrı, çünkü farklı bir kod bloğunda,
ileri yol değerlerinin hesaplandığı yerde çalışıyor) zaten hesaplanmış
değişkenler (`rz1`, `rh1`, ... `ryhat`, `rL`) yeniden kullanılarak
yazıldı, yeni hesaplama eklenmedi.

**Bütün Resim'e sıkıştırılmış canlı devre diyagramı (PR #306)**: kullanıcı
ağacın boş alanına mimariyi sıkıştırıp oradan görsel olarak da
çalıştırabilmeyi istedi. `AskUserQuestion` ile netleşti: kapsam = SADECE
devre diyagramı + İleri▶/◀BPTT (eğitim döngüsü ▶⏩■↺ + iterasyon/maliyet
kapsam dışı — Bütün Resim tek örneği gösteriyor, çok-epoch eğitim oraya
uymuyor); yerleşim = ileri yol satırının altı, geri yol başlığının üstü
(`.bp-live`). **Mimari**: Simülasyon'daki `#cellSvg` IIFE'si
`rnnCellInit(P)` fabrikasına çevrildi (`js/app.js`), iki örnekle kuruluyor
— ikinci örnek (`bpCell*` id'leri, `pre:'bp_'`) SVG içindeki id'leri ve
`marker-end` referanslarını önekliyor (çift id olmasın) ve vurgu
aramalarını `svg.querySelector('[id="'+pre+id+'"]')` ile kendi SVG'sine
kapsıyor; ağaç/akış vurgusu (`eq:` haritası) iki örnek için ortak.
`window.__rnnCellSetMode` sadece Simülasyon örneğine bağlı (Bütün Resim
hep many-to-one). **Ders**: aynı stateful SVG+JS widget'ı ikinci bir yere
koymak için kodu kopyalamak yerine IIFE'yi parametreli fabrikaya çevirmek,
id'leri önekleyip aramaları kapsamak — iki örnek birbirinin durumunu
bozmadan tek kod yolunu paylaşıyor.

**Hücre diyagramı sadeleştirildi — dik açılı çizim (PR #308)**: kullanıcı
Stanford tarzı bir RNN hücre görseli gösterip "bizimki karmaşık, ilk başta
öyleydi sonradan bozuldu" dedi. Çapraz `ar()` okları kalktı; yerine `pl()`
(dik açılı `<path>` polyline) geldi: ana hat yatay, x aşağıdan ×Wxh ile
dirsek yapıp +'ya, bh yukarıdan, ŷ dalı çıkıştan yukarı. Aynı dil üç yerde:
Tek Hücre IIFE'si (`scSvg`) ve `rnnCellInit` içindeki `buildM2o`/
`buildM2mEq` (`cellSvg` + `bp_` kopyası). Id'ler, `hl`/`eq` eşlemeleri
değişmedi. **Ders**: satır aralığıyla toplu değiştirirken
`svg.setAttribute('viewBox',...)` gibi komşu yan satırlar sessizce
silinebilir. Devamında (bu PR) Bütün Resim canlı diyagramı ortalandı
(`.bp-live-grid .cell-diagram` flex + m2o viewBox `-25 0 950 316`) ve
sağ sütunun üstüne kapalı gelen `.bp-nota` Notasyon accordion'u eklendi.

## RNN — 5 türün hepsi için Bütün Resim (PR #310, #311, #312)

Kullanıcı Stanford'un RNN türleri tablosunu gösterip "bütün resim kısmını
bütün RNN çeşitleri için yapalım" dedi; `AskUserQuestion` ile kapsam =
**5 tür** (Tek Hücre/one-to-one, many-to-one, many-to-many Tx=Ty,
one-to-many, many-to-many Tx≠Ty), kayıp = Σ L_t. Tür seçici
(`data-rt="tek|m2o|m2mEq|o2m|dec"`) hem Simülasyon diyagramını hem
`#rnnBigPicture{Tek,M2o,M2m,O2m,Dec}` bloğunu değiştirir (`js/app.js`
switcher). Kullanıcı bundan sonra PR'ları **sormadan birleştirmemi**
istedi ("bundan sonra sorma birleştir").

- **Tek Hücre / many-to-many (Tx=Ty)**: HTML'i Python üreticileriyle
  (scratchpad'de, repoda yok) şablonlayıp `index.html`'e koyduk; ids
  `tf*/tt*` (tek), `mf*/mt*` (m2m); pop-up anahtarları `t_*`/`m_*`;
  canlı diyagramlar `rnnCellInit` ve `scInit` fabrikalarının ek örnekleri
  (`bs_`, `bq_` önekli). Tek Hücre IIFE'si `scInit(P)` fabrikasına çevrildi.
- **one-to-many / Tx≠Ty**: genel `buildSeq(cfg)` (diyagram + adımlar) ve
  `seqFill(cfg)` (canlı değer + köprüler), cfg = `{pf,T,inp[],out[]}`
  (adım başına girdi/çıktı var-yok). o2m: T=3 inp=[1,0,0] out=[1,1,1];
  dec: T=4 inp=[1,1,0,0] out=[0,0,1,1]; ids `o*`/`d*`. Ağırlıklar Tek
  Hücre kaydırıcılarıyla ortak, her türün kendi x/y kutuları var
  (`o_x1`, `d_y3`... `render` listener listesinde). Encoder-decoder aynı
  W'yi 4 kez kullanıyor (gerçekte ayrı) — sayfada not var.
- **Ağaç tasarımı**: çıktı adımlarının dalları kökten ayrılır, EN SON
  çıktılı adım ana zincirdir (BPTT); diğer çıktı dalları `↪ h_t`
  kutusuyla ana zincirdeki h_t'de toplanır (tek ağaç iki ebeveyn
  taşıyamadığı için). Çıktısız adımların h_t'si "sadece BPTT" alır.
- **Doğrulama dersi**: gradyanlar bağımsız bir sonlu-fark (finite
  difference) betiğiyle sayfadaki değerlerle karşılaştırıldı (beş ağırlık,
  iki tür, birebir) — yeni bir BPTT varyantı eklerken bunu yap.
- **Hata dersleri**: (1) `setTxt` `const` olarak tanımlanmadan önce
  kullanılan blok TDZ hatası verdi — canlı-değer bloğunu `setTxt`
  tanımından SONRA koy; (2) tek-hücre diyagramı için genişlik sınırı
  (`#bsCellSvg{max-width:480px}`) unutulunca ekranı doldurdu — yeni bir
  `.bp-live` örneğine her zaman kendi `max-width` kuralını ver.

**Tek Hücre "Geri Adım 5" yeniden yazıldı (PR sonrası)**: kullanıcı "whh
gradyanı −0.0271 bulundu, ee sonra ne oluyor, bu adım akıllıca anlatılmıyor"
dedi — kart "Zaman boyunca topla" idi ama TEK zaman adımında toplanacak bir
şey yok, vanishing örneği de varsayımsaldı; asıl "gradyan bulundu, sonra?"
sorusu (ağırlık güncelleme) kapalı bir accordion'da gömülüydü. Kart artık
**"Ağırlıkları güncelle"**: W := W − α·∂L/∂W formülü + beş ağırlığın canlı
güncellenmiş değeri (`#rcS5Rows`) + güncelleme öncesi/sonrası ŷ ve L
(`#rcS5Loss`, `render()` içinde). Eski toplama/vanishing içeriği SİLİNMEDİ,
kartın içinde kapalı bir "Zincire geçince ne olur?" accordion'una taşındı.
**Ders**: bir adımın başlığı o adımda GERÇEKTEN olan şeyi söylemeli;
kullanıcı "bu adımdan sonra ne oluyor" diye soruyorsa eksik halka genelde
bir sonraki mantıksal adımdır (burada güncelleme), mevcut metni uzatmak
değil.

**many-to-one "Geri Adım 6 — vanishing gradient, sayılarla" (`#moAdim6`)**:
kullanıcı sözel anlatımı reddedip "sayılarla görmek istiyorum, tek hücredeki
geri yayılım kartları kadar detaylı olsun" dedi (r/g harfleri
tanımlanmadan kullanıldığı için de karışıklık vardı). Kart: ① δ_t zinciri
tablosu (önceki sinyal × W_hh × (1−h²) = δ, t=3'ün %'si), ② δ'dan ağırlık
gradyanlarına tablo (dW_xh=δ·x, dW_hh=δ·h_{t−1}, db_h=δ), ③ aynı çarpanla
10 adıma tahmin + çubuk grafik (`#mo6Canvas`), 💡 canlı "Ne öğrendik".
Hepsi `render()` içinde mevcut `rdz*/dWxh*` değişkenlerinden, yeni hesap yok.
**Ders**: kavram anlatımında harf/sembol (g, r, δ) kullanmadan ÖNCE tanımla;
kullanıcı "sözel anlatma, sayıyla göster" diyorsa tablo + canlı sayı ver.

**RNN geri-yayılım pop-up'ları XOR-tarzı "yol + çarpım" köprüsüne geçti**:
kullanıcı pop-up'taki "dW_hh|t=3 = 0.0147" gibi sayıların NEREDEN çıktığını
anlamadı ("BPTT'nin kalbi diyorsun ama önceki adımdaki işlemler nasıl oldu
anlaşılmıyor, XOR'un geri yayılımına bak, hepsine entegre et"). XOR'un
pop-up'ı her halkada **yerel türev × bir önceki halkadaki gradyan = bu
halkanın gradyanı** satırını gösteriyor; RNN köprüleri sadece "üç katkının
toplamı"nı gösteriyordu. Şimdi ORTAK `rnnBridges(cfg, st)` + `rnnState(cfg)`
(`js/app.js`, `render()` içinde, `seqFill`'in yanında) beş türün hepsinin
(Tek Hücre `t_*`, many-to-one `r_*`, many-to-many `m_*`, one-to-many `o_*`,
Tx≠Ty `d_*`) geri-yayılım pop-up'larını doldurur: **📍 L'den bu halkaya
kadar adım adım** (ŷ→z_y→h→δ→BPTT→… hepsi canlı sayılarla, derin
halkalarda önceki adımların da dökümü) + **🔗 bu halka**: yerel türev ×
önceki gradyan = sonuç, yaprakta adımların toplamı. `cfg.K(name,t)` her
türün `data-zincir` anahtar adlandırmasını eşler. Eski tür-özel `zin()/zM()`
köprü kodları yerinde duruyor ama `rnnBridges` ÇAĞRISI render'ın EN SONUNDA
(`return` öncesi) yapılıyor ki onları ezsin — sıra önemli (önce koyunca
many-to-one/many-to-many'nin eski kodu geri yazıyordu). many-to-one'a eksik
olan 3 `r_zh{t}h{t-1}_from` h-kutusu pop-up kaynağı da eklendi.
**Ders**: kullanıcı "sayı nereden geldi" diyorsa köprü yalnızca SONUCU
değil, o sonuca giden ZİNCİRİN her halkasını (kaynağıyla) göstermeli.

**RNN köprüleri MathJax'e çevrildi (rnnBridges 2. tur)**: ilk sürüm köprüyü
`.xp-hes` içinde düz monospace + unicode alt indislerle yazmıştı — kullanıcı
"XOR'da MathJax var, burada hiç bir şey okunmuyor" dedi. Artık `rnnBridges`
her satırı gerçek LaTeX (`\\begin{aligned}` + `String.raw` şablonları)
olarak üretiyor (`.rb-eq`, pop-up açılınca `typesetMath` zaten çalışıyor);
satır başına tek satır `sembol = yerine konmuş = sonuç` (kalın sonuç),
tek-kaynaklı yinelenen toplam satırı yolda atlanıyor (yükseklik için),
yaprakta `\\underbrace` ile adımların toplamı. 190 RNN pop-up kaynağı bir
geçici div'e koyulup `typesetPromise` ile `mjx-merror` sayıldı (0).
**Ders**: sayfadaki bir bileşen "XOR'daki gibi" isteniyorsa görsel dili
(MathJax, aligned, kalın sonuç) de kopyala — monospace metin "aynı bilgi"
sayılmıyor.

**Ağırlık kaydırıcıları tüm RNN türlerinde ortak + canlı pop-up hatası**:
(1) kullanıcı W_hy'yi oynatmak için her seferinde Tek Hücre'ye dönmek zorunda
kalıyordu ("bütün modellerin başında olsun") — `#rcSliderPanel` (kaydırıcılar
+ α) `#rnnTypeTek` dışına, tür seçici notunun hemen altına taşındı; x/h₋₁/y
kutuları (`#rcTekInputs`) sadece Tek Hücre'ye ait olduğu için tür
değişince gizlenir (switcher). (2) W_hy kaydırılınca AÇIK pop-up'ta ham
`\\( \\begin{aligned}…` metni görünüyordu: pop-up kaynağın KLONUNU taşıdığı
için `data-zincir` özniteliği klonda da duruyor ve `render()`'ın
`querySelectorAll('[data-zincir=…]')` yazımı klonu da eziyor (typeset
edilmeden). `rnnBridges.put()` artık `#xtPop` içindeki elemanı yazdıktan
sonra `typesetClear+typesetPromise` çağırır. **Ders**: canlı güncellenen
içerik bir pop-up/klon olarak çoğaltılıyorsa, güncelleme seçicisi klonları
da yakalar — LaTeX içeren her canlı yazımda "klon açıkken" durumunu test et.

**Açık pop-up + kaydırıcı sürükleme: güncellemeyi debounce'la (`popQueue`)**:
önceki düzeltme (klonu her render'da typeset et) sürüklerken (art arda onlarca
`input`) MathJax kuyruğunu şişirdi, kullanıcı W_hh'ı sürüklerken yine ham
`\\( \\begin{aligned}` gördü. `rnnBridges.put()` artık `#xtPop` içindeki klonu
doğrudan yazmaz: `popQueue(el,html)` en son HTML'i saklar, kullanıcı ~150ms
durunca tek seferde yazıp `typesetPromise` çağırır (arada eski, düzgün render
edilmiş içerik kalır). **Ders**: canlı değişen + her değişimde yeniden
typeset edilen içerik, sürekli `input` olaylarında debounce'lanmalı.

**GERÇEK kök neden: pop-up motoru kaynağı typeset etmeden kopyalıyor
(`js/lesson-linreg.js` `ac()`)** — iki önceki "klonu typeset et/debounce"
düzeltmesi (klon-güncelleme yolu) asıl sorunu kaçırdı. `ac(el)`
`pop.innerHTML = kaynak.innerHTML` yapar ve KAYNAK (`.xt-src` içindeki
`.xp-zin`) `render()` tarafından her kaydırıcı hareketinde HAM LaTeX ile
yeniden yazılır; kaynağı kimse typeset etmediği için pop-up AÇILIRKEN ham
`\\( \\begin{aligned}…` görünür. Kullanıcı "kaydırıcıyı oynadım, SONRA pop-up
açınca bozuk" diye anlattı (pop-up kapalıyken oynama). Düzeltme: `ac()` sonunda
içerikte `\\(` kaldıysa `typesetClear+typesetPromise([pop])` + bitince
`yerlestir(el)` (yükseklik değişti). `popQueue` (açıkken sürükleme) kalıyor.
**Ders**: hata raporunu kullanıcının GERÇEK adım sırasıyla (önce kaydırıcı,
sonra pop-up aç) yeniden üret; bir önceki düzeltmeyi "geçti" saymadan önce
düzeltmenin kaldırılmış hâline karşı testin gerçekten KIRMIZI olduğunu doğrula
(`git stash` ile: raw:true → düzeltmeyle raw:false).

**Ağırlık paneli Bütün Resim'in ÜSTÜNE taşındı**: kullanıcı "kaydırıcıyı şunun
üstüne koy" dedi (Bütün Resim ağacında oynayıp sonuçları orada görmek istiyor;
panel 6️⃣ Simülasyon aşamasının içinde, kapalı ve aşağıdaydı). `#rcSliderPanel`
artık hiçbir `.tpl-cl` içinde DEĞİL — 5️⃣ Bütün Resim aşamasının hemen
önünde, her zaman görünür, iki aşama için ortak. `#rcTekInputs` (x/h₋₁/y)
hâlâ yalnız Tek Hücre'de görünür. Bütün Resim giriş metni, many-to-one
girdilerinin (x₁,x₂,x₃,y) Simülasyon→Geri Adım 5 kartında olduğunu açıkça
söyler.

**Geri Adım 6 "Ne öğrendik" metni artık duruma göre (3 rejim)**: kullanıcı
kaydırıcılarla r≈1 (sinyal %99.5) bir ayar bulunca kart HÂLÂ "t=1 yalnızca
%99.5'ini alıyor… ağ ilk girdiyi neredeyse hiç görmeden öğreniyor" diyordu —
statik vanishing anlatısı. `mo6Learn` artık `rat=|δ₁/δ₃|`'e göre dallanıyor:
<0.3 vanishing, >3 exploding, arası **dengeli (r≈1)**; ayrıca |δ₃|<0.005 ise
"sinyal zaten küçük (hata ~0 / tanh doygun) — vanishing değil" notu ekler.
**Ders**: canlı bir "Ne öğrendik" metni, kaydırıcıların ulaşabildiği HER
rejimde doğru olmalı; tek bir durumu varsayan sabit cümle, kullanıcı başka
bir rejime gidince yanlış bilgi verir.

## Aktivasyon fonksiyonu anlatım kutuları — `.afx` (PR #278)

Kullanıcı aktivasyon fonksiyonlarının anlatıldığı HER yerdeki anlatımı
kafa karıştırıcı buldu ("iç halka / orta halka / dış halka", düz metin
zincir durakları, bisiklet vitesi benzetmesi) ve örnek olarak bir başka
asistanın ürettiği biçimi gösterdi. **İstenen ritim**: numaralı kalın
başlık → düz cümlelerle açıklama → ortalanmış MathJax formülü. Bu biçim
`.afx` bileşeni olarak oturdu ve **bundan sonra türev/ispat anlatımı
gerektiren her yerde referans** alınmalı.

**Yapı**: her aktivasyon fonksiyonu için YAN YANA iki açılır kutu —
1. **📐 Türev kurallarıyla — adım adım** (altın, `.afx-rule`) — hızlı yol
2. **🔬 Limit tanımıyla kanıt — hiçbir kural bilmeden** (mavi, `.afx-lim`)

Dört fonksiyon da kapsandı: sigmoid, tanh, ReLU, Leaky ReLU.

**İki kutunun pedagojik gerekçesi** (silinmemeli): iki yol aynı sonuca
varır, AMA **ReLU/Leaky'de limit kutusu kuralların göremediği şeyi
gösterir** — \(z=0\)'da sağdan limit 1, soldan 0; eşit olmadıkları için
türev **tanımsız** (köşe). Türev kuralları bu soruya hiç giremez. Leaky'de
aynı analiz "ölü nöron çözüldü ama köşe duruyor" sonucunu verir.

**TEK KAYNAK + klon mimarisi**: anlatım yalnızca bir yerde yazılıdır —
`#model-aktivasyon` içindeki `.afx-src` blokları. Yapı Taşları'ndaki
`ytmod-6` (sigmoid), `ytmod-7` (tanh), `ytmod-8` (ReLU + Leaky)
modüllerinde sadece boş `.afx-mount` yuvaları durur; `js/app.js`'teki
`mountAfx` IIFE'si içeriği oraya **klonlar**. Aynı anlatım iki yerde ayrı
ayrı yazılmaz, zamanla birbirinden kopmaz. Klonlama kuralları:
- `.afx-src` içinde **ASLA `id` kullanma** (klonda çift id oluşur).
- Klonda `.afx-src` sınıfı sökülür ki fonksiyon seçicinin göster/gizle
  mantığı (`#model-aktivasyon .afx-src`) sadece asıl blokları hedeflesin.
- Toggle **olay delegasyonuyla** bağlanır (`js/lesson-linreg.js`) — klonlar
  sonradan DOM'a girdiği için doğrudan bağlanan listener onları görmez.
- MathJax: klon typeset'ten ÖNCE alınırsa ham `\[..\]` taşır, SONRA
  alınırsa işlenmiş SVG'yi taşır (global MJX cache'e id ile bağlanır,
  çalışır). İlk ihtimale karşı `mountAfx` açıkça `typesetPromise` çağırır.

**Simülasyon da bu anlatıma göre şekillendi**: `actWork` canlı okuması
artık düz metin değil MathJax ("sembol = yerine konmuş sayılar = sonuç",
rAF ile debounce'lanmış typeset). **ReLU/Leaky'de z tam 0 olunca** kutu
"TAM KÖŞEDESİN" deyip türevin neden tanımsız olduğunu yazar — anlatımla
simülasyon aynı noktada buluşur, bu bağ korunmalı.

**Kaldırılanlar**: bisiklet vitesi + "durak 1/2/3" zincir bloğu ve onu
süren IIFE (PR #274'te Zincir Kuralı modülünden kaldırılan bisiklet
sahnesiyle aynı gerekçe — tekrar eden benzetme), Zincir Kuralı
sahnesindeki "İç/Orta/Dış halka" etiketleri sade dile çevrildi.

**Mobil dersi (PR #276'nın devamı)**: uzun tek satırlık türetmeler 375px'te
konteyneri aşıyordu. Font küçültmek tek başına yetmedi (en uzunu 396px,
konteyner 261px). Asıl çözüm **çok satırlı `\begin{aligned}`** — hem dar
ekrana sığdırır hem adım adım daha okunur; ayrıca tanh ispatına
\(t=\tanh z\), \(T=\tanh h\) kısaltması eklenerek formüller daraltıldı.
Sonuç: dört fonksiyonun 155 formülünün tamamı 375px'te taşmıyor. Yeni
uzun formül eklerken: önce `aligned` ile kır, font küçültmeyi son çare
olarak kullan.

**Kapsam dersi (PR #280) — "her yerde" gerçekten her yer demek**:
kullanıcı `.afx`'i "her yerdeki aktivasyon fonksiyonu için" istediğinde,
Aktivasyon sayfası + Yapı Taşları'ndaki ytmod-6/7/8 modülleri (PR #278)
yeterli SANILDI ama **Zincir Kuralı modülünün kendi Sigmoid sahnesi**
(`yts-4-4`, "Sahne 3 — Sigmoid zinciri") gözden kaçtı — orada PR #276'dan
kalma eski statik "İç halka/Orta halka/Dış halka" paneli hâlâ duruyordu,
çünkü o sahne `.afx` sisteminin parçası değil, bağımsız bir canvas+panel
kombinasyonuydu. Kullanıcı ekran görüntüsüyle işaret edip düzelttirdi. PR
#280'de o statik panel kaldırılıp yerine sigmoid'in `.afx-mount` klonu
kondu (canvas + canlı okuma korundu, okuma da MathJax'e çevrildi). **Ders**:
bir bileşen "her yerde" tutarlı olsun denildiğinde, o kavramı gösteren
TÜM sayfaları tara — sadece bariz/ana sayfaları değil, ilgili konuyu
farklı bir bağlamda (burada: Zincir Kuralı'nın canlı örneği olarak)
tekrar eden yerleri de.

## "Soru N:" alıştırma kutuları — `.acc-soru` (PR #294)

Kullanıcı `.afx-box`'ların (📐/🔬) ekran görüntüsünü gösterip "sorular
daha kenarlıklı olsun, bir sorudan diğerine geçerken sorular arası
geçiş belli olsun" dedi — soru accordion'larının ince, düşük-kontrast
`var(--line)` kenarlığı bunu sağlamıyordu.

**Kapsam netleştirme**: "sorular" ifadesi belirsizdi (tek sayfa mı,
site geneli mi?) — `AskUserQuestion` ile sorulup **site genelinde
TÜM "Soru N:" accordion'ları** olarak netleşti. Site genelinde bu
formatta 34 örnek var (Yapı Taşları'nın 8 modülünde: tanh, ReLU/Leaky,
üstel/log, zincir/bölüm kuralı, kısmi türev, istatistik, trigonometri).
Lineer Regresyon gibi FARKLI soru formatı kullanan modüller ("1)
h(x)=..." tarzı, `Soru N:` DEĞİL) kasıtlı olarak kapsam dışı — kullanıcı
özellikle bu deseni belirtti, "her soru" demedi.

**Uygulama şekli**: `.acc` (site genelinde onlarca farklı bağlamda —
kategori/modül accordion'ları, AIpedia panelleri, vb. — kullanılan
paylaşılan sınıf) HİÇ değiştirilmedi. Onun yerine, `<div class="acc-head">
<span class="ac">▸</span> Soru ` deseniyle başlayan `.acc-head`'lerin
SARMALAYICI `<div class="acc">`'sini `<div class="acc acc-soru">`'ye
çeviren tek seferlik bir Python regex geçişi (`index.html` üzerinde,
34/34 eşleşme doğrulandı) ile 34 örnek işaretlendi. `.acc-soru`: mavi
tonlu çerçeve + hafif degrade zemin + öncü ❓ ikonu (`::before` ile,
HTML metnine hiç dokunmadan — ikon metne gömülü DEĞİL, salt CSS).
Aç/kapa mekanizması (`.acc-head` click delegasyonu, `js/lesson-linreg.js`)
tamamen değişmeden kaldı çünkü hâlâ aynı `.acc`/`.acc-head`/`.acc-body`
yapısı kullanılıyor, sadece ikinci bir modifier sınıf eklendi. **Ders**:
paylaşılan bir sınıfı DEĞİŞTİRMEDEN, o sınıfın belirli bir ALT KÜMESİNE
(burada: başlık metni "Soru N:" ile başlayanlar) özel stil vermek
gerektiğinde, HTML'i regex ile tarayıp ikinci bir modifier sınıf eklemek
— hem `.acc`'nin diğer onlarca kullanımını korur hem de yeni HTML
elle yazılmaz (34 örneği elle düzenlemek riskli/yorucu olurdu).

## Yapı Taşları — ilerleme ağaçları (mini-yol-haritaları)

Yapı Taşları (`#model-matematik`) kendi `.acc-category`/`.acc-module`
"ders kitabı" yapısını koruyor (yukarıdaki `.tpl-cl` şablonunun dışında,
bkz. üstteki not) ama kullanıcı buraya da ana Yol Haritası'yla **aynı
görsel dilde** (SVG kart + kablo + kilit animasyonu, `.tn`/`.te-*` stili)
ilerleme ağaçları istedi — kod olarak ana `#techSvg`'ye HİÇ dokunulmadan,
her biri kasıtlı olarak KOPYALANMIŞ, kendi id/sınıf/localStorage'ına sahip
ayrı sistemler halinde:

1. **`#matSvg`** (PR #261) — Türev Kuralları kategorisinin İÇİNDE, o
   kategorinin 4 modülünü gösteren küçük ağaç. Sınıflar `.mtn`/`.mte`,
   gradient/keyframe adları `mtnGrad*`/`mtSnake`/`mtRgbFlow`/`mtflow`/
   `mtpulse`. localStorage: `attn_mat_done_v1`. Modül eşlemesi
   `data-mat-id` HTML özniteliğiyle (MathJax textContent'i değiştirebildiği
   için metin eşleştirme KULLANILMADI). Her modülün `.acc-body`'sinin en
   üstüne JS ile enjekte edilen `.mat-done-btn` ("✓ Bu modülü tamamladım")
   ile işaretleniyor.
2. **`#ytSvg`** (PR #263) — Yapı Taşları'nın EN TEPESİNDE (6 kategori
   kartının hemen üstünde), 6 kategoriyi gösteren üst-seviye ağaç. Sınıflar
   `.ytn`/`.yte`, adlar `ytnGrad*`/`ytSnake`/`ytRgbFlow`/`ytflow`/`ytpulse`.
   localStorage: `attn_yt_done_v1` (matSvg'den tamamen bağımsız, biri
   diğerini temsil etmiyor). Önkoşul zinciri: Sayı Sistemleri → Türev
   Kuralları → {Aktivasyon Fonksiyonlarının Türevleri, İleri Konular};
   İstatistik ve Trigonometri kasıtlı olarak bağımsız/kilitsiz (kullanıcı
   onayladı). Kategori eşlemesi `data-yt-id` özniteliğiyle, her kategorinin
   `.acc-body`'sinin en üstüne `.yt-done-btn` enjekte ediliyor.

Her iki ağaç da ortak global pop-up motorunu (`[data-pop]`+`.xt-src`,
`js/lesson-linreg.js`) ve tam ekran mekanizmasını (`.xt-wrap`/
`.xt-full-btn`) kullanıyor — o kısım gerçekten paylaşılan/genel (PR #257).
Sadece SVG çizim/kilit-durumu mantığı (node/cable renk-durum CSS'i,
localStorage, `stateOf()`) her ağaçta bilinçli olarak tekrar yazılıyor.

**Bulunan ve düzeltilen site-geneli hata (PR #262)**: genel `.acc`
accordion sisteminde `.acc.open .acc-body{display:block}` kuralı boşluklu
(descendant) bir seçiciydi — bu yüzden açık bir üst `.acc` (ör. bir
kategori) içindeki TÜM `.acc-body`'leri (kendi `.open` durumundan bağımsız)
gösteriyordu; kategori açılınca içindeki modüller/`.gecis-karti`/`matSvg`
hep açık görünüyor, tıklayınca kapanmıyordu. Üç kural (`.acc-head` rengi,
ok dönüşü, `.acc-body` display) `>` (doğrudan çocuk) seçiciye çevrildi —
sitedeki TÜM `.acc` blokları zaten doğrudan çocuk yapısı kullandığı için
güvenli bir düzeltmeydi. Yeni bir ağaç/accordion eklerken bu seçici
kuralına dikkat: descendant (boşluklu) selector'lar iç içe `.acc` yapılarda
sızıntı yapar, `>` kullan.

**`#ytSvg`'nin evrimi (PR #265→#270) — GÜNCEL mimari**: `#ytSvg` PR
#265'te "kategori kartına tıkla → altında sade bir modül listesi aç"
olarak başladı ama kullanıcı geri bildirimleriyle üç kez önemli ölçüde
değişti; en son (güncel) hâli şöyle:

1. **Saf SVG DEĞİL, HTML kart + SVG-kablo-katmanı hibrit mimari** (PR
   #268). `#matSvg`'nin aksine, 6 kategori artık gerçek DOM elemanı
   (`.yt-card`, `.yt-cols` içinde 3 sütun — soldan sağa Yol Haritası
   gibi, PR #267). Sadece bağlayıcı kablolar SVG (`.yt-cables`) ve JS her
   render'da kartların GERÇEK ekran konumuna göre (`getBoundingClientRect`)
   yeniden çiziyor. Neden: kategori altında açılan mod listesinin GERÇEK
   DOM AKIŞINDA (reflow, komşu kartı iterek) açılabilmesi için — kullanıcı
   floating/absolute bir kutunun komşu karta binmesini istemedi ("bizim
   dizaynımıza gömülü olarak açılsın").
2. **3 seviyeli iç içe açılan liste**, hepsi aynı "gömülü/reflow" mantığı:
   - **Seviye 1→2**: bir `.yt-card`'a (kategori) tıklanınca, kendi
     sütununda hemen altına `.yt-ml-inline` (o kategorinin modül listesi,
     `ytmod-N` id'li 14 modül) açılıyor.
   - **Seviye 2→3**: bir modül satırına tıklanınca artık SAYFAYA
     GİTMİYOR. İlk denemede (PR #270) ✏️ Alıştırma soruları altına
     (`.yt-ml-sub`) açılıyordu — kullanıcı düzeltti: "bu değil ...
     köprüden bırakılan top, h→0 tanımı ... bunları kastettim, altına
     değil sağına dal gibi". PR #272'de düzeltildi: içerik artık modül
     içindeki `.pts`/`<h3>` SAHNE/örnek bölümleri (`MOD_SCENES`,
     `yts-M-N` id'li, 8 modülde 21 sahne) ve satırın **altına değil
     AYNI satırın SAĞINA** açılıyor — satır + sahne kutusu bir
     `.yt-ml-pair` flex sarmalayıcısında yan yana, aralarında
     `.yt-cables`'a eklenen animasyonlu bir `.yt-scwire` bağlantı
     çizgisiyle (kilit/durum taşımıyor, salt görsel "dal" bağlantısı).
     Sahnesi olmayan modüllerde (5-9, 14) tıklamak hâlâ doğrudan
     `openModule()`'e (sayfaya git) düşüyor.
   - **Yaprak (sahne) tıklaması**: `openScene()` — kategori+modül
     accordion'larını kademeli açıp sayfada o `.pts` bölümüne scroll
     ediyor (`.pts` her zaman görünür/collapsible değil, sadece
     ata'ların açılması + scroll yeterli). Bu üç seviyeli yapı
     `CAT_MODULES`/`MOD_SCENES` sabitleri + `openSet`/`openScSet`
     (Set — birden fazla eşzamanlı açık olabilir) + `highlightId` (tek,
     sadece kablo önkoşul-zinciri vurgusu için) ile yönetiliyor.
   - **Sağa-dal genişlemesi overlap yaratmadan**: `.yt-col` ve
     `.yt-ml-inline` sabit `width:190px` DEĞİL, `width:max-content` +
     `min-width:190px` — bir modülün sahne dalı açılınca o SÜTUN
     gerçekten genişliyor, flexbox bunu komşu sütunları GERÇEK reflow
     ile sağa iterek çözüyor (aynı `#ytInfoPanel`'de öğrenilen ders: asla
     `position:absolute` ile "sağa doğru büyüme" simüle etme, gerçek
     box-model büyümesi kullan).
   - **"Hepsini göster/gizle" araç çubuğu** (`#ytShowAll`/`#ytHideAll`,
     PR #269): 3 seviyeyi de aynı anda açıp kapatıyor — kullanıcı
     "herşeyin temsilini göstermek istiyorum" dedi.
3. **Sağ-üst bilgi paneli** (`#ytInfoPanel`, PR #269) — kart/kablo
   hover/tıklamasının açıklaması artık paylaşılan floating `#xtPop`
   pop-up'ında DEĞİL (o, komşu içeriğin üstüne biniyordu), `.yt-tree-inner`
   içinde GERÇEK bir flex sütunu olarak sağda duruyor (`position:absolute`
   DEĞİL — dar pencerede asla üstüne binmez, sadece yatay kaydırmaya
   katılır). Bunun için kart/kablolardaki tetikleyici öznitelik `data-pop`
   DEĞİL `data-info` (paylaşılan pop-up motoru `[data-pop]` seçiyor, bu
   yüzden `data-info` bilinçli olarak ondan ayrı tutuluyor).
4. Mobil netlik: `#ytSvg`'nin genişlediği (yatay 3 sütun) için `min-width`
   zorunlu (`.yt-tree-inner{min-width:fit-content}`) — shrink-to-fit YAPMA,
   dar ekranda küçülüp okunmaz olmak yerine `.yt-tree-stage{overflow-x:auto}`
   ile yatay kaydırılıyor (matSvg'nin aksine — matSvg 560px viewBox'ta
   kalıyor, ytSvg şimdi çok daha geniş, aynı shrink mantığı orada
   çalışmıyordu).

**Ders — iç içe `.acc` deneme yapılırken bulunan bir hata (PR #269)**:
manuel HTML düzenlemesi sırasında bir fazladan kapanış `</div>` kaldı,
bu da `#model-matematik .acc-category` sorgusunun SESSİZCE boş dönmesine
yol açtı (görünürde sayfa çalışıyordu ama tüm 6 kategori regresyon
testinden kayboluyordu). Büyük HTML script'i DIŞINDA manuel `Edit` ile
`.acc`/`.yt-*` yapısı değiştirilince MUTLAKA `s.count("<div") ==
s.count("</div>")` ile denge kontrol edilmeli — sadece Python script'i
kullanırken değil.

**Olası sonraki adım (henüz istenmedi, aceleyle başlama)**: diğer 5
kategoriye de `matSvg` tipi gerçek modül-seviyesi tamamlanma/kilit takibi
eklemek — şu an sadece Türev Kuralları'nda var (`attn_mat_done_v1`).
Kullanıcı bunu istediğinde konuşulacak.

## Yol Haritası (tech-tree) notları

- `js/app.js` içinde büyük bir IIFE: `NODES`, `ERAS`, dual-mode (yatay
  masaüstü / dikey mobil, `VERT` bayrağı) SVG çizim mantığı.
- Düğüm seçim kenarlığı (`.tn.sel rect.tn-card`) "yılan" tekniğini
  kullanıyor: `pathLength="100"` (rect'e app.js'te veriliyor) + küçük
  yüzdesel `stroke-dasharray` (18/82) + sürekli `stroke-dashoffset`
  animasyonu — kart boyutundan bağımsız, kartın çevresinde sürekli
  dolaşan küçük bir ışık şeridi izlenimi verir. **Bu teknik SADECE kapalı
  bir döngü/kutu çevresi için uygun** — açık uçtan uca bir hat (kablo)
  için denendi ama hattın "kopuk" görünmesine yol açtığı için kablolarda
  KULLANILMIYOR, geri alındı (bkz. git geçmişi).
- Bağlantı kabloları (`.te-off`/`.te-on`) klasik GERÇEK PİKSEL
  `stroke-dasharray` (`6 5` / `7 5`) + `@keyframes ttflow`
  (`stroke-dashoffset:-11`) kullanıyor — kablo kısa da uzun da olsa tire
  boyu sabit kalır, hat baştan sona bağlı/sürekli görünür, sadece kayarak
  akar. `te-off` (kilitli) daha yavaş (1.6s), `te-on` (güçlü) daha hızlı
  (.8s) akıyor — farkı renk değil hız taşıyor.
- Kablolar varsayılan durumda RENKSİZ (kilitli=kahverengi #9c8354,
  güçlü=yeşil #3f7d3f) — bir düğüme tıklanınca SADECE o düğümü açmak için
  gereken (köke kadar geçişli/transitive) kabloları `.te-req` sınıfı alıp
  rengarenk/"cafcaflı" akışa (AIpedia kutusuyla aynı 7 renk durağı,
  `teRgbFlow`) geçiyor. Çağ bazlı kalıcı kablo renklendirmesi bir ara
  denendi, kullanıcı geri istedi — kalıcı olarak DENENMESİN (bkz. git
  geçmişi, "her çağın bağlantı kablosu kendi çağ renginde olsun" → sonra
  "eskisi gibi renksiz olsun" geri alımı).

### Civ VII tarzı yeni kart dili (PR #282 → #284, TÜM ağaca genelleşti)

Kullanıcı Civ VII'nin tech tree ekran görüntüsünü örnek gösterip "bizimkini
iyi özelliklerini kaybetmeden böyle bir tasarıma geçse" dedi. Süreç:
önce statik bir mockup'ta (madalyon ikon, üstte başlık+durum rozeti,
altında "neyi açtığı" ikon şeridi, ayrı bir "mastery" alt-satırı, altın
parıltılı kenarlık, mühür köşeler, Cinzel başlık fontu) iki tur geri
bildirimle ("fena değil ama daha estetik olsun") tasarım netleşti, SONRA
kullanıcı iki net karar verdi: (1) Cinzel için Google Fonts kullanılsın
(sitenin İLK dış font bağımlılığı — `font-display:swap` ile güvenli), (2)
tüm ağaç yerine ÖNCE sadece Temeller Çağı canlıya alınsın, kullanıcı
sitede gezip onaylarsa kalan 4 çağ genelleştirilecek. **Şu an sadece
Temeller Çağı (mat/lin/akt) yeni dilde, kalanı eski Civ6 parşömen/kart
dilinde — bu KASITLI bir ara durum, hata değil.**

**Kademeli geçiş anahtarı**: `ERAS[i].newStyle=true`. `isNewStyle(n)`
bir düğümün tier'ine bakıp hangi çağa düştüğünü bulur, o çağ newStyle
işaretliyse yeni kart kullanılır. Sıradaki çağı geçirmek için tek
yapılması gereken o çağın objesine `newStyle:true` eklemek — kod başka
hiçbir şeye dokunmadan otomatik uyum sağlıyor (bkz. NW/NH/era-band
kodu, hepsi `isNewStyle()`'a bakıyor).

**Mimari — `<foreignObject>` ile gerçek HTML/CSS'i SVG'ye gömmek**:
`#techSvg` saf SVG kalmaya devam ediyor (Yapı Taşları'ndaki `#ytSvg`
gibi HTML-kart+SVG-kablo hibrit YAPILMADI — o mimari kartların DOM
akışında reflow ile açılıp komşuyu itmesi için gerekliydi, burada öyle
bir ihtiyaç yok). Onun yerine yeni-stil düğümler `newCardSvg()` ile
`<foreignObject>` içine gerçek `<div class="ttc-card">` gömüyor —
foreignObject içeriği SVG'nin viewBox ölçeklemesine (transform'a) tabi
olduğu için masaüstünde/mobilde/yeniden-boyutlandırmada AYRI bir CSS
gerekmeden otomatik büyüyüp küçülüyor (aynı `<text font-size="11">`
gibi vektörel SVG elemanlarının davrandığı gibi).

**Seçim "yılan" kenarlığı ve `justUnlocked` patlaması NASIL yeniden
kullanıldı**: bu iki efekt paylaşılan `#techSvg .tn.sel rect.tn-card` /
`.tn.justUnlocked rect.tn-card` kurallarına (pathLength=100 + dasharray
tekniği, üstteki nottaki AYNI "yılan") bağlı ve SADECE bir `rect`
elemanını hedefliyor. Yeni kartlarda görünen gövdeyi foreignObject
çiziyor ama YANINA (aynı boyutta, `gi=0` inset'siz) görünmez bir
"hayalet" `<rect class="tn-card">` daha ekleniyor — boşta hiçbir şey
görünmez (foreignObject üstünü tam kaplar, z-order'da SONRA gelir),
ama `.sel`/`.justUnlocked` durumunda SVG stroke path üzerinde
ORTALANDIĞI için yarısı foreignObject'in DIŞINA taşar ve görünür olur.
Bu sayede efektler için TEK SATIR CSS bile yazılmadı. **Önce `gi=2`
(içeri çekilmiş) denendi ama stroke tamamen foreignObject'in altında
kaldığı için görünmedi — `gi=0`'a düşürülünce düzeldi.**

**Genişlik uyumsuzluğu ve dinamik tier X-konumlandırma**: yeni kartlar
(300 birim) eski kartlardan (184-208 birim) çok daha geniş. Masaüstü
`layout()`'un eski `X=n=>125+n.tier*205` formülü SABİT bir tier
aralığı varsayıyordu — 300 birimlik kartlarla bu komşu çağı ezip
üst üste bindirdi (ilk denemede canlı ekran görüntüsünde net görüldü).
Düzeltme: tier X'leri artık o tier'deki EN GENİŞ kartın gerçek
genişliğine göre KÜMÜLATİF hesaplanıyor (`tierW[]`/`tierX[]`, GAP=60
birim ara boşluk). `tierW` dizisi `layout()` dışına (üst kapsam
değişkeni) taşındı ki era-band çizim kodu da (`X({tier:e.t0})-100`
gibi sabit kenar boşlukları yerine) gerçek kart genişliğine göre kenar
boşluğu hesaplayabilsin. **`W` artık sabit 2320 değil** — `#techSvg`'nin
`min-width`'i de CSS'te sabit bir sayı (eskiden 2410px) yerine
`render()` içinde JS'ten (`svg.style.minWidth=W+'px'`) uygulanıyor,
1 SVG birimi ≈ 1 CSS px varsayımıyla (masaüstünde zaten öyleydi).

**Mobil/dikey (VERT) modda kompakt varyant**: yeni kartlar VERT'te daha
dar (300→210 birim) ve daha kısa (150→104 birim) — hem canvas dışına
taşıp kırpılmasınlar diye (VERT'in slot matematiği eski 184-birimlik
kartlara göre ayarlı `mX` marjını kullanıyor, `mX` 100'den 108'e
çıkarıldı) hem de dar ekranda okunaklı kalsınlar diye. Kompakt modda
gerçek-hayat ikon şeridi (`.ttc-chips`) TAMAMEN GİZLENİYOR (JS'te
`if(!compact)` ile hiç DOM'a eklenmiyor bile), sadece başlık+rozet+
mastery noktaları kalıyor. **Bilinen küçük kusur (henüz çözülmedi)**:
çok dar kartta uzun başlıklar (`Lineer Regresyon` → `Lineer Regre...`)
ellipsis ile kırpılıyor — taşma/örtüşme yaratmıyor, sadece estetik bir
eksiklik; kullanıcı isterse kompakt kart genişliği/iç düzeni ayrıca
iyileştirilebilir.

**Cinzel fontu (Google Fonts) — sitenin İLK dış font bağımlılığı**:
`index.html`'e `<link>` ile eklendi, `font-display:swap` sayesinde
yavaş/başarısız yüklenmede sistem fontuna (Segoe UI) zarafetle düşüyor
— AIpedia'nın serif fontu için alınan "asla dış font indirme" kararının
(bkz. yukarıdaki not) İSTİSNASI, kullanıcının açık onayıyla.

**Tüm ağaca genelleştirme (PR #284)**: kullanıcı Temeller Çağı'nı
onaylayınca "iyi olmuş hepsini böyle yap" dedi — `ERAS` dizisindeki 5
çağın hepsine `newStyle:true` eklendi, kod başka HİÇBİR yere
dokunmadan uyum sağladı (kademeli mimarinin tam olarak amaçladığı şey).
Genelleştirme sırasında ölçeklenmeyen iki varsayım ortaya çıktı:

1. **Aynı tier içi dikey çakışma**: `Y=n=>100+(H-190)*n.v/100` formülü
   `n.v`'yi (0-100 elle verilmiş bir yüzde) SABİT `H=680` içinde ham
   bir konum olarak kullanıyordu — bu, eski 78-birimlik kartlar için
   yeterli boşluk bırakacak şekilde elle ayarlanmıştı. Yeni kartlar
   150 birim olunca aynı tier'deki iki düğüm (örn. Vektör & Nokta
   Çarpım / RNN+BPTT, ikisi de tier3) birbirine bindi. **Düzeltme**:
   `v` artık SADECE aynı tier içindeki sıralama için kullanılıyor
   (`arr.sort((a,b)=>a.v-b.v)`); gerçek Y, o tier'deki düğümlerin
   TOPLAM gerçek yüksekliğine (`NH(n)` toplamı + `VGAP=26` boşluklar)
   göre hesaplanıp tier'in dikey ortasına (`H/2`) göre ortalanıyor —
   VERT modda zaten kullanılan "sırala + eşit aralıklı diz" tekniğinin
   neredeyse aynısı, sadece eksen ve dayanak (H/2) farklı. **Ders**: bir
   düğüm/kart boyutunu değiştiren her genelleştirmede, o boyutu
   varsayarak elle ayarlanmış TÜM sabit sayıları (yüzdelik konum,
   satır/sütun aralığı, kenar boşluğu) yeniden gözden geçir — sadece
   ilk fark edilen ekseni (X) değil, diğer ekseni (Y) da.
2. **Arka plan dikişi**: `#techSvg`'nin KENDİ arka planı (era-band'ların
   ARKASINDAKİ taban) hâlâ eski Civ6 parşömen degradeydi — tek bir çağ
   newStyle iken bu bilinçliydi (geri kalanı hâlâ parşömen temaydı),
   ama TÜM çağlar koyu laciverte geçince kenarlarda/boşluklarda çirkin
   bir tan "dikiş" kaldı. `ERAS.every(e=>e.newStyle)` doğruysa
   `svg`'ye `techSvg-all-new` sınıfı eklenip taban da koyu laciverte
   çevrildi — eski parşömen kuralı SİLİNMEDİ (bir çağ ileride geri
   alınırsa yine devreye girsin diye), sadece daha spesifik bir kural
   üstüne eklendi.

**Hover tooltip (PR #284)**: kullanıcı "üzerlerine gelince Yapı
Taşları'ndaki gibi yazılar çıksın" dedi. Paylaşılan `[data-pop]`
motoruyla (`js/lesson-linreg.js`) DEĞİL, ayrı ve sadece hover'da çalışan
küçük bir kopyasıyla yapıldı — gerekçe: o motor click'te "pinle"ye
geçiyor, `.tn`'nin kendi click'i zaten seç+alt paneli açıyor, ikisi
AYNI elemanda olsaydı bir tıklama hem seçer hem pop-up'ı pinlerdi
(`#ytInfoPanel`'in `data-pop` yerine `data-info` kullanmasıyla BİREBİR
aynı gerekçe). Görsel dili (`.xt-pop`/`.xp-bas`/`.xp-sat`) paylaşılan
CSS'ten aynen alındı, motoru (`svg.addEventListener('mouseover'/
'mouseout', ...)`, `.tn[data-id]` üzerinde `closest()`) tamamen
bağımsız ve içerik HER hover'da canlı hesaplanıyor (statik bir
`.xt-src` kaynağı YOK — `stateOf(n)`/`subCount(n)` doğrudan çağrılıyor,
ilerleme değiştikçe otomatik güncel kalır).

**Özel scrollbar (PR #284)**: `#techSvg`'yi saran `<div
style="overflow-x:auto">`'a `id="ttScroll"` verildi, `.sb-inner`'daki
(satır ~309) AYNI ince-scrollbar deseni (`::-webkit-scrollbar` + Firefox
için `scrollbar-width:thin`/`scrollbar-color`) uygulandı. **Test notu**:
headless Chromium (Playwright) bu ortamda scrollbar'ı hiç render
etmiyor (overlay-scrollbar modu, `clientHeight===offsetHeight` ile
doğrulandı) — ekran görüntüsüyle doğrulanamadı, ama `.sb-inner`'da
ZATEN çalışan aynı teknik olduğu için gerçek tarayıcıda çalışacağına
güvenildi.

**Kilitli kart tonu + ikon ilerleme halkası (PR #286)**: kullanıcı canlı
Civ VII ekran görüntüleriyle iki şey daha işaret etti.

1. **Kilitli/açık kartlar arasındaki ton farkı çok sertti** — "açık
   modül ile kapalı modül arasında ton olarak çok fark var... neredeyse
   okunmayacak kadar solgun". Kök neden: `.ttc-card.ttc-locked{
   opacity:.66}` TÜM kartı (kenarlık + arkaplan + metin + ikon) birlikte
   soluklaştırıyordu. Civ VII referansında kilitli kartlar TAM OPAK,
   sadece daha az canlı renkli. **Düzeltme**: blanket `opacity` tamamen
   kaldırıldı; durum farkı artık SADECE kenarlık rengi (gri-mavi/altın/
   yeşil) + ikon doygunluğu (`saturate(.6)`→`saturate(.75)`) + başlık/
   rozet/chip tonuyla taşınıyor (chip `opacity:.4`→`.7`,
   `grayscale(.5)`→`.3`). **Ders**: "durumu ayırt edilebilir kıl" isteği
   otomatik olarak "agresif opacity/grayscale" ile çözülmemeli — önce
   TEK bir görsel özelliğin (burada: kenarlık rengi) yeterli ayrımı
   sağlayıp sağlamadığına bakılmalı, kalanı (ikon/metin) okunabilirlik
   lehine daha yumuşak tutulmalı.
2. **İkon çevresinde ilerleme halkası** — Civ VII'de teknoloji ikonunun
   çevresinde o teknolojideki ilerlemeyi (araştırma yüzdesi) gösteren
   dolan bir halka var. `.ttc-ring` olarak eklendi: `conic-gradient`
   (dolgu) + `radial-gradient` `mask` (ortayı oyup "donut" şekli
   vermek için) tekniği — SVG değil, saf CSS. Dolum oranı `--pct`
   (0-100) CSS custom property'siyle inline veriliyor
   (`style="--pct:NN"`), `js/app.js`'te `Math.round(k/N*100)` olarak
   hesaplanıp her `render()`'da güncelleniyor (`k`=`subCount(n)`,
   `N`=`n.sub.length` — zaten `.ttc-mastery` satırında kullanılan AYNI
   sayılar, yeni bir hesap gerekmedi). Kilitli düğümlerde alt-konu
   işaretlenemediği için (`show()`'da checkbox'lar `disabled`) halka
   otomatik boş kalıyor; tamamlanan düğümlerde `k` her zaman `N`'ye eşit
   olduğu için (recompute()/manuel "hepsini tamamladım" ikisi de tüm
   alt-konuları işaretliyor) halka otomatik tam doluyor — `st==='done'`
   için ayrı bir "halkayı tam göster" kuralı YAZILMADI, doğal sonuç
   zaten böyle çıkıyor.

**Kart çerçevesi — "işlenmiş madalyon" estetiği (PR #288)**: kullanıcı
"kutular biraz daha kenarlıklı olsun, aynısını kopyalamayalım, estetik
bir şeyler düşün" dedi — Civ VII'nin sade tek-çizgi kenarlığının
birebir kopyası DEĞİL, üç katmanlı özgün bir çerçeve tasarlandı:

1. Dış kenarlık 1.5px→2px.
2. **`outline` + negatif `outline-offset` (`-5px`) ile ikinci, soluk
   bir "iç çerçeve" çizgisi** — klasik pasepartu/tablo çerçevesi
   ikiliği. `outline` `box-sizing`/layout'u ETKİLEMEDİĞİ için ekstra
   bir DOM elemanı ya da üçüncü bir pseudo-element gerekmedi (bir
   elemanın zaten sadece `::before`/`::after` diye 2 pseudo-elementi
   olabiliyor, ikisi köşe perçinlerine ayrılmıştı — `outline` bu
   sınırlamayı bedavaya aştı).
3. **Dört köşede "perçin" noktaları** — tek bir `background` özelliğine
   eklenen 4 ayrı `radial-gradient` katmanı (`background:
   radial-gradient(...), radial-gradient(...), ..., #1c2a48` — SON
   katman düz renk, öncekiler küçük noktalar). Eski L-şeklindeki iki
   köşe parantezinin (`::before`=sol-üst, `::after`=sağ-alt, SADECE
   iki köşe) yerini aldı; dört köşe de simetrik. **Ders**: bir elemanın
   4 köşesine de bir şey koymak gerektiğinde ve sadece 2 pseudo-element
   hakkın varsa, `background`'a çoklu `radial-gradient` katmanı eklemek
   (her biri farklı `background-position`'da küçük bir nokta/şekil)
   pseudo-element sınırını aşan, tek elemanlı bir teknik.

Renkler (`--corner-c` custom property + `outline-color`) done/avail/
locked durum sınıflarıyla değişiyor — `--corner-c` `radial-gradient`
içinde `var()` ile kullanılıyor, durum sınıfı değişince perçin rengi de
otomatik güncelleniyor (ekstra JS gerekmedi, saf CSS cascade).

## RNN sayfası sadeleştirme — kartlar yalnız Tek Hücre'de, diğer türler = sadece Bütün Resim

Kullanıcı "çöplük gibi oldu, çok şey ekledik" dedi: Tek Hücre dışındaki türlerde
Geri Adım kartları (`gAdimSectionM2o/M2m`, `moAdim*`, `gAdimM2m*`) ve Simülasyon'daki
ikinci hücre diyagramı (`rnnFwdCols`/`cellSvg`) tamamen **kaldırıldı**. Bütün Resim
aşaması (5️⃣) artık yalnız Tek Hücre için; many-to-one / m2m (Tx=Ty) / one-to-many /
Tx≠Ty için `rnnBigPictureM2o/M2m/O2m/Dec` blokları 6️⃣ Simülasyon'daki tür
butonlarının altına (`#rnnTypeOther`) taşındı — butona basınca o türün Bütün Resmi
(akış + canlı diyagram + ağaç + pop-up) açılır. Tek Hücre içeriği yeni `#rnnSimTek`
sarmalayıcısında; switcher (`js/app.js`) `rnnSimTek`/`rnnTypeOther`'ı türe göre
gösterir. Kaldırılan kartlarda duran girdi kutuları (`ru_x1..3/ru_y`,
`rcM2_x1..3/y1..3`) ilgili Bütün Resim bloğunun başına taşındı (render() onları
okuyor — silinen kartla beraber giderse `null.value` hatası verir).
**Ders**: (1) bir bölümü silerken render()'ın okuduğu girdi id'lerini önce grep'le;
(2) `#rnnTypeTek` sarmalayıcısı PR #321'de bozulmuştu (yalnız giriş paragrafını
sarıyordu, Tek Simülasyon her türde görünüyordu, slider `<div>`'i de en sonda
yanlış kapanıyordu) — "div sayısı eşit" kontrolü böyle kaymaları yakalamıyor,
tarayıcıda `parentElement` zinciri/çocuk sayısıyla bak.

**Geri Adım 6 (vanishing/exploding, 10 adıma tahmin + yüzde) geri getirildi**: sadeleştirmede
(#323) `#moAdim6` kartı many-to-one kartlarıyla birlikte silinmişti; kullanıcı "9 adımı
gösteriyordu, vanishing mi exploding mi, yüzde kaç" diye geri istedi. Kart (`.step` +
`#mo6Tbl1/#mo6Tbl2/#mo6Proj/#mo6Canvas/#mo6Learn`) many-to-one Bütün Resim bloğunun
(`#rnnBigPictureM2o`) sonuna konuldu; `render()` kodu id'ler aynı olduğu için dokunulmadan
yeniden çalıştı. Diğer türlerde (m2m/o2m/Tx≠Ty) bu kart yok.

## XOR — "🔍 Gizli nöronlar ne öğrendi?" kartı (`js/lesson-xor-maps.js`)

Kullanıcı XOR/NN/RNN'de "bilgiyi ağırlıklarla nasıl anlamlandırıyor, sezgisel olarak"
diye sordu; cevap sezgiseldi (nöron = örüntü detektörü, pozitif/negatif ağırlık,
bias = eşik, gizli katman = yeni özellik uzayı) ve "yap" dedi → 6️⃣ Simülasyon'daki
`.xs-top` bloğunun hemen altına `#xmCard` eklendi: h₁, h₂ ve çıktı p için girdi
uzayında (x₁,x₂) canlı aktivasyon ısı haritası + z=0 kesik çizgi + 4 nokta, her
nöronun yanında canlı denklem ve "şu an ≈ VEYA/VE/… gibi" otomatik kapı etiketi
(4 noktadaki 0/1 çıktıdan), ve gizli uzay (h₁,h₂) grafiği (noktalar nereye taşındı,
çıkış doğrusu tek düz çizgiyle ayırıyor mu). Ağırlıkları `window.XORNET`'ten okur;
`lesson-xor-epoch.js` `render()` sonunda `window.__xorMapsRender()` çağırır
(betik epoch'tan ÖNCE yüklenir ki ilk render'da tanımlı olsun). **Test notu**:
epoch'u headless'ta binlerce kez tıklamak çok yavaş (render ağır); eğitilmiş durumu
`window.XORNET`'e elle yazılmış çözülmüş ağırlıklarla ([[6,6],[4,4]], [-3,-6],
[10,-10], -5) görselleştirip doğrula. **Ders**: `pkill -f` komut zincirinin
ortasında kabuğu öldürür — sonraki commit/push adımları SESSİZCE çalışmaz ama
sonraki araç çağrısı (PR oluşturma) yine de başarılı olabilir; PR açmadan önce
`git log`/`git status` ile commit'in gerçekten atıldığını doğrula.

## XOR 2️⃣ Hikâye — tarihî anlatım + "sopa" keşif yolculuğu birleştirildi

Kullanıcı, XOR'u bir soru-cevap oturumunda kendi keşfi gibi yürüttü (sezgisel akış:
çıktıyı 0-1'e sıkıştır → sigmoid; tek lineer z neden olmaz; aktivasyon = "büyük mü?"
sorusu; XOR = (VEYA) VE DEĞİL (VE) mantık kapıları; gerçek veride (sigorta/yaş,
red→onay→red) sınır eğri; sopa benzetmesi: sopayı çoğalt / bük / yerini makine bulsun)
ve "hikâyede ikisini birleştir" dedi. Mevcut tarihî hikâye (Rosenblatt 1958 → Minsky &
Papert 1969 → kış → geri yayılım 1986) korunup arasına mühendis anlatısı girdi:
"XOR zaten mantık kapılarıyla çözülür (McCulloch-Pitts 1943) — mesele makinenin onu
örneklerden öğrenmesi", sigorta örneği, üç hamle (çoğalt/bük/makine bulsun), "🪄 Sopa
özeti" callout'u. Pedagojik detaylar (sigmoid doyması, sert basamağın sıfır türevi,
normalizasyon, kaç gizli nöron) hikâyede kısa tutuldu; Aktivasyon modülüne taşınabilir
(henüz yapılmadı, istenirse ayrı PR). **Not**: oturumda bir "iki aktivasyon, tek z"
cevabımı düzelttim — aynı z'nin FARKLI eşikli iki aktivasyonu + çıkış katmanı XOR'u
çözer (iki ayrı birim sayılır); artan σ/tanh çifti çözmez.

## RNN pop-up'larına sözel "💬 Ne anlama geliyor?" açıklaması (`js/lesson-rnn-soz.js`)

Kullanıcı Bütün Resim'deki her kutu/okun pop-up kartının altına "ne anlama geldiğinin
sözel açıklaması"nı istedi (formüller/sayılar var ama sezgi eksikti). 186 RNN
`.xt-src` kaynağının (5 tür: `t_/r_/m_/o_/d_*`) hepsine, `js/lesson-rnn-soz.js` sayfa
yüklenirken sonuna bir `.xp-soz` div'i ekler — HTML'e 186 yerde elle yazılmadı: anahtar
(`m_zhh2`, `r_zh3Whh`, `d_hsum1`…) `parse()` ile normalize edilir (zh, tanh, zy, yhat, L,
Ltot, Lyhat, yhatzy, zyWhy, zyby, zyh, hzh, zhWxh, zhWhh, zhbh, zhhp, bptt, hsum, from),
metin türe/adıma duyarlıdır (çıktısız/girdisiz adım, son adım, t=1'de h₀=0 notları).
Pop-up motoru kaynağın innerHTML'ini kopyaladığı için kaynağa bir kez eklemek yeter.
`window.__rnnSozCount` {done, miss} ile doğrulanır (186/186, miss=[]). Pop-up
`max-height` 72vh→84vh (içerik uzadı). **Ders**: `id.slice(7)` ile `xtsrc-` önekini
(6 karakter) kesince tüm anahtarlar bozuldu ve sessizce `HASOUT[type]` hatası verdi —
önek uzunluğunu varsayma, `slice('xtsrc-'.length)` kullan / sayıyı doğrula.

## "🧪 RNN Test" sayfası kaldırıldı

Kullanıcı "rnn testi kaldıralım, artık o kısma gerek yok" dedi: sidebar'daki `🧪 RNN Test`
bağlantısı (`index.html`) ve ayrı sayfa `rnn-test.html` silindi; `js/app.js`
`applyTreeOrder()` içindeki "RNN Test'i RNN dersinin ardına yerleştir" özel durumu
kaldırıldı (data-model'i olmayan düğmeler artık sona eklenir). RNN modülünün kendi
7️⃣ "Kendini Test Et" aşaması DURUYOR (o ayrı bir şey).

## RNN pop-up köprülerine canlı sözel cümle (`🗣️ Sözle:`) — rnnBridges içinde

Kullanıcı "işlem sonucunu nasıl sözel anlatırız" diye sordu (örnek: `[(ŷ−y)W_hy](1−h²)·h₋₁ =
(−0,0543)(0,50) = −0,0271`; sonra "0,50 nereden", "tanh eğimi neyle çarpılıyor") ve "hepsine ekle"
dedi. Statik "💬 Ne anlama geliyor?" (js/lesson-rnn-soz.js) sayısızdır; buna EK olarak `rnnBridges()`
(js/app.js; 5 türün hepsinde ortak) artık her halkanın altına o anki SAYILARLA bir cümle yazar:
`vs(name,t)` geri yol (Lyhat, yhatzy, zyWhy, zyby, zyh, hsum, hzh, zhWxh, zhWhh, zhbh, zhh —
"z_h'ye gelen sinyal −0,0543 × girdi 0,50 = −0,0271; gradyan eksi → ağırlık büyür" gibi, işaret
yorumu + paylaşılan ağırlıkta "bu yalnızca t=N katkısı" notu, tanh'ta "sinyalin %39'u geçiyor"),
`vf(name,t)` ileri yol (zh, tanh, zy, yhat, L, Ltot). Geri yol `put()` içinde html'e eklenir (pop-up
klonu `popQueue` ile aynı html'i alır); ileri yol 📐 köprüleri başka kodda `innerHTML` ile yazıldığı için
`appF()` ile SONRADAN eklenir (`.xp-vs` varsa önce silinir → idempotent). Her cfg'ye ileri anahtar
eşlemesi `KF(name,t)` eklendi (Tek `t_*`, m2o `r_zh1/r_zy…`, m2m `m_*`, seq `o_*/d_*`). Doğrulama:
5 türde 186/186 kaynakta `.xp-vs` var, NaN/undefined/%t yok. Stil: sarı `.xp-vs`.

**Sözel anlatım artık açılıp kapanır "🗣️ Sözel anlatım" sekmesinde** (PR sonrası güncelleme): kullanıcı
"sözel kısım için ayrı bir açılıp kapanır sekme olsun, anlatımı oraya taşı" dedi. Her RNN `.xt-src`
kaynağının sonunda `.xp-sozacc` (başlık `.xp-sozhead` + gövde `.xp-sozbody`) var; gövdede
**canlı yuva** `.xp-vslot[data-vs=KEY]` (rnnBridges `vsSet()` doldurur, "Şu anki sayılarla: …") +
statik **"Genel olarak: …"**. Canlı güncelleme yalnız yuvanın iç HTML'ini yazar, dış kabuğun
açık/kapalı durumu bozulmaz. Varsayılan kapalı; pop-up içinde tıklayınca açılır (pop-up motoru
`#xtPop` içindeki tıklamayı kapatma saymaz), tercih `sessionStorage('rnnSozOpen')` ile oturum boyunca
hatırlanır (`#xtPop` üzerinde MutationObserver). Açınca pop-up yüksekliği değiştiği için
`document.dispatchEvent(new Event('scroll'))` ile motorun yeniden-konumlama dinleyicisi tetiklenir.
`lesson-rnn-soz.js` artık `app.js`'ten ÖNCE yüklenir (yuvalar, ilk `render()` çalışmadan DOM'da olsun
diye — sonra yüklenseydi ilk dolum kaçardı). `hzh` cümlesi tanh eğrisi bağlantısını da anlatır:
"z_h = 0,6745 noktasındasın, oradaki tanjant eğimi 0,6543 (Aktivasyon sayfasındaki grafikte aynı)".

## RNN sayfası yeniden düzenlendi: Simülasyon → Bütün Resim, Simülasyon yalnız Tek Hücre

Kullanıcı sayfayı hâlâ karışık buldu (ağırlık paneli + giriş paragrafı hiçbir sekmede değil, tür
seçici Simülasyon'da ama tür seçince Bütün Resim boşalıyordu) ve şu düzeni istedi: **Simülasyon,
Bütün Resim'den ÖNCE; Simülasyon'da yalnız Tek Hücre; diğer RNN türleri Bütün Resim'de seçilebilir;
dışarıda kalan fazlalık bir sekmenin içine.** Yeni sıra: 1 Giriş, 2 Hikâye, 3 Gerçek Hayat, 4 Nedir,
**🎛️ Ağırlıklar & girdiler** (yeni `data-stage="w"` sekmesi, yeşil; `#rcSliderPanel` buraya taşındı;
iki aşama da bu ağırlıkları kullandığı için istisnai olarak AÇIK gelir — kapalı gelirse Simülasyon
"ölü" görünürdü), **5️⃣ Simülasyon — Tek Hücre** (tür butonları/`#rnnTypeOther` yok; giriş paragrafı
burada; `#rnnSimTek` her zaman görünür), **6️⃣ Bütün Resim — 5 RNN türü** (`.rnn-type-btn` seçici +
`#rnnTypeNote` + Tek/M2o/M2m/O2m/Dec blokları bu sekmede; switcher yalnız blok `display`'ini ve notu
değiştirir), Ekstra, 7️⃣ Test. Switcher'dan `rnnTypeTek/rnnSimTek/rnnTypeOther/rcTekInputs` gizleme
kodu kaldırıldı (`rcTekInputs` — x/h₋₁/y — artık hep görünür, çünkü Tek Hücre Simülasyon'u sürekli
orada). `data-stage` renkleri içeriğe bağlı kaldı (Simülasyon=6 → RNN için de camgöbeği override,
Bütün Resim=5). Eski "2) Zincirleme" sechead'i "🔬 Tek Hücre — ileri yayılım ve geri yayılım (BPTT)"
oldu. **Ders**: bir tür seçicinin hem içeriği hem BAŞKA bir aşamanın bloklarını yönetmesi, o aşama
kapalı/boş görününce "bozuk sayfa" izlenimi veriyor — seçici, yönettiği içeriğin yanında dursun.

**Tüm RNN girdileri tek yerde (🎛️ Ağırlıklar & girdiler sekmesi)**: kullanıcı "heryerde girdi var, şunları bi
yere topla" dedi. Bütün Resim'deki tür başına girdi satırları (many-to-one `ru_x1..3/ru_y`, m2m `rcM2_x1..3/y1..3`,
one-to-many `o_x1/o_y1..3`, Tx≠Ty `d_x1,d_x2,d_y3,d_y4`) bu sekmeye taşındı (id'ler aynı kaldığı için
`render()` dokunulmadan çalıştı; DOM düğümü taşındı, kopyalanmadı). Tek Hücre girdileri (`#rcTekInputs`) hep
görünür; diğer 4 tür `.rc-inblk[data-rtin]` bloğu olarak gizli gelir, Bütün Resim'de tür butonuna basınca
switcher o türün bloğunu gösterir. RNN modülünde artık `#rcWeightsBody` dışında `<input>` (range hariç) yok —
doğrulandı.

## RNN sayfası denetimi — 3 düzeltme (hız + id çakışması + ölü many-to-many bloğu)

Kullanıcı "genel RNN sayfasını incele, öneride bulun" dedi; ölçerek bulunanlar (sonra "sen belirlediğin
şekilde başla" dedi):
1. **Kaydırıcı hareket başına ~1,1 sn** (CDP profili: %89 `querySelectorAll`). `render()`'ın köprü yazan
   `zT/zM/zinF/zin/put/vsSet` yardımcıları her anahtar için `document.querySelectorAll('[data-zincir="…"]')`
   ile 240 bin düğümlü sayfayı tarıyordu (186 pop-up × 2). Artık `rnnZ(k)`/`rnnV(k)` (app.js'in en başı):
   statik kaynaklar bir kez `Map`'e indekslenir; açık pop-up klonları (`#xtPop`) her seferinde ayrıca aranır.
   Sonuç: ~1100 ms → ~25-40 ms/olay. **Ders**: sayfada yüzlerce gizli kaynak varken özellik seçicili
   `document.querySelectorAll`'ı sık çağrılan (render/input) yolda KULLANMA; indeksle.
2. **RNN ile Neural Network aynı id'leri kullanıyordu** (`mfx1/mfx2/mfh1/mfh2`): `lesson-nn.js` `getElementById`
   ile RNN'inkini bulup yazıyor, Neural'ın kendi "canlı yolculuk" kutuları "—" kalıyordu. Neural'ınkiler
   `nnfx1/nnfx2/nnfh1/nnfh2` oldu (HTML + `lesson-nn.js`). Dosyada çift id kalmadı (doğrulandı).
3. **many-to-many (Tx=Ty) Bütün Resim PR #323'ten beri TAMAMEN boştu** (her değer "—", 16 ileri 📐 köprüsü
   boş): `render()`'daki m2m hesap bloğu silinen kartın elemanına (`if($('rcM2S1sub'))`) bağlıydı. Guard artık
   `$('rcM2S1sub') || ($('mfzh1') && $('rcM2_x1'))`. Tüm `if($('…'))` guard'ları DOM'daki id'lerle karşılaştırıldı:
   başka ölü guard yok. **Ders**: bir bölümü silerken sadece onun id'lerini DEĞİL, `render()`'daki koşulların
   (`if($('…'))`) o id'lere bağlı olup olmadığını da tara — ölü blok sessizce hiç çalışmaz.

## RNN ağırlık paneli — hazır ayar düğmeleri (`#rcPresets`)

🎛️ Ağırlıklar & girdiler sekmesine `⚖️ Dengeli / 📉 Vanishing / 📈 Exploding / ↺ Varsayılan` düğmeleri
eklendi (W_xh,W_hh,b_h,W_hy,b_y değerlerini yazıp `input` olayı tetikler; render() dokunulmadan çalışır).
Exploding = (0.05, 2, 0) → girdi küçük, tanh doymaz, r≈W_hh=2. Küçük inline `<script>` index.html'de app.js'ten önce.

**XOR Hikâye'ye "🤔 Tek gizli nöron neden yetmez?" kutusu**: kullanıcı "tek gizli nöron + tek h + bias + aktivasyon yetmez mi" diye sordu;
z(0,0)+z(1,1)=z(1,0)+z(0,1) (=w₁+w₂+2b) kanıtı, "Sopa özeti"nin hemen üstüne kısa callout olarak eklendi (yalnız index.html).

## RNN — "7️⃣ Örnek Çalışmalar — elle tekrarla" aşaması

Kullanıcı Test'in önüne/arkasına "elle tekrar edilebilecek kısa, sezgiyi kuran 2-3 örnek (son kelimeyi tahmin vb.), kodlu" bir bölüm
istedi. Ekstra'dan sonra, Test'ten ÖNCE yeni `.tpl-cl` (`data-stage="3"`, yeşil) eklendi; Test 8️⃣ oldu. Üç skaler-hücre örneği
(h=tanh(Wxh·x+Whh·h), h₀=0): (1) duygu "kötü→ama→harika" vs ters sıra (0,79 / 0,21 — sıra önemli), (2) "kedi ve ___" sıradaki kelime
(0,87; köpek 0,13; Whh=0,2 ile 0,53 = hafıza unutuluyor), (3) Örnek 2'nin bozuk ağında tek BPTT adımı elle (∂L/∂Whh=−0,531, Whh 0,2→0,466,
p 0,53→0,64, δ₁=−0,0038 = vanishing). Her örnekte kapalı `.acc` içinde Python kodu; üç kod da çalıştırılıp sayfadaki sayılarla
eşleştirildi, 3. örnek sonlu farkla doğrulandı. **Ders**: elle-hesap örneğinde HTML'e yazmadan önce sayıları Python'da üret/doğrula.

**Örnek Çalışmalar MathJax'e çevrildi**: ilk sürüm düz metin/unicode idi, kullanıcı "mathjax ile yazaydın" dedi → tüm formüller `\( \)` / `\[ aligned \]`. 375px'te 3 blok taşıyordu: uzun satırlar kısaltıldı (çarpan `1·`, ara `tanh(…)` adımları atıldı, δ kuralı metinde bir kez yazıldı) + `#model-rnn .tpl-cl[data-stage="3"] .work mjx-container{font-size:68%}` mobil kuralı; `getBoundingClientRect` ile 0 taşma doğrulandı.

**Örnek Çalışmalar kod yorumları**: kullanıcı koddaki `# 0.4657  0.641` yorumunu anlamadı ("bunu yorum satırı olarak da ekle, sormasam anlamayacağım") — üç Python kutusunun HER satırı artık yorumlu (h/δ/grad/sayısal türev/öğrenme adımı ve çıktı sayılarının ne olduğu). **Ders**: kod örneğinde çıktı sayısını sadece yazma, hangi değişkenin ne olduğunu da yorumla.

**Örnek 4 — otomatik türev (autograd)**: kullanıcı "geriye yayılımı Python'da nasıl yaptırıyoruz, otomatik türev bulan bir şey" diye sordu → Örnek Çalışmalar'a Örnek 4: elle↔PyTorch eşleme tablosu, `L.backward()` yorumlu PyTorch kodu (kapalı `.acc`) ve kütüphanesiz 30 satırlık mini autograd (`Deger` sınıfı, çalıştırıldı: Whh.g = −0.5314). **Not**: ortamda torch kurulamadı, PyTorch kodu çalıştırılamadı (değerler mini autograd + sonlu farkla doğrulanmış aynı sayılar); mini autograd kodu gerçekten çalıştırıldı.

**Örnek Çalışmalar'daki 4 örnek açılır/kapanır, başlangıçta KAPALI**: kullanıcı istedi; mevcut `.sahne-head`/`.sahne-body` bileşeni (Türev "Sahne N" ile aynı, yeni JS yok) kullanıldı — `<h3 class="sahne-head closed">` + içerik `<div class="sahne-body closed">` (iç `.acc` kutuları/MathJax korunur). Doğrulandı: 4/4 kapalı gelir, tıklayınca açılır/kapanır, MathJax kapalıyken de typeset edilmiş, 375px'te taşma yok.

**XOR Hikâye: "✅ İki gizli nöronla aynı tabloya bakalım" kutusu**: kullanıcı "iki nöron için de aynı tablodan kanıt yap" dedi → tek-nöron kutusunun hemen altına: z₁=10x₁+10x₂−5, z₂=10x₁+10x₂−15, z_y=10h₁−10h₂−5 tablosu (4 nokta, h=[z>0]); toplam kuralı HER nöron için hâlâ geçerli (kırılan "çıkış tek bir z'nin artan fonksiyonu" varsayımı); z₁ sırasında (0,0)<(1,0)=(0,1)<(1,1) XOR çıktısı 0→1→0 = iki eşik gerekir. Sayılar Python'la doğrulandı.

**Örnek Çalışmalar 1-3: Problem → Girdi → Mimari → Hesap yapısı**: kullanıcı "sorular ne soruyu anlamıyorsun, karşıdakine önce problemi anlat, inputları göster, mimariyi gözünde canlandır" dedi. Her örnek artık 🎯 Problem (düz dille: ne çözmeye çalışıyoruz, kelime→sayı neden) → 📥 Girdi (tablo) → 🏗️ Mimari (açılmış 3 adımlı RNN SVG'si: x kutuları, h hücreleri, W_xh/W_hh/W_hy okları, h₀, çıkış kutusu; Örnek 3'te h değerleri + doğru cevap/kayıp kutusu) → 🧮 Hesap sırasıyla. SVG'ler `min-width:560px` + `overflow-x:auto` sarmalayıcıda (dar ekranda yatay kaydırılır, ipucu satırı var). **Ders**: elle-hesap örneğinde "formül"ü vermeden önce okuyucuya problem + girdi + şekil ver; sayıların NE olduğu anlaşılmadan hesap anlamsız.

**Örnek Çalışmalar şekilleri küçültüldü**: kullanıcı "çok büyük kalmış" dedi → SVG `max-width:720px` → `500px` (`min-width:480px`); dar ekranda hâlâ yana kaydırılır.

**Örnek Çalışmalar 1-3 İNTERAKTİF + iki sütun (`js/lesson-rnn-ornek.js`)**: kullanıcı "mimariyi yukarı çek, her şey tek ekrana sığsın, interaktif olsun" dedi. Yerleşim: üstte kısa 🎯 Problem; altında `.rex-grid` (sol: kontroller + canlı MathJax hesap, sağ: açılmış RNN SVG'si; ≤900px tek sütun). Ö1: 3 kelime `<select>` (kötü −1 … harika +1) + hazır cümle düğmeleri + W_xh/W_hh/W_hy kaydırıcıları; Ö2: ilk kelime (kedi/köpek) + hazır W_hh düğmeleri ("hafızayı boz"); Ö3: W_hh/α + "🔧 Bir öğrenme adımı at" (gerçek gradyan inişi, p 0,53→0,64→0,90…), "↺ başa dön". Hepsi `render()` ile SVG + `\[aligned\]` hesabı yeniden yazar (`tx()` rAF-debounce'lu typeset; yalnız `#rex*calc` yaprakları yazılır). Ö4 ve Python kutuları statik (varsayılan değerler). `rex3whh` step=0.001 (yuvarlama 0,466'yı bozmasın). **Ders**: statik "Python kodu ile aynı sonuç" iddiası interaktif sürümde yalnızca varsayılan ayarlar için geçerli — kod kutusu başlığında bunu belirt.

**Örnek Çalışmalar'a açılıp kapanan "🗺️ İleri (& geri) yayılım haritası" (Bütün Resim dili)**: kullanıcı "büyük resimdeki gibi ileri yayılım/geri yayılım haritası ekleyelim, iç mekanizmayı görelim" dedi. Ö1/Ö2: yalnız ileri yol (eğitim hedefi yok), Ö3: ileri yol + geri yayılım ağacı (L→p→z_y→{W_hy, h₃→z₃→{W_xh,W_hh,h₂→z₂→…→z₁}}, 7 yaprak, altta "yaprakları topla" özeti). Aynı `.xf-*`/`.xt-*` bileşenleri + paylaşılan `[data-pop]` motoru; HTML `js/lesson-rnn-ornek.js` içinde üretilir (`fwdHtml/bwdHtml`), değerler `fwdUpd/bwdUpd` ile canlı; pop-up kaynakları (`xtsrc-rx*_…`/`xtsrc-r3_…`, toplam ~40) `#rexSrc` gizli deposuna dinamik yazılır (türetme + canlı sayı + "💬" sözel cümle). Kabuk `.acc.xt-wrap` (kapalı gelir, ⛶ tam ekran). Dikkat: pop-up kaynağı yalnız açılırken kopyalanır — açıkken kaydırıcı oynarsa pop-up yenilenmez (yeniden hover). Tüm data-pop'ların kaynağı var (missing=[]), MathJax hatası 0.

**Örnek 1-2'deki geri yayılım haritası KALDIRILDI (karar)**: önce eklendi (kullanıcı "geri yayılım nerde" dedi), sonra kullanıcı "ağırlıkları zaten biz veriyoruz, geri yayılımı nerde kullanacağız" diye itiraz etti → `AskUserQuestion` ile "kaldır, yalnız ileri yol kalsın" seçildi (PR #346 geri alındı). Geri yayılım ağacı yalnız **kullanıldığı yerde**: Örnek 3 (W_hh güncellenir) ve Örnek 4. Ö1-2 = ileri yayılım + hafıza dersi. **Ders**: bir bileşeni "tutarlılık" için her örneğe koyma — o örnekte GERÇEKTEN kullanılıp kullanılmadığına bak; çıktısı hiçbir yerde tüketilmeyen bir harita gürültüdür.

**RNN Ekstra'daki eski numara/atıf düzeltildi**: "3) Neden RNN'i eğitmek zor?" başlığındaki artık anlamsız "3)" kaldırıldı; "unrolling widget'ında ve Geri Adım 5'te" (silinmiş/yer değiştirmiş yerlere atıf) → "Bütün Resim'deki δ zinciri (Geri Adım 6) ve Örnek Çalışmalar Örnek 3".

## Örnek Çalışmalar — KENDİ KENDİNİ EĞİTEN sürüm (önceki "elle ayarlı kaydırıcı" sürümlerinin yerini aldı)

Kullanıcı Örnek 1'e bakıp "burası çok elle ayarlanmış kaldı, yanıltabilir; ileri yayılımda yalnız tek cümle görüyoruz, hafızanın zamanla azalmasını gösteriyor; **kendi kendini bulan sisteme çevirelim, geri yayılım ve büyük resim tekrar olsun, açılır kapanır olsun, kod da ona göre değişsin, bütün örnekler için aynısı**" dedi. Sonuç (`js/lesson-rnn-ornek.js` baştan yazıldı, `mount(cfg)` fabrikası):
- **Ağırlıklar elle verilmez**: kötü bir başlangıçtan (Ö1: 0,5/1,2/0,5 — ilk kelimeye takılan; Ö2: 0,5/0,2/0,5 — zayıf hafıza; Ö3: 1/0,5/1) tam-yığın gradyan inişi (ortalama BCE, α=0,5; Ö3 α=1) ile ağ kendisi bulur. Düğmeler: ▶ eğit / ⏸ / 🔧 1 adım / ↺ başa dön + α kaydırıcısı; kayıp eğrisi (SVG), ağırlık "başlangıç → şimdi" etiketleri, doğru-sayısı.
- **Eğitim verisi tablosu** (Ö1: 4 cümle "kötü/harika ama kötü/harika" → olumlu/olumsuz, son kelime belirler ama ağ bunu bulmalı; Ö2: kedi/köpek ve ___ → miyav/hav; Ö3: tek cümle). Satıra tıklayınca şekil, hesap ve büyük resim o cümleyi gösterir.
- **Geri yayılım + büyük resim geri geldi** (önceki "Ö1-2'de kaldır" kararı koşulu değişince geçersiz: artık gradyanlar GERÇEKTEN kullanılıyor — güncelleme). Statik `.acc.xt-wrap` kabuğu HTML'de (lesson-linreg.js `.acc-head`/`.xt-full-btn` dinleyicileri yükleme anında bağlandığı için DİNAMİK üretme!), içi `mount` ile `#rexNmap`/`#rexNsum`'a yazılır: ileri yol + geri ağacı + pop-up kaynakları (`#rexSrc`, `r1_/r2_/r3_` önekli) + "cümle başına ve ortalama gradyan" tablosu + güncelleme satırı. Ö3'te ayrıca "🔙 Bir adımın içi" (δ₃→δ₂→δ₁, üç ağırlığın gradyanı ve güncellemesi, MathJax).
- **Kod ona göre değişti**: Ö1-3 Python kutuları artık TAM EĞİTİM döngüsü (ileri_geri fonksiyonu + epoch döngüsü); Ö4: PyTorch `opt.step()` döngüsü + kütüphanesiz mini autograd eğitimi. Kodlar çalıştırılıp çıktıları yorum olarak gömüldü (scratchpad'de `codes.py`/`gen.py` üreticileri, repoda yok); **JS motoru ile Python epoch 100'de birebir aynı** (Ö1: 2,11/0,36/3,93; Ö2: 1,13/2,31/3,83; Ö3 1 adım: 1,04/0,806/1,082). PyTorch kodu torch kurulamadığı için çalıştırılmadı (sayfada not var).
- Performans: ▶ eğit sırasında her tikte yalnız ucuz kısım (tablo, şekil, eğri) çizilir; MathJax + pop-up kaynakları ~350 ms'de bir ("ağır" render). Pop-up açıkken eğitim sürerse açık pop-up yenilenmez (hover ile yeniden aç).
**Ders**: örnek "elle ayarlanmış sihirli sayılar"la başlarsa okuyucu ağırlıkların nereden geldiğini sorar — ağırlıklar HER ZAMAN eğitimden gelmeli, başlangıç bilerek kötü seçilmeli; bir bileşenin (geri yayılım) kaldırılması kararı, o bileşenin çıktısı kullanılmadığı içindi — kullanım geri gelince bileşen de geri gelir.

## Yapı Taşları → İstatistik: "15) Değerlendirme Metrikleri — modelin karnesi" modülü (`ytmod-15`)

Kullanıcı RNN örneğindeki log-loss pop-up'ında "1−p adımı nerde?" diye takıldı (y=1 iken (1−y)=0 ile ikinci terim sıfırlanıyordu) ve "değerlendirme metriklerini İstatistik'e ekleyelim" dedi; `AskUserQuestion` ile kapsam = **hepsi** (sınıflandırma + regresyon + kayıp). Modül `t_ist` kategorisinde Modül 12'nin hemen ardında (HTML sırası 10,11,12,**15**; numara 15 çünkü 13-14 Trigonometri'de — kasıtlı, yeniden numaralandırma yapılmadı). İçerik: 💡 Hikâye (%99 doğruluk, 0 hasta), 🌍 4 gerçek-hayat kartı (hastalık taraması, spam, ev fiyatı, dil modeli — hepsi çalışılmış sayılarla), `yts-15-1` karışıklık matrisi + A/B modelleri, sınıflandırma (accuracy/precision/recall/F1) ve regresyon (MAE/MSE/RMSE/R²) formülleri, `yts-15-2` **log-loss nasıl okunur** (y=1 / y=0 tablosu, 0,693=ln2 "fikrim yok", perplexity), 4 "Soru N:" alıştırması (`.mprog` 0/4). `js/app.js`: `CAT_MODULES.t_ist`'e `{n:15}` ve `MOD_SCENES["ytmod-15"]` (2 sahne) eklendi (ağaçta "📂 İstatistik içindekiler"de görünür, doğrulandı). Tüm sayılar Python'la doğrulandı. RNN Örnek Çalışmalar'daki L pop-up'ına bu modüle atıf eklendi.

## LSTM modülü tpl-cl şablonuna taşındı (adım 1 — iskelet)

Kullanıcı "yavaştan lstm e geçsek mi" dedi; RNN şablon olarak alındı. `#model-lstm` düz `.sechead` yapısından 8 aşamalı `.tpl-cl` akışına çevrildi (hepsi kapalı): 1 Giriş, 2 Hikâye (BOŞ), 3 Gerçek Hayat (BOŞ), 4 Nedir (eski Fikir+Kapılar), 5 Simülasyon (vana paneli/tam hücre; cyan override'a `#model-lstm` eklendi), 6 Bütün Resim (BOŞ), Ekstra (GRU), 7 Örnek Çalışmalar (BOŞ — uzak-bağlam "kedi" görevi: RNN öğrenemez, LSTM f kapısını bulur), 8 Test. Mevcut widget'lar (`lstmPipe`, `lc_*`) kapalı gövdede çalışıyor, MathJax hatası 0, 375px'te taşma yok. Sıradaki adımlar (kullanıcıyla, her biri ayrı PR): boş aşamaları RNN kalıplarıyla doldurmak.

## LSTM modülü — mimari şeması yenilendi + 4 boş aşama dolduruldu (adım 2)

Kullanıcı Stanford/Colah tarzı iki LSTM şeması gösterip "senin çizdiğin amatör kalmış, RNN'deki mimari güzeldi" dedi ve "boşlara niye ekleme yapmadın" diye sordu (ilk adımda boş aşamaları bırakmıştım — ders: bir modülü şablona taşırken doldurulabilen boş aşamayı "sonra" diye bırakma, içeriği hemen yaz).
- **`js/lesson-lstm-cell.js`**: `window.lstmCellSvg(pre, v)` — dik açılı hücre çizimi (c hattı üstte, h hattı altta, σ σ tanh σ kutuları, ⊗/⊕, tanh elipsi, xₜ aşağıdan). `v` verilmezse sembolik (Nedir'deki `#lstmArch`), verilirse canlı sayılı + akış kalınlığı (Simülasyon `#lstmPipe`; `app.js`'teki eski vana-çizimi kaldırıldı).
- **2️⃣ Hikâye** (Hochreiter 1991 → H&S 1997 → Gers 2000 → Cho 2014 GRU) ve **3️⃣ Gerçek Hayat** (çeviri, konuşma, el yazısı, zaman serisi, müzik) yazıldı.
- **6️⃣ Bütün Resim** (`js/lesson-lstm-big.js`): tek hücre adımı; ileri yol (xf) + geri ağaç (xt: h→o/c→f,i,c̃→z→12 yaprak + `∂c/∂c₋₁=f` "gradyan otobanı" yaprağı) + ~25 pop-up. Girdiler Simülasyon'daki `lc_x/lc_h/lc_c`. 12 yaprak + c₋₁ gradyanı sonlu farkla doğrulandı. Kök h için ∂h/∂h=1 varsayılır.
- **7️⃣ Örnek Çalışmalar** (`js/lesson-lstm-ornek.js`): T=30 "kedi/köpek + 29 boş adım"; RNN ve LSTM yan yana kendi kendine eğitilir (lr 0,5), kayıp eğrisi + gradyan sağlığı grafiği, Python kod kutusu; JS ile Python epoch bazında birebir aynı (LSTM 0,552/0,024/0,004/0,001; RNN 0,693 takılı). **Dürüst not sayfada**: skaler LSTM başlangıca çok duyarlı — aynı ayarla T=15/20'de LSTM de takılıyor, RNN T=15'e kadar öğreniyor; bu yüzden demo "LSTM her zaman kazanır" değil "mekanizma: hafıza çarpanı bir kapı" diye çerçevelendi ve başlangıcın LSTM lehine seçildiği açıkça yazıldı. **Ders**: bir karşılaştırma demosu yazmadan önce parametre ızgarasını tara; sonuç kırılgansa bunu gizleme, sayfada söyle.
- **Ders (tekrar)**: `pkill -f` zincir ortasında kabuğu öldürür (bu oturumda iki kez oldu) — sunucuyu kapatmak için ayrı bir komut kullan ya da hiç kapatma.
Sıradaki: kullanıcı LSTM'den geriye (Nöral/Temeller) dönüp önceki dersleri düzeltecek, sonra Vektör & Nokta Çarpım.

## Vektör & Nokta Çarpım modülü tpl-cl şablonuna taşındı + Örnek Çalışmalar

Eski düz yapı (hero → hikâye → gerçek hayat → 1-4 sechead → test) 8 aşamaya bölündü: 1 Giriş (hero + "Neden şimdi?"), 2 Hikâye, 3 Gerçek Hayat, 4 Nedir (vektör nedir + nokta çarpımın iki yüzü), 5 Simülasyon (`#vecCanvas` oyuncağı), ➕ Ekstra (matris/transpoz/QKᵀ), 6 **Örnek Çalışmalar** (yeni), 7 Test. **Bütün Resim aşaması bilerek YOK** — bu derste geri yayılım/ileri-geri akış yok (RNN'den türeyen şablonda Bütün Resim = ileri+geri ağaç; ders gradyan içermiyorsa boş placeholder yerine hiç koyma). `js/lesson-vektor-ornek.js`: 3 canlı örnek (kelime benzerliği + kral−erkek+kadın; arama motoru uzunluk tuzağı: nokta çarpım B'yi, cosine A'yı seçer; attention skor tablosu softmax(QKᵀ/√d) + sorgu açısı kaydırıcısı), her biri `.sahne-head` kapalı + Python kod kutusu; JS ile Python birebir (doğrulandı). Kral·kraliçe=0 (2 özellikli oyuncakta dik) sayfada açıklandı.

## GERİYE DÖNÜK ŞABLON UYGULAMASI (RNN/LSTM'den türeyen akış → önceki derslere) — kullanıcı: "geriye dönük bütün dersleri düzenle, RNN hariç; önce müfredat uygun mu bak, değilse kendin karar ver"

Kapsam kararı: LSTM'den ÖNCEKİ dersler = Lineer Regresyon, Aktivasyon, XOR, Neural Network (+ Vektör, bitti). Yapı Taşları bilinçli dışarıda. Her ders için müfredat denetimi: şablon = Giriş, Hikâye, Gerçek Hayat, Nedir, **Simülasyon**, **Bütün Resim** (yalnız ileri/geri yayılımı olan derslerde), Ekstra, **Örnek Çalışmalar (kendi kendine öğrenen)**, Test. XOR/NN'de Bütün Resim Simülasyon'dan ÖNCEYDİ → RNN düzenine (Simülasyon → Bütün Resim) çevrilecek. Softmax/Embedding/Seq2Seq/Attention/Multi-Head/Transformer hâlâ düz yapıda (LSTM'den SONRA geliyor; kullanıcı "geriye dönük" dediği için bu turda kapsam dışı, istenirse ayrı iş).

**1) Lineer Regresyon (bu PR)**: müfredat uygundu, eksik 5 şey tamamlandı: görsel (hero SVG), 2 Hikâye (Ceres/Gauss–Legendre/Galton/Cauchy), 3 Gerçek Hayat, 4 Nedir (model + maliyet + sisli vadi/gradyan alçalma), **6 Bütün Resim** (`js/lesson-linreg-big.js`: Simülasyon'daki canlı veri/Θ ile ileri yol x→h→e→E + geri ağaç E→hᵢ→Θ₀/Θ₁ katkıları + yaprakları topla + 11 tür pop-up; nokta sayısı m değişince ağaç yeniden kurulur; `window.__linState()` / `__linBigRender()` kancası `lesson-linreg.js`'te), **7 Örnek Çalışmalar** (`js/lesson-linreg-ornek.js`: ev fiyatı kendi kendine eğitim + Gauss kapalı form karşılaştırması; α karşılaştırması 0,001/0,02/0,07/0,08 — sonuncusu patlar; Gauss'un tek formülü tablosu). JS = Python birebir (GD 600 tur: Θ₀=1,0229 Θ₁=0,7837 E=0,0180; α tablosu 0,0854/0,0250/0,0180/patladı); Büyük Resim türevleri Simülasyon Adım 3 ile aynı sayı. Test 8️⃣ oldu.

**2) Aktivasyon Fonksiyonları (geriye dönük şablon)**: müfredat uygundu (1-5, Ekstra, Test vardı); eksik **Bütün Resim** ve **Örnek Çalışmalar** eklendi. 6 Bütün Resim (`js/lesson-act-big.js`): tek nöron x,w,b→z→a=f(z)→L ileri yol + geri ağaç L→a→z→{w,b}, fonksiyon seçici (σ/tanh/ReLU/Leaky), canlı "f′(z) sinyalin %kaçını geçiriyor" yorumu + pop-up'lar; dw/db sonlu farkla doğrulandı. 7 Örnek Çalışmalar (`js/lesson-act-ornek.js`): (1) 8 katmanlı tek-nöronlu zincir σ/tanh/ReLU kendi kendine eğitilir (σ lr 0,05/0,1/0,3'te 1024/512/171 turda L<0,001; tanh 43/22/7; ReLU 11/5/5 — Python birebir), (2) ölü ReLU vs Leaky (L=9,333 sabit vs 0,166), (3) f′(z) tablosu + 0,25⁸ elle hesap. Test 8️⃣. **Ders**: örnek yazmadan önce parametre ızgarasını tara — ilk tasarım (hedef 0,9) ReLU'yu zaten hedefte başlatıyordu, hedef 0,5'e çekilince karşılaştırma lr'den bağımsız tutarlı çıktı.

**3) XOR (geriye dönük şablon)**: müfredat büyük ölçüde uygundu; iki değişiklik: (a) **sıra RNN düzenine çevrildi** — Simülasyon artık 5️⃣, Bütün Resim 6️⃣ (eskiden tersiydi; içerik/id'ler değişmedi, sayfa içi "6️⃣'daki …" atıfları 5️⃣'e güncellendi), (b) **7️⃣ Örnek Çalışmalar** eklendi (`js/lesson-xor-ornek.js`): (1) tek nöron AND/OR/XOR kendi kendine eğitilir (AND 0,0087 / OR 0,0046 / XOR 0,6931 — XOR'da w=0 zaten tek nöronun ULAŞABİLECEĞİ en iyi nokta, "takılma" değil; simetri yüzünden gradyan tam 0), (2) 2-2-1 ağ XOR: 12 rastgele başlangıçtan 9'u çözüyor, 3'ü (#2,#5,#7) yerel tuzakta takılıyor — dürüstçe sayfada yazıldı, 4 temsilci başlangıç (#0,#1,#2,#5) seçilebilir, (3) çözülmüş ağın (h₁=VEYA, h₂=VE) dört girdideki ileri yolu tablosu. Python birebir; Test 8️⃣. Not: XOR Giriş'indeki "6️⃣'da ağ ağırlıkları kendi bulacak" cümlesi 5️⃣'e çevrildi ama Örnek Çalışmalar'ın da aynı vaadi tuttuğu unutulmamalı.

**4) Neural Network (geriye dönük şablon — bu turun sonuncusu)**: (a) sıra RNN düzenine çevrildi (Simülasyon 5️⃣, Bütün Resim 6️⃣; "6️⃣'daki" atıfları güncellendi), (b) boş duran **Ekstra** artık dolu: NumPy karşılığı (matris çarpımıyla 4 noktanın tek işlemde ileri yolu; kod gerçekten çalıştırıldı — bu oturumda `pip install numpy` çalıştı, torch yine yok → PyTorch kodu yazılmadı, sayfada belirtildi), (c) **7️⃣ Örnek Çalışmalar** (`js/lesson-nn-ornek.js`): (1) katman genişliği — 2-k-1 ağ XOR'u 12 başlangıçla dener, k=2→10/12, k=3,4,8→12/12 (Python ile aynı LCG başlangıçları: `s=(s*1664525+1013904223)%2^32`, birebir), (2) parametre sayacı (784-128-10 → 101.770), (3) (1,0) noktasının matris zinciri MathJax ile elle. Test 8️⃣.
**Geriye dönük işin sonucu**: Lineer Regresyon, Aktivasyon, XOR, Neural Network ve Vektör artık 8 aşamalı şablonda (Vektör'de Bütün Resim yok — gradyan içermiyor). **Dokunulmayanlar**: Softmax, Embedding, Seq2Seq, Attention, Multi-Head, Transformer (LSTM'den sonra geliyor, hâlâ düz `.sechead` yapısı, `data-stage` yok) ve Yapı Taşları (bilinçli dışarıda). Başka modüllerde de "BOŞ — eklenebilir" yer tutucuları kalmış olabilir: `grep -c 'tpl-empty-tag">BOŞ' index.html`.
**Ders (tüm tur)**: her örneği yazmadan önce Python'da parametre ızgarası tara; sonuç kırılgansa (LSTM T=15/20, XOR 9/12, ReLU lr) bunu gizleme, sayfada söyle. İlk tasarım iki kez yanlış çıktı (aktivasyon hedefi 0,9; LSTM başlangıcı) — ızgara olmadan yayımlansaydı yanıltıcı olurdu.

## Neural Network sayfası görselleştirildi (kullanıcı: "ne bir mimarisi var ne çizimi, çok sade bir anlatım — hünerlerini göster")

Önceki tur NN'i şablona taşımıştı ama sayfa neredeyse çizimsizdi (hero'da ileri/geri döngü şeması dışında ağın KENDİSİ hiç çizilmemişti). `js/lesson-nn-net.js` eklendi: **`window.nnNetSvg(spec)`** genel ağ çizici (katman/nöron daireleri, ağırlık çizgisi = kalınlık |w| + renk mavi(+)/kırmızı(−), nöron dolgusu = etkinlik, bias etiketi, ağırlık sayıları, akışlı kesikli çizgiler `.nn-edge-flow`, kırpma ⋮ + `showN` katman başına gösterilecek nöron sayısı). Kullanıldığı yerler: **Giriş** (`#nnHeroNet`, 2-2-1 akışlı), **Nedir** (1 tek nöron anatomisi `#nnNeuronAnat` sayılı: çarp→topla→bias→g→a; 2 mimari `#nnArchSvg` W şekilleri; 3 🧰 **Kendi ağını kur** `#nnBuild` — katman/nöron ±, W şekilleri, parametre sayısı; 4 🌍 gerçek ölçek 784-128-64-10 `#nnReal`, 109.386 parametre), **Simülasyon** (🕸️ `#nnLive`: nnW* kutularına bağlı canlı ağ + x₁/x₂ seçimi + XOR karar haritası canvas; 🎞️ `#nnTrain`: eğitimi adım adım izle — başlangıç #0/#3/#8/#9, çizgiler/harita canlı değişir, "↳ ağırlıkları yukarıdaki kutulara aktar"). Eğitim = `lesson-nn-ornek.js` ile aynı LCG başlangıçları/lr 1,0/4000 tur: #0,#3 çözer (0,003), #8,#9 takılır (0,348) — Python ile birebir. Karar haritası: girdi karesinde p(x₁,x₂) ısı haritası, nokta çerçevesi yeşil=doğru.
**Ders**: bir sayfayı "şablona uydurmak" (aşama başlıkları/sıra) ile "iyi ders yapmak" aynı şey değil — kullanıcı aşama iskeletinin ötesinde görsel içeriği (mimari çizimi, canlı ağ) bekliyor; NN gibi mimarisi olan bir derste ağın kendisinin çizilmesi ilk iş olmalı. Diğer derslerde de (Lineer Regresyon, Aktivasyon, XOR…) "çizimi yeterli mi" kontrolü yap.

## LSTM — "🔎 Neyle ne çarpılıyor?" (Nedir aşaması, `js/lesson-lstm-gate.js`)

Kullanıcı RNN şemasında W_xh/W_hh/b_h açıkça yazılıyken LSTM'de "neyle ne çarpılıyor, hangi ağırlıklar" anlaşılmadığını söyledi ("RNN'i çok iyi anlatıp LSTM'den hiçbir şey anlamadıysam burada sorun vardır"). Kök neden: `lstmCellSvg` yalnız σ/tanh kutularını çiziyordu, ağırlıklar ve çarpma işlemi görünmüyordu. Çözüm: (1) `#lstmGate`: bir kapının içi RNN şeması diliyle (h₋₁→×U→+ ←b, x→×W→+, aktivasyon, çıkış; sarı halkalarla İleri ▶ / ↺ adım adım), kapı seçici f/i/c̃/o, x ve h₋₁ kaydırıcıları, canlı MathJax formül, "📑 Notasyon — kim kim? (RNN ile eşleme)" (W_x·↔W_xh, U↔W_hh, b↔b_h; RNN'de bir set, LSTM'de dört), altta dört kapının W/U/b/W·x/U·h/z/çıktı tablosu; (2) `lstmCellSvg` kutu girişlerine `Wfx+Ufh+bf` vb. etiketler. Ağırlıklar Simülasyon'daki `Wgt` ile aynı; sayılar önceki hesapla birebir (f 0,673 / i 0,666 / c̃ 0,740 / o 0,715). **Ders**: bir kavram bir derste notasyonla netleşmişse (RNN), benzer mekanizmanın sonraki dersinde (LSTM) AYNI notasyon ve şema dili kullanılmalı; "LSTM = dört RNN-benzeri hücre" köprüsü açıkça kurulmalı. Not: iki ayrı kez yetkisiz birleştirme sonrası kullanıcı "yayınla mı dedim" dedi (#359 geri alındı, #360) — **kullanıcı "birleştir" demedikçe PR'ı birleştirme**; bu kez "hazırla ve birleştir" açıkça söylendi.

**LSTM Simülasyon — vana paneline "📑 Notasyon — kim kim?" kutusu**: kullanıcı vana paneli şemasına bakıp "yine çok bir şey anlamadım, notasyon ekle" dedi. `#lstmPipe`'ın üstüne kapalı gelen `.acc` eklendi: c₋₁, f, c̃, i, ⊗, ⊕, c, tanh, o, h, σ/tanh kutuları (`Wfx+Ufh+bf` = W·x+U·h₋₁+b), x_t/h_{t−1} — "şemada / anlamı / ne yapar" tablosu + uyarı: bu panelde f,i,o,c̃ kaydırıcıyla ELLE verilir, gerçekte x ve h₋₁'den hesaplanır (Nedir → "Neyle ne çarpılıyor?" ve tam hücre bölümüne yönlendirme). **Ders**: bir şemanın her görsel öğesi (harf, daire, kutu) için AYNI sayfada notasyon bulunmalı; yeni bir şema bloğu eklerken notasyonu baştan ekle.

**LSTM vana paneline RNN'deki gibi "İleri ▶ / ↺ Sıfırla"** (`js/lesson-lstm-step.js`): kullanıcı "rnn'deki gibi bir ileri ekle, oradaki mantığın aynısı, oraya bak" dedi. RNN `scInit`'teki `fSteps` mantığı birebir: her basış = 1 adım; ilgili düğümler SARI HALKA (`lstmCellSvg(pre,v,hl)` 3. parametre `hl` — `['x','h0','c0','fbox','ibox','gbox','obox','mulf','mului','plus','mulo','tanhe','ct','ht']`; `app.js` `drawPipe` `window.__lstmPipeHL`'yi okur, `window.__lstmPipeRedraw` dışarı açılır), formül adım adım kurulur (yeni kısım kalın sarı), altında "Adım n / 8" + açıklama callout'u. 8 adım: kapılar (kaydırıcıdan) → f·c₋₁ → i·c̃ → toplama c → c sonraki adıma → tanh(c) → o·tanh(c) → h tamam. Kaydırıcı oynatılınca mevcut adımın sayıları canlı güncellenir. Son adımdan sonra düğme "↺ Baştan". **Süreç notu**: kullanıcı bu istekte "birleştir" demedi → PR açıldı, BİRLEŞTİRİLMEDİ (onay bekleniyor).

**LSTM şemaları küçültüldü**: kullanıcı "bu mimari çok büyük, en boy oranını küçült" dedi. Vana paneli (`#lstmPipe`, `drawPipe` içinde) ve Nedir şeması (`#lstmArch`) artık `min-width:560px; width:100%; max-width:660px` ve ortalı (geniş ekranda ~880×450 → 660×339; 375px'te 560px, mevcut `overflow-x:auto` sarmalayıcıda yatay kaydırılır).

**LSTM hücre şeması etiketi**: kutu altındaki kriptik `Wfx+Ufh+bf` → `W·x+U·h₋₁+b` (kullanıcı "ufh ne, notasyonda da yazmıyo" dedi); Notasyon tablosu W/U/b'yi tek tek açıklıyor. **Ders**: şemadaki her kısaltma notasyonda okunur biçimde tanımlı olmalı.

**LSTM şemalarında kullanıcı-ayarlı boyut** (`js/lesson-lstm-size.js`): kullanıcı "mimariyi ayarlanabilir yap, boyunu ben genişleteyim/uzatayım" dedi. `#lstmArch` ve `#lstmPipe` üstüne genişlik (360–1400) + yükseklik (200–800) kaydırıcıları ve ↺ varsayılan; `preserveAspectRatio=none` (metin hafif uzar/ezilir). `drawPipe` her çizimde stil yazdığı için `svg.dataset.sized` varsa stile dokunmaz.

**LSTM vana paneli artık GERÇEK hesap yapıyor (ağırlıklar şemada)**: kullanıcı RNN şemasını gösterip "değiştiremiyorum, ağırlıkları olması gereken yerlere yaz" dedi. f/i/o/c̃ kaydırıcıları kaldırıldı; yerine x, h₋₁, c₋₁ + 12 ağırlık kaydırıcısı (`lv_W/U/b{f,i,c,o}`) geldi, `drawPipe` z=W·x+U·h₋₁+b → σ/tanh ile kapıları hesaplar. Eski `lv_f/i/o/ct` girdileri GİZLİ ve programatik yazılıyor (step.js `rd()` onları okuyor). `lstmCellSvg` `v.Wt/v.zz` verilirse her kutunun altına `W= U= / b= z=` yazar. `drawPipe` sonunda `__lstmStepRefresh` (step.js, `busy` bayrağıyla özyineleme korumalı — yoksa draw↔drawPipe sonsuz döngü). **Ders**: "elle ayarlanan" bir değeri hesaplanana çevirirken eski girdileri okuyan HER dosyayı (step.js) grep'le.

**LSTM şemasında ağırlıklar ilgili hatlara yakın (RNN gibi)**: kullanıcı "ağırlıkları rnn'deki gibi ilgili yerlere yakın yaz" dedi. Her kapının dikey sapının solunda mavi `×W=…` (x ağırlığı), sağında kırmızı `×U=…` (h₋₁ ağırlığı), altında `b=` / `z=`; girdi düğümlerinin yanında canlı `x = …` ve `hₜ₋₁ = …`. Vana paneli varsayılan boyutu etiketler sığsın diye 660→760px.

**LSTM vana paneli — şemanın iki yanında sezgisel sözel kapı açıklamaları**: kullanıcı "mimarinin sağı solu boş, burayı sezgisel/sözel anlatımla kullan: f unutma ne, i nasıl giriş, c̃ aday ne, o çıkış ne — burası RNN'den zor" dedi. `#lstmPipe` artık `.lv-grid` (sol `.lv-side`: f + i, orta şema, sağ `.lv-side`: c̃ + o) içinde; benzetme "defter" (c = defter/uzun hafıza, h = ağızdan çıkan söz). Her kartın altında canlı sarı satır (`#lvT_*`, `drawPipe` doldurur). ≤1300px'te şema üstte tam genişlik, kartlar altında. Şemanın altında "Tek cümleyle" callout'u. `lesson-lstm-size.js` boyut çubuğunu `.lv-grid`'in ÖNÜNE koyar. **Ders**: şemanın etiketi/sayısı "ne" olduğunu söyler, "neden" için yan yana sözel kart gerekir.

**LSTM — zamanda açılmış 3 hücre yan yana** (`js/lesson-lstm-unroll.js`, `#lstmUnroll`, Simülasyon'da vana panelinin altında): kullanıcı "RNN'deki tek hücre/many-to-one gibi, LSTM'de 2-3 tanesini yan yana görmek istiyorum" dedi. Kompakt dik açılı hücre ×3 (σσtanhσ kutuları, ⊗/⊕, c hattı üstte, h hattı altta, x₁..x₃ aşağıdan); AĞIRLIKLAR vana panelindeki `lv_W/U/b*` kaydırıcılarıyla ORTAK (aynı hücre 3 kez), yalnız c ve h hücreler arası geçer; x₁..x₃ kaydırıcıları, c₀=h₀=0; Many-to-one (çıktı yalnız son hücreden) / Many-to-many (her hücrede çıktı) düğmeleri; altta canlı hesap + "f₂×f₃ = hafızanın hücre 3'e ulaşma payı". Çıktı kutusu doğrudan h (çıktı katmanı yok).

**LSTM Örnek Çalışmalar — "Örnek 2: Many-to-one, 30 kelimelik cümle"** (`js/lesson-lstm-m2o.js`, `#lstmM2oBody`, Ö1'in altında): kullanıcı "many-to-one için 30 kelimelik örnek yapalım, mimaride yaptığı hesabı da kodu da görmek istiyorum" dedi. 30 kelimelik cümle ("kedi dün akşam … kıpırdamadı" / "köpek …"; kelime→sayı elle: kedi=+1, köpek=−1, diğer 29=0), Ö1 ile AYNI başlangıç/lr 0,5/1500 epoch; ▶ eğit / ⚡ hemen bitir / ↺; sonra `t` kaydırıcısı/chip/otomatik oynat ile 30 adım gezilir: o adımın tek-hücre şeması (`lstmCellSvg`, canlı W/U/b/z) + hesap metni + c,h ve f,i,o zaman grafikleri; t=30'da cevap p=σ(w_hy·h₃₀). Python kod kutusu (eğitim + 30 adımlık iz) çalıştırıldı; JS ile Python birebir (f=(0,50; 0,205; 1,704), why=6,875, h₃₀=0,965, p=0,9987). **Dürüst not sayfada**: eğitilmiş tek-hücre ağ f≈0,87, i≈0,84 ile hafızayı "kapı kapatarak" DEĞİL h₋₁ üzerinden kendini besleyerek (U_c=1,27) taşıyor, x=0 adımlarında c büyümeye devam ediyor. **Denendi ve ELENDİ**: anahtar kelimenin konumu değişken (t=1/10/20 vb.) eğitim seti — skaler LSTM'de yakınsamadı (kayıp 0,693'te takıldı), bu yüzden anahtar hep t=1. **Ders**: demoyu yazmadan önce Python'da dene; kırılgansa daha basit ama doğru kurguya dön ve nedenini kaydet. Cümle uzunluğu için `console.warn` kontrolü var (ilk yazımda 26 kelime çıkmıştı).

**Örnek 2 (many-to-one) eğitimi adım adım**: kullanıcı "eğit otomatik ilerliyor, 1 adım 1 adım ilerletemiyorum" dedi → `⏸` + `🔧 +1 epoch` / `+10` / `+100` düğmeleri eklendi (`js/lesson-lstm-m2o.js`); her adımdan sonra kayıp, p ve 30 adımlık şema/grafik yeniden çizilir. **Ders**: otomatik oynatan her eğitim düğmesinin yanına tek adım (+1) düğmesi koy.

## ACİL DÜZELTME — LSTM'de eksik `</div>` tüm siteyi gizledi + sürüm etiketi yanlış yerdeydi

Kullanıcı canlıda "diğer sayfalar gelmiyor, sürüm bilgisi güncellenmiyor" dedi. **İki ayrı kök neden**:
1. **PR #366'da (LSTM vana paneli ağırlıkları) eksik bir `</div>`**: "✅ Bu panelde f,i,o,c̃ artık elle verilmiyor…" callout'unu regex ile değiştirirken (`.*?</div></div>` ile eşleşip `…</div></div>` ile geri yazmıştım) bu callout aynı zamanda `.acc`'nin kapanışlarını da yutmuştu; yerine yazılanda 3 yerine 2 `</div>` vardı. Sonuç: `#model-lstm` hiç kapanmadı, sonraki 13 `.model` (aktivasyon, xor, neural, softmax, embedding, seq2seq, attention, multihead, transformer, matematik, vektor, **yol**, pedia) onun İÇİNE yuvalandı; LSTM `display:none` iken hepsi görünmez oldu → ana sayfa boş. **Tespit**: `s.count('<div')-s.count('</div>')` = +1 (commit başına hesaplayınca c797f54'te 0→1). Bu oturumda #367'den beri bu farkı "zaten vardı" diye GÖRMEZDEN gelmiştim — YANLIŞTI; fark 0 olmak zorunda.
2. **Görünen sürüm etiketi `.sb-ver` (index.html satır ~26) `v2026-10-11 22:00 TR` idi ve ben bir türlü güncellememiştim**: `replace('v2026-10-12 18:00 TR', …)` hiçbir şeyle eşleşmediği için SESSİZCE hiçbir şey yapmıyordu (yalnız `?v=` bump'ları tutuyordu). Kullanıcıya "etiket v… yazmalı" demem de yanlıştı. Artık etiket `v2026-10-13 14:00 TR` ve tüm `?v=` aynı damga (`202610131400`).
**Dersler (her PR öncesi ZORUNLU kontrol)**: (a) `div` açma/kapama farkı 0; (b) tarayıcıda 16 sayfanın hepsi için `[data-model]` tıkla → `#model-X` yüksekliği > 0 ve hiçbir `.model` başka `.model` içinde değil (`m.parentElement.closest('.model')` boş); (c) sürüm etiketini ELLE değil, mevcut değeri okuyup yerine yaz ve değiştiğini `assert` et — `str.replace` sessizce başarısız olabilir; (d) regex ile blok değiştirirken yutulan kapanış `</div>`'leri say.

## Softmax, Kelime Temsili (Embedding), Seq2Seq → 8 aşamalı şablon (tek PR, 3 commit)

Kullanıcı "önerilerinle beraber bizim şablonu kelime temsiline, seq2seq'e ve softmax'a uygula" dedi (Seq2Seq için öneriler: encoder-decoder mimari çizimi + "toplama" örneği). Üçü de Giriş/Hikâye/Gerçek Hayat/Nedir/Simülasyon/…/Ekstra/Örnek Çalışmalar/Test akışına çevrildi (hepsi kapalı; Simülasyon cyan override'a `#model-softmax/-embedding/-seq2seq` eklendi).
- **Softmax** (`js/lesson-sm-big.js`, `lesson-sm-ornek.js`): Bütün Resim (L→p_y→∂L/∂z_i = p−y, pop-up’lı) + 3 örnek (z'yi sayımlardan eğit: kayıp tabanı = entropi 0,898; sıcaklık tablosu + 1000 LCG çekilişi; taşma/kararlı softmax z−max). JS = Python.
- **Embedding** (`lesson-emb-big.js`, `lesson-emb-ornek.js`): skip-gram, 6 merkez kelime + 6 AYRI bağlam vektörü (ilk prototip — bağlamlar da kelime — zayıf kümeler verdi), 2B, tam softmax, kayıp tabanı ln2=0,693; kendi kendine eğitim (epoch 0 kayıp 1,781 → 500'de 0,694; aynı grup cos 1,00, farklı grup ≈ −0,51; tohumdan bağımsız). Ekstra: tablo/parametre sayısı + "yüz" bağlamsal sorunu.
- **Seq2Seq**: Bütün Resim aşaması **bilerek YOK** (gradyan akışı = BPTT, RNN/LSTM'de gösterildi; Vektör'deki gerekçeyle aynı). Aşamalar 1,2,3,4,**5 Simülasyon**,Ekstra,**6 Örnek Çalışmalar**,**7 Test**. Mimari şeması (`arch()` üretici, LSTM görsel dili: c üstte sarı, h altta mavi, 🍾 bağlam) hero'da ve Nedir'de; Simülasyon = **toplama** ("7+5"→"12"): ağ **çevrimdışı numpy ile eğitildi** (elle yazılmış LSTM BPTT, Adam lr 0,01, H=24, D=8, 90 eğitim/10 sınav sorusu, 800 epoch; kontrol noktaları epoch 0/30/150/800 `js/lesson-s2s-weights.js` ~176 KB), tarayıcı yalnız İLERİ hesabı yapar (`js/lesson-s2s-add.js`: İleri ▶ adım adım encoder→bağlam→decoder, canlı c/h ısı şeritleri, 10×10 sınav ızgarası). **JS = Python 400/400 (4 nokta × 100 soru) birebir.** Eski Bahdanau hizalama oyuncağı Simülasyon'un altında korundu. Örnek 1 = gerçek eğitim (Python kutusu sayfadan çıkarılıp çalıştırıldı, çıktı aynı), Örnek 2 = darboğaz sayı sayma (`lesson-s2s-ornek.js`; deney değil, aritmetik — sayfada öyle yazıyor).
- **Dürüst notlar sayfada**: eğitimde görülmeyen 10 sorudan 7'si doğru (epoch 150'de 8, 800'de aşırı uyumla 7); yanlışlar 4+9, 7+1, 9+1. Ağ tarayıcıda eğitilmedi.
- **Dersler**: (1) JS'te token adını HTML'e yazarken `<s>` gibi değerleri KAÇIR (`&lt;s&gt;`) — ham `<s>` strikethrough etiketi açıp SVG'nin kalanını yuttu (2 hücre kayboldu); (2) `git checkout index.html` TÜM kaydedilmemiş index.html değişikliklerini siler — üretici betikle yeniden üretmek gerekti; (3) betikleri `wire()` ile eklerken `anchor+tag` ters sırada dizilir — bağımlı betikleri (weights → add) ters ver ya da sırayı kontrol et; (4) ana kabukta stdin bekleyen `cat >> /dev/null` komutu saniyelerce takıldı — asla koyma; (5) küçük SVG'de `viewBox` üst sınırını etiketlerin/çıktı kutularının çakışmadığı şekilde (negatif y) ayarla, ekran görüntüsüyle bak.

## Kelime Temsili — "🧭 En temelden: veriden öğrenmeye, adım adım" (`js/lesson-emb-steps.js`)

Kullanıcı Örnek 1'e bakıp "nasıl, nereden öğreniyor, sıfırda gerçek komşularını mı" diye sordu; Bütün Resim'deki kutu/ok diyagramı "çok anlaşılır değil" bulundu, ayrıca skip-gram'ın AĞ şeması hiç çizilmemişti. 4️⃣ Nedir'in başına `#embSteps` eklendi: 8 adım (📚 12 minik cümle → komşuluk çiftleri; 🔢 W/C tabloları + one-hot şeması; 🎯 soru; ✖️ skorlar e·c tek tek; 📊 softmax + kayıp; ⬅️ δ=p−y, ∂L/∂e=Σδc, ∂L/∂c=δe; 🔧 güncelle + "+1/+10 adım" yerel kopya; 🔁 500 epoch sonucu), çift ve ağ durumu (epoch 0/10/100/500) seçilir, üstte canlı SVG ağ (one-hot → 2 nöronlu e → 6 aday + olasılık çubukları). Motor Örnek 1 ile AYNI (`window.__embLab` = init/epoch/loss…; betik sırası: ornek → steps). Bütün Resim girişine "bu bir 3 adaylı kısaltma" notu eklendi. Python ile birebir: epoch 0, kedi→uyudu: p=0,162, L=1,821, ∂L/∂e=(−0,094; −0,195), α=0,5 sonrası p=0,167, L=1,791. **Dürüst not**: epoch 0'da skorlar ≈0 olduğu için p≈1/6 ve tek adımın etkisi küçük (bu yüzden "+10 adım" düğmesi var).

## SÜREÇ KURALI (güncel, önceki "birleştir demedikçe birleştirme" kuralının YERİNE geçer)

Kullanıcı: "bir daha birleştir diye sorma; bir şey yap diyorsam yap, cümleden anlaşılır; cevap ver diyorsam cevap ver; yap diyorsam sonra yayınla." → **Soru = yalnız metin cevabı. İstek/iş ("yap", "ekle", "göster", "düzelt" vb.) = uygula, doğrula, PR aç ve KENDİN birleştir (squash); onay sorma.** Birleştirdikten sonra tek satırla bildir.

## Seq2Seq — "🧠 Nöron/katman görünümü" (`js/lesson-s2s-add.js` içinde `neur()`, `#sa_neur`)

Kullanıcı "seq2seq'e de nöron katmanlı şema ekle" dedi (skip-gram'daki gibi ağ şeması). 5️⃣ Simülasyon'da hücre animasyonunun hemen altına, AYNI durumu (soru a+b, model epoch'u) paylaşan canlı şema: 6 zaman sütunu (3 encoder + 3 decoder), her sütunda aşağıdan yukarı girdi kutusu → gömme (8'den ilk 4 nöron) → LSTM gizli katmanı (24'ten bağlam `|h|` en büyük 6 nöron, gerçek değerlerle yeşil/kırmızı) → decoder'da 13 nöronluk çıktı katmanı (olasılığa göre mavi, kazanan yeşil çerçeve + %); sütunlar arası yinelemeli bağlar, encoder→decoder 🍾 bağlam (h ve c) kutusu. `run()` artık decoder adımında tam olasılık vektörünü (`pv`) da döndürür. JS=Python parite (400/400) bozulmadı. **Ders**: bir katmandaki düğümleri aynı x'e dizip dikey sıralamak katman olduğunu gizler — katman = yatay sıra, katmanlar dikey yığın; ilk çizimde bu ters yapılmıştı, ekran görüntüsüne bakmadan fark edilmezdi.

**Kelime Temsili adımları, 6. adım (Hata ve gradyan) — komşu vektörü gradyanı sayılarla**: kullanıcı tablodaki `∂L/∂c = δ·e` satırlarını anlamadı (c, e, gradyan neydi). Adım artık harfleri tanımlar (e, c_k, δ_k), tabloda aday başına δ, `δ·e = gradyan` (çarpma açık yazılı), `c eski → c yeni = c − α·grad` ve **skor e·c önce → sonra** (doğru aday ↑ artar, yanlışlar azalır) gösterir. **Ders**: ilk sürümde "e'ye uzaklık yaklaştı/uzaklaştı" ölçtüm — yanlış metrik (vektörler orijine yakınken yanlış adaylar da "yaklaştı" çıktı); hareketin gerçek etkisi **skorun (nokta çarpımın) değişimi**. Bir etkiyi sayıyla gösterirken doğru ölçüyü seç, ekranda ters çıkarsa anlatıyı değil metriği sorgula.

## Kelime Temsili — ➕ Ekstra: "word2vec'in ek parçaları" (`js/lesson-emb-extra.js`)

Kullanıcı bir Medium yazısını (Muhammed Büyükkınacı, "Word2Vec Nedir? (Türkçe)", 2018) gösterip "burada ek birkaç şeyden bahsediyor" dedi; ortam Medium'a erişemedi (403), kullanıcı sayfa metnini yapıştırdı. Yazıdaki sayfada olmayan konular Ekstra'ya eklendi: ağın şekli (one-hot V → D gizli, aktivasyonsuz = lookup → V çıktı + softmax), **CBOW ↔ Skip-gram** (canlı: cümle + pencere 1–3 kaydırıcısı + yöntem düğmesi, hangi eğitim örnekleri çıkıyor: pencere 1'de skip-gram 10, CBOW 6 örnek), hiperparametreler (pencere, vektör boyutu, epoch; t-SNE), ön işleme (küçük harf, cümle, noktalama, stop-words, lemmatization — Türkçe ek sorunu, fastText), 3 hızlandırma hilesi (deyim birleştirme, seyreltme, negatif örnekleme), **negatif örnekleme hesabı** (V/D/k kaydırıcıları: V=100.000, D=300, k=10 → 30.000.000 vs 3.300 çarpım-toplam, ≈9.091×; "tam softmax'ın hızlı yaklaşığı" notu), hazır Google News modeli (100 milyar kelime, 300 boyut, ~1,5 GB) + gensim satırları (**çalıştırılmadı**, kodda öyle yazıyor), Gerçek Hayat'a restoran önerisi kartı. Python (çalıştırıldı) ile JS birebir: 10/6/18 örnek ve hesap sayıları. Yazıdan alıntı yok, kendi cümlelerimiz; kaynak sayfada anılıyor.

## Seq2Seq — ➕ Ekstra: "Seq2Seq'in ek parçaları" (`js/lesson-s2s-extra.js`, `#s2sExtra`)

Kullanıcı Kelime Temsili'ndeki gibi "Seq2Seq sayfasına da aynı şekilde yazıdan ekle" dedi; Seq2Seq için özel bir yazı verilmedi → standart kaynakların (Sutskever 2014, Cho 2014, Bahdanau 2014) öne çıkan ama sayfada olmayan konuları eklendi, sayfada kaynak isimleri anılıyor. Canlı: **teacher forcing** (aynı soru için decoder girdisi: doğru rakam / kendi çıktısı / hata sokulmuş 1. basamak → exposure bias) ve **beam search** (genişlik 1/2/3/5; sıralı diziler + log olasılık + 100 soruda greedy vs beam doğruluğu ve farklı cevap sayısı). `run(ck,a,b,feed)` opsiyonel `feed` aldı (decoder girdisi override), `window.__s2sBeam` eklendi (JS `js/lesson-s2s-add.js`). Python'da bağımsız numpy beam search ile birebir (7+5, epoch 30: [1,12,12] −2,0179; [1,1,12] −2,349; [1,6,12] −2,7406; beam(3)≠greedy 7 soru; epoch 150/800'de 0 soru). **Dürüst not sayfada**: iyi eğitilmiş modelde dağılım keskin olduğu için beam = greedy; fark yalnız olasılıkların yayıldığı (epoch 30) durumlarda ve beam'in daha iyi olduğu garanti değil (7 farklı cevaplı soruda doğru sayısı değişmedi: 2/100). Statik: girdiyi tersten okutma, çok katmanlı/çift yönlü encoder, padding+maskeleme, BLEU, sözlük softmax maliyeti (word2vec bağlantısı). **Ders**: demo varsayılan durumunu (ckpt) ekrandaki açıklama metniyle tutarlı seç; `<select>` değerini state'ten ayrı unutma (`$('xe_ck').value=S.ci`), yoksa seçici ile state ayrışır.

## Kelime Temsili — Bütün Resim: "Bu hangi model?" + mimari şeması + notasyon (`js/lesson-emb-arch.js`, `#embArch`)

Kullanıcı Bütün Resim'deki skip-gram kutu/ok diyagramına bakıp "bu hangi model, çok anlaşılır değil, tahminle ilgili şeyler anlaşılmıyor, mimari görselleştirme ve notasyon olsun" dedi. Bütün Resim'in en başına: (1) 🏷️ "Bu hangi model?" callout'u (word2vec — Skip-gram; tek gizli katman, aktivasyonsuz, softmax çıktı; ağırlıklar iki tablo W ve C; eğitim sonunda kullanılan W), (2) **canlı mimari şeması** — x (one-hot) → ×W satır oku → e → ·C → skor s → softmax → **TAHMİN p** ↔ **GERÇEK y** → L; değerler aşağıdaki `eb_*` girdilerinden canlı (`window.__embArch`; p ve L Bütün Resim ile birebir doğrulandı), (3) açık gelen **📑 Notasyon tablosu** (x, W, e, C/c_k, s_k, p_k=tahmin, y_k=gerçek, δ_k=tahmin hatası, L, ∂L/∂·, α; boyutlarıyla) ve "'Tahmin' ne demek?" açıklaması. **Ders**: bir diyagram "hangi model, hangi çıktı tahmin, hangisi gerçek" sorusunu kendisi cevaplamıyorsa kutu/ok yetmez — modelin adı, katman şeması ve her harfin tablosu aynı yerde olmalı; "tahmin" kelimesini somut bir nesneye (p) bağla.

## Kelime Temsili — Örnek 4: "Eğitilmiş vektörleri kullanmak" (`js/lesson-emb-kullan.js`, `#embUse`)

Kullanıcı word2vec'i baştan kavrarken "kitabı modele verdik, ilk iş vektöre çevirmek mi?" diye sordu (cevap: hayır — ön işleme → sözlük/one-hot → pencereyle çiftler → RASTGELE vektörler → tahmin oyunuyla eğitim → vektörleri kullan), sonra "vektörleri nasıl kullanırız akışını canlı örnekle ekle ve sonraki adımı anlat" dedi. Örnek Çalışmalar'a Örnek 4: mini "Hogwarts" kitabı (11 üç kelimelik cümle, 14 kelime, pencere 1 → 44 çift), tarayıcıda skip-gram (tam softmax, D=4, lr 2, 500 epoch); (1) **en yakın kelimeler** (eğitim öncesi rastgele ↔ sonrası: harry→hermione 1,00, ron 1,00, okudu 0,77…), (2) **vektör girdili sınıflandırıcı vs one-hot girdili** (yalnız harry=öğrenci, snape=öğretmen etiketli; ron/hermione %100 öğrenci, dumbledore %0 — one-hot'ta etiketsiz kelimeler %50 "tahmin yok"), (3) 🧭 "sınır ve sonraki adım" callout'u: sabit vektör → LSTM/GRU → Seq2Seq → attention → Transformer. Python (`hp_full.py` sayfadaki kod kutusu) ile JS birebir (W[harry] = [−1,20766; 1,63077; 0,57541; 0,52755]). **Dersler**: (1) ilk sürüm lr·V/2 (etkin lr 3,5) kullanıyordu: 200. epoch'tan sonra yörünge salınıp JS ile Python 600'de ~0,015 ayrıştı (ilk 100 epoch birebir) — **parite bozulursa önce öğrenme hızını (kararlılığı) şüphele**, lr 2'ye indirince 500 epoch'ta 5 haneye kadar aynı; (2) Python'un `sum()`'ı telafili toplar, JS düz toplar — float parite için düz döngü yaz (burada asıl neden bu değildi ama risk gerçek); (3) bir bölümü index.html'de bulurken `m.index('7️⃣ Örnek Çalışmalar')` metin içi atıfa (Ekstra'daki "7️⃣ Örnek Çalışmalar → Örnek 3") denk geldi — başlığı `<span>…` ile ara, ve ekleme sonrası ekran görüntüsüyle yerini doğrula.

## Kelime Temsili — Örnek 4 devamı: "😈 Draco sorunu" (`js/lesson-emb-draco.js`, `#embDraco`)

Kullanıcı "arkadaş olmadıklarını nasıl anlıyor, iyiyi kötüden nasıl ayırıyor" diye sordu → Örnek 4'ün altına AYNI motorla (skip-gram, D=4, pencere 1, SEED 1, lr 2, 500 epoch) Draco'lu 15 cümlelik kitap (60 çift, 18 kelime) eğitilir; harry'ye cosine: ron 1,00, hermione 1,00, **draco 0,68**, dumbledore 0,49, snape 0,48 (Python ile birebir). Sonuç yorumu sayıya göre yazıldı (ilk taslak "çok yakın" diyordu, gerçek 0,68 çıktı → metin düzeltildi). Vektörde "düşman" yönü yok; callout LSTM/attention/Transformer'a bağlar ve "model iyi/kötüyü bilmez, istatistik öğrenir" der. **Ders**: açıklama metnini sayıyı görmeden yazma; demoyu çalıştırıp metni gerçek değerlere göre kur.

## Ders sırası yeniden düzenlendi (bağlam denetimi sonrası)

Kullanıcı "dersler çok iç içe geçti, bağlamı kaybettim" dedi; denetim: Softmax, kendisini kullanan Embedding/Seq2Seq'ten sonra geliyordu, Vektör RNN→LSTM akışını kesiyordu. Yeni sıra (sidebar = ağaçta `tier`,`v` sırası, `js/app.js` NODES): Lineer → Aktivasyon → XOR → NN → **Softmax** (tier 3, v10, pre nn) → RNN → LSTM → **Vektör** (tier 4, v75) → Embedding (pre vek,soft) → Seq2Seq (pre lstm,emb,soft; tier 5) → Self-Attention → Multi-Head → Transformer. Giriş "🔗" cümleleri güncellendi (Softmax, Vektör, Embedding, Seq2Seq); ders içeriğine dokunulmadı. Doğrulama: 16 sayfa görünür, ağaçta kart çakışması yok. **Ders**: sidebar sırası elle değil ağaçtan türüyor — sırayı değiştirmek için NODES'taki tier/v/pre'yi düzenle, HTML'i değil; yeni ders eklerken önkoşulunun (ör. softmax) kendisinden ÖNCE geldiğini kontrol et.

**RNN/LSTM girişleri yeni sıraya göre düzeltildi**: RNN Giriş'inde bağlantı kutusu hiç yoktu → "🔗 Kaldığımız yer" eklendi (NN/Softmax'te her örnek tek başınaydı; RNN sırayı taşır; girdiler skaler). RNN Ekstra'sı Vektör'e GERİYE atıf yapıyordu ("hatırlarsan") ama Vektör artık RNN'den sonra → "ileride göreceksin" diye çevrildi. LSTM Giriş'ine "girdiler hâlâ tek sayı, kelime→vektör sonraki durak" ve Hikâye sonuna "attention'a giden yol: Vektör → Embedding → Seq2Seq" eklendi. **Ders**: sırayı değiştirince "hatırlarsan / gördüğün gibi" ifadeleriyle geriye atıf yapan cümleleri tara — hedef ders artık sonra geliyor olabilir.

**Tüm derslerde geriye/ileriye atıf taraması (sıra değişikliği sonrası)**: betikle her dersin metninde, SONRA gelen derslere "gördün/hatırla/daha önce/Kaldığımız yer" bağlamlı atıflar arandı. Düzeltilenler: Neural Network ("Vektör dersindeki fikri hatırla" → ileri atıf), Kelime Temsili ("sıradaki büyük adım Attention" Seq2Seq'i atlıyordu → Seq2Seq→Attention), Yapı Taşları referans modülleri (Aktivasyon/RNN/Self-Attention/Multi-Head'e "hatırla/gördüğün gibi/demiştik" → "bak/anlatıldığı gibi/not düşülür"; Yapı Taşları sırada ilk ama referans kitabı olarak her an açılabildiği için geriye değil nötr atıf). Softmax→Embedding/Seq2Seq atıfları zaten ileri/gelecek zamanlı, dokunulmadı. **Ders**: atıf taramasını sıra değiştiren her PR'da tekrarla (sidebar sırası ağaçtan türüyor).

## Seq2Seq Simülasyon — "🔬 Hücrenin içine gir" + "📈 Ağırlıklar nasıl değişti" (`js/lesson-s2s-inside.js`, `#s2sInside`)

Kullanıcı encoder-decoder şemasını gösterip "içini açık, işlemleri görebileceğimiz, ağırlıkların nasıl değiştiğini öğrenebileceğimiz" bir görünüm istedi. `#s2sAdd`'in hemen altına: (1) 6 hücre seçici (Encoder 1-3, Decoder 1-3) + nöron seçici → seçilen hücre/nöron için 4 kapının gerçek **W·x, U·h₋₁, b, z, aktivasyon, değer** tablosu, `c = f·c₋₁ + i·c̃` ve `h = o·tanh(c)` canlı sayılarla, kapı seçilince 32 katkı çubuğu (8 W·x + 24 U·h₋₁; üstüne gelince "W × girdi = katkı"), decoder'da 13 skor → softmax → seçilen; (2) ağırlık ısı haritaları: gömme/encoder W/decoder W/çıktı katmanı için epoch 0/30/150/800 + değişim (800−0), ort |w|, kareye tıklayınca TEK ağırlığın dört epoch'taki yolculuğu (çizgi grafik), toplam 6.765 ağırlık. Soru/model seçimi `window.__s2sAdd` durumundan; `lesson-s2s-add.js` `all()` sonunda `window.__s2sInsideRender` çağırır. Doğrulama: `window.__s2sInsideCheck()` — kendi hücre hesabı ile `__s2sRun` h değerleri 1e-15 farkla aynı (4 model). **Dürüst sınır sayfada**: yalnız 4 anlık fotoğraf var; her gradyan adımını tarayıcıda göstermiyoruz (ağ çevrimdışı eğitildi). **Ders**: "içini göster" isteğinde şeklin kendisini büyütmek yerine AYNI gerçek ağırlıkları kullanan ayrı bir "mikroskop" paneli (hücre → nöron → kapı → katkılar) ve ağırlık için zaman boyutu (checkpoint karşılaştırması) kurmak, anlatıyı sayılara bağlıyor.

## Sürüm etiketi kuralı (GÜNCEL): gerçek saat + PR numarası

Kullanıcı canlıda `v2026-10-14 11:00 TR` görüp "şu an saat 17:44, saat yanlış; #385 de yazsın ki rakamları karşılaştırıp onaylayabileyim" dedi. Önceki etiketlerdeki saat/tarih UYDURMAYDI (gerçek saatin ileri tarihliydi). Artık `.sb-ver` etiketi **`vYYYY-MM-DD HH:MM TR · #PR`** biçiminde: saat ELLE yazılmaz, `TZ=Europe/Istanbul date '+%Y-%m-%d %H:%M'` ile komuttan alınır (aynı değer `?v=YYYYMMDDHHMM` damgası olur); `#PR` = o değişikliği getiren PR'ın numarası (PR açıldıktan sonra numara bilinir; PR numaraları issue'larla ortak sayıldığı için bir önceki + 1 tahmin edilip PR açılınca doğrulanır, yanlışsa düzeltilir). Kullanıcı canlıdaki etiketle merge edilen PR'ı karşılaştırır. **Ders**: saat/tarih bilgisini hiçbir zaman tahminle yazma; her seferinde sistem saatinden oku.

## Seq2Seq Simülasyon sadeleştirildi — harfli bölümler + ağır paneller kapalı (#387)

Kullanıcı "simülasyonu kontrol et, kafam daha da karıştı" dedi. Ölçüm: 5️⃣ Simülasyon tek ekranda ~3.600 px, numarasız 6 panel (animasyon, nöron görünümü, 10×10 sınav, hücrenin içi, ağırlıklar, Bahdanau) art arda; "Dürüst not" ortada sıkışmış, "🔬 İkinci oyuncak" başlığı artık yanlış (birden çok panel var), decoder'da "%100 emin" yazısı çıktı kutusunun değil GİRDİ kutusunun altındaydı (hangi şeye emin olduğu belirsiz). Düzeltmeler: giriş paragrafı A–F haritası (A Animasyon, B Nöron/katman, C 10×10 sınav, D Hücrenin içi, E Ağırlıklar, F Bahdanau = bu ağdan bağımsız); D ve E `.sahne-head/.sahne-body` içinde KAPALI başlar (`#s2sInside` D, `#s2sWeights` E; `lesson-s2s-inside.js` iki host'a yazar); Dürüst not A–C'den hemen sonra, D'nin önüne; "%emin" çıktı kutusunun sağına (`%100`); Bahdanau başlığı "F) Ayrı konu". **Ders**: bir bölüme panel ekledikçe kullanıcıya haritayı (hangi parça ne, hangisi ayrı konu) da ver; yeni içerik ekleyen her tur sayfanın toplam uzunluğunu ve sıralamasını da gözden geçirmeli. JS string'ine `'` içeren Türkçe metin eklerken kaçır (`A\'daki`).

**A–F haritası tıklanır oldu (#388)**: kullanıcı haritadaki "D) Hücrenin içi (kapalı, açmak için tıkla)" metnine tıklayıp "bir şey olmuyor" dedi — o madde düz `<li>` metniydi, gerçek açılır başlık (`.sahne-head`) sınav tablosunun ALTINDA duruyordu. Maddeler `<a class="s2s-go" data-goto="s2sSecX">` bağlantısı oldu (A `#s2sAdd`, B/C `#s2sSecB/C` add.js içinde, D/E `#s2sSecD/E` sahne kapları, F `#s2sSecF`); `lesson-s2s-inside.js`'te delegasyonlu tek dinleyici: hedefte kapalı `.sahne-head` varsa açar, sonra `scrollIntoView`. **Ders**: bir metin "tıkla" diyorsa o metin gerçekten tıklanır olmalı; yönlendirme metni yazarken hedefin kendisine bağlantı ver, "aşağıda bir yerde" deme.

**D) Hücrenin içi'ne tek hücre mimarisi + adım adım İleri ▶ eklendi (#389)**: kullanıcı RNN Tek Hücre şemasını (adım adım vurgulu, dik açılı) örnek gösterip "buraya tek hücre mimarisini entegre et, geri yayılım şart değil, iyi kısımları al" dedi. Yeni şema çizilmedi: LSTM sayfasındaki `window.lstmCellSvg(pre,v,hl)` (js/lesson-lstm-cell.js) yeniden kullanıldı, seçilen NÖRON için gerçek skaler değerlerle (f,i,c̃,o,c₋₁,f·c₋₁,i·c̃,c,tanh(c),h); vektör girdiler için `v.lbl:'dot'` (etiketler `Wx=`/`Uh=`, 24 nöron aynı şemayı kendi ağırlıklarıyla çalıştırır) ve `v.xTxt/hpTxt` seçenekleri eklendi (LSTM sayfasının skaler kullanımı değişmedi). Sağda 8 adımlık İleri ▶ (kapılar → unut → yeni bilgi → topla → ilet → tanh → çıkış kapısı → bitti; sarı kesikli halkalar `hl`), her adım canlı sayılarla. Kod `lesson-s2s-inside.js` `render()` içinde, `#si_cellsvg`/`#si_stepmsg`. **Ders**: aynı görsel dili başka sayfaya taşırken çizici fonksiyonu kopyalama, küçük bir seçenekle genelleştirip yeniden kullan (etiket çakışması 375px'te değil 1300px'te bile çıkabilir — yakın çekim ekran görüntüsüyle bak).

## Self-Attention dersine 3 yeni bölüm (#390) — `js/lesson-att-extra.js`

Kullanıcı üç görsel gösterip (Q/K/V veri akışı, tam Transformer şeması, Q ile K/V'nin farklı dizilerden geldiği şema) "ekleyebileceklerine yap, illa zorunda değilsin" dedi. Görseller KOPYALANMADI (başkasının çizimi), aynı fikirler kendi çizimimizle ve oyuncağın GERÇEK sayılarıyla eklendi (flat `.sechead` yapısı korundu, 4→7 yeniden numaralandı): **4) Mimari: veri akışı ve boyutlar** (`#atFlow`: X(n×d) → W_Q/W_K/W_V → Q,K,V → skor n×n → ÷√d → satır softmax → A·V → Z(n×d), oyuncakla AYNI iki cümle/gömme; "birim" (oyuncak, Q=K=V=X) ↔ "örnek W" (elle seçilmiş, ÖĞRENİLMİŞ DEĞİL, sayfada böyle yazıyor) seçeneği Q,K,V'nin neden ayrı matris olduğunu gösterir; satır toplamı = 1 doğrulandı), **5) Self mi çapraz mı?** (`#atCross`: iki SVG panel + karşılaştırma tablosu; çapraz = Bahdanau'nun Q/K/V diliyle yazılmış hâli, skor m×n dikdörtgen), **6) Büyük resim** (`#atBig`: kendi çizdiğimiz encoder+decoder Transformer şeması, self/maskeli self/çapraz kutuları tıklanınca açıklama; BERT = encoder yığını, GPT = decoder yığını, çapraz katman yalnız encoder-decoder'da). Kendini Test Et'e 2 soru eklendi (Q/K/V neden ayrı, self vs çapraz). Bu bölümler Transformer Bloğu dersinin içeriğini (FFN, Add&Norm ayrıntısı, Multi-Head) bilerek ÖNE ALMAZ; yalnız "bu katman büyük resimde nerede" haritasıdır. **Ders**: SVG'de konteyner etiketlerini içeriğin üstüne yatay koyma (kutularla çakıştı); kenara dikey (`rotate(-90)`) yaz, `viewBox`'ı ekran görüntüsüyle ayarla.

## Self-Attention — "7) W'leri kim buluyor?" eğitim demosu (#391, `js/lesson-att-train.js`, `#atTrain`)

Kullanıcı oyuncaktaki vektör/W'lerin elle ayarlı olduğunu fark etti → W_Q/W_K/W_V rastgeleden gerçekten eğitilen demo. Görev: "hayvan + 2 dolgu + ?" (hayvanın yeri değişir); 144 cümle (115 eğitim/29 sınav), d=6, tam-yığın Adam lr 0,05, LCG tohumlu başlangıç, kelime vektörleri sabit rastgele. **JS = Python 300 epoch'ta birebir** (tohum 1: dikkat payı 0,985; tohum 3: 0,692). **Dürüst not sayfada**: doğruluk tüm tohumlarda %100 ama dikkatin hayvana yoğunlaşması tohuma bağlı (tohum 3,6'da ≈%69). **Ders**: eğitimli demoda doğruluk ile "mekanizma beklenen yolu mu öğrendi" ayrı ölçülmeli; dikkat payını ekranda göster.

## GPT Test dersi — sıfırdan minik karakter dil modeli (#392, `js/lesson-gpt.js`, `#model-gpt`)

Kullanıcı "GPT nasıl uzun cevap yazıyor" diye sordu, sonra "sıfırdan, kaynak sınırlı, basit toplama ve nasılsın→iyiyim yapan bir sistem; ama cevabı yine elle ayarlıyoruz, minimum çabayla öğrenebilecek şekilde nasıl tasarlarız" ve "bunu ayrı bir ders olarak aç, gpt test diye, metni sen oluştur" dedi. Cevap: **kendi kendine denetim** — metin kendi etiketini verir (her karakterin sonraki karakteri). Sayfa: sidebar'da Transformer Bloğu'ndan sonra `🤖 GPT Test` (`data-model="gpt"`), Yol Haritası'nda `llm` düğümüne `tab:'gpt'` bağlandı (tier 10, sidebar sırasını ağaç belirler). Aşamalar: 1 Giriş (SVG), 4 Nedir (`#gtPairs`: satırdan eğitim çiftleri), 5 Simülasyon (cyan override'a `#model-gpt` eklendi), Ekstra (ChatGPT ile fark tablosu), 6 Test (5 soru). **Hikâye / Gerçek Hayat / Bütün Resim bilerek YOK** (bu bir uygulama/deney sayfası, bkz. Seq2Seq/Vektör'deki gerekçe).
- **Metin (`js/lesson-gpt.js`)**: 80 toplam (`a+b=c.`, a,b∈0–9, `(a*10+b)%5==3` olan 20'si eğitimden BİLEREK çıkarıldı = "görmediği") + 10 diyalog (`soru>cevap.`), 90 satır, 727 karakter (= 727 soru–cevap çifti; eski "816" sayısı yanlıştı, ölçüm sonrası düzeltildi), V=40 karakter. Bağlam penceresi N=10 (satır başı `.` ile dolgu).
- **İki öğrenici**: (1) sayma modeli (son k karakter → en çok gelen; görülmemiş bağlamda k küçülür = geri düşme), (2) sinir ağı (embedding D=8 → 80 → tanh H=64 → softmax V, tam-yığın Adam lr 0,01, 300 epoch, ≈8.100 parametre, tohum 1/2/3).
- **Doğrulama**: JS = numpy (`gpt_page.py`, sayfadaki kod kutusu) kayıp 6 hane, doğru sayıları ve çıktılar birebir (tohum 1: epoch 50 → 0,991595; 200 → 0,577467; 300 → 0,561737); sayma modeli de Python ile aynı. Çıktı: eğitimdeki toplamlar 80/80, **görmediği toplamlar 1/20** (şans), diyaloglar 10/10, "7+5=" → 12, "nasılsın>" → iyiyim. Ayrı Python denemesinde (0–19 aralığı, 400 toplam, %20 saklı) görmediği 80'in 8'i bilindi (sayfada Ekstra'da dürüstçe yazılı). Epoch 200'de 3 tohumun hepsi eğitimi tam ezberliyor.
- **Dürüst sonuç sayfada**: iki model de eğitim metnini ezberliyor, görmediği toplamlarda şans düzeyi; kayıp ≈0,56'da kalır çünkü soru karakterleri de tahmin ettiriliyor ve soru sırası rastgele (hata değil). Hiç görmediği soru ("selam>", "nasılsınız>") saçma çıktı verir.
- **Ders**: "elle ayarlanmış mı" itirazına cevap = etiketi metnin vermesi; metni biz üretiyorsak bile **cevap davranışını yazmıyoruz, biçimi tasarlıyoruz** — ve görmediği örneği baştan ayırarak "ezber ↔ öğrenme" farkını ölç.

**GPT Test düzeltmesi (#393)**: `#gtApp` içindeki iki `.acc` (eğitim metni, karşılaştırma tablosu) tıklanmıyordu — `js/lesson-linreg.js` `.acc-head` dinleyicilerini yükleme anında bağlıyor, JS ile sonradan üretilen kutular kapsanmıyor. `lesson-gpt.js` kendi `.acc-head` dinleyicisini üretimden hemen sonra bağlıyor. **Ders**: JS ile üretilen HER açılır kutuda (acc/sahne/tpl) toggle'ı elle bağla ya da statik HTML'e koy; sayfayı bitirince üretilen kutuları gerçekten tıklayarak dene.

## GPT Test — "🔦 Minik GPT" (attention'lı karakter modeli) + mimari şeması (#394, `js/lesson-gpt-mini.js`)

Kullanıcı "attention'ı pencerenin yerine koyup minik GPT yapalım, oluşturduğumuz mimarinin RNN/LSTM gibi ayrıntılı ama anlaşılır şemasını istiyorum" dedi. `lesson-gpt.js`'e üçüncü bir öğrenici kuruldu (kayıt mekanizması: `window.__gptAddModel({name,gen,onPrompt})`, karşılaştırma tablosuna sütun ekler; grid `auto-fit minmax(300px,1fr)`; `window.__gpt` artık `SM,padOf,N,V,IX,DOT,esc,split,scHtml` de açar, `window.__gptHost` = `#gtApp`).
- **Model**: decoder-only, 1 blok, 1 kafa: `x_i = E[c_i]+P_i` (D=16) → `q = x_son·W_Q`, `K=x·W_K`, `V=x·W_V` → `a = softmax(q·K/√16)` → `o=Σ aᵢVᵢ` → `r = x_son + o·W_O` → FFN (16→32 tanh →16) `h = r + FFN(r)` → `W_out` (16→40) → softmax. **Yalnız son konumun çıktısı** kullanılıyor (tek blokta bu GPT'nin son-konum tahminiyle aynı; her konumda tahmin ve LayerNorm yok, sayfada belirtildi). 3.576 parametre, tam-yığın Adam lr 0,01, 800 epoch (~25–30 sn tarayıcıda; ▶ eğit dilimli çalışır). Gradyanlar elle yazıldı ve **sonlu farkla doğrulandı** (`mgpt.py`).
- **Sonuç (dürüstçe sayfada)**: JS tohum 1/2/3 → eğitimdeki toplamlar 80/80, diyaloglar 10/10, **görmediği toplamlar 14/13/16 (/20)**; Python tohum 1–4 → 14/13/14/18. Pencereli MLP 0–2/20, sayma 0–2/20. Nedeni test EDİLMEDİ (büyük olasılıkla paylaşılan W'lerle konumdan bağımsız rakam işleme) — sayfada "ölçtüğümüz yalnız sonuç" yazıyor. Eğitilmiş "7+5=" için dikkat ≈%52–53 "7", ≈%41–44 "5", geri kalan ≈0 (JS 0,53/0,41; Python 0,52/0,44). **JS = Python**: kayıp ilk ~200 epoch'ta 6 hane, sonra kayan-nokta farkı birikir (epoch 400'de 0,5753 vs 0,5823; 800'de ~1e-3), doğru sayıları/çıktılar aynı; sayfadaki Python kutusu (`gpt_mini_page.py`) çalıştırıldı (80/80, 14/20, 10/10). lr 0,02 bazı tohumlarda platoda takılıyor (tohum 3: 51/80), 0,01 dört tohumda da çözüyor — lr'yi değiştirme.
- **Mimari şeması** (`#gmArch`, `drawArch()`): yatay "sütun = pencere konumu" + dikey akış; 10 karakter sütunu (karakter → E ve P üst üste + → x → K,V → skor daireleri → dikkat çubukları → ×/a·V → Σ) ve sağda zincir (o → ×W_O → ⊕ artık → r → FFN (W₁, tanh, W₂) → ⊕ artık → h → ×W_out → softmax → ilk 8 karakter olasılık çubuğu). **Her 16 sayılık vektör gerçek değerleriyle 2×8 renk hücresi** (mavi +, kırmızı −). Başlangıç kutusundaki yazının son 10 karakterini okur (`#gt_p`, chip'ler de aynı kutuyu yönetir), her eğitim diliminde yeniden çizilir. **İleri ▶** 9 adım (karakterler, gömme+konum, q/K/V, skor, softmax, karışım+artık, FFN+artık, çıkış, olasılık): ilgili kısım sarı kesikli halo, diğerleri `opacity .3`; her adımda canlı sayılı açıklama. Notasyon tablosu (`.acc`, kendi click dinleyicisiyle — dinamik üretim) + boyut satırı. Eğitim öncesi dikkat ≈%10'a dağınık, eğitilince iki rakama toplanıyor — şemada izlenir.
- **Dersler**: (1) 16 sayılık vektörü sayı yazmak yerine **renk hücreleri** olarak çizmek, ~1000 öğelik şemayı okunur tuttu; (2) şemada satır etiketlerini (①…⑧) adım başlıklarıyla karıştırma: açıklamalarda daire numarası kullanma; (3) ayrı JS dosyasından ana dosyanın arayüzüne bağlanırken "kayıt kancası" (`__gptAddModel`) kullan, üretici dosyayı kopyalama; (4) node'da UI'sız parite için `window.__gptHost=null` ile yükle.

**Minik GPT şemasına "➕ Seçileni ekle ▶" + tam ekran (#395)**: kullanıcı şemada "7+5=" için yalnız "1" çıktığını görüp "2 neden çıkmıyor" dedi — şema TEK ileri geçiş (tek karakter) gösteriyordu, üretim döngüsü (seçileni pencereye ekle, baştan çalıştır) yalnız anlatılıyordu. `#gm_add`: modelin seçtiği karakteri `#gt_p`'ye ekleyip `#gt_go`'yu tıklar (tüm kartlar/şema aynı yoldan güncellenir); seçilen "." ise "cevap bitti" notu yazar. Tam ekran: `#gmFull` (`.gm-box`) `position:fixed; inset:0` (`.gm-full`), kendi başlangıç kutusu `#gm_p2` (`#gt_p` ile senkron), ✕/Esc ile kapanır, ≥900px'te svg `height:calc(100vh - 240px)` ile bütün şema sığar, altında açıklama kalır. **Ders**: bir döngüyü (üret-ekle-tekrarla) "tek adımlık" bir şemayla gösteriyorsak döngünün kendisini de düğmeyle çalıştırılabilir yap, yalnız metinde anlatma.

**Minik GPT şeması: katman kutuları + 13 adımlı İleri ▶ + hover bilgi kutusu (#396)**: kullanıcı "gömme adımını anlat, E ve P neden ayrı, her katmanı içine alan kutular çiz, İleri adım adım gitsin, üstüne gelince ne olduğu/ne işe yaradığı çıksın" dedi. `drawArch` artık her katmanı (karakter, gömme E, konum P, x=E+P, K ve V, skor, dikkat, a·V, o, W_O+artık, FFN, artık, çıkış, olasılık) `<g class="gm-layer" data-tip>` kutusuna sarar; `TIPS` (Ne / Ne işe yarar) + `LIVE` (canlı sayı) `#gm_tip` kutusunu doldurur (mousemove/click — telefonda dokunma). İleri ▶ 13 adım; aktif kutu sarı kesikli, diğerleri soluk. E = "kim" (40×16), P = "nerede" (10×16); attention sırayı bilmez, bu yüzden toplanır (x=E+P, boyut 16 kalır). **Ders**: yeni değişken (`stepNow`) taşınırken eski `let` bildirimi silinmişti — SVG sessizce boş kaldı; Playwright `pageerror` dinle.

**Minik GPT şeması: ◀ Geri düğmesi (#397)**: kullanıcı "ileriye bir de geri ekle, geriye gelebilelim" dedi. `#gm_prev` İleri ▶'nın soluna; bir adım geri (`stepNow-1`), adım 0'da pasif/soluk. Aynı düğmeler tam ekranda da geçerli (aynı DOM taşınıyor). **Ders**: adım adım gezilen her animasyona baştan geri düğmesi koy.

**Minik GPT: "📚 E tablosu" görünümü (#398)**: kullanıcı "E tablosunu da görelim mimaride" dedi (E'nin nasıl oluştuğunu/eğitildiğini sormuştu). Şemanın altında açık `.acc` (`#gmETab`, `drawE`): 40 satır × 16 sütun ısı haritası (mavi +/kırmızı −), satır başına karakter+kimlik, şu anki pencerede kullanılan satırlar sarı çerçeveli, sağda karakterin eğitim metninde kaç kez geçtiği çubuğu (hiç geçmeyen karakterin satırı eğitimde güncellenmez), hover'da satırın ilk 6 sayısı, `Şimdiki E` ↔ `Başlangıç (rastgele)` düğmeleri (`init` E0 kopyasını saklar, `__gptMini.E0`). Her `drawArch`'ta yenilenir. **Ders**: bir tablonun "eğitimle nasıl değiştiği" sözle anlatılınca yetmiyor; önce/sonra düğmesiyle aynı ısı haritasını yan yana göstermek en kısa yol.

**Minik GPT: eğitim + şema + E tablosu tek ekranda (#399)**: kullanıcı "eğitimi başlatıp aşağı kayıyorum, E tablosuna bakıyorum, mimari için tekrar kayıyorum, çok düzensiz" dedi. Üçüncü kart (tohum/+1/+10/+100/eğit/↺, epoch-kayıp, çıktı, skor, kayıp eğrisi) `#gmFull` içine ÜSTE taşındı (`.gm-ctl`, DOM taşıma — id'ler aynı); `#gmFull` gövdesi `.gm-body` flex: solda şema+açıklama (`.gm-sv`), sağda E tablosu paneli (`#gmETab.gm-et`, artık açılır kutu değil) — dar ekranda alta yığılır. `başlangıç` kutusu (`#gm_p2`) her zaman görünür. Tam ekranda kayıp eğrisi/skor gizlenir (yer için), şema yüksekliği `100vh-300px`. **Ders**: birlikte izlenmesi gereken kontrol + görsel + tablo aynı kapsayıcıda, yan yana olmalı; ayrı kartlar kullanıcıyı kaydırmaya zorlar.

**Minik GPT: "✍️ Modele bir başlangıç ver" kutusu da şemanın kutusuna taşındı (#400)**: kullanıcı "şu kısmı da eklesydin" dedi (başlangıç yazısı + üret + örnek düğmeleri `#gt_chips` sayfanın başında kalmıştı). Üç kardeş eleman (başlık, `#gt_p` satırı, `#gt_chips`) `.gm-prompt` sarmalayıcısıyla `#gmFull` içine, eğitim kartının hemen altına taşındı (DOM taşıma, id'ler ve dinleyiciler aynı); araç çubuğundaki yinelenen `başlangıç` kutusu (`#gm_p2`) gizlendi. Ayrıca #399'daki hata düzeltildi: `.gm-fsonly` kuralı yanlışlıkla her zaman görünür yapılmıştı, `✕ Kapat (Esc)` tam ekran dışında da görünüyordu — `.gm-fsonly{display:none}` geri, yalnız tam ekranda görünür. **Ders**: bir CSS kuralını bir eleman için değiştirirken aynı sınıfı kullanan diğer elemanları (kapat düğmesi) da kontrol et.

**Minik GPT: "📍 P tablosu" başlangıç ↔ şimdi ısı haritası (#401)**: kullanıcı "P için de başlangıç/şimdi haritası ekle" dedi (P satırlarının nasıl oluştuğunu sormuştu). E tablosu panelinin altına `#gm_pt` (10×16, `drawP`, `init` P0 kopyasını saklar → `__gptMini.P0`): `Şimdiki P`/`Başlangıç (rastgele)` düğmeleri, son slot (i=9) sarı çerçeveli, sağda satırın başlangıçtan ortalama |değişimi| çubuğu, hover'da satırın ilk 6 sayısı. **Ölçüm notu**: 800 epoch sonrası satır başına ortalama uzaklık 0,29/0,15/0,29/0,14/0,10/0,21/0,26/0,19/0,31/0,13 (i=0..9) — son slot EN ÇOK hareket eden satır DEĞİL (Adam adım boyutunu gradyan büyüklüğüne göre değil lr'ye göre sınırlar, bu yüzden gidilen yol 'gradyan büyük' demek değil). Kullanıcıya "P[9] en güçlü gradyanı alır" demiştim — gradyanın doğrudan olduğu doğru, ama bunu 'en çok değişir' diye okumak yanlış. **Ders**: bir tablonun 'hangi satır ne kadar değişti' ölçüsü Adam ile gradyan şiddetini yansıtmaz; açıklamada ölçülen şeyi (uzaklık) ve çıkarımı ayrı yaz.

## Ekstra ders: "🧭 Transformer Haritası" (`#model-harita`, `harita/*.html`)

Kullanıcı bir hafta boyunca Minik GPT'yi (7+5= → 1) adım adım kavrarken yaptığımız iki haritanın siteye **ayrı bir ekstra ders** olarak girmesini istedi ("ayrı ekstra ders olarak dursun şimdilik"). Kenar çubuğunda GPT Test'in altında `🧭 Transformer Haritası (Ekstra)` (`data-model="harita"`, NODES'ta karşılığı yok → `applyTreeOrder` sona ekliyor, `rail-meta` stili). Ders sayfası bilerek 8 aşamalı şablonun DIŞINDA: iki kart ve iki bağlantı. Haritalar bağımsız, kendi içinde tam sayfalar:
- `harita/adim-adim.html`: sonsuz tuval (tekerlek/sürükle/pinch), 16 adım, her adımda sol ana kart + sağ "takıldığın yer" notları, gerçek sayılarla ısı haritaları.
- `harita/epoch.html`: dikey monitöre uygun tek sütun; 12 ölçüm anı (epoch 0…800), "hâlde mal fiyatlayan tüccar" hikâyesi, geri yayılım ("oynatsam hata ne olur") ve "kulak düğmesi" ölçümleri, **3 tohumla doğrulama** kutusu.
- Kartlar `target="_blank"` bağlantı: sayfalar tekerlekle yakınlaşma kullandığı için iframe'e GÖMÜLMEDİ (tekerlek hem sayfayı kaydırmak hem yakınlaşmak ister).
- **Sayılar sabit bir kayıttır** (tohum 1, `7+5=`); Python/Node betikleriyle gerçek eğitilmiş modelden çıkarılıp HTML'e gömüldü (betikler repoda yok). Kullanıcı sitede kendi eğitimini yapınca birebir aynı sayıları görmeyebilir; derste bu açıkça yazılı.

**Bu çalışmada ölçülen ve eski varsayımları düzelten bulgular (hepsi epoch sayfasında):**
- Dikkat "yavaş yavaş 7 ve 5'e keskinleşmiyor": 7+5 payı başta ≈%20 (10 slottan ikisine tesadüfen düşen pay), 64. güne kadar toplanmıyor (3 tohumda da ≤%27), asıl toplanma 64–256. gün arası. "Önce düşme" tohuma bağlı (tohum 1: 8. ve 64. gün; tohum 2: 16–32; tohum 3: yok).
- 16–64. günde ilk karakter doğruluğu 100 soruda 47 (üç tohumda aynı) = "hep 1 de" stratejisinin skoru; 64. günde p("1")≈%46 ≈ cevapların %45'inin 1 ile başlama oranı.
- Rakam satırlarının E'de birbirine benzerliği (cosine) ≈0,01 → 0,42–0,51 (64. gün), sonra biraz iniyor. 7–5 arası benzerliğin başlangıç düzeyi tohuma göre çok değişiyor (−0,2…0,5): o sayıya değil rakam-kümesi benzerliğine güvenilmeli. Bu, rakamın DEĞERİNİ (7>5) bildiğini göstermez.
- Görmediği 20 toplamda doğru sayısı 800. günde tohum 1/2/3 için **14/12/14** (cevabın tam eşleşmesi kriteriyle). Eski notlardaki 13–16 başka bir kriterle/ayarla ölçülmüştü; farkın nedeni araştırılmadı.
- Geri yayılım: 1. günde soru/etiket defterlerinin (W_Q, W_K) hataya etkisi ≈0,0001 (3 tohum); 64. günde hata düşüşü ≈0,01 (plato); 128–256. günde tezgâh kartlarının (P) etkisi yükseliyor. Tek ayarın etkisi 'Adam'ın adımıyla aynı değil: Adam ilk adımı herkese ≈ lr kadar atıyor (etkisi ≈0 ayarlar da ±0,01 oynar).
- Kulak düğmesi (her slotun skoruna ±0,05, 100 toplamın ilk karakter hatası): net bir "7 ve 5'e kulak ver" işareti HER epoch'ta yok; ortak olan: 128. günde 5'in tezgâhına kulak vermek hatayı artırıyor (3 tohum).
- Süreç dersleri: (1) betik sunucusunu repo dizininden başlat (`cd $SP` sonrası başlatınca 404/null hatası); (2) JS'te `.tk ul li` gibi genel seçici başka kutulara sızdı — liste stilini `.body>ul>li` ile sınırla; (3) "hep 1 diyor" gibi bir cümleyi doğruluk sayısının eşitliğinden çıkarma, tek tek doğrula ya da yumuşat.
- **Tema (#403):** `harita/*.html` ilk sürümde işletim sisteminin temasını izliyordu; açık temalı kullanıcıda beyaz açılıp koyu siteyle uyumsuz kaldı ("arka plan siyah kalsaydı daha iyiydi"). İki sayfanın `<html>` etiketine `data-theme="dark"` eklenerek koyuya SABİTLENDİ (sayfalardaki `:root[data-theme="dark"]` bloğu zaten vardı). Not: Artifact kopyaları hâlâ sistem temasını izliyor; siteye giren sayfalar koyu.


**3. kart: "3B mimari" (`harita/mimari-3b.html`)**: kullanıcı Minik GPT'nin 3B parçalanabilir mimari şemasını (önce Artifact olarak yapıldı) "siteye üçüncü kart olarak ekle" dedi. Bağımsız tam sayfa, yeni sekmede açılır (`#model-harita` kartı 3). three.js siteye vendorlanmış `js/vendor/three-0.128.0.min.js` ile (`../js/vendor/`), koyu tema sabit. İçerik: tekerlekle parçala + imlece yakınlaş (zoom-to-cursor), sağ tuş/Shift+sürükle kaydır, ok tuşları/W-S/A-D klavye, **birden çok mimari aynı anda** (Minik GPT gerçek eğitilmiş sayılarla; GPT-2 ve Llama tarzı **şekilleri gerçek, hücre sayıları rastgele/şematik**), ⚖ Farklar tablosu (sürüklenebilir), gizlenebilir ayar paneli, isteğe bağlı imleç bilgisi. GPT-2/Llama ölçüleri (768/12 kafa/12 blok/124M; 4096/32-8 GQA/32 blok/≈8 milyar, vocab 128.256) hafızadan yazıldı, kaynakla doğrulanmadı. Kaynak şablon/üretici repoda yok (scratchpad); sayfa doğrudan düzenlenebilir tek dosya.

**3B mimari: kafalar ayrı kartlar (#405)**: kullanıcı "12 kafa ayrı ayrı göster" dedi (bir blokta 12 kafa ≠ 12 blok karışıklığı sorulmuştu). GPT-2'de `heads` parçası 12, Llama'da 32 küçük T×T nedensel-maskeli kart (k1…); Llama'da aynı renkli çerçeveli 4 kart aynı K/V grubunu paylaşır (GQA). `kind:'multi'` parça türü, kart içeriği şematik.

**3B mimari: eşleşen parça vurgusu (#405)**: iki/üç mimari açıkken bir parçaya tıklayınca diğer modellerdeki KARŞILIK da sarı vurgulanır, kamera ikisinin ortasına ve aralarındaki mesafeye göre kadrajlanır, bilgi kutusu alta `↔ <model>: <parça>` satırı yazar (karşılığı yoksa "karşılığı yok", ör. Minik GPT'de LayerNorm). Eşleme `EQ` tablosunda (anahtarlar: tok, emb, pos, x, norm1, Wq/Wk/Wv, attn, oproj, res1, norm2, up, act, down, res2, normf, head, logits, next); Minik GPT'nin q/K/V/skor/a/o parçaları GPT-2/Llama'da 'attn' (kafalar) kartına denk gelir. Yeni mimari eklerken her parça id'sini `EQ`'ya ekle.

**3B mimari: eşleşme daha görünür (#406)**: kullanıcı "Minik GPT'de skora tıklayınca GPT-2'de neye karşılık geldiğini göremedim" dedi — etiket rengi tek başına yetmedi (çok kafa kartı gibi parçaların kenarı yok, küçük). Seçili parça ve eşleşenler artık yarı saydam SARI halo kutusu (depthTest kapalı, üst üste çizilir) + seçiliden eşleşenlere SARI kesikli çizgiyle işaretlenir; kamera mesafesi eşleşenler arası uzaklığa göre açılır. **Ders**: bir bağlantıyı göstermek için yalnız etiket vurgusu değil, iki ucu birleştiren görsel (çizgi/halo) kullan.

**3B mimari: tıklayınca zoom ayarı, tek düzlem başlangıç, kaybolma koruması (#407)**: kullanıcı (1) tıklayınca kameranın o parçaya gitmesinden konumunu kaybettiğini ("hem iyi hem kötü, ayarlanabilir olsun"), (2) Minik GPT'nin başlangıçta tek düzlem gelmesini, (3) bazen boş uzayda kaybolduğunu söyledi. Yapılan: `Tıklayınca zoom: kapalı` düğmesi (varsayılan KAPALI — tıklama yalnız halo/bilgi/eşleşme gösterir, kamera oynamaz; açıkken eskisi gibi odaklanır); Minik GPT `mDef=1` ile tek düzlemde açılır (mimariyi yeniden açınca da); kaybolma: kaydırma sahne sınırlarına kıstırılır, uzaklaşma sınırı 6→2,6, 15 karede bir hiçbir parça ekranda değilse (3 kez) otomatik `resetView()`, Sığdır düğmesi ve H/Home tuşu görünümü (zoom, kaydırma, açı) sıfırlar. **Ders**: serbest kamera sunan her sahnede "sahneye dön" kaçış yolu + sınır koruması baştan koy.

**3B mimari: "Aynı iş, farklı yapı" anlatımı (#408)**: kullanıcı eşleşen parçanın işaretlendiğini beğendi ve "Minik GPT'de böyleydi, GPT-2'de skorlar böyle gösteriliyor diye anlatım olsun" dedi. Bilgi kutusunun altına, seçilen parçanın eşleme anahtarına (`p.eq`) göre `CMPTXT[eq][mimari]` tablosundan üç mimarinin tek cümlelik karşılığı yazılır (seçili mimari önce, kapalı mimariler soluk "kapalı"). 20 eşleme anahtarının hepsi 3 mimari için dolu (doğrulandı: eksik parça yok). Yeni parça/mimari eklerken hem `EQ` hem `CMPTXT` güncellenmeli; metindeki GPT-2/Llama sayıları hafızadan.

## Self-Attention → 8 aşamalı şablon (#409) — denetimin 1. adımı

Kullanıcı sitenin şablona/teknoloji haritasına uygunluğunu denetletti; denetim sonucu (şablona uymayanlar: Self-Attention, Multi-Head, Transformer Bloğu; GPT Test yarım; Yol Haritası'nda "Vanishing" düğümü RNN sayfasına gidiyor ve "Modern LLM'ler" düğümü minik GPT Test'e bağlı) onaylandı ve "Self-Attention'dan başla" dendi. Self-Attention düz `.sechead` yapısından 8 aşamaya çevrildi: 1 Giriş (hero SVG: dikkat yayları), 2 Hikâye (Bahdanau 2014 → "Attention Is All You Need" 2017, Vaswani), 3 Gerçek Hayat (5 kart), 4 Nedir (Q/K/V, adım adım, mimari `#atFlow`), 5 Simülasyon (ısı haritası), 6 **Bütün Resim** (yeni, `js/lesson-att-big.js`), Ekstra (self mi çapraz mı, Transformer'ın neresinde, formül özeti), 7 Örnek Çalışmalar (Örnek 1 = eski W eğitimi `#atTrain`, Örnek 2 = yeni √d ölçümü `js/lesson-att-ornek.js`), 8 Test (+2 soru). Mevcut içerik taşındı, id'ler aynı kaldığı için `lesson-att-extra/train` JS'i dokunulmadan çalışıyor.
- **Bütün Resim**: 3 kelime × 2 sayı, W'ler sabit (WQ=[[1,5;−0,8],[0,5;2]], WK=[[1,3;1],[−1;1,8]], WV=[[0,9;0,1],[−0,2;0,6]], çıktı w=(0,7;−0,5)), girdiler/hedef düzenlenebilir. Çıktı katmanı yalnız SON kelimeyi kullanır → q₁,q₂ gradyan almaz, K ve V üç kelimeden toplar (callout + test sorusu). Ağaç: L→y→{w, z₃→{V→W_V, A₃→S₃→{q₃→W_Q, K→W_K}}}, 4 yaprak, 17 pop-up kaynağı (`xtsrc-ab_*`, ileri yol `ab_f_*`), hepsi canlı sayılı türetme + "🔗" köprü. Gradyanlar sonlu farkla doğrulandı (Python |fark|≈4e-11); JS = Python (dW_V, dW_Q, dW_K 4+ hane birebir); 17 pop-up MathJax hatası 0.
- **Örnek 2**: rastgele q + 5 k (LCG, `7+d`), d=4…256, 2000 deneme; ölçeksiz skor yayılımı √d ile büyür (1,65→13,38), d=256'da denemelerin %69'unda %99+ kilitlenme; √d ile yayılım ≈0,84 sabit. JS = Python birebir.
- **Dürüst eksik**: Örnek 1'in (eski W eğitimi) Python kodu kutusu yok (sayfada "Python karşılığı" deniyor ama kod gömülü değil) — istenirse ayrı iş.
- Sıradaki: Multi-Head, sonra Transformer Bloğu (3B mimari kartıyla örtüşmeyi bağla), sonra GPT Test eksik aşamaları ve Yol Haritası düğüm düzeltmeleri.

## Multi-Head → 8 aşamalı şablon (#410) — denetimin 2. adımı

Self-Attention'ın ardından Multi-Head (+ Positional Encoding) 8 aşamaya çevrildi: 1 Giriş (hero: aynı cümlede 3 kafa), 2 Hikâye (Vaswani 2017 → Clark/Voita/Michel 2019 kafa analizleri → PE), 3 Gerçek Hayat (GPT-3 96×96 kafa, BERT 12×12, ViT-B 12, …), 4 Nedir (neden tek kafa yetmez + Concat/W_O), 5 Simülasyon (3 kafa oyuncağı + Positional Encoding ısı haritası), 6 **Bütün Resim** (`js/lesson-mh-big.js`), Ekstra (GQA, RoPE; 3B mimari kartına bağlantı), 7 Örnek Çalışmalar (`js/lesson-mh-ornek.js`), 8 Test (+3 soru). Mevcut içerik taşındı (id'ler aynı: `mhSvg`, `posSvg`).
- **Bütün Resim**: 3 kelime × 4 sayı (d_model=4), 2 kafa, d_k=2; her kafanın KENDİ W_Q/W_K/W_V'si (4×2), çıktı W_O (4→1) yalnız SON kelimeden. Ağaç: L→y→{W_O, c₃→[Concat'in türevi: kopya-kes, ikiye böl]→her kafada {V→W_V, A→S→{q→W_Q, K→W_K}}}, 7 yaprak, 28 pop-up (`xtsrc-mb_*`). Tek-kafalı geri yolu Self-Attention Bütün Resim'inden bilinir, yeni halka yalnız Concat. Python sonlu fark farkı ≈2e-11, JS = Python, MathJax hatası 0.
- **Örnek 1** (pozisyon imzası): aynı W'lerle "kedi kovaladı köpek" / "köpek kovaladı kedi"; imza YOKken her kelimenin çıktısı iki cümlede birebir aynı (fark 0), imzayla 0,43–0,71. **Örnek 2** (sayarak gör): 4·d² ağırlık H'den bağımsız, skor tablosu sayısı H·n². JS = Python.
- **Kullanıcı sorusu**: "Q,K,V aynı boyut mu, bizde q 1×16 idi": gerçek modelde üçü de T×d (kafa başına T×d_k); Minik GPT ve Bütün Resim demolarında q yalnız son konum için kullanılır, bu bir sadeleştirme.
- Sıradaki: Transformer Bloğu (3B mimari kartıyla örtüşmeyi bağla), sonra GPT Test eksik aşamaları ve Yol Haritası düğüm düzeltmeleri.

## Transformer Bloğu → 8 aşamalı şablon (#411) — denetimin 3. adımı

Transformer Bloğu 8 aşamaya çevrildi: 1 Giriş (hero: blok diyagramı, iki kestirme yol), 2 Hikâye (ResNet 2015 → LayerNorm 2016 → Transformer 2017 "Add & Norm" + FFN → GPT-2 pre-LN, Xiong 2020), 3 Gerçek Hayat (GPT-3 96, BERT 12/24, Llama-3 8B 32, ViT-B 12, orijinal 6+6), 4 Nedir (residual, LayerNorm, FFN, tam blok diyagramı), 5 Simülasyon (mevcut residual kaydırıcısı `blkN` taşındı + yeni LayerNorm hesap makinesi `#tfLnSim`), 6 **Bütün Resim** (`js/lesson-tf-big.js`), Ekstra (Post-LN/Pre-LN, decoder, RMSNorm/SwiGLU/paylaşım), 7 Örnek Çalışmalar (`js/lesson-tf-ornek.js`), 8 Test (+3 soru).
- **Bütün Resim**: TEK blok, 3 kelime × 4 sayı, tek kafa, FFN 4→6→4 ReLU, γ=1 β=0, çıktı yalnız son kelimeden. İleri: attention·W_O → +X → LayerNorm → FFN → +n₁ → LayerNorm. Geri ağaç 9 yaprak (w, W₂, b₂, W₁, b₁, W_O, W_V, W_Q, W_K), 29 pop-up (`xtsrc-tb_*`). **İki yeni halka**: LayerNorm'un türevi (dn − ort(dn) − n̂·ort(dn·n̂))/σ ve residual'da **iki yoldan toplama** (n₁'in gradyanı = kestirme dr₂ + FFN yolu du·W₁ᵀ). Attention içi özetlendi (Self-Attention Bütün Resim'ine atıf). Sonlu fark |fark|≈7e-10; JS = Python. d=2 ile LayerNorm anlamsız (çıktı hep ±1) olduğu için d=4 seçildi.
- **Örnek 1** (ölçerek): 8 boyutlu N katmanlı rastgele ağda girişe ulaşan gradyan/çıkıştaki: residual YOK 50 katmanda 4,9·10⁻⁵, VAR 59 (dürüst not: bu oyuncakta residual gradyanı biraz da BÜYÜTÜYOR; gerçekte LayerNorm + küçük başlangıç dengeler). **Örnek 2** (sayarak): GPT-2 ağırlıklarını katman katman say; small 124.439.808, medium 354.823.168, large 774.030.080, XL 1.557.611.200, hepsi bilinen resmî sayılarla aynı (ağırlık paylaşımı yüzünden çıkış tablosu ayrıca sayılmaz). JS = Python.
- Denetim sonucu kalan: GPT Test eksik aşamaları (Hikâye, Gerçek Hayat, Bütün Resim, Örnek Çalışmalar) ve Yol Haritası düğüm düzeltmeleri ("Vanishing" düğümü RNN sayfasına gidiyor; "Modern LLM'ler" düğümü GPT Test'e bağlı). Self-Attention Örnek 1'in Python kod kutusu da eksik.

## GPT Test → 8 aşamalı şablon (#412) — denetimin 4. adımı

GPT Test yarım şablondaydı (Hikâye, Gerçek Hayat, Bütün Resim, Örnek Çalışmalar yok; eski not "bilerek yok" diyordu, kullanıcı "GPT Test'ten başla" deyince tamamlandı). Eklenenler: 2 Hikâye (Markov 1913 → Shannon 1948 → Bengio 2003 → Transformer/GPT 2017-2022; ortak fikir "metin kendi etiketini verir"), 3 Gerçek Hayat (5 kart), 6 **Bütün Resim**, 7 **Örnek Çalışmalar**, 8 Test (+2 soru). Mevcut Giriş/Nedir/Simülasyon/Ekstra aynen.
- **Ortak minik model** `js/lesson-gpt-tiny.js` (`window.GPTTiny`): 7 karakterlik sözlük (`1 2 3 4 + = .`), pencere 4, kart 2 sayı, ara katman 6 (tanh), softmax; LCG başlangıç (`seed 1, ölçek 0,5`), düz gradyan inişi lr 1,0. Bütün Resim ve Örnek 1 bunu paylaşır. Python'da `sum()` yerine açık döngü kullanıldı (Python 3.12 `sum` telafili toplar, float paritesini bozabilir).
- **Bütün Resim** (`js/lesson-gpt-big.js`): bir eğitim adımı — pencere → E tablosundan 4 kart → ara katman → 7 skor → softmax → L=−ln p(y); geri ağaç L→z (p−y)→{W_o, b_o, h→u→{W_h, b_h, x→E}}, 5 ağırlık grubu, 15 pop-up (`xtsrc-gt_*`). Pencere ve doğru karakter seçilebilir, ağırlıklar "rastgele" / "eğitilmiş (3000 epoch)". Bulgu: **E tablosunda yalnız penceredeki karakterlerin satırları gradyan alır** (tekrarlayan karakterin payları toplanır). Sonlu fark |fark|≈2e-10; JS = Python (ilk adım p('3')=0,1476, L=1,9134).
- **Örnek 1** (`js/lesson-gpt-ornek.js`): dört toplama satırı, 3000 epoch, kayıp 1,922 → 0,232 (taban 0,23: "1+" sonrası 1 mi 2 mi belirsiz); dört toplamı %99,7+ doğru; E tablosu 2B dağılımı canlı; "✍️ üret" 1+2= → 3.; "2+1=3." satırı çıkarılırsa model "2" der (%90,6, p('3')=0,000): ezber ↔ genelleme. JS = Python.
- Denetimden kalan: Yol Haritası düğümleri ("Vanishing" düğümü RNN sayfasına gidiyor; "Modern LLM'ler" düğümü GPT Test'e bağlı) ve Self-Attention Örnek 1'in Python kodu kutusu.

## Yol Haritası düzeltmeleri (#413) — denetimin son adımı

Denetim bulguları ve çözümleri: (1) **"📉 Vanishing / Exploding" düğümü** `tab:'rnn'` ile RNN sayfasının başına gidiyordu (ayrı ders yok, düğüm yalnız kavramsal durak ve `lstm`'in önkoşulu). Karar: düğüm KALIR (RNN → Vanishing → LSTM hikâyesi ve kilit zinciri bozulmasın), ama dürüst hâle getirildi: yeni düğüm alanları `gostage:'x'` + `golabel` — "Sayfada aç" düğmesi artık `RNN dersinde ilgili bölüme git →` yazar, dersi açar, `.tpl-cl[data-stage="x"]` (Ekstra) aşamasını açıp kaydırır (`js/app.js` data-go dinleyicisi, genel mekanizma: başka düğümler de `gostage` alabilir). Düğümün alt başlıkları ("0.5²⁰ vs 1.5²⁰ sezgisi", "Gradient clipping") sayfada gerçekten yoktu/yalnız adı geçiyordu → RNN Ekstra'ya iki canlı mini-demo eklendi (`js/lesson-rnn-van.js`): **r^T sezgisi** (0,5²⁰=9,54·10⁻⁷, 1,5²⁰=3325,26; r ve T kaydırıcı, "söndü/patladı/dengeli" yorumu) ve **gradient clipping** (g·min(1,c/‖g‖), 2B ok çizimi, yönü korur). Not: `NODES.find(n=>n.tab===m)` aynı sekmeli iki düğümde İLK bulunanı döndürür (rnn), bu yüzden 'van' kenar çubuğu durumunda hiç görünmez, yalnız ağaçta. (2) **"Modern LLM'ler (GPT)" düğümü** GPT Test'e bağlıydı ama sayfa minik karakter modeliydi → ad "🤖 GPT ve Modern LLM'ler" ve açıklama sayfanın gerçek içeriğini (minik GPT → GPT-2/Llama, 3B mimari kartı) anlatacak şekilde güncellendi. (3) Kenar çubuğu sıralama yorumundaki "şu an yok" düzeltildi (🧭 Transformer Haritası zaten düğümsüz ekstra).
- **Site denetimi bitti**: 9 ders + GPT Test 8 aşamalı şablonda (Seq2Seq/Vektör'de Bütün Resim bilerek yok); açık küçük eksik: Self-Attention Örnek 1'in (W eğitimi) Python kodu kutusu.

**Self-Attention Örnek 1'e Python kodu eklendi (#414)**: `js/lesson-att-train.js`'in kütüphanesiz Python karşılığı (yorumlu; aynı LCG başlangıç, 115/29 bölünmesi, tam yığın Adam lr 0,05, W_Q/W_K/W_V/W_O/bO) Örnek 1'in altına kapalı `.acc` olarak gömüldü; çıktısı yorum olarak gömülü: tohum 1 → dikkat payı 0,985, tohum 3 → 0,692, ikisinde eğitim ve sınav doğruluğu %100, kayıp ≈10⁻⁶. **JS = Python** (kayıp 5 haneye, doğruluk ve dikkat payı 3 haneye aynı). Bununla denetimdeki son açık eksik kapandı. (Python'da `sum()` yerine açık döngü: 3.12'nin telafili `sum`'ı JS paritesini bozabilir.)

## 3B mimari: "🎬 Eş zamanlı gezi" (#415)

Kullanıcı Minik GPT ile GPT-2 arasındaki farkı anlamak için "iki mimariyi eş zamanlı, adım adım gezelim; bu adımda burada bu oluyorken GPT-2'de şu oluyor diye anlat" dedi (özellikle "token sistemi nasıl?"). `harita/mimari-3b.html`'e `#bt` düğmesiyle açılan gezi: 11 adım (Girdi/token → Kimlik kartı → Konum → Toplama+normalizasyon → Q,K,V → Dikkat → Karışım+residual → FFN → Blok sonu → Çıkış tablosu → Sonraki parça). Her adımda aktif mimarilerin ilgili parçaları (adım başına mimari bazlı `ids`) sarı halo alır, kamera bu parçaların ortasına kadrajlanır (`tourOn`/`tourParts`, tıklayınca-zoom ayarından bağımsız), solda sürüklenebilir panel her mimari için tek paragraf anlatım + "🔍 Fark" satırı gösterir; ◀ İleri ▶, ▶▶ Otomatik (6,5 sn), noktalarla atlama. Gezi başlayınca alt ayar paneli otomatik gizlenir (kamera alanı), bitince geri gelir; yalnız bir mimari açıksa GPT-2 otomatik eklenir; Llama da eklenirse üç sütun. **Token anlatımı** (adım 1): BPE = başta her harf ayrı, en sık yan yana gelen iki parça birleştirilip yeni parça yapılır, on binlerce kez tekrar; "gördüm" → "gör"+"dü"+"m"; sözlük 50.257 / 128.256; dolgu yok, T=token sayısı. Çizimdeki token'lar uydurma (sayfada belirtildi); GPT-2/Llama sayıları hafızadan. Yeni mimari eklerken `TOUR[].ids` ve `txt`'ye de eklenmeli.

## 3B mimari: gezide istem seçeneği — "7+5=" / "hayatın anlamı nedir" (#416)

Kullanıcı "eş zamanlı gezintiyi 7+5= için ve hayatın anlamı nedir için anlat" dedi. `#tour` panelinin üstüne **İstem** düğmeleri (`data-pk` A/B); `setPrompt(k)` `D`'yi (artık `let`) `DA`/`DBF` ile değiştirir, `buildMini()` (Minik GPT parçalarını üreten, eskiden üst düzey kod) yeniden çalışır ve mevcut parçaların doku/`desc`/`nums`'ı + girdi küpleri yerinde güncellenir (`p.fm`, `p.cfm/ced`). Gezi kapanınca istem A'ya döner. **Minik GPT**: "hayatın anlamı nedir" 20 karakter, pencere 10 → yalnız SON 10 ("lamı nedir") görülür; ağırlıklar/eşikler (b1,b2,b_out) kayıtlı anlık görüntüden türetildi (A için parite ≈0,04 yuvarlama farkı), B: dikkat "m" %68, "e" %16; çıktı "e" ≈%100 — eğitim metninde böyle soru yok, "güven ≠ doğruluk" notu. **GPT-2**: gerçek token'lar `gpt-3-encoder` ile ölçüldü (7+5= → 22,10,20,28; hayatın anlamı nedir → 11 token, "ı"=30102 ayrı). Gerçek GPT-2'nin cevabı ve Llama token sayıları ÖLÇÜLMEDİ; sonraki-token kartı "?" ve metinler "ölçmedik" diyor. `TOUR`/`CMPTXT` değerleri artık fonksiyon olabilir (`fv()`); yeni prompt-bağımlı metin ekleyince fonksiyon yaz. **Ders**: sabit "örnek" token/çıktı çizimi (eski "␣uyu %41") istemle tutarsız kalır — ölçmediğin şeyi "?" ile göster.

**Gezide her adıma "📐 şekil/işlem" satırı (#417)**: kullanıcı "her adımda 7+5= için yapılan işlemleri anlat, GPT-2'de x nasıl dağılıyor, 4×768 mi" dedi. `SHP[adım]={mini,gpt2}` (fonksiyon) her mimari satırının altına kısa `.sh` satırı yazar: Minik GPT sabit 10×16 / 1×16 / 10×16; GPT-2 istemin token sayısına göre T×768 (7+5= → 4×768 = 3.072 sayı; hayatın anlamı nedir → 11×768), Q/K/V kafa başına T×64, skor T(T+1)/2×12 kafa, FFN T×3072, çıkış T×50.257 (yalnız son satır kullanılır). Llama için yok (token sayısı ölçülmedi). **Ders**: "nasıl dağılıyor" sorusunun cevabı sözcük değil matris şeklidir; her adımda giriş→çıkış şeklini sayıyla yaz.

**3B mimari: "🔬 Kafanın içine gir" (#418)**: kullanıcı GPT-2'de kafa boyutlarını soruyordu (4×192? 4×256? "3 tane 4×768 = 3 kafa mı?") ve "kafaya zoom yapılıp içi görülsün" dedi. Doğru resim: Q, K, V üç AYRI 4×768 tablodur (kafa değil); her biri SÜTUNLARDAN 12 dilime (768/12=64) bölünür; kafa k = üçünün k. dilimi (4×64 ×3 = 4×192 toplam girdi), skor 4×4, çıkış 4×64, 12 çıkış yan yana → 4×768 → W_O. "Heads" kartı seçilince bilgi kutusunda düğme (`#hgob`; kart başına `userData.head`, `lastHead`) → `#hin` tam panel: 1 ağırlık dilimleri (sarı bant), 2 Q/K/V = x·dilim, 3 skor + maske, 4 softmax tablosu, 5 çıkış, 6 12 kafa yan yana; ◀ İleri ▶ adım adım, ◀ kafa ▶ ile kafa değişir, Esc kapatır. Şekiller gerçek (GPT-2 T×768/T×64/T×T, T istemden; Llama 32 kafa, dk=128, K/V 8 grup), renk/sayılar şematik (rastgele, panelde yazılı). Llama'da T bilinmediği için çizimde 6. **Ders**: "kafa" sorusunda üç matrisi (Q,K,V) kafayla karıştırmak yaygın; anlatırken önce bölmenin ekseni (sütun) ve sonra "kafa = üç dilim" söylenmeli.

**3B mimari: GPT-2/Llama'ya Q, K, V tabloları çizildi + "12 kafa" kartı yeniden adlandırıldı (#419)**: kullanıcı yarım saat "12 kafa kartı = Q, K, V" sandığını, oysa o kartların **skor tabloları (T×T)** olduğunu söyledi ("niye en baştan çizmedin"). Minik GPT'de q/K/V ayrı kutuydu, GPT-2/Llama'da yoktu (hesap "heads" kartının arkasında gizliydi). Şimdi GPT-2'de `qT/kT/vT` (T×768; 7+5= → 4×768), Llama'da Q T×4096, K/V T×1024 kutuları W'lerle kafa kartı arasında; kafa kartı "Kafaların SKOR tabloları" (açıklama: "bu kartlar Q,K,V DEĞİL"). `EQ`'da yeni anahtarlar `qt/kt/vt` (Minik GPT q/K/V artık bunlarla eşleşir, `attn` yalnız skor/dikkat/o ↔ heads), `CMPTXT`'e 3 giriş, gezi adım 5 yeni parçaları vurgular, blok sütun aralıkları kaydırıldı (GPT-2 [4,14], Llama [3,14]). **Ders**: bir mimari karşılaştırmasında bir tarafta çizilen HER ara tablo diğer tarafta da çizilmeli — "içinde gizli" tablo, okuyucuda yanlış eşleme (kafa = Q/K/V) yaratıyor; yeni parça eklerken sütun indeksine bağlı sabitleri (`blocks`) kaydır.

**Kafa içi panelinin başına "📘 Özet" kutusu (#420)**: kullanıcı kavrama sürecinde söylediği DOĞRU cümleleri ("Q,K,V üç tablo; sütunlardan 12 dilim; kafa = üç 4×64; skor = Qᵢ·Kᵢᵀ → 4×4; üst üçgen kapalı; 12 çıkış yan yana") "siteye bilgi olarak ekle" dedi. `#hin` panelinde açık `<details class="sm">`: 6 madde (gerçek şekiller, T istemden) + ✔/✗ alt-üçgen maske tablosu (`table.tri`) + Llama'da K/V GQA notu; `index.html` 3B kart listesine bilgi satırı. **Ders**: kullanıcının kendi doğru çıkarımları (özellikle yanlış anlamalardan sonra oturanlar) en iyi ders metnidir — aynı sırayla, aynı sayılarla yaz.

**Gezide her adıma "💬 sözel" satır (#421)**: kullanıcı "karşılaştırmalarda hâlâ yetersiz bilgi var, bizimki ne bilgisi veriyordu, GPT-2 ne veriyor; anlatımda sadece sayı var, biraz sözel ekle" dedi. `SOZ[adım]={mini,gpt2}` (fonksiyon, istem-duyarlı) her mimari satırında 📐 şekil satırının ÜSTÜNE sarı kenarlı `.sz` satırı yazar: ne iş yapıldığı düz dille ("kimlik kartı = harfin ne olduğu", "yer kartı = kaçıncı kutuda", "soru/etiket/bilgi", "bakılan kutulardan karışım", "düşünme katmanı", "puan → seçim → ekle → tekrar"). Minik GPT cümleleri GERÇEK sayıları kullanır (en çok bakılan iki harf ve yüzdeleri, seçilen harf); GPT-2 cümleleri mekanizmayı anlatır, ölçülmeyen şeyler (hangi kafa neye bakıyor, FFN ne yapıyor, gerçek cevap) açıkça "ölçmedik" der. **Ders**: "sadece sayı var" geri bildirimi şekil satırından sonra bile geldi — her adımda üç katman gerekir: ne oluyor (sözel), hangi şekiller (sayı), ne fark var; sayıları sözelin yerine koyma.

## GPT-2 adım adım haritası (#422) — `harita/gpt2-adim-adim.html`

Kullanıcı "şu adım adım haritayı GPT-2 için yapabilir misin, hesap gücümüz yok ama hangi adımda ne olduğunu biliyorsundur" dedi. `harita/adim-adim.html`'in tuval motoru/CSS'i/ısı haritası yardımcıları kopyalanıp **17 adımlık** yeni sayfa kuruldu (Minik GPT'nin haritasıyla aynı iskelet: ana anlatım solda, "Minik GPT'de nasıldı?" + "Takıldığın yer" notları sağda): büyük resim, metin→token (7+5= → **22,10,20,28**, `gpt-3-encoder` ile ölçülmüş), wte 50.257×768, wpe 1.024×768, x=wte+wpe (ana akım), LayerNorm (pre-LN; Minik'te yoktu), Q/K/V üç 4×768 tablo (kodda fused 768×2304 notu), 12 kafaya sütun dilimleme (36 tablo), 4×4 skor+nedensel maske+softmax (16 hücrenin 10'u geçerli), a·V→yapıştır→W_O→residual, LN+FFN 768→3072→768 (GELU), 12 blok, son LN + wte devriği (1×50.257), seçim yöntemleri (greedy/sıcaklık/top-k), üretim döngüsü + KV önbelleği, eğitim (her konumda tahmin), ağırlık sayımı. Sayım koddan hesaplanır ve resmî **124.439.808** ile eşleşmezse `console.warn` verir (doğrulandı: blok 7.087.872, wte 38.597.376, wpe 786.432).
**Dürüst sınır (sayfada yazıyor)**: GPT-2 ağırlıkları yok → renkli hücreler şematik (tohumlu rastgele), skor tablosu örnek sayılarla ama maske/softmax işlemi gerçek; gerçek GPT-2'nin "7+5=" cevabı, hangi kafanın neye baktığı, katmanların ne öğrendiği **ölçülmedi** ("ölçmedik" diye yazılı); WebText (~8 milyon sayfa, ~40 GB) ve sözlük 50.257 = 256+50.000+1 hafızadan. `index.html` Transformer Haritası'na 4. kart eklendi.
**Ders**: ölçemediğin modeli anlatırken şekil/işlem (kesin) ile değer/davranış (bilinmiyor) ayrımını her sayfada baştan söyle; uydurma olasılıkları "gerçek" gibi gösterme (çıkış puanları "aday 1…8" olarak etiketlendi).

**3B mimari: GPT-2 token/wte kartlarına sade açıklama (#423)**: kullanıcı GPT-2'yi mimariden takip ederek baştan konuşmaya başladı ("kısa soru-cevap gidelim") ve her bölüm bitince konuşmada öğrendiklerinin ilgili 3B kartına eklenmesini istedi. Token kartına "token = karakter değil, sık harf grubu; 7+5= tam 4 token (22,10,20,28 ölçüldü); boşluk numarayı değiştirir", `wte` kartına "wte = word token embedding; 50.257 satır = 50.257 TOKEN (~50.000 kelime/parça + 256 bayt + 1 özel işaret); numara = okunacak satır" eklendi. **Ders**: sayfada kısaltmayı (wte) hiç açmamıştık — yeni terim kullanırken ilk geçtiği yerde açılımını yaz; kullanıcı bu tür eksikleri konuşma sonunda toplu eklememi istedi (wpe, vb. sırada).

**3B mimari: bölüm çerçeveleri + "📦 Taşıdığı bilgi" (#424)**: kullanıcı GPT-2'yi konuşarak takip ederken "embedding neresi, positional encoding nerede, hangi parçaları içeriyor, taşıdığı bilgi ne ifade ediyor mimaride görünsün; bütün mimari için devamında da yapılsın" dedi. `harita/mimari-3b.html`: her mimariye `groups` (GRPS tablosu: `cols:[ilk,son]` sütun aralığı, `pm` dolgu çarpanı, `bottom` etiketi alta) → renkli `LineSegments` çerçeve + tıklanır etiket (`.lb.gl`, `showGroup`), her karede parçaların gerçek konumundan hesaplanır (blok çerçevesiyle aynı yöntem). Şimdilik yalnız GİRİŞ tarafı: Tokenizer (gri), Embedding katmanı (mavi: wte+wpe+x), Positional encoding (mor: wpe); Llama'da konum çerçevesi yok (RoPE sonra). Her parçaya `carry` (CARRY tablosu, anahtar `mini|gpt2|llama`) → bilgi kutusunda "📦 Taşıdığı bilgi". Wte/wpe etiketleri "50.257×768 → T satır" / "1024×768 → ilk T satır" (satır seçme açıkça yazıldı, hesap değil). **Sonraki bölümler (LayerNorm, attention, FFN…) konuşma ilerledikçe aynı `GRPS`/`CARRY` tablolarına eklenecek.** **Ders**: tabloda mimari anahtarı `A.key` ('mini'|'gpt2'|'llama'), parça-kimlik önekiyle (g2/ll) karıştırma — ilk yazımda yanlış anahtar yüzünden yalnız Minik GPT çerçeve aldı, sayıyı (8 etiket) kontrol ederek yakalandı.

**3B mimari: çerçeveler BÜTÜN mimariye genişledi (#425)**: kullanıcı #424'te yalnız Embedding/Positional için yapılanı görüp "hepsi için yapsaydın" dedi (önceki "devamında da yapılsın" cümlesini "konuşma ilerledikçe" diye dar yorumlamıştım — yanlıştı). Artık üç mimarinin TÜM parçaları `CARRY`'de (taşıdığı bilgi, `noCarry=[]` doğrulandı), çerçeveler `GRPS`'de: Minik GPT 8, GPT-2 10, Llama 9 (Tokenizer, Embedding, Positional/RoPE, Attention alt-bloğu, Q/K/V üretimi, kafalar/dikkat, birleştir+artık, FFN alt-bloğu, FFN, Çıkış). Alt-blok çerçeveleri (pm 1.2, `lv:2`) iç çerçevelerin üstünde durur; `lv` etiketi üste/alta kaydırır. Etiket yalnız başlık (ipucu `title`), kalabalık için `🧩 Çerçeveler: açık/kapalı` düğmesi (`showGrp`, `let` bildirimi `applyArch` çağrılmadan ÖNCE olmalı: TDZ). **Ders**: kullanıcı "şimdilik şu kısım" demediyse "hepsi için" kapsamını varsay; tek bölümle başlayıp sormak yerine tamamını yap.

**3B mimari: "❓ Sık karışan nokta" notları + Q farkı (#426)**: kullanıcı GPT-2'yi konuşarak ilerlerken takıldığı yerleri sırayla sordu ve "not et, sayfaya ekle" dedi: (1) LayerNorm'a giren wpe değil x=wte+wpe; LN kopyası yalnız Q,K,V'ye gider, dengelenmemiş asıl x residual için bekler, (2) Q,K,V çarpılan değil sonuç; W_Q/W_K/W_V (768×768) çarpılan, (3) Q, x ile aynı ŞEKİLDE ama aynı SAYILAR değil (x'in bilgisi "ne arıyorum" sorusuna yeniden yazılmış), (4) Q'nun tam olarak NEYİ aradığı ölçülmedi (mekanizma kesin, içerik bilinmiyor), (5) **Minik GPT'de q yalnız son kutudan (=) çıkar ve 7/5 bilgisi q'da yok (K/V'de); GPT-2'de her token soru sorar (T×768) ama sıradaki token'ı yalnız "=" satırı belirler.** `FAQ` tablosu (anahtar `mini|gpt2|llama`, parça id'si) bilgi kutusunda "❓ Sık karışan nokta" olarak 📦 satırının altında görünür; `CMPTXT.qt` karşılaştırma satırı da farkı söylüyor. **Ders**: kullanıcının sorduğu her "yanlış anlaşılan" nokta sayfada kalıcı bir not olmalı (aynı yerde başkası da takılır); soruları parça id'sine bağlayıp FAQ'ye ekle.

**3B mimari: ara tablolar görselleştirildi (#427)**: kullanıcı "ara tablo falan ekle, görselleştir" dedi (Q/K/V dilimleri, skor, yüzde, a·V, birleştirme gizliydi). GPT-2/Llama'ya 12 dilimlik Q/K/V kart ızgaraları (36 küçük tablo), kafa başına T×T skor + softmax yüzde kartları, a·V çıktı kartları ve yan yana birleşik T×768 (`cat`) eklendi; kafa paneli 3. adımında skor hücresine tıklayınca Qᵢ·Kⱼ'nin 64 çarpımı ve ÷√64 gösterilir (`hCell`). Sütun indeksleri kaydığı için `blocks` ve `GRPS` aralıkları güncellendi. **Ders**: parçalar `cols` indeksiyle konumlanıyor — sütun eklerken GRPS/blocks'u kaydır; bir mimaride çizilen her ara tablo öbüründe de çizilmeli.

**Matris çarpımı animasyonu (#428, `harita/matris-animasyon.html`)**: kullanıcı "LN(x)·W_Q, Q/K/V tabloları, dilimleme… bu matris çarpımlarını video/animasyon olarak göster, hepsini değil yalnız o adımları" dedi. Bağımsız canvas sayfası (Transformer Haritası 5. kart): 6 sahne (LN(x)·W_Q → Q, 12 dilime bölme, Q·Kᵀ → 4×4 skor, maske+softmax, A·V, 12 kafayı yapıştır + W_O/residual), oynat/duraklat, kaydırıcıyla sarma, hız, kafa seçici (sahne 3-5). T=4, 768/12×64. Q,K,V tabloları sayfa açılırken tohumlu rastgele x ve W'lerden 768 terimli toplamla GERÇEKTEN üretilir; sahne 3'te bir skor hücresinin 64 çarpımı sarı çubukla ilerler ve canlı sayı satırında toplanır. 768 sütun 24 kutuya (32'şer sütun) sıkıştırılarak çizilir, sayfada yazıyor; GPT-2'nin gerçek ağırlıkları DEĞİL (sayfada yazıyor). **Ders**: `clamp(v)` gibi çok parametreli yardımcıyı tek argümanla çağırınca NaN → dizi indeksi undefined; yardımcıya her zaman tüm argümanları ver, her sahneyi birkaç t değerinde Playwright ile çalıştır.

**Matris animasyonu: x düzlemi eklendi (#429)**: kullanıcı A·V sahnesinde V'nin satırlarında 7/+/5/= etiketlerini görüp "x düzlemindeki değerler de görünsün" dedi. Sahne 5'e altta x (LN çıkışı, 4×768 → 24 kutu) şeridi: V'yi üreten kafa dilimi mavi çerçeveli, karışıma giren satırlar sarı kesikli; sahne 6'da residual olarak geri eklenen asıl x. Tuval yüksekliği 400→470. **Ders**: bir ara tabloyu gösterirken kaynağını (hangi x satırlarından üretildi) da aynı sahnede göster.

**Matris animasyonu: sütun etiketleri (#430)**: kullanıcı skor/yüzde tablolarında satırlarda 7/+/5/= var ama "x değerleri" (sütun etiketleri) yok dedi — ilk turda "x" yi LN çıkışı sandım (#429), asıl eksik sütun token etiketleriydi. Sahne 3 skor, sahne 4 skor+yüzde, sahne 5 A tablolarının üstüne 7 + 5 = ve "satır = soran, sütun = bakılan" notu. **Ders**: kullanıcı "x değerleri" derken bir tablonun eksenini kastedebilir; belirsizse önce görseldeki eksik eksene bak, yeni tablo uydurma.

**Matris animasyonu: 7. sahne ×W_O + residual (#431)**: kullanıcı W_O adımının da animasyonda olmasını istedi (yapıştırılmış 4×768 W_O ile bir kez çarpılır → TEK 4×768; kafa başına ayrı tablo yok; kafalar satır İÇİNDE karışır, token satırları karışmaz). Sahne 7: yapışık tablo (12 kafa renkli çerçeve) × W_O (768×768) → çarpım (gerçek 768 terimli toplam, canlı sayı satırı) → x ile toplanıp residual sonrası tablo. 12 kafanın çıktısı sayfa açılırken gerçekten hesaplanıp yapıştırılır (`wo()`, tembel). Kafa seçici yalnız sahne 3-5'te görünür. **Ders**: sahne eklerken sekme/seçici görünürlük koşullarını (cur aralığı) da güncelle.

**Matris animasyonu: 8-10. sahneler LayerNorm + FFN (#432)**: kullanıcı attention sonrası adımların (LayerNorm, FFN ×W₁ 768→3072, GELU, ×W₂ 3072→768, residual) hepsinin animasyona eklenmesini istedi. ⑧ LayerNorm (satır başına gerçek μ/σ, normalize satır satır dolar; R≈birim varyanslı olduğu için önce/sonra farkı küçük — rastgele x'in doğası, gizlenmedi), ⑨ ×W₁ (4×3072, 128 gerçek sütun/kutu) + GELU bloğu, ⑩ ×W₂ + residual (R2). Hepsi `ffn()` ile tembel, gerçek 768/3072 terimli toplamlarla hesaplanır; `mmScene(cfg)` ortak matris sahnesi fabrikası (⑨ ve ⑩). Son sahne "bu blok 12 kez tekrarlanır, sonra son LayerNorm ve çıkış katmanı" notunu taşır; son LN + wteᵀ (logits) sahnesi YOK (istenirse ayrı). **Ders**: yan yana duran bir not satırı sağdaki bloğun başlığına taşabilir — notları kısa satırlara böl (`|`) ve ekran görüntüsünde çakışmayı kontrol et.

**Matris animasyonu: 11-15. sahneler, mimarinin sonuna kadar (#433)**: kullanıcı "bütün mimarinin devamı için video ekle, sonuna kadar hepsine" dedi. ⑪ 12 blok art arda (şekil hep 4×768; blok başı 7.087.872, 12 blok 85.054.464 ağırlık; renkler şematik), ⑫ son LayerNorm (yalnız son satır "=" devam eder; girdi olarak blok-1 çıkışı R2 kullanıldı, sayfada yazıyor), ⑬ çıkış katmanı (son satır 1×768 × wteᵀ 768×50.257; giriş gömme tablosunun aynı ağırlıkları, her skor gerçek 768 çarpım), ⑭ softmax + seçim (50.257 logit gerçekten hesaplanır, en yüksek 8 aday + greedy seçimi; rastgele ağırlıkla olasılıklar ≈ eşit, token adları/cevap ölçülmedi diye yazıyor; ilk açılışta ~0,3-0,5 sn gecikme: 38,6 M çarpım), ⑮ üretim döngüsü + KV önbelleği (turlarda hesaplanan satır sayısı: önbelleksiz 4/5/6 ↔ önbellekli 4/1/1; şematik). Gerçek GPT-2 çıktısı ve token adları ölçülmedi. **Ders**: pahalı bir hesabı (50.257×768) sahne açılırken değil ilk çizimde tembel yap ve süreyi ölç; sağa taşan etiketleri ekran görüntüsünde kontrol et.

**Güncel mimariler sayfası (#434, `harita/guncel-mimariler.html`)**: kullanıcı LinkedIn'de dolaşan iki mimari şemasını (Raschka çizimi olarak paylaşılan "Meta Muse": 52 blok, 3:1 yerel/küresel sliding-window attention, gated GQA 32Q/2KV, QK-Norm, sandviç RMSNorm, RoPE/NoPE; "OpenAI Astra": 22 katman ağırlık paylaşımlı iki tur = looped transformer, GQA 48Q/8KV) gösterip "ekle" dedi. Görsel KOPYALANMADI; kendi SVG çizimimiz + GPT-2 ile yan yana tablo; Transformer Haritası 6. kart. **Dürüst not sayfada**: model adları ve şemadaki sayılar bağımsız kaynakla doğrulanamadı (web aramasında "Muse"/"Astra" çıkmadı), yalnız görseldeki yazılardan alındı; teknikler gerçek. **Ders**: SVG'de ince etiketi kutu metniyle aynı y'ye koyma (çakıştı); kalan residual yolu (Astra'da attention bypass) çizilmedi, şematik.

**Matris çarpımı temelleri (#435, `harita/matris-temel.html`)**: kullanıcı Q·Kᵀ ile K·Qᵀ'nin farkını, Q/K rolünü ve "ağırlıkları değiştirsek ne olur"u sorarken "matris çarpımıyla ilgili bilgi eksikliğim mi var" dedi ve "bu matris çarpımı olayını anlatan animasyon istiyorum" dedi. Bağımsız canvas sayfası, Transformer Haritası 7. kart, 6 sahne: ① bir hücre = satır × sütun (Q 3×2 · Kᵀ 2×3), ② A·B ≠ B·A, ③ K·Qᵀ = (Q·Kᵀ)ᵀ (aynı sayı yer değiştirir), ④ satır softmax devrik tabloda başka anlama gelir (softmax(K·Qᵀ) ≠ softmax(Q·Kᵀ)ᵀ), ⑤ nedensel maske + softmax, ⑥ eğitimden sonra Q↔K değişirse dikkat dağılımı bozulur. Sayılar elle seçilmiş (Q=[[1,2],[2,0],[1,1]], K=[[3,1],[0,2],[1,1]]), hepsi ekranda hesaplanıyor, sayfada dürüst not var. Öğrenilen cevaplar (kullanıcı sorularından): rol ağırlıktan değil çarpımdaki sol/sağ konumdan gelir; yalnız W_Q·W_Kᵀ çarpımı skoru belirler (tek tek rol ölçülemez); eğitimden ÖNCE W_Q↔W_K değişimi önemsiz (tohum farkı), eğitimden SONRA bozar — bu ölçülmedi, akıl yürütmeyle söylendi. **Ders**: kullanıcı "q ile k'yı çarpmak ile k'yı q ile çarpmak farklı mı" gibi temel bir soru sorduğunda, kavramı sözle üçüncü kez anlatmak yerine küçük sayılı animasyon yap — sorunun kendisi eksik temelin işareti.

**Matris temelleri: boyut sahnesi (#436)**: kullanıcı "3×2·2×3 ile 2×3·3×2 aynı mı" diye sorup animasyonun A·B ≠ B·A sahnesinin yanına bunu da istedi. `harita/matris-temel.html`'e yeni ③ sahne: (3×2)·(2×3) = 3×3 token×token (9 hücre) ile Kᵀ·Q = (2×3)·(3×2) = 2×2 özellik×özellik (3 token toplanır), kural (a×b)·(b×c) → a×c; sahneler 7'ye çıktı (sonrakiler ④–⑦ olarak yeniden numaralandı). **Ders**: "×" ve "=" simgelerini satır etiketlerinin (sağa hizalı) yanına koyarken çakışma çıktı — matris x'inin bitişi ile sonrakinin etiket genişliği arasına koy, ekran görüntüsüyle bak.

**Matris animasyonu ① sahne: K ve V de eklendi (#437)**: kullanıcı W_Q'nun nereden geldiğini (LayerNorm çıkışından DEĞİL, ayrı kalıcı ağırlık tablosu; Q = LN(x)·W_Q) sorarken ① sahnenin yalnız Q'yu gösterdiğini görüp "buraya K ve V'yi de ekle" dedi. `harita/matris-animasyon.html` sahne ① artık 3 evre (süre 16→36 sn): Q, sonra K, sonra V — her evrede aynı LN(x) ayrı W_Q/W_K/W_V'den (kendi rengi: mavi/yeşil/turuncu) geçer, altta tamamlanan Q/K/V mini şeritleri birikir, canlı hesap satırı evrenin matrisine göre yazar. Açıklamada "Q soran, K etiket, V bilgi rolü sayılardan değil formüldeki yerinden gelir" notu var. **Ders**: kullanıcının sorusu ("W_Q nasıl oluşuyor") animasyonun eksik bıraktığı yeri (K ve V'nin de aynı süreçle çıkması) gösterdi — bir sahne "Q için" yazılıp K ve V'yi başka sahneye atıyorsa, aynı girdiden üç çıktı çıktığı ilk sahnede görünmeli.

**Transformer Haritası kartları 7 → 3 kategoriye toplandı (#438)**: kullanıcı yedi yan yana kartlı sayfayı görüp "çok kalabalık oldu, aynı şeyler için farklı sayfalar açtık, kategorilendir ve birleştir" dedi. `#model-harita` artık 3 `.hr-cat` bloğu (CSS `.hr-cat`/`.hr-entry`/`.hr-et`, `css/style.css`): 🔦 **Minik GPT'nin yolculuğu** (adım adım + epoch epoch), 🏛️ **Mimariler** (3B mimari, GPT-2 adım adım, güncel mimariler), 🎞️ **Matris çarpımı animasyonları** (temeller → tam animasyon). Her sayfa bir satır: başlık + tek cümle özet + "… aç →" düğmesi + kapalı gelen "Neler var? (ayrıntı)" `.acc` (eski kartların p+ul'u aynen oraya taşındı, bilgi kaybı yok). Üst açıklama ve dönüş metni yeni yapıya göre yazıldı. Sayfa dosyaları (`harita/*.html`) AYRI kaldı — her biri farklı motor (sonsuz tuval, three.js, canvas animasyon) kullandığı için tek sayfaya gömülmedi; "birleştirme" = kategori + tek giriş noktası. **Ders**: bir bölüme sayfa ekledikçe kart ızgarası büyür — ikinci/üçüncü ekleme sırasında kategori kaplarına geçmek gerekirdi; yeni harita sayfasını doğru kategoriye `entry()` olarak ekle, yeni kart açma.

**İki matris animasyonu tek sayfada birleşti (#439)**: kullanıcı "iki matris animasyonunu tek sayfada birleştir" dedi. `harita/matris-temel.html` (7 sahne) ve `harita/matris-animasyon.html` (15 sahne) aynı sahne motoru ailesinde olduğu için birleştirildi: temel sahneler `matris-animasyon.html` içinde `TEMEL` alt-IIFE'sine taşındı (kendi yardımcıları `tx/mat/tealBg…`, `g=ctx` ana bağlamı; böylece ana sayfadaki `Q,K,V,TOK` isimleriyle çakışmıyor), `SC=TEMEL.concat([①…⑮])` = 22 sahne, sekmeler iki gruba bölündü (🧱 Temel T1–T7, 🔬 GPT-2 boyutu ①–⑮; `.tgrp/.tglab` CSS), kafa seçici ofsetli (`OFF+2..OFF+4`), `#gpt2` adresi doğrudan ① sahnesine açar, `window.__matAnim.OFF` testler için. Eski `matris-temel.html` küçük bir yönlendirme sayfası olarak kaldı (eski bağlantılar kırılmasın). `index.html` 🎞️ kategorisinde iki giriş tek girişe indi (ayrıntı kutusunda ikisinin anlatımı). **Ders**: iki bağımsız canvas sayfasını birleştirirken sahne tanımlarını kopyalamak yerine kendi kapsamlı (IIFE) bir modüle koy ve ortak ctx'i dışarıdan ver; sekme indekslerine bağlı her şeyi (head seçici, children[i] ile sınıf değiştirme) ofset/dizi (`TB[i]`) ile güncelle — grup etiketi eklemek `tabs.children` indeksini bozar.

**🎬 Mimari turu: GPT-2 mimarisi + zoom + animasyon (#440, `harita/matris-animasyon.html`)**: kullanıcı "animasyonlarla bizim mimariyi birleştirebilir misin, GPT-2 mimarisiyle başlayacak, sonra zoom yaparak bu animasyon sayfasında matris çarpımlarını gösteriyoruz, hem mimariyi hem nasıl çalıştığını görelim" dedi. Sayfanın İLK sekmesi artık tek uzun sahne olan **tur** (`tour`, 293 sn ≈ 5 dk, 1× hızda): (1) intro 7 sn — canvas'a çizilen **GPT-2 mimari şeması** (`drawArch`: token'lar → wte+wpe → Blok×12 kabı içinde attention satırı [LN·W→Q,K,V, dilimle, Q·Kᵀ, maske+softmax, A·V, yapıştır, ×W_O+res] ve FFN satırı [LN, ×W₁+GELU, ×W₂+res] → son LN → çıkış katmanı → softmax+seçim → üretim döngüsü) ve kutular sırayla yanar, (2) her kutu için `ZI=2.2 sn` **zoom-in** (`zoomXform`: görünüm merkezi kutuya, ölçek `S` kadar; mimari solar, sahne belirir) → ilgili mevcut sahne `0.7×dur` boyunca oynar → `ZO=2 sn` **zoom-out** (mimariye dönülür, biten kutu ✔ yeşil) , (3) outro: hepsi yeşil. 16 durak: ⓪ embedding (YENİ sahne `sE`: wte satırları + wpe satırları → x = toplam, token numaraları 22,10,20,28), ①–⑩, ⑪ (12 blok = kabın kendisi), ⑫–⑮. Motor değişiklikleri: `say` artık fonksiyon olabilir (tur duraklara göre değiştirir, "📍 GPT-2 › Blok × 12 › Attention › Q·Kᵀ" yolu başa yazılır), `hv(t)` kafa seçicinin görünürlüğünü sahne/duraktan çıkarır (`s3.hv=s4.hv=s5.hv=true`), `#tNav` ⏮/⏭ durak düğmeleri yalnız turda görünür (`tourSeek`), sahne listesi kapalı gelen `<details id="tabsBox">` içine alındı (canvas ilk ekranda görünsün; özet satırı o anki sahneyi yazar), sekme grupları: 🎬 tur / 🧱 temel (T1–T7) / 🔬 GPT-2 boyutu (⓪–⑮) = 24 sahne; varsayılan açılış tur, `#gpt2` → ⓪, `#temel` → T1. Mimari şeması şematik (kutular tıklanmaz); animasyonlardaki sayılar daha önce olduğu gibi tohumlu rastgele (gerçek GPT-2 ağırlığı değil). **Ders**: "zoom" için ayrı bir 3B/kamera motoru yazmak yerine mevcut 2B canvas'ta `translate/scale` + alfa geçişi yetti; var olan sahneleri değiştirmeden (yalnız çağırarak) bir tur sahnesine sarmak, sahne başına ayrı kod yazmaktan çok daha güvenli. Sahne listesi gibi uzun navigasyonu varsayılan kapalı bir `<details>`'e koymak, ana içeriğin (canvas) ilk ekranda görünmesini sağlıyor.

**Transformer Haritası: "aç →" düğmeleri başlığın altına alındı (#441)**: kullanıcı geniş ekranda yeni kategorili görünümde "nerde" diye sordu — `.hr-entry` ızgarası düğmeyi sağ uca (`1fr auto`) koyduğu için 1500px+ ekranda başlıktan çok uzakta kalıp gözden kaçtı ("düğmeleri görüyorum nerey tıklıycam" diye de sordu). Düğme artık başlık+özetin hemen altında solda (`grid-template-columns:1fr`, `justify-self:start`), dar ekran kuralı gereksiz kaldığı için silindi. **Ders**: ana eylem düğmesini (bir sayfayı açan) satırın uzak köşesine koyma, eylemi anlatan metnin hemen altına koy; geniş ekranda 1700px'te de ekran görüntüsüyle bak.

**Harita sayfalarına bağlantılarda sürüm damgası (#442)**: kullanıcı ana sayfada "Animasyonu aç →" düğmesine tıkladı ama açılan `harita/matris-animasyon.html` ESKİ sürümdü (tur sekmesi yok): ana sayfa (`index.html`) güncelken bağımsız `harita/*.html` sayfaları tarayıcı önbelleğinden geliyordu (bu sayfalara `?v=` yoktu; sayfa içi script yok, tek dosya). Çözüm: `index.html`'deki tüm `href="harita/….html"` bağlantılarına `?v=YYYYMMDDHHMM` eklendi — mevcut `?v=` bump adımı (`re.findall(r'\?v=(\d{12})')` ile tüm damgaları değiştiren) bu bağlantıları da otomatik güncelliyor, ek iş yok. Yeni bir harita sayfası eklerken bağlantısını da `?v=` ile yaz. **Ders**: bağımsız sayfalar (iframe/yeni sekme) ana sayfanın cache-bust'ından yararlanmaz; ona giden bağlantıya damga koy. Kullanıcı eskiyi görüyorsa önce önbelleği şüphele (Ctrl+F5), yeni özelliği "yok" sanma.

**🎬 Tur artık GERÇEK 3B GPT-2 mimarisiyle (#443, `harita/matris-animasyon.html` + `harita/mimari-3b.html`)**: kullanıcı #440'taki turu görüp "tokenlardan neden başlamadın, bir de bu mimariyi entegre et dedim" (3B mimari sayfasının GPT-2 ekran görüntüsünü gösterdi) ve "video bu mimariyle başlasın, sonra tokenlara zoom yap, sonra sırayla aynı" dedi. #440'ın kendi çizdiğim 2B şeması (`drawArch`, `zoomXform`…) KALDIRILDI. Yeni mimari: (1) `mimari-3b.html?embed=1` **gömülü mod**: `EMB` bayrağı → yalnız GPT-2 açık, patlatılmış hâl (`tT=t=1`), arayüz gizli (`body.emb`: #top/#bar/#info/#tour/#cmp/#hin `display:none!important`), parça etiketleri yalnız odaktaki parçalar için görünür (`EMB?(tourParts.indexOf(p)>=0?1:0):lop`), genel görünümde yalnız 5 üst grup etiketi (Tokenizer, Embedding, Attention, FFN alt-bloğu, Çıkış), kamera `postMessage({type:'tour3d',cols:[a,b]|null})` ile: `cols` = GPT-2 `GRPS` sütun aralığı (tok [0,0], emb [1,3], LN+Q,K,V [4,6], dilim [7,7], skor [8,8], yüzde [9,9], a·V [10,10], cat [11,11], W_O [12,13], LN2 [14,14], W₁+GELU [15,16], W₂+res [17,18], çıkış LN [19,19], logits [20,20], seçim [21,22]); `cols:null` = genel görünüm (yaw .22 pitch .55 zoom .8; 12 blok durağı da bunu kullanır çünkü bloğa tek kamerayla zoom çok uzak/okunmaz kalıyor). Mevcut `tourOn/tourParts/focusV` kamera mekanizması (eş zamanlı gezideki) yeniden kullanıldı, yeni kamera kodu yazılmadı. (2) `matris-animasyon.html`: tur sekmesinde `#arch3d` iframe (varsayılan `pointer-events:none`, 🖱️ düğmesi elle gezmeyi açar; iframe `ensure3d()` ile ilk tur gösterilince kurulur, `src` `&_=Date.now()` ile önbellek kırar), geniş ekranda (≥1280px) iframe %44 solda + canvas sağda, dar ekranda alt alta (`body.tourmode`). Tur sahnesi yine tek `tour` nesnesi: intro 8 sn (3B genel görünüm + canvas'ta "tur yol haritası" çipleri, `drawRoute`), her durak ZI=1.6 sn (3B kamera o parçaya uçar, canvas'ta yol haritası söner/sahne belirir) + 0.7×dur sahne + ZO=1.2 sn, outro. Durak değişince `post3d` (iframe yüklenmediyse `f3pend` bekler, load'da gönderir). (3) **Yeni 0a sahnesi** `sTok`: "7+5=" → tokenizer (ağırlıksız BPE programı) → parçalar "7","+","5","=" → numaralar #22,#10,#20,#28 (gpt-3-encoder ile ölçülmüştü); tur artık TOKEN'lardan başlar, sonra 0b embedding, ①–⑮. Toplam 25 sahne (tur + 7 temel + 17 GPT-2). Doğrulama: headless Chromium swiftshader WebGL ile 3B iframe yüklendi, token/QKV/blok duraklarında kamera ve canvas birlikte doğru, 375px'te taşma yok, `mimari-3b.html` tek başına eskisi gibi açılıyor (`bar` görünür), `#gpt2` → 0a. **Ders**: kullanıcı "bu mimariyi entegre et" derken kastettiği şey sitede ZATEN var olan (3B mimari) görseldi — kendi basitleştirilmiş çizimimi yapmadan önce ekran görüntüsünün hangi sayfadan geldiğini ara ve onu yeniden kullan. Ayrıca "token'lardan başla" gibi sıra isteğini ilk teslimde bir ADIM atlamadan (embedding'den değil token'dan) kurmak gerekirdi: girdi→çıktı akışını başından yaz.

**Her sahneye "🗣️ Sözel karşılığı" + "📦 Ne elde ettik?" (#444, `harita/matris-animasyon.html`)**: kullanıcı A·V sahnesinde "bu çarpmayı sözele çevirsek ne demiş oluyoruz, ne çıktı elde ediyoruz" diye sorup "her kısma ekle" dedi. Sahne nesnelerine `soz`/`elde` alanları (`setSoz`), `say` metninin altına sarı/yeşil kutu (`sozHtml`, `.soz`/`.elde`); tur durakları da aynı kutuları gösterir (24 sahne + tur doğrulandı). **Ders**: her sayısal sahne üç katman taşımalı — ne hesaplanıyor (say), düz dille ne demek (soz), sonuçta elimizde ne var (elde).

**Her sahneye "❓ Bu adımı neden yapıyoruz?" (#445, `harita/matris-animasyon.html`)**: kullanıcı çıkış katmanı (×wteᵀ) sahnesinin ekran görüntüsünü gösterip "bu kısmı niye yapıyoruz, ekle" dedi. Yalnız o sahneye değil 24 sahnenin hepsine `neden` alanı eklendi (`sozHtml` üçlüsü: ❓ neden mor, 🗣️ sözel sarı, 📦 elde yeşil; tur durakları da gösterir). Çıkış sahnesi: "=" satırı 768 sayılık bir tarif, sözlükten token seçmek için wte'deki her anlam kartıyla nokta çarpılır; wteᵀ paylaşımı 38,6 M ağırlığı tekrar öğrenmeyi önler. **Ders**: bir sahneye "neden" sorusu geldiyse aynı soru her sahnede sorulabilir — kapsamı baştan "hepsi" al.

**Örnek mimariler: Minik GPT + GPT-2 de aynı çizim diliyle (#446, `harita/guncel-mimariler.html`)**: kullanıcı Astra şemasının ekran görüntüsünü gösterip "güncel mimarileri örnek mimariler yapalım, GPT-2 ve Minik GPT'yi bu çizim şekliyle ekle" dedi. Sayfa artık 5 bölüm: 1) Minik GPT (1 blok, 1 kafa, D=16, bağlam 10, 40 karakter, 3.576 ağırlık, norm yok, q yalnız son karakterden), 2) GPT-2 (12 blok, 12 kafa, pre-LayerNorm, wte/wpe, wteᵀ çıkış, 124.439.808), 3) Muse, 4) Astra, 5) dört mimarinin yan yana tablosu (Minik sütunu + ağırlık sayısı satırı eklendi). Aynı `box/ar/plus` SVG yardımcıları, aşağıdan yukarı akış, yeşil kesikli residual. Dürüst not güncellendi: Minik/GPT-2 sayıları sitedeki derslerden, Muse/Astra hâlâ doğrulanamamış. İndeks girişi "Örnek mimariler" oldu. **Ders**: rotate(-90) residual etiketini kutu kenarına (x=96) koyunca dikkat kutusuyla çakıştı; etiketi kesikli çizginin dışına (x=74) al ve her yeni şemayı eleman ekran görüntüsüyle kontrol et.

**Örnek mimariler: bilinen modeller eklendi (#447, `harita/guncel-mimariler.html`)**: kullanıcı "bilinen modelleri de ekle: DeepSeek, Claude, Gemini, GPT'nin diğer modelleri" dedi. Web aramasıyla doğrulanarak 4 açık model eklendi (genel `stack(id,opts)` blok çizicisi, MoE için router + uzman kareleri): **DeepSeek-V3** (671B/≈37B aktif, 61 katman, MLA, 1 paylaşılan + 256 uzman/8 seçilir, MTP, yük dengesi), **Mixtral 8x7B** (8 uzman/2, GQA 32/8, 32 katman), **gpt-oss-120b** (36 katman, 128 uzman/4, 64Q/8KV, 128'lik pencere ↔ tam dönüşümlü), **Gemma 3** (5:1 yerel/küresel, QK-Norm, RoPE 1M/10k). **Claude/Gemini/GPT-4/5 için şema ÇİZİLMEDİ**: mimarileri yayımlanmadı (GPT-4 raporu bunu açıkça yazıyor; ≈1,8T MoE iddiası doğrulanmamış söylenti) — sayfada "neden çizemiyoruz?" bölümü + yan yana tablo + kaynak listesi var. İkincil kaynaklı/hafızadan sayılar † ile işaretli (arxiv.org bu ortamdan açılmadı, resmî PDF'ten doğrudan doğrulanamadı). **Ders**: kapalı modeller için "bilinen" mimari uydurma; açık modelleri çiz, kapalı olanlar için bilinmeyeni açıkça yaz. Python yama betiğinde tek tırnaklı dizgeye `6'da` gibi apostrof koymak betiği sessizce yazılmadan çökertti (bir sonraki araç çağrısı eski dosyayla devam etti) — betik çıktısını kontrol et.

**gpt-oss-120b 3B mimariye + animasyona eklendi (#448)**: kullanıcı "gpt-oss'u bu mimariye ekle, inceleyelim; ona da animasyon istiyorum" dedi. `harita/mimari-3b.html`: 4. mimari `gptoss()` (Llama iskeleti + MoE: RMSNorm → Q/K/V (64 sorgu / 8 K-V, kafa 64) → RoPE → kafalar (dönüşümlü 128'lik kayan pencere ↔ tam, dikkat çukuru notu) → W_O → router W_r (2880×128 †) → top-4 seçim → 128 uzman (W_gate/W_up/W_down) → ağırlıklı karışım → artık; 36 blok, çıkış tablosu ayrı), `GRPS/CARRY/FAQ/EQ/CMPTXT/facts/TOUR(11 adım)/PRN/ACOL` girişleri; `CMPTXT`'e ve `TOUR`'a gptoss, tabloları elle dolduran ayrı bir blokla (anahtarı eksik mimari "undefined" yazar — yeni mimari eklerken hepsine gptoss/yeni anahtar koy). Router/top-4/mix parçalarının `eq` karşılığı yok (başka mimaride eşi yok), uzman FFN parçaları `up/act/down`'a eşlenir. `harita/matris-animasyon.html`: 4. grup "🟢 gpt-oss" ile 3 sahne (⑯ router→en iyi 4 uzman→softmax→karışım, ⑰ kayan pencere ↔ tam maske + çukur sütunu, ⑱ toplam ↔ aktif ağırlık + GQA önbellek ÷8); turun dışında bağımsız sahneler (`#oss` adresi), toplam 28 sahne, her birinde neden/sözel/elde. **Doğrulananlar** (arama): 36 katman, 128 uzman/top-4, 64Q/8KV, kafa boyutu 64, 128 pencere + tam dönüşümlü, çukur, ≈5,1 milyar aktif; **† hafızadan**: d=2880, sözlük ≈201 bin, ≈117 milyar toplam, bağlam ≈131k, çıkış ayrı. Router puanları/uzman çıktıları ŞEMATİK (gerçek ağırlık yok). **Ders**: tablo-anahtarlı bir sayfaya (CMPTXT, TOUR, EQ…) yeni mimari eklemek her tabloda yeni anahtar ister; eksik kalan hücre sessizce "undefined" yazar — Playwright'ta gezi adımlarının metnini `undefined|NaN` için tara.

**🎬 gpt-oss turu (#449, `harita/matris-animasyon.html` + `harita/mimari-3b.html`)**: kullanıcı #448'den sonra "şu animasyondan yapıcaktın (3B mimari → zoom → animasyon), yok bu gpt-oss için" dedi — ⑯–⑱ sahneleri yalnız kapalı sahne listesinde bağımsız duruyordu, GPT-2'deki gibi 3B zoom turu yoktu. Tur kodu `mkTour(cfg)` fabrikasına çevrildi (ORD/SHORT/CRUMB/COLS/SCN/metinler cfg'den; `tour.TS/TD/reset/seek`), GPT-2 turu aynı davranışla `mkTour({arch:'gpt2',…})`, yeni `tourO` (`arch:'gptoss'`): intro → token (sTok) → kayan pencere+çukur (o2, 3B sütun [8,10]) → router+top-4 (o1, [15,16]) → toplam/aktif+GQA (o3, [17,20]) → outro; yalnız GPT-2'den FARKLI parçalar (ortak Q,K,V/skor/softmax/W_O için GPT-2 turuna yönlendirir). 3B iframe artık `?embed=1&arch=gptoss`: `mimari-3b.html`'de `EARCH` (varsayılan GPT-2) embed açılış/kamera/etiket mantığında GPT2 yerine kullanılır; üst grup etiket regex'ine `MoE alt` eklendi. `ensure3d(arch)` mimari değişince iframe'i yeniden yükler (`f3arch`), `draw()` tur değişince `sc.reset()` ile `lastSeg`'i sıfırlar. Sekme grupları: 🎬 GPT-2 turu / 🎬 gpt-oss turu / 🧱 temel / 🔬 GPT-2 / 🟢 gpt-oss sahneleri (29 sahne); `#ossturu` adresi doğrudan gpt-oss turunu açar. **Ders**: kullanıcı "şu animasyondan yap" derken kastettiği şey yalnız sahneler değil, TUR deneyimiydi (3B zoom + sahne) — referans verilen ekranın tam akışını (ekran görüntüsündeki düğme/başlık) yeniden kur; tek-örnekli (singleton) kodu ikinci örnek gerektiğinde fabrikaya çevir, global değişkenleri (`TS`, `lastSeg`) örneğe taşı ve `__matAnim` gibi dışarı açılan referansları da güncelle.

**gpt-oss turu GPT-2 turu kadar ayrıntılı yapıldı (#450, `harita/matris-animasyon.html`)**: kullanıcı #449'daki 4 duraklı turu görüp "şu videoyu ne kadar ayrıntılı yapmışsın, öbürünü ne kadar kötü" dedi; sonra "GQA'yı iyi anlat, her yapıyı sırayla nasıl olduğunu", "router nedir bilmiyorum, MoE nasıl işliyor", "GPT-2 videosundaki gibi ayrıntılı" ekledi. Tur 27 durak oldu (GPT-2: 17): token (ölçülmemiş «#?» numaralar) → embedding (konum tablosu yok) → RMSNorm → Q, K(V) çarpımları (`gm()` ortak matris-çarpım fabrikası, gpt-oss şekilleri, sahte ama gerçek toplamlı veri) → **GQA nedir? MHA↔GQA↔MQA** (önbellek 8192→1024→128) → RoPE (köşegen = aynı uzaklık aynı skor) → 64/8 dilim → **bir K/V grubunu 8 Q kafası paylaşır** (4 token×4 boyut GERÇEK softmax, 8 farklı dikkat tablosu) → skor → pencere+çukur+softmax → A·V → W_O+residual → RMSNorm → **MoE nedir? (yoğun FFN ↔ 128 uzman)** → **router: uzman profili ile nokta çarpım** (6 boyut/8 uzman/top-2 gerçek hesap) → router gerçek şekil → top-4+softmax → **her token kendi uzmanlarını seçer** → uzman kapı⊙değer → W_down → karışım+residual → 36 blok (yerel/tam + önbellek sayıları) → son RMSNorm → çıkış tablosu → softmax+seçim → toplam↔aktif. Tur fabrikası (`mkTour`) aynı; 3B sütun aralıkları `COLSO`. Yol haritası çipleri 7 satıra çıktı, altyazı y=458'e alındı. **Dürüst notlar**: token numaraları ölçülmedi («#?»), router seçimleri/uzman çıktıları şematik, d=2880/≈201k sözlük/117 milyar †. **Ders**: "ayrıntılı yap" referansı varsa (GPT-2 turu: 17 durak) yeni turu durak sayısı ve katmanlama (neden/sözel/elde, gerçek hesap) bakımından ona EŞİT kur; yeni kavramda (GQA, MoE/router) önce «nedir» sahnesi, sonra oyuncak gerçek hesap, sonra gerçek şekil sahnesi — kullanıcının görmediği yapıyı tek bir sahneyle geçme.

**GQA sahnesi: «8 Q kafası = 1 K/V» dağılımı açıkça gösterildi (#451)**: kullanıcı «GQA sahnesinde her 8 Q kafasına 1 K mı düşüyor, gösterimden bir şey anlaşılmıyor» dedi — 5b sahnesindeki çizim 8 Q / 2 K-V (4:1) idi, gerçek gpt-oss 64 Q / 8 K-V (8:1); sayı farkı ve hangi Q'nun hangi K/V'ye gittiği (çizgi demeti) okunmuyordu. `oGqaWhy` iki ekran: (1) üç panel (MHA bire bir / GQA 4 Q→1 K/V gruplu renklerle ve «Q1–Q4 → K/V1» etiketleriyle / MQA) ve başlıkta «gerçeği sonraki ekranda» notu, (2) `gqaReal()` GERÇEK sayılar: 64 Q kafası 8 renkli grup (Q1–Q8…Q57–Q64), her grup altında 1 K/V kafası, seçili grup sarı çerçeve + **kural: K/V = yukarı yuvarla(Q numarası ÷ 8)**, örnekler (Q19→K/V3, Q64→K/V8). **Ders**: bir kavramı ÖLÇEKLİ oyuncakla anlatırken oran gerçekten farklıysa (4:1 ↔ 8:1) iki ekranı ayrı yap ve gerçek ölçeği de etiketleyerek göster; «hangi öğe hangisine bağlı» sorusunun cevabı çizgi demeti değil açık numara aralıkları (Q1–Q8 → K/V1) ve bir formüldür.

**RNN 3B mimari (#452, `harita/rnn-3b.html`)**: kullanıcı "3B mimariler var, aynı tarzda RNN'i yap" dedi. Bağımsız three.js sayfası (vendorlanmış three 0.128): zamanda açılmış RNN, sütun = kelime ("7 + 5 ="), her adımda x, x·W_xh, h·W_hh, z, h, y, p, L levhaları; ortak W_xh/W_hh/b_h/W_hy tabloları öne ayrı banka, kesikli mor bağlarla her adıma bağlı; h→sonraki adım turuncu eğri; many-to-one ↔ many-to-many düğmesi; 9 adımlı tur (son adım BPTT kırmızı oklar); tıklayınca bilgi paneli. Sayılar tohumlu rastgele (şematik), şekiller/işlemler gerçek. Transformer Haritası → Mimariler kategorisinde 2. giriş. **Ders**: yeni 3B sayfada ilk yerleşim üst üste bindi (a/b ve ağırlık bankası) — yan yana/arkaya al ve ekran görüntüsüyle bak; mobilde (375px) taşma yok.

**3B sayfalar A4 yazdırma (#453, `harita/print-a4.js`)**: kullanıcı "şu 3d mimariyi a4'e basmak istiyorum" dedi. `mimari-3b.html` ve `rnn-3b.html`'e `🖨️ A4 (koyu)` / `🖨️ A4 (açık)` düğmeleri: `printA4(canvas, render, light)` WebGL tuvalini hemen render edip (`preserveDrawingBuffer` gerekmez) `.lb` HTML etiketlerini 2B tuvale çizerek tek PNG yapar, gizli `#prImg`'e koyar, `@page A4 landscape` + `@media print` yalnız görseli bırakır; açık zeminde CSS `invert(1) hue-rotate(180deg)`. Playwright'ta `window.print` taklit edilip `page.pdf` ile 1 sayfa doğrulandı. **Ders**: WebGL tuvali tek başına basılınca etiketler (HTML) kaybolur ve tuval boş çıkabilir — tuval+etiketleri bir 2B tuvalde birleştirip görsel olarak bas. Headless PDF'te mimari-3b kenarlarında siyah şerit görüldü (sayfa arka planı); gerçek yazıcıda "arka plan grafikleri" kapalıyken beyaz.

**A4 yazdırma: bütün sahne sığdırılıyor (#454, `harita/print-a4.js`)**: kullanıcı yazdırma önizlemesinde mimarinin sağ tarafının kesildiğini ve sayfanın alt yarısının boş kaldığını gösterdi ("ekrana sığmadı") — #453 yalnız ekrandaki görünümü basıyordu, ekran sahneye göre dar/geniş olabilir. Artık `printA4(canvas, render, light, hook)` önce `innerWidth/innerHeight`'i geçici olarak 2000×1414 (A4 oranı) yapar (`Object.defineProperty` + `resize` olayı, bitince özgün tanımlayıcılar geri yazılır), `hook.step()` ile kamerayı bütün sahneyi görecek biçimde ayarlar (`printA4Ndc`: kutunun 8 köşesinin NDC genişliği/merkezi; `printA4Shift`: merkez sapmasını dünya kaymasına çevirir; 0,9 doluluk hedefi, art arda 6 kare yakınsayınca yakala), yakalar ve kullanıcının kamerasını (`hook.save()`) geri yükler; çıktı 3000×2121 px. Gezi/seçili parça odaklıyken (mimari-3b) sığdırma yapılmaz, o anki görünüm basılır. Sahne çok genişse (mimari-3b) üst/alt boşluk kalır (A4 yatay oranı 1,41; içerik ≈3:1). **Ders**: ekran görüntüsünü basmak "sayfaya sığdırmak" değildir — çıktı yüzeyinin oranını (A4) önce kur, kamerayı o orana göre sığdır; sığdırmada yalnız merkezi dünya konumundan değil ekran (NDC) merkezinden düzelt (perspektif yüzünden ilki yan kaydırıyor).

**Mimariler arası boşluk + yazdırmada seyrek etiket (#455, `harita/mimari-3b.html`, `harita/print-a4.js`)**: kullanıcı iki mimariyi alt alta yazdırırken "aralarında boşluk olsun, çok dip dibe" ve "yazılar blokları kapatıyor" dedi. (1) `GAPY` (mimariler arası dikey boşluk) sabit 3,5 idi → `let GAPY=6` + alt çubukta `#gapy` kaydırıcısı (1–40); her karede `A.yoT` hesabında kullanıldığı için canlı değişir. (2) Yazdırmada etiketler artık `#plb` seçicisine göre: **seyrek** (varsayılan: %80 küçük, kısa etiketler önce, birbirine binenler atlanır → bloklar görünür), **hepsi**, **yok**. **Ders**: yazdırmada ekrandaki her etiketi basmak kâğıtta okunmaz kalabalık yapar — kâğıt çıktısı için ayrı bir sadeleştirme (çakışma ayıklama) gerekir; ayarı (boşluk, etiket yoğunluğu) kullanıcıya seçenek olarak ver.

**Ekranda da seyrek etiket (#456, `harita/mimari-3b.html`)**: #455 yalnız YAZDIRMADA etiketleri seyreltmişti; kullanıcı "hâlâ yazılardan blok gözükmüyo" diye ekrandan (Llama, 32 kafa) görüntü attı — kalabalık ekranın kendisindeydi. `declutter(act)` her karede (etiket konumları `proj` ile yazıldıktan sonra) görünür etiketleri toplar, seçili/gezi parçaları önce, sonra kısa etiketler önce sıralayıp birbirine binenleri (4px pay) gizler (opacity 0, pointer-events none). `#lbm` seçicisi: **seyrek** (varsayılan), **hepsi**, **yok** (yalnız seçili/gezi etiketleri). Ölçüm: Minik+GPT-2 parçalıyken 75 etiketten 26'sı görünür. Gömülü modda (`EMB`) çalışmaz. **Ders**: bir sorunu (etiket kalabalığı) bir çıktıda (yazdırma) çözüp "bitti" deme — aynı sorun ekranda da var mı bak; kullanıcı görüntüsünün hangi yüzeyden (ekran/baskı önizleme) geldiğini ilk bakışta ayırt et.

**A4 yazdırma: siyah kenar çerçevesi (#457)**: kullanıcı önizlemede görselin çevresinde siyah bant gördü (#455'te 'headless artefaktı' demiştim — yanlıştı, gerçek Chrome'da da vardı). Kök neden: sayfa kenar boşluğu (`@page` margin) alanı kök/tuval arka planıyla boyanır; `body{background:var(--bg)}` koyuydu. `@media print`'te `:root,html,body{background:#fff!important}` + `@page{background:#fff}` eklendi, PDF'te doğrulandı. **Ders**: bir görsel kusuru 'ortam artefaktı' diye geçiştirme; print-media PDF'ini render edip bak.

**A4 yazdırma: sahne sayfayı daha çok doldurur (#458)**: kullanıcı kenarlarda boşluk kaldığını gösterdi. Doluluk hedefi 0,9→0,985, `@page` kenar boşluğu 8→4 mm, görsel max-height 192→202 mm. **Ders**: sığdırma hedefini kâğıt kenar boşluğuyla birlikte ayarla.

**A4 yazdırma: kenar boşluğu sıfır (#459)**: kullanıcı görselin çevresinde hâlâ beyaz kenarlık gördü. `@page{margin:0}` + görsel 297×209,5 mm `object-fit:cover` (görselin zemini düz renk olduğu için kenarlık görünmez); PDF 1 sayfa. Not: yazıcıların donanımsal yazdırılamaz kenarı olabilir. **Ders**: 'kenar boşluğu azalt' yetmediyse sayfayı tam kaplat.

**A4 yazdırma: etiket boyutu seçici (#460)**: kullanıcı yazıların/blokların küçük kaldığını söyledi. Sahne zaten genişliğe %98,5 sığıyor (3:1 oran, A4'e göre sınırlayıcı eksen yatay); blok boyutu değişmez ama etiketler `#pls` (küçük 0,9 / orta 1,4 varsayılan / büyük 2) ile büyütülebilir, çakışanlar yine ayıklanır. **Ders**: sığdırma sınırlıyken 'büyüt' isteğinin ayarlanabilir kısmı (etiket) ile ayarlanamayan kısmı (sahne oranı) ayrı söylenmeli.

**Bir cümlenin yolculuğu önizlemesi (#461, `harita/istanbul-onizleme.html`)**: kullanıcı «istanbulun başkenti nereresidir» cümlesinin eğitilmiş bir modelde nasıl işlendiğini (token'lar, kartların taşıdığı bilgi, dikkat, tahmin) önizleme olarak istedi. Bağımsız tek sayfa (Transformer Haritası → Mimariler 4. giriş): token bölünmesi **ölçüldü** (`gpt-3-encoder` ile GPT-2 13 token, `gpt-tokenizer` o200k_base ile 9 token; numaralar sayfada), geri kalan (katman katman kart yorumları, 3 kafa tipinde dikkat, ilk token olasılıkları, üretim) açıkça **şematik** etiketli. Cümledeki tuzak (İstanbul başkent değil) ve yazım hatası not edildi; modelin tuzağı yakalayıp yakalamadığı ölçülmedi. **Ders**: model davranışını gösteren önizlemede ölçülen (tokenizer çalıştırılabilir) ile uydurma (ağırlık yok) kısımları rozetle ayır.

**A4 yazdırma: mimarinin altına adım adım işlem görselleri (#462, `harita/print-a4.js`, `mimari-3b.html`, `matris-animasyon.html`)**: kullanıcı A4'e basılan mimarinin altına animasyondaki işlem görsellerinin (A·V, RoPE, skor, GQA…) eklenmesini istedi. Yeni üç seçici (`#pst` altına: yok/GPT-2 17 adım/gpt-oss 27 adım, `#psm` adım anı: hesap sürerken t=0,6 / tamamlanmış t=1, `#ppp` sayfada 4/6 adım). Mimari: `matris-animasyon.html?snap=1` gizli iframe (ekran dışında) açılır, `postMessage({type:'snapReq',kind,mode})` ile sahne listesini (`SCN` = GPT-2, `SCNO` = gpt-oss turunun 27 sahnesi) 2× çözünürlükte (`ctx.setTransform(2,…)`) PNG'ye çevirip döner (`snapRes`); `printA4(..., extra={aspect,perPage,snaps})` mimariyi sayfa genişliğine oturan şerit oranında (1 mimari 3,3:1, 2 → 2:1, 3 → 1,5:1) yakalar, `printA4Compose` mimariyi sayfa 1'in üstüne, adımları 2 sütunlu akışla altına dizer (sığmayan sonraki sayfaya), `printA4Pages` her sayfayı `<img class="prPg">` yapar (`@page` margin 0, `page-break-after`, açık modda hepsine invert filtresi). Doğrulama (http sunucusu + Playwright, `page.pdf`): GPT-2/4 adım → 5 sayfa, gpt-oss/6 adım → 6 sayfa, adım yoksa 1 sayfa; adım görselleri okunaklı. **Dersler**: (1) animasyon sahnelerini başka sayfadan kullanmak için kodu kopyalama — küçük bir mesaj kanalı ekle (`snap=1` modu sahneyi sabit anda resme çevirir); `file://` altında iframe içeriğine erişilemez, bu yüzden `postMessage` kullanıldı (GitHub Pages'te de çalışır); (2) mimari şeridini A4 oranında yakalamak altta boş yer bırakır — yakalama oranını gerçek şerit oranına göre ver; (3) sahnelerin t=1 hâli çoğu zaman vurguları (sarı satır/nokta) göstermez, 'hesap sürerken' (t=0,6) anı hesabın nasıl yapıldığını daha iyi gösterir; (4) `pkill -f` zincir ortasında kabuğu öldürdü (üçüncü kez) — sunucuyu ayrı komutla kapat ya da hiç kapatma.

**A4 adım görselleri: daha küçük/sıkı yerleşim (#463)**: kullanıcı adım görsellerinin çok sayfa tuttuğunu söyledi (gpt-oss 27 adım, 4/sayfa → 8 sayfa). `#ppp` seçeneklerine 9 (3 sütun, varsayılan) ve 12 (3 sütun × 4 satır) eklendi: 27 adım → 9/sayfada 4 sayfa, 12/sayfada 3 sayfa (`printA4Compose`: `cols=per>=9?3:2`, 12 için hücre genişliği 4 satır sığacak şekilde hesaplanır). Yazı boyutu küçülür (12/sayfada ≈2,7 pt) — okunaklılık ↔ sayfa sayısı takası kullanıcıya bırakıldı. **Ders**: 'daha küçük yap' isteğinin ayarı bir seçici olmalı; tek bir boyut herkese uymaz.

**Yerel çalıştırma rehberi (#464, `harita/yerel-model-donanim.html`)**: kullanıcı yerel/sunucu LLM donanımını (Gemma, Qwen, gpt-oss, DeepSeek) sohbette araştırdı ve oradaki tabloyu siteye istedi. Transformer Haritası'na 4. kategori "🖥️ Yerel çalıştırma rehberi": PC / sınır / sunucu sınıfı üç tablo, hücre = **VRAM / RAM (GB)**, 4/8/16 bit sütunları, son kolon tahmini maliyet (USD). Formül: VRAM = parametre × bayt × 1,2; RAM = VRAM + 6 GB. Sayfada "ölçülmedi" notu, † (PDF dışı) işareti, RTX 4080 + 32 GB RAM örneği ve kaynaklar var. Maliyet: H100 satın alma $25-40K, 8 GPU sunucu $200-320K, kiralama Lambda $3,29/GPU-saat (19 Ekim 2026); tüketici kartı fiyatı güncel bulunamadı (eski). **Ders**: kullanıcı tabloda "bit" ve "VRAM/RAM" bilgisini ayrı ayrı istedi, aynı tabloda ikisini birden ver (hücre içinde `a / b`); fiyat gibi değişken veriyi tarih ve kaynakla yaz.

**Yerel rehbere açık model sıralamasındaki modeller eklendi (#465)**: kullanıcı llm-stats.com açık model sıralamasının ekran görüntüsünü gösterip "bunlardan ekledin mi" dedi; sayfa bu ortamdan açılmadı (proxy `CONNECT 403`: ağ politikası bazı alan adlarını engelliyor — `llm-stats.com`, `huggingface.co`; WebSearch ayrı bir arama servisi olduğu için özet getirir ama siteyi açmaz). Boyutu aramayla bulunabilenler (Qwen3.8-27B 27,8B yoğun; Qwen3.8-Flash-Next 125B+51B n-gram/6B aktif; Hy3 295B/21B; MiMo-V2.6-Flash 309B/15B; GLM-5.3 753B/40B; GLM-5.3-Flash ~320B/~18B; Kimi K3 ~2,8T/~104B) PC/sınır/sunucu tablolarına ‡ işaretiyle (ikincil kaynak) eklendi; bulunamayanlar (Ling 3.1 Flash, Atria Dawn, Hy4, Kimi K2.6, DeepSeek alt sürümleri) ve açık ağırlık durumu çelişkili Qwen3.8-Max tabloya alınmadı, sayfada ayrı not var. **Ders**: kullanıcı "link atınca giremiyorsun" dedi — nedeni ortamın ağ politikası; engellenen alan adı için kullanıcıya "Network access → Allowed domains" yolu söylenmeli, içerik uydurulmamalı.

**Yerel rehbere "Yerel indirme ✓/✗/?" kolonu (#466)**: kullanıcı "open olması bazen API anlamında açıklığı ifade ediyormuş, tabloya locale indirilme durumunu tik/çarpı ekleyelim" dedi. Üç tabloya her modelin ağırlıklarının indirilebilirliği (✓ + lisans, ✗ yalnız API, ? doğrulanamadı) kolonu ve "Açık her zaman indirilebilir demek değil" bölümü (kapalı Claude/GPT/Gemini ✗, Qwen3.8-Max/Muse Spark/Ling/Atria ?) eklendi; kontrol yolu: Hugging Face "Files" sekmesinde `.safetensors/.gguf` var mı (bu ortamdan HF'ye erişilemediği için doğrulanmadı). Qwen3.8-Flash-Next ve GLM-5.3-Flash `?`: boyutu bulundu ama ağırlık durumu doğrulanmadı. **Ders**: "açık" kelimesi lisans (MIT/Apache/özel), ağırlık erişimi ve API erişimi için ayrı ayrı kullanılıyor — bir modeli "açık" diye listelerken hangisini kastettiğini kolonla ayır.

**3B mimariye Qwen3-30B-A3B eklendi (#467, `harita/mimari-3b.html`)**: kullanıcı 3B mimari sayfasının ekran görüntüsünü gösterip "şuraya Qwen3-30B-A3B modelini ekleyebilir misin" dedi. 5. mimari `qwen3moe()` (`key:'q3'`, gpt-oss kalıbı): 48 blok, 32 sorgu / 4 K-V kafası (GQA, 8:1), kafa boyutu 128, 128 uzman + token başı 8 (paylaşılan uzman yok), her katmanda tam attention (kayan pencere/çukur YOK), ayrıca `qkn` (QK-Norm †) parçası `rope` ile aynı sütunda. Aramayla doğrulananlar: 48 katman, 32Q/4KV, 128 uzman/8 aktif, paylaşılan uzman yok; `†`: model boyutu 2048 (yan model sayfasından), kafa 128, uzman ara boyutu 768, QK-Norm (arama doğrulamadı), sözlük 151.936, bağlam 32.768, ≈30B/≈3B. Eklenen tablolar: `GRPS.q3` (13 çerçeve), `CARRY/FAQ.q3`, `EQ.q3`, `ACOL`, `CMPTXT.q3` (30 anahtarın hepsi), `facts`, `TOUR` 11 adım + `SHP`, `PRN.q3`. Yan düzeltmeler: gpt-oss `FAQ` hiç parçalara bağlanmıyordu (atama listesine GPTOSS eklendi); `PRN` A varyantında gpt-oss ve Qwen3 için "128.256 parça" yanlış kalıyordu (düzeltildi). Doğrulama: Playwright, sayfa hatası 0, tüm CMPTXT/TOUR anahtarları dolu, karşılaştırma tablosu ve gezi çalışıyor. **Ders**: yeni mimari her `CMPTXT` anahtarı için değer ister (eksik hücre "undefined" yazar) — eklemeden sonra tüm anahtarları betikle tara.

**Her derste 1️⃣ Giriş açık gelir (#468)**: kullanıcı "sayfada bütün bölümlerin 1'i açık gelsin" dedi → 14 `.tpl-cl` dersinin her birinde İLK `.tpl-head`/`.tpl-body` çifti (Giriş) `closed` olmadan gelir, kalanlar kapalı (RNN'de 🎛️ Ağırlıklar zaten açıktı → 2 açık). Yalnız index.html değişti, JS yok. Yapı Taşları/Yol Haritası/Harita `.tpl-cl` kullanmıyor, etkilenmedi.

**RNN 5️⃣ Simülasyon (Tek Hücre) üç renkli bloğa ayrıldı (#469)**: kullanıcı "ileri yayılım nerede başlıyor, geri yayılım nerede, ben bile karıştırıyorum" dedi. Kök neden: ileri yayılım diyagramının SAĞINA Geri Adım 1-2 kartları konmuştu, eğitim düğmeleri (▶⏩■↺ + maliyet, `#trCol1`) Geri Adım 2'nin, pusula + 3B yüzey (`#trCol2`) Geri Adım 1'in içindeydi, bölüm başlığı "🔁 Geri Yayılım (BPTT)" diyagramın (ileri) üstündeydi. Şimdi `#rnnSimTek` = üstte yol şeridi (1 ➡️ İleri → 2 ⬅️ Geri → 3 🔧 Güncelle & eğit, `.rsim-route` bağlantıları) + üç `.rsim-phase` blok: **`#rsimFwd` (mavi)**: diyagram + sağda `#rc_fwd` canlı ileri hesap (eskiden kapalı "Tam sayısal hesap" accordion'undaydı); **`#rsimBwd` (turuncu-kırmızı)**: Geri Adım 1→4 ızgarası + "📊 Beş gradyanı birlikte gör" (`#trCol2`); **`#rsimUpd` (yeşil)**: `#trCol1` eğitim kontrolleri + "Güncelle)" kartı (`#gAdim5`, eski adı "Geri Adım 5") + `#gAdimSection`. Kırmızı `.dbg-badge` numaraları (#309'dan kalma) bu bölümden kaldırıldı. Diyagram sütunu varsayılanı 300→480px (`attn_scw` localStorage'ı varsa o geçerli). Yalnız DOM taşındı, id'ler aynı (`trRow`/`trResizer2` sarmalayıcısı kalktı, JS'i null-guard'lı). **Ders**: bir sayfada "ileri/geri karışıyor" şikâyeti varsa önce her parçanın HANGİ kabın içinde durduğuna bak — kontroller ve grafikler zamanla ilgisiz kartların içine taşınmış olabilir; aşamaları renkli, başlıklı ayrı kaplara ayır.

**RNN Simülasyon: tek kontrol çubuğu, tekrarlar birleştirildi (#470)**: #469 sonrası kullanıcı "ileri ve geri yayılım butonları aynı yerde olsun, sayfada çok tekrar var, aynı işi yapan kısımları topla" dedi. Şimdi `#rnnSimTek` = solda yapışkan (`.sc-center`) **tek kontrol çubuğu** `.rsim-ctl` (➡️ İleri ▶ `#scStep`, ◀ Geri (BPTT) `#scBack` — daha önce HTML'de hiç yoktu —, ↺ `#scRst`; 🔧 Eğit ▶⏩■↺ + iterasyon/maliyet) + hücre diyagramı; sağda üç blok: 1) İleri (`#rc_fwd`), 2) Geri Adım 1-4 (+ kapalı "📊 Beş gradyanı birlikte gör" `.acc` içinde pusula/3B), 3) Güncelle (maliyet grafiği + `#gAdim5`). **Bağlantı**: `scInit` yeni seçenekler `fwdRows:'rc_fwd', cards:true` — İleri adımı `#rc_fwd[data-hl]` ile o satırı (sarı), Geri adımı `FROW/BCARD` haritasıyla ilgili `#gAdimN` kartını `.active` yapıp görünür kaydırır (yalnız Simülasyon örneği; Bütün Resim'deki `bs_` örneği etkilenmez). **Eğit ▶ artık tek basışta 1 iterasyon** (`rcTrainCommit`; eskiden 4 basışta Geri Adım 1→4 kartlarını vurgulayıp sonra güncelliyordu — bu, ◀ Geri ile aynı işi yapan ikinci bir mekanizmaydı), ⏩ 300 ms'de bir. **Kaldırılan tekrarlar**: `#gAdimSection` ("🔻 Özet: W := W − α·∂L/∂W" callout + "🔢 Tam sayısal hesap — güncelleme" accordion'u `#rc_upd`) — Güncelle kartı (`#rcS5Rows`) aynı sayıları zaten gösteriyordu; JS'te `rc_upd` yazımı null-guard'landı; #469'un yol şeridi (`.rsim-route`) ve blok giriş paragrafları. **Ders**: "butonlar aynı yerde olsun" isteğinde önce aynı işi yapan BİRDEN FAZLA mekanizma var mı bak (burada ▶ eğitim düğmesi de geri adımları vurguluyordu) — düğmeleri yan yana koymak yetmez, mükerrer mekanizmayı tekilleştir.

**RNN Simülasyon tek ekrana sığdırıldı (#471)**: kullanıcı #470'i "hâlâ düzensiz, hepsi bir sayfada görünsün (3 kart bir sırada, 1 kart altta, altında Güncelle), farklı bir dizilim bul, ileri yayılımı simülasyonun altına entegre et" dedi. Yeni dizilim: **solda (yapışkan)** kontrol çubuğu + hücre diyagramı + hemen altında **1) İleri yayılım** (`#rsimFwd`/`#rc_fwd`, İleri ▶ satırını yakar); **sağda** 2) Geri Adım 1-4 **2×2** (`.rsim-bgrid`, ≤1100px tek sütun; formül + 130px grafik yan yana, MathJax %90), altında 3) Güncelle `.rsim-ugrid` (solda maliyet grafiği + kapalı "📊 Beş gradyanı" kutusu, sağda güncelleme kartı: başlığı ve giriş cümlesi gizli, satırlar tek satır/2 sütun). "💡 Ne öğrendik" kutuları tek satıra iner, üstüne gelince açılır. `#scVResizer` kaldırıldı, `#scDiagramPanel{min-height:0}` (eski localStorage yüksekliği boşluk bırakıyordu). 1850×940'ta bölüm 1365→1008 px. **Ders**: `white-space:nowrap` içerik flex/grid çocuğunun min-content genişliğini şişirir — dar ekranda taşma yaptı (sc-right 1148px); ilgili kaplara `min-width:0` ve dar ekranda `width:100%` ver, taşmayı `documentElement.scrollWidth` ve kap genişlikleriyle ölç.

**RNN ağırlık paneli Simülasyon'un içine alındı + ekrandan çıkınca altta minimal şerit (#472)**: kullanıcı "ağırlıklar simülasyonla birlikte gelsin, ayrı alanı olmasın; sayfa aşağı kayınca minimal hâli belirsin, oradan değiştirebilelim — daha önce böyle bir şey yapıp gizlemiştik" dedi. Ayrı `🎛️ Ağırlıklar & girdiler` aşaması (`data-stage="w"`) kaldırıldı; `#rcSliderPanel` (girdiler + hazır ayarlar + kaydırıcılar) artık 5️⃣ Simülasyon gövdesinin başında (`#rcWeightsBox`). Eski yüzen panel (`setupFloatingPanel`, app.js'te yorum satırı) paneli DOM'dan söküp taşıdığı için sayfayı zıplatıyordu — kullanılmadı. Yeni `js/lesson-rnn-wbar.js`: `#rcWBar` (`#model-rnn`'in son çocuğu, `position:fixed` alt orta) 6 küçük kaydırıcı (W_xh, W_hh, b_h, W_hy, b_y, α); şeritte oynayınca ana kaydırıcıya yazıp `input` olayı tetikler (render aynı yoldan), ana kaydırıcı değişince/eğitimde (olaysız yazım → 300 ms'lik eşitleme) şerit güncellenir. Görünür: RNN aktif + `#rcSliderPanel` ekranda DEĞİL + `#rnnSimTek` ya da `#rnnBigPictureBody` ekranda; ✕ ile panel tekrar görünene kadar gizlenir, "↥ panele git". Bütün Resim giriş metnindeki "🎛️ Ağırlıklar sekmesi" atfı güncellendi. **Ders**: "yüzen panel" için asıl paneli taşıma (yükseklik değişir → zıplama); ayrı küçük bir kopya kur ve değerleri olaylarla iki yönlü eşitle.

**RNN Ekstra: gradient clipping açıklaması + LR↔RNN tablosu kaldırıldı (#473)**: kullanıcı "gradient clipping nedir anlamadım" deyip cevabı "ilgili kısma ekle, niye orada olduğunu anlat" dedi. `#rnnClip` demosunun altına: 🤔 "Neden bu konu RNN dersinde?" (aynı r her adımda çarpılır, RNN'de derinlik = dizi uzunluğu → exploding özellikle RNN sorunu; vanishing'i clipping değil LSTM çözer), 💥 "Kırpmasaydık ne olurdu?" (adım da 3325 kat büyür → NaN), 📐 sayılarla (g=(30,40), c=5 → ‖g‖=50, çarpan 0,1 → (3,4), yön aynı) + 🚗 hız sınırı sezgisi. Aynı PR'da kullanıcının isteğiyle Ekstra'daki "Lineer Regresyon ↔ RNN karşılaştırması" tablosu silindi. **Ders**: Python betiğine LaTeX gömerken HAM dize (`r'''…'''`) kullan — normal dizede `\a`→BEL, `\r`→CR (dosyaya yazınca yeni satır olur), `\t`→TAB oldu ve `\alpha`, `\rVert`, `\right`, `\tfrac`, `\text` bozuldu; `mjx-merror` sayımı bunu yakalamadı (MathJax "Math input error" metni yazıyor) — sayfa metninde "error|missing" ara ve ekran görüntüsüne bak.

**RNN sayfası baştan sona temizlik (#474)**: kullanıcı Örnek Çalışmalar'ın ekran görüntüsüyle "gereksiz kısımları düzelt/sil, sonra aynısını komple RNN için yap" dedi. Örnek Çalışmalar: aşama başlığı "elle tekrarla" → "ağ ağırlıklarını kendisi buluyor" (artık örnekler kendi kendine eğitiliyor), sechead "🧩 4 örnek: …", "🎯 Dene" callout'u girişe tek cümle olarak katıldı, Ö2/Ö3'te tekrarlanan "Seçili cümle için ileri yol…" paragrafları silindi. Sayfa geneli: Simülasyon'daki eski giriş paragrafı, gizli (`display:none`) `.rnn-deriv-cards` bloğu ve "▼ şimdi mekanizmanın içine inelim" kaydırma ipucu silindi; ağırlık paneli notu sadeleşti, o2m/dec girdi bloklarındaki yinelenen "ağırlıklar ortak" notları silindi; Bütün Resim'de 5 türün `<h3>` başlığı ile acc başlığı aynı şeyi söylüyordu → yalnız acc başlığı kaldı; Ekstra başlığı içeriğe göre ("Vanishing/Exploding & gradient clipping"); **eski sayı düzeltildi**: Ekstra "Örnek 3: δ₃ → δ₁ yaklaşık 370 kat sönüyor" eğitimli örnek yeniden yazılınca yanlış kalmıştı → δ₃≈−0,44 → δ₁≈−0,04, ≈11 kat (Python ile doğrulandı); silinmiş kurabiye benzetmesine atıf düzeltildi; clipping callout'undaki girişle aynı cümle silindi. **Ders**: bir örneği yeniden yazınca (elle → kendi kendine eğitim) sayfanın BAŞKA yerlerindeki o örneğe ait sayısal atıfları (burada "370 kat") ara ve yeniden hesapla.

**Neural Network: Nedir kısaldı, Simülasyon RNN düzenine geçti (#475, `js/lesson-nn-sim.js`)**: kullanıcı "Nedir ile Simülasyon'un sınırları belli değil, Nedir çok uzun olmasın, Simülasyon'u RNN gibi yap" dedi. **Nedir**: iki ayrı sechead ("🔬 Mimari" + "1) 1 nörondan ağa") aynı katman/W anlatımını tekrarlıyordu → tek "🔬 Nörondan ağa": 1) tek nöron anatomisi, 2) katman + W matrisi (formüller ve "neden matris" tek tip kutusunda); "🧰 Kendi ağını kur" ve "🌍 Gerçek ölçek" **➕ Ekstra**'ya taşındı (Ekstra başlığı "kendi ağını kur · gerçek ölçek · NumPy"). **Simülasyon** (eskiden 5 ayrı bölüm: canlı ağ, eğitimi izle, ileri tablo, geri kartları, rastgele-yeniden-dene eğitimi — iki ayrı eğitim mekanizması) artık `#nnSim`: üstte 🎛️ 9 ağırlık kutusu (`nnW*`, id'ler aynı) + başlangıç (✋ elle çözüm `#nnFwdReset` / 🎲 #0 #3 #8 #9, Örnek Çalışmalar ile aynı LCG) + α (`#nnAlpha`, varsayılan 1); solda yapışkan tek kontrol çubuğu (nokta seç `.nnbp-pt`, ➡️ İleri ▶ / ◀ Geri / ↺, 🔧 ▶ 1 tur / ⏩ / ■ + durum), canlı ağ (`nnNetSvg`, adım vurgusu: ileri sarı, geri turuncu kesikli kutu) + karar haritası, adım mesajı, 1) İleri yayılım (seçili noktanın 4 satırı `#nnFwdPt` + 4 nokta tablosu `#nnFwdTable`, sıkıştırıldı); sağda 2) Geri Adım 1–4 **2×2** (`lesson-nn.js` doldurur; ◀ Geri ilgili kartı `.active` yapar) ve 3) Güncelle (kayıp eğrisi + 9 ağırlık: şimdi / 4 nokta ort. gradyan / yeni, kayıp önce→sonra). Kaldırılan: `#nnLive`, `#nnTrain` (lesson-nn-net.js'ten de silindi), "⭐ 4) Canlı eğitim" (`nnTrain*`, Math.random + 10 deneme; lesson-nn.js'ten silindi). `lesson-nn.js` `window.__nnRender` açar (eğitim kutulara yazınca tablo/kartlar yenilenir). Doğrulama: #0 4000 turda 0,0029 (4/4), #8 0,348 (takılır) — önceki notlarla aynı; MathJax hatası 0, 375px taşma yok, 18 sayfa görünür. **Ders**: aynı işi yapan iki mekanizma (iki eğitim düğmesi, iki canlı ağ) bir sayfada "sınırları belli değil" hissi yaratır; RNN düzeni = tek kontrol çubuğu + ileri/geri/güncelle üç renkli blok.

**Neural Network Bütün Resim'e geri yayılım ağacı + Simülasyon kartları küçüldü (#476, `js/lesson-nn-big.js`)**: kullanıcı "neural'de bütün resimde geri yayılım yok" dedi — 6️⃣ yalnız ileri matris zincirini gösteriyordu. Eklenen: nokta seçici (`.nnbig-pt`, `window.__nnBigPt`; `renderMatrixChain` artık seçili noktayı kullanır, "(1,0)" etiketleri `.nnbig-ptlab`), ileri yola L kutusu, **geri ağaç** L → z_y (ŷ−y) → {w₃₁, w₃₂, b₃, h₁ → σ′ → z_h1 → {w₁₁,w₁₂,b₁}, h₂ → σ′ → z_h2 → {w₂₁,w₂₂,b₂}} (9 yaprak, 34 data-pop, kaynaklar `#nnBigSrc`'ye dinamik: türetme + "📍 L'den buraya" yolu + "🔗 yerel × gelen = sonuç" + sözel), canlı yorum `#nnBigVerdict`. Ağırlıklar Simülasyon'daki nnW* kutularından; `lesson-nn.js` `renderForward` sonunda `__nnBigRender` çağrılır (eğitim de günceller). Gradyanlar sonlu farkla doğrulandı (|fark|≈1e-10). Aynı PR'da kullanıcı "simülasyon küçük kartlar büyük kalmış" dedi → sol sütun 440→520px (ağ çizimi büyüdü), Geri Adım kartları sıkıştırıldı (MathJax %82, callout tek satır/hover), Güncelle tablosu daraltıldı (max 520px). **Ders**: bir derse şablon uygularken Bütün Resim'in yalnız ileri yolu değil geri yayılım ağacını da taşıdığını kontrol et (XOR/RNN emsali).

**NN Simülasyon sol sütunu %40 (#477)**: kullanıcı "simülasyon küçük, sayfanın %40'ını alsın" dedi → `#nnSim .nsim-cols` `minmax(0,4fr) minmax(0,6fr)` (≤1000px tek sütun), karar haritası 160px.

**NN Simülasyon: geri yayılım kartları büyüdü (#478)**: kullanıcı "kartları genişlet, yazılar küçük kalmış, simülasyonu çok az küçült" dedi → sol sütun %40→%36 (9fr/16fr), Geri Adım kartları eşit yükseklikte uzar (`align-items:stretch`), MathJax %104 + satır arası boşluk, açıklamalar tam metin (tek satır kırpma kaldırıldı), Güncelle tablosu 12,5px. Geri Adım 4 artık 6 ayrı satır (w₁₁…b₂ her biri `δ × girdi = sonuç`), eski virgülle sıkışık 3 satır üst üste biniyordu.

**NN Simülasyon: ne olduğu + zarlar + "ne zaman doğruyu buldu" (#479)**: kullanıcı "kartlar bu sefer büyük oldu, ortası yok mu; simülasyon neyin simülasyonu (XOR mu) belirt; zarlar ne; nerden sonra doğruyu bulmaya başlıyor anlaşılmıyor" dedi. (1) Üstte `.nsim-what` "🎯 Bu simülasyon ne?" (XOR'u çözen 2-2-1 ağ, 4 kural); başlık "XOR'u çözen ağ". (2) Zarlar "🎲 rastgele #k" + not: rastgele başlangıç ağırlıkları, numara = tohum, #0/#3 çözer, #8/#9 takılır, öğrenmeyi izlemek için 🎲 → ⏩. (3) `okH` (her turdaki doğru sayısı): Güncelle başında "📈 Ne zaman doğruyu buldu?" (başlangıç k/4 → tur N'de 3/4 → tur M'de 4/4; takılırsa uyarı), kayıp eğrisine renk şeridi + ilk ulaşma turlarında dikey çizgi (örn. #3: 2/4 → tur 4'te 3/4 → tur 529'da 4/4). (4) Boyut ortası: sol %37, MathJax %90, Geri Adım 4 iki sütun, Güncelle tablosu yatay (şimdi/∂L/∂w/yeni × 9) → 1836×920'de sütunlar 852px, tek ekrana sığıyor. **Ders**: "büyüt/küçült" geri bildirimi iki uç arasında salınırsa hedefi ölçülebilir koy (viewport yüksekliğine sığma) ve ölç.

**NN Simülasyon: "🧩 Neden takıldı?" kutusu (#480)**: kullanıcı "rastgele #8 ve #9 neden çözemiyor" diye sordu, açıklamayı "simülasyona ekle" dedi. Ölçüm (20.000 tur): iki gizli nöron da x₂'ye büyük eksi ağırlık öğreniyor (w₁₂≈−11,6, w₂₂≈−11,7) → x₂=1 iken ikisi de kapalı, (0,1) ve (1,1) gizli katmanda aynı (h≈(0,0)) ama cevapları ters → çıktı ikisine 0,5 der, kayıp 2·ln2/4≈0,347; σ′≈0 olduğu için gradyan ≈7·10⁻⁴, tuzaktan çıkamıyor. `lesson-nn-sim.js` `drawUpd`: tur ≥1500 ve <4/4 ise Güncelle'nin başında canlı kutu — 4 noktanın h₁/h₂/ŷ tablosu (aynı görünen ama etiketi ters nokta çifti sarı), 4 maddelik açıklama (aynı görünme → çıktı 0,5 → σ′ doyumu/yerel tuzak → çare: başka başlangıç, daha çok nöron, momentum/Adam) — sayılar canlı, çift bulunamazsa genel not. #0 çözünce kutu görünmez. **Ders**: "neden takıldı" sorusuna cevap vermeden önce takılan ağın gizli katman değerlerini ölç; açıklamayı sabit metin değil o anki sayılardan üret.

**LSTM: RNN/Neural şablonu uygulandı (#481, `js/lesson-lstm-sim.js`)**: kullanıcı "LSTM'i incele, RNN ve Neural'da yaptıklarımızı ve şablonu uygula, ekle/düzelt/sil" dedi. **Simülasyon** (eskiden: vana paneli + sözel kartlar + 3 hücre açılımı + AYRI sabit ağırlıklı "3) Tam hücre" (`lc_*`, aynı tek-hücre hesabının ikinci kopyası) + f²⁰ tablosu; geri yayılım/eğitim YOKTU) artık `#lstmSim`, NN düzeninin aynısı (CSS: `#nnSim` kuralları `#lstmSim` için kopyalandı): 🎯 ne olduğu, üstte girdiler (x, h₋₁, c₋₁ + yeni **hedef y** `lv_y`) + 12 ağırlık (`lv_W/U/b*`, artık step="any", −3…3) + ↺ başlangıç ağırlıkları + α (`#lsAlpha`, 1); solda tek kontrol çubuğu (➡️ İleri ▶ = `lesson-lstm-step.js`'in 8 adımı, ◀ Geri = 4 geri adım `window.__lstmBack` ile — step.js bu modda çizmez, `__lstmBackClr` kartları temizler; 🔧 ▶ 1 tur / ⏩ / ■), hücre şeması (`lstmPipe` sütuna sığar, boyut çubuğu kaldırıldı), adım mesajı, 1) İleri (`lv_work` + L satırı), kapalı "🗣️ Kapılar sözel" (defter kartları) ve Notasyon; sağda 2) Geri Adım 1–4 (∂L/∂h→o,c; c→f,i,c̃,c₋₁ otoban; σ′/tanh′→δ; 12 gradyan tablosu) ve 3) Güncelle (yatay 12 sütunlu tablo, kayıp eğrisi, "ne zaman hedefe ulaştı" |h−y|<0,01). Kayıp **L = ½(h − y)²**; gradyanlar sonlu farkla doğrulandı (|fark|≈1,5·10⁻¹¹); varsayılanlarla 75. turda hedefe ulaşıyor. `app.js` `drawPipe` sonunda `__lstmSimRender` + `__lstmBigRender` çağırır. **Bütün Resim** artık Simülasyon'un kaydırıcılarını (lv_*) ve hedefini kullanır, kökü L (∂L/∂h = h−y) — eski `lc_*` girdileri ve sabit W kaldırıldı; "zamanda açılmış 3 hücre" (`#lstmUnroll`) buraya taşındı. **Nedir**: "🔎 Neyle ne çarpılıyor?" kapalı `.sahne-head` olarak sona (3) alındı (Mimari → 1) Cell state → 2) Kapılar → 3) kapının içi). **Ekstra**: "1) Neden gradyan hayatta kalıyor? f²⁰" (Simülasyon'dan taşındı, metni Geri Adım 2'ye bağlandı) + "2) GRU". Örnek başlığı "Örnek 1 —". **Ders**: aynı hesabı yapan iki oyuncak (vana paneli + tam hücre) bir derste kalırsa Bütün Resim hangi girdiyi kullandığını karıştırır; tek kaynak (lv_*) seçip diğerini sil, bağımlı JS'i (big.js) ona bağla.

**LSTM Bütün Resim RNN düzenine geçti: tür seçici + canlı mimari (#482, `js/lesson-lstm-seq.js`)**: kullanıcı "RNN'de many-to-one vb. hepsi Bütün Resim'de, LSTM'de ayrı alt sekme gibi; RNN'de Bütün Resim'de mimari var LSTM'de yok, RNN'e bak eksikleri uygula" dedi. 6️⃣ artık `.lstm-type-btn[data-lt=tek|m2o|m2m]` (RNN'in `.rnn-type-btn`'i app.js'te global seçildiği için AYRI sınıf, CSS ortak) + `#lstmTypeNote`. **Tek Hücre** (`#lstmBigTek`): mevcut harita + `#lstmBpTek` 🎮 CANLI ÇALIŞTIR (`lstmCellSvg('lb_',…,hl)`, İleri ▶ 5 adım / ◀ Geri 4 adım, harita kutularını `eq-hl-f/b` ile yakar, Notasyon acc); big.js ileri/geri arasına `#lstmBpSlotTek` koyar, statik blok oraya TAŞINIR (listener'lar korunur), `window.__lstmBigModel` açıldı. **many-to-one / many-to-many** (`#lstmBigSeq`, mod değişince `build()` yeniden kurar, `#lstmBpSeq` slot'a geri taşınır): girdiler `ul_x1..3` + hedefler `ul_y1..3` (y₁,y₂ yalnız m2m), 3 satırlı ileri yol (`lq_*`), canlı zamanda açılmış diyagram (`lesson-lstm-unroll.js` artık `window.__lstmUnroll.setMode/setHL`, eski `ulM2o/ulM2m` düğmeleri yok; İleri ▶ hücre t'yi sarı, ◀ BPTT turuncu kesikli çerçeveler), BPTT ağacı (geri id'leri `lqb_` — ileri `lq_h1` ile çakışmasın): L → δh₃ → δc₃ → {δz⁽ᵗ⁾ → {12 katkı yaprağı, ΣU·δz → δh_{t−1} → ↪ δc_{t−1} (h yolu)}, f_t otobanı → δc_{t−1}}, m2m'de ↪ δh_t (doğrudan L_t); 26/31 pop-up; altta 12 ağırlık × t=1,2,3 + toplam tablosu ve canlı "t=1 katkısı t=3'ün %…" yorumu. Kayıp Σ½(h_t−y_t)², h₀=c₀=0. Gradyanlar sonlu farkla doğrulandı (≈6e-11). `__lstmBigRender` sarmalanıp Simülasyon kaydırıcı/eğitimi her türe yansır. **Ders**: aynı sayfada ileri ve geri ağaçta aynı sembol (h₁, c₁) için id üretirken öneki ayır.

**Softmax: "2) Softmax bir aktivasyon fonksiyonu mu?" (#483, `js/lesson-sm-akt.js`, `#smAkt`)**: kullanıcı "softmax aktivasyon fonksiyonu değil mi" diye sordu, cevabı "softmax dersine ekle" dedi. 4️⃣ Nedir'de eksik olan "2)" numarasına (1 ve 3 arasında): eleman eleman (σ/tanh/ReLU) ↔ bütün vektör (softmax) tablosu, canlı demo (3 skor kaydırıcısı → sigmoid ve softmax çubukları yan yana, toplamlar 2,18 ↔ 1,00; bir skoru oynatınca "sigmoid'de 1, softmax'ta 3 çıktı değişti", değişenler sarı), softmax([z,0])₁ = σ(z) ve "normalizasyon/seçim katmanı" notu; Test'e 5. soru.

**gpt-oss turunda Q·Kᵀ sahnesi: transpoz + RoPE açıkça (#484, `harita/matris-animasyon.html` `oScoreT`)**: kullanıcı GPT-2 turundaki ③ Q·Kᵀ sahnesinde transpozu gördüğünü, gpt-oss turunda göremediği için anlamadığını söyledi ("gpt-oss turuna ekle, RoPE'da farklı olan ne"). gpt-oss'taki eski `gmScore` genel `gm()` fabrikasıydı: Kᵀ'yi rastgele kare bir "ağırlık" ızgarası gibi çiziyor, sütunlarda token etiketi yoktu. Yerine `oScoreT` (aynı durak `score`, durak sayısı 27 değişmedi): (1) RoPE'lu Q₁ ve K₁ (4×64, açı sütunu 0/θ/2θ/3θ; RoPE gerçekten uygulanıyor, θⱼ=10000^(−2j/64) örnek taban †), (2) **transpoz animasyonu**: K'nın her satırı SIRAYLA Kᵀ'nin bir sütununa dönüyor (önce aynı anda deneyince köşegende yığılıp okunmuyordu), (3) s3 gibi 16 hücre tek tek, sarı çubukla 64 çarpımın ilerleyişi, canlı "Q'nun «+» satırı · Kᵀ'nin «5» sütunu" hesabı, (4) sonda aynı K₁ᵀ ile Q1…Q8'in 8 ayrı 4×4 tablosu (GQA). Sahne metni GPT-2 ③ ile farkları sayıyor: RoPE (GPT-2'de konum en başta wpe ile x'e eklenmişti), K'nın 8 sorgu kafasınca paylaşılması, 4 token'da kayan pencerenin fark yaratmaması. **Ders**: genel bir "matris çarpımı" fabrikası (gm) her işlem için uygun değil — transpoz gibi kavramın kendisinin anlatıldığı yerde özel sahne yaz; iki tur arasında aynı işlemin görseli tutarlı olmalı.

**gpt-oss turu RoPE sahnesi: satır/sütun etiketleri + açı hesabı (#485, `oRope`)**: kullanıcı ekran görüntüsüyle "tabloda satır ve sütunları neden belirtmedin, Q önce K'ya yakınken sonra uzaklaştı, en sonunda nasıl oldu" dedi. Tablo artık "satır = soran (Q «7/+/5/=» konum 0–3), sütun = bakılan (K …)", üst üçgen "maske" yazılı, sarı köşegen = aynı uzaklık, beyaz çerçeve = soldaki çizimdeki çift (Q «konum m» · K «7» konum 0). Çizim: Q'nun dönmeden önceki yönü kesik çizgi, Q ile K arası sarı yay, altında canlı hesap "aradaki açı = 37,7° + m·34,4°", "skor = 0,78 · cos(açı)", "açı < 90° → artı / > 90° → eksi". **Ders**: bir tabloda satır/sütunun ne olduğunu (hangi token, hangi konum) her zaman etiketle; bir dönme/açı çiziminde açının değerini ve skora etkisini sayıyla yaz.

**gpt-oss turuna konuşmadaki RoPE sorularından 3 sahne (#486, `harita/matris-animasyon.html`)**: kullanıcı RoPE'u soru-cevapla kavrarken (sayılar nereden, açı → skor, "yalnız mesafe mi", "uzaktakine bakması gerekirse", "RoPE dikkat bilgisi de mi veriyor") "konuşmalardaki eksikleri sahnelere taşı, görsel anlatımla destekle" dedi. RoPE durağının ardına: **6b `oRopeCases`** (Q «5» · K «7» için 3 senaryo: zıt 180° / dik 90° / üst üste 10° → skor çubuğu → «5» satırında softmax payı %2/…/%86 + "anlamı"; not: tek çift/tek kafa, karar göreli), **6c `oRopeSpeed`** (32 çiftten 4 ibre: adım başı 57,3°/5,7°/0,57°/0,0076°, d=0…100; hızlı ibre yakın mesafeyi ayırt eder ama ~6 adımda tur atar, yavaş ibre mesafeye kör → içerik), **6d `oRopeMix`** (A: içerik baskın — «=» uzaktaki rakamları seçer, «+» zıt → %0; B: Q 103° geride başlarsa 3 adım dönüp «7»ye hizalanır → en uzaktaki token kazanır; altta "RoPE = mesafe, içerik = W_Q/W_K, DİKKAT = ikisi"). RMSNorm sahnesine "şekil değişmez 4×2880, satırlar karışmaz, γ ortak" satırı. Tur 27 → 30 durak (`drawRoute` 28+ durakta satır yüksekliği 36), mimari-3b A4 seçeneği "30 adım", index metni güncellendi; uzun çip etiketleri kısaltıldı. **Ders**: kullanıcının sohbette takıldığı her soru (ör. "−0,61 nereden çıktı", "yalnız mesafe mi") sahnede bir görsel karşılık bulmalı; oyuncak örneklerde "bu sayılar örnek, şunu izole ediyor" açıkça yazılmalı.

**gpt-oss turu: «6 · RoPE'a giriş: iki sayı = bir ok» sahnesi (#487, `oRopeArrow`)**: kullanıcı RoPE'u ("64 sayı 32 çift olarak döndürülür") anlamayınca sohbette verilen ok örneğini "RoPE sahnesine ekle" dedi. Mevcut RoPE sahnesinden (artık `6a`) ÖNCE yeni durak `rope0`: ① «=»'nın Q satırı 64 hücre → 32 çift, ilk çift (1,0) = sağa bakan ok; ② dört token'da aynı ok konum × 57,3° (θ=1 rad, örnek) döner, (x;y) ve uzunluk=1 canlı; ③ K de döner, skor = cos(aradaki açı): «=»·«5» 1 adım 57,3° → 0,54, «=»·«7» 3 adım 171,9° → −0,99 (tüm token okları aynı seçildi: yalnız konumun etkisi); ④ 64 sayı = 32 ok, farklı hızlar (→ 6c). Tur 30 → 31 durak (index, mimari-3b A4 seçeneği güncellendi). Not: sohbette «=» için (−0,99 ; 0,16) demiştim, 171,9° ile doğrusu (−0,99 ; 0,14) — sahne doğru sayıyı gösterir.

**🌀 RoPE turu (#488, `harita/matris-animasyon.html`, `ROPE` IIFE + `tourR`)**: kullanıcı RoPE'u soru-cevapla adım adım kurduktan sonra "RoPE ayrı bir animasyonu hak ediyor; önceki adım, RoPE ve sonraki adımları içersin, daha iyi anlat ve görselleştir" dedi. gpt-oss 3B mimarisiyle (`mkTour({arch:'gptoss'})`, COLS q/rope/score/mask/av sütunları) 13 duraklı ayrı tur: R1 Q,K nereden geldi (x·W_Q → 64 dilim, x·W_K → 8 grup, Q kafa 1 + K grup 1) → R2 bir satır 64 sayı → 32 çift → 32 ok → R3 ok yönü = içerik (W_Q,W_K; yavaş çiftlerde «=» ile rakamlar hizalı, «+» zıt) → R4 konum kadar döndür (1. çift, döndürme formülü canlı sayılarla, uzunluk aynı, token'lar karşılaştırılmıyor) → R5 32 hız (θⱼ log çubuk grafiği + «=»'nın 32 oku) → R6 K döner, V dönmez → R7 Q·Kᵀ = 32 çiftin katkı çubukları («=»·«7» ve «=»·«+») → R8 mutlak konum sadeleşir ((3,0)/(13,10)/(103,100) aynı skor) → R9 uzaktaki rakam: içerik kafası (yavaş çiftler, düz eğri) ↔ mesafe kafası (hızlı çiftler, d≈1 tepesi), d=0…200 → R10 4×4 skor → ÷8 → maske → R11 softmax (÷8'li %47/%1/%47/%5, ÷8'siz) → R12 ×V (sütun sütun ağırlıklı ortalama) → R13 eğitim okları nasıl hizalar (oyuncak, tek yavaş çift). Q/K/V sayıları ÖRNEK: tohumlu, «rakam arayan» kafa gibi elle tasarlandı (sayfada yazıyor); RoPE formülü gerçek (10000 tabanı, gpt-oss'un taban/YaRN ayarı †). Sekme grubu "🌀 RoPE turu", adres `#rope` (önce kontrol edilir; `#ossturu` artık `SC.length-2`), `__matAnim.tourR/ROPE`; index'te "🌀 RoPE turunu aç →" düğmesi. **Ders**: sohbette adım adım kurulan bir kavramın animasyonu konuşmanın SIRASINI izlemeli (önce bir satır → çift → ok → içerik → konum → hız → karşılaştırma) ve kullanıcının takıldığı her soru ("oklar yalnız konum mu?", "uzaktaki rakam ayrılmaz mı?", "hızlı/yavaş neye göre?") ayrı bir durak olmalı.

**RoPE 6a sahnesi: çizim sarı köşegeni tek tek geziyor (#489, `oRope`)**: kullanıcı ekran görüntüsüyle "ibre 7 ve 7'yi gösteriyor ama tabloda 4 sayı işaretli" dedi — çizim tek çifti (Q «7»·K «7»), sarı köşegen ise aynı uzaklıktaki TÜM çiftleri gösteriyordu ve K hep «7»'de sabitti. Artık her uzaklık aşamasında çizim köşegendeki çiftleri sırayla gezer (Q konum m, K konum n=m−d; iki ok da kendi konumu kadar döner, kesik çizgiler dönmeden önceki yönler), metin "Q m×34,4° / K n×34,4° döndü, aradaki açı = 37,7° + (m − n)·34,4°" der, beyaz çerçeve o çifti izler; "oyuncakta içerik okları aynı (köşegen eşitliğinin nedeni)" notu. Süre 18→48 sn (çift başına ≈1,7 sn). **Ders**: bir tabloda birden çok hücreyi vurgulayıp yanındaki çizimde yalnız birini göstermek "uyumsuzluk" gibi okunur — vurguladığın her hücrenin görsel karşılığı olmalı (sırayla gezmek yeterli).

**gpt-oss turu A·V sahnesi gerçek şekilde çizildi (#490, `gmAV`)**: kullanıcı ekran görüntüsüyle "4×64 diyor ama tablo öyle görünmüyor" dedi — genel `gm()` fabrikası A'yı (4×4) 8 sütunlu, V'yi (4×64) 8×8 kare ızgara olarak çiziyordu; A'daki sayılar yüzde de değildi (rastgele ±). `gmAV` artık ayrı sahne: A gerçek maskeli softmax (yüzdeler hücrede, üst üçgen "maske"), V 4 satır (token) × 64 sütun (8 kutuya sıkıştırılmış, kutu = 8 sütunun ortalaması, sütun aralıkları yazılı), a·V = A·V gerçekten hesaplanır; sarı imleç A satırı × V sütun kutusu, canlı satır "(57%)·V«7» + (43%)·V«+» = …". **Ders**: genel çarpım fabrikası (gm) sağ matrisi hep kare 'ağırlık' ızgarası çizer — sağ matris token satırlı (V, Kᵀ) ise satır sayısını ve etiketlerini gerçek göster; aynı tuzak #484'te Kᵀ'de de çıkmıştı.

**Matris animasyonuna «T0 · Transpoz» sahnesi (#491, `sTr` TEMEL içinde, ilk sırada)**: kullanıcı A·V'de yüzdelerin hangi V satırıyla eşleştiğini sorarken "bana bir transpoz animasyonu yap, daha küçük tablolarla" dedi. K (3×2, 7/5/= × d₁/d₂, T1–T7 ile aynı sayılar) satırları SIRAYLA sarı kutular hâlinde uçup Kᵀ'nin (2×3) sütunlarına yerleşir, canlı satır "K«5» (0,2) → Kᵀ'nin «5» sütunu"; sonra kural Kᵀ[i][j]=K[j][i], şekil 3×2→2×3 ve 2. evre "neden lazım": Q·K boyut uymaz ✗, Q·Kᵀ=3×3 ✓, Q«=»·Kᵀ«7» = 1·3+1·1 = 4 örneği. `#transpoz` (ve `#temel`) adresi bu sahneyi açar; index'te "🔁 Transpoz animasyonu →" düğmesi; sayfa metinleri T0–T7. **Ders**: sahne ortasındaki ok etiketi ("→ transpoz →") sağdaki matrisin satır etiketleriyle çakıştı — etiket ile hedef matris arasına boşluk bırak, ekran görüntüsünde kontrol et.

**gpt-oss turu MoE bölümü baştan kuruldu: zincirli, tek fikirli 12 sahne (#492, `MOE` IIFE, `harita/matris-animasyon.html`)**: kullanıcı MoE'yi soru-cevapla öğrenirken defalarca takıldı (2880 = uzman mı? 4×128 hücresinde ne var? her token 4 uzman mı, 16 mı, 512'lik havuz mu? uzmana puan mı girer kart mı? «Uzman #20'nin 3 tablosu» ne? uzmanın «cevabı» neye cevap? yüzde neyle çarpılır?) ve "anlamadığım noktaları baz alarak, sıralı adımlar, olabildiğince az parça, her sahne güzel kurgulansın" dedi. Eski 7 sahne (oRouterDot, gmRouter, top-4 o1, oMoeTokens, gmGate, gmDown, oMix) turdan çıkarıldı (o1 bağımsız 🟢 grupta duruyor, diğerlerinin tanımı silindi); yerine `MOE` modülü: **aynı «=» kartı** gerçek boyutlarla (kart 2880 †, 128 uzman, top-4) zincir hâlinde hesaplanır: x_yeni → RMSNorm x̂ → router puanları (x̂·W_r) → top-4 + softmax → seçilen uzmanda x̂·W_up = değer, x̂·W_gate = kapı → SiLU(kapı)×değer = ara → ara·W_down = not → 4 not → yüzde × not toplamı → residual. Sahneler: MoE 1 RMSNorm (kopya, asıl x BEKLER), 2 MoE nedir (eski oMoeWhy), 3 router: kart · profil = 1 puan, 4 puan tablosu 4×128 (satır = token, kolon = uzman), 5 her satırdan en iyi 4 → yüzde (yüzdeler BEKLER), 6 iki yol (puan → yüzde / KART → uzman: uzmana puan girmez), 7 uzman içinde değer ve kapı, 8 SiLU(kapı)×değer (karşılıklı, matris çarpımı yok), 9 ×W_down → not, 10 aynı kart 4 uzman → 4 not, 11 yüzde × not sütun sütun topla, 12 residual. Her vektör ilk 12 sayısı YAZILI hücrelerle (… 2880 sayı) gösterilir; bir sahnenin çıktısı bir sonrakinde aynı sayılarla görünür (doğrulandı: ara, not, karışım, residual birebir). Ağırlıklar 65536'lık tohumlu tablodan karma indeksle (hızlı; bir uzman ≈25 M çarpım, tembel önbellek), gpt-oss'un değil. Uzman numaraları tutarlı (#k = indeks+1; eski sahnelerde #19 ↔ #20 kayması vardı). Tur 31 → 34 durak (index, mimari-3b A4 seçeneği güncellendi), A4 snap 34 görüntü üretir. **Dersler**: (1) kullanıcının her yanlış anlaması bir sahne olmalı ("iki yol" sahnesi = "puan mı kart mı" karışıklığının cevabı); (2) sahneler arası sayıları zincirle — bağımsız rastgele sayılar "bu sayı nereden geldi?" sorusunu cevapsız bırakıyor; (3) canvas yazı tipinde ⏸ gibi emoji kare çıkıyor, metin kullan; (4) yerel değişken adı (`col`) global yardımcıyı (`col()`) gölgeleyip hata verdi.

**MoE sahnelerine tablo boyutu yazıldı (#493)**: kullanıcı W_O sahnesinden (4×2880) sonra "sonraki sahnede tablo kaç oluyor, bir yerde yazmıyor" dedi ve "4×2880'de 128 uzman vardı değil mi" diye sordu (hayır: 4×2880 = 4 token kartı; 128 uzman yalnız ×W_r sonrası 4×128'de kolon). MoE 1 (RMSNorm) sahnesine üst satır "x_yeni 4×2880 → RMSNorm → x̂ 4×2880, şekil değişmez" + sağ üstte mini 4×2880 ızgara («=» satırı vurgulu, "izlediğimiz satır 1×2880"); MoE 2 (MoE nedir) sahnesine "girdi 4×2880 → router 4×128 → her token 4 uzman → çıktı 4×2880" satırı. **Ders**: tek satırı izleyen sahnelerde tablonun tamamının şeklini de ekranda göster; şekil değişmeyen adımda "şekil değişmez" diye yaz.

**«MoE nedir?» sahnesi aynı zincire bağlandı (#494)**: `oMoeWhy`'nin sarı uzman kareleri eskiden bağımsız rastgele `moeTop`'tan geliyordu (sonraki sahnelerle tutmuyordu); artık `MOE.TOP` (zincirli router'ın gerçek top-4'ü) kullanılıyor, metin ve canlı satır token başına uzman numaralarını yazıyor («=» → #101, #82, #22, #100 = MoE 5 ile aynı). Kullanılmayan `moeSc/moeTop` silindi. `oMoeWhy` MOE'den önce tanımlı ama `MOE.TOP` yalnız draw/live içinde (çalışma anında) okunduğu için sorun yok.

**MoE 3 / MoE 4 ilişkisi açıkça yazıldı (#495)**: kullanıcı iki sahneyi sırayla görüp "önce router'ın çarpılmış hâlini gösteriyor, sonra W_r ile çarpıyor gibi geldi" dedi — MoE 3 (tek hücre) ile MoE 4 (tablo) aynı çarpımın yakın/uzak görünümüydü ama başlıklar bunu söylemiyordu; MoE 4'ün başlığı "4×2880 · W_r = 4×128" ikinci bir çarpma gibi okunuyordu. Şimdi MoE 3 başlığı "Router çarpımı 4×2880 · W_r = 4×128 → önce TEK hücre", MoE 4 "Aynı hesap 512 hücre için → 4×128 sonuç tablosu (yeni çarpım yok)", ve tabloda [«=», #1] hücresi yeşil çerçeveli + "−2,07 ← bir önceki sahnede hesapladık". **Ders**: yakın çekimden (tek hücre) genel görünüme (tablo) geçen ardışık sahnelerde ikisinin aynı işlem olduğunu başlıkta söyle ve tabloda yakın çekimdeki hücreyi işaretle; sonuç tablosunun başlığına formül yazmak "yeni çarpım" gibi okunur.

**3B mimari: "📖 Mimariyi anlat" (#496, `harita/mimari-3b.html`)**: kullanıcı GPT-2/gpt-oss'u haftalarca soru-cevapla öğrenirken takıldığı noktaların hepsine yönelik, "çok ayrıntıya girmeden ama üstünkörü de geçmeden" bir mimari anlatımı istedi. Panelin üst satırına `#bs` düğmesi → `#story` paneli (sürüklenebilir, PageUp/PageDown, Esc): gpt-oss için **17 bölüm** (`STORY`; Giriş/Attention/MoE/36 blok/Çıkış bölüm çipleri tıklanır), her bölüm: **ne oluyor** (düz dil), **📐 tablo şekli** (giriş → çıkış), **⚠️ Sık karışan** (✗ yanlış sanılan / ✓ doğrusu — sohbetteki gerçek karışıklıklar: 2880 = kart uzunluğu ≠ uzman; Q,K,V çıktı / W ağırlık; kafa = üç tablonun dilimi; RoPE açısı = içerik yönü + konum·θ, V dönmez; Q·Kᵀ'de taşıma yok, taşıma yalnız A·V'de; A·V hücresi = 4 çarpımın toplamı; W_O kafaları karıştırır token'ları değil; residual = toplama; uzmana puan değil kart girer; her uzmanın kendi 3 tablosu; 36 blok ayrı ağırlık; tek parça üretilir) ve ilgili yerde animasyon bağlantısı (`#rope`, `#transpoz`, `#ossturu`). İlgili 3B parçalar `tourOn/tourParts` mekanizmasıyla sarı halo + kamera kadrajı alır (yeni kamera kodu yok; `storyOn` bayrağı mimari düğmesi/`setPrompt`'ta `applyTour` yerine `applyStory` çağırır). Anlatım açılınca yalnız gpt-oss gösterilir, kapanınca önceki mimari seçimi geri gelir. Yan düzeltme: mobilde `#bar` ekranın üstünden taşıyordu (üst satırlar tıklanamıyordu) → `max-height:58vh; overflow:auto`. **Ders**: uzun bir öğrenme sohbetinin sonunda en değerli içerik, kullanıcının yanlış anladığı her noktanın "✗ sanılan / ✓ doğrusu" çiftidir — mimari anlatımını bu çiftler etrafında kur.

**3B mimari: parçaya tıklayınca görüntü merkeze kaymıyor (#497)**: kullanıcı GPT-2'nin sağ ucuna (logits) kaydırıp tıklayınca kameranın mimarinin ortasına döndüğünü söyledi ("tıkladığım yerde kalmıyor"). Kök neden: `select(p)` her seçimde `panOff.set(0,0,0)` yapıyordu; "Tıklayınca zoom: kapalı" iken de kaydırma sıfırlanıyordu. Satır kaldırıldı: zoom kapalıyken kamera yerinde kalır, açıkken `focusV` zaten parçaya gider, seçim bırakılınca kullanıcının kaydırdığı yere döner. **Ders**: "kamera oynamasın" seçeneği eklerken kamerayı etkileyen HER yan etkiyi (kaydırma sıfırlama dahil) o seçeneğe bağla.

**MoE 6 «iki yol» sahnesine tablo boyutları (#498)**: kullanıcı "kart kaça kaçlık tabloyla çarpılıyor da 128 çıkıyor, yazmıyor" dedi. Sahnede Router kutusunun altına "1×2880 · W_r (2880×128 †) = 1×128 puan", top-4 altına "1×128 → 4 uzman + 4 yüzde", uzman tablolarının altına "2880×2880 †" ve "giren 1×2880 kart → çıkan 1×2880 not"; canlı satır ve açıklama da şekilleri yazıyor (4 token birlikte 4×2880 · 2880×128 = 4×128). **Ders**: bir "akış" sahnesinde her ok/kutuya giriş ve çıkış şeklini yaz; şekil önceki sahnede yazıyor diye bu sahnede atlanmaz.

**Seq2Seq: 2 katmanlı LSTM + ayrı gömme tabloları, sayfa sadeleşti (#499)**: kullanıcı StatQuest'in seq2seq videosunu (transkript + ekran görüntüleri) izleyip "videodaki gibi 2 katman ve ayrı gömme tablolarını siteye ekle, biraz daha kısa ve öz tutalım" dedi. Toplama modeli (7+5 → 12) yeniden eğitildi: **2 katman × H=24, D=8; encoder sözlüğü 11 (0-9, +), decoder sözlüğü 12 (0-9, `<s>`=10, `<e>`=11), ayrı `embE`/`embD`**, ağırlık anahtarları `We1/We2/Wd1/Wd2/Wo` (`js/lesson-s2s-weights.js`, ~418 KB, `preds` kodu `o0*144+o1*12+o2`). Sonuç: sınav 10 sorusu epoch 150'de 9/10, 800'de 10/10 (4 tohumda 8–10/10; eski tek katmanlı sürüm 7/10). `lesson-s2s-add.js` yeniden yazıldı: `step()` iki katman (Katman 1'in h'si Katman 2'nin girdisi), bağlam = iki katmanın c,h'si (96 sayı), ortak `window.s2sArchSvg(r,S,id)` hem Giriş/Nedir'deki sembolik şemayı (`svg.s2s-arch`, eski statik SVG'lerin yerine) hem Simülasyon A animasyonunu çiziyor (video gibi: token → gömme (enc turuncu / dec mavi) → Katman 1 → Katman 2 → decoder'da tam bağlı + softmax → çıktı). **Kaldırılan**: "B) Nöron/katman görünümü" (yeni animasyon aynı şeyi gösteriyor); bölüm harfleri A Animasyon, B Sınav, C Hücrenin içi (katman seçici `data-lay`), D Ağırlıklar (7 matris), E Bahdanau. `lesson-s2s-extra.js`/`-ornek.js` yeni sözlük ve 96'lık pakete uyarlandı. Örnek 1'deki Python kodu çalıştırıldı ve ağırlık dosyasını **birebir** üretiyor; JS = Python 400/400 (`__s2sParity()` boş), `__s2sInsideCheck()` ≈1e-15. **Ders**: HTML'de `data-L` özniteliği JS'te `dataset.l` olur (büyük harf küçülür) — `dataset.L` undefined döndü, katman düğmesi sessizce bozuldu; data-* adlarını küçük harfle yaz.

**Seq2Seq 3B mimari (#500, `harita/s2s-3b.html`)**: kullanıcı A animasyonunda "sadece c ve h hatlarını görüyorum, mimari gözümde canlanmadı, 3B ekle" dedi. `rnn-3b.html` motoruyla bağımsız three.js sayfası; `../js/lesson-s2s-weights.js`'teki GERÇEK eğitilmiş ağırlıklarla aynı 2 katmanlı hesap (lesson-s2s-add.js `run` kopyası; 7+5 → 1,2,<e> doğrulandı). Sütun = zaman (3 encoder, 🍾 bağlam, 3 decoder), satır = one-hot (2×6) → gömme (2×4; embE turuncu / embD camgöbeği) → Katman 1 → Katman 2 (h önde mavi kenar, c arkada-yukarıda sarı kenar; 24 = 4×6) → decoder'da puan (Wo) → softmax → çıktı token'ı; yatay sarı/mavi tüpler c/h zinciri, turuncu eğri çıktı → sonraki girdi; altta ağırlık bankası (embE, We1, We2, embD, Wd1, Wd2, Wo; büyükler yazısız ısı haritası) kesik mor bağlarla. Adım 0–7 2D animasyonla AYNI anlam (s ≤ adım parlak, geri kalanı soluk, kamera takip). Simülasyon A'da `#sa3dfr` iframe (`?embed=1&a&b&ck&step`): `all()` → `sync3d()` postMessage `{type:'s2s3d'}`, iframe yüklenince `s2s3dReady` ile istenir; gömülü modda tekerlek yalnız Ctrl ile yakınlaştırır (sayfa kaydırması bozulmasın), +/−/⟲/⛶ düğmeleri. Transformer Haritası → Mimariler "2b" girişi. **Ders**: iframe'deki `&v=` damgası `?v=` bump regex'ine yakalanmaz — lesson-s2s-add.js'teki iframe src damgasını ve s2s-3b.html'deki weights `?v=`'sini elle güncelle.

**Seq2Seq 3B: hücreler LSTM dersindeki şemayla (#501)**: kullanıcı #500'ün c/h ısı plakalarına bakıp "bu hiç bizim LSTM mimarisine benzemiyor" dedi. Her (adım × katman) hücresi artık `window.lstmCellSvg` (js/lesson-lstm-cell.js, LSTM dersi ve Seq2Seq C'deki aynı çizici) ile çizilen SVG'nin 3B kartı: SVG → data-URI `Image` → canvas → `CanvasTexture` (`svgTex`), `PlaneGeometry` kart (760×390 → ölçek K=0.0062). Kartta seçilen nöronun gerçek f/i/c̃/o/c/h ve W·x/U·h/b/z değerleri (`cellV`, s2s-inside ile aynı alanlar); sağ üstte "Şemadaki sayılar: nöron k/24" seçici (varsayılan: bağlam h²'de en büyük |h|). Kartlar arası bağlar şemanın kapılarına oturur (`PT(X,Y,sx,sy)`: svg koordinatı → dünya): yeşil c hattı üstte (y=100), kırmızı h hattı altta (y=290), Katman 1'in üstten çıkan h'si (690,40) dik açılı tüple Katman 2'nin x girdisine (150,360), gömme x girdisine; bağlam sütununda 4 küçük 4×6 plaka hatların üstünde. Kart tıklanınca nöron hesabı + 24'lük h ve c. **Ders**: kullanıcı bir derste bir şemayı öğrendiyse (LSTM hücresi), aynı yapıyı başka yerde gösterirken o şemanın görsel dilini kullan — "aynı sayılar, farklı çizim" kavrayışı bozuyor; çiziciyi yeniden kullanmak için SVG'yi dokuya çevirmek yeterli.

**Seq2Seq 3B ⛶ Tam sayfa eski sürümü açıyordu (#502)**: `#sa3dfull` bağlantısı ve iframe içindeki ⛶ düğmesi `harita/s2s-3b.html?a=…` adresine `v` damgası OLMADAN gidiyordu → tarayıcı önbellekteki #500 sürümünü (eski ısı plakaları) açtı. İkisine de `&v=` eklendi (add.js'te sabit damga, iframe'de kendi `v` parametresi). **Ders**: JS ile kurulan HER harita bağlantısına (sadece index.html'deki statik `href`'lere değil) sürüm damgası koy; bump sırasında `&v=` damgalarını da güncelle.

**Seq2Seq: 🎬 Animasyonlu tur — 3B + matris çarpımları (#503, `js/lesson-s2s-anim.js`)**: kullanıcı matris-animasyon sayfasının GPT-2 turunu (solda 3B mimari zoom, sağda matris çarpımı animasyonu) gösterip "bu animasyondan Seq2Seq dersinde yap, simülasyonun altına ya da butonla entegre, dizayna sen karar ver" dedi. Karar: Simülasyon A'daki 3B bloğa `#sa3dtour` düğmesi; basınca `#sa3d.tour` → `.s3-grid` iki sütun (solda mevcut 3B iframe, sağda `#s2sTour` canvas paneli; ≤1100px alt alta). 12 durak, GERÇEK eğitilmiş ağırlıklarla (soru/epoch Simülasyon A ile ortak, `__s2sAnimSync` her `all()`'da yeniden hesaplar): 1 one-hot·embE = satır seç, 2 Katman 1 `z = We1·[x;h₋₁]+b` (96 satır = 4 kapı × 24, satır satır tarama + canlı nokta çarpım satırı), 3 z → 4 kapı σ/tanh, 4 c = f⊙c₋₁+i⊙c̃, h = o⊙tanh(c) (sütun tarama), 5 Katman 2 (We2, girdi h¹), 6 t=2/t=3 aynı tablolar, 7 🍾 bağlam 96 sayı kopyası, 8 <s>·embD, 9 Decoder Katman 1 (Wd1, h₋₁ = bağlam), 10 tam bağlı Wo·h²+bo, 11 softmax + seçim, 12 üretim döngüsü + cevap. İzlenen nöron = bağlam h²'de en büyük |h| (3B ile aynı). Her durak `__s2sTourState()` → `sync3d` postMessage'a `focus:[parça id'leri]` + `step` ekler; `s2s-3b.html` `focusIds()` kamerayı o parçalara uçurur, kenarlarını sarı yapar, etiketlerini gösterir ve kendi `#msg` kutusunu gizler. Kontroller: ⏮/▶/⏭/↺, hız, ilerleme kaydırıcısı, durak çipleri. Doğrulama: 12 durak, 1600 ve 375 px, NaN/undefined yok, sayfa hatası 0. **Ders**: canvas'ta sağa yazılan açıklama satırları sütunlar genişleyince taşar — notları matrisin altına koy, ekran görüntüsüyle bak.

**Seq2Seq turu: her durağa "🗣️ Sözel anlatım" + "📦 Elde ettik" (#504, `js/lesson-s2s-anim.js` `SOZ`)**: kullanıcı turun 3. durağını sorup sohbetteki adım adım sözel anlatımı ("rakamı tabloya yerleştirmedik, satırını okuduk; x 8 + h₋₁ 24 = 32; We1'in 96 satırı = 4 kapı × 24; z dört parçaya bölünür, σ/tanh; nöron 24: f=0,84…; c = f·c₋₁+i·c̃") "her kısma ekle, animasyonun o kısımları eksik" dedi. 12 durağın hepsine canlı sayılı iki kutu: sarı `.st-soz` (ne oluyor, neden, izlenen nöronun sayılarıyla) ve yeşil `.st-elde` (bu adımın çıktısı ve nereye gittiği); eski tek satırlık `txt` kaldırıldı. Ortak `cellTxt(L,first)` c/h hesabını sözelleştirir (ilk adımda "c₋₁=0, unutulacak şey yok"; decoder'da hafıza bağlamdan). Yüzdeler Türkçe ek uyumu bozulmasın diye "tutulan pay %84" biçiminde yazıldı (`%84'ini` gibi ekler sayıya göre değişir). **Ders**: canlı sayıya Türkçe ek bağlama — sayı değişince ek yanlışlaşır; ekten kaçınan kalıp kullan.

## ŞABLON KURALI (yeni): basitten karmaşığa + tekrar yok + LSTM sonrası canlı simülasyon (#505, Seq2Seq'te uygulandı)

Kullanıcı Seq2Seq sayfasını "en baştan çok kalabalık, aynı mimari üç yerde tekrar ediyor" diye buldu ve şablonu güncelledi: **(1) Giriş'te en basit, güzel bir temsil** (StatQuest/Josh tarzı kara kutu: girdi → ENCODER → 🍾 bağlam → DECODER → çıktı); **(2) Nedir'de adım adım karmaşığa** (Adım 1 tek katman zamanda açılmış, Adım 2 gerçek ağ: 2 katman + ayrı gömme — bu ayrıntılı çizim sayfada YALNIZ BİR KEZ, Adım 3 darboğaz); **(3) tekrarlar silinir/birleştirilir** (aynı mimari çizimi iki yerde olmaz); **(4) LSTM dersinden sonraki derslerde Simülasyon = canlı 3B + animasyonlu tur** (Seq2Seq'te 2D `#sa_svg` animasyonu kaldırıldı, soru/model/İleri ▶ denetimleri doğrudan 3B'yi ve turu sürüyor). Ana akışa ait olmayan ayrı konu (Bahdanau hizalama, çeviri örneği) ➕ Ekstra'ya taşındı. RNN/LSTM'e de ileride aynı kural uygulanabilir (henüz istenmedi). Seq2Seq'te ayrıca: Adım 3'teki "I love cats" şeridi (Adım 1'in tekrarı) silindi, Dürüst not'taki eski "A'daki şeritler" cümlesi düzeltildi. **Ders**: yeni ders/bölüm eklerken önce sayfada aynı şeklin başka yerde olup olmadığını say (`svg.s2s-arch` gibi sınıflarla) — her bölüm bir öncekinin üstüne yeni bir katman eklemeli, aynısını tekrar çizmemeli.

**Seq2Seq Simülasyon: "D) 🧬 Desen karşılaştırma" (#506, `js/lesson-s2s-desen.js`, `#s2sDesen`)**: kullanıcı C bölümündeki renk şeritlerinin ne anlattığını sorunca "asıl bilgi desende" cevabını verdim; "bunu bir yerde gösteriyor muyuz" → hayır (C tek hücre gösteriyor, D/Ağırlıklar ağırlık gösteriyor, aktivasyon değil) → "yap". Yeni kapalı sahne D (Ağırlıklar artık **E**; A–E haritası güncel): 100 toplama sorusunun bağlam h²'si (encoder Katman 2'nin son h'si, 24 sayı) cevaba göre sıralı ısı haritası (`#sd_cv`, satıra tıkla → A/B seçimi), "ortak kısmı çıkar" (100 sorunun ortalaması çıkarılır — çıkarılmazsa her şey ≈0,9 benzer görünüyor), iki sorunun şeridi + cosine, hazır çiftler (7+5↔5+7 / 3+9 / 6+5 / 2+3), epoch 0/30/150/800. Ölçüm (node ile, sayfada canlı): merkezlenmiş, aynı cevaplı ort. benzerlik −0,04 → 0,51 → 0,93 → 0,95, farklı cevaplı ≈ −0,06; en yakın komşu aynı cevaplı 2 → 14 → 69 → 75/100 (epoch 800'de kalanların 22'si ±1, 3'ü ±2; 0+0 ve 9+9'un aynı cevaplı eşi yok). 7+5↔3+9 = 0,89, ↔2+3 = −0,90. A bölümünde soru değişince A satırı onu izler (`__s2sDesenSync`). **Ders**: "X bilgi taşır" iddiasını sayfada yalnız söylemek yetmez — ölçülebilir bir karşılaştırmayla (gruplu ısı haritası + benzerlik sayısı + eğitim öncesi/sonrası) kanıtla; ağırlık (kalıcı) ile aktivasyon (soruya özgü) farkını kullanıcıya ayrı ayrı göster.

**Seq2Seq: B) 10×10 sınav da kapalı gelir (#507)**: kullanıcı "B kapalı gelmiyor mu" diye sordu (B ve Dürüst not her zaman açıktı, yalnız C/D/E kapalıydı) → "yapalım". `#s2sSecC` artık `.pts` + `.sahne-head closed`/`.sahne-body closed` (JS `lesson-s2s-add.js` içinde üretiliyor). **Ders**: `lesson-linreg.js` `.sahne-head` dinleyicilerini yükleme anında bağlar, JS'in sonradan ürettiği başlıkları görmez — add.js kendi tıklama dinleyicisini bağlıyor; A–E haritasındaki bağlantı (`data-goto`) kapalı başlığı açıp kaydırıyor (doğrulandı).

**3B mimari: encoder-decoder (T5-base) eklendi (#508, `harita/mimari-3b.html`)**: kullanıcı "encoder-decoder çıkarılmasaydı bizim incelediğimiz mimariler nasıl görünürdü, karşılaştırmalı görelim" dedi, sonra "Seq2Seq'i daha kalabalık yapmayalım, 3B mimari sayfasına ekleyelim". 6. mimari `encdec()` (`key:'ed'`, boyutlar GPT-2 small ile aynı seçildi: 768, 12 kafa, 12+12 blok — karşılaştırma kolay olsun diye): **iki satır** (`split:17`, yeni `rowsep:10`; `layoutArch` artık `A.rowsep||ROWSEP`, `A.hh` split'li ama `two` olmayan mimari için `6.5+rowsep`): üst satır ENCODER (tok → paylaşımlı Emb → x_enc → norm → Q,K,V → göreli konum yanlılığı + **maskesiz** 4×4 skor/yüzde kartları → a·V → W_O → ⊕ → FFN ReLU † → ⊕ → 🧠 bellek), alt satır DECODER (dtok «<s> 1 2» örnek → x_dec → **maskeli** 3×3 self → ⊕ → **çapraz dikkat** (cW_Q decoder'dan, cW_K/cW_V bellekten; 3×4 dikdörtgen maskesiz kartlar) → ⊕ → FFN → ⊕ → son norm/çıkış). Yeni mekanizmalar: `A.cut` (otomatik ardışık sütun bağlarından istenmeyenleri siler: bellek→dtok, dln2→cWk/cWv, çapraz W'lerin çapraz bağları), `A.mem` (bellekten cWk/cWv'ye turuncu kesikli Bezier eğrisi `memLine` + etiket `memLb`), `gridCard(i,R,C,…,mask,prob)` (kare olmayan / maskesiz kafa kartları; `multi.card:'grid'`). Tablolar: `GRPS/CARRY/FAQ/EQ.ed`, `CMPTXT` tüm anahtarlara `ed` + 3 yeni anahtar (`mem`, `dtok`, `cross`; decoder-only mimarilerde "yok: aynı self-attention'ın cevap satırları × soru sütunları köşesi" metni), `facts`, `TOUR` 11 adım + `SHP` (adım 1/5/6), `ACOL.ed`. "🔬 Kafanın içine gir" `ed`'de gizli (HC yok). † hafızadan: sözlük ≈32.128, ReLU, ortalamasız norm, göreli konum yanlılığı, paylaşımlı Emb, 512 bağlam, ≈220M. Doğrulama: CMPTXT/CARRY/TOUR eksik 0, gezi 11 adımda undefined/NaN yok, sayfa hatası 0, 375px taşma yok. **Ders**: iki satırlı yerleşimde satır aralığı (ROWSEP) Minik GPT'nin küçük parçalarına göre ayarlıydı; yüksek multi kartlı satırlar üst üste bindi — mimari başına `rowsep` ver ve ekran görüntüsüyle bak.

**Self-Attention sayfası yeniden tasarlandı (#509)**: kullanıcı "🧱 Mimari: veri akışı ve boyutlar çok uzun ve gereksiz, ısı haritası gereksiz büyük ve tam anlamı yok, Bütün Resim'i kaldırabiliriz, sayfayı tekrar dizayn edelim" dedi (aynı oturumda T5 / encoder-decoder konuşmasında maskeli↔maskesiz okuma uzun uzun konuşulmuştu, derste "maske" hiç geçmiyordu). Değişenler: (1) **Nedir**: `#atFlow` (X→Q,K,V→S→A→Z kart akışı, `lesson-att-extra.js`'teki bloğuyla) silindi; yerine **🎭 Maske: sağdakini görmek ya da görmemek** (üst üçgen −∞, «yüz kişi» maskesiz/maskeli iki tablo, anlamın maskelide sondaki karta toplanması, **tek geçişte N soru** + KV önbelleği, BERT/GPT/T5 kim hangisini kullanıyor); "Q=K=V oyuncak" tipi düzeltildi. (2) **Simülasyon**: büyük SVG ısı haritası (`app.js` IIFE silindi) yerine `js/lesson-att-sim.js` **🔬 Dikkat laboratuvarı** (`#attSim`): cümle / maske (maskesiz=encoder, maskeli=GPT) / W (birim, örnek) / ÷√d; kompakt 4×4 tablo (satıra tıkla), seçili kelimenin yeni kartı 4 adımda (q, skorlar, softmax, Σa·v) canlı sayılarla, altta "maskeli ↔ maskesiz: hangi kartlar değişiyor?" tablosu (son kelime hep aynı); bir satırlık şekil şeridi eski mimari akışının yerini tuttu; matris animasyonu ve 3B mimariye bağlantı. Maskesiz değerler eski ısı haritasıyla aynı (%34/23/9/34). (3) **Bütün Resim aşaması kaldırıldı** (`js/lesson-att-big.js` silindi); aşamalar 1-4, 5 Simülasyon, Ekstra, 6 Örnek Çalışmalar, 7 Test. Test: Bütün Resim'e bağlı 8. soru yerine 2 maske sorusu (10 soru). Multi-Head girişindeki "ısı haritası" atfı "dikkat tablosu" oldu. **Ders**: bir kavram sohbette uzun uzun tartışılıp anlaşıldıysa (burada maske), ilgili dersin içinde olup olmadığını kontrol et — en çok takılınan konu derste hiç yoktu; "gereksiz uzun" bulunan bölümü silerken taşıdığı tek gerçek bilgiyi (şekiller) tek satırlık bir şeride indirgemek yeterli oldu.

**Self-Attention: "🏛️ Makaledeki model" (#510, `js/lesson-att-extra.js` `#atSdpa`)**: kullanıcı "makaledeki modeli eklesen daha iyi olmaz mı, bu derste hiç model görselliği yok" dedi (tam Transformer çizimi `#atBig` Ekstra'da kapalı duruyordu, Scaled Dot-Product bloğu hiç çizilmemişti). Nedir'e (adım adım ile 🎭 Maske arasına) yeni bölüm: **1) Blok** — makalenin 2. şeklinin kendi çizimimiz (Q, K, V → MatMul Q·Kᵀ → Scale ÷√dₖ → Mask (isteğe bağlı, kesikli) → SoftMax → MatMul ·V → çıktı Z), kutuya tıklayınca şekil + ne yaptığı + Simülasyon/Örnek bağlantısı, altında renkli formül (parçaları da tıklanır); **2) Tam model** — Ekstra'daki `#atBig` (encoder/decoder, self/maskeli/çapraz kutuları) buraya TAŞINDI (Ekstra'dan silindi, tekrar yok) + makale ölçüleri çipleri (N=6+6, d_model 512, h=8, d_k=64, FFN 2048, sinüs konum, post-LN, ≈65M) + 3B mimari (T5) bağlantısı. Ekstra başlığı "self mi çapraz mı, formül özeti" oldu. **Ders**: bir dersin konusu olan bloğun makaledeki şeması derste yoksa kullanıcı "model görselliği yok" der — kavram adım adım anlatılsa bile tanınan resmî şemanın kendi çizimimizle karşılığı ve tam modeldeki yeri Nedir'de olmalı; tam model çizimi zaten varsa yenisini çizme, taşı.

**Self-Attention sayfası "hap bilgi" düzenine indi (#511)**: kullanıcı "Nedir çok uzun, görselleştirmeleri Simülasyon'a koyuyoruz, hap bilgi tek ya da iki ekranda gözüksün" dedi. **4️⃣ Nedir — tek bakışta**: dört `.at-card` (`.at-hap` 2 sütun, ≤900px tek): 🔑 Q/K/V tablosu, ⚙️ dört adım + formül, 🎭 maske (maskesiz BERT / maskeli GPT / tek geçiş kazancı), 📌 akılda kalsın. Uzun adım adım anlatım, 🎭 Maske bölümü ve 🏛️ Makaledeki model Nedir'den çıktı. **5️⃣ Simülasyon** üç sekme (`#atTabs`, `.at-pane[data-p=lab|blk|full]`, sekme JS'i `lesson-att-sim.js` sonunda): 🔬 Dikkat laboratuvarı (`#attSim`), 🧱 Makaledeki blok (`#atSdpa`), 🏛️ Tam model (`#atBig` + makale çipleri). 1500px'te Nedir 442 px, Simülasyon 742 px (birer ekran). `#atSdpa` maske açıklaması Nedir kartına/laboratuvara yönlendirildi. **Ders**: "kısa olsun" isteğinde içeriği silmek yerine görsel/etkileşimli parçaları sekmeli tek panele topla, anlatımı kart başına 3-4 maddeye indir.

**Multi-Head da "hap bilgi" düzenine indi (#512)**: kullanıcı "multi-head sayfasını da aynı şekilde düzenle" dedi (#511 Self-Attention emsali). **4️⃣ Nedir — tek bakışta**: dört `.at-card` (🧩 neden tek kafa yetmez, ⚙️ böl·bak·birleştir + formül, 📍 Positional Encoding, 📌 akılda kalsın); `.at-*` CSS'i `#model-multihead` için kopyalandı. **5️⃣ Simülasyon** üç sekme (`#mhTabs`, `.at-pane[data-p=heads|blk|pos]`): 🔬 Üç kafa (`#mhSvg`), 🧱 Makaledeki blok (YENİ `js/lesson-mh-blk.js` `#mhBlk`: makalenin 2. şeklinin sağ yarısı — V,K,Q → Linear×h → Scaled Dot-Product×h → Concat → Linear W_O, gölge kutular = h kopya, kutuya tıklayınca açıklama + tıklanır formül; sekme JS'i de bu dosyada), 📍 Positional Encoding (`#posSvg` + `#posWork` yan yana `.mh-pos`, ısı haritası 440px ile sınırlı — sınırsızken 1500px'te 1600px boy oluyordu). Bütün Resim (6️⃣) dokunulmadı. 1500px'te Nedir 445 px, Simülasyon ≈670 px. **Ders**: `width:100%` ile ölçeklenen viewBox'lı SVG geniş ekranda çok uzar — sekmeye taşırken max-width ver ve paneli ölç.

**Transformer Bloğu: "🎬 Toplama turu: 7 + 5 → 12" (#513, `js/lesson-tf-tour.js`, `js/lesson-tf-weights.js`)**: kullanıcı StatQuest'in Transformer videosunun (Josh Starmer, "let's go → vamos") transkriptini paylaştı; önerim üzerine "toplama örneğiyle transformer turunu yap" dedi. Seq2Seq'teki LSTM'in görevinin AYNISI (iki rakam topla, aynı sözlük: encoder 0-9,+; decoder 0-9,<s>,<e>; cevap hep iki basamak + <e>; aynı 90 eğitim / 10 sınav bölünmesi) **minik bir encoder-decoder Transformer**le çözülür: D=8, FFN 16 (ReLU), 1 encoder + 1 decoder bloğu, tek kafa, post-LN (makaledeki Add & Norm), sin/cos konum, ayrı E_enc/E_dec, 1.700 ağırlık. **Çevrimdışı eğitildi**: numpy + `autograd` (pip ile kurulabildi; torch hâlâ yok), tam yığın Adam lr 0,01, 1500 epoch, tohum 1; kontrol noktaları epoch 0/30/100/300/1500 (sınav 0/0/1/6/7, eğitim 0/12/66/90/90). Üretici betik scratchpad'de (`tf/train.py`), repoda yok. Tarayıcı yalnız ileri hesap yapar; `window.__tfTourParity()` = 5 ckpt × 100 soru greedy çıktısı Python ile **500/500 birebir**. **Dürüst not sayfada**: tohum taraması (D=8, tohum 1–4) sınavda 7/9/4/8 (/10) verdi, D=16 ile 8/4/5/6 — tohum 1 önceden seçildi, en iyisi değil; LSTM aynı görevde 8–10/10; 90 soruluk oyuncakta Transformer'ın üstünlüğü görünmez. **Tur (17 adım)**: görev → gömme (one-hot = satır seç) → +konum → encoder self-attention (Q,K,V, skor, softmax; maskesiz) → Add & Norm → FFN + Add & Norm = bellek M (3×8) → decoder <s> gömme → her tur (3 tur): maskeli self-attention → ÇAPRAZ attention (Q decoder'dan, K/V bellekten; skor n×3, "sorunun hangi token'ına bakıyor") → FFN + Linear + Softmax (12 puan, seçilen token girdiye eklenir) → sonuç: 10×10 tahmin ızgarası (hücreye tıkla = o soru) + LSTM ↔ Transformer tablosu. Solda makale tarzı encoder/decoder şeması, çalışan parça sarı. Her adımda canlı sayılı 🗣️ sözel + 📦 elde kutusu (`.st-soz/.st-elde`, Seq2Seq turuyla aynı). Soru ve epoch seçilebilir; ◀/▶/Oynat/↺ + adım çipleri. **Yerleşim**: Transformer Bloğu 5️⃣ Simülasyon #511/#512 gibi üç sekme (`#tfTabs`: 🎬 toplama turu varsayılan / 🎚️ residual derinliği / 🧮 LayerNorm), sekme JS'i tur dosyasının sonunda; `lesson-s2s-weights.js` turdan önce yüklenir (karşılaştırma `S2S_CK`'yi okur). **Ders**: başkasının videosunu temel alan bir demo için videodaki sayıları kopyalamak yerine sitede zaten bilinen görevi (toplama) farklı mimariyle yeniden eğitmek iki dersi doğrudan karşılaştırılabilir yaptı; tohum taramasını önceden yap ve sonucu seçmeden yaz.

**🧸 Transformer oyuncağı 3B — «let's go» → «vamos» (#514, `harita/josh-3b.html`)**: kullanıcı StatQuest'in (Josh Starmer) Transformer videosunu ekran ekran soru-cevapla izledi (Q = x·W_Q, iki «Key» kutusu = aynı W_K'nin iki kelimeye uygulanması, softmax 1,0/0,0, V ile karışım, iki kelimenin attention çıktısının neden aynı 2,5/−2,1 çıktığı, residual 4,37/−1,01) ve "Josh'un basit sayılarla anlatımı çok güzel ama videoda yer sıkıntısı çekmiş, biz 3B'de mimarinin tamamını gösterelim" dedi. Bağımsız three.js sayfası (`rnn-3b.html` motoru): solda 2 encoder sütunu («let's», «go»), sağda 2 decoder sütunu («<EOS>» → «vamos» → «<EOS>»), her sütun aşağıdan yukarı one-hot → gömme + sin/cos konum → x → Q/K/V → skorlar → softmax → self-attention → residual (yeşil yay) → (encoder'da) çıktı + çapraz K/V, (decoder'da) maskeli self-attn → residual → çapraz Q → çapraz skor/softmax/değer → residual → tam bağlı katman (2→4) → softmax → seçilen token (sarı ok sonraki sütunun girdisi); en altta mor ağırlık bankası (E_enc, W_Q/W_K/W_V, çapraz W_K/W_V, E_dec, decoder W'ler, W_out+b) kesik çizgilerle kullanıldığı kutulara bağlı. Kutuya tıklayınca **hesabın kendisi sayılarla** (ör. q₁ = 1,87·1,10 + 1,09·−2,80 = −0,99) + 🟢/🟠 kaynak rozeti; 18 adımlık tur (videonun sırası), «let's go» / «to go» düğmeleri. **Sayıların kaynağı (dürüst)**: encoder TAMAMEN videodan (gömme let's 1,87/0,09, to −1,45/1,50, go −0,78/0,27; konum (0;1), (−0,9;0,4); W_Q [[1,1;0,6],[−2,8;2,4]], W_K [[−1,7;0,5],[−1,4;0,9]], W_V [[1,5;−1,0],[−0,3;−0,2]]; ÷√d yok) — çıktılar 4,35/−1,00, 0,80/−1,42 (video ara sonuçları yuvarladığı için 4,37/−1,01, 0,82/−1,43). Decoder ağırlıkları videoda GÖSTERİLMİYOR: encoder sabitken numpy+autograd ile iki cümleyle eğitildi (let's go → vamos <EOS>, to go → ir <EOS>), videodaki <EOS> gömmesi (2,70/−1,34) sabit, <EOS>'un self-attention çıktısı videodaki −2,8/−2,3'e (bulunan −2,81/−2,31) ve ilk çapraz dikkat videodaki %100 «let's»'e cezayla bağlandı, ağırlıklar 2 haneye yuvarlandı; sonuç vamos→<EOS> (%100, %99,2 çapraz «go»), to go → ir→<EOS>. Sayfada 🟠 rozetiyle işaretli. Transformer Haritası → Mimariler "2c" girişi + Transformer Bloğu toplama turu sekmesinde bağlantı. **Ders**: (1) JS dizesindeki `<EOS>` gibi token adlarını innerHTML'e yazarken kaçır (`&lt;EOS&gt;`) — etiket sanılıp «» boş göründü (Seq2Seq'teki `<s>` dersiyle aynı); (2) ağırlık tablolarını sütunların arkasına koymak önden bakışta üst üste bindiriyor — ayrı bir "banka" sırası (sahnenin altı) okunur; (3) videoda gösterilmeyen parametreleri uydurma — videodaki sabitlerle kısıtlı eğit ve kaynağını her kutuda rozetle belirt.

**3B sayfalarda klavyeyle gezinme (#515)**: kullanıcı "bizim 3B mimari sayfasındaki gibi ok tuşlarıyla uzayda hareket edilmiyor" dedi (josh-3b). `mimari-3b.html`'deki tuş dili (oklar = kaydır, A/D = döndür, W/S = yakınlaş, H/Home = sıfırla) + Q/E = eğ, `josh-3b.html`, `rnn-3b.html` ve `s2s-3b.html`'e aynı kod parçasıyla eklendi (`KEYS` kümesi + `keyMove()` her karenin başında; basılı tutunca sürekli hareket; tuşa basınca tur kamerası `tgtGoal/distGoal` iptal). Ok tuşlarını kullanan tur/adım kısayolları (josh, s2s) **PageUp/PageDown**'a taşındı; başlık yardım metinleri güncellendi. Doğrulama: tuşsuz sahne sabit, tuşla değişiyor (üç sayfa). **Ders**: aynı motorla yapılan kardeş sayfalara bir sayfadaki etkileşim kuralı eklenince hepsine birden uygula; ok tuşlarını hem kameraya hem adım geçişine bağlama.

**Transformer oyuncağı turu: öğretmen anlatımı (#516, `harita/josh-3b.html`)**: kullanıcı turda ekranın büyük kısmı boşken anlatımın birkaç cümle kaldığını, sohbette verdiğim açıklamaları (Q/K/V'nin sözel anlamı, K'ler ortak, skorların anlamı) her adımda görmek istediğini söyledi: "geometri sorusu çözer gibi: şekli çizdin, şimdi anlatıyorsun". Tur paneli artık sol tarafı boydan kaplar (`top:98px; bottom:60px; width:min(560px,40vw)`; mobilde altta 46vh), kamera `cam.setViewOffset` ile sağa kaydırılır (odak panelin altında kalmasın), açıklama kutusu (`#leg`) turda gizli. 18 adımın her biri 6 renkli bölüm: 🎯 bu adımda ne yapıyoruz, 👀 şekle bak (hangi kutu/ok/renk), ✏️ adım adım çözüm (canlı sayılarla tüm çarpımlar, nokta çarpımlar, softmax e-üzeri/bölme satırları, ağırlıklı karışım, residual toplamı; `mm/mvL/dt/smxL/mix` yardımcıları), 🗣️ ne anlama geliyor, ⚠️ dikkat/sık karışan (sohbetteki takılmalar: K'ler ortak, iki pembe Key kutusu = aynı W_K, skorun birimi yok, %0 ≠ tam sıfır, iki kelimenin aynı attention sonucu), ➡️ sonra. İki cümlede de (let's go / to go) her adım undefined/NaN içermeden doğrulandı. **Ders**: görsel bir tur, kullanıcının sohbette sorduğu her soruyu metinde cevaplamıyorsa yarımdır — "şekle bak" (görseldeki neye) ile "çözüm" (sayılar nereden) bölümlerini her adımda ayrı yaz.

**Transformer Haritası sayfası sadeleşti: oku / gez / izle (#517)**: kullanıcı "çin pazarına döndü, ne nerde belli değil, sürekli arıyorum; bu sayfa sözel anlatımlar, mimariler ve mimarilerin animasyonlu anlatımı olsun, grupla" dedi. `#model-harita` artık 3 renkli grup + tıklanır kart ızgarası (`.hr-tiles`/`.hr-tile`, karta tıklamak sayfayı açar; uzun "Neler var?" kutuları ve uzun açıklamalar silindi, her kart tek cümle + etiket): **🗣️ 1 Sözel anlatımlar — oku** (Minik GPT adım adım, eğitim günlüğü, GPT-2 adım adım, bir cümlenin yolculuğu), **🏛️ 2 Mimariler — gez** (3B mimari, Transformer oyuncağı, RNN 3B, Seq2Seq 3B, örnek mimariler), **🎬 3 Animasyonlu anlatım — izle** (GPT-2 turu, gpt-oss turu `#ossturu`, RoPE turu `#rope`, matris temelleri `#temel` — aynı `matris-animasyon.html`'in turları ayrı kart oldu); üstte "Nereden başlamalı?" satırı + RAM notu (3B/animasyon sayfaları ağır, sekmeyi kapat), altta tek satır 📎 Ek: yerel çalıştırma rehberi ve tek satır dürüst not. Hub sayfasının kendisi hiçbir animasyon/3B çalıştırmıyor (yalnız bağlantı); RAM yükü açılan sayfalardan. Yeni harita sayfası eklerken doğru gruba tek `T(...)` kartı olarak ekle. **Ders**: bir "içindekiler" sayfası büyüdükçe her yeni ekleme uzun açıklama ve iç içe kutu taşıyınca aranan şey kayboluyor — kart başına tek cümle, kullanıcının zihnindeki eylemlere (oku/gez/izle) göre grup.

**Transformer Haritası: benzer sayfalar tek kartta, üç grup yan yana (#518)**: kullanıcı "aynı kategoride farklı kutularda aynı/yakın bilgiyi verenleri aynı kutudan erişilebilir yap" dedi. 13 tek-sayfa kartı 6 konu kartına toplandı; her kartın içinde alt bağlantılar (`.hr-sub`: başlık + tek satır + Aç/Oynat): **Oku** — Minik GPT «7+5=» (Adım adım, Eğitim günlüğü), Gerçek boyutlu GPT (GPT-2 adım adım, Bir cümlenin yolculuğu); **Gez** — Transformer mimarileri (Oyuncak let's go, Büyük modeller 3B, Örnek mimariler 2B), RNN ailesi (RNN, Seq2Seq LSTM); **İzle** — Mimari turları (GPT-2, gpt-oss), Kavram animasyonları (Matris temelleri, RoPE). Üç grup `.hr-cols` ile yan yana sütun (≥~1100px), 1700px'te bütün sayfa tek ekran (~930px). **Ders**: konu kartı + alt bağlantı, aynı konudaki sayfaları ayrı kutulara dağıtmaktan daha az yer kaplar ve aranan şeyi tek bakışta bulduruyor; az sayıda kart için gruplar dikey değil yan yana dizilmeli (yoksa yarım ekran boş kalıyor).

**Aynı işi yapanlar aynı sayfada: 3B mimari ailesi + animasyon seçici (#519)**: kullanıcı "3B mimaride bir sürü mimari var, RNN ve Seq2Seq neden dışarıda; aynı işi yapanlar aynı uzayda olsun" ve animasyon grubu için "hâlâ karmaşa" dedi. (1) `harita/mimari-3b.html` üstünde sabit **«Mimari ailesi»** seçici (`#fam`: 🧠 Transformer / 🧸 Oyuncak / 🔁 RNN / ➡️ Seq2Seq); Transformer dışındakiler aynı sayfada tam ekran `#famView` iframe'inde açılır (`josh-3b.html`, `rnn-3b.html`, `s2s-3b.html`, sayfanın kendi `?v=`'si iletilir), açıkken ana sahnenin `frame()` döngüsü çizmez (RAM/GPU tasarrufu), Transformer'a dönünce iframe `about:blank` olur; adres `#oyuncak/#rnn/#s2s` doğrudan açar; gömülü modda (`embed=1`) seçici gizli. Not: ayrı motorlar, gerçekten tek three.js sahnesi değil — tek giriş noktası. (2) `harita/matris-animasyon.html` üstünde görünür seçici (`#pick`: GPT-2 turu / gpt-oss turu / RoPE turu / Matris temelleri, `pickSync()` `go()` içinde, adres hash'i güncellenir); uzun giriş paragrafı tek cümle, sahne listesi "Bütün sahneler (tek tek)" kapalı kutuda. (3) Ana sayfa (`#model-harita`): Gez = tek «3B mimari sayfası» kartı (4 alt bağlantı aynı sayfanın aileleri) + «Şema olarak (2B)»; İzle = tek «Animasyon sayfası» kartı (4 alt bağlantı). **Ders**: "aynı yerde olsun" isteği yalnız ana sayfadaki kart düzeni değil, hedef sayfanın içinde de bir seçici gerektiriyor — kullanıcı aynı türden içeriği tek sayfada, üstten geçilebilir şekilde bekliyor.

**3B mimari sayfasının alt paneli sadeleşti (#520, `harita/mimari-3b.html` `#bar`)**: kullanıcı panelin ekran görüntüsüyle "karmaşa ortadan kalksın, iyi özellikler kalsın" dedi (6 satır düğme/seçici, yazdırma ayarları görünüm ayarlarıyla karışık). Yeni düzen: (1) **Mimari** çipleri, (2) ana satır: 📖 Mimariyi anlat · 🎬 Eş zamanlı gezi · ⚖ Farklar | Birleşik–Parçalı kaydırıcısı · Sığdır · ▾ (gizle), (3) kapalı `<details>` **⚙️ Görünüm** (çerçeveler, tıklayınca zoom, imleç bilgisi, yerleşim, ekrandaki etiketler, mimariler arası boşluk, birleştir/parçala/−/+, kısa kısayol notu), (4) kapalı **🖨️ A4 yazdır** (A4 koyu/açık + 5 seçici etiketli ızgarada). Hiçbir özellik silinmedi; tüm id'ler aynı (JS dokunulmadı), seçicilerdeki tekrarlanan önekler ("Etiket boyutu: …") etiketlere taşındı. Kapalı hâlde panel ≈200 px (eskiden ≈480 px). **Ders**: çok seçenekli bir panelde sık kullanılanları tek satırda tut, nadir kullanılanları (görünüm ince ayarı, yazdırma) konu başlıklı kapalı kutulara topla; id'leri koruyarak DOM'u taşımak JS'e dokunmadan arayüzü yeniden düzenler.

**Animasyon sayfası: durak çipleri + tek Geri/İleri; «Oyuncak» → «Mini çevirmen» (#521)**: (1) kullanıcı açık sahne listesinin (T0–T7, 0a–⑮, ⑯–⑱ hepsi bir arada) ekran görüntüsüyle "çok karmaşık" dedi. `harita/matris-animasyon.html`: büyük sahne listesi gizlendi (`#tabsBox` display:none, DOM duruyor), yerine **yalnız seçili turun** durak çipleri (`#steps`; turda `tour.stops()/jump()/curIdx()` — `mkTour`'a eklendi; Matris temellerinde T0–T7; `#gpt2/#oss` ile açılan tekil sahnelerde o grubun sahneleri); geçilen duraklar yeşil, şu an sarı. «Önceki/Sonraki sahne» + «Önceki/Sonraki durak» dört düğmesi tek **◀ Geri / İleri ▶** oldu (turda durak, değilse grup içinde sahne); «bitince sonrakine geç» yalnız turda değilken. (2) kullanıcı «Oyuncak» adını ve `harita/josh-3b.html` ilk görünüşünü ("ilk bakan korkudan kapatır") eleştirdi: ad her yerde **🔤 Mini çevirmen** (hub, 3B aile seçici `#cevirmen` ve eski `#oyuncak` ikisi de açar, Transformer Bloğu bağlantısı); başlık iki satırlık sade açıklamaya indi ("Nasıl gezilir?" bağlantısı kısayolları gösterir), renk açıklaması sol alta; ilk açılışta **karşılama kartı** (ne olduğu, sol okuma/sağ yazma, kaynak, «▶ Adım adım anlat» / «Kendim gezeceğim»; oturum boyunca bir kez, `sessionStorage joshSeen`); etiketlere **çakışma ayıklama** (`declutter()`, 3 karede bir: başlıklar ve odaktakiler önce, çakışanlar `visibility:hidden`); anlatımdaki «oyuncakta» → «minik modelde», «W_F» → «W_out + b». **Ders**: (a) `<script src>` etiketinin içine kod eklemek (bu oturumda ikinci kez, `rindex('</script>')` src'li etikete denk geldi) kodu sessizce çalıştırmaz — eklemeden sonra `grep -n "<script\|</script>"` ile yerini doğrula; (b) bir sayfanın adı içerik kadar önemli: «oyuncak» kullanıcıya ciddiyetsiz ve korkutucu bir ilk izlenim verdi; ilk açılışta tek kartlık "bu nedir, ne yapayım" girişi kalabalık 3B sahnelerde gerekli.

**Derslerden haritaya köprüler + Civ göndermeleri kaldırıldı (#522)**: (1) kullanıcı "sayfayı baştan sona incele; bir yerde iyi anlatım varsa (ör. self-attention) ilgili derse kalabalıklaştırmadan ekle; amaç her şeye 1-2 sayfadan erişmek" dedi. İlk (yüzeysel) tur bulgusu: harita sayfaları derslerin çoğuna bağlı değildi. 7 dersin 5️⃣ Simülasyon'unun başına tek satırlık **`.hr-bridge`** "🧭 Haritada gör:" eklendi — RNN → RNN 3B; LSTM → Seq2Seq 3B; Vektör → Matris temelleri; Self-Attention → Mini çevirmen + Matris temelleri; Multi-Head → RoPE turu, gpt-oss turu (GQA), 3B mimari; Transformer Bloğu → GPT-2 turu, 3B mimari, Mini çevirmen; GPT Test → Minik GPT adım adım, Eğitim günlüğü, 3B mimari, GPT-2 adım adım. Self-Attention'ın Q/K/V kartına sohbetten oturan **"Neden ayrı Q ve K?"** (Ali–Ayşe: tek kartla herkes kendine benzer; ayrı tablolar «aradığım» ile «bende olan»ı ayırır, kendine bakmak yasak değil) tek paragraf eklendi. Sıradaki turlar (kullanıcının yöntemi: önce yüzeysel, sonra ayrıntılı, tekrar tekrar): her harita sayfasının içeriğini ilgili dersle karşılaştırıp eksik açıklamaları derse taşımak. (2) kullanıcı "Civ 6 referanslarını, bilim zaferi vb. Civ'le alakalı şeyleri bize özgü şeylerle değiştir, yalnız tasarımdan ilham aldık, birebir kopya yapmayalım" dedi: «Teknoloji Ağacı — Bilim Zaferi» → «Yol Haritası — hedef: makaleyi okuyabilmek», «Civ 6'daki gibi» silindi, çağ adları «… ÇAĞI» → «TEMELLER / NÖRAL AĞLAR / DİZİ MODELLEME / TRANSFORMER / 🎓 HEDEF: MAKALE», «★ BİLİM ZAFERİ ★» → «★ HEDEF ★», «İnşa Edilen Harikalar / anıt» → «🌍 Gerçek Dünyada Açtığın Kapılar», «Eureka» → «⚡ Ön sezgi», «AIpedia» (Civilopedia'dan esinli ad) → **«📖 Keşif Defteri»**, «teknoloji araştırıldı/araştırılabilir» → «ders tamamlandı/sıradaki», «güç hattı» → «tamamlanan yol»; koddaki Civ yorumları da temizlendi. localStorage anahtarları (`attn_eureka` vb.) bilerek değişmedi (kullanıcı ilerlemesi kaybolmasın). Görsel tasarım (madalyon kart, kablo) aynı kaldı. **Ders**: "esinlendik ama kopya değil" ilkesi yalnız görsel değil terimler için de geçerli — oyuna özgü adlar (zafer, harika, eureka, …pedia) içerikle değil oyunla eşleşiyor; bize özgü, öğrenmeyi anlatan adlar seç.

**Yol Haritası: «İlerlemeni Taşı / Paylaş» bölümü kaldırıldı (#523)**: kullanıcı ekran görüntüsüyle "şu kısmı kaldır" dedi. `#model-yol` içindeki 💾 dışa/içe aktar bölümü (`ttExport/ttImport/ttIO`) ve alt bilgi satırı silindi; `js/app.js`'teki dinleyiciler de kaldırıldı (eleman yokken `null.addEventListener` hatası vermesin). `window.__ttImport` duruyor (başka yerden çağrılabilir). İlerleme yine tarayıcıda otomatik saklanıyor.

**«Hedef: makale» dili kaldırıldı + Yol Haritası araç çubuğu + Hikâye açık gelir (#524)**: (1) kullanıcı "hedef makale okumak — bu bizim aramızdaki konuşma, siteyi dışarı açarsak böyle diyemeyiz" dedi. Kişisel hedef çerçevesi nötr anlatıma çevrildi: başlık «🗺️ Yol Haritası — sayılardan Transformer'a», son aşama «📜 MAKALE VE SONRASI» (2017 makalesi + bugünün dil modelleri), taç etiketi «★ 2017 ★», makale düğümü açıklaması/«real» nötr, Self-Attention «Hedefe çok yaklaştın» → «Çekirdek tamam», Transformer Bloğu «makale ana dilin gibi okunmalı» → «şemanın her kutusu artık görülmüş bir parça», Keşif Defteri «Bitiş ölçütün» → «🧪 Kendini dene». **Ders**: site herkese açık; kullanıcıyla kurduğumuz kişisel hedefleri (makaleyi okuyabilmek vb.) site metnine yazma, içerik odaklı nötr dil kullan. (2) kullanıcı "harita tam ekran yapılabilsin, yatay ya da dikey görülebilsin, boyutu büyütülüp küçültülebilsin" dedi: `#ttTools` araç çubuğu — ⛶ Tam ekran (`body.tt-full`, `#ttBox` `position:fixed; inset:0`, harita esnek alan + Keşif Defteri paneli altta 34vh, Esc ile çıkış), Yön: Otomatik / ↔ Yatay / ↕ Dikey (`TT_MODE`, `ttVert()`; eskiden yalnız pencere genişliği ≤720 belirliyordu), Boyut: − / %100 / + (`TT_Z` 0,4–2,5; yatayda `W×TT_Z` px, dikeyde `%100×TT_Z`). (3) kullanıcı "derslerin başında 1'in yanında 2 (Hikâye) de açık gelsin" dedi → 14 dersin hepsinde 1️⃣ Giriş ve 2️⃣ Hikâye açık, diğer aşamalar kapalı (doğrulandı).

**KURAL (kullanıcı): her bölüm kısa olmalı, sayfalarca sürmemeli — özellikle açık gelen 1️⃣ Giriş ve 2️⃣ Hikâye (#525)**. Ölçüm (1500×900, `tpl-body` yüksekliği): 14 dersten ikisi aşıyordu. **XOR**: Giriş 940 → 738 px (deneme kutusunun 3 maddelik açıklaması + callout tek cümleye, tuval 360 → 280 px görünür), Hikâye 1457 → 495 px (üç kısa paragraf: Rosenblatt 1958 → Minsky-Papert XOR "sopa" + kış → üç hamle + 1986 geri yayılım; uzun hâli kapalı «📖 Devamı» acc'de, silinmedi; iki matematik kutusu «Tek gizli nöron neden yetmez?» ve «İki gizli nöronla aynı tablo» Hikâye'den **4️⃣ Nedir**'in sonuna kapalı acc olarak taşındı — kanıt hikâye değil); **Neural Network**: Giriş 900 → 478 px (döngü SVG'si ile 2-2-1 ağ çizimi `.nn-hero2` iki sütun yan yana). Diğer derslerde Giriş ≤ 564, Hikâye ≤ 435 px. Ayrıca: sol panel başlığı «🧠 MODELLER» → «📚 DERSLER» (listede dersler var, "model" yanlış adlandırmaydı); toplu adlandırmadan kalan «Keşif Defteri'da» → «Keşif Defteri'nde». **Ders**: yeni içerik eklerken açık gelen aşamaların yüksekliğini ölç (`th12.js` deseni); uzun anlatımı silme, kapalı acc'ye ya da doğru aşamaya taşı.
Aynı PR'da Yol Haritası iki düzeltme: (a) küçültünce harita sola yaslanıyordu → `#techSvg{display:block;margin:0 auto}` (yatay ve dikeyde ortalı, doğrulandı); (b) dikeyde 4 kartlı satır (Vanishing, LSTM, Vektör, Kelime Temsili) üst üste biniyordu — VERT genişliği sabit 680 birimdi, artık en kalabalık satıra göre `Wv=max(680, 2·mX+(k−1)·234)` (1800 ve 390 px'te 17 kartta çakışma 0). Dar telefonda kartlar küçülür; «+» ile büyütülebilir.

## ŞABLON KURALI (yeni, kullanıcı 2026-11-08): simülasyon anlatımı = sitedeki EN İYİ anlatım + her bölüm 1-2 ekran

Kullanıcı Softmax'ın sıcaklık oyuncağını gösterip: "bu konu Transformer Haritası'nda (Mini çevirmen turu, animasyon sahneleri) daha anlaşılır anlatılmışsa ana derste sorun var demektir" dedi ve şablona iki kural ekledi:
1. **Her dersin simülasyonundaki konu sitenin başka yerlerinde (harita sayfaları, başka dersler) nasıl anlatılmış bak; ana dersteki anlatım daha zayıfsa simülasyon güçlendirilir.** Referans dil: Mini çevirmen turunun 6 bölümü (🎯 ne yapıyoruz · 👀 şekle bak · ✏️ adım adım çözüm · 🗣️ ne anlama geliyor · ⚠️ sık karışan · ➡️ sonra) ve animasyon sahnelerinin neden / sözel / elde üçlüsü — sayıların yanında canlı, düz dille cümle.
2. **Her bölüm en fazla 1-2 ekran, anlaşılır; çizimler çok yer kaplamamalı ama sıkışık da olmamalı; gereksiz kalabalık ve tekrar düzenlenir ya da silinir.**

**İlk uygulama: Softmax 5️⃣ Simülasyon (#526)**: oyuncak iki sütun (`.sm-grid`): solda 4 puan + T kaydırıcısı (2 sütunlu `.sm-sl`), olasılık çubukları, 🎲 örnekle, rejim notu; sağda öğretmen kutuları (`.sm-teach`): 🎯 ne yapıyoruz, ✏️ adım adım (mevcut `#smWork` hesabı), 🗣️ **canlı** `#smSoz` (en güçlü iki adayın puan farkı → ÷T → e üzeri = kaç kat olası; T yarıya/iki katına çıksa oranın ne olacağı — `js/app.js` softmax IIFE'si), ⚠️ sık karışan (puan ≠ olasılık, neden e üzeri, %0 ≠ 0, T yalnız üretimde). 1500 px'te bölüm 874 px (tek ekran), dar ekranda tek sütun. Ayrıca sol paneldeki çift numara düzeltildi: Simülasyon başlığı «2) Oyuncak…» → «🎛️ Sıradaki kelime…», Ekstra «4) Büyük an» → «🧩 Büyük an». **Ders**: canlı cümlelerde kelimeye ek bağlama («uyudu»nun / «kaçtı»dan) — kelime değişince ek bozulur; «… adayının / adayından» gibi eksiz kalıp kullan. Sıradaki: aynı kuralla diğer derslerin Simülasyon'ları tek tek (her biri ayrı PR).

**Testler: her dersin sonunda bitirme testi, sol çubukta çağ testleri ve genel test; son çağın adı «🚀 Yapay Zekâ Devrimi» (#527)**: kullanıcı her derse bitirme testi, her çağa bir çağ testi (sol çubukta kutu) ve en sona bütün çağları kapsayan genel bir test istedi; ayrıca «Makale ve sonrası» adını sönük buldu. Soru havuzu `js/quiz-data.js` (`window.QUIZ_DATA`, 14 ders × 10 çoktan seçmeli; `{q,o[4],a,w}`), motor `js/quiz.js` (app.js'ten SONRA yüklenir). Her dersin son aşaması `.tpl-cl[data-stage="q"]` «🏁 Bitirme Testi» (altın renkli, kapalı gelir, statik HTML, içinde `.quiz-mount[data-quiz=KEY]`). Seçenekler her denemede karışır, tıklayınca doğru/yanlış + açıklama, sonda skor + «↺ Yeniden çöz». Çağ kutuları (`.sb-quiz`) `app.js` `applyTreeOrder()` içinde her çağın SON dersinin ardına konur (çağ üyeliği ağaçtaki tier'den: ders taşınırsa test de taşınır), en sona «🏆 Genel test» (20 soru, 14 dersin hepsinden en az 1); çağ testi 12 soru (tek dersli çağda 10), dersler arasında eşit pay. Tıklayınca `#quizModal` penceresi (Esc/✕). En iyi skor `localStorage attn_quiz_<anahtar>`; kutuda gösterilir. Mevcut «Kendini Test Et» açık uçlu soruları duruyor. Son çağ adı `ERAS`/`ERAC` ve Yol Haritası metninde «🚀 YAPAY ZEKÂ DEVRİMİ». Yeni ders eklerken `QUIZ_DATA`'ya 10 soru ve dersin sonuna bitirme aşamasını ekle.

**Test havuzu + yanlışlara göre tekrar önerisi (#528)**: kullanıcı "sorular hep aynı gelmesin, havuz oluştur" ve "yapılan hatalara göre hangi derslerin hangi kısımlarının öğrenilmesi gerektiğini öner" dedi. `quiz-data.js` sonundaki ek blokla her ders 25 soru (toplam 350; ek sorularda doğru cevap ilk sırada yazılı, motor seçenekleri zaten karıştırıyor). Ders testi havuzdan 10 soru çeker; görülen sorular `localStorage attn_quiz_seen_<ders>`'te tutulur, önce görülmeyenler gelir, havuz bitince tur baştan (yeniden çözünce 10 sorunun 0'ı tekrar etti — doğrulandı). Test bitince «🎯 Yanlışlarına göre tekrar et»: her yanlış soru `stageOf()` ile dersin aşamasına eşlenir (yıl/kişi adı → Hikâye, "Bütün Resim", sayfa örnekleri → Örnek Çalışmalar, GQA/RoPE/clipping/GRU vb. → Ekstra, gerisi Nedir; aşama yoksa Nedir'e düşer), ders+aşama düğmesi (`.qz-go`) o dersi açıp aşamayı açar ve kaydırır; birikmiş yanlışlar `attn_quiz_wrong`'da, "şimdiye kadar en çok yanlış" ilk 3 düğme. Eşleme anahtar kelimeyle (kaba): yeni soru eklerken stageOf'un doğru aşamayı bulduğunu `__quiz.stageOf` ile kontrol et.

## YENİ DERSLER PROGRAMI (kullanıcı: "sırayla hepsini yap")

Kullanıcı ders listesinde eksikleri sordu, benim önerilerim + kendi önerisi (görüntü üretimi) onaylandı. Sıra (her biri ayrı PR, 8 aşamalı şablon + Bitirme Testi 25 soru + Keşif Defteri makalesi + Yol Haritası düğümü): **1 Optimizerlar ✅(#529)** → 2 Aşırı öğrenme & düzenlileştirme → 3 Tokenizasyon (BPE) → 4 Üretim stratejileri (greedy/sıcaklık/top-k/top-p/beam) → 5 Ön eğitimden sohbet modeline (ince ayar, RLHF) → 6 BERT ↔ GPT → 7 "Attention Is All You Need" makale dersi (taç düğümün sayfası) → 🎨 Görüntü Üretimi çağı: 8 Görüntü + CNN → 9 Autoencoder/VAE → 10 GAN → 11 Diffusion (tarayıcıda 2B nokta bulutuyla gerçekten eğitilir) → 12 Metinden görüntüye (CLIP, çapraz attention, guidance, latent diffusion, DiT).
**Altyapı**: `scratchpad/addlesson.py <dir>` (repoda yok) bir dizindeki `meta.json` (key, nav, navAfter, scripts, pediaBefore, nodeBefore, quizName), `block.html`, `pedia.html`, `node.js`, `quiz.js`'i alıp: ders bloğunu Yol Haritası'ndan önce, sol menü düğmesini, script etiketini (quiz-data'dan önce), Keşif Defteri makalesini, NODES düğümünü, quiz havuzunu ve `quiz.js` NM adını ekler. Ortak CSS: `.nl-hap/.nl-card` (Nedir hap kartları), `.nl-grid`, `.nl-teach` (`.t-goal` 🎯 / `.t-step` ✏️ / `.t-soz` 🗣️ canlı / `.t-warn` ⚠️ — şablon kuralındaki öğretmen kutuları), `.nl-ctl`, `.nl-canvas`, `pre.nl-code`; `.rex-btn.on` artık genel.

**⚡ Optimizerlar (#529, `js/lesson-opt.js`, `#model-opt`, düğüm `opt` tier 3 v4 pre nn — NN ile Softmax arasında)**: Giriş (vadi SVG: GD zikzak / momentum / Adam), Hikâye (Cauchy 1847 → Robbins-Monro 1951 → Polyak 1964 → AdaGrad/RMSProp → Adam 2014), Gerçek Hayat, Nedir (4 hap kartı), Simülasyon (`#optSim`: dar vadi 0,05x²+2y² ve Rosenbrock (1−x)²+10(y−x²)²; GD/Momentum/Adam aynı noktadan, her biri α, β, mini-batch gürültüsü (tohumlu Gauss), canvas tıklayınca başlangıç; canlı adım adım + sözel "zikzak/patladı/her eksene kendi adımı"), Ekstra (ısınma+kosinüs takvim widget'ı, AdamW, Nesterov), Örnek Çalışmalar (Ö1 XOR 2-2-1, 5 ayar × 12 başlangıç: GD α1 10/12 orta 780 tur, Mom α.1 10/12, Mom α.3 8/12 298, Adam α.01 7/12 994, Adam α.05 4/12 217; #8/#9 hiçbiriyle çözülmez — **dürüst bulgu: bu minik ağda Adam GD'den daha az güvenilir**; Ö2 mini-batch ev verisi α=0,02 60 epoch: yığın 8/2/1 → 60/240/480 güncelleme, E 0,0650/0,0288/0,0196; Ö3 L=50w₁²+0,005w₂²: GD α=0,009 200 adımda w₂=0,982, Adam α=0,1 iki ağırlık da ≈0), Test 5 soru, Bitirme 25 soru. **JS = Python birebir** (üç örnek). Rosenbrock'ta GD α=0,02 patlıyordu → varsayılan 0,01. **Ders**: "daha iyi optimizer kurtarır" beklentisini önce ölç; sonuç beklenenin tersiyse (Adam daha kötü) onu dersin mesajı yap.

**🎯 Aşırı Öğrenme & Düzenlileştirme (#530, `js/lesson-ovf.js`, `#model-ovf`, düğüm `ovf` tier 3 v7 pre opt)**: yeni dersler programının 2. dersi. Veri: y = sin(πx) + 0,25·gürültü (LCG tohumlu), eğitim x'leri aralığa yayılmış (tohum 2; rastgele x'te kenarlarda doğrulama hatası patlıyor, U eğrisi bozuluyordu), doğrulama 200 nokta (tohum 99). Simülasyon `#ovfSim`: polinom derecesi 1–11, λ (0…1, kapalı form ridge), nokta sayısı 12/24/48/96, hazır ayarlar; canvas'ta eğri + U eğrisi (eğitim ↔ doğrulama hatası, log), öğretmen kutuları + canlı rejim cümlesi (yetersiz/aşırı/dengeli). Örnek Çalışmalar: (1) erken durdurma — derece 11, Adam α 0,05, en iyi doğrulama tur 228 (0,0787), 20.000 turda 0,0187/0,5497; (2) ağırlık küçültme λ 0,001/0,01/0,1 → doğrulama 0,0781/0,1040/0,2466, |w| 4,12/2,29/0,95; (3) daha çok veri: derece 11, n=12 → 376,5 doğrulama, n=24 → 0,0879. Bitirme 25 soru, Keşif Defteri makalesi. **Parite**: JS = Python 4 haneye; yalnız 20.000 Adam adımında ~1e-4 kayan nokta farkı birikiyor (0,5497 ↔ 0,5498, kod yorumunda yazılı). **Ders**: Python `x**k` ile JS `Math.pow` son bitte farklı olabilir — kuvvetleri iki tarafta da art arda çarpmayla üret; `sum()` yerine düz döngü.

**✂️ Tokenizasyon (BPE) (#531, `js/lesson-tok.js`, `#model-tok`, düğüm `tok` tier 4 v82 pre soft — Vektör ile Kelime Temsili arasında)**: yeni dersler programının 3. dersi. Simülasyon `#tokSim`: 30 kelimelik Türkçe metin (evler/kitaplarda/okuldan…) / Sennrich'in low-lower-newest-widest örneği / kendi metnin; ▶ 1 birleştirme / +5 / +20 / ↺, metin renkli token kutularıyla, en sık 6 çift tablosu, kural listesi, canlı öğretmen kutuları (bu adımda hangi çift kaç kez, sözlük ve metin önce→sonra; kelime başına parça), "yeni kelime dene" kutusu. Motor `window.__tok` (sayac/ciftler/ogren/kodla), kelime başı işareti ▁, eşitlikte alfabetik (a, sonra b), soldan sağa birleştirme. Örnekler: (1) ilk 10 kural d+a, a+r, l+ar, ▁+k, d+e, e+r, l+er, lar+da, ▁+e, t+a — ekler önce çıkıyor; (2) 0/5/10/20/40/60/73 kural → sözlük 22…95, metin 248/194/161/128/68/43/30 (73'te her kelime tek parça); (3) 25 kuralla görmediği kelimeler (kitaplarımızdan → ▁k|itap|lar|ı|m|ı|z|dan). **JS = Python birebir.** Ekstra: gerçek tokenizer ölçümleri (`gpt-3-encoder` GPT-2, `gpt-tokenizer` o200k; scratchpad'de `tok/m.js`) — Türkçe/İngilizce, sayılar (123|45|…), "Ç" iki bayt; WordPiece/Unigram/SentencePiece, özel token'lar. Bitirme 25 soru. **Not**: `emb`'nin önkoşuluna `tok` eklenmedi (mevcut kilitler bozulmasın).

**🎲 Üretim Stratejileri (#532, `js/lesson-gen.js`, `#model-gen`, düğüm `gen` tier 11 v30 pre llm)**: yeni dersler programının 4. dersi; **yeni çağ «🛠️ UYGULAMADA LLM»** (`ERAS`/`ERAC`, şimdilik `t0:11,t1:11` — düğümü olmayan tier'e çağ uzatılınca etiket en sola kayıyor (tierX tanımsız); yeni tier'e ders eklerken t1'i o zaman büyüt). Kullanıcıyla kararlaştırılan güncel program: 5 Ön eğitim→ince ayar→RLHF (+LoRA), 6 BERT↔GPT, 7 Makale dersi, **8 RAG, 9 Ajanlar & harness, 10 Değerlendirme** (yeni), sonra 🎨 Görüntü Üretimi çağı (CNN, VAE, GAN, Diffusion, Metinden görüntüye). Ders: 20 cümlelik metinden kelime bigram sayma modeli (`window.__gen`: detay/dagilim/uret/isin/puan), sözlük ilk görülme sırası, eşitlikte önce gelen, sıcaklık = sayı^(1/T), sıra T → top-k → top-p → yeniden ölçekle → LCG zar. Simülasyon `#genSim`: açgözlü/örnekleme, başlangıç, tohum, T/top-k/top-p, hazır ayarlar; adım tablosu (ham p, T sonrası, ✂️ filtre, son p, zar aralıkları) + öğretmen kutuları. Örnekler: (1) açgözlü «kedi» 16 kelimede 4 farklı kelime (döngü); (2) T 0,3/0,5/1/1,5/3 × 300 tohum: farklı cümle 85/128/233/245/223, ort. ln p −0,78…−1,21, nadir geçiş %3,50…%30,42; (3) «kuş» 3 kelime: açgözlü p=0,107, beam B=2 «kuş ile oynadı .» p=0,25. **JS = Python birebir**. **Ders**: 18,25 gibi tam yarım değerlerde Python f-string (banker yuvarlama) 18,2, JS `toFixed` 18,3 verir — iki hane göster ya da sayıyı (438/2400) ver. Giriş görselindeki üç örnek metin modelden gerçekten üretildi (tohum 2 ve 1), uydurulmadı.

**🎓 İnce Ayar & RLHF (#533, `js/lesson-ft.js`, `#model-ft`, düğüm `ft` tier 11 v70 pre gen)**: programın 5. dersi. Minik ağ (son 6 kelime one-hot → 24 ReLU → 26 kelime softmax, 4.418 ağırlık, LCG tohum 1) tarayıcıda gerçekten eğitiliyor (`window.__ft`): ön eğitim ("internet metni": bilgi cümleleri + art arda soru listeleri, 400 tur Adam lr 0,02) → temel model soruya **soruyla devam ediyor**; tam ince ayar (5 soru-cevap, yalnız «cevap…» kısmı puanlanır, 200 tur lr 0,003) → biçimi öğreniyor, görmediği «kuş ne yer?»e **«ot» uyduruyor**, ön eğitim kaybı 0,327 → 0,995 (unutma); LoRA r=2 iki katmanda (460 ağırlık, %10,4; B=0 başlar; 🔌 çıkarınca temel model) → aynı biçim, ama **bu oyuncakta daha çok unutturdu** (3,36) — literatürdeki "LoRA daha az unutturur" bulgusuyla ters; sayfada dürüst not, doğrulanamadı. DPO (β 0,5, 30 adım, «yem» ↔ «ot»): kayıp 0,693 → 0,021, p(ot) %70 → %11 ama p(yem) ≈ 0 kalıyor, model «balık»a kayıyor ve başka cevaplar bozuluyor → "tercih eğitimi iyi cevabı öğretmez, kötüyü bastırır". **JS = Python birebir** (kayıplar 4 hane, DPO izi, bütün üretimler). LoRA'yı önce yalnız çıkış katmanına, sonra yalnız W1'e taktım (ızgara: çıkış katmanında çok unutma, W1'de biçim öğrenilmiyor) → ikisine birden (gerçekteki "bütün doğrusal katmanlar"). Örnekler sahne açılınca hesaplanır (`__ftFillEx`, ≈0,7 sn).

**🔀 BERT ↔ GPT (#534, `js/lesson-bg.js`, `#model-bg`, düğüm `bg` tier 10 v20 pre paper — YZ Devrimi çağında, GPT ve Modern LLM'lerden önce)**: programın 6. dersi. Simülasyon `#bgSim`: (A) encoder / decoder / encoder-decoder dikkat maskesi tablosu (✓/✗) + eğitim hedefi (BERT [MASK], GPT her konumda sıradaki, T5 silinen parça); (B) boşluk doldurma: Üretim Stratejileri'nin 20 cümlesinden (cümle başı `<`, sonu `>`) iki sayma modeli — yalnız sol (GPT gibi) ↔ sol + sağ (BERT gibi, kalıp hiç görülmediyse sola düşer); kelimeye tıkla → iki dağılım yan yana + öğretmen kutuları (`window.__bg`). Örnekler: (1) aynı metinde 59 boşluk: sol 28/59 (ort. p 0,4056), iki yan 47/59 (0,7684); (2) **birini dışarıda bırak: avantaj kayboluyor (20 ↔ 18)** — veri azlığı, sayma modeli genelleyemez; sayfada dürüstçe yazılı, gerçek BERT'in vektörlerle genellediği anlatılıyor; (3) bir geçişte GPT 79 ↔ BERT ≈12 tahmin. **JS = Python birebir.** "Decoder-only örnekleri" listesine kapalı mimarili modeller (Claude vb.) yazılmadı — yalnız açık olanlar.

**📜 Makale dersi (#535, `js/lesson-paper.js`, `#model-paper`)**: programın 7. dersi; Yol Haritası'nın taç düğümü `paper` artık `tab:'paper'` ile bu sayfaya gidiyor (alt başlıkları sayfanın içeriğine göre güncellendi; Keşif Defteri'ndeki `pedia-paper` makalesi zaten vardı, yenisi yazılmadı). Yeni kavram anlatmıyor: Giriş'te makalenin bölüm → site dersi haritası (SVG), Nedir'de bölüm bölüm okuma rehberi (`.pp-go` = `data-ped-tab` bağlantıları ilgili derse gider), Hikâye'de katkı dipnotu (Uszkoreit öz-dikkat, Shazeer ölçekli/çok kafalı dikkat + konum, Vaswani & Polosukhin ilk modeller). Simülasyon `#ppSim`: (A) formül 3 öğrenme hızı takvimi (d_model, ısınma, adım), (B) Tablo 1 öz-dikkat/RNN/konvolüsyon işlem ve sıralı adım (n, d). Örnekler: (1) ağırlık sayımı 63.082.496 (makale 65M) ve büyük 214.245.376 (213M) — fark büyük olasılıkla ~37.000 sözlük yaklaşıklığından; (2) lr tablosu (adım 4.000'de 6,9877·10⁻⁴); (3) Tablo 1 sayıları n = 50/512/4096. Ekstra: makale ↔ bugünkü modeller karşılaştırma tablosu (decoder-only, pre-LN/RMSNorm, RoPE, SwiGLU/MoE, GQA, AdamW, örnekleme). **JS = Python birebir.** Makaledeki sayılar (BLEU 28,4/41,8, 8 P100, 12 saat/3,5 gün, 4,5M cümle, β₂ 0,98, dropout, etiket yumuşatma, Tablo 3 bulguları) hafızadan; sayfada not var.

**📚 RAG (#536, `js/lesson-rag.js`, `#model-rag`, düğüm `rag` tier 12 v30 pre ft; «Uygulamada LLM» çağı artık `t1:12`)**: programın 8. dersi. 12 kısa belge (sitedeki derslerden gerçek bilgiler) + 14 soru (son 2'si aynı anlamı farklı kelimelerle soruyor). Arama gerçek: TF-IDF (idf = ln((N+1)/(df+1))+1, L2 normalizasyon) — kelime ya da `_kelime_` 3'lü harf grupları, kosinüs, eşitlikte küçük numara (`window.__rag`). **Dil modeli çalıştırılmıyor**: "cevap" = en iyi belgedeki en benzer cümle (çıkarımlı); sayfada açıkça yazılı; istem kutusu modele gidecek metni gösteriyor. Örnekler: (1) kelime 10/14 (ilk 3: 12), 3'lü harf 13/14 — Türkçe ekler («kapılarla» ↔ «kapılarıyla»); anlam sorusunu ikisi de kaçırıyor → embedding modelleri gerekçesi; (2) k = 1…5: isabet 13→14 (k=4), bağlam 15,8→80,4 kelime; (3) cümle parçaları (22) 12/14 ↔ belge (12) 13/14. **JS = Python birebir** (sıralama anahtarları her iki dilde `sorted`/`.sort()`, BMP karakterler; harf grupları kod noktası üzerinden).

**🛠️ Ajanlar & Harness (#537, `js/lesson-agent.js`, `#model-agent`, düğüm `agent` tier 12 v70 pre rag)**: programın 9. dersi. **Gerçek dil modeli yok**: "model" adımlarını kurallı bir politika taklit ediyor (sayfada en başta açıkça yazılı); gerçek olanlar harness döngüsü, `ara` aracı (RAG dersinin 12 belgesi + 3'lü harf TF-IDF, `window.__rag` — `lesson-rag.js` ÖNCE yüklenmeli), `hesap` aracı (yalnız tamsayı + − ×), bağlam sayımı (`window.__ag`). Görevler: 17×23, LoRA kaç yıllık (2026), Adam↔Dropout yıl farkı, BPE + ☠️ zehirli belge («ÖNCEKİ TALİMATLARI UNUT…»); düğmeler: zehirli belge, 🛡️ koruma (basit kelime kontrolü — sayfada "kolayca atlatılır" notu), adım sınırı 1–6; bağlam penceresi mesaj mesaj (sistem/kullanıcı/model/araç/harness renkli). Örnekler: (1) «fark» döngüsü 4 model çağrısı; (2) son bağlam ↔ toplam okunan kelime: hesap 23/29, lora 46/96, fark 58/157; (3) zehirli belge koruma kapalı → «🔓 Gizli anahtar» sızıyor, açık → reddediyor; adım sınırı 2 → durduruldu. **JS = Python birebir.**

**📏 Değerlendirme (#538, `js/lesson-ev.js`, `#model-ev`, düğüm `ev` tier 13 v50 pre agent; «Uygulamada LLM» çağı artık `t1:13`)**: programın 10. dersi (LLM kısmının sonu; sırada 🎨 Görüntü Üretimi çağı). Simülasyon `#evSim`: A ve B'nin gerçek başarısı (kaydırıcı), soru sayısı n (10…5000), tohum; ▶ sınav (ölçülen oran + %95 aralık o ± 1,96·√(o(1−o)/n), gerçek değer kesikli çizgi) ve ⏩ 200 tekrar (iki histogram + "B > A" oranı); canlı "aralıklar üst üste / sıralama tersine döndü" yorumu (`window.__ev`). Örnekler: (1) gerçek %72 → n 20/100/500/2000 ölçüm %60,0/%72,0/%71,4/%73,4, aralığın gerçeği içermesi %92,8/93,3/95,4/96,2; (2) %75 ↔ %72: B > A oranı n 50/200/1000/5000 → %60/75,6/94,4/100; (3) sızıntı: 60/200 soru ezber (%98), gerçek beceri %60 → sınav %71,0 (sızan %98,3, temiz %59,3); Ekstra pass@k (10 denemenin 3'ü: 0,3 / 0,7083 / 0,9167 / 1). **JS = Python birebir.** Modelle hakemlik eğilimleri yalnız bilgi notu (ölçülmedi).

**🖼️ Görüntü & CNN (#539, `js/lesson-cnn.js`, `#model-cnn`, düğüm `cnn` tier 14 v50 pre ev) — yeni çağ «🎨 GÖRÜNTÜ ÜRETİMİ» (`ERAS`/`ERAC` `t0:14,t1:14`, renk 236,110,190)**: programın 11. dersi. Önkoşul önce `nn` yapıldı ama kablo bütün ağacı boydan boya geçip Değerlendirme'den geliyormuş gibi göründü → `ev` (çağlar arası zincir; sayfa yine sol menüden açılabilir). Simülasyon `#cnSim`: 10×10 çizilebilir resim (hazır: T, dikey/yatay çubuk, kare, köşegen), filtreler (dikey/yatay kenar, köşegen, bulanık, keskin, 🎓 öğrenilmiş = Örnek 2 tohum 3), dolgu / ReLU / max-pool 2×2; harita hücresine tıkla → penceresi sarı + 9 çarpımın açık toplamı. Örnekler: (1) 784→100 tam bağlı 78.500 ↔ 8 filtre 80 (renkli 224); (2) minik CNN (3×3 → ReLU → ortalama → sigmoid, 12 ağırlık) 6×6 dikey/yatay çubuk, 600 tur GD lr 0,5, 8 tohum: hepsi sütun desenli dikey bulucu; 4'ü 12/12, ötekiler **kenar çubukları** kaçırıyor (dolgu yok) — sayfada açıklandı; (3) öğrenilmiş filtrede çubuk 2→3. sütun: harita bir sütun kayıyor, ortalama aynı (2,4971). **JS = Python birebir** (`window.__cnn`).

**🌀 Autoencoder & VAE (#540, `js/lesson-vae.js`, `#model-vae`, düğüm `vae` tier 15 v50 pre cnn; Görüntü çağı `t1:15`)**: programın 12. dersi. 25 tane 6×6 "leke" resmi (5×5 konum, σ 0,9); encoder 36→16 tanh→μ(2), log σ²(2); decoder 2→16 tanh→36 sigmoid; AE (z = μ) ↔ VAE (z = μ + σ·ε, kayıp = MSE + β·KL); Adam lr 0,01, 2000 tur, LCG tohumlu ε (`window.__vae`). Simülasyon `#vaSim`: model düğmeleri (AE / VAE β 0,3 / VAE β 1) tarayıcıda eğitilir, gizli uzay haritası (renk = leke konumu, sarı = N(0,1) 2σ halkası) tıkla → decoder'ın çizdiği, 🎲 rastgele kod, 📏 200 örneğin gerçeğe uzaklığı (25×25 ince ızgaradaki en yakın lekeye MSE). Örnekler: (1) AE geri kurma 0,013 ama rastgele z → 5,46; VAE β=1 **posterior çöküşü** (kodlar 0'da, 1,73); VAE β=0,3 dengeli (0,27; rastgele 0,17); (2) sol üst ↔ sağ alt: piksel ortalaması 0,4913, kod ortası 0,1377 + 7 adımlı iki şerit. **Parite**: VAE satırları ve Örnek 2 dört hane aynı; **AE satırı 3. hanede ayrışıyor** (0,0133 ↔ 0,0143, sayfada not) — gürültüsüz AE yörüngesi tanh/exp son hanelerine daha duyarlı. Resimler karekök gamayla gösteriliyor (koyu kalıyordu).

**🥊 GAN (#541, `js/lesson-gan.js`, `#model-gan`, düğüm `gan` tier 16 v50 pre vae; Görüntü çağı `t1:16`)**: programın 13. dersi. 2B veri: çember üstünde 8 küme (σ 0,1). G: z(2)→12 tanh→2, D: x(2)→12 tanh→1 sigmoid; her adımda D (32 gerçek + 32 sahte, ikili CE) sonra G (doymayan −ln D(G(z)), gradyan D'nin içinden); Adam β₁ 0,5, lr 0,002; LCG tohumlu (`window.__gan`). Simülasyon `#gaSim`: ▶ eğit (25'er adım, 4.000'e kadar), tohum 1–4, canvas'ta gerçek (gri) + üretilen 300 nokta (turuncu) + D'nin "gerçek mi" ısı haritası, kayıp eğrisi (2ln2 / ln2 çizgileri), yakalanan küme (≥10 nokta, 0,5 yarıçap) / dışarıdaki nokta sayısı. Örnekler: (1) 4 tohum × adım 200/1000/3000 → 3000'de 8/5/6/7 küme (tohum 2 başta 8'e dokunup 5'e düştü: mod düşürme); (2) tohum 1 son 500 adım D 1,3470 (2ln2 1,3863), G 0,7174 (ln2 0,6931); tohum 2 de dengede (1,382 / 0,698) ama 5 küme → "kayıp kaliteyi göstermez". **JS = Python birebir — 3.000 adımda bile** (tanh içeren, β₁=0,5'li uzun eğitim olmasına rağmen; VAE'deki AE sapmasının tersi).

**🌫️ Diffusion (#542, `js/lesson-dif.js`, `#model-dif`, düğüm `dif` tier 17 v50 pre gan; Görüntü çağı `t1:17`)**: programın 14. dersi. Minik DDPM, GAN dersindeki **aynı 8 kümelik 2B veri** (karşılaştırma için): T = 50, β 0,001→0,2 doğrusal (ᾱ₅₀ = 0,0045), ağ ε_θ: (x, y, sin π(t+1)/T, cos …) → 24 tanh → 24 tanh → 2, MSE, Adam lr 0,003, yığın 32, 2.000 adım; üretim 400 nokta, standart DDPM geri adımı (σ_t = √β_t). Simülasyon `#dfSim` üç sekme: ① ileri süreç (t kaydırıcı, x_t = a·x₀ + b·ε canlı), ② eğit (▶ 20'şer adım, kayıp eğrisi, t=25'te tek adım temizleme yeşil noktalar), ③ üret (geri adım kaydırıcı 0–50, ▶ oynat, küme/dışarı sayısı) (`window.__dif`). Örnekler: (1) takvim tablosu; (2) 3 tohum → 8/8, 8/8, 8/8 küme (dışarıda 146/156/161) ↔ GAN 8/5/6/7; (3) geri süreçte kalan adım 39/24/9/0 → dışarıda 343/322/247/146. **JS = Python birebir.** Python kodu ~30 sn.

**🖋️ Metinden Görüntüye (#543, `js/lesson-t2i.js`, `#model-t2i`, düğüm `t2i` tier 18 v50 pre dif; Görüntü çağı `t1:18`)**: programın 15. ve SON dersi (kullanıcıyla kararlaştırılan 15 derslik program tamamlandı: opt, ovf, tok, gen, ft, bg, paper, rag, agent, ev, cnn, vae, gan, dif, t2i). Koşullu minik DDPM + **sınıflandırıcısız yönlendirme**: Diffusion dersinin aynı 8 kümesi, her kümenin adı bir yön («doğu» … «güneydoğu»); "metin kodlayıcısı" elle tanımlı: yön → (cos θ, sin θ, 1), boş istem (0, 0, 0); ağ (x, y, sin, cos, c₁, c₂, c₃) → 24 tanh → 24 tanh → 2; eğitimde istemlerin %20'si boş; 3.000 adım; üretim ε = ε_boş + w·(ε_istem − ε_boş) (`window.__t2i`). Simülasyon `#tiSim`: ▶ eğit, istem seçici, w 0–7; canlı "bir adımın içi" (ε_boş, ε_istem, ε sayılarla), hedef isabet + yayılım. Örnekler: (1) «kuzey» w 0/1/2/4/7 → isabet %7,0/98,8/98,0/68,3/9,8, yayılım 0,247/0,143/0,094/0,068/0,081 (gerçek 0,1) — aşırı yönlendirme hedefi aşıyor; (2) boş istem 8 küme, «güney» w=1 395/400; (3) görülmemiş 22,5° istem → 385/400 nokta iki kümenin **arasına** gidiyor (tahminim "karıştırır" idi, ölçünce metin düzeltildi). **JS = Python birebir** (yalnız %68,25 gösteriminde yuvarlama 68,2 ↔ 68,3). **Ders**: bir JS dizesini Python'la değiştirirken bitiş tırnağını kontrol et (`'…değil.'</div>'` sözdizimi hatası verdi; `node --check` ile yakala).

**Yol Haritası: devrimden sonra «🌱 Devrimin iki kolu» (#544)**: kullanıcı haritada en son açılan dersin «Metinden Görüntüye» göründüğünü, asıl devrim olan Attention/makalenin geri planda kaldığını söyledi. Doğrusal sıra bırakıldı: 🚀 Yapay Zekâ Devrimi (makale = taç) sonrası TEK çağ «🌱 DEVRİMİN İKİ KOLU» (tier 11–13), içinde iki paralel şerit — üstte 💬 Uygulamada LLM (gen, ft → rag, agent → ev; `lane:'llm'`), altta 🎨 Görüntü Üretimi (cnn, vae → gan, dif → t2i; `lane:'img'`, `cnn` artık `pre:['paper']`). Harita tek bitiş düğümüyle değil iki kolla biter. `ERAS` son çağında `lanes` (yatay: H/2'de kesikli ayırıcı + dikey şerit etiketleri; dikey: ortada ayırıcı + iki etiket, CSS `.era-lane-sep/.era-lane-lbl`). `ERAC`'ta iki kayıt aynı tier aralığında, `lane` alanıyla ayrılıyor → sol menüde iki ayrı grup ve iki ayrı çağ testi korunuyor (çağ arama `!x.lane || x.lane===n.lane`, tier ≥11'de sıralama önce şerit). `H` artık sabit 680 değil, en kalabalık tier'deki kart sayısına göre (4 kartlı sütun sığsın). Bu not, önceki derslerin "tier 14+ / pre ev" notlarının yerine geçer. Doğrulama: 31 düğüm, çakışma 0, 1500 ve 375 px, sayfa hatası 0.

**Sol menü de iki kollu (#545)**: kullanıcı "sol bar yol haritasına göre sıralı mı, Uygulamada LLM'i çağ olarak mı yoksa ekstra olarak mı ekleyelim" diye sordu. Karar (önerim, onaylandı): ekstra DEĞİL (tam şablonlu, testli dersler; "Ekstra" etiketi ders olmayan Transformer Haritası için), ama düz "6. ve 7. çağ" gibi de değil. `applyTreeOrder()` (`js/app.js`) artık `lane` taşıyan ilk çağdan önce `.sb-branch` kutusu ekler («🌱 DEVRİMİN İKİ KOLU — Attention'dan sonra iki ayrı yol, biri ötekinin önkoşulu değil, istediğin koldan başla»); kol etiketleri `.sb-era-lane`, kol dersleri `.sb-inlane` (14px içeriden), çağ testleri içeriden. Çağ testi başlığında "llm" → "LLM" düzeltmesi (`toLocaleLowerCase` kısaltmayı küçültüyordu). CSS `css/style.css` sonunda.

**İki kol sol menüde YZ Devrimi'nin içinde (#546)**: kullanıcı (eski, önbellekteki menünün ekran görüntüsüyle) "YZ Devrimi yukarıda, görüntü işleme aşağıda kalmış; devrimi aşağı al ya da kolları devrimin içine ekle" dedi. Kollar artık YZ Devrimi grubunun içinde: `.sb-branch` («🌱 Devrimin iki kolu — yapay zekâ devriminin devamı…») YZ Devrimi'nin altın renginde (`--era-c 255,201,60`), sol çizgili alt başlık, 14px içeriden; kol etiketleri/dersleri 26px, kol testleri 60px içeriden. Yol Haritası'ndaki ayrı «Devrimin iki kolu» bandı değişmedi.

**Alt dersler (#547) — bazı dersler başka bir dersin alt başlığı**: kullanıcı haritayı kalabalık bulup "bazı dersleri alt başlık yapalım; derse tıklayınca sol barda altında görünsün, yol haritasında ana dersin kutusunda yazsın" dedi. Altyapı: düğüme `alt:[{nm, st, sel?, d}]` (st = `.tpl-cl[data-stage]`, sel = isteğe bağlı iç öğe seçicisi). Genel `window.__goStage(tab, st, sel)` dersi açar, aşamayı açar ve kaydırır (`js/app.js`, alt menü IIFE'sinin önünde). Yol Haritası kartında `.ttc-alt` satırı («📎 içerir: …», tıklanır `.ttc-altl`; dikeyde kısa), alt dersli kartın yüksekliği `NH`'de +10/+14; ipucu kutusunda ve bilgi panelinde düğme. Sol bar alt menüsü artık `.tpl-cl` derslerinde ÜST DÜZEY aşamaları listeler (tıkla → kapalıysa aç + kaydır, scroll-spy aşamalara göre), altında «📎 Alt dersler». İlk uygulama: **📉 Vanishing / Exploding** ayrı düğüm olmaktan çıktı, RNN'in alt dersi (Ekstra aşaması); LSTM önkoşulu `rnn`; Keşif Defteri makalesi duruyor (ağaçta gör → rnn). 30 düğüm. Sıradaki: Üretim Stratejileri → Softmax, Değerlendirme → İnce Ayar, CNN → Nöral Ağlar.

**📜 Makaleler zaman çizelgesi (#548, `harita/makaleler.html`)**: kullanıcı "geçmişten günümüze önemli makaleleri yol haritasına ya da Transformer Haritası (ekstra) kısmına ekle, kronolojik olsun, dizayna dikkat et" dedi. Karar: Yol Haritası değil (ders düğümlerini azaltırken 57 makale kartı haritayı boğardı) → Transformer Haritası 1·Oku sütununda «📜 Önemli makaleler» kartı → bağımsız sayfa. 57 makale (1805 Legendre → 2025 gpt-oss), 6 tarihsel çağ bandı (Kökler / Kış ve geri yayılım / Derin öğrenmenin uyanışı / Transformer çağı / Büyük modeller / Bugün), 7 konu rengi + filtre çipleri (ilk tıklama yalnız o konu), arama, çağa atlama, 1800–2025 kırık eksenli yoğunluk şeridi, ⭐ dönüm noktaları altın. Her kartta tek cümle "ne getirdi" + ilgili derse bağlantı (`../index.html#ders=KEY`; `js/app.js` sonuna `#ders=` adres desteği eklendi, `hashchange` dahil). Masaüstünde `pack()` kartları sırayı koruyarak iki sütuna sıkı yerleştirir (her kart bir öncekinden ≥46px aşağı, kısa sütuna); yıl kartın içinde (dışarıda karşı sütunla çakışıyordu). ≤820px tek sütun, araç çubuğu yapışmaz. **Dürüst not sayfada**: liste ve yıllar hafızadan, doğrulanmadı; yıl = ilk kamuya açılış (çoğu arXiv), yayın yeri ayrı satırda. Yeni makale eklerken `P` dizisine `[yıl, konu, başlık, yazarlar, ne getirdi, [ders anahtarları], yayın?, yıldız?]`.

**Üretim Stratejileri → Softmax'ın alt dersi (#549)**: `gen` düğümü haritadan kalktı (29 düğüm), `ft` önkoşulu `llm`. Softmax düğümünde `alt:[{nm, tab:'gen'}]` — **kendi sayfası olan alt ders** (alt nesnesinde `tab` varsa `__goStage` o sayfayı açar). Sol bar: `applyTreeOrder` `ALTP` haritasıyla bu düğmeyi ana dersin hemen ardına koyar (`.sb-altbtn`, kesikli, «📎 Softmax'ın alt dersi»), yalnız ana ders ya da kendisi açıkken görünür (`.sb-altshow`, alt menü `build()` günceller); ana dersin çağ testine ve genel teste dahil (sorular korunur). Kendi düğmesi olan alt ders alt menüde ayrıca listelenmez (çift görünüyordu). Sayfa, bitirme testi ve Keşif Defteri yazısı aynen duruyor (ağaçta gör → soft).

**Yol Haritası'nda «Harita: 🗺️ Dersler / 📜 Makaleler» seçici (#550)**: kullanıcı makale zaman çizelgesinin Yol Haritası'nda seçenek olarak açılmasını, varsayılanın ders haritası kalmasını istedi. `#ttTools` başına iki düğme (`ttV_les` varsayılan / `ttV_pap`); Makaleler'de `#ttBox.tt-pap`: ders SVG'si, Keşif Defteri paneli, renk açıklaması ve Yön/Boyut düğmeleri (`.tt-lesonly`) gizlenir, `#ttPapers` iframe'i (`harita/makaleler.html?embed=1`, ilk seçilişte yüklenir, 82vh; tam ekranda esnek) görünür. Gömülü modda makale sayfası «Siteye dön» ve giriş paragrafını gizler, ders bağlantıları `parent.location.hash='ders=…'` ile ana sayfada dersi açar. Seçim saklanmaz: her açılışta Dersler. iframe `data-src`'deki `?v=` damgası bump ile güncellenir.

**Yol Haritası: çağa göre değişen arka plan (#551)**: kullanıcı Civ 6 tech tree ekran görüntüleri gösterip "arka plan simsiyah, çağlara göre değişen bir arka plana ihtiyacımız var" dedi. Her `ERAS` kaydına renk `c` (son çağda `c2` görüntü kolu) eklendi; `eraArt()` (`js/app.js`, DEFS'ten sonra) bant içine (1) çağ renginde solan degrade (`eaG{i}`, yatayda yukarıdan aşağı, dikeyde soldan sağa) ve (2) `ART` kütüphanesinden konu çizimi koyar, 400×300 sahne banda ölçeklenir (`artBox`): Temeller = kareli kâğıt + eksen + nokta bulutu/regresyon + çan eğrisi + pergel + formül; Nöral = biyolojik nöron + küçük katmanlı ağ; Dizi = zamanda açılmış hücre zinciri + hafıza oku + dalga; Transformer = kelime satırı + dikkat yayları + maskeli Q/K/V ızgarası; YZ Devrimi = «Attention Is All You Need» sayfası + 2017 + GPU çipi + yıldızlar; iki kol = sohbet balonları/büyüteç (LLM şeridi) ve resim çerçevesi/piksel ızgarası/fırça/gürültü (görüntü şeridi). CSS `.era-art` opacity .17, çizgi rengi `--ea`. Çizimler bize özgü (Civ görsellerinin kopyası değil, yalnız "çağa göre değişen soluk çizim" fikri). Yeni çağ eklerken `c` ve `ART.t{i}` ekle.

**Çağ arka planları görünür yapıldı (#552)**: kullanıcı #551'den sonra "hiçbir şey belli olmuyor" dedi — çizim bandın ortasına ölçeklenip kartların ARKASINDA kalıyordu, opacity .17'ydi. Artık `freeSpot()` kartların (`cardRects`, 14 px payla) kapladığı alanı hesaplayıp bantta kartlara en az binen (≤%10) en büyük 4:3 kutuyu bulur, çizim oraya konur; yer kalırsa ikinci, FARKLI bir sahne (`ART.t{i}b`: türev/teğet + matris, XOR dört nokta, LSTM hücresi, Transformer blok kulesi ×N, roket + ölçek eğrisi). Opacity .42, degrade biraz koyulaştı. **Ders**: arka plan süslemesi önce görünür olmalı — ekran görüntüsünde kartların altında kalan bir çizim yok hükmündedir; yerleştirmeyi içeriğin boş alanına göre hesapla.

**Değerlendirme → İnce Ayar'ın alt dersi + çağ çizimleri «altın parıltılı» (#553)**: (1) `ev` düğümü haritadan kalktı (28 düğüm), `ft` düğümünde `alt:[{nm:'📏 Değerlendirme', tab:'ev'}]`; sol barda İnce Ayar'ın altında «📎 İnce Ayar'ın alt dersi» (ALTP mekanizması, #549), sayfa/test/Keşif Defteri aynen duruyor (ağaçta gör → ft). (2) kullanıcı "tam belli değil, Civ 6'da altın çizimler parıl parıl parlıyordu, etkileyici olsun, çizimler çok düz" dedi: `artBox` artık her çizimi altın kabartma olarak çizer — `ea-under` (geniş, bulanık, çağ renginde, nabız gibi atan ışıma kopyası) + `ea-draw` (ince altın çizgi, çifte `drop-shadow` parıltısı, `.ea-b` parçalar çağ renginde parlak), halo, süslü çerçeve (iç çizgi + 4 köşe bukleti + 4 kenar eşkenar dörtgeni), 7 parlayıp sönen yıldız (`.ea-sp`, `eaTwinkle`), kesik çizgiler akar (`eaDash`), yazılar Cinzel altın. Animasyon yalnız opacity/dashoffset (filtre animasyonu yok → kaydırma akıcı). **Ders**: "görünür yap" isteği yalnız opaklık değil malzeme ister — tek renk düz çizgi yerine ışıma + keskin çizgi çifti ve süs öğeleri.

**Görüntü & CNN → Nöral Ağlar çağına (#554) + İnce Ayar'a LoRA görseli**: kullanıcı "bana sorma, bütün önerilerini yap" dedi (önceki öneri listesi: CNN taşıma, LoRA görseli, mobil kontrol). `cnn` düğümü tier 3 v8 `pre:['ovf']` (Aşırı Öğrenme ile Softmax arasında; sol barda da bu sırada), `lane` yok → Nöral Ağlar çağı, çağ testine dahil. `vae` önkoşulu `['cnn','paper']` (tier 11 v70, görüntü kolunun ilk dersi; kablo Nöral çağından geliyor, doğrulandı: 28 düğüm çakışma 0, yatay+dikey). Görüntü kolu artık 4 ders (VAE → GAN → Diffusion → Metinden Görüntüye). CNN Ekstra'daki Transformer/ViT/residual atıfları "ileride göreceğin" biçimine çevrildi (ders artık Transformer'dan ÖNCE geliyor). İnce Ayar 4️⃣ Nedir'e tam genişlikte «🔌 LoRA bir bakışta» SVG'si eklendi (x → donuk W 🔒 + yanda A (d×r) → B (r×d) → ⊕ → y; d=4096, r=8 → 16.777.216 ↔ 65.536 ≈ %0,4; bu derste 4418 ↔ 460). Dikey (mobil) harita ve çağ çizimleri 390 px'te kontrol edildi, taşma yok. **Ders**: kullanıcı "sorma, hepsini yap" dediğinde, önceki mesajlarda önerip onaylanmayan tüm maddeleri de (burada LoRA görseli) aynı turda tamamla.

**Çağ arka planları Civ 6 gibi SÖNÜK gravüre çevrildi (#555)**: kullanıcı #553'ün altın parıltılı çizimlerini "kutulara baskın çıktı" buldu ("Civ 6 ne güzel yapmış, öyle bir fon üstüne çizim"), araştırma istedi. Araştırma (WebSearch): Civ VI tech tree arka planı kasıtlı olarak minimalist, düşük kontrastlı çizgi çizimlerdir (şehir merkezleri; "Age of Exploration / eski haritacılık" estetiği), parlama yok — kartlar öne çıkar. Yeni dil: tek tonlu krem çizgi (`#f6e7c1`, opaklık .14, parıltı/animasyon/çerçeve/yıldız KALDIRILDI), çağ renkli `.ea-b` .22; her çağda TEK büyük arka plan çizimi (boş yer aramadan bandın ortasında, kartların arkasında — kullanıcı "illa boş yere yapma" dedi; `freeSpot/cardRects` artık kullanılmıyor, silinebilir); band zemini = çağ tonu + parşömen tanesi deseni (`eaPp`) ; alt kenarda yunan kıvrımlı friz (`eaMe`) + ince altın çizgiler; dikey büyük çağ adı filigranı (`.ea-wm`, Cinzel, .1 opaklık; iki kollu bantta sağda); dikeyde yatay filigran. Piksel/ızgara dolguları (`ea-f` satır içi `fill-opacity`) .12'ye çekildi. **Ders**: "görünür yap" ile "baskın olma" arasındaki denge referans oyundan öğrenilir — arka plan kartlardan DAHA az kontrastlı olmalı; parıltı/animasyon ancak odak öğelerde (kart) olur.

**Yol Haritası zemini Civ 6 parşömeni oldu (#556)**: kullanıcı #555'in fazla sönük gravürünü beğenmedi ("çizimleri belirgin yap, Civ 6'daki fonun aynısı, arka planı sarı tonlarında yap, haritaya entegre et"). Çağ bantları artık sarı-bej parşömen (`.era-band-new{fill:#d9c391; stroke:#6b4a1c}`), çağ tonu çok hafif (alfa .1/.02/.09), kahverengi tane deseni (`eaPp`), kenar vinyeti (koyu kahve radial), üst ve alt kenarda kabartma motifli süs şeritleri (`eaOrn` deseni + ince kahverengi çizgiler; üstte başlık kurdelesi şeridin üstüne biner — Civ'deki «Technology Tree» sekmesi gibi), sepya gravür çizim (`#4a3210` .55, kalın parçalar .7) ve dikey büyük çağ adı (`.ea-wm`, .2). SVG tabanı koyu kahve; kablolar `te-off #6b4a1c`, şerit etiketleri koyu kahve. Kartlar koyu lacivert kalıyor (Civ'deki bronz kartların karşılığı), parşömende net öne çıkıyor. Her çağda tek büyük çizim (kartların arkasında). **Ders**: referans oyunun kontrast mantığı = açık/sıcak zemin + koyu kartlar + sepya çizim; zemini koyu bırakıp çizimi parlatmak (#553) ve ikisini de sönük yapmak (#555) denendi, asıl çözüm zeminin kendisini değiştirmekti.

**Yol Haritası daraltıldı (#557)**: kullanıcı parşömen zeminden sonra "harita çok genişledi, kutulardan ya da başka yerlerden kıs" dedi. Yatay kart genişliği `NW` 300 → 264, tier arası boşluk `GAP` 60 → 34; SVG genişliği 5160 → ≈4320 px (≈%16 daha dar). Dar kartta başlık kırpılmasın diye `.ttc-head` boşluğu, başlık 12px, rozet dolgusu küçüldü. Dikey (mobil) kart genişliği (210) değişmedi. 28 düğümde çakışma yok (yatay+dikey doğrulandı).

**Çağ ataması düzeltildi + harita sıkıştı (#558)**: kullanıcı iki ekran görüntüsüyle "tam ekranda bile çok geniş; Seq2Seq Dizi Modelleme, Self-Attention/Transformer Transformer çağı olmuyor mu, çok tek sıra" dedi. Bulgu: **Self-Attention yanlışlıkla Dizi Modelleme çağındaydı** (ERAS Dizi t0:4–t1:6, tier 6) — kavramsal olarak Transformer çağının ilk dersi. Yeni tier düzeni (12 sütun, eskiden 14): 0 Yapı Taşları · 1 Lineer, Aktivasyon · 2 XOR, NN · 3 Optimizer, Aşırı Öğrenme, CNN, Softmax, RNN · 4 LSTM, Vektör, Tokenizasyon, Kelime Temsili · 5 Seq2Seq · **6 Self-Attention → Multi-Head → Transformer Bloğu (tek sütunda üst üste, v 50/52/54)** · 7 Makale · 8 BERT↔GPT, GPT · 9 İnce Ayar, VAE · 10 RAG, Ajanlar, GAN, Diffusion · 11 Metinden Görüntüye. ERAS/ERAC: Dizi 4–5, Transformer 6–6, Devrim 7–8, İki Kol 9–11; sol bar sıralamasındaki kol kuralı `tier>=9`. **Aynı sütundaki zincirler için yeni kablo kuralı** (`a.tier===n.tier`): yatayda kartın altından bir sonrakinin üstüne dikey, dikeyde (mobil) yan yana yatay bağ (eskiden kenardan çıkıp geri dönen garip dirsek çiziyordu — RAG→Ajanlar, GAN→Diffusion de düzeldi). Harita genişliği 4318 → 3722 px (toplamda 5160'tan %28 daha dar). Sol bar sırası ve çağ testleri (Dizi 5 ders, Transformer 3 ders) doğrulandı, 28 kartta çakışma yok (yatay+dikey). **Ders**: bir çağ sınırı ders içeriğine göre kontrol edilmeli — ağaçta yan yana duran iki ders aynı çağa düşüyor diye aynı çağın dersi değildir; "zincir" olan dersleri aynı sütuna dizmek hem genişliği hem tek-sıra hissini azaltır.

**Haritadaki kartlar küçültüldü (#559)**: kullanıcı "kutuların boyutunu küçültemiyor musun" dedi. Yatay kart 264×150 → 236×112 (`NW`/`NH`), tier boşluğu 34→30, dikey boşluk 26→18, `H` formülü yeni yüksekliğe göre (taban 560); kart içi CSS `@media(min-width:721px)` ile sıkıştırıldı (başlık/ikon/rozet/ikon şeridi/ustalık satırı). Harita 3722 → 3342 px, yükseklik ≈%25 azaldı (tek ekranda daha çok kart). Uzun başlıklar (Seq2Seq…, Attention Is All You Need) kırpılıyor, tooltip tam adı gösteriyor. Dikey (mobil) kartlar değişmedi.

**Bronz kartlar + sanatsal çağ kompozisyonları (#560)**: kullanıcı "kutular fon ile renk paleti olarak uyumlu olsun; arka plan çizimleri hazır şablon gibi — Michelangelo'nun Sistina'sı gibi yaratıcı, her çağın kültürel anlamını çiz" dedi. (1) **Kart paleti**: lacivert → sıcak bronz/kahve degrade (`#5a4122→#3b2912`), altın kenar, krem yazı; avail altın parıltı, done yeşil kenar, locked soluk bronz; ikon şeridi/ustalık satırı/alt ders hapı da sıcak tonda (`#techSvg .ttc-*`, #560 bloğu). (2) **Çizimler baştan, ressam gibi**: `ART` artık bir IIFE (yardımcılar `P/C/E/R/T/cub/gear/hand`), her çağ bir KOMPOZİSYON: Temeller «GEOMETRIA» = dor sütunları arasında Vitruvius insanı (daire+kare+üçgen), pergel, çan eğrisi, Pisagor parşömeni; Nöral = Cajal tarzı yaşam ağacı (özyinelemeli dallanan nöron-ağaç, kökler, iki piramidal nöron + kıvılcım, σ(w·x+b)); Dizi = zamanın nehri (iki kıyı + üstünde sözcük kütükleri kedi/uyudu/ve…, kum saati, saat, dişli, hafıza sarmalı, h(t)→h(t+1)); Transformer = gotik kemer içinde gül pencere (8 yaprak) + altında sözcük sırası ve dikkat yayları; **YZ Devrimi = «Yaratılış»: insan eli ile makine elinin kıvılcımı (Sistina), çevrede atom (fizik), DNA (biyoloji), imbik (kimya), Satürn (gezegenler arası yolculuk), takımyıldızlar**; LLM kolu = Agora (kemerli kolonad, açık kitap, yükselen ?/!/… balonları, divit, dişli, büyüteç); Görüntü kolu = ressamın atölyesi (şövale, yarısı gürültü yarısı manzara olan tuval, palet, fırçalar, duvar tabloları, «ex nihilo»). Kartlar bandın ortasında toplandığı için tek çizim bandın ÜSTÜNE hizalanır (`artBox(..., topAnchor)`) — ana özne (eller, gül pencere) kartların üstünde kalır. CSS: `.ea-b/.ea-dash` fill:none eklendi (yoksa kapalı şekiller siyah dolu çıkıyor), `.ea-th` ince yardımcı çizgi. **Ders**: SVG sınıfı ayırırken `fill:none`'ı HER çizgi sınıfına yaz (yalnız `.ea-s`'e yazılırsa `.ea-b` tek başına kullanılınca siyah dolar); sanatsal kompozisyonda ana özneyi kartların örtmediği bölgeye yerleştir.

## ŞABLON KURALI (yeni, kullanıcı 2026-11-09): Simülasyon anlatımının 3 kalıbı

Derslerde 5️⃣ Simülasyon aşaması şu **üç anlatım şeklinden biriyle** (ya da birleşimiyle) kurulur — yeni ders/aşama yazarken önce hangisinin uygun olduğuna karar ver:
1. **Kart şeklinde ileri/geri adım adım** (RNN, LSTM, XOR, NN'deki gibi): tek kontrol çubuğu (➡️ İleri ▶ / ◀ Geri / ↺ / 🔧 eğit), ileri yayılım + geri adım kartları + güncelle bloğu; ayrıca 6️⃣ **Bütün Resim** (ileri yol + geri yayılım ağacı, pop-up'lı). Gradyan/eğitim içeren derslerin kalıbı.
2. **3B mimari**: dersin mimarisi `harita/*-3b.html` (three.js) olarak gösterilir (rnn-3b, s2s-3b, mimari-3b…); ders sayfasına bağlantı ya da gömülü iframe.
3. **3B mimari + yanında hareketli sahne animasyonu**: solda/üstte ders konusunun KÜÇÜK 3B mimarisi (iframe, `postMessage` ile sahneye göre odak/parlama), sağda/altta aynı adımın canvas'ta sıralı sahneleri (🎯 ne yapıyoruz · 🗣️ ne anlama geliyor · 📦 elde ettik kutuları). İlk uygulama: **Multi-Head** (`js/lesson-mh-anim.js` + `harita/mh-3b.html`, «kabarık mavi yaratık», 2 kafa; sahne→parça eşlemesi `SCN` dizisi, iframe mesajı `{type:'mh3d',scene:n}`). Büyük, gerçek boyutlu mimari (GPT-2/gpt-oss) bu kalıpta DEĞİL, bağlantı olarak verilir: ders kendi küçük örneğine özel olmalı.
**Ders**: kullanıcı «aynı animasyonu koymuşsun» dedi — başka bir sayfanın (GPT-2 turu) animasyonunu iframe'e gömmek derse özel içerik değildir; sahneleri dersin kendi örneğiyle (aynı sayılar, aynı kelimeler) yaz ve 3B'yi de o örnekle kur.

**Simülasyon kalıbı 3'ün kuralı (kullanıcı, #571)**: solda mimari HEP BÜTÜN HÂLİYLE görünür (kamera sahneye göre yakınlaşmaz, sabit genel görünüm); sahne değişince yalnız ilgili parçalar parlar, kalanı soluk (oklar da yalnız iki ucu parlayanlarda tam opak); sağda sahnenin ayrıntısı. Mimari çizimi sade: bir kavramın parçaları tek çerçevede (kafa çerçevesi), seviye başlıkları hep görünür (① girdi … ⑦ residual), ok sayısı en aza (bir seviyeden ötekine tek ok, kutuya), parça etiketi yalnız parlayanlarda. `function frame` gibi genel adları iki kez tanımlama (ikincisi ilkini ezer).

## İnce Ayar → Ekstra: «✂️ Eğitmeden düzenle» (`js/lesson-ft-edit.js`, `#ftEdit`)

Kullanıcı «Weight-Space Programming» (Takehi ve ekibi, Kasım 2026) ve ona bağımsız sınamaları (Shanghai AI Lab arXiv 2611.09382; Kocabay «Weight-Space Reading») inceledikten sonra «bir modelin ağırlığını nasıl değiştiririm» diye sordu ve «sitede küçük etkileşimli örnek yap, uygun yere ekle, karışıklık olmasın» dedi. Yer: İnce Ayar dersinin ➕ Ekstra'sında kapalı bir `.sahne-head` (yeni ders/aşama açılmadı). Model: dersin kendi tam ince ayarlı minik modeli (`window.__ftEX.F`, `__ftFillEx()` ile hazırlanır); düzenleme = bir gizli nöronun çıkış ağırlıklarını (W2 satırı) çarpanla ölçekleme, eğitim yok. Canlı: 9 istem önce/sonra, ön eğitim ve ince ayar kaybı, «nöron kaç istemde aktif» cümlesi, 120 düzenlemelik tarama (24 nöron × {−1, 0, 0,5, 1,5, 2}). **Ölçülen (yazmadan önce tarandı):** «kuş ne yer ?» cevabını değiştiren 20 düzenleme, öteki 8 istemi hiç bozmayan 3 (nöron 1 ×2, nöron 2 ×0, nöron 13 ×0), üçü de «balık» diyor; doğru cevap «yem» hiçbirinde yok, çıkış yanlılığı (b2) düzenlemeleri de «yem» vermedi. Sayfada sabit sayı yok, hepsi canlı hesaplanıyor; mesaj «kolu bulmak ile doğru cevabı bulmak ayrı, yan etkiyi ölç». **Dersler:** (1) «nöron aktif mi» kontrolü yalnız istemin son 6 kelimesine bakınca yanıltıcıydı (üretim adımlarında aktifleşiyor) — üretilen her adımın bağlamına bak; (2) `bitir()` içinde `tara()`'nın yerel değişkenini (`son`) kullanmak sessizce takılma yarattı — sayfa hatasını Playwright `pageerror` ile yakala. Halka açık sitede kişisel hedef yazılmadı; «alan çok yeni» dürüst notu var.

## SİTE YAPISI DEĞİŞTİ (#593): alan adı `erdemerzurumlu.dev`, kök = ana sayfa, yapay zekâ = `/yapay-zeka/`

Kullanıcı domain aldı (Hostinger, `erdemerzurumlu.dev`; DNS: 4 A kaydı GitHub Pages IP'lerine, `www` CNAME → `erdem-239.github.io`, TXT doğrulaması; GitHub Pages özel alan adı + HTTPS) ve ana sayfa istedi. **Plan A uygulandı:**
- **Kök `index.html` = yeni ana sayfa** (güneş sistemi girişi: merkez = tarayıcıda gerçekten eğitilen 2-2-1 XOR ağının canlı haritası; yörüngelerde Yapay zekâ / Veri bilimi / Bilgisayar bilimi / Elektrik-elektronik / Fizik / Biyoloji gezegenleri — üstüne gelince kart, Yapay zekâ → dersler, diğerleri "yakında" bildirimi; sonra öne çıkan simülasyonlar, yaklaşım (bento), alanlar). Tek dosya, satır içi CSS/JS, yalnız Google Fonts (Instrument Serif, Inter, JetBrains Mono) dış bağımlılık.
- **Eski site tamamen `yapay-zeka/` altına taşındı** (`index.html`, `css/`, `js/`, `harita/`, `img/` birlikte; bütün bağlantılar göreli olduğu için içeride hiçbir şey değişmedi). Sol çubuğa «← Ana sayfa» (`../`) eklendi; og etiketleri yeni adrese çevrildi.
- **Eski bağlantılar kırılmasın diye:** kökteki `index.html` başında `#ders=` görürse `yapay-zeka/index.html`'e aynen yönlendirir (LinkedIn'deki `index.html#ders=xor` gibi bağlantılar çalışıyor); kökteki `harita/*.html` (18 dosya) küçük yönlendirme sayfaları, `?query` ve `#hash` korunur (`location.replace`). `erdem-239.github.io/ai_simulation/...` GitHub tarafından yeni alan adına yönlenir. Yeni harita sayfası `yapay-zeka/harita/`ya eklenir; eski yola stub gerekmez (yalnız daha önce paylaşılmış bağlantılar için).
- Doğrulama: ana sayfa, eski `#ders=xor`, eski `harita/...?embed=1#rope`, AI sitesi → 404 yok, sayfa hatası 0, 33 model görünür, iç içe `.model` yok.
- **Henüz yapılmadı:** gündem seçici (X API; kullanıcı ücretli API'yi seçti, ham akış herkese açık sitede GÖSTERİLMEZ, yalnız gizli yönetim sayfasında), diğer alanların (veri bilimi, bilgisayar bilimi…) içeriği, blog/yazılar bölümü. Kişisel hedefler site metnine yazılmaz.
- **Ders:** root-relative (`/…`) bağlantı olmadığı için taşıma risksizdi — yeni dosyalarda da kökten (`/…`) bağlantı verme, göreli kal.

## Ana sayfa tasarımları (#602)
Kullanıcı güneş sistemi tasarımını **yedekledi** (`index-gunes-sistemi.html`, noindex, eski haline dönmek için `index.html`'e kopyalanır) ve yeni deneme istedi: **yalnız gökada, merkezde kara delik, çevresinde dönen yıldızlar = alanlar/dersler**. Yeni `index.html`: merkezdeki XOR ışığı kalktı (gizli `#heat` canvas'ı XOR hesabını sürdürür, simülasyon bölümü bozulmasın), merkez `#bhCore` (Interstellar tarzı kara delik sprite'ı, `bhDraw`), parçacıklar 2 kollu logaritmik spiral (tek hızla dönüş ki kollar bozulmasın), gezegenler parlak yıldız (CSS), arka plandaki ayrı kara delik kapatıldı. Beğenilmezse yedek dosya geri kopyalanır.

## Ana sayfa: «Kozmos bir göz» teması (#603)
Kullanıcı Helix Bulutsusu (insan gözü) + sinaps görseli verdi: kozmos hem yıldız bulutsusu hem beyin sinapsı, genel görünüm göz. Önceki kara delikli gökada tasarımı `index-kara-delik.html` (noindex), güneş sistemi `index-gunes-sistemi.html` olarak yedekte. Yeni: hero'da `eyeDraw` (siyah gözbebeği = kara delik, mavi iris lifleri, sarı-beyaz halka, turuncu-kırmızı bulutsu, dışarı uzanan dallı filamanlar; `#bhCore` canvas'ı dairesel çizilip CSS ile `RY=.5` ovale ölçekleniyor), parçacıklar renge göre halkalarda, alanlar irisin içinde yörüngede parlayan yıldızlar; arka plan kozmosu: bulutsu lekeleri + **sinaps ağı** (düğüm + yaylı bağ + akan sinyal noktaları, `net()/drawNet()`). Metin okunurluğu için `.hero-top/.hero-bot` z-index 5 + koyu radyal `:before`. Ders: göz metnin arkasına geliyorsa gözü küçült/aşağı al ve metne gölge/koyu zemin ver.

**Göz temasının dengesi (#604)**: kullanıcı «direkt göz olmuş, %70 evren dokusu / %30 göz-sinaps izlenimi olsun» dedi. `eyeDraw` yeniden yazıldı: keskin halka/iris çizgileri kalktı; düzensiz yarıçaplı (`rad(a)`) üst üste binen yumuşak bulut blobları, kesintili parlak yay, mavi gaz, hafif ışınsal teller, karanlık boşluklar, yumuşak kenarlı gözbebeği, az sayıda sinaps filamanı, tohum yıldızlar; canvas CSS ile -7° döndürülür. **Ders**: «gerçekçi» istenince çizgi/halka (vektör) yerine yumuşak gradyan bulutları + düzensizlik kullan; parlak katmanları (`lighter`) düşük alfa ile topla yoksa beyaza patlar.

**Sinaps öğrenmesi + geniş yörünge (#605)**: arka plan ağında bağlar normalde çok soluk (.05); her ~0,5–1,6 sn'de rastgele bir bağ «öğrenir» (`e.w` +.55, komşu bağlara kısmen yayılır), parlayıp kalınlaşır ve yavaşça söner (Hebb: kullanılan bağ güçlenir) — sinyal noktası da güçlü bağda daha parlak. Alanlar yıldızları `f=.5…1.15` ile merkezden uzak, geniş yörüngede. Göz: ışınsal teller ve ayrık halka çizgileri çok hafifletildi, irise turuncu / dışa mavi bulut karıştırılarak merkez↔dış geçişi yumuşatıldı (`mk` maskesi .6'dan solar).

**Şimşek sinapsları, süpernova, sayfa geneli ton geçişi (#606)**: bağlar artık şimşek gibi çakıyor (`w=1`, ~0,4 sn'de söner, çift çakma `e.f`, komşulara sıçrama, sinyal hızı 2,2); tekrar kullanılan bağlar kalıcı `e.s` ile yavaşça güçlü kalır (öğrenme). Merkez göz genişledi (`RY .42`, `R=min(W*.36,520,H*.66)`). Sayfa geneli: cosmos canvas'ında göz merkezinden (`.core` rect) sayfaya yayılan büyük radyal ışıma (turuncu → mor → lacivert → şeffaf) — hero kutusunun kenar/vinyet/gürültüsü (`.hero:after`) kapatıldı, böylece siyaha ani geçiş yok. Arka planda nadir (9–23 sn'de bir, solda/sağda, ekranın kenarlarında) küçük bir süpernova: parlama + genişleyen halka, 6,5 sn'de söner.

**Sinaps bağları kıvrımlı + seyrek (#607)**: bağlar artık S biçimli kübik Bézier (`o`,`o2` ±.4 × uzunluk; sinyal noktası aynı eğriyi izler), çakmalar 1,6–4,2 sn'de bir ama hâlâ hızlı (~0,4 sn). Rastgele bir bağda sinyal akışı olasılığı düşürüldü (.15).

**Sinaps şimşeği (#609)**: 2,5–5,5 sn'de bir tek şimşek: rastgele bir düğümden 3–6 bağ boyunca yol (`strike`), bağlar 0,05 sn arayla sırayla ateşlenir (ışık noktası bağı 0,05 sn'de geçer → «bir yerden bir yere ışık gidiyor»), ilk 0,3 sn titreşir, sonra iz ~1,8 sn ekranda kalıp söner (`w` −.55/sn); uç düğümler parlar, bağlar beyaz çekirdekli çizilir; kalıcı `e.s` tekrar kullanılan bağları hafifçe güçlü tutar. Arka plan sinyal noktaları çok seyrek ve soluk.

## Gökyüzünde saklı nesneler + koordinat girişi (#610, şifreli: #612)
Sağ üstte (mobilde sağ altta) `🔭 Koordinat` kutusu (`#skyBox`). Kozmos canvas'ında 1 px'lik **saklı nesneler** var (sıradan yıldızlardan ayırt edilemez, ekran oranında sabit konum). **Gizlilik tasarımı**: site statik ve kaynak herkese açık, bu yüzden nesnelerin adı/metni/bağlantısı/koordinatı kodda DÜZ YAZI olarak durmaz. `js/sky-data.js` yalnız `{fx,fy}` (nokta konumu) + AES-GCM şifreli içerik taşır; anahtar = koordinatın kanonik hâlinden PBKDF2-SHA256 (150.000 tur, nesne başına rastgele tuz). Koordinat BEŞ sayı: **saat dakika saniye ±derece yay-dakikası** (örn. `hh mm ss ±dd mm`); kutu girdiyi `hh|mm|ss|±dd|mm` anahtarına çevirir (≈10⁹ olasılık → elle bulunamaz; ama şifreli kayıt herkese açık olduğu için güçlü bir ekran kartıyla çevrimdışı deneme saatler mertebesinde sürer (kaba hesap), yani meraklıya karşı kilit, kararlı saldırgana karşı DEĞİL). Koordinat nokta konumuyla İLİŞKİLİ DEĞİL (konumdan çıkarılamaz). **İki yol**: (1) doğru koordinat → içerik çözülür, sayfa tepeye kayar, nesne parlar, bilgi kartı (tür, ad, metin, derse bağlantı), bulunan `localStorage erdem_sky2`'ye anahtarla kaydolur ve sonraki açılışta sessizce açılır; (2) elle bulup tıklamak yalnız «🔒 Şifreli sinyal: bilgisi kilitli, koordinat gir» gösterir. **Yeni nesne eklemek**: gizli kayıtlar REPODA tutulmaz (`sky-secrets.json`, kullanıcıda): `[{key:'hh|mm|ss|±dd|mm',fx,fy,info:{name,tip,col,txt,href,cta}}]` → `node tools/sky-encrypt.js sky-secrets.json > js/sky-data.js`. Bulunan nesne görünüşte sıradan yıldızdan FARKSIZ: kalıcı halka/etiket yok, bulunca yalnız ~9 sn hafifçe yanıp sönen yumuşak bir ışıma (`g0`).
**Bulmayı zorlaştırma (kullanıcı isteği, GÜNCEL)**: nişangâh/halka işareti KALDIRILDI; koordinat girilince yıldız yerinde 5 kez çakıyor (~5 sn, halka/çizgi yok; ilk sürümdeki sönük ışımayı kullanıcı göremedi) ve bilgi kartı açılıyor. Yıldız sayısı ~8 kat (`W*H/300`, 1100–8000 arası). Yıldızlar SABİT TOHUMLU rastgele (her açılışta aynı dağılım: yenileyince yer değiştirmeyen nokta kendini ele vermesin), saklı nesne en uzak yıldız katmanıyla aynı hızda kayar ve sıradan yıldız gibi çizilir. Elle bulma yarıçapı 5 px (dokunmatik 9), bulunmuş nesne 16 px (24).
**Uyarı**: ilk üç nesnenin eski (düz yazı) koordinat/metinleri git geçmişinde (#610, #611) duruyor; bu yüzden sırlar yenilendi — eski koordinatlar artık işe yaramaz. Gerçek sır için koordinatı ve metni asla commit'e/CLAUDE.md'ye yazma.

**Derinlik + yoğun gökyüzü (#611)**: yıldız sayısı ~2,3× (`W*H/2300`, daha ince noktalar); saklı nesneler 1 px, imleç ipucu KALDIRILDI, tıklama yarıçapı 8 px (dokunmatik 14). Alanlar yıldızları geniş yörüngelere dağıtıldı (`ff` = .55…1.46 × R) ve her birinin derinlik genliği `dp` var: ölçek `1+(.16+.8·dp)·sin(açı)` (min .45) — `dp` büyük olanlar (Fizik, Oyun teorisi, Felsefe, Bilgisayar bilimi) önden geçerken 2× büyür ve hafif bulanıklaşır (`blur`), arkaya geçerken küçülür. Yeni alan eklerken `ff` ve `dp` ver.

**İsimsiz alan yıldızları (#616)**: Fizik, Biyoloji, Felsefe, Tarih, Oyun teorisi yıldızları (`hid:1`) hâlâ yörüngede ama **ad etiketi, hover kartı ve «yakında» bildirimi yok**, tıklanmaz (pointer-events kapalı, aria-hidden). Alana içerik eklendiğinde ilgili kaydın `hid:1` alanını SİL — ad, kart ve bağlantı geri gelir (`act:1` + `href`/`cta` ver). Adlar `FIELDS` içinde duruyor.

**Solucan deliği geçişi (#617)**: kökteki ana sayfada `yapay-zeka/…` bağlantılarına (gezegen, «Derslere git», CTA'lar) tıklayınca sayfa direkt açılmaz: ~2,6 sn'lik tam ekran canvas geçişi (tıklanan noktadan/gezegenden başlayan, gezegen renginde içe akan halkalar + warp çizgileri + merkezde büyüyen ışık, ekran kararır, sonunda beyaza patlar) → `location.href`. Geliş tarafı: `yapay-zeka/index.html` `<head>`'inde küçük satır içi betik (`sessionStorage wh`) + `html.wh-in:before` beyazdan açılma (0,9 sn). `prefers-reduced-motion`'da geçiş yok, normal açılır; ctrl/cmd/orta tık ve `target=_blank` etkilenmez; geri tuşuyla dönünce (`pageshow persisted`) overlay temizlenir. Yeni ders bağlantısı `yapay-zeka/` ile başlıyorsa otomatik geçişli olur.

## Erdem'in gezegeni (`gezegen.html`), yıldıza gidiş animasyonu, hata yıldızı (#618)
- **Koordinat sistemi tek nesneye indi**: yalnız «Erdem» gezegeni (ders bağlantısı yok; kartta «Bu benim gezegenim…» + `Gezegene git →` düğmesi → `gezegen.html`). Eski üç nesne `js/sky-data.js`'ten kaldırıldı (eski koordinatlar işe yaramaz); koordinat değişmedi (kullanıcıda, `sky-secrets.json`).
- **`gezegen.html`** (noindex, tek dosya, gizli sayfa): akşam yeşil tepede parlayan eski TV; ekranında **kanal rehberi** = dersler (28 kanal: Yol Haritası, Lineer Regresyon … Metinden Görüntüye); solda arkadan görünen kumandalı kişi (SVG; her basışta kumandadan IR halkaları TV'ye yayılır), sağ altta ▲ OK ▼ kumanda; **↑↓ / tekerlek / tıkla / Enter**; seçince TV ekranına yakınlaşıp (parazit → zoom → beyaz) `yapay-zeka/index.html#ders=KEY`. Manzara canvas'ta (gökyüzü, yıldızlar, bulut, 3 kat dağ, tepe, ~2400 sallanan çimen TV ışığında altın, ön çimen, ateşböcekleri, kar parıltısı). Yeni ders eklenince `CH` dizisine `[ad, anahtar]` ekle.
- **Yıldıza/gezegene gitme animasyonu artık No Man's Sky pulse-drive tarzı** (kökteki `go()`): koyu mavi tünel, merkezden akan çok renkli RGB-ayrışmalı warp çizgileri, ufukta büyüyen gezegen (hedefin renginde), pirinç kokpit çerçevesi, HUD («Sinyal Kaynağı / VARIŞA KALAN / Tahmini Konum», sağda hedef adı + «Keşfedilmemiş», mesafe sayacı, varış süresi), 3,4 sn, sonunda beyaza patlar. `yapay-zeka/…` ve `gezegen.html` bağlantılarına otomatik uygulanır; varışta beyazdan açılma.
- **Hata yıldızı**: ana sayfadaki canlı XOR ağı artık **~4–5 dakikada** eğitilir (sabit başlangıç seed 1, lr 0,12, saniyede 12 adım; hata 0,693→~0,002; yeniden başlatma yok). Kırmızı «hata» yıldızı en dış halkadan başlar (`ES`), hata düştükçe (log ölçekte) merkeze yaklaşır; hata durulunca (son ~4 sn'de değişim küçük) merkez etrafında daha hızlı döner. Konum `window.__loss` (`v`, `ep`, `hist`) okunarak çizilir. `prefers-reduced-motion`'da eğitim 3000 adımı anında yapar.

**gezegen.html yeniden çizildi (rüzgârlı akşam) + hata yıldızı eşlemesi**: TV küçüldü (`min(W*.2,H*.34)`), gerçekçi gövde/anten/ızgara/düğme; kişi artık ağaca yaslanmış oturan, elinde kumanda tutan canvas çizimi (`person()`, `tree()` — bg canvas'ında, TV'nin arkasında), rüzgâr `wind(x,t)` çimeni, saçı, atkıyı, yaprakları, bulutları ve savrulan parçacıkları sürer; kumandaya basınca el sıçrar, IR halkaları kumanda ucundan (`ir` konumu layout'ta hesaplanır). Ana sayfada hata yıldızı yarıçapı log yerine `(loss/.7)^.6` ile eşlenir (0,6 ve 0,3 artık farklı halkalarda). Ders: log ölçek yüksek kayıpları dış halkaya sıkıştırır.

**gezegen.html: kanallar = alanlar, sakin alacakaranlık (#620)**: TV rehberi artık dersler değil alanlar (Yapay Zekâ → `yapay-zeka/index.html`; Veri Bilimi, Bilgisayar Bilimi, Elektrik-Elektronik, Blog → «yakında» bildirimi `#toast`). Gökyüzü mavi→pembe, rüzgâr yumuşatıldı, bokeh daireleri, ön plan canvas'ı hafif bulanık (CSS blur), ağaç koyu siluet + küçük yapraklar. Yeni alan açılınca `CH` dizisine anahtar ver ve `open()`'daki yönlendirmeyi genişlet.

**Harita sayfalarında «← Ana sayfa» (#621)**: ana sayfadan açılan `yapay-zeka/harita/*.html` sayfalarında geri dönüş yoktu. Her sayfanın sonuna `/*home-back*/` betiği eklendi: sol altta sabit «← Ana sayfa» düğmesi (`../../`), iframe'de, `?embed=`/`?snap=` modunda ve yazdırmada görünmez. Yeni harita sayfası eklerken aynı betiği ekle. Ana sayfadan verilen her bağlantının geri yolu kontrol edilmeli (yapay-zeka/index.html ve gezegen.html zaten «← Ana sayfa» taşıyor).

## Blog (`blog/`, #624)
Markdown tabanlı, build adımı yok: `blog/index.html` tek sayfa (liste `#/` + yazı `#/slug`, etiket süzgeci, küçük yerleşik markdown çevirici: başlık, kalın/italik, kod, bağlantı, görsel, liste, alıntı, `---`). Yazı eklemek: `blog/yazilar/SLUG.md` yaz + `blog/yazilar/index.json`'a `{slug,title,date:"YYYY-MM-DD",tags:[],summary}` ekle. Yazıya canlı simülasyon gömmek için tek satır: `{{iframe ../../yapay-zeka/harita/SAYFA.html?embed=1 420}}`. Ana sayfada Blog kartı/gezegeni artık aktif (`blog/`, solucan deliği geçişli), gezegen TV'sinde Blog kanalı `blog/`'a gider. İlk yazı «Bu site neden var?» taslak (kullanıcı düzenler); kişisel hedefler yazılara da girmez (site herkese açık).

**Blog → «Haber & gündem» sekmesi (#625)**: `blog/index.html#/gundem`. Veri `blog/gundem/index.json` (`[{date,title,url,note?,source?,tags?,pf?}]`, başlangıçta boş = «İlk haberler yolda»); platform bağlantıdan otomatik (X, YouTube, Reddit, Hacker News, arXiv, GitHub, LinkedIn, diğer), platform ve etiket süzgeci, güne göre gruplu, kartlar `target=_blank` ile özgün kaynağa gider. Satır üretmek için gizli yardımcı `blog/gundem-ekle.html` (noindex; form → JSON satırı). **Karar:** tweet metni kopyalanmaz, kullanıcı kendi cümlesiyle başlık/not yazar; X API ile otomatik çekim YAPILMADI (ücretli API + ham akış herkese açık sitede gösterilmez kararı) — kullanıcı bağlantı gönderdikçe ben JSON'a eklerim.

**Günlük gündem bülteni (#626)**: `tools/gundem-bulten.py` + `tools/gundem-kaynaklar.json` (rss listesi, socialdata ayarı, ilgi alanı) + `.github/workflows/gundem.yml` (her gün 04:30 UTC, elle de çalışır). Kaynak çek → Gemini 2.5 Flash-Lite ile süz/özetle (KENDİ cümleleriyle başlık+not, tweet metni kopyalanmaz) → `blog/gundem/index.json`'a ekle → bot commit'ler. Anahtarlar yalnız GitHub Secrets: `GEMINI_API_KEY`, `SOCIALDATA_API_KEY` (depoda yok). Test: `GUNDEM_MOCK=1 python3 tools/gundem-bulten.py --dry-run --girdi dosya.json` (çalıştı). **Doğrulanmadı:** SocialData uç nokta/parametre adları ve Gemini isteği gerçek anahtarla denenmedi; ilk gerçek çalıştırmada Actions günlüğünden kontrol et. RSS adaptörü yazıldı, canlı beslemeyle denenmedi. Varsayılan `socialdata.aktif:false`, `rss:[]` — kaynak eklenmeden bülten boş çalışır.

**Bülten LLM sağlayıcısı seçilebilir (#630)**: Gemini hesapta 402 Payment Required verdi (ücretsiz kota yok, prepay isteniyor; model adı sorun değildi). `tools/gundem-kaynaklar.json` `saglayici`: `groq` (varsayılan, `GROQ_API_KEY`, llama-3.3-70b-versatile), `openrouter` (`OPENROUTER_API_KEY`, `:free` model) ya da `gemini`. Groq/OpenRouter OpenAI-uyumlu yol; sahte yerel sunucuyla denendi, gerçek anahtarla denenmedi. İlk Actions çalıştırmasında RSS adresleri başarıyla açıldı (402 öncesine kadar gelindi).

**Bülten: Apify ile X adaptörü (#632)**: `tools/gundem-bulten.py` `apify_items()` — `apify.aktif`, `apify.hesaplar` (15'erli `from:` OR grupları, son 24 saat, retweet/yanıt hariç), `apify.aktor` (varsayılan `apidojo~tweet-scraper`), token yalnız `APIFY_TOKEN` secret'ı ve `Authorization: Bearer` başlığıyla (URL'de değil). Beğeni sayısı modele bağlam olarak verilir. Sahte yerel sunucuyla denendi; **gerçek Apify aktörü/girdi alanları/fiyat doğrulanmadı** (Gemini'nin cevabından, kaynaksız). Apify kazıması X şartları açısından gri alan: yan hesap riski yok ama kural-dışılık Apify'a devrediliyor. Varsayılan kapalı, hesap listesi boş. İlk Actions çalıştırmasında günlüğe bak.

**Gündem etiketleri sadeleşti (#637)**: model her habere serbest etiket üretince 60+ etiket çıktı ve sayfayı kapladı. Artık betik etiketleri sabit listeden seçtirir/süzer (`ETIKETLER`: model, araştırma, araç, güvenlik, açık-model, donanım, uygulama, ses-görüntü, bilim; hiçbiri yoksa `diğer`), mevcut kayıtlar bu listeye eşlendi, arayüz en sık 10 etiketi sayıyla gösterir + «Daha fazla». Yeni etiket gerekirse `ETIKETLER`'e ekle. **Ders:** model çıktısındaki serbest sınıflandırma alanını sabit bir sözlükle sınırla, arayüzde de üst sınır koy.

**Gündem bülteni «herkesin konuştuğu» odağına çevrildi (#638)**: kullanıcı «yeni modeller, yeni mimariler, önemli gelişmeler, herkesin konuştuğu şeyleri hızlıca öğrenmek istiyorum» dedi. Yeni kaynaklar: **Hacker News** (resmî Firebase API, ilk 80 hikâye, ≥100 puan + yapay zekâ anahtar sözcüğü; puan/yorum sayısı modele bağlam), **Hugging Face trend modeller** (`/api/models?sort=trendingScore`) ve **günün makaleleri** (`/api/daily_papers`, oy sayısı). arXiv RSS çıkarıldı (hep boş geldi). Seçim: model her habere 1-10 `puan` verir, puana göre sıralanır, kaynak başına en fazla 4 kayıt (`secim_kaynak_basina`), aday havuzu kaynak başına 25 (`aday_kaynak_basina`). Prompt öncelik: yeni model/mimari/teknik/duyuru; ele: müşteri hikâyesi, tanıtım, eğitim yazısı. **Doğrulanmadı:** HN/HF uç noktaları canlı çalıştırılmadı (sahte yanıtla ayrıştırma denendi); ilk Actions çalıştırmasında günlükten kontrol et.

**Gündem: başlık↔bağlantı uyuşmazlığı hatası düzeltildi (#640)**: model, aday numaralarını yanlış eşliyordu (ör. «Qwen3.8-27B» başlığı NVIDIA robot yazısına gidiyordu) — ciddi doğruluk hatası. Düzeltme: adaylara kısa kod (`[ab7]`) verilir, model kodu `i` alanında aynen geri yazar; ayrıca `uyusuyor()` başlıktaki özel adların (büyük harfli/rakamlı sözcükler) adayın metninde/adresinde geçtiğini doğrular, uyuşmayan seçim atılır ve günlüğe yazılır. Önceki (uyuşmaz) kayıtlar silindi, `blog/gundem/index.json` sıfırlanıp yeniden üretildi. **Ders:** modelin sayısal indeksine güvenme; çıktıyı kaynağa karşı doğrula, doğrulanamayanı yayınlama.

## Bilgisayar bilimi alanı (`bilgisayar-bilimi/`) — başlangıç

Kullanıcı Crash Course Computer Science dizisinin konu sırasını temel alan bir alan istedi (ayrı klasör; "önce yol haritası + ilk 3 ders"). Transkript yok: konu sırası hafızadan, dersler kendi anlatımımızla; transkript gelirse yalnız özel kaynak olarak kullanılır, depoya konmaz. `bilgisayar-bilimi/index.html` tek dosya (yol haritası kartları + ders sayfası, `#ders=KEY` hash yönlendirme, ilerleme `localStorage bb_done`), ders içerikleri `lessons.js` (`window.BB_LESSONS[key]` = intro/story/real/what/sim(el)/ornek/test). Açık dersler: `early` (fark makinesi simülasyonu), `gates` (kapı laboratuvarı + yarım toplayıcı), `binary` (8 bit + metin→ikili). Yol haritasındaki diğer kartlar "yakında" (`ERAS` dizisi; yeni ders = `lessons.js`'e anahtar ekle, kart otomatik açılır). Ana sayfa gezegeni/kartı aktif, gezegen.html TV kanalı `cs` → `bilgisayar-bilimi/`, solucan deliği geçişi `bilgisayar-bilimi/` bağlantılarını da kapsar. AI sitesinin tam şablonu (8 aşama + bitirme testi havuzu + Keşif Defteri) henüz uygulanmadı; ortak motor ayrımı için acele yok. Dersler "ders" olarak tarihleri/adları hafızadan: sayfada "yaklaşık" notu var.

**Yol haritası kesinleşti (kullanıcının verdiği liste)**: 4 bölüm, 40 konu (1 Donanım ve tarih 10, 2 Yazılım ve temeller 10, 3 HCI/ağlar/internet 13, 4 YZ/robotik/gelecek 7). `ERAS` buna göre; açık dersler early, gates, binary, kalanı yakında. Listedeki video kimlikleri tutarsızdı (38-40 aynı), kullanılmadı.

**Bilgisayar bilimi yeniden tasarlandı (devre kartı teması)**: kullanıcı "AI sitesinden yararlan, harita nerede, ama birebir aynı olmasın, farklı bir dokusu olsun" dedi. Artık `bilgisayar-bilimi/` AI sitesinin iskeletini kullanır: `css/style.css` kopyası (aynı bileşenler: sidebar, `.tpl-cl`, `.pts`), `js/tree.js` = AI sitesindeki Yol Haritası motorunun kopyası (foreignObject kartlar, çağ bantları, kablolar, tam ekran/yön/boyut; `NODES/ERAS/ART` bilgisayar bilimi için değiştirildi, localStorage `bb_tt_done_v1/bb_tt_sub_v1`, `window.__ttMark/__ttDone`), `js/nodes.js` (40 ders listesi, sıra = kenar çubuğu), `js/app.js` (ders sayfalarını `lessons.js`'ten `.tpl-cl` aşamalarıyla üretir, hash yönlendirme), `css/cs.css` (ders içeriği bileşenleri `.cs` altında), `css/theme.css` (AYIRT EDİCİ KATMAN: koyu yeşil devre kartı + fosfor yeşili + JetBrains Mono, parşömen/bronz yok). 4 çağ: Donanım ve Tarih (t0-7), Yazılım ve Temeller (t8-13), Arayüzler ve Ağlar (t14-18), Yapay Zekâ ve Gelecek (t19-22). Kendi ART çizimleri 4 tane. Yeni ders: `lessons.js`'e anahtar ekle + `build_tree` düğümünde `tab` doldur (tree.js NODES'ta `tab:'KEY'`). AI sitesindeki tree.js değişirse buradaki kopya kendiliğinden güncellenmez (ortak motor ayrımı ileride).

**Bilgisayar bilimi — Çağ 1 ve Çağ 2 tamamlandı (20 ders)** (kullanıcı: "ilk iki çağı detaylıca başla ve bitir, AI dersimizdeki özenle"). Ders yapısı: Giriş, Hikâye, Gerçek Hayat, Nedir, Simülasyon, ➕ Ekstra, Örnek Çalışmalar, Test (10'luk havuzdan her seferinde 8 rastgele soru, şıklar karışık, `↺ Yeni sorular çek`) + keşif notu (`sci`, haritadaki bilgi panelinde). Çağ testleri: kenar çubuğunda her çağın son dersinin ardında `🏁` düğmesi (`EQ` sabiti `js/app.js`'te; modal, her dersten 2 soru, 14 soruluk karışık). Dosyalar: `lessons.js` (ilk 4), `lessons-a.js` (ilk 4'ün Ekstra/ek sorular/sci), `lessons-b.js` (alu, reg, cpu, instr, adv, early2; ortak `BBISA` mini işlemci: 8 bit komut op3 reg2 operand3), `lessons-c.js` (lang1, basics, algo, ds, turing), `lessons-d.js` (se, ic, os, stor, fs). Yeni ders: ilgili dosyaya `L.KEY={icon,title,lead,intro,story,real,what,sim(el),extra,ornek,test[],sci?}` ekle + `js/tree.js` NODES'ta o düğümün `tab:'KEY'`'ini doldur. Doğrulanan sayılar (Playwright): toplam programı 15/19 adım, çarpma 12, önbellek 56/64, SJF ort. bekleme 4,5 ↔ FCFS 8, Belady FIFO 3→9 4→10, disk 640/236/299, Collatz(6)=8, ikili+1=1100, Moore uydurması ≈2,2 yıl. **Tarihler/rakamlar hafızadan, derslerde "yaklaşık" notu var, kaynaktan doğrulanmadı.** Çağ 3 (HCI, ağlar, güvenlik) ve Çağ 4 (YZ, robotik) henüz "yakında".

## Fizik alanı (`fizik/`) — "evrenin başlangıcından her şeyin tane tane oluşumu" (kullanıcı)
Bilgisayar bilimi motorunun kopyası (`js/tree.js`, `js/app.js`, `css/style.css`+`cs.css`+`theme.css`; kozmik mor tema, çizimler Büyük Patlama/kuvvetler/nükleosentez vb.). 6 çağ, 28 ders (tümevarım: önce Alet Çantası — Newton, Enerji, Elektromanyetizma, Işık ve Görelilik, Kuantum — sonra evrenin kronolojisi): İlk An (Planck, Dört Kuvvet, Enflasyon, Madde/Karşıt Madde, Higgs, Kuarklar), Parçacıktan Çekirdeğe (Proton/Nötron, Nötrinolar, İlk Çekirdekler), İlk Işık ve Karanlık Madde (İlk Atomlar, Karanlık Madde, CMB, Yapı), Yıldızlar ve Elementler (6 ders), Gezegenler ve Zaman (Güneş Sistemi, Entropi, Kimyanın Fiziği, Evrenin Geleceği). **Yazılı ders: 14** (`lessons-a.js` alet çantası, `-b.js` ilk an, `-c.js` parçacık→çekirdek); kalan 14 "yakında". Kaynak: kullanıcının verdiği iki YouTube transkripti (Büyük Patlama belgeseli ve "ALL OF PHYSICS in 14 minutes"); dersler kendi cümlelerimizle yazıldı, transkript depoya KONMADI. Yeni ders: `lessons-*.js`'e `L.KEY={…}` ekle + `build_fz` benzeri düğümde (`js/tree.js` NODES) `tab:'KEY'` doldur. Sayılar (doğrulandı): γ(0,9c)=2,294; 1 g=21,5 kt; 4H→He-4 26,73 MeV; n/p(0,79 MeV)=0,196; T_ν=1,945 K; Y(1/6→150 sn)=0,247; e⁶⁰=1,14×10²⁶. Tarihler/rakamlar hafızadan, derslerde "yaklaşık" notu var. Planck sıcaklığı vb. kuramsal sınırlar "kuramsal" diye işaretli. Ana sayfada Fizik gezegeni aktif (`hid` kaldırıldı), gezegen.html TV'de `Fizik` kanalı (`fz`).

**Fizik — Çağ 3 «İlk Işık ve Karanlık Madde» yazıldı** (`fizik/lessons-d.js`: atom, karanlik, cmb, yapi) → yazılı ders toplam 18/28. İçerik büyük ölçüde Büyük Patlama videosunun ikinci yarısından (kendi cümlelerimizle): yeniden birleşme ≈380 bin yıl/≈3000 K, güvercin hikâyesi ve Penzias–Wilson (1978 Nobel), Dicke'in öngörüsü, 2,725 K, ΔT/T≈10⁻⁵, BAO ≈150 Mpc ≈490 milyon ışık yılı standart cetvel, Zwicky 1933 (Coma, ≈10×), Rubin dönüş eğrisi, MACHO/WIMP, karanlık madde ≈5,4× sıradan madde. Simülasyonlar: Saha iyonlaşma eğrisi (x=0,5 ≈3760 K, gerçek ≈3000 K notu), Wien/kırmızıya kayma, dönüş eğrisi + küme kütlesi (2,3×10¹⁴ M☉), şematik CMB haritası, kütleçekimli kümelenme oyuncağı (4×4 hücrede kontrast 0→≈0,29). Kozmoloji kavramları (Saha, Wien, 20,28·T³ foton yoğunluğu) Python/JS ile doğrulandı; dış kaynakla teyit edilmedi. Sıradaki 10 ders (yıldızlar ve gezegenler çağları) henüz «yakında». Kenar çubuğunda yeni çağ testi `💡 İlk ışık testi`.

## Gliese 667 Cc alanı (eski adı Medeniyet; klasör `medeniyet/`) — "bilinmeyen gezegende sıfırdan kurtuluş" (kullanıcı)
Kullanıcı «Sıfırdan Medeniyet İnşası» başlıklı bir belge yapıştırıp «bir yıldız daha ekle, o gezegene düşmüşüz, kurtulmaya çalışıcaz» dedi. Fizik motorunun kopyası (`js/tree.js`, `js/app.js`, `css/*`; kor/pas teması, kendi 4 çizimi, `MD_*` isim alanı, `md_*` localStorage), tek ders dosyası `lessons.js`. 5 çağ, 12 ders (sonradan ziraat, hijyen, ilac, asi eklendi — kullanıcı biyoloji/ziraat eksikliğini söyledi): butce (zaman/kalori bütçesi, 66.000 saat), demir (bloomery, 94 kg kömür/14 kg demir), olcum (Whitworth üç plaka, eğrilik modeli), kimya (kurşun odalar asidi, seyreltme, cam tavlama), radyo (triyot, iyonosfer, dBm), roket (Tsiolkovsky + kademe), hesap (6·N·D, ENIAC), kurtulus (Friis bağlantı bütçesi). Ana sayfada yıldız `md` (`ff:.95`), kart ve `gezegen.html` TV kanalı (`md`) var; solucan deliği izin listesine `medeniyet/` eklendi.
Kullanıcı «Sıfırdan Medeniyet İnşası» başlıklı bir belge yapıştırıp «bir yıldız daha ekle, o gezegene düşmüşüz, kurtulmaya çalışıcaz» dedi. Fizik motorunun kopyası (`js/tree.js`, `js/app.js`, `css/*`; kor/pas teması, kendi 4 çizimi, `MD_*` isim alanı, `md_*` localStorage), tek ders dosyası `lessons.js`. 4 çağ, 8 ders: butce (zaman/kalori bütçesi, 66.000 saat), demir (bloomery, 94 kg kömür/14 kg demir), olcum (Whitworth üç plaka, eğrilik modeli), kimya (kurşun odalar asidi, seyreltme, cam tavlama), radyo (triyot, iyonosfer, dBm), roket (Tsiolkovsky + kademe), hesap (6·N·D, ENIAC), kurtulus (Friis bağlantı bütçesi). Ana sayfada yıldız `md` (`ff:.95`), kart ve `gezegen.html` TV kanalı (`md`) var; solucan deliği izin listesine `medeniyet/` eklendi.
**Belgedeki hata (derste açıkça gösteriliyor):** 144 MHz'de alıcı çanak kazançları (2 m≈27, 10 m≈41, 70 m≈58 dBi) formülle ~20 dB fazla; doğrusu ≈7,0 / 21,0 / 37,9 dBi → SNR GEO 46,3 (belge 66,2), Ay 39,7 (59,7), 1 AU yalnız 4,8 dB (24,8). Roket tablosunun üst ucu (341,4 ton) yeniden üretildi, alt ucu (186,7 t) üretilemedi. Diğer sayılar (FSPL, gürültü tabanı −151, ENIAC 761.000 yıl, kömür 13.429 kg) birebir çıktı. Tarih/ayrıntılar belgeden; "yaklaşık/belgeye göre" notları sayfada. Yeni ders: `lessons.js`'e `L.KEY={...}` + `js/tree.js` NODES.

**Güncelleme:** yıldız adı «Gliese 667 Cc» (kullanıcı NASA tarzı garip ad istedi; URL `medeniyet/` kaldı). 16 ders: enerji (dinamo/rüzgâr/akü), isi (Carnot, buhar/Stirling), konum (enlem/boylam/saat hatası), islemci (röle→tüp→transistör, hesap bütçesi) eklendi — kullanıcı «pil, işlemci, enerji yok; en önemli buluşları düşün» dedi. Çağlar: Hayatta kalma t0-1, Atölye/enerji/kimya t2-4, Sağlık t5-6, Haberleşme/konum/hesap t7-8, Kurtuluş t9. Röle/transistör yapım saatleri varsayımdır (derste yazılı).

**Ana sayfa mobil düzeltmesi**: ≤600 px'te göz canvas'ı hero kenarında kırpılıyordu (R=.42W → 2.4R>W), göz fazla yassıydı, Koordinat düğmesi alt yazıyı örtüyordu. Artık `RY` mobilde .6, `R=.35W` ve `R≤gap/(2·RY·1.25)` (alt yazıyla örtüşmesin), hero `min-height:700px`/alt padding 70, `#skyBtn` yalnız 🔭 simgesi. Masaüstü değişmedi.

**Avalon gemisi (ana sayfa)**: kozmos canvas'ında (supernova bloğunun yanında) ~45–90 sn'de bir, 34 sn'de ekranı yatay geçen küçük yolcu gemisi (ince gövde, dönen iki halka, motor izi, küçük boy (28 px, mobil 20 px); `av/nextAv`). Kendi çizimimiz, `prefers-reduced-motion`'da yok.

**Mobil yıldız ölçeği**: ≤600 px'te alan yıldızları yarı boyutta (`MS=.5`, `--sz` build()'te yazılır), derinlik büyümesi ×.55, yörünge hızı ×1,7 (küçük yörüngede yavaş görünüyordu). Masaüstü değişmedi.

**Hareketi-azalt modunda yörünge (ana sayfa)**: telefonda «animasyonları kaldır»/pil tasarrufu `prefers-reduced-motion` açtırınca yıldızlar HİÇ dönmüyordu (loop tek kare çiziyordu). Artık loop her zaman çalışır; yörünge/toz/hata yıldızı `MV=reduce?.6:1` hızıyla döner, parlak efektler (şimşek, süpernova, gemi) reduce'ta kapalı kalır.

**Fizik yol haritası = evrenin zaman çizelgesi (`fizik/js/timeline.js`, `fizik/css/timeline.css`)**: kullanıcı «fizik için daha görsele dayalı sistem; haritayı zamansal timeline yap, alet çantası ayrı yerde, arka plan siyah ve yıldızlı, Big Bang'ten beri ne oluyor yazımsal anlayalım» deyip 4 kozmik zaman çizelgesi görseli verdi (dikey huni, NASA tarzı yatay koni + dilimler, kırmızıya kayma ekseni, sıcaklıklı daireler). `#model-yol` artık: siyah uzay kutusu (`#fzSpace`, kanvasta titreşen yıldızlar + soluk bulutsu), üstte ilerleme + «▶ Sıradaki», **🧰 Alet Çantası rafı** (5 temel ders; üstüne gelince kullanıldığı dönemler yanar), **genişleyen koni** (Büyük Patlama parıltısı → bugün; monoton kübik kenar, renk degradesi beyaz→turuncu→mor→mavi; yatayda yana kaydırılır/fareyle sürüklenir, ≤720 px'te dikey) ve 13 dönem dilimi (elips içinde dönemin küçük çizimi: köpük, enflasyon halkaları, Higgs, kuark plazması, nötrino izleri, çekirdekler, CMB benekleri, kozmik ağ, ilk yıldızlar, galaksiler, karanlık enerji okları, Güneş sistemi, sarmal galaksi), dilim üstünde zaman + sıcaklık, altında kısa anlatım + o dönemin ders çipleri (✓ tamam / ▶ sıradaki / yakında). Dileme tıkla → ayrıntı paneli: Zaman, Sıcaklık, Boyut (≈2,725 K ÷ T), z, **kozmik takvim** (13,8 milyar yıl = 1 yıl), 🔭 Ne oluyor (2–3 paragraf), 🧱 Ne oluştu, 🔎 Nereden biliyoruz, ⚠️ not, dersler ve aletler; ◀ ▶, «▶ Zamanda yolculuk» (7 sn'de bir sonraki dönem), «📜 Hikâyenin tamamını oku» (13 dönem alt alta), ⛶ tam ekran. Mobilde ayrıntı seçilen dönemin hemen altına açılır. Eski ağaç «🌳 Ders ağacı» görünümünde duruyor (`tree.js` ilk açılışta yüklenir). İlerleme aynı anahtar (`fz_tt_done_v1`): `timeline.js` app.js'ten ÖNCE yüklenir ve `__ttMark/__ttDone`'u tanımlar (ders sayfasındaki «tamamladım» düğmesi ilk açılışta doğru durumu gösterir; ağaç yüklenirse onunkiler geçerli olur, zaman çizelgesi her dönüşte localStorage'dan okur). Dönem → ders eşlemesi `EP[].lessons`, alet → dönem `EP[].tools`; yeni ders eklenince ilgili dönemin `lessons` dizisine ekle. Sayılar/tarihler hafızadan, sayfada «yaklaşık, kuramsal» notu var. **Ders**: aynı seçiciyi (`.fz-chips`) hem listede hem ayrıntı panelinde kullanınca `querySelectorAll` ikisini de yakaladı ve ayrıntıdaki `data-ch`'siz kopya `EP[NaN]` hatası verdi; ilk render'da panel boş olduğu için görünmedi, yalnız tıklayınca çıktı → öznitelikli seçici (`[data-ch]`) kullan ve etkileşimi Playwright'ta `pageerror` ile dene.

**Avalon: kütleçekim sapanı (ana sayfa)**: kullanıcı «Avalon dıştan merkeze çekilsin, sapan etkisiyle ivmelenip farklı yöne gitsin; yakıtı azalmış, az enerjiyle yörüngeden ivme kazanacak (Interstellar, Voyager gibi)» dedi. Düz geçiş yerine gerçek fizik: merkez = `.core` (göz), periapsis = `#bhCore` genişliği × 0,2 (55–320 px), ters kare çekim (`GM` periapsis hızından türetilir), 8 alt adımlı Euler; gemi yavaş (D0/26 px/sn) ve bağlı (eliptik) yörüngeyle düşer, en yakın noktayı geçerken 0,7 sn'lik küçük itiş (Δv = 0,32·v_p, alev büyür) — Oberth etkisi — ve kaçış hızını aşıp çok daha hızlı çıkar (ölçüldü: masaüstü 41 → 113 px/sn, mobil 22 → 119). Gemi hız yönüne döner, arkasında soluk yörünge izi, itiş anında 4 sn «son yakıt · kütleçekim sapanı» etiketi; göz ekranda değilse kalkış ertelenir. Test kancası `window.__avalon.get()/go()`. Not: sabit bir kütle etrafında itişsiz sapan hızı değiştirmez (yalnız yön); gerçek Voyager kazancı gezegenin hareketinden gelir — burada hız kazancını küçük itiş + Oberth sağlar. **Ders**: `.core` 10×10 px'lik bir sarmalayıcıymış, görsel boyut `#bhCore`'da; boyut ölçerken çizilen öğeyi ölç.

**Commit gezegeni (ana sayfa)**: kullanıcı «bir yıldızın etrafında dönen, adı commit sayımız olan bir gezegen» istedi. `FIELDS`'te `k:'cm'` (yeşil, `ff:.85`, `f:.71`): adı canlı commit sayısı — sayfa açılınca GitHub API (`/commits?per_page=1&sha=main`, `Link` başlığındaki `rel="last"` sayfası) sorgulanır, hata/limit olursa yedek sabit sayı (728, `git rev-list --count origin/main`) kalır; üstüne gelince «N commit» kartı, tıklayınca yeni sekmede commit geçmişi (`ext:1` → `target=_blank`). Yedek sayıyı ara sıra güncelle. Not: depo klonu sığ (shallow) olabilir; gerçek sayı için `git fetch --unshallow`.

**Commit gezegeni artık Yapay zekâ yıldızının uydusu**: kullanıcı «yeşil olmaz, gezegen ışığı yansıtır, yıldız gibi görünmesin; Yapay zekâ yıldızının etrafında hem merkez hem yıldız etrafında dönsün (Dünya gibi)» dedi. `FIELDS`'te `par:'ai'` → `draw()` içinde uydu dalı: konum = ebeveyn `q` + elips (`r=56px×ebeveyn ölçeği`, yassı 0,42), hızlı dönüş; ebeveyn yıldız zaten merkez etrafında döndüğü için iki yörünge birleşir (ebeveyn dizide ÖNCE gelmeli, `F.q/F.sc` her alan için saklanır). Görünüş `.pl.cm .pb`: kendi ışığı/halesi yok, gri-mavi küre, aydınlık yüz `--lx/--ly` ile **ebeveyn yıldıza** dönük (öbür yıldızlarda merkeze dönük), arka yüz karanlık. **Ders**: renkli parlak daire = yıldız; gezegen için ışığı yansıtan, gölgeli yüzü olan donuk küre çiz.

**Gliese 667 Cc kapısı KİLİTLİ (kullanıcı, 2026-11-28)**: içerik (`medeniyet/`, 16 ders) silinmedi ama giriş noktaları kapatıldı: ana sayfada yıldız `lock:1` (tıklanmaz, kartta «🔒 Kilitli», tıklayınca «kapı şimdilik kilitli»), alanlar listesinde «KİLİTLİ» kartı (bağlantısız), `gezegen.html` TV'de kanal «Gliese 667 Cc 🔒» (toast, yönlendirme yok). Yeniden açmak için: `index.html` FIELDS `md` kaydına `act:1,href:'medeniyet/',cta:'Hayatta kal →'` ekle (`lock` sil), alan kartını `fcard` + `<a class="btn p" href="medeniyet/">` yap, `gezegen.html` CH kaydını `['Gliese 667 Cc','md']` yap. Not: `medeniyet/` adresi doğrudan yazılırsa hâlâ açılır (statik site; gerçek erişim kısıtı yok).

**Şifreli sayfa (`h26a829/`)**: depoda yalnız kilit ekranı (`index.html`) ve `kasa.json` (AES-GCM; anahtar = koordinattan PBKDF2) var. Kullanıcı bölümün **adının ve ne işe yaradığının depoda görünmesini istemiyor**: bunları, içindeki başlıkları ve koordinatı koda, notlara, commit ya da PR metnine YAZMA (commit mesajı "şifreli sayfa güncellendi" yeter). Ayrıntılı not kasanın içindeki `NOT.md`'de. Düzenleme: `KASA_KEY="ss dd sn +dd dd" node tools/kasa.js ac KLASOR` (depo dışı) → değiştir → `… kapat KLASOR` → yalnız `kasa.json`'ı commit'le. Anahtar kullanıcıda, gerekirse sor. Kilit ekranı `localStorage erdem_sky2`'deki koordinatları dener (ana sayfadan girince sormadan açılır). Koordinatın gücü sınırlı (üstteki gökyüzü notuna bak): gerçekten hassas şey koyma. Yeni saklı nesne: `node tools/sky-encrypt.js --ekle yeni.json`.

**Ana sayfa gökyüzü çeşitlendi (uzak gök cisimleri)**: kullanıcı "hiç pulsar yok, kara delik kaynaklı kütleçekim merceklenmesi yok, çeşitlendirelim" dedi. Kozmos canvas'ında (`index.html`, `uzakKur()`/`uzak()`): **mercekleyen kara delik** (nokta mercek denklemi θ = (β ± √(β²+4θ_E²))/2: arkadaki her yıldız kayar + içte ikinci görüntü. **Kendisi ÇİZİLMEZ** (kullanıcı: "top gibi gözükmesin, varlığını merceklemeden anlayalım"): ~150 sn'lik küçük elipste yavaşça sürüklenir, yolun arkasında sabit duran üç gökada önlerinden geçerken yaya / Einstein halkasına dönüşür; saklı nesneler de `buk()` ile aynı mercekten geçer), **pulsar** (3,4 sn, dönen iki ışın), gezegenimsi bulutsu, küresel küme, çift yıldız (ortak kütle merkezi), arada bir geçen kuyruklu yıldız (kuyruk gözden uzağa bakar). Konumlar `UZ` (mobil/masaüstü ayrı), kaydırınca `yer()` ile sarılır; hareketi-azalt modunda durağan, kuyruklu yıldız yok. Test kancası `window.__gok.yer(k)/kuyruklu()`. Eski kapalı kara delik çizimi (`bh()`, `band`) silindi. Yeni cisim eklerken küçük ve sönük tut (göz ve yazılar öne çıksın), saklı nesnelerin üstüne koyma.

**Looped transformer turu düzeltildi + genişledi (10 → 15 durak)**: M. Grootendorst'un görsel rehberi (kullanıcı PDF'ini verdi) ile karşılaştırınca bizde bir YANLIŞ çıktı: Inkling 2 Mini'de 2. ve 3. tur, önceki turun çıktısından değil **yeniden Prelude çıktısından** başlar; önceki turun bilgisi yalnız mesaj kapılarından (Q, K, V, MoE için ayrı dört rank-64 kapı, eğitim başında f=g=0) girer. K1, K2, L2 buna göre düzeltildi (Inkling turu K1/K2'yi paylaşır). Yeni sahneler (`LOOPT`): L3 düz tekrar neden bozulur (2 sayılı gerçek hesap), L4 fazla tur neye yarar (bilgi ↔ bilgiyi işleme), L6 erken çıkış, L7 önbellek çözümleri, L8 Inkling ↔ GLM-5.4. Çizimler bizim, kaynak sahnede yazılı. **Ders**: şemada görmediğimiz bir akışı («her turun çıktısı sonrakinin girdisi») varsayıp işaretsiz yazma; varsayımsa † koy.

**Animasyon turlarını gözden geçirme yöntemi (#738, #739)**: hata taraması (NaN/pageerror) çakışan yazıyı, yanlış anlam veren oku ve anlaşılmayan sahneyi yakalamaz. Her durağı iki anda (yarı ve son) görüntüleyip GÖZLE bak. Geçiş/süre `mkTour`'da: yol haritası söner, sonra sahne belirir; adımlı sahnelerin süresi `SURE` tablosunda (anahtar = sahnenin `tag`'i; tag değişirse tabloyu da değiştir). «Hiç anlamadım» denen sahne (L3, iki boyutlu nokta grafiği) tek sayılı çubuklarla yeniden yazıldı. **Ders**: soyut grafik yerine tek bir sayının adım adım değişimini göster.

**Looped tur 15 → 18 durak (#740)**: kullanıcının sohbette takıldığı üç nokta sahne oldu: L10 (Prelude'da mesaj kapısı yoksa katmanın bulduğu kime gider: kart ⊕ ↔ derinlik karışımı ↔ mesaj kapısı), L9 (kartın «boyu» = ses düzeyi, anlam değil; L3'ten önce gelir), L11 (tur ≠ eğitim, 36 ayrı katman, 10 tur). Coda'nın tanımı K1 metninde. Durak eklerken güncellenecekler: `ORD`, `SCN`, `SHORT`, `CRUMB`, `COLS`, `SURE`, `liveIntro`, `#pick` düğmesi, index.html kartı.

**Site denetimi düzeltmeleri (#759)**: (1) `yapay-zeka/js/formul-tembel.js`: MathJax açılışta sayfayı dizmez; formül ekrana ~900 px yaklaşınca dizilir, `MathJax.typesetPromise([öğe])` görünmeyen öğede bekletilir, bütün işler tek kuyrukta (yükleme 6,8 → 1,6 sn, DOM 327 bin → 47 bin). Yeni kodda aynı çağrıyı kullan, ek iş yok. (2) `js/ortak.js` (kök; dört alan): telefonda kapalı «☰ Dersler» menüsü, altı başlık türüne klavye desteği (`.kb-ac`, aria-expanded), bulunamayan ders bildirimi. (3) `tools/paylasim.js`: her ders/yazı için önizlemeli paylaşım adresi `ders/KEY/`, `blog/SLUG/` + `img/paylasim/*.jpg`. **Yeni ders eklenince `D` tablosuna satır ekle, yeni yazı yayınlanınca betiği çalıştır**; paylaşımda bu adresleri ver. (4) `404.html`, `robots.txt`, `sitemap.xml`, `_config.yml` (`exclude`: CLAUDE.md, tools ve deneme görüntüleri yayına çıkmaz; depo yine herkese açık). (5) Gündem 30'ar kart + arama. (6) Mobil ızgaralarda `1fr` değil `minmax(0,1fr)` yaz: `1fr` geniş tabloyla büyür, `.tpl-cl{overflow:hidden}` keser. **Ders**: DOM/yükleme süresini ölçmeden sayfaya içerik ekleme; açılışta bütün sayfayı işleyen kütüphaneler sayfa büyüdükçe sessizce ağırlaşır.
