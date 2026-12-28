# Fine-tuning dil modeline bilgi mi öğretir, davranış mı?

Eğitimi yeni bitmiş bir dil modeline "Köpek ne yer?" diye sor. Cevap yerine **yeni bir soru** yazabilir: "Kedi ne yer?" Çünkü internette soruların ardından çoğu zaman başka sorular gelir. Model kötü değil; ona yalnızca metin tamamlamak öğretildi.

Fine-tuning (ince ayar), bu modeli alıp **küçük ve özenli** bir veriyle eğitime kısa bir süre daha devam etmek demek.

## Küçük bir modelde izleyelim

Sitede 4.418 ağırlıklı minik bir model var. Önce bilgi cümleleri ve soru listeleri okudu. O hâliyle soruya soruyla karşılık veriyordu.

Sonra ona yalnızca **beş soru-cevap örneği** gösterdik. Davranışı değişti: artık sorulara cevap veriyor. Üç şey aynı anda oldu:

- **Biçimi öğrendi.** Hiç görmediği sorulara da "cevap" diye başlıyor.
- **Bilmediğini uydurdu.** "Kuş ne yer?" sorusuna çekinmeden "**ot**" dedi. Oysa ilk okuduğu metinde "kuş yem yer" yazıyordu.
- **Eskiyi biraz unuttu.** İlk okuduğu metinlerdeki hatası 0,33'ten 1,00'a, yani üç katına çıktı.

Bu üçü bir özet sayılır. İnce ayar **nasıl konuşacağını** çabuk öğretir, **ne bileceğini** zor öğretir, üstelik eskiyi bozabilir.

## Bütün modeli eğitmek şart mı?

Büyük bir modelde milyarlarca ağırlığı yeniden eğitmek pahalıdır. 2021'de önerilen **LoRA** başka bir yol açtı: asıl ağırlıkları dondur, yanlarına küçük iki tablo ekle, yalnızca onları eğit.

4.096'ya 4.096'lık bir tabloda fark şöyle:

```
tablonun kendisi     16.777.216 sayı
LoRA'nın eklediği        65.536 sayı   (yaklaşık %0,4)
```

Kitabın üstünü karalamak yerine kenarına yapışkan not eklemek gibi. Notu söktüğünde kitap ilk hâline döner; farklı işler için farklı notlar takabilirsin.

Ama sihir değil. LoRA takılıyken bizim minik model eskiyi tam ince ayardan **daha çok** unuttu. Bu çok küçük bir oyuncak, büyük modellerde durum farklı olabilir; yine de "LoRA unutturmaz" diye varsaymak yerine ölçmek gerekiyor.

## RAG mi, fine-tuning mi?

En sık karıştırılan soru bu. Kısa cevap:

- **Bilgi eksikse → RAG.** Şirket belgeleri, güncel fiyatlar, dünkü toplantı.
- **Davranış yanlışsa → fine-tuning.** Hep aynı biçimde cevap, belirli bir üslup, dar bir işte istikrar.
- **Bilgi sık değişiyorsa → RAG.** Belgeyi değiştirmek dakikalar, yeniden eğitmek çok daha uzun sürer.
- **Kaynak göstermen gerekiyorsa → RAG.** Eğitilen bilginin hangi cümleden geldiğini model söyleyemez.

İkisi rakip değil; aynı sistemde birlikte kullanılabilirler.

Bir de ikisinden önce denenmesi gereken bir şey var: **isteği daha iyi yazmak.** Birkaç iyi örnek koymak çoğu zaman eğitim masrafına girmeden işi çözer.

## Yapacaksan

- **Veri az ama temiz olsun.** Model hatalarını da örneklerinden öğrenir.
- **Bir kısmını sakla.** Başarıyı eğitimde kullanmadığın örneklerle ölç.
- **Eski becerileri de ölç.** Yeni işte iyileşirken neyi kaybettiğine bak.

> Fine-tuning modele yeni bir kitap okutmaz. Okuduklarını nasıl anlatacağını öğretir.

Geriye bir soru kalıyor: tek bir doğru cevabı olmayan işlerde modele neyin "iyi" olduğunu nasıl öğretiriz? Onu da ayrı bir yazıda anlatacağım.

## Kendin dene

- [İnce Ayar ve RLHF dersi](../yapay-zeka/index.html#ders=ft): minik modeli kendin ince ayarla, LoRA'yı tak çıkar.
- [RAG dersi](../yapay-zeka/index.html#ders=rag): aynı problemi eğitmeden çözmeyi dene.

## Kaynaklar

- Hu ve arkadaşları (2021), [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)
- Ouyang ve arkadaşları (2022), [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)
