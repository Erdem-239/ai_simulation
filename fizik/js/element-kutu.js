/* Metindeki element adlarını dokunulabilir yapar; üstüne gelince atomun çizimini gösterir.
   Kullanım: ElementKutu(kök, {hepsi:true|false}) — hepsi:false ise adın yalnız ilk geçtiği yer işaretlenir. */
(function(){
/* ad: [simge, proton, nötron, açılım, not, kart] */
const V={
hidrojen:['H',1,0,'1s1','Yıldızın ilk yakıtı.','hidrojen'],helyum:['He',2,2,'1s2','İlk katı dolu, kimseyle bağ kurmaz.','helyum'],lityum:['Li',3,4,'1s2 2s1','İlk 20 dakikada çok az oluştu.'],
karbon:['C',6,6,'1s2 2s2 2p2','Dört bağ kurar, canlıların iskeleti.','karbon'],oksijen:['O',8,8,'1s2 2s2 2p4','Dış katında 2 kişilik boş yer var, onu doldurmak ister.'],neon:['Ne',10,10,'1s2 2s2 2p6','Katları dolu, kimseyle bağ kurmaz.'],
magnezyum:['Mg',12,12,'1s2 2s2 2p6 3s2','Dıştaki 2 elektronunu kolayca verir.'],silisyum:['Si',14,14,'1s2 2s2 2p6 3s2 3p2','Kumun ve çipin elementi.','silisyum'],kükürt:['S',16,16,'1s2 2s2 2p6 3s2 3p4','Silisyuma bir helyum eklenince olur.'],
argon:['Ar',18,18,'1s2 2s2 2p6 3s2 3p6','Kükürde bir helyum eklenince olur.'],kalsiyum:['Ca',20,20,'1s2 2s2 2p6 3s2 3p6 4s2','Kemiğinin elementi.'],
nikel:['Ni',28,28,'1s2 2s2 2p6 3s2 3p6 3d8 4s2','Yıldızda oluşan hâli nikel-56. Dengesizdir, birkaç ayda demire döner.'],kobalt:['Co',27,29,'1s2 2s2 2p6 3s2 3p6 3d7 4s2','Nikelden demire giderken ara durak.'],
demir:['Fe',26,30,'1s2 2s2 2p6 3s2 3p6 3d6 4s2','En sıkı bağlı çekirdeklerden. Birleşmesi enerji vermez.','demir']};
const PN={proton:['2 yukarı + 1 aşağı kuark','yükü +1','proton',['u','u','d']],nötron:['1 yukarı + 2 aşağı kuark','yüksüz','notron',['d','d','u']]};
const Z='#ff7a5c',G='#8d94ad',E='#ffb43c',H='#7fb2ff',K='#0d1022',f=x=>x.toFixed(1);
const c=(x,y,r,d,s)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+r+'" fill="'+d+'"'+(s?' stroke="'+s+'"':'')+'/>';
const kat=a=>{const k=[];a.split(' ').forEach(q=>{const i=+q[0]-1;k[i]=(k[i]||0)+ +q.slice(2)});return k};
function cizim(v){const[,p,n,a]=v,L=kat(a),N=p+n,r=N>40?4.6:N>20?5.2:N>8?6.4:N>1?9:12;let s='',A=[],k=0;while(A.length<N){const m=k?Math.min(N-A.length,k*6):1;for(let i=0;i<m;i++){const t=i/m*6.283+k*.5;A.push([100+Math.cos(t)*k*r*1.62,100+Math.sin(t)*k*r*1.62])}k++}
 const ic=Math.max(k*r*1.62+10,34),ar=L.length>1?(92-ic)/(L.length-1):0;L.forEach((e,i)=>{const R=L.length===1?66:ic+ar*i;s+=c(100,100,f(R),'none','#465080');for(let j=0;j<e;j++){const t=j/e*6.283-1.57+i*.35;s+=c(100+Math.cos(t)*R,100+Math.sin(t)*R,e>10?4:4.8,E)}});
 return'<svg viewBox="0 0 200 200" aria-hidden="true">'+s+A.map((q,i)=>c(q[0],q[1],r,Math.floor((i+1)*p/N)>Math.floor(i*p/N)?Z:G,K)).reverse().join('')+'</svg>'}
const oda=a=>{const o={s:1,p:3,d:5},R=[];a.split(' ').forEach(q=>{const i=+q[0]-1,b=o[q[1]],n=+q.slice(2);(R[i]=R[i]||[]).push('<span><small>'+q.slice(0,2)+'</small>'+Array.from({length:b},(_,j)=>'<i>'+(j<n?'<u></u>':'')+(j<n-b?'<u></u>':'')+'</i>').join('')+'</span>')});return R.map((x,i)=>'<li><b>'+(i+1)+'. kat</b>'+x.join('')+'</li>').reverse().join('')};
const css='.ekd{font:inherit;color:inherit;background:none;border:0;border-bottom:1.5px dotted #ffb43c;padding:0;margin:0;cursor:pointer;border-radius:0}.ekd:hover,.ekd[aria-expanded=true]{color:#ffb43c}.ekd:focus-visible{outline:2px solid #ffb43c;outline-offset:2px}'
+'.ekk{position:fixed;z-index:50;width:min(340px,calc(100vw - 20px));background:#12172e;color:#f3efe4;border:1.5px solid #ffb43c;border-radius:14px;padding:14px 16px 14px;box-shadow:0 14px 44px rgba(0,0,0,.6);font:400 15px/1.45 Inter,system-ui,sans-serif;max-height:calc(100dvh - 20px);overflow:auto}.ekk[hidden]{display:none}'
+'.ekk .us{display:grid;grid-template-columns:128px minmax(0,1fr);gap:12px;align-items:center}.ekk svg{width:100%;height:auto;display:block}.ekk h4{font:400 28px/1.1 "Instrument Serif",Georgia,serif;margin:0 0 4px}.ekk h4 em{font:600 15px Inter,sans-serif;color:#aab0c6;margin-left:6px}.ekk p{margin:0}.ekk .sy{line-height:1.55}.ekk .sy i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}'
+'.ekk ul{list-style:none;margin:10px 0;padding:0;border:1.5px solid #333d66;border-radius:8px}.ekk li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:5px 9px}.ekk li+li{border-top:1px solid #333d66}.ekk li b{font-weight:600;font-size:13.5px;width:38px}.ekk li span{display:inline-flex;gap:2px;align-items:center}.ekk li small{color:#aab0c6;font-size:12.5px;margin-right:2px}.ekk li i{display:inline-flex;gap:2px;align-items:center;justify-content:center;width:20px;height:17px;border:1px solid #56608a;border-radius:3px}.ekk li u{width:6px;height:6px;border-radius:50%;background:#ffb43c}'
+'.ekk .nt{color:#c9cfdd}.ekk a{display:inline-block;margin-top:8px;color:#8fc0ff}@media print{.ekk{display:none!important}.ekd{border:0}}';
let kutu,acik=null,sabit=false,z;
function kur(){if(kutu)return;const st=document.createElement('style');st.textContent=css;document.head.append(st);kutu=document.createElement('div');kutu.className='ekk';kutu.id='elementKutu';kutu.hidden=true;kutu.setAttribute('role','status');document.body.append(kutu);
 kutu.addEventListener('pointerenter',()=>clearTimeout(z));kutu.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!sabit)gec()});
 document.addEventListener('click',e=>{if(!e.target.closest('.ekd,.ekk'))kapat()});document.addEventListener('keydown',e=>{if(e.key==='Escape')kapat()});addEventListener('scroll',()=>{if(acik)yer()},{passive:true,capture:true})}
