// Paylaşım sayfaları: #ders= ve #/yazi adresleri LinkedIn/X'te ayrı önizleme alamaz; bu betik her ders ve yazı için
// önizleme etiketli küçük bir yönlendirme sayfası (ders/KEY/, blog/SLUG/) ve 1200×630 kart görseli (img/paylasim/) üretir.
//   NODE_PATH=$(npm root -g) node tools/paylasim.js [--hepsi]     (varsayılan: yalnız görseli eksik olanlar çizilir, sayfalar hep yazılır)
const fs=require('fs'),P=require('path'),kok=P.join(__dirname,'..'),S='https://erdemerzurumlu.dev/';
const D={
matematik:['Yapı Taşları','Türev, üstel fonksiyon, istatistik: derslerde geçen matematik, kısa teori ve alıştırmalarla.'],
linreg:['Lineer Regresyon','Noktalara en iyi oturan çizgiyi bilgisayar nasıl buluyor? Canlı gradyan alçalma.'],
aktivasyon:['Aktivasyon Fonksiyonları','Sigmoid, tanh, ReLU: bir nöron neden eğriye ihtiyaç duyar?'],
xor:['XOR Problemi','Dört nokta, iki renk, bir cetvel. Tek doğrunun çözemediği bulmaca.'],
neural:['Neural Network','Nörondan ağa: ağırlıkların kendi kendine öğrenmesini adım adım izle.'],
opt:['Optimizerlar','Aynı eğimle daha akıllı inmek: momentum ve Adam ne değiştiriyor?'],
ovf:['Aşırı Öğrenme','Ezber mi, öğrenme mi? Farkı ölç ve ezberi engelle.'],
cnn:['Görüntü ve CNN','Bilgisayar bir resme nasıl bakar? Filtreyi kendin gezdir.'],
softmax:['Softmax ve Sıcaklık','Skorlar nasıl olasılığa döner, "yaratıcılık" düğmesi ne yapar?'],
gen:['Üretim Stratejileri','Dil modeli sıradaki kelimeyi nasıl seçiyor? Açgözlü, top-k, top-p, beam.'],
rnn:['RNN','Kendine not bırakan ağ ve hatanın zamanda geri yolculuğu.'],
lstm:['LSTM ve GRU','Neyi unutacağını seçen ağ: hafıza otoyolu ve kapılar.'],
vektor:['Vektör ve Nokta Çarpım','İki kelime ne kadar benzer? Anlam bir ok olunca.'],
tok:['Tokenizasyon','Model harf de kelime de görmez. Metin parçalara nasıl bölünür?'],
embedding:['Kelime Temsili','Anlamı sayıya gömmek: yakın kelimeler uzayda komşu olur.'],
seq2seq:['Seq2Seq','İki LSTM ve bir köprü: çeviri modelleri ve darboğaz.'],
attention:['Self-Attention','Her kelime ötekilere bakar: Q, K, V sayılarla.'],
multihead:['Multi-Head Attention','Aynı cümleye aynı anda birçok gözle bakmak.'],
transformer:['Transformer Bloğu','Bütün parçalar tek tuğlada birleşiyor.'],
paper:['Attention Is All You Need','2017 makalesini bölüm bölüm birlikte okuyoruz.'],
bg:['BERT ve GPT','Aynı bloktan iki farklı model: biri iki yana, öteki yalnız sola bakar.'],
gpt:['Sıfırdan Minik GPT','7+5= yaz, minik dil modelinin cevabı nasıl bulduğunu içinden izle.'],
ft:['İnce Ayar ve RLHF','Metin tamamlayan modelden asistana: LoRA ve tercih eğitimi.'],
ev:['Değerlendirme','"Bu model daha iyi" ne demek? Şansla gerçeği ayır.'],
rag:['RAG','Modele cevabı ezberletme, önüne koy.'],
agent:['Ajanlar ve Harness','Modelin etrafındaki döngü: araçlar, sınırlar, zehirli belge.'],
vae:['Autoencoder ve VAE','Sıkıştır, aç, yeni bir şey üret.'],
gan:['GAN','Sahtekâr ile polisin oyunu: iki ağ birbirini eğitiyor.'],
dif:['Diffusion','Gürültüden resme, adım adım.'],
t2i:['Metinden Görüntüye','İstemi dinleyen diffusion: yönlendirme nasıl çalışıyor?']};
const G={site:['Erdem Erzurumlu','Tarayıcıda çalışan canlı simülasyonlarla öğrenme alanı.','erdemerzurumlu.dev','#f0a032'],bilgisayar:['Bilgisayar Bilimi','Röleden işletim sistemine: canlı simülasyonlu Türkçe dersler.','BİLGİSAYAR BİLİMİ','#4fd08a'],fizik:['Fizik','Evrenin ilk anından bugüne, canlı simülasyonlarla.','FİZİK','#a98bff'],blog:['Blog','Yapay zekâ üzerine kısa ve sade yazılar, küçük deneyler.','BLOG','#6fb7ff']};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sayfa=(yol,hedef,t,d,img)=>{const f=P.join(kok,yol,'index.html');fs.mkdirSync(P.dirname(f),{recursive:true});fs.writeFileSync(f,`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)} — Erdem Erzurumlu</title><meta name="description" content="${esc(d)}">
<meta property="og:type" content="article"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Erdem Erzurumlu">
<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${S+yol}/">
<meta property="og:image" content="${S}img/paylasim/${img}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script>location.replace(${JSON.stringify(hedef)})</script>
<style>body{background:#06070b;color:#eef0f6;font:17px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:90vh;padding:20px}a{color:#ffd45a}</style></head>
<body><p>${esc(t)}: <a href="${esc(hedef)}">sayfaya git</a></p></body></html>
`)};
/* Yazı sayfası: metnin tamamı HTML'in içinde (arama motoru ve asistanlar JS çalıştırmadan okuyabilsin).
   Tarayıcıda blog/index.html aynı sekmede yerinde açılır; açılamazsa düz metin görünür. Metin çevirici blog/index.html'den alınır. */
