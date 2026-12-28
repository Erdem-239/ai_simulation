/* Dört ders alanının ortak davranışı: klavyeyle açılan bölüm başlıkları, bulunamayan ders bildirimi. (Telefon menüsü: ders-menu.js) */
(function(){
  const st=document.createElement('style');st.textContent=
  '.kb-ac:focus-visible,.navbtn:focus-visible{outline:3px solid #ffd45a;outline-offset:3px;border-radius:6px}'
  +'.o-bil{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:88vw;background:#10182c;color:#fff;border:1px solid #6b7fb5;border-radius:12px;padding:12px 18px;font-size:14.5px;box-shadow:0 8px 30px #000a}';
  document.head.appendChild(st);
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
