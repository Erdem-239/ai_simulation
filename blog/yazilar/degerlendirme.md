# Benchmark'lar en iyi dil modelini gerçekten gösteriyor mu?

Yeni bir model çıkıyor, tabloda rakibini üç puan geçiyor ve "en iyisi bu" deniyor. Peki o üç puan gerçek mi, yoksa şans mı?

## Aynı model, farklı not

Gerçek başarısı tam **%72** olan hayali bir model düşün. Onu farklı uzunlukta sınavlara soktuk:

![Gerçek başarı yüzde 72. 20 soruda ölçülen 60, 100 soruda 72, 500 soruda 71,4, 2000 soruda 73,4. Hata payı soru sayısı arttıkça daralıyor](yazilar/img/degerlendirme-aralik.svg)

20 soruluk sınavda **%60** aldı. Model kötü olduğu için değil, o gün denk gelen sorular yüzünden. 2.000 soruda bile not birkaç puan oynayabiliyor.

Kaba kural: soru sayısını **dört katına** çıkarırsan belirsizlik ancak **yarıya** iner.

## Üç puanlık fark

Şimdi iki model alalım: A'nın gerçek başarısı %72, B'ninki %75. B gerçekten daha iyi. Sınavı 500 kez tekrarladık. B'nin daha yüksek not alma oranı:

- **50 soruda:** %60. Yazı turadan biraz iyi.
- **200 soruda:** %76.
- **1.000 soruda:** %94.

Yani küçük bir sınavda **daha kötü model sık sık birinci çıkıyor.** Tabloda soru sayısı ve hata payı yoksa küçük farklara güvenme.

## Aynı model, farklı başlangıç

Sitedeki minik GPT'yi 12 farklı rastgele başlangıçla eğittik. Dokuzu eğitimdeki 80 toplamın **hepsini** doğru yaptı. Hiç görmedikleri 20 toplamda ise biri **20'de 20** aldı, biri **20'de 2.**

Aynı kod, aynı veri, aynı eğitim puanı. Bir model tek denemeyle ölçüldüyse, gördüğün puan şanslı bir başlangıç olabilir.

## Sınav soruları sızdıysa

Modeller internetten öğreniyor, sınav soruları da çoğu zaman internette. Gerçek becerisi %60 olan bir modele, soruların %30'unu önceden gösterdiğimizi varsaydık. Sınavda **%71** aldı. Yalnızca görmediği sorulara bakınca gerçek not ortaya çıktı: **%59.**

Buna sızıntı deniyor ve dışarıdan bakınca başarıdan ayırt edilemiyor.

## Bir sayı görünce sor

- **Kaç soru?** Elli soruluk bir test, küçük farkları göremez.
- **Kaç kez eğitildi?** Tek çalıştırmanın sonucu şansa bağlı olabilir.
- **Kaç deneme hakkı?** On denemesinden üçü doğru olan bir model tek denemede %30 alır. O on cevaptan rastgele beşini çekip "biri tutarsa say" dersen aynı model **%92** olur.
- **Kim ölçtü?** Modeli satan mı, bağımsız biri mi?
- **Hangi araçlarla?** Aynı model farklı bir düzenekte farklı sonuç alıyor.
- **Benim işime benziyor mu?** Matematik olimpiyatı, senin e-postalarını özetleyip özetleyemeyeceğini söylemez.

Son soru en önemlisi. En iyi test, **kendi işinden** toplanmış yüz örnektir. Küçüktür, ama doğru soruyu sorar.

> Sıralama tablosu hangi modeli deneyeceğini söyler. Hangisini kullanacağını kendi örneklerin söyler.

## Kendin dene

- [Değerlendirme dersi](../yapay-zeka/index.html#ders=ev): iki modeli yarıştır, soru sayısını değiştir, birinciliğin nasıl el değiştirdiğini gör.