const BI=fs.readFileSync(P.join(kok,'blog/index.html'),'utf8'),md=new Function('esc',BI.slice(BI.indexOf('function mat('),BI.indexOf('const PF={'))+';return md')(esc);
const yazi=p=>{const u=S+'blog/'+p.slug+'/',t=p.title,d=p.summary||'',img=S+'img/paylasim/yazi-'+p.slug+'.jpg';
  const g=md(fs.readFileSync(P.join(kok,'blog/yazilar',p.slug+'.md'),'utf8')).replace(/<iframe src="[^"]*"[^>]*><\/iframe>/g,'<p><a href="../#/'+p.slug+'">Canlı simülasyonu aç</a></p>').replace(/<a href="#" data-git="[^"]*">([\s\S]*?)<\/a>/g,'<b>$1</b>').replace(/<i data-i="[^"]*">.*?<\/i>/g,'')
    .replace(/(src|poster)="yazilar\//g,'$1="../yazilar/').replace(/(src|poster)="\.\.\/blog\//g,'$1="../').replace(/href="#\/([\w-]+)"/g,'href="../$1/"').replace(/href="\.\.\/(yapay-zeka|bilgisayar-bilimi|medeniyet)/g,'href="../../$1');
  const ld={'@context':'https://schema.org','@type':'BlogPosting',headline:t,description:d,datePublished:p.date,inLanguage:'tr',image:img,url:u,author:{'@type':'Person',name:'Erdem Erzurumlu',url:S}};
  const f=P.join(kok,'blog',p.slug,'index.html');fs.mkdirSync(P.dirname(f),{recursive:true});fs.writeFileSync(f,`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)} — Erdem Erzurumlu</title><meta name="description" content="${esc(d)}"><link rel="canonical" href="${u}">
<meta property="og:type" content="article"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Erdem Erzurumlu">
<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${u}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<script>(function(){var k=document.documentElement,g=function(){k.style.visibility=''};k.style.visibility='hidden';k.style.background='#06070b';var z=setTimeout(g,6000);
fetch('../index.html').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){clearTimeout(z);history.replaceState(null,'','../#/${p.slug}');document.open();document.write(h);document.close()}).catch(function(){clearTimeout(z);g()})})()</script>
<style>body{background:#06070b;color:#eef0f6;font:17px/1.7 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:32px 20px 80px}a{color:#8fb8ff}img,video{max-width:100%;height:auto}pre,.tb{overflow-x:auto}pre{background:#111a30;padding:14px;border-radius:10px}table{border-collapse:collapse}td,th{border:1px solid #2a3350;padding:7px 10px;text-align:left}nav div{margin:10px 0}nav code{display:block;white-space:pre-wrap;color:#ffd45a}</style></head>
<body><p><a href="../">Blog</a> · Erdem Erzurumlu · <time datetime="${p.date}">${p.date}</time></p><article>${g}</article></body></html>
`)};
(async()=>{const K=Object.keys(G).map(k=>[k,...G[k]]);
  for(const k in D){sayfa('ders/'+k,'../../yapay-zeka/index.html#ders='+k,D[k][0],D[k][1],'ders-'+k);K.push(['ders-'+k,...D[k],'YAPAY ZEKÂ DERSİ','#f0a032'])}
  for(const p of JSON.parse(fs.readFileSync(P.join(kok,'blog/yazilar/index.json'),'utf8'))){yazi(p);K.push(['yazi-'+p.slug,p.title,p.summary||'','BLOG YAZISI','#6fb7ff'])}
  /* sitemap: yazı adresleri index.json ile aynı kalsın */
  const sm=P.join(kok,'sitemap.xml');fs.writeFileSync(sm,fs.readFileSync(sm,'utf8').replace(/<url><loc>[^<]*\/blog\/[\w-]+\/<\/loc>.*?<\/url>\n?/g,'').replace('</urlset>',JSON.parse(fs.readFileSync(P.join(kok,'blog/yazilar/index.json'),'utf8')).map(p=>'<url><loc>'+S+'blog/'+p.slug+'/</loc><lastmod>'+p.date+'</lastmod></url>\n').join('')+'</urlset>'));
  const I=P.join(kok,'img/paylasim');fs.mkdirSync(I,{recursive:true});const E=K.filter(k=>process.argv.includes('--hepsi')||!fs.existsSync(P.join(I,k[0]+'.jpg')));
  if(E.length){const b=await require('playwright').chromium.launch(),g=await b.newPage({viewport:{width:1200,height:630}});let y='';let r=7;const rn=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<170;i++)y+=`<circle cx="${rn()*1200|0}" cy="${rn()*630|0}" r="${(.5+rn()*1.3).toFixed(1)}" fill="#fff" opacity="${(.2+rn()*.6).toFixed(2)}"/>`;
    for(const [ad,t,d,u,c] of E){await g.setContent(`<body style="margin:0;width:1200px;height:630px;background:radial-gradient(circle at 92% 12%,${c}55,transparent 46%),radial-gradient(circle at 8% 110%,#29407c88,transparent 50%),#06070b;color:#fff;font-family:Inter,'Segoe UI',sans-serif;position:relative;overflow:hidden"><svg width="1200" height="630" style="position:absolute;inset:0">${y}</svg><div style="position:absolute;inset:70px 80px;display:flex;flex-direction:column"><div style="color:${c};font-weight:700;font-size:27px;letter-spacing:3px">${esc(u)}</div><div style="margin:auto 0"><div style="font-size:${t.length>38?66:t.length>22?80:98}px;font-weight:800;line-height:1.08;text-wrap:balance">${esc(t)}</div><div style="font-size:35px;line-height:1.4;color:#c9d1e6;margin-top:28px;max-width:1000px">${esc(d)}</div></div><div style="font-size:27px;color:#9aa6c6">erdemerzurumlu.dev</div></div>`);await g.screenshot({path:P.join(I,ad+'.jpg'),type:'jpeg',quality:80})}await b.close()}
  console.log(K.length+' sayfa/kart, '+E.length+' görsel çizildi')})();
