/* Telefondaki ders menüsü. </aside> etiketinden hemen sonra çalışır, uzun betik dizisini beklemez. */
(function(){
  const sb=document.getElementById('sidebar'),b=sb.querySelector('.m-menu');
  /* Adreste ders varsa (#ders=rnn) ve metni sayfada hazırsa, varsayılan ders yerine baştan onu göster */
  const k=(location.hash.match(/^#ders=([\w-]+)/)||[])[1],ilk=k&&sb.querySelector('.navbtn[data-model="'+k+'"]');
  if(ilk){const st=document.createElement('style');st.id='ilk-ders-gorunumu';
    st.textContent='.model.active:not(#model-'+k+'){display:none}#model-'+k+'{display:block}';document.head.append(st)}
  function ad(){const a=document.getElementById('ilk-ders-gorunumu')?ilk:sb.querySelector('.navbtn.active');let t='';
    if(a){const c=a.cloneNode(true);c.querySelectorAll('span,small,i,b,em').forEach(x=>{if(/^\s*[\d/%✓🔒]+\s*$/u.test(x.textContent))x.remove()});t=c.textContent.replace(/\s+/g,' ').trim()}
    b.firstElementChild.textContent='☰ Dersler'+(t?' · '+t:'')}
  const kur=kapali=>{sb.classList.toggle('m-kapali',kapali);b.setAttribute('aria-expanded',String(!kapali));b.lastElementChild.textContent=kapali?'▾':'✕';ad()};
  ad();b.onclick=()=>kur(!sb.classList.contains('m-kapali'));
  sb.addEventListener('click',e=>{if(e.target.closest('.sb-inner .navbtn'))setTimeout(()=>kur(true),0)});
  addEventListener('hashchange',()=>setTimeout(ad,100));addEventListener('DOMContentLoaded',()=>setTimeout(ad,0));setTimeout(ad,600);
})();
