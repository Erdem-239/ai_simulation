# RNN: bir ağa hafıza nasıl takılır?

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

## Peki sorun ne?

Hafıza uzun cümlelerde zorlanıyor. Ağ öğrenirken hatayı sondan başa taşır ve sinyal her adımda bir sayıyla çarpılır. Bu sayı 1'den küçükse sinyal adım adım söner; ilk kelime çok uzaktaysa ona neredeyse hiçbir şey ulaşmaz. Buna **kaybolan gradyan** deniyor.

"İlk kelimeyi hatırla" görevini aynı başlangıçla, farklı uzunluklarda denedim:

- **15 kelime:** öğrendi, doğru cevaba %99,8 veriyor.
- **20 kelime:** 1.500 turda hiç ilerlemedi, %50. Yani yazı tura.

20 kelimede ilk kelimeye ulaşan öğrenme sinyali, son kelimedekinin **milyonda biri** kadardı. Ağın yapısı çözüme yetiyordu ama ona yolu gösterecek sinyal gelmiyordu.

> RNN'in derdi hafızasının olmaması değil, uzaktaki şeyi hatırlaması gerektiğini öğrenememesi.

Tam sınır başlangıç ayarına göre değişir; önemli olan, uzunluk arttıkça sinyalin hızla sönmesi. Bunu hafifletmek için **LSTM** geliştirildi: hafızaya ayrı bir hat ve neyin silinip neyin tutulacağını seçen kapılar ekliyor. Dikkat mekanizması ise başka bir yol seçti: nota güvenmek yerine geriye dönüp doğrudan bakmak.

## Kendin dene

- [RNN dersi](../yapay-zeka/index.html#ders=rnn): iki ağı da tarayıcında eğit, sayıların nasıl değiştiğini izle.
- [RNN 3B mimari](../yapay-zeka/harita/rnn-3b.html): notun bir kelimeden ötekine nasıl geçtiğini gez.
- [LSTM dersi](../yapay-zeka/index.html#ders=lstm): 30 kelimelik cümlede RNN ile LSTM'i yan yana eğit.
