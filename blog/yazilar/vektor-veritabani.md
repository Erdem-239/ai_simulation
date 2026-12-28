# Vektör veritabanı, dil modeline doğru belgeyi nasıl buluyor?

"Arabam çalışmıyor" yazıyorsun. Doğru belgede ise "araç marş almıyorsa aküyü kontrol edin" yazıyor. Ortak tek kelime yok. Yine de iyi bir arama onu buluyor. Nasıl?

## Anlamı bir adrese çevirmek

Bunun için metin bir sayı listesine çevrilir. Buna **vektör** denir. Birkaç yüz, bazen birkaç bin sayıdan oluşur ve metnin anlamının **haritadaki adresi** gibi düşünülebilir. Yakın anlamlar haritada yakın düşer: "araba" ile "araç" komşu, "araba" ile "pasta" uzaktır.

Arama da basitleşir: sorunun adresini bul, **en yakın komşuları** getir. Bu adresleri saklayıp en yakınını hızlıca bulan sisteme **vektör veritabanı** deniyor.

## Sorun: herkese tek tek bakmak

En dürüst yol, sorunun adresini bütün belgelerle karşılaştırmak. Sonuç kusursuz ama iş, belge sayısıyla birlikte büyür. Yüz bin belgede yüz bin karşılaştırma, yüz milyonda yüz milyon.

Kütüphanede kitap ararken bütün kitaplara bakmazsın. Önce **doğru rafa** gidersin.

## Raf raf aramak

Denedim. 100.000 yapay vektör ürettim ve onları birbirine yakınlığına göre 300 rafa ayırdım. Her aramada önce en uygun rafları seçtim, sonra yalnızca oradakilere baktım. Ölçtüğüm şey: gerçek en yakın 10 komşunun kaçını buldu?

- **1 raf:** vektörlerin %0,7'sine baktı, komşuların **%95'ini** buldu.
- **10 raf:** %3,7'sine baktı, **%98'ini** buldu.
- **30 raf:** %10'una baktı, **%99,6'sını** buldu.

![Baktığı vektör oranı ve bulduğu komşu oranı: 1 rafta %0,7'ye bakıp %95, 30 rafta %10'a bakıp %99,6](yazilar/img/vektor-raf.svg)

İşin yüzde birinden azını yapıp sonucun neredeyse tamamını almak. Karşılığında küçük bir şey veriyorsun: **bazen en iyi komşuyu kaçırıyorsun.** Bu yüzden bunlara "yaklaşık" arama deniyor.

(Benim verim zaten kümeler hâlindeydi. Gerçek metinler daha dağınık olabilir, o zaman aynı başarı için daha çok rafa bakmak gerekir.)

## Bir başka yol: tanıdık tanıdığa sormak

Çok kullanılan ikinci yöntemin adı **HNSW.** Her vektörü birkaç yakın komşusuna bağlar. Arama bir noktadan başlar ve her adımda hedefe daha yakın olan komşuya atlar. Üst katmanlarda uzun sıçramalar, alt katmanlarda ince ayar var. Şehirler arası otoyoldan çıkıp mahalle arasına girmek gibi.

## Sınırlar

- **Yakın olmak doğru olmak değildir.** "İzin alabilirim" ile "izin alamam" haritada birbirine çok yakın düşebilir.
- **Harita kadar iyidir.** Adresi veren model Türkçeyi zayıf biliyorsa arama da zayıf olur.
- **Tam eşleşmede zayıftır.** Ürün kodu ya da isim arıyorsan eski usul kelime araması daha güvenli. Pratikte ikisi çoğu zaman birlikte kullanılır.
- **Her projeye gerekmez.** Birkaç bin belgen varsa hepsine tek tek bakmak bugünün bilgisayarları için kolay bir iş.

> Vektör veritabanı cevabı bilmez. Cevabın durduğu yere en yakın rafı gösterir.

## Kendin dene

- [Vektör ve Nokta Çarpım dersi](../yapay-zeka/index.html#ders=vektor): iki kelime ne kadar yakın? Okları kendin çevir.
- [Kelime Temsili dersi](../yapay-zeka/index.html#ders=embedding): anlam haritası nasıl öğreniliyor?
- [RAG dersi](../yapay-zeka/index.html#ders=rag): bulunan belge modele nasıl veriliyor?

## Kaynaklar

- Malkov, Yashunin (2016), [HNSW: yaklaşık en yakın komşu araması](https://arxiv.org/abs/1603.09320)
- Johnson, Douze, Jégou (2017), [Billion-scale similarity search with GPUs](https://arxiv.org/abs/1702.08734)
- Raf deneyini kendim yaptım: 200 arama, 64 sayılık yapay vektörler.