const gec=()=>{clearTimeout(z);z=setTimeout(kapat,220)};
function yer(){const r=acik.getBoundingClientRect(),w=kutu.offsetWidth,h=kutu.offsetHeight,W=innerWidth,Y=innerHeight;if(r.bottom<0||r.top>Y)return kapat();kutu.style.left=Math.max(10,Math.min(W-w-10,r.left+r.width/2-w/2))+'px';kutu.style.top=(r.bottom+8+h<Y?r.bottom+8:r.top-8-h>0?r.top-8-h:Math.max(10,Y-h-10))+'px'}
function kapat(){clearTimeout(z);if(!acik)return;acik.setAttribute('aria-expanded','false');acik=null;sabit=false;kutu.hidden=true}
const buyuk=a=>a[0].toLocaleUpperCase('tr')+a.slice(1);
function ac(b,s){clearTimeout(z);if(acik===b){sabit=sabit||s;return}kapat();acik=b;sabit=s;b.setAttribute('aria-expanded','true');const ad=b.dataset.el,v=V[ad],q=PN[ad],yol=(window.ElementKutu.kok||'../')+'karakterler/#';
 kutu.innerHTML=v?'<div class="us">'+cizim(v)+'<div><h4>'+buyuk(ad)+'<em>'+v[0]+'</em></h4><p class="sy"><i style="background:'+Z+'"></i>'+v[1]+' proton<br><i style="background:'+G+'"></i>'+(v[2]||'0')+' nötron<br><i style="background:'+E+'"></i>'+v[1]+' elektron</p></div></div><ul>'+oda(v[3])+'</ul><p class="nt">'+v[4]+(v[1]>4?' Yıldızın içinde elektronları serbesttir, soğuyunca böyle dizilir.':'')+'</p>'+(v[5]?'<a href="'+yol+v[5]+'">Kartını aç →</a>':'')
 :'<div class="us"><svg viewBox="0 0 200 200" aria-hidden="true">'+c(100,100,84,'rgba(141,148,173,.14)',ad==='proton'?Z:G)+[[66,78],[134,78],[100,138]].map((p,i)=>c(p[0],p[1],28,q[3][i]==='u'?Z:H)+'<text x="'+p[0]+'" y="'+(p[1]+9)+'" text-anchor="middle" font-size="27" font-weight="700" fill="'+K+'">'+q[3][i]+'</text>').join('')+'</svg><div><h4>'+buyuk(ad)+'</h4><p>'+q[0]+'<br>'+q[1]+'</p></div></div><a href="'+yol+q[2]+'">Kartını aç →</a>';
 kutu.hidden=false;yer()}
const RX=new RegExp('(?<![\\p{L}\\d])('+Object.keys(V).concat(Object.keys(PN)).join('|')+')\\p{L}*','giu');
window.ElementKutu=function(kok,o){kur();const g=new Set(),w=document.createTreeWalker(kok,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('button,a,summary,svg,h2,h3,caption,th')?2:1}),N=[];while(w.nextNode())N.push(w.currentNode);
 N.forEach(n=>{const t=n.nodeValue;let i=0,fr=null;for(const m of t.matchAll(RX)){const ad=m[1].toLocaleLowerCase('tr');if(!(o&&o.hepsi)&&g.has(ad))continue;g.add(ad);fr=fr||document.createDocumentFragment();fr.append(t.slice(i,m.index));const b=document.createElement('button');b.type='button';b.className='ekd';b.dataset.el=ad;b.textContent=m[0];b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','elementKutu');
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(z);z=setTimeout(()=>ac(b,false),90)}});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!sabit)gec()});b.addEventListener('click',()=>{if(acik===b&&sabit)kapat();else ac(b,true)});fr.append(b);i=m.index+m[0].length}
  if(fr){fr.append(t.slice(i));n.replaceWith(fr)}})};
})();
