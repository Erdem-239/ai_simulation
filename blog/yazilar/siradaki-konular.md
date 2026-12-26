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

- **Sıra modelleme:** RNN → LSTM → Attention → Q/K/V
- **Düşünme:** reasoning → looping transformer → enerji tabanlı akıl yürütme
- **Bilgi:** bilgi nedir → veri nerede saklanır → pretraining ve perplexity
- **Ajanlar:** harness → always-on agent → kendini kopyalama riski
- **Donanım ve sınırlar:** yerel çalıştırma → ucuz çıkarım

## Tüm konular

1. 🟢 **RNN:** zamanda açılmış hücre, BPTT, vanishing/exploding gradyan. Yazısı hazırlanıyor.
2. 🟢 **LSTM:** kapılar, hücre durumu, "gradyan otobanı".
3. 🟢 **Attention:** dikkat neden gerekti? Tek nota sığmayan cümleden "her kelimeye dönüp bak" fikrine; formülsüz.
4. 🟢 **Q/K/V:** dikkat nasıl hesaplanıyor? Sorgu, anahtar, değer; neden ayrı üç tablo?
5. 🟢 **Dikkatte konum:** RoPE, mutlak konum ve mesafe.
6. 🟡 **Looping transformer:** aynı katmanları tekrar çalıştırarak "düşünmek".
7. ⚪ **Inkling 2 mini:** model ve mimari gelişmeleri.
8. ⚪ **Reasoning:** chain-of-thought, test-time compute, pekiştirmeli öğrenmeyle akıl yürütme eğitimi.
9. ⚪ **Energy-Based Reasoners:** tekrarlayan bir akıl yürütücüyü enerji tabanlı model olarak kurmak.
10. 🟢 **Harness:** ajanı saran döngü, araçlar, bağlam yönetimi.
11. ⚪ **Always-on agent:** sürekli çalışan ajan; bellek, tetikleyici, maliyet, güvenlik.
12. 🟡 **Yapay zekâ kendini kopyalayabilir mi?** Laboratuvarda ölçülen yetenek ile gerçek dünyadaki risk arasındaki fark.
13. ⚪ **Bilgi nedir, model bilgiyi nasıl öğrenir?** Veriden ağırlığa sıkıştırma; ezber ve genelleme farkı.
14. 🟡 **Verinin depolanması:** ağırlıkta mı, dışarıda mı (RAG, vektör deposu, bağlam)?
15. 🟢 **RAG:** modele bilgiyi dışarıdan getirmek; arama neden modelden daha önemli?
16. 🟡 **Pretraining ve perplexity:** perplexity neyi ölçer, neyi ölçmez?
17. 🟢 **Fine tuning:** modele bilgi mi, davranış mı öğretiyoruz? LoRA; RAG ile farkı.
18. 🟡 **GQA, MoE ve ucuz çıkarım:** az çalışıp çok bilgi saklayan modeller.
19. 🟢 **Tokenizasyon:** BPE ve Türkçenin token maliyeti.
20. 🟢 **Ön eğitimden sohbet modeline:** ince ayar, RLHF, DPO.
21. ✅ **Eğitmeden model düzenleme:** ağırlık uzayında nöron düzenleme; alan çok yeni.
22. 🟢 **Değerlendirme:** benchmark'a güvenme, sızıntı, güven aralığı.
23. 🟢 **Üretim stratejileri:** sıcaklık, top-p, beam search.
24. 🟢 **Diffusion ve yönlendirme:** gürültüden resme, metinden görüntüye.
25. 🟡 **Kapalı modeller hakkında ne biliyoruz, ne bilmiyoruz?** Mimarisi yayımlanmayanlar için dürüst bir harita.
26. 🟢 **Yerel model çalıştırma:** donanım ve bellek hesabı rehberi.
27. 🟢 **Optimizer ve aşırı öğrenme:** Adam'ın her zaman daha iyi olmadığı küçük bir deney.

## Nasıl çalışıyorum?

Her konu için önce kaynakları okuyorum, sayıların hangisinin ölçüldüğünü hangisinin yalnızca haberlerde geçtiğini ayırıyorum, sonra yazıyorum. Emin olmadığım bir şeyi emin gibi yazmamaya çalışıyorum; bunu yazılarda açıkça belirteceğim.

Hangisini önce görmek istersin? Yaz, sıralamayı ona göre değiştireyim.
