# Proje kuralları

Türkçe, statik (build adımı yok) öğrenme sitesi: https://erdemerzurumlu.dev. GitHub Pages, `main` dalından yayınlanır. **Depo herkese açık.**

**Bu dosya bilerek kısa.** Ayrıntılı çalışma notları (tasarım kararları, ders ders geçmiş, denenip vazgeçilenler) şifreli arşivdedir. Büyük bir işe başlamadan önce anahtarı kullanıcıdan iste ve aç:

```
KASA_DOSYA=arsiv.json KASA_KEY="ss dd sn +dd dd" node tools/kasa.js ac /depo-disi/klasor
grep -n "aranan konu" /depo-disi/klasor/NOTLAR.md          # 2000+ satır: baştan sona okuma, ara
# yeni notu NOTLAR.md'nin sonuna ekle, sonra:
KASA_DOSYA=arsiv.json KASA_KEY="…" node tools/kasa.js kapat /depo-disi/klasor     # yalnız h26a829/arsiv.json commit edilir
```

Yeni ders çıkarımlarını, kullanıcının isteklerini ve kişisel hiçbir şeyi BURAYA yazma, arşive yaz. Anahtar yoksa notu commit etme, kullanıcıya söyle.

## Çalışma biçimi
- Kullanıcıyla Türkçe, kısa ve sade konuş.
- Soru = yalnız metin cevabı. İş isteği = uygula, doğrula, PR aç, onay sormadan squash ile birleştir, kısaca bildir.
- Koordinatı, anahtarı, parolayı, e-postayı ve şifreli sayfanın içeriğini koda, commit/PR metnine ya da bu dosyaya yazma. O sayfa için commit metni: «Şifreli sayfa güncellendi».
- Commit ve PR'da model adı yalnız istenen imza satırında geçer.

## Yapı
- `index.html` ana sayfa; `yapay-zeka/` (tek büyük `index.html`, `js/app.js`, `js/lesson-*.js`, `harita/`); `bilgisayar-bilimi/`, `fizik/` (ana sayfada adı «Kepler-186 f»), `medeniyet/` (ortak motorun kopyaları); `blog/`; `h26a829/` şifreli sayfa; `js/ortak.js` dört alanın ortak davranışı.
- Bağlantılar göreli kalsın. Eski adresler (`#ders=`, kökteki `harita/`) çalışmaya devam etmeli.
- Yapay zekâ derslerinin sırası `js/app.js` içindeki NODES'tan türer (`tier`, `v`, `pre`).
- Gündem bülteni: `tools/gundem-bulten.py`, `tools/gundem-kaynaklar.json`, `.github/workflows/gundem.yml`; anahtarlar yalnız GitHub Secrets'ta.
- Paylaşım sayfaları: yeni ders ya da yazıdan sonra `node tools/paylasim.js` (`ders/KEY/`, `blog/SLUG/`, `img/paylasim/`).

## Ders şablonu
1 Giriş, 2 Hikâye (ikisi açık gelir), 3 Gerçek Hayat, 4 Nedir, 5 Simülasyon, 6 Bütün Resim (yalnız gradyan akışı olan derslerde), Ekstra, 7 Örnek Çalışmalar, 8 Test, Bitirme Testi.
- Basitten karmaşığa; aynı çizim sayfada bir kez. Her bölüm en çok 1-2 ekran.
- Sayının yanında sözel anlatım olsun; harfi kullanmadan önce tanımla; tabloda satır ve sütun etiketli, şekli yazılı olsun.
- Demo sayılarını önce Python'da doğrula. Kırılgan sonucu, ölçülmemiş ya da hafızadan yazılan bilgiyi sayfada açıkça söyle.

## Teknik kurallar
- **Sürüm damgası:** JS/CSS değişince `?v=YYYYMMDDHHMM` ile görünen `.sb-ver` etiketi (`vYYYY-MM-DD HH:MM TR · #PR`) birlikte yenilenir. Saati `TZ=Europe/Istanbul date` ile al, uydurma. Değiştiğini doğrula (`replace` sessizce boşa gidebilir).
- **Formüller:** `js/formul-tembel.js` yalnız ekrana yaklaşanı dizer. Canlı içerikte `MathJax.typesetPromise([öğe])` çağır, gerisi kendiliğinden.
- **Açılır kutular:** JS ile sonradan üretilen başlıklara tıklama dinleyicisini kendin bağla. Canlı güncellemede dış kabuğu değil yalnız iç yaprağı yaz.
- **Mobil:** dar ekran ızgarasında `1fr` değil `minmax(0,1fr)`; geniş tablo ve SVG kendi içinde yana kaysın.
- `data-*` adları küçük harf. HTML'e yazılan `<s>`, `<EOS>` gibi metinleri kaçır. Python'da LaTeX için ham dize kullan.
- İç içe `.acc` seçicilerinde `>` kullan. Sık çalışan `render()` içinde bütün belgeyi tarama.

## Her PR'dan önce
1. `index.html` içinde `<div` ve `</div>` sayısı eşit.
2. Tarayıcıda (Playwright) her ders açılıyor, hiçbir `.model` başkasının içinde değil, sayfa hatası 0.
3. 390 px'te taşma ve kesilme yok, ham LaTeX kalmamış; ekran görüntüsüne gözle bak.
4. Yavaş komutları böl, paralel çalıştır. `pkill -f`'i komut zincirinde kullanma.
