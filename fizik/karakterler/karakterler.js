/* Evrenin karakterleri: kart ızgarası, ayrıntı penceresi ve «Ben kimim?» oyunu */
(function(){
const Z='#ff7a5c',H='#7fb2ff',E='#ffb43c',G='#8d94ad',Y='#f3efe4',K='#0d1022',HE='#ffd166',M='#c3a6ff',$=i=>document.getElementById(i);
const c=(x,y,r,f,s,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="'+(w||2)+'"':'')+'/>';
const l=(d,s,w,x)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+(w||2.5)+'" stroke-linecap="round" stroke-linejoin="round" '+(x||'')+'/>';
const t=(x,y,a,f,z)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="'+z+'" font-weight="700" fill="'+f+'">'+a+'</text>';
/* göz: yalnız iki nokta, ifadesiz */
const g=(x,y,a,r)=>c(x-a,y,r||3.6,K)+c(x+a,y,r||3.6,K);
const yay=(x1,y1,x2,y2,n,h,s)=>{let d='M'+x1+' '+y1;for(let i=0;i<n;i++){const f=(i+.5)/n,e=(i+1)/n,a=Math.atan2(y2-y1,x2-x1)+Math.PI/2,k=(i%2?-1:1)*h;d+='Q'+(x1+(x2-x1)*f+Math.cos(a)*k)+' '+(y1+(y2-y1)*f+Math.sin(a)*k)+' '+(x1+(x2-x1)*e)+' '+(y1+(y2-y1)*e)}return l(d,s,3)};
/* p proton + n nötronu iç içe halkalara dizer */
const cek=(x,y,p,n,r)=>{let N=p+n,A=[],k=0;while(A.length<N){const m=k?Math.min(N-A.length,k*6):1,rr=k*r*1.62;for(let i=0;i<m;i++){const a=i/m*6.283+k*.5;A.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr])}k++}let o=0;return A.map((q,i)=>{const pr=Math.floor((i+1)*p/N)>Math.floor(i*p/N);return c(q[0],q[1],r,pr?Z:G,K,1)}).reverse().join('')};
const atom=(p,n,r,hal)=>{let s='';hal.forEach((e,i)=>{const R=hal.length===1?48:30+i*(38/(hal.length-1||1))*.98;s+=c(80,75,R,'none','#3a4163',1.6);for(let j=0;j<e;j++){const a=j/e*6.283+i*.7-.7;s+=c(80+Math.cos(a)*R,75+Math.sin(a)*R,hal.length>2?3.2:5,E)}});return s+cek(80,75,p,n,r)};
const CZ={
 kuark:()=>c(56,62,27,Z)+c(108,62,27,Z)+c(82,104,27,H)+t(56,56,'u',K,20)+t(108,56,'u',K,20)+t(82,98,'d',K,20)+g(56,68,7,3)+g(108,68,7,3)+g(82,110,7,3),
 gluon:()=>c(32,75,20,Z)+c(128,75,20,H)+l('M52 75c4-16 12-16 12 0s-8 12-4 0 14-16 14 0-8 12-4 0 14-16 14 0-8 12-4 0 14-16 14 0-8 12-4 0 10-14 14 0','#8fe0b4',4)+g(32,75,6,3)+g(128,75,6,3),
 elektron:()=>c(80,75,34,E)+g(80,68,11,4.4)+l('M68 88H92',K,6)+yay(12,75,38,75,3,8,E)+yay(122,75,148,75,3,8,E),
 pozitron:()=>c(80,75,34,'none',E,4)+c(69,66,4.4,E)+c(91,66,4.4,E)+l('M80 78V98M70 88H90',E,5),
 foton:()=>yay(6,75,58,75,5,16,HE)+yay(104,75,142,75,4,16,HE)+c(81,75,23,HE)+g(81,73,8)+l('M138 66L150 75L138 84',HE,3),
 notrino:()=>c(80,75,30,'none','#aab0c6',2.5).replace('/>',' stroke-dasharray="5 6"/>')+c(71,72,4,'#aab0c6')+c(89,72,4,'#aab0c6')+l('M8 75H40M120 75H146M139 68l8 7l-8 7','#59607e',2.5),
 higgs:()=>[34,58,82,106,130].map(y=>l('M4 '+(y-6)+'q19 -12 38 0t38 0t38 0t38 0','#4b4378',2)).join('')+c(80,75,30,M)+t(80,95,'H',K,20)+g(80,68,10),
 proton:()=>c(80,75,50,'rgba(255,122,92,.18)',Z,3)+l('M60 66L100 66L80 100Z','#8fe0b4',3)+c(60,64,17,Z)+c(100,64,17,Z)+c(80,100,17,H)+t(60,70,'u',K,17)+t(100,70,'u',K,17)+t(80,106,'d',K,17)+t(124,38,'+',Z,30),
 notron:()=>c(80,75,50,'rgba(141,148,173,.18)',G,3)+l('M60 66L100 66L80 100Z','#8fe0b4',3)+c(60,64,17,H)+c(100,64,17,H)+c(80,100,17,Z)+t(60,70,'d',K,17)+t(100,70,'d',K,17)+t(80,106,'u',K,17),
 hidrojen:()=>atom(1,0,17,[1])+t(80,82,'+',K,20),doteryum:()=>c(80,75,48,'none','#3a4163',1.6)+c(80+34,75-34,5,E)+c(66,75,16,Z)+c(94,75,16,G)+t(66,82,'+',K,20),
 helyum:()=>c(80,75,50,'none','#3a4163',1.6)+c(30,75,5,E)+c(130,75,5,E)+c(69,64,14,Z)+c(91,64,14,G)+c(69,86,14,G)+c(91,86,14,Z)+t(69,70,'+',K,17)+t(91,92,'+',K,17),
 karbon:()=>atom(6,6,6,[2,4]),silisyum:()=>atom(14,14,4,[2,8,4]).replace(/<circle cx="80" cy="75" r="30"[^>]*>/,m=>m),demir:()=>atom(26,30,3,[2,8,14,2]),
 cekim:()=>[0,1,2,3,4].map(i=>'<ellipse cx="80" cy="'+(62+i*15)+'" rx="'+(70-i*15)+'" ry="'+(17-i*3.4)+'" fill="none" stroke="'+M+'" stroke-width="1.8" opacity="'+(.45+i*.12)+'"/>').join('')+c(80,112,17,M)+g(80,111,6,3)+c(26,50,6,E),
 guclu:()=>cek(80,75,2,2,20)+l('M22 75H40M34 68l7 7l-7 7M138 75H120M126 68l-7 7l7 7M80 18V34M73 28l7 7l7-7M80 132V116M73 122l7-7l7 7',M,3.5),
 em:()=>'<path d="M48 28V78a32 32 0 0 0 64 0V28H92V78a12 12 0 0 1-24 0V28Z" fill="'+M+'"/><path d="M48 28H68V44H48ZM92 28H112V44H92Z" fill="'+Y+'"/>'+t(58,42,'N',K,14)+t(102,42,'S',K,14)+g(80,100,8)+l('M20 34q-10 40 6 74M140 34q10 40 -6 74','#6d5f9c',2.5),
 zayif:()=>c(38,75,25,G)+c(122,75,25,Z)+g(38,73,8,3.2)+g(122,73,8,3.2)+l('M68 75H92M86 67l8 8l-8 8',M,4)+t(38,122,'nötron',Y,13)+t(122,122,'proton',Y,13)+c(80,40,6,E)+l('M80 62V52',M,2),
 karanlik:()=>[[40,40],[120,44],[30,104],[128,108],[80,75],[80,20],[82,132]].map((p,i,A)=>A.slice(i+1).filter(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<66).map(q=>l('M'+p+'L'+q,'#343a58',7)).join('')).join('')+[[40,40],[120,44],[30,104],[128,108],[80,20],[82,132]].map(p=>c(p[0],p[1],9,'#343a58')).join('')+c(80,75,25,'#1b2038','#5a6286',2)+c(71,73,3.6,'#aab0c6')+c(89,73,3.6,'#aab0c6')};
const sv=k=>'<svg viewBox="0 0 160 150" aria-hidden="true">'+CZ[k.id]()+'</svg>';
const TU={p:'Parçacıklar',b:'Proton ve nötron',e:'Elementler',y:'Yıldızlar ve olaylar',k:'Kuvvetler',g:'Gizemli'},HS={c:'kütleçekim',g:'güçlü',m:'elektromanyetik',z:'zayıf'};
/* içindekiler: [kart, etiket]; yalnız parçalardan oluşanlarda */
const pne=(p,n,e)=>[['proton',p+' proton']].concat(n?[['notron',n+' nötron']]:[],[['elektron',e+' elektron']]);
const IC={proton:[['kuark','2 yukarı kuark'],['kuark','1 aşağı kuark'],['gluon','gluonlar']],notron:[['kuark','1 yukarı kuark'],['kuark','2 aşağı kuark'],['gluon','gluonlar']],hidrojen:pne(1,0,1),doteryum:pne(1,1,1),helyum:pne(2,2,2),karbon:pne(6,6,6),silisyum:pne(14,14,14),demir:pne(26,30,26)};
const nyd=k=>IC[k.id]?[['neyden',IC[k.id].map(x=>x[1]).join(' + ')]]:k.t==='g'?[['neyden','bilinmiyor']]:k.t==='y'&&!['supernova','fuzyon'].includes(k.id)?[['neyden',k.kur.split(';')[0].replace(/\.$/,'')]]:[];
const oz=k=>k.t==='k'||k.t==='y'?[k.yuk,k.kut,k.omr].map(x=>{const i=x.indexOf(': ');return[x.slice(0,i),x.slice(i+2)]}):[['yük',k.yuk],['kütle',k.kut],['ömür',k.omr]];
const dl=A=>'<dl>'+A.map(a=>'<dt>'+a[0]+'</dt><dd>'+a[1]+'</dd>').join('')+'</dl>';
/* element kimyası: çekirdeğin basamak basamak kuruluşu + elektron katmanları */
const AD={H:'hidrojen',He:'helyum',Be:'berilyum',C:'karbon',O:'oksijen',Si:'silisyum',S:'kükürt',Ar:'argon',Ca:'kalsiyum',Ti:'titanyum',Cr:'krom',Fe:'demir',Ni:'nikel',Co:'kobalt'};
const daire=h=>[...h.matchAll(/(\d)([spd])<sup>(\d+)<\/sup>/g)].map(q=>{const o={s:1,p:3,d:5}[q[2]],n=+q[3];return'<span class="da"><b>'+q[1]+q[2]+'</b>'+Array.from({length:o},(_,i)=>'<i>'+(i<n?'<u></u>':'')+(i<n-o?'<u></u>':'')+'</i>').join('')+'</span>'}).join('');
const kim=k=>{const m=KM[k.id];if(!m)return'';const f=m.yol[0],z=m.yol[1];const oku='<p class="kn ok"><b>Nasıl okunur?</b> Harfler elementin kısaltması: '+f[0]+' yazılır, <b>“'+AD[f[0]]+'”</b> diye okunur. Üstteki sayıyla birlikte söylersen <b>“'+AD[f[0]]+' '+(f[1]+f[2])+'”</b>. <i class="pt"></i> proton, <i class="pt nt"></i> nötron. Alttaki <b>'+f[1]+'</b> proton sayısı, elementin adını bu belirler. Üstteki <b>'+(f[1]+f[2])+'</b> ise proton + nötron ('+f[1]+' + '+f[2]+').'+(z&&f[3]==='+ helyum'?' Üstüne 2 proton + 2 nötronluk bir helyum gelince '+f[1]+' + 2 = '+(f[1]+2)+' proton olur: artık adı <b>'+AD[z[0]]+'</b>.':'')+'</p>',r=x=>x>40?4.1:x>25?4.7:x>8?6:9;
 return'<h3>Çekirdeği nasıl kuruldu?</h3>'+(m.bas?'<p class="kn ok">'+m.bas+'</p>':'')+oku+'<ol class="yl">'+m.yol.map((a,i)=>'<li'+(i===m.yol.length-1?' class="snn"':'')+'><svg viewBox="0 0 76 76" aria-hidden="true">'+cek(38,38,a[1],a[2],r(a[1]+a[2]))+'</svg><b class="nk"><span><sup>'+(a[1]+a[2])+'</sup><sub>'+a[1]+'</sub></span>'+a[0]+'</b><small>'+(k.id==='doteryum'&&i===1?'döteryum':k.id==='helyum'&&i===1?'döteryum':AD[a[0]]+'-'+(a[1]+a[2]))+'<br>'+a[1]+' proton<br>'+(a[2]?a[2]+' nötron':'nötron yok')+'</small>'+(a[3]?'<em>'+a[3]+' →</em>':'')+'</li>').join('')+'</ol><p class="kn">'+m.yn+'</p>'+(m.ek?'<h3>'+m.ek[0]+'</h3>'+m.ek[1].map(x=>'<p class="kn">'+x+'</p>').join(''):'')
 +'<h3>Elektronları nerede oturuyor?</h3><p class="kn ok">Çekirdeğin çevresini bir <b>apartman</b> gibi düşün. <b>Katman</b> kattır: 1. kat çekirdeğe en yakın. Katlarda <b>s, p, d</b> adlı daireler var. s dairesinde 1, p\'de 3, d\'de 5 oda bulunur ve <b>her odaya en çok 2 elektron</b> sığar. Önce herkes boş odaya tek başına yerleşir, oda kalmayınca ikişer olurlar.</p><ul class="apt">'+m.el.map((a,i)=>'<li><span class="kt">'+(i+1)+'. kat<small>'+a[0]+' elektron</small></span><span class="dr">'+daire(a[1])+'</span></li>').reverse().join('')+'</ul><p class="kn">Kimyada bu kısaca şöyle yazılır: <b class="orb">'+m.el.map(a=>a[1]).join(' ')+'</b>. Örneğin <b>'+m.el[m.el.length-1][1].split(' ')[0]+'</b>: '+m.el.length+'. katın s dairesinde '+m.el[m.el.length-1][1].match(/<sup>(\d+)/)[1]+' elektron.</p><p class="kn">'+m.sn+''+(k.id==='demir'?' <span>3. kat dolmadan 4. kata geçilmesi garip gelebilir: 4s dairesine girmek 3d\'ye girmekten biraz daha kolaydır, önce o dolar.</span>':'')+'<span>'+(m.yol.length>1&&!['doteryum','helyum'].includes(k.id)?' Yıldızın içi çok sıcak olduğu için elektronlar orada serbesttir; çekirdeğin çevresine ancak uzayda soğuyunca dizilirler.':'')+'</span></p>'};
/* gökcisimleri: basamak çizimleri (90×76) */
const isin=(x,y,a,b,n,s)=>{let d='';for(let i=0;i<n;i++){const q=i/n*6.283;d+='M'+(x+Math.cos(q)*a).toFixed(1)+' '+(y+Math.sin(q)*a).toFixed(1)+'L'+(x+Math.cos(q)*b).toFixed(1)+' '+(y+Math.sin(q)*b).toFixed(1)}return l(d,s,2.5)};
const KZ='#ff6a4d',BY='#dbe8ff';
const pr=(x,y)=>c(x,y,9,Z)+t(x,y+5,'+',K,14),nt=(x,y)=>c(x,y,9,G);
const EV={iter:()=>pr(22,38)+pr(68,38)+l('M38 38H32M35 34l-4 4l4 4M52 38H58M55 34l4 4l-4 4M45 24V52',M,2.5),dot:()=>pr(37,38)+nt(53,38)+c(74,16,4.5,'none',E)+t(74,19.5,'+',E,10)+l('M60 28L68 21',S_,2)+l('M14 60q5 -7 10 0t10 0',S_,2),
 he3:()=>pr(36,32)+nt(53,32)+pr(45,47)+yay(60,50,84,64,3,5,HE),iki3:()=>pr(13,30)+nt(28,30)+pr(20,44)+pr(62,30)+nt(77,30)+pr(70,44)+l('M36 58H54M42 53l-6 5l6 5M48 53l6 5l-6 5',M,2.5),
 he4:()=>pr(37,29)+nt(53,29)+nt(37,45)+pr(53,45)+pr(12,62)+pr(78,62),bulut:()=>[[30,34,15],[48,28,17],[62,42,14],[42,48,16]].map(q=>c(q[0],q[1],q[2],'rgba(127,178,255,.28)')).join('')+[[24,30],[52,20],[70,40],[36,56],[46,38],[60,54]].map(q=>c(q[0],q[1],1.8,H)).join(''),
 gunes:()=>c(45,38,15,HE)+isin(45,38,20,27,10,HE),dev:()=>c(45,38,33,'rgba(255,106,77,.35)')+c(45,38,27,KZ)+c(45,38,7,HE),
 ayrim:()=>c(16,38,9,HE)+l('M28 34C42 30 44 18 58 18M28 42C42 46 44 58 58 58',S_,2.5)+c(70,18,6,BY)+c(70,58,5,HE)+isin(70,58,8,15,8,Z),
 sogan:()=>[[33,H],[27,HE],[21,G],[15,Z]].map(q=>c(45,38,q[0],K,q[1],2)).join('')+c(45,38,8,'#e8e4da'),
 cok:()=>c(45,38,31,'none','#3a4163',1.6)+l('M45 6V24M39 18l6 6l6-6M45 70V52M39 58l6-6l6 6M13 38H31M25 32l6 6l-6 6M77 38H59M65 32l-6 6l6 6',M,3)+c(45,38,6,'#e8e4da'),
 sek:()=>c(45,38,8,BY)+c(45,38,17,'none',Z,3)+l('M45 18V4M39 10l6-6l6 6M45 58V72M39 66l6 6l6-6M25 38H9M15 32l-6 6l6 6M65 38H81M75 32l6 6l-6 6',HE,3),
 patla:()=>isin(45,38,10,36,16,Z)+isin(45,38,8,24,12,HE)+c(45,38,9,Y),
 notron:()=>c(45,38,13,G)+c(45,38,13,'none',Y,1.5)+l('M22 44a25 9 0 0 0 46 0M62 50l6-6l2 8',M,2.5),
 halka:()=>c(45,38,31,'none','rgba(255,106,77,.7)',4)+c(45,38,23,'none','rgba(127,178,255,.7)',4)+c(45,38,6,BY),
 cuce:()=>c(45,38,16,'rgba(219,232,255,.22)')+c(45,38,9,BY),
 fener:()=>'<path d="M45 38L24 0H42ZM45 38L66 76H48Z" fill="rgba(143,192,255,.75)"/>'+c(45,38,10,G)+c(45,38,10,'none',Y,1.5)};
const S_='#8d94ad';
CZ.fuzyon=()=>c(80,75,40,'rgba(255,209,102,.16)')+isin(80,75,46,66,14,HE)+c(64,75,21,Z)+c(96,75,21,Z)+g(64,73,7,3.4)+g(96,73,7,3.4)+l('M8 75H30M23 68l7 7l-7 7M152 75H130M137 68l-7 7l7 7',M,3.5);
CZ.yildiz=()=>c(80,75,56,'rgba(255,209,102,.13)')+isin(80,75,43,58,16,HE)+c(80,75,36,HE)+g(80,72,11,4.2);
CZ.supernova=()=>isin(80,75,30,70,22,Z)+isin(80,75,24,50,16,HE)+c(80,75,26,'#fff3c4')+g(80,73,9);
CZ.beyazcuce=()=>c(80,75,60,'none','rgba(255,106,77,.35)',7)+c(80,75,44,'none','rgba(127,178,255,.35)',7)+c(80,75,30,'rgba(219,232,255,.2)')+c(80,75,20,BY)+g(80,73,7,3.2);
CZ.pulsar=()=>'<path d="M80 75L38 -4H76ZM80 75L122 154H84Z" fill="rgba(143,192,255,.6)"/>'+l('M34 88a48 17 0 0 0 92 0M118 98l8-10l5 12',M,3)+c(80,75,23,G,Y,2)+g(80,73,8,3.4);
/* enerji çukuru: parçacık başına bağlanma enerjisi (MeV), ters çizilir; yatay eksen parçacık sayısının karekökü */
const cukur=()=>{const A=[['hidrojen',1,0],['',2,1.11],['helyum',4,7.07],['karbon',12,7.68],['oksijen',16,7.98],['silisyum',28,8.45],['demir',56,8.79],['',120,8.5],['altın',197,7.92],['uranyum',238,7.57]],X=a=>30+(Math.sqrt(a)-1)/14.43*376,Yy=e=>24+Math.pow(e/8.79,3)*150,P=A.map(q=>[X(q[1]),Yy(q[2])]);let d='M'+P[0];for(let i=1;i<P.length;i++){const m=(P[i-1][0]+P[i][0])/2;d+='C'+m+' '+P[i-1][1]+' '+m+' '+P[i][1]+' '+P[i][0]+' '+P[i][1]}
 return'<h3>Neden hep demire doğru?</h3><svg class="ck" viewBox="0 0 440 222" role="img" aria-label="Enerji çukuru: hidrojen tepede, demir dipte, uranyum öbür yamaçta">'+l(d,'#5a6286',4)+A.map((q,i)=>q[0]?c(P[i][0],P[i][1]-8,q[0]==='demir'?10:7,q[0]==='demir'?HE:i<6?H:Z)+t(P[i][0]+(i===0?46:q[0]==='karbon'?10:q[0]==='uranyum'?-8:q[0]==='altın'?-10:0),P[i][1]+(i===0?-4:q[0]==='uranyum'?-26:q[0]==='karbon'?-24:q[0]==='altın'?22:i===6?28:q[0]==='silisyum'?26:q[0]==='helyum'?26:0),q[0]==='oksijen'?'':q[0],Y,16):'').join('')+t(142,74,'birleşerek iner',H,16)+l('M140 84L166 100M166 100l-10 0M166 100l-4 -9',H,2.5)+t(318,74,'bölünerek iner',Z,16)+l('M296 84L268 100M268 100l10 0M268 100l4 -9',Z,2.5)+'</svg><p class="kn">Çekirdekler, çukurun dibine yuvarlanan toplar gibi <b>en sıkı bağlı oldukları hâle</b> doğru gider. Çeken şey güçlü kuvvettir. Her inişte artan enerji dışarı verilir; yıldızın ışığı budur. Dip demir ve nikel civarıdır, oradan sonra gidecek daha aşağı yer yok.</p><p class="kn">Peki neden kendiliğinden yuvarlanmıyorlar? Protonlar birbirini iter, aralarında bir tümsek vardır. Onu aşmak için çok hızlı çarpışmak gerekir. O hızı, yani sıcaklığı, <b>çekim</b> sağlar: yıldızın merkezini sıkıştırıp milyarlarca dereceye çıkarır. <span>Çizim temsilîdir; sıralama ölçülmüş bağlanma enerjilerine göre.</span></p>'};
const evre=k=>{if(k.id==='demir')return cukur();const m=window.KS[k.id];return m?'<h3>'+m[0]+'</h3><ol class="yl">'+m[1].map((a,i)=>'<li'+(i===m[1].length-1?' class="snn"':'')+'><svg viewBox="0 0 90 76" aria-hidden="true">'+EV[a[0]]()+'</svg><b style="font:600 16px/1.25 Inter,sans-serif">'+(i+1)+'. '+a[1]+'</b><small>'+a[2]+'</small></li>').join('')+'</ol>':''};
let sz='';const say=x=>KR.filter(k=>k.t===x).length;
function ciz(){$('sz').innerHTML=[['','Hepsi ('+KR.length+')']].concat(Object.keys(TU).map(x=>[x,TU[x]+' ('+say(x)+')'])).map(a=>'<button type="button" data-f="'+a[0]+'" class="'+(a[0]===sz?'on':'')+'" aria-pressed="'+(a[0]===sz)+'">'+a[1]+'</button>').join('');
 $('iz').innerHTML=KR.filter(k=>!sz||k.t===sz).map(k=>'<button type="button" class="kr t-'+k.t+'" data-k="'+k.id+'">'+sv(k)+'<span class="al"><b>'+k.ad+'</b><i>'+k.lak+'</i>'+dl(nyd(k).concat(oz(k)))+'<dl class="pr" style="margin-top:5px">'+(k.t==='k'?'<dt>nerede</dt><dd>'+k.kur+'</dd>':k.t==='p'?'<dt>neyden</dt><dd>parçasız</dd>':'')+'<dt>gücü</dt><dd>'+k.guc+'</dd></dl></span></button>').join('')}
$('sz').onclick=e=>{const b=e.target.closest('[data-f]');if(b){sz=b.dataset.f;ciz()}};
const dg=$('dg');
function ac(id,yaz){const i=KR.findIndex(k=>k.id===id),k=KR[i];if(!k)return;const o=KR[(i+KR.length-1)%KR.length],s=KR[(i+1)%KR.length];dg.className='t-'+k.t;dg.setAttribute('aria-label',k.ad);
 dg.innerHTML='<div class="ay">'+sv(k)+'<div><h2>'+k.ad+'</h2><p class="lk">'+k.lak+'</p>'+dl(oz(k).concat([['doğumu',k.dog],['keşfi',k.kes]].concat(k.t==='k'?[['nerede',k.kur]]:[])))+'</div>'
 +'<div class="tam"><div class="iki"><div><b>Süper gücü</b>'+k.guc+'</div><div><b>Zayıf yanı</b>'+k.zay+'</div></div>'
 +(k.t==='k'?'':'<h3>'+(['supernova','fuzyon'].includes(k.id)?'Nedir?':'Neyden oluşur?')+'</h3>'+(IC[k.id]?'<div class="icn">'+IC[k.id].map(x=>'<button type="button" data-k="'+x[0]+'">'+x[1]+'</button>').join('<span>+</span>')+'</div>':'<p>'+(k.t==='p'?'Parçasız. Bildiğimiz kadarıyla kendisi en küçük parça, içinde başka bir şey yok.':k.kur)+'</p>'))
 +kim(k)+evre(k)
 +'<h3>Hikâyesi</h3>'+k.hik.map(x=>'<p>'+x+'</p>').join('')
 +(k.t==='k'||k.t==='y'?'':'<h3>Hangi kuvvetleri hisseder?</h3><div class="his">'+'gmzc'.split('').map(h=>k.his.includes(h)?'<span>'+HS[h]+'</span>':'<span class="yok">'+HS[h]+'</span>').join('')+'</div>'+(k.t==='e'?'<p style="margin-top:8px">'+(k.id==='hidrojen'?'Güçlü kuvvet protonunun içindeki kuarkları':'Güçlü kuvvet çekirdeğini')+' bir arada tutar, elektromanyetik kuvvet elektronunu çekirdeğe bağlar.</p>':''))
 +'<h3>'+(k.t==='k'||k.id==='fuzyon'?'Neyi neye dönüştürür?':'Neye dönüşebilir?')+'</h3><ul class="dn">'+k.don.map(d=>'<li><b>'+d[0]+'</b><span>'+d[1]+'</span></li>').join('')+'</ul>'
 +'<div class="alt"><button type="button" data-k="'+o.id+'">← '+o.ad+'</button><button type="button" data-k="'+s.id+'">'+s.ad+' →</button><a href="../hikaye/#b'+k.dur+'">Hikâyedeki yeri</a><button type="button" class="kap">Kapat</button></div></div></div>';
 if(!dg.open)dg.showModal();dg.scrollTop=0;if(yaz!==0)history.replaceState(null,'','#'+id)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)ac(b.dataset.k);else if(e.target.closest('.kap')||e.target===dg)dg.close()});
