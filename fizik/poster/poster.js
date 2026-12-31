/* Evren posteri: 10 durak. Sayılar yol haritasıyla (js/timeline.js) aynı. */
(function(){
const E='var(--el)',H='var(--h)',HE='var(--he)',Z='var(--z)',Y='var(--yz)',B='var(--bg)',C='var(--cz)',S='var(--sn)';
const c=(x,y,r,f,s)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="2"':'')+'/>';
const l=(d,s,w)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"/>';
const t=(x,y,a,f,z)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(z||12)+'" font-weight="700" fill="'+f+'">'+a+'</text>';
const el=(x,y)=>c(x,y,8,E)+t(x,y+4.5,'−',B,14);
const zem='<circle cx="44" cy="44" r="42" fill="var(--k)" stroke="'+C+'" stroke-width="2"/>';
const IC=[
 /* kuvvetler */ l('M44 14V30M44 30C44 42 20 40 20 66M44 30C44 42 36 46 36 68M44 30C44 42 52 46 52 68M44 30C44 42 68 40 68 66',Y,3)+c(44,14,6,E),
 /* kuarklar */ c(44,45,27,'none',S)+l('M34 38L54 38L44 58Z',S,2)+c(33,37,9,Z)+c(55,37,9,Z)+c(44,59,9,H)+t(33,41,'u',B)+t(55,41,'u',B)+t(44,63,'d',B),
 /* elektron ile pozitron */ el(26,44)+c(62,44,8,'none',E)+t(62,48.5,'+',E,14)+l('M44 26V34M44 54V62M37 44H51M39 39L49 49M49 39L39 49',HE,2),
 /* çekirdek */ c(36,37,11,Z)+c(53,37,11,S)+c(36,53,11,S)+c(53,53,11,Z)+t(36,41.5,'+',B,14)+t(53,57.5,'+',B,14),
 /* atom */ c(44,44,28,'none',S)+c(44,44,9,Z)+t(44,48.5,'+',B,14)+el(64,24),
 /* yıldız */ l('M44 12C46 34 54 42 76 44C54 46 46 54 44 76C42 54 34 46 12 44C34 42 42 34 44 12Z',HE,2.5)+c(44,44,8,HE)+c(66,22,2.5,Y)+c(22,64,2.5,Y)+c(66,66,2,Y),
 /* güneş ve dünya */ c(30,44,15,HE)+l('M30 21V24M30 64V67M10 44H7M14 28L12 26M14 60L12 62',HE,2.5)+l('M56 18A36 36 0 0 1 56 70',C,2)+c(66,44,7,H),
 /* pil, tel ve ampul */ l('M33 31H18V64H36M55 31H70V64H50',E,2.5)+l('M38 54V74M48 58V70',Y,3.5)+c(44,29,14,'var(--k)',HE)+l('M32 31L38 31L41 23L47 37L50 31L56 31',HE,2.3)+c(18,48,4,E)+c(70,48,4,E),
 /* transistör */ '<rect x="22" y="22" width="44" height="44" rx="4" fill="none" stroke="'+Y+'" stroke-width="2.5"/>'+l('M30 22V13M44 22V13M58 22V13M30 66V75M44 66V75M58 66V75M22 30H13M22 44H13M22 58H13M66 30H75M66 44H75M66 58H75',Y,2)+t(35,50,'0',S,17)+t(53,50,'1',E,17),
 /* ağ */ [22,44,66].map(y=>[33,55].map(z=>l('M20 '+y+'L44 '+z,C,1.6)+l('M44 '+z+'L68 44',S,1.6)).join('')).join('')+[22,44,66].map(y=>c(20,y,6,H)).join('')+[33,55].map(y=>c(44,y,6,Z)).join('')+el(68,44)
].map(x=>'<svg viewBox="0 0 88 88" aria-hidden="true">'+zem+x+'</svg>');
const br=(...a)=>'<div class="br">'+a.map(x=>'<i style="width:'+x[0]+'%;background:'+x[1]+'"></i>').join('')+'</div>';
const D=[
 ['0 – 10<sup>−12</sup> sn','saniyenin trilyonda biri','Dört kuvvet ayrıldı','Başta tek kuvvet oldukları düşünülüyor. Sırayla koptular: kütleçekim, güçlü kuvvet, en son <u>zayıf ile elektromanyetik</u>. İlk iki kopuş henüz teori.','<b>Kaynayan çorba</b><span>kuark, elektron, ışık</span>'],
 ['10<sup>−5</sup> sn','saniyenin yüz binde biri','Proton ve nötron','Evren soğuyunca kuarklar üçer üçer kenetlendi. İki <u>yukarı (u)</u>, bir <u>aşağı (d)</u> kuark proton eder; bir yukarı, iki aşağı nötron.','<b>Proton, nötron, elektron</b><span>hepsi ayrı ayrı uçuyor</span>'],
 ['1 – 10 sn','ilk saniyeler','Geriye kalan elektron','Elektron en baştan beri vardı. Zıt yüklü ikizi pozitronla çarpışıp ışığa dönüştü. <u>Yaklaşık milyarda biri</u> eş bulamadı ve kaldı: bugünkü elektronlar.',br([85.7,Z],[14.3,S])+'<b>6 protona 1 nötron</b>'],
 ['3 – 20 dk','bir çay molası','İlk çekirdekler','Proton ve nötronlar birleşti: helyum çekirdeği. Sonra evren soğudu ve <u>ocak söndü</u>. Daha ağır elementler yıldızları bekledi.',br([75,H],[25,HE])+'<b>%75 hidrojen, %25 helyum</b><span>kütlece; eser miktarda lityum</span>'],
 ['380 bin yıl','sıcaklık 3.000 dereceye indi','İlk atom, ilk ışık','Çekirdek sonunda <u>elektronu yakaladı</u>: ilk atom. Önü açılan ışık yola çıktı. O ışığı bugün hâlâ ölçüyoruz.',br([92,H],[8,HE])+'<b>12 hidrojene 1 helyum</b><span>aynı oran, bu kez atom sayısıyla</span>'],
 ['100 milyon yıl','yıldızlar; galaksiler az sonra','İlk yıldızlar ve galaksiler','Gaz çöktü, yıldızlar yandı. İçlerinde karbon, oksijen ve <u>silisyum</u> pişti; patlayınca uzaya saçıldı. Yıldızlar toplandı, galaksi oldu.','<b>Yeni: karbon, oksijen, demir</b><span>bilinen en eski galaksi: 280 milyon</span>'],
 ['9,2 milyar yıl','yani 4,6 milyar yıl önce','Güneş ve Dünya','Eski yıldızların külünden yeni bir bulut çöktü. Ortası Güneş, kalan toz gezegen oldu. Dünya\'nın kumundaki <u>silisyum</u> da o külden.',br([73,H],[25,HE],[2,Z])+'<b>Güneş: %73 H, %25 He, %2 ağır</b><span>Dünya: demir, oksijen, silisyum</span>'],
 ['1800 – 1897','Volta, Faraday, Thomson','Elektrik','1800 ilk pil. 1831 mıknatısla elektrik üretildi. 1897\'de telde akanın ne olduğu anlaşıldı: 3. duraktan kalan <u>elektron</u>.','<b>Elektron telde akıyor</b><span>ışık, motor, telgraf</span>'],
 ['1947','transistör, sonra bilgisayar','Elektronik','Transistör, elektronun yolunu açıp kapatan anahtar: <u>açık 1, kapalı 0</u>. İlki germanyumdandı, sonra silisyuma geçildi. 1971\'de binlercesi tek çipteydi.','<b>Elektron silisyumda</b><span>6. durakta pişen element</span>'],
 ['2017','Transformer','Yapay zekâ','1958\'de ilk öğrenen yapay nöron, 2017\'de Transformer. Bugün <u>milyarlarca transistör</u> sayı çarpıp topluyor ve sıradaki kelimeyi seçiyor.','<b>Elektron hesap yapıyor</b><span>13,8 milyar yıl sonra</span>']];
const dal='<svg viewBox="0 0 330 128" width="100%" role="img" aria-label="Dört kuvvetin ayrılma sırası">'
 +l('M6 64H60C80 64 76 14 100 14H214',Y,3)+l('M60 64H112C132 64 128 48 150 48H214',Y,3)+l('M112 64C128 64 128 98 146 98H162C178 98 176 82 192 82H214M162 98C178 98 176 116 192 116H214',E,3)
 +[[60,64,43],[112,64,36],[162,98,12]].map(a=>c(a[0],a[1],5,E)+'<text x="'+(a[0]-4)+'" y="'+(a[1]+21)+'" text-anchor="middle" font-size="11.5" fill="'+S+'">10<tspan dy="-5" font-size="9.5">−'+a[2]+'</tspan></text>').join('')
 +[[14,'kütleçekim'],[48,'güçlü'],[82,'zayıf'],[116,'elektromanyetik']].map(a=>'<text class="gz" x="222" y="'+(a[0]+5)+'" font-size="14" font-weight="600" fill="'+Y+'">'+a[1]+'</text>').join('')+'</svg>';
document.getElementById('p').innerHTML='<h1>Elektronun yolculuğu</h1><p class="alt">Büyük Patlama\'dan yapay zekâya 10 durak. Hepsini bağlayan <b>turuncu çizgi</b>: elektron.</p>'
 +D.map((d,i)=>'<section class="d'+(i===9?' son':'')+'"><div class="zm"><b>'+d[0]+'</b><span>'+d[1]+'</span></div><div class="ic">'+IC[i]+'</div><div class="mt"><h2><i>'+(i+1)+'</i><span>'+d[2]+'</span></h2><p>'+d[3]+'</p></div><div class="ny">'+d[4]+(i<7?'<a class="ayr" href="../hikaye/#b'+(i+1)+'">Uzun hikâyesi →</a>':'')+'</div></section>').join('')
 +'<div class="ay"><div><h3>Kuvvetler hangi sırayla ayrıldı? (saniye)</h3>'+dal+'</div><div><h3>Beş sayı</h3><dl>'
 +[['20 dk','ilk çekirdekler tamam'],['%75 / %25','hidrojen / helyum'],['380 bin','yıl: ilk atom'],['4,6 milyar','yıl önce: Dünya'],['13,8 milyar','yıl: evrenin yaşı']].map(a=>'<dt class="gz">'+a[0]+'</dt><dd>'+a[1]+'</dd>').join('')
 +'</dl></div><div><h3>Tek nefeste anlat</h3><p class="gz">Kuvvetler ayrıldı, kuarklar <b>proton</b> oldu, <b>elektron</b> artakaldı. Çekirdekler pişti, elektronu yakaladı: <b>atom</b>. Atomlar <b>yıldız</b> oldu, yıldızın külü <b>Dünya</b>. Dünya\'da elektronu telde akıttık: <b>elektrik</b>. Silisyumda durdurduk: <b>transistör</b>. Milyarlarcasını dizdik: <b>yapay zekâ</b>.</p></div></div><p class="not">Zaman çizgisi ölçekli değil. İlk saniyeye ait tarihler yaklaşıktır, 10<sup>−12</sup> saniyeden öncesi deneyle sınanmadı. erdemerzurumlu.dev/fizik</p>';
const b=document.body,ds=[...document.querySelectorAll('.d')],ip=document.querySelector('.ipucu'),say=()=>document.getElementById('say').textContent=ds.filter(x=>x.classList.contains('ac')).length+' / 10';
function mod(m){b.classList.toggle('bos',m==='bos');ip.hidden=m!=='bos';ds.forEach(x=>{x.classList.remove('ac');m==='bos'?x.setAttribute('tabindex',0):x.removeAttribute('tabindex')});say();document.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x.dataset.m===m))}
document.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{mod(x.dataset.m);history.replaceState(null,'',x.dataset.m==='bos'?'#bos':'#')});
ds.forEach(x=>{const f=()=>{if(b.classList.contains('bos')){x.classList.toggle('ac');say()}};x.onclick=f;x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
document.getElementById('kapat').onclick=()=>mod('bos');mod(location.hash==='#bos'?'bos':'dolu');
})();
