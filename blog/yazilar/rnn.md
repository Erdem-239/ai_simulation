# RNN'ler neden bugünkü dil modellerinde yok?

Dil modelleri bir zamanlar **RNN** denen ağlarla kuruluyordu: cümleyi kelime kelime okuyan ve yanında küçük bir not taşıyan ağlar. Bugün ChatGPT'nin adındaki T ise **Transformer** demek. RNN'in fikri güzeldi, küçük bir deneyde de çalışıyor. Peki neden onunla devam edilmedi?

## Önce RNN neyi çözdü?

Şu iki film yorumuna bak:

- "kötü ama **harika**"
- "harika ama **kötü**"

Kelimeler aynı, anlam ters. Kelimeleri yalnızca sayan bir model bu ikisini ayıramaz. Farkı yaratan şey **sıra**; sırayı bilmek için de az önce ne okuduğunu hatırlamak gerekiyor.

## Çözüm: kendine not bırakmak

RNN (yinelemeli sinir ağı) cümleyi kelime kelime okur ve yanında küçük bir not taşır. Her adımda iki şeye bakar: **yeni kelime** ve **önceki adımdan kalan not.** İkisini karıştırıp notu günceller, sonraki adıma geçer.

```
yeni not = tanh( a · kelime + b · eski not )
```

Bütün hikâye **b** sayısında. Eski notun ne kadarının korunacağını o belirliyor. Üstelik her kelimede aynı a ve b kullanılıyor; cümle uzasa da ağ büyümüyor.

Fikrin en bilinen hâlini 1990'da Jeffrey Elman yayımladı.

## Aynı ağ, iki farklı alışkanlık

Tek nöronluk bir RNN'i iki ayrı görevde 100'er tur eğittim. İkisine de bilerek yanlış bir **b** ile başladım:

- **Yorumu değerlendir.** Son kelime belirleyici. Ağ, b'yi 1,2'den **0,36'ya** indirdi: eskiyi unut, sona bak.
- **"Kedi ve ___" cümlesini tamamla.** İlk kelime belirleyici. Ağ, b'yi 0,2'den **2,31'e** çıkardı: ilk kelimeyi sıkı tut.

![İlk kelimenin nottaki izi: unutan ağda 0,97'den 0,12'ye düşüyor, hatırlayan ağda 0,81'den 0,98'e çıkıyor](yazilar/img/rnn-hafiza.svg)

Şekilde ilk kelimeden sonra iki nötr kelime geliyor. Soldaki ağda iz siliniyor, sağdakinde duruyor. İki ağın yapısı aynı; neyi unutup neyi tutacağını **hatasına bakarak kendisi buldu.**

## Birinci engel: uzağı öğrenemiyor

Hafıza uzun cümlelerde zorlanıyor. Ağ öğrenirken hatayı sondan başa taşır ve sinyal her adımda bir sayıyla çarpılır. Bu sayı 1'den küçükse sinyal adım adım söner; ilk kelime çok uzaktaysa ona neredeyse hiçbir şey ulaşmaz. Buna **kaybolan gradyan** deniyor.

"İlk kelimeyi hatırla" görevini aynı başlangıçla, farklı uzunluklarda denedim:

- **15 kelime:** öğrendi, doğru cevaba %99,8 veriyor.
- **20 kelime:** 1.500 turda hiç ilerlemedi, %50. Yani yazı tura.

20 kelimede ilk kelimeye ulaşan öğrenme sinyali, son kelimedekinin **milyonda biri** kadardı. Ağın yapısı çözüme yetiyordu ama ona yolu gösterecek sinyal gelmiyordu.

> RNN'in derdi hafızasının olmaması değil, uzaktaki şeyi hatırlaması gerektiğini öğrenememesi.

Tam sınır başlangıç ayarına göre değişir; önemli olan, uzunluk arttıkça sinyalin hızla sönmesi. Bunu hafifletmek için **LSTM** geliştirildi: hafızaya ayrı bir hat ve neyin silinip neyin tutulacağını seçen kapılar ekliyor.

## İkinci engel: sırasını beklemek zorunda

RNN'de 100. kelimenin notu, 99. kelimenin notu bitmeden hesaplanamaz. Eğitim metni milyarlarca kelime olunca bu bekleyiş pahalıya patlar, çünkü ekran kartları aynı anda binlerce işlem yapmak için var. LSTM birinci engeli hafifletti ama bunu çözmedi; o da kelimeleri sırayla okur.

## Transformer ne yaptı?

2017'de gelen Transformer notu taşımayı bıraktı. Her kelime, **dikkat** mekanizmasıyla önceki kelimelere doğrudan bakıyor:

- Uzaktaki kelimeye tek adımda ulaşılıyor, sinyalin onlarca adım taşınması gerekmiyor.
- Eğitimde bütün kelimeler aynı anda işlenebiliyor.

Bunun da bir bedeli var: her kelime ötekilere baktığı için metin uzadıkça hesap hızla büyüyor. Bu yüzden RNN'in "küçük bir not taşı" fikri tamamen ölmedi; Mamba gibi yeni modeller onu başka bir biçimde geri getirmeyi deniyor.

> RNN hatırlayamadığı için değil, uzağı öğrenmekte zorlandığı ve sırasını beklediği için geride kaldı.

## Kendin dene

- [RNN dersi](../yapay-zeka/index.html#ders=rnn): iki ağı da tarayıcında eğit, sayıların nasıl değiştiğini izle.
- [RNN 3B mimari](../yapay-zeka/harita/rnn-3b.html): notun bir kelimeden ötekine nasıl geçtiğini gez.
- [LSTM yazısı](#/lstm): birinci engel nasıl hafifletildi?
- [LSTM dersi](../yapay-zeka/index.html#ders=lstm): 30 kelimelik cümlede RNN ile LSTM'i yan yana eğit.
- [Self-Attention dersi](../yapay-zeka/index.html#ders=attention): kelimelerin birbirine nasıl baktığını gör.