dg.addEventListener('close',()=>history.replaceState(null,'',location.pathname));
/* Ben kimim? */
let S={d:0,n:0},son='';const kar=A=>{A=A.slice();for(let i=A.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}return A};
function soru(){let k;do k=KR[Math.random()*KR.length|0];while(k.id===son);son=k.id;const yk=kar(KR.filter(x=>x!==k&&x.t===k.t)).concat(kar(KR.filter(x=>x!==k&&x.t!==k.t))).slice(0,3);
 $('oy').innerHTML='<h2>Ben kimim?</h2><ol>'+k.ip.map(x=>'<li>'+x+'</li>').join('')+'</ol><div class="ss">'+kar(yk.concat(k)).map(x=>'<button type="button" class="sec" data-c="'+x.id+'">'+x.ad+'</button>').join('')+'</div><p class="sn">'+(S.n?S.d+' / '+S.n+' doğru':'')+'</p>';
 $('oy').querySelectorAll('.sec').forEach(b=>b.onclick=()=>{const ok=b.dataset.c===k.id;S.n++;ok&&S.d++;$('oy').querySelectorAll('.sec').forEach(x=>{x.disabled=true;if(x.dataset.c===k.id)x.classList.add('dg')});if(!ok)b.classList.add('yl');
  $('oy').querySelector('.sn').innerHTML=(ok?'Doğru! ':'Cevap: '+k.ad+'. ')+S.d+' / '+S.n+' doğru <span style="display:inline-flex;gap:10px;margin-left:12px;flex-wrap:wrap"><button type="button" class="sec" data-k="'+k.id+'">Kartını aç</button><button type="button" class="yn">Sonraki</button></span>';$('oy').querySelector('.yn').onclick=soru})}
ciz();soru();const h=location.hash.slice(1);if(h)ac(h,0);
})();
