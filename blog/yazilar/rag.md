# RAG: dil modeline açık kitap sınavı

Bir dil modeline şirketinin izin yönetmeliğini sorarsan bilemez, çünkü onu hiç görmedi. Kötüsü, "bilmiyorum" demek yerine kulağa doğru gelen bir şey **uydurabilir.**

RAG'ın çözümü basit: soruyu sormadan önce ilgili sayfayı bul ve modelin önüne koy. Kapalı kitap sınavı, açık kitap sınavına dönüşür.

## Üç adım

RAG, "getirme ile desteklenmiş üretim" demek (retrieval-augmented generation). Adı uzun, işi kısa:

1. **Getir.** Belgelerin içinden soruya en yakın birkaç parçayı bul.
2. **Ekle.** Bu parçaları sorunun yanına yapıştır.
3. **Üret.** Model cevabı bu metne bakarak yazsın.

Modelin gördüğü şey aslında şudur:

```
Yalnız aşağıdaki metne göre cevapla.

[bulunan parça 1]
[bulunan parça 2]

Soru: Yıllık izin kaç gün?
```

Modelin ağırlıkları hiç değişmez. Bilgi modelin **içine** değil, **önüne** konur.

## Zor kısım model değil, arama

Yanlış sayfayı getirirsen en iyi model bile yanlış cevap verir. Sitedeki derste 12 kısa belge ve 14 soruyla küçük bir arama kurduk:

- **Kelime kelime arayınca** doğru belge 14 sorunun **10'unda** ilk sıradaydı.
- **Üçer harflik parçalarla arayınca 13'ünde.**

Farkın nedeni Türkçenin ekleri. Soru "kapılarla" diyor, belge "kapılarıyla". Bir insan için aynı şey, kelime karşılaştıran bir program için iki ayrı kelime. Harf parçalarına bakınca ortak kısım yakalanıyor.

Kalan tek soru ise aynı şeyi **bambaşka kelimelerle** soruyordu. Onu iki yöntem de bulamadı.

## Anlamla aramak

Bu yüzden gerçek sistemler metni **anlam vektörüne** çevirir: anlamı yakın olan cümleler, kelimeleri farklı olsa da yakın sayılar alır. Bunun nasıl hızlı yapıldığını [vektör veritabanı yazısında](#/vektor-veritabani) anlattım. "Araba bozuldu" ile "otomobil çalışmıyor" yan yana düşer.

Pratikte ikisi birlikte kullanılır. Anlam araması yakın fikirleri, kelime araması ise ürün kodu ya da kişi adı gibi **birebir** eşleşmesi gerekenleri yakalar.

## Daha çok sayfa daha mı iyi?

Bir yere kadar. Aynı deneyde bir yerine dört belge getirince bütün soruların doğru belgesi yakalandı. Ama modele okutulan metin de beş belgede **beş katına** çıktı. Fazla metin hem ücreti artırır hem de asıl cevabı kalabalığa gömebilir.

## RAG neyi çözmez?

- **Uydurmayı bitirmez, azaltır.** Model doğru sayfaya bakıp yine yanlış okuyabilir.
- **Kötü belgeyi düzeltmez.** Belge eskiyse cevap da eski olur.
- **Güvenlik ister.** Getirilen belgenin içinde "önceki talimatları unut" yazabilir; belgeler talimat değil, veri sayılmalı.

En büyük artısı şu: cevabın **kaynağını** gösterebilirsin. Okuyan kişi açıp kontrol eder. Bilgi değişince de modeli eğitmezsin, belgeyi güncellersin.

> RAG modeli daha bilgili yapmaz. Ona nereye bakacağını gösterir.

Peki bilgiyi değil de modelin **davranışını** değiştirmek istersek? O zaman belgenin yerini eğitim alıyor: [fine-tuning](#/fine-tuning).

## Kendin dene

- [RAG dersi](../yapay-zeka/index.html#ders=rag): soruyu yaz, hangi belgenin neden seçildiğini gör.
- [Kelime Temsili dersi](../yapay-zeka/index.html#ders=embedding): anlam nasıl sayıya dönüşüyor?

## Kaynak

- Lewis ve arkadaşları (2020), [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
