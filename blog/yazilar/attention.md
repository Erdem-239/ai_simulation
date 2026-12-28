# Attention, dil modellerini ezberlemekten nasıl kurtardı?

Sana 30 harf okusam ve "12. harf neydi?" diye sorsam bilemezsin. Ama harfler önündeki kâğıtta yazılı olsaydı bakıp söylerdin. Attention (dikkat) tam olarak bu: **modele kâğıdı geri vermek.**

## Sorun: her şey tek nota sığmıyor

RNN ve LSTM cümleyi okurken yanlarında sabit boyda bir not taşır. On kelime de okusalar bin kelime de okusalar notun boyu aynıdır. 2014'te çeviri modelleri bu yüzden tıkanıyordu: cümle uzadıkça çeviri bozuluyordu, çünkü çevirmen bölüm kaynak cümlenin yalnızca **özetini** görüyordu.

## Fikir: özetle yetinme, kaynağa dön

Dzmitry Bahdanau ve arkadaşları aynı yıl basit bir şey önerdi. Her kelimenin notunu sakla. Yeni bir kelime üretirken **hepsine birden bak**, o an hangisi işine yarıyorsa ona ağırlık ver.

"Kedi süt içti çünkü **o** acıkmıştı" cümlesinde "o" kelimesini işlerken bakılacak yer "kedi"dir. Dikkat, kelimelere yüzde dağıtır: çoğu "kedi"ye, azı ötekilere. Sonra bilgiyi bu yüzdelerle karıştırır.

## Küçük bir deney

Aynı LSTM'e rastgele harfler okutup sonra "şu sıradaki harf neydi?" diye sorduk. Bir modelin elinde yalnızca **son not** vardı. Öteki bütün notlara **dönüp bakabiliyordu.**

![Doğru hatırlanan harf oranı. Yalnız son not: 5 harfte yüzde 100, 10 harfte 79, 20 harfte 45, 30 harfte 37. Dönüp bakan model hepsinde yüzde 100](yazilar/img/attention-hafiza.svg)

- **5 harfte** ikisi de kusursuz.
- **30 harfte** sabit not %37'ye düştü. Dönüp bakan model hâlâ %100.

Sabit nota daha çok ağırlık da vermiştik: 12.928'e karşı 6.404. Fark ağırlık sayısından değil, bilgiye **ulaşma yolundan** geliyor. (Sekiz çeşit harf var, yani hiç bilmeyen biri %12,5 tutturur. Eğitim uzarsa sabit notun oranı artabilir.)

## 2017: not taşımayı bırakalım

İlk hâlinde dikkat, RNN'in **yanına** eklenen bir yardımcıydı. 2017'de "Attention Is All You Need" makalesi bir adım öteye gitti: madem her kelimeye doğrudan bakabiliyoruz, sırayla okuyan kısma ne gerek var?

RNN çıkarıldı, geriye Transformer kaldı. Bir artısı daha vardı: kelimeler birbirini beklemediği için eğitimde hepsi **aynı anda** işlenebiliyor.

## Bedava değil

Her kelime ötekilere baktığı için iş metinden hızlı büyür. 1.000 kelimede yaklaşık 1 milyon bakış, 2.000 kelimede 4 milyon. Metin iki katına çıkınca hesap dört katına çıkıyor. Uzun metinlerin pahalı olmasının bir nedeni bu.

> Dikkat, modelin hafızasını büyütmedi. Ezberleme zorunluluğunu kaldırdı.

Geriye bir soru kalıyor: "o" kelimesi, "kedi"ye bakması gerektiğini **nereden biliyor?** Bunun hesabı [Q, K, V yazısında](#/qkv).

## Kendin dene

- [Self-Attention dersi](../yapay-zeka/index.html#ders=attention): bir kelimeye tıkla, kime ne kadar baktığını gör.
- [Seq2Seq dersi](../yapay-zeka/index.html#ders=seq2seq): sabit notun nerede tıkandığını izle.

## Kaynaklar

- Bahdanau, Cho, Bengio (2014), [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473)
- Vaswani ve arkadaşları (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
