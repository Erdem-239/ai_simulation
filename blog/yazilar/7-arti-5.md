# 7+5= yazınca ne olur?

Bir dil modeline `7+5=` yazınca `12` cevabı geliyor. İçeride bir hesap makinesi yok. Model tek bir iş yapıyor: **sıradaki karakteri tahmin etmek.**

Bunu görebilmek için çok küçük bir GPT kurdum: 40 karakter tanıyor, bir seferde son 10 karaktere bakıyor ve toplam **3.576 ağırlığı** var. Bugünün modellerinde bu sayı milyarlarla ölçülüyor ama iskelet aynı.

## Cevap tek seferde çıkmıyor

Model `12` diye bir bütün üretmiyor. Üç ayrı tur atıyor ve her turda yalnızca bir karakter seçiyor:

1. `7+5=` → en olası karakter **1** (%99,99)
2. `7+5=1` → en olası karakter **2** (%99,1)
3. `7+5=12` → en olası karakter **.** yani "bitti"

Seçtiği her karakteri yazının sonuna ekleyip baştan başlıyor. Uzun cevaplar da böyle, parça parça yazılıyor.

## Bir turun içinde ne oluyor?

- **Karakter sayıya dönüşüyor.** Her karakterin 16 sayılık bir kartı var. Buna, kaçıncı sırada olduğunu söyleyen ikinci bir kart ekleniyor.
- **Son karakter geriye bakıyor.** `=` işareti "cevap için kime bakmalıyım?" diye soruyor. Buna **dikkat** (attention) deniyor.
- **Toplanan bilgi işleniyor** ve 40 karakterin her birine bir puan veriliyor. Puanlar yüzdeye çevriliyor, en yükseği seçiliyor.

![Eğitim bittikten sonra eşittir işaretinin dikkati: 7'ye yüzde 52, 5'e yüzde 43](yazilar/img/dikkat-7-arti-5.svg)

Eğitim bittiğinde `=` işareti dikkatinin %52'sini 7'ye, %43'ünü 5'e veriyor. Bunu ona kimse söylemedi. Başlangıçta dikkati dağınıktı; doğru yere bakmak hatayı azalttığı için oraya bakmayı öğrendi.

## Öğrendi mi, ezberledi mi?

100 toplamın 20'sini modele hiç göstermedim. Eğitimin sonunda:

- Gördüğü 80 toplamın **80'i** doğru.
- Hiç görmediği 20 toplamın, rastgele başlangıca göre **12–14'ü** doğru.

Yani yalnızca ezber değil: ezber olsaydı görmediklerinde şans düzeyinde kalırdı. Ama toplamayı tam öğrenmiş de sayılmaz: görmediği her üç sorudan kabaca birinde yanılıyor ve yanıldığını sana söylemiyor.

> Yüksek yüzde "doğru" demek değil, "eğitimde gördüklerime göre en olası" demek.

## Kendin dene

- [GPT Test dersi](../yapay-zeka/index.html#ders=gpt): modeli tarayıcında eğit, `7+5=` yaz, dikkatin nereye kaydığını izle.
- [Minik GPT adım adım](../yapay-zeka/harita/adim-adim.html): tek bir turu 16 adımda, gerçek sayılarla gez.
- [Eğitim günlüğü](../yapay-zeka/harita/epoch.html): model başlangıçta ne biliyordu, hangi gün neyi öğrendi?
