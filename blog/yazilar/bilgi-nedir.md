# Dil modelleri gerçekten biliyor mu, yoksa ezberliyor mu?

Bir modele "Fransa'nın başkenti neresi?" diye soruyorsun, "Paris" diyor. Biliyor mu, yoksa yalnızca o cümleyi çok mu gördü? İkisi arasındaki farkı görmek için soruyu ikiye ayırmak gerekiyor: **ezberlemek** ve **kuralı bulmak.**

## Aynı ağ, iki tür bilgi

Küçük bir sinir ağına 100 sayı çiftinin 80'ini gösterdik, 20'sini sakladık. İki ayrı görev denedik:

- **Kurallı:** iki sayının toplamı 10 ya da daha fazla mı?
- **Kuralsız:** cevaplar yazı tura ile belirlendi. Öğrenilecek bir düzen yok.

![Gösterilen 80 çiftte iki görev de yüzde 100. Saklanan 20 çiftte kurallı görev yüzde 84, kuralsız görev yüzde 49](yazilar/img/bilgi-kural-ezber.svg)

Gösterilen 80 çiftte ağ **iki görevde de kusursuzdu.** Yalnızca buna baksaydık ikisini de "öğrendi" derdik.

Farkı saklanan 20 çift gösterdi. Kurallı görevde %84 doğru, kuralsızda %49; yani yazı tura. Birinde bir düzen bulmuş, ötekinde cevap anahtarını ezberlemişti.

## Bilgi, sıkıştırmadır

"Toplam 10 ya da fazlaysa evet" tek bir cümle ve yüz çiftin hepsini açıklıyor. Yazı turayla dağıtılmış yüz cevabın ise kısa bir özeti yok; tek tek hatırlamaktan başka çare kalmıyor.

Dil modelleri de böyle bir baskı altında öğreniyor. Eğitim metni ağırlıklara sığmayacak kadar büyük. Her cümleyi saklayamayan model, birçok cümleyi birden açıklayan **düzenleri** bulmak zorunda kalıyor: dilbilgisi, hangi kelimenin hangisiyle geçtiği, bir sorunun ardından ne geldiği.

## Ezber kötü bir şey mi?

Değil. Bazı bilgilerin kuralı yoktur. "Paris" cevabını hiçbir mantıkla türetemezsin; ya bilirsin ya bilmezsin. İyi bir model ikisini de yapmalı: düzeni olanı **anlamalı**, düzeni olmayanı **hatırlamalı.**

Uydurma cevapların bir kısmı tam bu sınırda doğuyor. Model az gördüğü bir gerçeği hatırlayamadığında, boşluğu iyi bildiği düzenle dolduruyor: kulağa doğru gelen bir tarih, var olabilecek bir kitap adı. Cümlenin **biçimi** kurala uyuyor, içeriği yanlış.

## İnsanın bilmesinden farkı

Biz bir şeyi bildiğimizde genellikle nereden bildiğimizi de hatırlarız. "Bunu öğretmenim söylemişti, ama emin değilim" diyebiliriz. Dil modelinin ağırlıklarında kaynakların bir listesi durmaz. Emin görünmesi de çoğu zaman bilginin sağlamlığını değil, cümlenin ne kadar alışıldık olduğunu yansıtır.

Bu yüzden "model bunu biliyor mu?" yerine şunları sormak daha işe yarar:

- Soruyu **başka kelimelerle** sorunca da doğru mu?
- **Hiç görmediği** bir örnekte çalışıyor mu?
- Bilmediği bir şeyi sorunca **bilmediğini** söylüyor mu?

> Gördüğünü tekrar etmek ezberdir. Görmediğinde işe yaramak bilgidir.

Peki bu bilgi modelin içinde **nerede duruyor?** Onu ayrı bir yazıda anlatacağım.

## Kendin dene

- [Aşırı Öğrenme dersi](../yapay-zeka/index.html#ders=ovf): ezberin eğriyi nasıl bozduğunu gör.
- [GPT Test dersi](../yapay-zeka/index.html#ders=gpt): minik modele hiç görmediği toplamları sor.

## Kaynak

- Zhang ve arkadaşları (2016), [Understanding deep learning requires rethinking generalization](https://arxiv.org/abs/1611.03530): sinir ağlarının rastgele etiketleri de ezberleyebildiğini gösteren makale.
