/* Dört ders alanının ortak davranışı: telefonda kapalı ders menüsü, klavyeyle açılan bölüm başlıkları, bulunamayan ders bildirimi. */
(function(){
  const st=document.createElement('style');st.textContent=
  '.kb-ac:focus-visible,.navbtn:focus-visible{outline:3px solid #ffd45a;outline-offset:3px;border-radius:6px}'
  +'.m-menu{display:none}.o-bil{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:88vw;background:#10182c;color:#fff;border:1px solid #6b7fb5;border-radius:12px;padding:12px 18px;font-size:14.5px;box-shadow:0 8px 30px #000a}'
  +'@media(max-width:860px){.applayout .sidebar{position:sticky;top:0;z-index:60;padding:8px;height:auto}.m-menu{display:flex;width:100%;min-height:44px;align-items:center;justify-content:space-between;gap:10px;font:inherit;font-weight:700;font-size:15px;color:inherit;background:none;border:0;padding:4px 8px;cursor:pointer;text-align:left}'
  +'.m-menu span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.m-menu span+span{flex:none}.sidebar .sb-inner{display:block!important;max-height:66vh!important;overflow-y:auto!important;margin-top:8px}.sidebar.m-kapali .sb-inner{display:none!important}.sidebar .sb-toggle,.sidebar .sb-resizer,#homeFab{display:none!important}.tpl-cl,.model{scroll-margin-top:70px}}';
  document.head.appendChild(st);
  /* menü */
  const sb=document.getElementById('sidebar');
  if(sb){const b=document.createElement('button');b.type='button';b.className='m-menu';b.innerHTML='<span></span><span aria-hidden="true">▾</span>';sb.prepend(b);
    const ad=()=>{const a=sb.querySelector('.navbtn.active');let t='';if(a){const k=a.cloneNode(true);k.querySelectorAll('span,small,i,b,em').forEach(x=>{if(/^\s*[\d/%✓🔒]+\s*$/u.test(x.textContent))x.remove()});t=k.textContent.replace(/\s+/g,' ').trim()}b.firstChild.textContent='☰ Dersler'+(t?' · '+t:'')};
    const kur=k=>{sb.classList.toggle('m-kapali',k);b.setAttribute('aria-expanded',String(!k));b.lastChild.textContent=k?'▾':'✕';ad()};
    kur(true);b.onclick=()=>kur(!sb.classList.contains('m-kapali'));
    sb.addEventListener('click',e=>{if(e.target.closest('.sb-inner .navbtn'))setTimeout(()=>kur(true),0)});addEventListener('hashchange',()=>setTimeout(ad,100));setTimeout(ad,600)}
  /* başlıklar: metin kısmı düğme gibi odaklanır; başlığın içindeki gerçek düğmelere dokunulmaz */
  const H='.tpl-head,.acc-head,.sahne-head,.afx-head,.sechead.rnn-toggle,.stephead',IC='button,a[href],input,select';
  const acik=h=>h.matches('.acc-head')?h.parentElement.classList.contains('open'):h.matches('.stephead')?!!h.closest('.step')&&h.closest('.step').classList.contains('open'):!h.classList.contains('closed');
  const esle=h=>{const t=h.querySelector('.kb-ac')||h;t.setAttribute('aria-expanded',String(acik(h)))};
  const mo=new MutationObserver(l=>l.forEach(x=>{const t=x.target;if(t.matches(H))esle(t);else{const h=t.querySelector(H);if(h)esle(h)}}));
  function hazirla(){document.querySelectorAll(H).forEach(h=>{if(h.dataset.kb)return;h.dataset.kb=1;
    let t=h;const bas=h.matches('h1,h2,h3,h4')?h:h.querySelector('h1,h2,h3,h4');
    if(bas||h.querySelector(IC)){const k=bas||h,ilk=k.matches('.sahne-head')&&k.firstElementChild&&!k.firstElementChild.matches('.chev')?k.firstElementChild:null;
      if(ilk&&!ilk.querySelector(IC))t=ilk;else{t=document.createElement('span');const ic=[];for(const n of [...k.childNodes]){if(n.nodeType===1&&(n.matches(IC)||n.querySelector(IC)))break;ic.push(n)}if(!ic.length)return;k.insertBefore(t,ic[0]);t.append(...ic);if(getComputedStyle(k).display==='flex')t.style.cssText='display:flex;align-items:center;gap:8px;min-width:0'}}
    t.classList.add('kb-ac');t.tabIndex=0;t.setAttribute('role','button');esle(h);mo.observe(h.matches('.acc-head')?h.parentElement:h.matches('.stephead')&&h.closest('.step')||h,{attributes:true,attributeFilter:['class']})})}
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('kb-ac')){e.preventDefault();e.target.click()}});
  hazirla();addEventListener('load',()=>setTimeout(hazirla,300));document.addEventListener('click',()=>setTimeout(hazirla,60));
  /* bulunamayan ders */
  function bak(){const k=(location.hash.match(/^#ders=([\w-]+)/)||[])[1];if(!k||document.getElementById('model-'+k))return;
    const y=document.querySelector('.navbtn[data-m="'+k+'"]'),d=document.createElement('div');d.className='o-bil';d.setAttribute('role','status');d.textContent=y?'«'+y.textContent.trim()+'» dersi henüz yazılmadı. Açık dersleri haritadan seçebilirsin.':'Bu ders bulunamadı. Haritadan başka bir ders seçebilirsin.';document.body.appendChild(d);setTimeout(()=>d.remove(),7000)}
  addEventListener('hashchange',bak);setTimeout(bak,300);
})();
