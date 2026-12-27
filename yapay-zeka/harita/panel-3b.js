/* RNN, Seq2Seq ve Mini çevirmen 3B sayfalarının ortak paneli: sade üst satır, ⓘ yardım kartı, tek satır alt çubuk + ⚙️ Ayarlar, dokunmatikte iki parmak.
   Sayfanın kendi betiğinden ÖNCE yüklenir; düğmelerin id'leri değişmez, yalnız yerleri değişir. Derse gömülü (?embed=1) hâlde arayüze dokunmaz. */
window.P3B=(function(){
  const $=id=>document.getElementById(id),EMB=/[?&]embed=1/.test(location.search),mq=matchMedia('(max-width:760px)');
  function kur(kisa){if(EMB)return;
    const st=document.createElement('style');st.textContent=
    '#bar{flex-wrap:nowrap!important;padding:8px 12px max(8px,env(safe-area-inset-bottom,0px))!important}#bar button,#bar select{min-height:36px;white-space:nowrap}#bar span{white-space:nowrap}'
    +'#top{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;max-width:none!important;right:14px!important}#top h1{font-size:18px!important;line-height:1.25}#top p{flex:0 0 100%;max-width:none!important;margin:0!important}'
    +'#top .ub{pointer-events:auto;display:inline-flex;align-items:center;min-height:32px;padding:0 12px;border-radius:99px;border:1px solid #38425a;background:#141923;color:#e8ebf2;font:600 12.5px system-ui,sans-serif;text-decoration:none;cursor:pointer}#yrdB{margin-left:auto}#top .ub:focus-visible,#bar button:focus-visible{outline:3px solid #ffc82e;outline-offset:2px}'
    +'.kart3{position:fixed;z-index:12;display:none;background:rgba(20,25,35,.98);border:1px solid #38425a;border-radius:12px;padding:12px 14px;font-size:13px;line-height:1.55;box-shadow:0 10px 40px #000a;overflow:auto}.kart3.on{display:block}'
    +'#yrd{right:12px;top:54px;width:min(420px,calc(100vw - 24px));max-height:calc(100vh - 130px)}#yrd h3,#ayr h3{margin:0 0 6px;font-size:14px;color:#ffc82e}#yrd .lg{margin-top:10px;padding-top:8px;border-top:1px solid #2a3140;line-height:1.8}#yrd i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:7px;vertical-align:-1px}'
    +'#ayr{right:12px;bottom:62px;width:min(360px,calc(100vw - 24px));max-height:60vh}#ayr .gr{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:10px}#ayr .gr:empty{display:none}#ayr button,#ayr select{background:#1a2030;color:#e8ebf2;border:1px solid #38425a;border-radius:8px;padding:0 11px;min-height:38px;font-size:13px;cursor:pointer}#ayr button.on{border-color:#ffc82e;color:#ffc82e}#ayr #nkw{position:static!important;background:none;border:0;padding:0;font-size:13px}'
    +'@media(max-width:760px){#top p{display:none!important}#top h1{font-size:15.5px!important;order:3;flex-basis:100%}#bar{gap:6px!important}#bar button{flex:1 1 auto;min-height:44px;font-size:14px}#bar .sp{display:none}#bar #rs,#bar #ayrB{flex:0 0 46px;padding:0;text-align:center;font-size:17px}#tour{bottom:66px!important}#msg{bottom:64px!important}#info{bottom:66px!important}.lb{font-size:10px!important;padding:1px 5px!important}.lb small{display:none}.lb.tk{font-size:13px!important}}';
    document.head.appendChild(st);
    const top=$('top'),h1=top.querySelector('h1'),p=top.querySelector('p'),bar=$('bar'),leg=$('leg');
    let ev=null;try{if(window===window.top){ev=document.createElement('a');ev.href='../../';ev.className='ub';ev.textContent='← Ana sayfa';ev.dataset.ev='1';h1.before(ev)}}catch(_){}
    const yb=document.createElement('button');yb.type='button';yb.id='yrdB';yb.className='ub';yb.textContent='ⓘ Yardım';h1.after(yb);
    const y=document.createElement('div');y.id='yrd';y.className='kart3';y.innerHTML='<h3>Bu nedir, nasıl gezilir?</h3><div>'+p.innerHTML.replace(/<a [^>]*id="helpBtn".*?<\/a>/,'')+'</div><p style="margin:8px 0 0"><b>Telefonda:</b> tek parmak döndürür, iki parmak yakınlaştırır ve kaydırır.<br><b>Bilgisayarda:</b> sürükle = döndür, tekerlek = yakınlaş, Shift ile sürükle = kaydır, H = başa dön.</p>'+(leg?'<div class="lg">'+leg.innerHTML+'</div>':'');document.body.appendChild(y);
    const hb=$('helpBtn');if(hb)hb.style.display='none';for(const n of [...p.childNodes])if(n!==hb)n.remove();p.prepend(kisa);
    const g=[[],[],[]];let i=0;[...bar.children].forEach(e=>{if(e.matches('.sp')){i++;e.remove()}else g[Math.min(i,2)].push(e)});
    const a=document.createElement('div');a.id='ayr';a.className='kart3';a.innerHTML='<h3>⚙️ Ayarlar</h3><div class="gr"></div><div class="gr"></div><div class="gr"></div><div class="gr"></div>';document.body.appendChild(a);const G=a.querySelectorAll('.gr');
    const rs=$('rs'),ab=document.createElement('button'),sp=()=>{const s=document.createElement('span');s.className='sp';return s};ab.type='button';ab.id='ayrB';ab.setAttribute('aria-label','Ayarlar');rs.setAttribute('aria-label','Görünümü sıfırla');
    const yan=[$('sa'),$('sr')].filter(Boolean),nk=$('nkw'),yaz=g[2].filter(e=>/^p[ka]$/.test(e.id)),gor=g[2].filter(e=>e!==rs&&!yaz.includes(e));
    if(nk)G[2].before(nk);G[2].append(...gor);G[3].append(...yaz);
    function diz(){const m=mq.matches;(m?G[0]:bar).append(...g[0]);if(!m)bar.append(sp());bar.append(...g[1].filter(e=>!m||!yan.includes(e)));if(m)G[1].append(...yan);else bar.append(sp());bar.append(rs,ab);rs.textContent=m?'⟲':'⟲ Görünüm';ab.textContent=m?'⚙️':'⚙️ Ayarlar';[...bar.querySelectorAll('.sp')].slice(0,-2).forEach(e=>e.remove());if(m)bar.querySelectorAll('.sp').forEach(e=>e.remove())}
    diz();mq.addEventListener('change',diz);
    const kap=(k,b,o)=>{k.classList.toggle('on',o);b.setAttribute('aria-expanded',String(o))};kap(y,yb,false);kap(a,ab,false);
    yb.onclick=()=>{kap(a,ab,false);kap(y,yb,!y.classList.contains('on'))};ab.onclick=()=>{kap(y,yb,false);kap(a,ab,!a.classList.contains('on'))};
    document.addEventListener('pointerdown',e=>{if(!e.target.closest('.kart3,#yrdB,#ayrB')){kap(y,yb,false);kap(a,ab,false)}},true);
    addEventListener('keydown',e=>{if(e.key==='Escape'){kap(y,yb,false);kap(a,ab,false)}})}
  /* iki parmak: aralık = yakınlaş, birlikte sürükle = kaydır */
  function dokun(cv,o){const P=new Map();let s=null;const ol=()=>{const [a,b]=[...P.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y)||1,x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
    cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){o.dur();s=ol();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(_){}}},true);
    cv.addEventListener('pointermove',e=>{const q=P.get(e.pointerId);if(!q)return;q.x=e.clientX;q.y=e.clientY;if(P.size!==2||!s)return;e.stopImmediatePropagation();const n=ol();o.zoom(s.d/n.d);o.kay(n.x-s.x,n.y-s.y);s=n},true);
    const b=e=>{if(P.delete(e.pointerId)&&s){if(!P.size)s=null;o.dur();e.stopImmediatePropagation()}};cv.addEventListener('pointerup',b,true);cv.addEventListener('pointercancel',b,true)}
  return{kur,dokun,EMB,fit:d=>EMB?d:d*Math.min(2.3,Math.max(1,1.25/(innerWidth/innerHeight)))};
})();
