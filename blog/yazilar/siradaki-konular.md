# Sırada ne var? Araştırma ve ders konuları

Üzerinde çalıştığım ve yazmak istediğim konuların listesi bu. Hepsi aynı aşamada değil: bir kısmının dersi sitede zaten hazır (🟢), bir kısmı için henüz kaynak okuyorum, bir kısmını ise ilk kez araştıracağım. Bir konu **yayına hazır olmadan yazılmaz**; araştırmam bittiğinde bu listede durumu güncellenir.

**Durumlar:** ✅ LinkedIn'de yayınlandı · 🟢 sitede ders/malzeme hazır · 🟡 kısmen hazır ya da okunuyor · ⚪ araştırılacak

## ✅ LinkedIn'de yayınladıklarım

Bunlar yazıldı ve paylaşıldı. Başlığa tıklayınca yazının kendisi açılır; her yazının sonunda canlı simülasyonun bağlantısı var:

- **[7+5= yazınca ne olur?](#/7-arti-5)** Bir dil modelinin sıradaki karakteri nasıl seçtiği.
- **[XOR](#/xor):** tek nöron neden çözemez, gizli katman ne yapar.
- **[Weight-Space Programming](#/weight-space-programming):** ağırlığı eğitmeden düzenlemek; iddia ve iki bağımsız sınama.
- **[Site ve yol haritası tanıtımı](#/site-ve-yol-haritasi):** bu sitenin yapısı.

## Dizi dizi

- **Sıra ve dikkat:** RNN → LSTM → Attention → Q/K/V → konum
- **Öğrenme ve bilgi:** pretraining → bilgi nedir → veri nerede → RAG → fine tuning → RLHF ve DPO
- **Düşünme:** reasoning → looping transformer → Inkling 2 mini → enerji tabanlı akıl yürütme
- **Ajanlar:** harness → always-on agent → kendini kopyalama riski
- **Uygulama ve sınırlar:** değerlendirme → tokenizasyon → üretim → ucuz çıkarım → yerel çalıştırma
- **Yeni araştırmalar:** karar modelleri → ortak temsil → evrim stratejileri → hafızayla öğrenen ajan → kendi deneyini yapan ajan

## Tüm konular

1. 🟢 **RNN:** zamanda açılmış hücre, BPTT, vanishing/exploding gradyan. Yazısı hazırlanıyor.
2. 🟢 **LSTM:** kapılar, hücre durumu, "gradyan otobanı".
3. 🟢 **Attention:** dikkat neden gerekti? Tek nota sığmayan cümleden "her kelimeye dönüp bak" fikrine; formülsüz.
4. 🟢 **Q/K/V:** dikkat nasıl hesaplanıyor? Sorgu, anahtar, değer; neden ayrı üç tablo?
5. 🟢 **Dikkatte konum:** RoPE, mutlak konum ve mesafe.
6. 🟡 **Pretraining ve perplexity:** perplexity neyi ölçer, neyi ölçmez?
7. ⚪ **Bilgi nedir, model bilgiyi nasıl öğrenir?** Veriden ağırlığa sıkıştırma; ezber ve genelleme farkı.
8. 🟡 **Verinin depolanması:** ağırlıkta mı, dışarıda mı (RAG, vektör deposu, bağlam)?
9. 🟢 **RAG:** modele bilgiyi dışarıdan getirmek; arama neden modelden daha önemli?
10. 🟢 **Fine tuning:** modele bilgi mi, davranış mı öğretiyoruz? LoRA; RAG ile farkı.
11. 🟢 **RLHF ve DPO:** modele insan beğenisini öğretmek; ödül, tercih ve yan etkileri.
12. ⚪ **Reasoning:** chain-of-thought, test-time compute, pekiştirmeli öğrenmeyle akıl yürütme eğitimi.
13. 🟡 **Looping transformer:** aynı katmanları tekrar çalıştırarak "düşünmek".
14. ⚪ **Inkling 2 mini:** model ve mimari gelişmeleri.
15. ⚪ **Energy-Based Reasoners:** tekrarlayan bir akıl yürütücüyü enerji tabanlı model olarak kurmak.
16. 🟢 **Harness:** ajanı saran döngü, araçlar, bağlam yönetimi.
17. ⚪ **Always-on agent:** sürekli çalışan ajan; bellek, tetikleyici, maliyet, güvenlik.
18. 🟡 **Yapay zekâ kendini kopyalayabilir mi?** Laboratuvarda ölçülen yetenek ile gerçek dünyadaki risk arasındaki fark.
19. 🟢 **Değerlendirme:** benchmark'a güvenme, sızıntı, güven aralığı.
20. 🟢 **Tokenizasyon:** BPE ve Türkçenin token maliyeti.
21. 🟢 **Üretim stratejileri:** sıcaklık, top-p, beam search.
22. 🟡 **GQA, MoE ve ucuz çıkarım:** az çalışıp çok bilgi saklayan modeller.
23. 🟢 **Yerel model çalıştırma:** donanım ve bellek hesabı rehberi.
24. 🟢 **Optimizer ve aşırı öğrenme:** Adam'ın her zaman daha iyi olmadığı küçük bir deney.
25. 🟢 **Diffusion ve yönlendirme:** gürültüden resme, metinden görüntüye.
26. 🟡 **Kapalı modeller hakkında ne biliyoruz, ne bilmiyoruz?** Mimarisi yayımlanmayanlar için dürüst bir harita.
27. ⚪ **Karar modelleri:** yazmayan, yalnızca seçen küçük modeller; ne zaman yeter?
28. ⚪ **Bütün modeller dünyayı aynı mı görüyor?** Resim ve metin modellerinin ortak haritası; "küçük model devi yendi" haberini okumak.
29. ⚪ **Pekiştirmeli öğrenme bitti mi?** Evrim stratejileri: eğim hesaplamadan, deneyerek eğitmek.
30. ⚪ **Eğitmeden öğrenen ajan:** modele dokunmadan, hafızayla gelişmek; neyi hatırlamalı, neyi okumamalı?
31. ⚪ **Kendi deneyini yapan yapay zekâ:** kodu değiştirip modeli tekrar tekrar eğiten ajanlar.
32. ⚪ **Yapabildiği ile kullanıldığı arasındaki boşluk:** yapay zekâ işlerde gerçekte ne kadar kullanılıyor?
33. ✅ **Eğitmeden model düzenleme:** ağırlık uzayında nöron düzenleme; alan çok yeni.

## Nasıl çalışıyorum?

Her konu için önce kaynakları okuyorum, sayıların hangisinin ölçüldüğünü hangisinin yalnızca haberlerde geçtiğini ayırıyorum, sonra yazıyorum. Emin olmadığım bir şeyi emin gibi yazmamaya çalışıyorum; bunu yazılarda açıkça belirteceğim.

Hangisini önce görmek istersin? Yaz, sıralamayı ona göre değiştireyim.
