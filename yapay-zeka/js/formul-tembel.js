/* Formülleri tembel dizer: açılışta bütün sayfa yerine, yalnız ekrana yaklaşan formüller MathJax'e verilir.
   Kapalı kutular ve açılmamış dersler hiç dizilmez (açılınca kendiliğinden dizilir).
   MathJax.typesetPromise([öğe]) çağrıları aynen çalışır; öğe o an görünmüyorsa iş görünene kadar bekletilir. */
(function(){
  const VAR=/\\\(|\\\[/;
  let gercek=null, zincir=Promise.resolve(), sira=new Set(), bek=new Set(), zam=0;
  const say=(t,x)=>t.split(x).length-1;
  const tam=t=>say(t,'\\(')===say(t,'\\)')&&say(t,'\\[')===say(t,'\\]');
  const io=new IntersectionObserver(g=>{g.forEach(x=>{if(x.isIntersecting)al(x.target)});if(sira.size)yandakiler();if(sira.size&&!zam)zam=setTimeout(bosalt,0)},{rootMargin:'900px 300px'});
  function al(e){io.unobserve(e);bek.delete(e);sira.add(e)}
  /* yana kayan kutuların görünmeyen kısmı gözlemciye hiç düşmez: aynı yükseklikteki bekleyenleri birlikte diz */
  function yandakiler(){const alt=innerHeight+900;bek.forEach(e=>{if(!e.isConnected){bek.delete(e);return}const r=e.getBoundingClientRect();if(r.width&&r.bottom>-900&&r.top<alt)al(e)})}
  /* tek kuyruk: dizilirken içeriği değişen öğe MathJax'in listesini bozar ve sonraki her çağrı da hata verir; o zaman listeyi temizle, öğeleri tek tek dene */
  const temizle=()=>{try{MathJax.startup.document.clear()}catch(_){}};
  const diz=l=>zincir=zincir.then(()=>gercek(l.filter(e=>e.isConnected))).catch(async()=>{temizle();for(const e of l)if(e.isConnected&&VAR.test(e.textContent))try{await gercek([e])}catch(_){temizle()}});
  function bosalt(){zam=0;
    /* MathJax üst öğeyi işlerken altındaki formülleri de bulur; aynı formülü iki kez gönderme */
    const l=[...sira].filter(e=>{if(!e.isConnected)return false;for(let u=e.parentElement;u;u=u.parentElement)if(sira.has(u))return false;return true});
    sira.clear();
    for(let i=0;i<l.length;i+=12)diz(l.slice(i,i+12))}
  function topla(kok){
    if(!kok||!VAR.test(kok.textContent))return;
    const w=document.createTreeWalker(kok,NodeFilter.SHOW_TEXT);let n;
    while(n=w.nextNode()){if(!VAR.test(n.data))continue;let e=n.parentElement;if(!e||e.closest('script,style,noscript,textarea,pre,code'))continue;
      let u=e,k=0;while(k++<4&&u&&!tam(u.textContent))u=u.parentElement;if(u&&k<=4)e=u;  /* ayracı hiç kapanmayan metin yüzünden bütün sayfaya tırmanma */
      bek.add(e);io.observe(e)}}
  window.MathJax={tex:{inlineMath:[['\\(','\\)']],displayMath:[['\\[','\\]']]},svg:{fontCache:'global'},
    startup:{typeset:false,ready(){MathJax.startup.defaultReady();gercek=MathJax.typesetPromise.bind(MathJax);
      MathJax.typesetPromise=l=>{if(!l){topla(document.body);return Promise.resolve()}
        const g=[];[...l].forEach(e=>{if(!e)return;e.getClientRects&&e.getClientRects().length?g.push(e):topla(e)});
        return g.length?diz(g):Promise.resolve()};
      const basla=()=>topla(document.body);document.readyState==='complete'?basla():addEventListener('load',basla)}}};
})();
