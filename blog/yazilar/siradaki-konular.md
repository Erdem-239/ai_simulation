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

1. 🟢 **RNN:** zamanda açılmış hücre, BPTT, vanishing/exploding gradyan.
2. 🟢 **LSTM:** kapılar, hücre durumu, "gradyan otobanı".
3. 🟢 **Attention:** dikkat neden gerekti? Tek nota sığmayan cümleden "her kelimeye dönüp bak" fikrine; formülsüz.
4. 🟢 **Q/K/V:** dikkat nasıl hesaplanıyor? Sorgu, anahtar, değer; neden ayrı üç tablo?
5. 🟢 **Dikkatte konum:** RoPE, mutlak konum ve mesafe.
6. 🟢 **e sayısı:** faizden yapay zekâya aynı sayı, 2,718; neden hep karşımıza çıkıyor?
7. 🟡 **Pretraining ve perplexity:** perplexity neyi ölçer, neyi ölçmez?
8. ⚪ **Bilgi nedir, model bilgiyi nasıl öğrenir?** Veriden ağırlığa sıkıştırma; ezber ve genelleme farkı.
9. 🟡 **Verinin depolanması:** ağırlıkta mı, dışarıda mı (RAG, vektör deposu, bağlam)?
10. 🟢 **RAG:** modele bilgiyi dışarıdan getirmek; arama neden modelden daha önemli?
11. 🟢 **Fine tuning:** modele bilgi mi, davranış mı öğretiyoruz? LoRA; RAG ile farkı.
12. 🟢 **RLHF ve DPO:** modele insan beğenisini öğretmek; ödül, tercih ve yan etkileri.
13. ⚪ **Reasoning:** chain-of-thought, test-time compute, pekiştirmeli öğrenmeyle akıl yürütme eğitimi.
14. 🟡 **Looping transformer:** aynı katmanları tekrar çalıştırarak "düşünmek".
15. ⚪ **Inkling 2 mini:** model ve mimari gelişmeleri.
16. ⚪ **Energy-Based Reasoners:** tekrarlayan bir akıl yürütücüyü enerji tabanlı model olarak kurmak.
17. 🟢 **LLM, RAG, ajan ve agentic AI:** aynı işi dördüne de verince fark ne?
18. 🟢 **Harness:** ajanı saran döngü, araçlar, bağlam yönetimi.
19. ⚪ **Always-on agent:** sürekli çalışan ajan; bellek, tetikleyici, maliyet, güvenlik.
20. 🟡 **Yapay zekâ kendini kopyalayabilir mi?** Laboratuvarda ölçülen yetenek ile gerçek dünyadaki risk arasındaki fark.
21. 🟢 **Değerlendirme:** benchmark'a güvenme, sızıntı, güven aralığı.
22. 🟢 **Tokenizasyon:** BPE ve Türkçenin token maliyeti.
23. 🟢 **Üretim stratejileri:** sıcaklık, top-p, beam search.
24. 🟡 **GQA, MoE ve ucuz çıkarım:** az çalışıp çok bilgi saklayan modeller.
25. 🟢 **Yerel model çalıştırma:** donanım ve bellek hesabı rehberi.
26. 🟢 **Optimizer ve aşırı öğrenme:** Adam'ın her zaman daha iyi olmadığı küçük bir deney.
27. 🟢 **Diffusion ve yönlendirme:** gürültüden resme, metinden görüntüye.
28. 🟡 **Kapalı modeller hakkında ne biliyoruz, ne bilmiyoruz?** Mimarisi yayımlanmayanlar için dürüst bir harita.
29. ⚪ **Karar modelleri:** yazmayan, yalnızca seçen küçük modeller; ne zaman yeter?
30. ⚪ **Bütün modeller dünyayı aynı mı görüyor?** Resim ve metin modellerinin ortak haritası; "küçük model devi yendi" haberini okumak.
31. ⚪ **Pekiştirmeli öğrenme bitti mi?** Evrim stratejileri: eğim hesaplamadan, deneyerek eğitmek.
32. ⚪ **Eğitmeden öğrenen ajan:** modele dokunmadan, hafızayla gelişmek; neyi hatırlamalı, neyi okumamalı?
33. ⚪ **Kendi deneyini yapan yapay zekâ:** kodu değiştirip modeli tekrar tekrar eğiten ajanlar.
34. ⚪ **Yapabildiği ile kullanıldığı arasındaki boşluk:** yapay zekâ işlerde gerçekte ne kadar kullanılıyor?
35. ✅ **Eğitmeden model düzenleme:** ağırlık uzayında nöron düzenleme; alan çok yeni.

## Nasıl çalışıyorum?

Her konu için önce kaynakları okuyorum, sayıların hangisinin ölçüldüğünü hangisinin yalnızca haberlerde geçtiğini ayırıyorum, sonra yazıyorum. Emin olmadığım bir şeyi emin gibi yazmamaya çalışıyorum; bunu yazılarda açıkça belirteceğim.

Hangisini önce görmek istersin? Yaz, sıralamayı ona göre değiştireyim.
