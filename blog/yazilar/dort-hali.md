# LLM, RAG, ajan, agentic AI: farkları ne?

LLM, RAG, ajan, agentic AI. Dört isim yan yana duruyor, çoğu zaman birbirinin yerine kullanılıyor. Tanım ezberlemek yerine hepsine **aynı işi** verelim:

"**Cuma günü izin almak istiyorum.**"

![Dört hâl: LLM konuşur, RAG okur, ajan iş yapar, agentic AI işi paylaştırır](yazilar/img/dort-hal.svg)

## 1. LLM: konuşur

LLM, büyük dil modeli demek. ChatGPT'nin arkasındaki motor bu. Sıradaki kelimeyi tahmin ederek yazar.

Cevabı şöyle olur: "Yöneticinize yazılı olarak başvurmanız önerilir. İsterseniz bir dilekçe hazırlayayım."

Fena değil ama genel. Şirketinin kuralını bilmiyor, kaç gün iznin kaldığını bilmiyor. Kötüsü, bilmediğini **uydurabilir.**

## 2. RAG: önce okur, sonra konuşur

RAG'da soru modele gitmeden önce ilgili belge bulunur ve sorunun yanına konur.

Cevap artık sana özel: "İzin yönetmeliğine göre en az üç gün önceden başvurmanız gerekiyor."

Bilgi doğru, kaynağı belli. Ama iş hâlâ **sende.** RAG okur ve söyler, bir şey yapmaz.

## 3. Ajan: işi yapar

Ajana araçlar verilir: izin sistemine bakmak, form doldurmak, e-posta göndermek gibi. Hangisini ne zaman kullanacağına **kendisi** karar verir, sonuca bakar, gerekirse bir adım daha atar.

- Kalan iznine bakar: 6 gün.
- Takvimini kontrol eder: cuma günü toplantın var.
- Sana sorar: "Toplantıyı pazartesiye alayım mı?"
- Formu doldurur, onayına sunar.

## 4. Agentic AI: işi bölüştürür

Şimdi iş büyüsün: "Yaz için bütün ekibin izinlerini planla."

Burada tek ajan yerine birkaç ajan olabilir. Biri herkesin isteğini toplar, biri çakışmaları bulur, biri plan önerir, biri de planı denetler. Büyük hedef küçük işlere bölünür, sonuçlar birleştirilir.

## Dürüst olalım: sınır net değil

İlk üçü oldukça açık. Son ikisinin arasındaki çizgi ise **tartışmalı.**

- 2025'te yayımlanan bir makale ayrımı böyle yapıyor: ajan tek bir işe odaklanır; agentic AI'da birden çok ajan iş birliği yapar, görevleri böler, kalıcı hafıza kullanır.
- Anthropic ise "agentic" kelimesini şemsiye olarak kullanıyor: hem adımları önceden yazılmış sistemler hem de yolunu kendi seçen ajanlar bunun altında.

Biri sana "agentic" bir ürün satıyorsa adına takılma, sor: **Kararı kim veriyor? Neye izni var? Yanlış yaparsa kim fark ediyor?**

## Neden herkes en üstünü kullanmıyor?

Çünkü her basamak daha pahalı ve daha kırılgan. Küçük bir hesap: her adımı **%95** doğru yapan bir sistem düşün. Bütün işin hatasız bitme ihtimali:

```
 1 adım  → %95
 5 adım  → %77
10 adım  → %60
20 adım  → %36
```

(Hatalar birbirinden bağımsızsa ve kimse düzeltmiyorsa. İyi sistemler hatayı yakalamaya çalışır.)

Anthropic'in rehberi de aynı yerden başlıyor: mümkün olan **en basit çözümü** bul, karmaşıklığı yalnızca gerektiğinde artır.

## Hangisi ne zaman?

- **Metin yazdıracak, fikir alacaksan:** LLM.
- **Cevap senin belgelerindeyse:** RAG.
- **Birkaç adımlık bir iş yapılacaksa:** ajan.
- **İş büyük ve gerçekten parçalara ayrılıyorsa:** birden çok ajan.

> LLM konuşur, RAG okur, ajan yapar, agentic AI bölüştürür. Bir üst basamağa ancak bir alttaki yetmediğinde çık.

## Kendin dene

- [RAG dersi](../yapay-zeka/index.html#ders=rag): doğru belgeyi bulmak neden göründüğünden zor?
- [Ajanlar ve Harness dersi](../yapay-zeka/index.html#ders=agent): bir ajanın araçlarını nasıl kullandığını adım adım izle.

## Kaynaklar

- Anthropic (2024), [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Sapkota, Roumeliotis, Karkee (2025), [AI Agents vs. Agentic AI](https://arxiv.org/abs/2505.10468) (yalnız özetini okudum)
