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

- **Sıra modelleme:** RNN → LSTM → Q/K/V
- **Düşünme:** reasoning → looping transformer → enerji tabanlı akıl yürütme
- **Bilgi:** bilgi nedir → veri nerede saklanır → pretraining ve perplexity
- **Ajanlar:** harness → always-on agent → kendini kopyalama riski
- **Donanım ve sınırlar:** yerel çalıştırma → ucuz çıkarım

## Tüm konular

1. 🟢 **RNN:** zamanda açılmış hücre, BPTT, vanishing/exploding gradyan. Yazısı hazırlanıyor.
2. 🟢 **LSTM:** kapılar, hücre durumu, "gradyan otobanı".
3. 🟢 **Q/K/V:** sorgu, anahtar, değer ve dikkat; neden ayrı üç tablo?
4. 🟢 **Dikkatte konum:** RoPE, mutlak konum ve mesafe.
5. 🟡 **Looping transformer:** aynı katmanları tekrar çalıştırarak "düşünmek".
6. ⚪ **Inkling 2 mini:** model ve mimari gelişmeleri.
7. ⚪ **Reasoning:** chain-of-thought, test-time compute, pekiştirmeli öğrenmeyle akıl yürütme eğitimi.
8. ⚪ **Energy-Based Reasoners:** tekrarlayan bir akıl yürütücüyü enerji tabanlı model olarak kurmak.
9. 🟢 **Harness:** ajanı saran döngü, araçlar, bağlam yönetimi.
10. ⚪ **Always-on agent:** sürekli çalışan ajan; bellek, tetikleyici, maliyet, güvenlik.
11. 🟡 **Yapay zekâ kendini kopyalayabilir mi?** Laboratuvarda ölçülen yetenek ile gerçek dünyadaki risk arasındaki fark.
12. ⚪ **Bilgi nedir, model bilgiyi nasıl öğrenir?** Veriden ağırlığa sıkıştırma; ezber ve genelleme farkı.
13. 🟡 **Verinin depolanması:** ağırlıkta mı, dışarıda mı (RAG, vektör deposu, bağlam)?
14. 🟡 **Pretraining ve perplexity:** perplexity neyi ölçer, neyi ölçmez?
15. 🟡 **GQA, MoE ve ucuz çıkarım:** az çalışıp çok bilgi saklayan modeller.
16. 🟢 **Tokenizasyon:** BPE ve Türkçenin token maliyeti.
17. 🟢 **Ön eğitimden sohbet modeline:** ince ayar, RLHF, DPO.
18. ✅ **Eğitmeden model düzenleme:** ağırlık uzayında nöron düzenleme; alan çok yeni.
19. 🟢 **Değerlendirme:** benchmark'a güvenme, sızıntı, güven aralığı.
20. 🟢 **Üretim stratejileri:** sıcaklık, top-p, beam search.
21. 🟢 **Diffusion ve yönlendirme:** gürültüden resme, metinden görüntüye.
22. 🟡 **Kapalı modeller hakkında ne biliyoruz, ne bilmiyoruz?** Mimarisi yayımlanmayanlar için dürüst bir harita.
23. 🟢 **Yerel model çalıştırma:** donanım ve bellek hesabı rehberi.
24. 🟢 **Optimizer ve aşırı öğrenme:** Adam'ın her zaman daha iyi olmadığı küçük bir deney.

## Nasıl çalışıyorum?

Her konu için önce kaynakları okuyorum, sayıların hangisinin ölçüldüğünü hangisinin yalnızca haberlerde geçtiğini ayırıyorum, sonra yazıyorum. Emin olmadığım bir şeyi emin gibi yazmamaya çalışıyorum; bunu yazılarda açıkça belirteceğim.

Hangisini önce görmek istersin? Yaz, sıralamayı ona göre değiştireyim.
