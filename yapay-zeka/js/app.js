/* RNN köprü elemanları (data-zincir / data-vs) için anahtar→eleman önbelleği.
   Eskiden her güncelleme `document.querySelectorAll('[data-zincir="…"]')` ile 240 bin düğümlü sayfayı
   tarıyordu (186 pop-up × 2 sorgu → slider hareketi başına ~1 sn). Statik kaynaklar bir kez indekslenir;
   açık pop-up'taki klonlar (#xtPop, küçük) her seferinde ayrıca aranır. */
const __rz={z:null,v:null};
function rnnIndex(){
  if(__rz.z) return;
  __rz.z=new Map(); __rz.v=new Map();
  const add=(map,e,k)=>{ let a=map.get(k); if(!a){ a=[]; map.set(k,a); } a.push(e); };
  document.querySelectorAll('[data-zincir]').forEach(e=>{ if(!e.closest('#xtPop')) add(__rz.z,e,e.getAttribute('data-zincir')); });
  document.querySelectorAll('[data-vs]').forEach(e=>{ if(!e.closest('#xtPop')) add(__rz.v,e,e.getAttribute('data-vs')); });
}
function rnnLookup(which,attr,k){
  rnnIndex();
  const out=(__rz[which].get(k)||[]).slice();
  const pop=document.getElementById('xtPop');
  if(pop && !pop.hidden) pop.querySelectorAll('['+attr+'="'+k+'"]').forEach(e=>out.push(e));
  return out;
}
const rnnZ=k=>rnnLookup('z','data-zincir',k);
const rnnV=k=>rnnLookup('v','data-vs',k);

/* ---- RNN hücre içi (computational graph) — many-to-one & many-to-many (Tx=Ty), 3 zaman adımı zincirlenmiş ---- */
/* Fabrika: aynı hücre diyagramı birden fazla yerde kurulabilir (Simülasyon'daki #cellSvg ve
   "5️⃣ Bütün Resim"in içindeki sıkıştırılmış kopya). P.pre ≠ '' ise SVG içindeki id'ler
   önek alır (çift id olmasın) ve vurgu aramaları o SVG'ye kapsanır. */
function rnnCellInit(P){
  const svg=document.getElementById(P.svg); if(!svg) return null;
  const fbox=document.getElementById(P.fbox);
  const info=document.getElementById(P.info);
  let timer=null;

  function op(id,cx,cy,r,sym,fs){ return '<circle class="op" id="'+id+'" data-k="'+id+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/><text class="op-lbl" x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" font-size="'+(fs||13)+'">'+sym+'</text>'; }
  function ar(x1,y1,x2,y2){ return '<line class="rnn-edge" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#car)"/>'; }
  function pl(pts){ return '<path class="rnn-edge" fill="none" d="M'+pts.map(q=>q.join(',')).join(' L')+'" marker-end="url(#car)"/>'; }
  function wl(x,y,t,anc){ return '<text class="w-lbl" x="'+x+'" y="'+y+'" text-anchor="'+(anc||'middle')+'">'+t+'</text>'; }
  function bfJoin(arr,idxBold){ return arr.map((t,i)=> i===idxBold?'<b style="color:#f0a032">'+t+'</b>':t).join('<br>'); }

  const OFF=[40,320,600];
  const SUB=['₁','₂','₃'];

  /* ================= many-to-one: sadece t=3'te çıktı ================= */
  function buildM2o(){
    let s='<defs><marker id="car" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7d8aab"/></marker></defs>';
    s+='<rect class="op io-a" id="io-a0" data-k="io-a0" x="0" y="124" width="62" height="32" rx="7"/><text class="io-lbl" x="31" y="145" text-anchor="middle" font-size="12">h₀=0</text>';
    s+=ar(62,140,80,140);

    for(let i=0;i<3;i++){
      const off=OFF[i], n=i+1;
      const whh=off+55, wxh=off+95, add=off+140, tanhx=off+215;
      s+='<rect x="'+(off-15)+'" y="55" width="260" height="195" rx="14" fill="rgba(58,122,254,0.07)" stroke="#2a4a7a" stroke-width="1.5"/>';
      s+='<text x="'+(off+110)+'" y="45" fill="#3a7afe" font-size="13" text-anchor="middle" font-weight="700">t = '+n+'</text>';
      s+=op('mul_aa_'+n, whh,140,15,'×');
      s+=wl(whh,115,'Whh');
      s+=op('mul_ax_'+n, wxh,190,15,'×');
      s+=wl(wxh-20,194,'Wxh','end');
      s+='<rect class="op io-x" id="io-x_'+n+'" data-k="io-x_'+n+'" x="'+(wxh-25)+'" y="220" width="50" height="26" rx="6"/><text class="io-lbl" x="'+wxh+'" y="238" text-anchor="middle" font-size="12">x'+SUB[i]+'</text>';
      s+=pl([[wxh,220],[wxh,207]]);
      s+=op('add_a_'+n, add,140,15,'+');
      s+=wl(add,98,'bh');
      s+=pl([[add,104],[add,123]]);
      s+=pl([[whh+15,140],[add-15,140]]);
      s+=pl([[wxh+15,190],[add,190],[add,157]]);
      s+=op('g1_'+n, tanhx,140,17,'tanh',12);
      s+=pl([[add+15,140],[tanhx-17,140]]);
      if(i<2){
        const nextWhh=OFF[i+1]+55;
        s+=ar(tanhx+17,140,nextWhh-15,140);
        s+='<text x="'+((tanhx+17+nextWhh-15)/2)+'" y="128" fill="#7fe3a3" font-size="12" text-anchor="middle" font-weight="700">h'+SUB[i]+'</text>';
      }
    }
    const t3=OFF[2]+215, oy=t3+60;
    s+='<text x="'+(t3+16)+'" y="120" fill="#7fe3a3" font-size="12" font-weight="700">h₃</text>';
    s+=ar(t3,123,t3,97);
    s+=op('mul_ya',t3,80,15,'×');
    s+=wl(t3,58,'Why');
    s+=ar(t3+15,80,oy-15,80);
    s+=op('add_y',oy,80,15,'+');
    s+=wl(oy,118,'by');
    s+=ar(oy,112,oy,97);
    s+=ar(oy,63,oy,43);
    s+='<rect class="op io-y" id="io-y" data-k="io-y" x="'+(oy-25)+'" y="15" width="50" height="26" rx="6"/><text class="io-lbl" x="'+oy+'" y="33" text-anchor="middle">ŷ</text>';

    svg.setAttribute('viewBox','-25 0 950 316');
    svg.innerHTML=s;

    const ci={'io-a0':'<b>h₀</b> — dizinin başlangıç hafızası (=0). Bir önceki adımın sonucu değil, dizinin en başı.'};
    for(let i=0;i<3;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]), nx=n<3?(', sağdaki hücreye (t='+(n+1)+') akar'):' , çıktı katmanına da gidiyor (SADECE bu son adımda — many-to-one)';
      ci['mul_aa_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>hh</sub> · '+prev+' — önceki hafızayı ağırlıkla çarp.';
      ci['mul_ax_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>xh</sub> · x'+SUB[i]+' — bu adımın girdisini ağırlıkla çarp.';
      ci['io-x_'+n]='<b>x'+SUB[i]+'</b> — t='+n+' adımının girdisi.';
      ci['add_a_'+n]='<b>+ toplama (t='+n+'):</b> W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + b<sub>h</sub> = z<sub>h</sub><sup>('+n+')</sup>.';
      ci['g1_'+n]='<b>tanh (t='+n+'):</b> h'+SUB[i]+' = tanh(z<sub>h</sub><sup>('+n+')</sup>)'+nx+'.';
    }
    ci['mul_ya']='<b>× çarpma:</b> W<sub>hy</sub> · h₃ — SADECE son adımda var (many-to-one).';
    ci['add_y']='<b>+ toplama:</b> W<sub>hy</sub>·h₃ + b<sub>y</sub> = z<sub>y</sub>.';
    ci['io-y']='<b>ŷ</b> — modelin tahmini (ŷ=z<sub>y</sub>, regresyonda g₂ özdeşlik).';

    /* ---- İleri yayılım adımları: 3 hücre art arda, sonra çıktı ---- */
    const fSteps=[];
    let hist='';
    for(let i=0;i<3;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]);
      const base='h'+SUB[i]+' = tanh( ';
      const zEq='rfzh'+n, hEq='rfh'+n;
      const narrAA = n===1
        ? `Birinci zaman adımındayız. Gizli katmanın ham toplamını (z<sub>h</sub>) kurmaya başlıyoruz — önceki hafızamız h₀'ı W<sub>hh</sub> ile çarpıyoruz. h₀ sıfır olduğu için bu çarpım da sıfır; dizinin en başında geçmişten gelen bir katkı yok.`
        : n===2
          ? `İkinci zaman adımındayız. Bu sefer h₀ değil, gerçek bir önceki hafızamız h₁'i W<sub>hh</sub> ile çarpıyoruz — ağırlık aynı, ama artık gerçek bir geçmiş taşıyor.`
          : `Üçüncü ve son zaman adımındayız. h₂'yi W<sub>hh</sub> ile çarpıyoruz.`;
      fSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:hist+base+'<b>W<sub>hh</sub>·'+prev+'</b>', i:narrAA, eq:[zEq]});
      fSteps.push({hl:['mul_ax_'+n,'io-x_'+n], f:hist+base+'W<sub>hh</sub>·'+prev+' + <b>W<sub>xh</sub>·x'+SUB[i]+'</b>', i:`Şimdi bu adımın girdisi x${SUB[i]}'i W<sub>xh</sub> ile çarpıyoruz — z<sub>h</sub>'nin ikinci parçası. Ağırlıklar her adımda aynı, sadece girdi değişiyor.`, eq:[zEq]});
      fSteps.push({hl:['add_a_'+n], f:hist+base+'W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + <b>b<sub>h</sub></b>', i:`İki çarpımı topluyoruz ve b<sub>h</sub> sapmasını ekliyoruz. İşte z<sub>h</sub><sup>(${n})</sup> — bu adımın ham toplamı tamamlandı.`, eq:[zEq]});
      const doneLine=base+'W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + b<sub>h</sub> ) &nbsp;<b style="color:#3fb6b6">✓</b>';
      const narrG1 = n===3
        ? `z<sub>h</sub><sup>(3)</sup>'ü tanh'tan geçirip h₃'ü buluyoruz. h₃ artık dizinin TAMAMININ (x₁,x₂,x₃) özetlenmiş hâli — many-to-one'da SADECE bu son adımda çıktı üretmemizin sebebi bu.`
        : `z<sub>h</sub><sup>(${n})</sup>'i tanh'tan geçiriyoruz. Çıkan h${SUB[i]}, bu adımın hafızası — bir sonraki adıma taşınacak. RNN'i RNN yapan tam da bu taşınan hafıza.`;
      fSteps.push({hl:['g1_'+n], f:hist+doneLine, i:narrG1, eq:[hEq]});
      hist+=doneLine+'<br>';
    }
    fSteps.push({hl:['mul_ya'], f:hist+`z<sub>y</sub> = <b>W<sub>hy</sub>·h₃</b> <span style="color:var(--muted); font-size:11.5px">(sadece t=3'te)</span>`, i:`Şimdi hafızadan çıktıya geçiyoruz. h₃'ü W<sub>hy</sub> ile çarpıyoruz.`, eq:['rfzy']});
    fSteps.push({hl:['add_y'],  f:hist+'z<sub>y</sub> = W<sub>hy</sub>·h₃ + <b>b<sub>y</sub></b>', i:`b<sub>y</sub>'yi ekliyoruz — z<sub>y</sub> tamam. Dikkat: bu satır SADECE t=3'te var, many-to-one'da ara adımların kendi çıktısı yok.`, eq:['rfzy']});
    fSteps.push({hl:['io-y'],   f:hist+'z<sub>y</sub> = W<sub>hy</sub>·h₃ + b<sub>y</sub> &nbsp;→&nbsp; ŷ = z<sub>y</sub> &nbsp;<b style="color:#e06a6a">✓ Tamamlandı!</b>', i:`Regresyon olduğu için ŷ = z<sub>y</sub>, ekstra dönüşüm yok. ŷ ile gerçek y arasındaki farkın karesinin yarısını alırsak kaybımız L'yi buluruz. İleri yayılım bitti — sıra bu kaybı ağırlıklara geri yaymakta.`, eq:['rfyhat','rfL']});

    /* ---- Geri yayılım (BPTT) adımları: çıktıdan başla, 3 hücre boyunca geriye ---- */
    const glOut=[
      'z<sub>y</sub>\'ye ulaşan sinyal: ∂L/∂z<sub>y</sub> = (ŷ−y)',
      '∂L/∂b<sub>y</sub> = ∂L/∂z<sub>y</sub>',
      '∂L/∂W<sub>hy</sub> = ∂L/∂z<sub>y</sub>·h₃ &nbsp;→&nbsp; ∂L/∂h₃ = ∂L/∂z<sub>y</sub>·W<sub>hy</sub>'
    ];
    const bSteps=[
      {hl:['io-y'],    f:bfJoin(glOut,0), i:`Geri yayılıma başlıyoruz. Kaybın çıktı katmanına, z<sub>y</sub>'ye olan türevine bakıyoruz: ∂L/∂z<sub>y</sub> = (ŷ−y) — tahminle gerçek değer arasındaki fark.`, eq:['rtzy']},
      {hl:['add_y'],   f:bfJoin(glOut,1), i:`Bu sinyal + işleminden geriye kopyalanır: ∂L/∂b<sub>y</sub> = ∂L/∂z<sub>y</sub>.`, eq:['rtby']},
      {hl:['mul_ya'],  f:bfJoin(glOut,2), i:`× işleminden geri: ∂L/∂W<sub>hy</sub> = ∂L/∂z<sub>y</sub>·h₃; aynı sinyal h₃'e de akar: ∂L/∂h₃ = ∂L/∂z<sub>y</sub>·W<sub>hy</sub>.`, eq:['rtWhy','rth3']}
    ];
    let bhist=glOut.join('<br>')+'<br>';
    for(let i=2;i>=0;i--){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]);
      const zhEq='rtzh'+n, wxhEq='rtWxh'+n, whhEq='rtWhh'+n, bhEq='rtbh'+n;
      const dh = n===3 ? '∂L/∂h₃' : ('∂L/∂h'+SUB[i]+' (BPTT ile bir önceki geri adımdan geldi)');
      const lines=[
        'tanh geri (t='+n+'): ∂L/∂z<sub>h</sub><sup>('+n+')</sup> = '+dh+' × (1−h'+SUB[i]+'²)',
        '∂L/∂b<sub>h</sub>|<sub>t='+n+'</sub> = ∂L/∂z<sub>h</sub><sup>('+n+')</sup>',
        '∂L/∂W<sub>hh</sub>|<sub>t='+n+'</sub> = ∂L/∂z<sub>h</sub><sup>('+n+')</sup>·'+prev+(n>1?` &nbsp;→&nbsp; ∂L/∂h${SUB[i-1]} = ∂L/∂z<sub>h</sub><sup>(${n})</sup>·W<sub>hh</sub> (BPTT, t=${n-1}'e akar)`:' &nbsp;(h₀=0 olduğu için bu terim 0)'),
        '∂L/∂W<sub>xh</sub>|<sub>t='+n+'</sub> = ∂L/∂z<sub>h</sub><sup>('+n+')</sup>·x'+SUB[i]
      ];
      const narrTanh = n===3
        ? `tanh'tan geri dönerken (1−h₃²) ile çarpıyoruz — işte z<sub>h</sub><sup>(3)</sup>'e ulaşan asıl sinyal.`
        : `Bir adım daha geriye, t=${n}'e geçtik. z<sub>h</sub><sup>(${n+1})</sup>'ten gelen sinyali W<sub>hh</sub> ile çarpıp (1−h${SUB[i]}²) ile tanh'ın türevinden geçiriyoruz. Dikkat: bu artık kendi çıktısından değil, GELECEKTEN (t=${n+1}'ten) gelen bir sinyal — many-to-one'da ara adımların tek kaynağı bu; BPTT'nin kalbi tam burada.`;
      bSteps.push({hl:['g1_'+n],    f:bhist+bfJoin(lines,0), i:narrTanh, eq:[zhEq]});
      bSteps.push({hl:['add_a_'+n], f:bhist+bfJoin(lines,1), i:`+ işleminden kopyalanır: ∂L/∂b<sub>h</sub>|<sub>t=${n}</sub> = ∂L/∂z<sub>h</sub><sup>(${n})</sup>.`, eq:[bhEq]});
      bSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:bhist+bfJoin(lines,2), i:n>1
          ? `× işleminden geri: ∂L/∂W<sub>hh</sub>|<sub>t=${n}</sub> = ∂L/∂z<sub>h</sub><sup>(${n})</sup>·${prev}; aynı sinyal ${prev}'e de akıp t=${n-1}'e taşınacak — BPTT'nin kalbi.`
          : `× işleminden geri: ∂L/∂W<sub>hh</sub>|<sub>t=1</sub> = ∂L/∂z<sub>h</sub><sup>(1)</sup>·h₀; h₀ sıfır olduğu için bu katkı otomatik sıfır — dizinin başlangıcından öncesi yok.`, eq:n>1?[whhEq,'rth'+(n-1)]:[whhEq]});
      bSteps.push({hl:['mul_ax_'+n], f:bhist+bfJoin(lines,3), i:`× işleminden geri: ∂L/∂W<sub>xh</sub>|<sub>t=${n}</sub> = ∂L/∂z<sub>h</sub><sup>(${n})</sup>·x${SUB[i]}.`, eq:[wxhEq]});
      bhist+=lines.join('<br>')+'<br>';
    }
    bSteps.push({hl:['io-a0'], f:bhist+`<b style="color:#46c46a">✓ Tamamlandı — şimdi t=1,2,3'ün W<sub>hh</sub> katkılarını TOPLA → gerçek ∂L/∂W<sub>hh</sub>. Aynısı W<sub>xh</sub>, b<sub>h</sub> için de (Geri Adım 5).</b>`, i:`Bitti! Şimdi elimizde t=1,2,3'ün AYRI katkıları var. Ama aynı ağırlık her adımda kullanıldığı için gerçek gradyan bunların TOPLAMI — vanishing/exploding gradient tam burada, W<sub>hh</sub>·tanh′ tekrar tekrar çarpıldığı için ortaya çıkıyor.`, eq:['rtTotal']});

    return {ci, fSteps, bSteps};
  }

  /* ================= many-to-many (Tx=Ty): HER adımda kendi çıktısı var ================= */
  function buildM2mEq(){
    let s='<defs><marker id="car" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7d8aab"/></marker></defs>';
    s+='<rect class="op io-a" id="io-a0" data-k="io-a0" x="0" y="209" width="62" height="32" rx="7"/><text class="io-lbl" x="31" y="230" text-anchor="middle" font-size="12">h₀=0</text>';
    s+=ar(62,225,80,225);

    for(let i=0;i<3;i++){
      const off=OFF[i], n=i+1;
      const whh=off+55, wxh=off+95, add=off+140, tanhx=off+215;
      s+='<rect x="'+(off-15)+'" y="140" width="260" height="195" rx="14" fill="rgba(58,122,254,0.07)" stroke="#2a4a7a" stroke-width="1.5"/>';
      s+='<text x="'+(off+110)+'" y="130" fill="#3a7afe" font-size="13" text-anchor="middle" font-weight="700">t = '+n+'</text>';
      s+=op('mul_aa_'+n, whh,225,15,'×');
      s+=wl(whh,200,'Whh');
      s+=op('mul_ax_'+n, wxh,275,15,'×');
      s+=wl(wxh-20,279,'Wxh','end');
      s+='<rect class="op io-x" id="io-x_'+n+'" data-k="io-x_'+n+'" x="'+(wxh-25)+'" y="305" width="50" height="26" rx="6"/><text class="io-lbl" x="'+wxh+'" y="323" text-anchor="middle" font-size="12">x'+SUB[i]+'</text>';
      s+=pl([[wxh,305],[wxh,292]]);
      s+=op('add_a_'+n, add,225,15,'+');
      s+=wl(add,183,'bh');
      s+=pl([[add,189],[add,208]]);
      s+=pl([[whh+15,225],[add-15,225]]);
      s+=pl([[wxh+15,275],[add,275],[add,242]]);
      s+=op('g1_'+n, tanhx,225,17,'tanh',12);
      s+=pl([[add+15,225],[tanhx-17,225]]);
      if(i<2){
        const nextWhh=OFF[i+1]+55;
        s+=ar(tanhx+17,225,nextWhh-15,225);
        s+='<text x="'+((tanhx+17+nextWhh-15)/2)+'" y="213" fill="#7fe3a3" font-size="12" text-anchor="middle" font-weight="700">h'+SUB[i]+'</text>';
      }
      /* her adımın kendi çıktı dalı — many-to-many'de HEPSİNDE var */
      s+=ar(tanhx,208,tanhx,155);
      s+=op('mul_ya_'+n, tanhx,140,15,'×');
      s+=wl(tanhx-18,144,'Why','end');
      s+=ar(tanhx,125,tanhx,95);
      s+=op('add_y_'+n, tanhx,80,15,'+');
      s+=wl(tanhx-18,84,'by','end');
      s+=ar(tanhx,65,tanhx,41);
      s+='<rect class="op io-y" id="io-y_'+n+'" data-k="io-y_'+n+'" x="'+(tanhx-25)+'" y="15" width="50" height="26" rx="6"/><text class="io-lbl" x="'+tanhx+'" y="33" text-anchor="middle">ŷ'+SUB[i]+'</text>';
    }

    svg.setAttribute('viewBox','0 0 950 340');
    svg.innerHTML=s;

    const ci={'io-a0':'<b>h₀</b> — dizinin başlangıç hafızası (=0). Bir önceki adımın sonucu değil, dizinin en başı.'};
    for(let i=0;i<3;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]);
      const nx=(n<3?(', sağdaki hücreye (t='+(n+1)+') akar VE '):', ')+`kendi çıktısına (ŷ${SUB[i]}) gidiyor (many-to-many: HER adımın kendi çıktısı var)`;
      ci['mul_aa_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>hh</sub> · '+prev+' — önceki hafızayı ağırlıkla çarp.';
      ci['mul_ax_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>xh</sub> · x'+SUB[i]+' — bu adımın girdisini ağırlıkla çarp.';
      ci['io-x_'+n]='<b>x'+SUB[i]+'</b> — t='+n+' adımının girdisi.';
      ci['add_a_'+n]='<b>+ toplama (t='+n+'):</b> W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + b<sub>h</sub> = z<sub>h</sub><sup>('+n+')</sup>.';
      ci['g1_'+n]='<b>tanh (t='+n+'):</b> h'+SUB[i]+' = tanh(z<sub>h</sub><sup>('+n+')</sup>)'+nx+'.';
      ci['mul_ya_'+n]=`<b>× çarpma (t=${n}):</b> W<sub>hy</sub> · h${SUB[i]} — many-to-many'de HER adımda var (many-to-one'dan farkı budur, orada sadece t=3'te vardı).`;
      ci['add_y_'+n]=`<b>+ toplama (t=${n}):</b> W<sub>hy</sub>·h${SUB[i]} + b<sub>y</sub> = z<sub>y</sub><sup>(${n})</sup>.`;
      ci['io-y_'+n]=`<b>ŷ${SUB[i]}</b> — t=${n} adımının kendi tahmini (ŷ${SUB[i]}=z<sub>y</sub><sup>(${n})</sup>). Kendi kaybı L${SUB[i]}=½(ŷ${SUB[i]}−y${SUB[i]})² var; toplam kayıp L=L₁+L₂+L₃.`;
    }

    /* ---- İleri yayılım: her hücrede önce h, sonra HEMEN kendi ŷ ---- */
    const fSteps=[];
    let hist='';
    for(let i=0;i<3;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]);
      const base='h'+SUB[i]+' = tanh( ';
      fSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:hist+base+'<b>W<sub>hh</sub>·'+prev+'</b>', i:ci['mul_aa_'+n], eq:['mfzh'+n]});
      fSteps.push({hl:['mul_ax_'+n,'io-x_'+n], f:hist+base+'W<sub>hh</sub>·'+prev+' + <b>W<sub>xh</sub>·x'+SUB[i]+'</b>', i:ci['mul_ax_'+n], eq:['mfzh'+n]});
      fSteps.push({hl:['add_a_'+n], f:hist+base+'W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + <b>b<sub>h</sub></b>', i:ci['add_a_'+n], eq:['mfzh'+n]});
      const doneLineH=base+'W<sub>hh</sub>·'+prev+' + W<sub>xh</sub>·x'+SUB[i]+' + b<sub>h</sub> ) &nbsp;<b style="color:#3fb6b6">✓</b>';
      fSteps.push({hl:['g1_'+n], f:hist+doneLineH, i:ci['g1_'+n], eq:['mfh'+n]});
      const zyBase=`z<sub>y</sub><sup>(${n})</sup> = `;
      fSteps.push({hl:['mul_ya_'+n], f:hist+doneLineH+'<br>'+zyBase+'<b>W<sub>hy</sub>·h'+SUB[i]+'</b>', i:ci['mul_ya_'+n], eq:['mfzy'+n]});
      fSteps.push({hl:['add_y_'+n], f:hist+doneLineH+'<br>'+zyBase+'W<sub>hy</sub>·h'+SUB[i]+' + <b>b<sub>y</sub></b>', i:ci['add_y_'+n], eq:['mfzy'+n]});
      const tail = n===3 ? ` &nbsp;<b style="color:#e06a6a">✓ Tamamlandı! (T=3, her adımın kendi ŷ'si var)</b>` : ` &nbsp;<b style="color:#3fb6b6">✓</b>`;
      const doneLineY=zyBase+'W<sub>hy</sub>·h'+SUB[i]+` + b<sub>y</sub> &nbsp;→&nbsp; ŷ${SUB[i]} = z<sub>y</sub><sup>(${n})</sup>`+tail;
      fSteps.push({hl:['io-y_'+n], f:hist+doneLineH+'<br>'+doneLineY, i:ci['io-y_'+n], eq:['mfyhat'+n,'mfL'+n].concat(n===3?['mfL']:[])});
      hist+=doneLineH+'<br>'+doneLineY+'<br>';
    }

    /* ---- Geri yayılım: t=3→1, HER adımda ÖNCE kendi çıktısından, SONRA (varsa) gelecekten BPTT gelir, İKİSİ TOPLANIR ---- */
    const bSteps=[];
    let bhist='';
    for(let i=2;i>=0;i--){
      const n=i+1, prev=(n===1?'h₀':'h'+SUB[i-1]);
      const hn='h'+SUB[i];
      const zy=`z<sub>y</sub><sup>(${n})</sup>`;
      const zh=`z<sub>h</sub><sup>(${n})</sup>`;
      const lines=[
        `∂L/∂${zy} = (ŷ${SUB[i]} − y${SUB[i]}) <span style="color:var(--muted); font-size:11.5px">(L=ΣL<sub>t</sub>, ${zy} sadece L${SUB[i]}'yi etkiler)</span>`,
        `∂L/∂b<sub>y</sub>|<sub>t=${n}</sub> = ∂L/∂${zy}`,
        `∂L/∂W<sub>hy</sub>|<sub>t=${n}</sub> = ∂L/∂${zy}·${hn} &nbsp;→&nbsp; ∂L/∂${hn}(kendi çıktısından) = ∂L/∂${zy}·W<sub>hy</sub>`,
        n===3
          ? `∂L/∂h₃ = ∂L/∂h₃(kendi) <span style="color:var(--muted); font-size:11.5px">(t=3 son adım, gelecekten katkı yok)</span> &nbsp;→&nbsp; ∂L/∂${zh} = ∂L/∂h₃ × (1−h₃²)`
          : `∂L/∂${hn} = ∂L/∂${hn}(kendi) <span style="color:#f0a032">+</span> ∂L/∂z<sub>h</sub><sup>(${n+1})</sup>·W<sub>hh</sub> <span style="color:#f0a032">(BPTT, t=${n+1} adımından gelen)</span> &nbsp;→&nbsp; ∂L/∂${zh} = ∂L/∂${hn} × (1−${hn}²)`,
        `∂L/∂b<sub>h</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}`,
        `∂L/∂W<sub>hh</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}·${prev}`+(n>1?` &nbsp;→&nbsp; ∂L/∂h${SUB[i-1]} bileşeni (BPTT, sonraki geri adıma) = ∂L/∂${zh}·W<sub>hh</sub>`:` &nbsp;(h₀=0 olduğu için bu terim 0)`),
        `∂L/∂W<sub>xh</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}·x${SUB[i]}`
      ];
      bSteps.push({hl:['io-y_'+n], f:bhist+bfJoin(lines,0), i:ci['io-y_'+n]+' Bu adımın kendi kaybından geri yayılım burada başlıyor.', eq:['mtyhat'+n,'mtzy'+n]});
      bSteps.push({hl:['add_y_'+n], f:bhist+bfJoin(lines,1), i:`<b>+ geri:</b> gradyan kopyalanır → ∂L/∂b<sub>y</sub>|<sub>t=${n}</sub> = ∂L/∂${zy}.`, eq:['mtby'+n]});
      bSteps.push({hl:['mul_ya_'+n], f:bhist+bfJoin(lines,2), i:`<b>× geri:</b> ∂L/∂W<sub>hy</sub>|<sub>t=${n}</sub> = ∂L/∂${zy}·${hn}; ayrıca kendi çıktısından ${hn}'ye katkı gider.`, eq:['mtWhy'+n].concat(n<3?['mtlink'+n]:[])});
      bSteps.push({hl:['g1_'+n], f:bhist+bfJoin(lines,3), i: n===3
          ? `<b>tanh geri (t=3):</b> ∂L/∂h₃ sadece kendi çıktısından geliyor (son adım, gelecek yok).`
          : `<b>tanh geri (t=${n}):</b> ∂L/∂${hn} İKİ kaynaktan TOPLANIR — kendi çıktısı + t=${n+1}'den BPTT ile gelen. Many-to-many'nin many-to-one'dan asıl farkı budur.`, eq:['mth'+n,'mtzh'+n]});
      bSteps.push({hl:['add_a_'+n], f:bhist+bfJoin(lines,4), i:`<b>+ geri:</b> kopyala → ∂L/∂b<sub>h</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}.`, eq:['mtbh'+n]});
      bSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:bhist+bfJoin(lines,5), i:`<b>× geri:</b> ∂L/∂W<sub>hh</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}·${prev}`+(n>1?`; ayrıca ∂L/∂${prev} ÖNCEKİ zamana akar (BPTT).`:`; h₀=0 olduğu için bu katkı sıfır.`), eq:['mtWhh'+n]});
      bSteps.push({hl:['mul_ax_'+n], f:bhist+bfJoin(lines,6), i:`<b>× geri:</b> ∂L/∂W<sub>xh</sub>|<sub>t=${n}</sub> = ∂L/∂${zh}·x${SUB[i]}.`, eq:['mtWxh'+n]});
      bhist+=lines.join('<br>')+'<br>';
    }
    bSteps.push({hl:['io-a0'], eq:['mtTotal'], f:bhist+`<b style="color:#46c46a">✓ Tamamlandı — t=1,2,3'ün W<sub>hh</sub> katkılarını TOPLA → gerçek ∂L/∂W<sub>hh</sub>. Aynısı W<sub>xh</sub>, b<sub>h</sub> için de.</b>`, i:`✓ Bitti! Many-to-many'de her h<sub>t</sub> hem KENDİ çıktısından hem GELECEKTEN (BPTT) gradyan alır ve bu ikisi toplanır — many-to-one'da sadece son adımın kendi çıktısı var, diğerleri sadece BPTT alır.`});

    return {ci, fSteps, bSteps};
  }


  /* ================= genel dizi mimarisi (one-to-many, many-to-many Tx≠Ty): adım başına girdi/çıktı var-yok ================= */
  function buildSeq(cfg){
    const pf=cfg.pf, T=cfg.T, inp=cfg.inp, out=cfg.out, SB='₀₁₂₃₄₅';
    const OFFS=[]; for(let i=0;i<T;i++) OFFS.push(40+280*i);
    let s='<defs><marker id="car" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7d8aab"/></marker></defs>';
    s+='<rect class="op io-a" id="io-a0" data-k="io-a0" x="0" y="209" width="62" height="32" rx="7"/><text class="io-lbl" x="31" y="230" text-anchor="middle" font-size="12">h₀=0</text>';
    s+=ar(62,225,80,225);
    for(let i=0;i<T;i++){
      const off=OFFS[i], n=i+1;
      const whh=off+55, wxh=off+95, add=off+140, tanhx=off+215;
      s+='<rect x="'+(off-15)+'" y="140" width="260" height="195" rx="14" fill="rgba(58,122,254,0.07)" stroke="#2a4a7a" stroke-width="1.5"/>';
      s+='<text x="'+(off+110)+'" y="130" fill="#3a7afe" font-size="13" text-anchor="middle" font-weight="700">t = '+n+'</text>';
      s+=op('mul_aa_'+n, whh,225,15,'×'); s+=wl(whh,200,'Whh');
      if(inp[i]){
        s+=op('mul_ax_'+n, wxh,275,15,'×'); s+=wl(wxh-20,279,'Wxh','end');
        s+='<rect class="op io-x" id="io-x_'+n+'" data-k="io-x_'+n+'" x="'+(wxh-25)+'" y="305" width="50" height="26" rx="6"/><text class="io-lbl" x="'+wxh+'" y="323" text-anchor="middle" font-size="12">x'+SB[n]+'</text>';
        s+=pl([[wxh,305],[wxh,292]]);
        s+=pl([[wxh+15,275],[add,275],[add,242]]);
      } else {
        s+='<text x="'+(off+95)+'" y="300" fill="var(--muted)" font-size="11" text-anchor="middle">bu adımda girdi yok</text>';
      }
      s+=op('add_a_'+n, add,225,15,'+'); s+=wl(add,183,'bh'); s+=pl([[add,189],[add,208]]);
      s+=pl([[whh+15,225],[add-15,225]]);
      s+=op('g1_'+n, tanhx,225,17,'tanh',12); s+=pl([[add+15,225],[tanhx-17,225]]);
      if(i<T-1){
        const nextWhh=OFFS[i+1]+55;
        s+=ar(tanhx+17,225,nextWhh-15,225);
        s+='<text x="'+((tanhx+17+nextWhh-15)/2)+'" y="213" fill="#7fe3a3" font-size="12" text-anchor="middle" font-weight="700">h'+SB[n]+'</text>';
      }
      if(out[i]){
        s+=ar(tanhx,208,tanhx,155); s+=op('mul_ya_'+n, tanhx,140,15,'×'); s+=wl(tanhx-18,144,'Why','end');
        s+=ar(tanhx,125,tanhx,95); s+=op('add_y_'+n, tanhx,80,15,'+'); s+=wl(tanhx-18,84,'by','end');
        s+=ar(tanhx,65,tanhx,41);
        s+='<rect class="op io-y" id="io-y_'+n+'" data-k="io-y_'+n+'" x="'+(tanhx-25)+'" y="15" width="50" height="26" rx="6"/><text class="io-lbl" x="'+tanhx+'" y="33" text-anchor="middle">ŷ'+SB[n]+'</text>';
      }
    }
    svg.setAttribute('viewBox','0 0 '+(OFFS[T-1]+300)+' 340');
    svg.innerHTML=s;

    const ci={'io-a0':'<b>h₀</b> — dizinin başlangıç hafızası (=0).'};
    const ZH=n=>'z<sub>h</sub><sup>('+n+')</sup>';
    for(let i=0;i<T;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SB[i]);
      ci['mul_aa_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>hh</sub> · '+prev+' — önceki hafızayı ağırlıkla çarp.';
      if(inp[i]){ ci['mul_ax_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>xh</sub> · x'+SB[n]+' — bu adımın girdisini ağırlıkla çarp.'; ci['io-x_'+n]='<b>x'+SB[n]+'</b> — t='+n+' adımının girdisi.'; }
      ci['add_a_'+n]='<b>+ toplama (t='+n+'):</b> W<sub>hh</sub>·'+prev+(inp[i]?' + W<sub>xh</sub>·x'+SB[n]:'')+' + b<sub>h</sub> = '+ZH(n)+(inp[i]?'':' (bu adımda girdi yok)')+'.';
      ci['g1_'+n]='<b>tanh (t='+n+'):</b> h'+SB[n]+' = tanh('+ZH(n)+')'+(n<T?', sağdaki hücreye (t='+(n+1)+') akar':'')+(out[i]?(n<T?' VE ':', ')+'kendi çıktısına (ŷ'+SB[n]+') gidiyor':' — bu adımın kendi çıktısı yok, sadece hafızayı taşır')+'.';
      if(out[i]){
        ci['mul_ya_'+n]='<b>× çarpma (t='+n+'):</b> W<sub>hy</sub> · h'+SB[n]+'.';
        ci['add_y_'+n]='<b>+ toplama (t='+n+'):</b> W<sub>hy</sub>·h'+SB[n]+' + b<sub>y</sub> = z<sub>y</sub><sup>('+n+')</sup>.';
        ci['io-y_'+n]='<b>ŷ'+SB[n]+'</b> — t='+n+' adımının tahmini. Kendi kaybı L'+SB[n]+' var; toplam kayıp çıktı adımlarının toplamı.';
      }
    }
    const fSteps=[]; let hist='';
    for(let i=0;i<T;i++){
      const n=i+1, prev=(n===1?'h₀':'h'+SB[i]), base='h'+SB[n]+' = tanh( ';
      const fz=pf+'fzh'+n, fh=pf+'fh'+n, fzy=pf+'fzy'+n;
      fSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:hist+base+'<b>W<sub>hh</sub>·'+prev+'</b>', i:ci['mul_aa_'+n], eq:[fz]});
      if(inp[i]) fSteps.push({hl:['mul_ax_'+n,'io-x_'+n], f:hist+base+'W<sub>hh</sub>·'+prev+' + <b>W<sub>xh</sub>·x'+SB[n]+'</b>', i:ci['mul_ax_'+n], eq:[fz]});
      const inner='W<sub>hh</sub>·'+prev+(inp[i]?' + W<sub>xh</sub>·x'+SB[n]:'');
      fSteps.push({hl:['add_a_'+n], f:hist+base+inner+' + <b>b<sub>h</sub></b>', i:ci['add_a_'+n], eq:[fz]});
      const doneH=base+inner+' + b<sub>h</sub> ) &nbsp;<b style="color:#3fb6b6">✓</b>';
      fSteps.push({hl:['g1_'+n], f:hist+doneH, i:ci['g1_'+n], eq:[fh]});
      let line=doneH;
      if(out[i]){
        const zb='z<sub>y</sub><sup>('+n+')</sup> = ';
        fSteps.push({hl:['mul_ya_'+n], f:hist+doneH+'<br>'+zb+'<b>W<sub>hy</sub>·h'+SB[n]+'</b>', i:ci['mul_ya_'+n], eq:[fzy]});
        fSteps.push({hl:['add_y_'+n], f:hist+doneH+'<br>'+zb+'W<sub>hy</sub>·h'+SB[n]+' + <b>b<sub>y</sub></b>', i:ci['add_y_'+n], eq:[fzy]});
        const tail=n===T?' &nbsp;<b style="color:#e06a6a">✓ Tamamlandı!</b>':' &nbsp;<b style="color:#3fb6b6">✓</b>';
        const doneY=zb+'W<sub>hy</sub>·h'+SB[n]+' + b<sub>y</sub> &nbsp;→&nbsp; ŷ'+SB[n]+' = z<sub>y</sub><sup>('+n+')</sup>'+tail;
        fSteps.push({hl:['io-y_'+n], f:hist+doneH+'<br>'+doneY, i:ci['io-y_'+n], eq:[pf+'fyhat'+n,pf+'fL'+n].concat(n===T?[pf+'fL']:[])});
        line=doneH+'<br>'+doneY;
      }
      hist+=line+'<br>';
    }
    const bSteps=[]; let bhist='';
    for(let i=T-1;i>=0;i--){
      const n=i+1, prev=(n===1?'h₀':'h'+SB[i]), hn='h'+SB[n];
      const zy='z<sub>y</sub><sup>('+n+')</sup>', zh=ZH(n);
      const lines=[];
      if(out[i]){
        lines.push('∂L/∂'+zy+' = (ŷ'+SB[n]+' − y'+SB[n]+')');
        lines.push('∂L/∂b<sub>y</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zy);
        lines.push('∂L/∂W<sub>hy</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zy+'·'+hn+' &nbsp;→&nbsp; ∂L/∂'+hn+'(kendi) = ∂L/∂'+zy+'·W<sub>hy</sub>');
      }
      const src=out[i]?(n===T?'∂L/∂'+hn+' = kendi çıktısından':'∂L/∂'+hn+' = kendi çıktısı <span style="color:#f0a032">+</span> ∂L/∂z<sub>h</sub><sup>('+(n+1)+')</sup>·W<sub>hh</sub> <span style="color:#f0a032">(BPTT)</span>'):'∂L/∂'+hn+' = ∂L/∂z<sub>h</sub><sup>('+(n+1)+')</sup>·W<sub>hh</sub> <span style="color:#f0a032">(sadece BPTT — bu adımın çıktısı yok)</span>';
      const i0=lines.length;
      lines.push(src+' &nbsp;→&nbsp; ∂L/∂'+zh+' = ∂L/∂'+hn+' × (1−'+hn+'²)');
      lines.push('∂L/∂b<sub>h</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh);
      lines.push('∂L/∂W<sub>hh</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh+'·'+prev+(n>1?' &nbsp;→&nbsp; ∂L/∂h'+SB[n-1]+' bileşeni (BPTT) = ∂L/∂'+zh+'·W<sub>hh</sub>':' &nbsp;(h₀=0 → bu terim 0)'));
      if(inp[i]) lines.push('∂L/∂W<sub>xh</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh+'·x'+SB[n]);
      let li=0;
      if(out[i]){
        bSteps.push({hl:['io-y_'+n], f:bhist+bfJoin(lines,li), i:ci['io-y_'+n]+' Bu adımın kendi kaybından geri yayılım burada başlıyor.', eq:[pf+'tyhat'+n,pf+'tzy'+n]}); li++;
        bSteps.push({hl:['add_y_'+n], f:bhist+bfJoin(lines,li), i:'<b>+ geri:</b> ∂L/∂b<sub>y</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zy+'.', eq:[pf+'tby'+n]}); li++;
        bSteps.push({hl:['mul_ya_'+n], f:bhist+bfJoin(lines,li), i:'<b>× geri:</b> ∂L/∂W<sub>hy</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zy+'·'+hn+'; ayrıca kendi çıktısından '+hn+'\'ye katkı gider.', eq:[pf+'tWhy'+n].concat(n<T?[pf+'tlink'+n]:[])}); li++;
      }
      bSteps.push({hl:['g1_'+n], f:bhist+bfJoin(lines,li), i:out[i]?(n===T?'<b>tanh geri (t='+n+'):</b> '+hn+'\'e sadece kendi çıktısından sinyal gelir (son adım).':'<b>tanh geri (t='+n+'):</b> ∂L/∂'+hn+' İKİ kaynaktan TOPLANIR — kendi çıktısı + BPTT.'):'<b>tanh geri (t='+n+'):</b> bu adımın çıktısı yok — '+hn+' sadece gelecekten (BPTT) sinyal alır.', eq:[pf+'th'+n,pf+'tzh'+n]}); li++;
      bSteps.push({hl:['add_a_'+n], f:bhist+bfJoin(lines,li), i:'<b>+ geri:</b> kopyala → ∂L/∂b<sub>h</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh+'.', eq:[pf+'tbh'+n]}); li++;
      bSteps.push({hl:['mul_aa_'+n].concat(n===1?['io-a0']:[]), f:bhist+bfJoin(lines,li), i:'<b>× geri:</b> ∂L/∂W<sub>hh</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh+'·'+prev+(n>1?'; ayrıca ∂L/∂'+prev+' ÖNCEKİ zamana akar (BPTT).':'; h₀=0 olduğu için bu katkı sıfır.'), eq:[pf+'tWhh'+n]}); li++;
      if(inp[i]){ bSteps.push({hl:['mul_ax_'+n], f:bhist+bfJoin(lines,li), i:'<b>× geri:</b> ∂L/∂W<sub>xh</sub>|<sub>t='+n+'</sub> = ∂L/∂'+zh+'·x'+SB[n]+'.', eq:[pf+'tWxh'+n]}); li++; }
      bhist+=lines.join('<br>')+'<br>';
    }
    bSteps.push({hl:['io-a0'], eq:[pf+'tTotal'], f:bhist+'<b style="color:#46c46a">✓ Tamamlandı — her ağırlığın adımlardaki katkılarını TOPLA → gerçek gradyan.</b>', i:'✓ Bitti! Aynı ağırlık birden çok adımda kullanıldığı için gerçek gradyan, adım katkılarının TOPLAMIdır.'});
    return {ci,fSteps,bSteps};
  }
  const CFG_O2M={pf:'o',T:3,inp:[1,0,0],out:[1,1,1]}, CFG_DEC={pf:'d',T:4,inp:[1,1,0,0],out:[0,0,1,1]};
  const BUILDERS={m2o:buildM2o, m2mEq:buildM2mEq, o2m:()=>buildSeq(CFG_O2M), dec:()=>buildSeq(CFG_DEC)};
  let cellSteps=[], cellBackSteps=[], cinfo={}, curMode='m2o';

  function bindMode(m){
    const mode=BUILDERS[m]?m:'m2o';
    const built=BUILDERS[mode]();
    cellSteps=built.fSteps; cellBackSteps=built.bSteps; cinfo=built.ci; curMode=mode;
    if(P.pre){
      svg.querySelectorAll('[id]').forEach(el=>{ el.id=P.pre+el.id; });
      svg.querySelectorAll('[marker-end]').forEach(el=>{ el.setAttribute('marker-end','url(#'+P.pre+'car)'); });
    }
    svg.querySelectorAll('[data-k]').forEach(el=>{
      el.addEventListener('click',()=>{ reset(); info.innerHTML=cinfo[el.dataset.k]||''; el.classList.add('cell-hl'); });
    });
    reset();
  }

  let cstep=0, playMode=null;
  function clr(){ if(timer){clearInterval(timer);timer=null;} svg.querySelectorAll('.cell-hl,.cell-hl-b').forEach(e=>e.classList.remove('cell-hl','cell-hl-b')); document.querySelectorAll('.eq-hl-f,.eq-hl-b').forEach(e=>e.classList.remove('eq-hl-f','eq-hl-b')); }
  function reset(){
    clr(); cstep=0; playMode=null;
    fbox.innerHTML = curMode==='m2mEq'
      ? `<b style="color:#ffd24a">İleri ▶</b> ile her adımda önce h, sonra HEMEN kendi ŷ'si hesaplanır (t=1,2,3 hepsinde çıktı var); <b style="color:#f0a032">◀ BPTT</b> ile her adımın gradyanı hem kendi çıktısından hem gelecekten (BPTT) toplanarak geriye akar.`
      : `<b style="color:#ffd24a">İleri ▶</b> ile h₁→h₂→h₃→ŷ kurulur; <b style="color:#f0a032">◀ BPTT</b> ile gradyanlar t=3'ten t=1'e geriye akar.`;
    info.innerHTML='Bir düğüme tıkla → ne yaptığı burada görünür.';
  }
  function apply(st,cls){
    st.hl.forEach(id=>{ const el=svg.querySelector('[id="'+P.pre+id+'"]'); if(el) el.classList.add(cls); });
    fbox.innerHTML=st.f; info.innerHTML=st.i;
    const eqCls = cls==='cell-hl' ? 'eq-hl-f' : 'eq-hl-b';
    document.querySelectorAll('.eq-hl-f,.eq-hl-b').forEach(e=>e.classList.remove('eq-hl-f','eq-hl-b'));
    if(st.eq && st.eq.length){
      st.eq.forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.add(eqCls); });
      // st.eq, diyagramın hemen altındaki (aynı blok içindeki) ağaç kutularını işaret ediyor — ayrıca bir şey açmaya gerek yok.
    }
  }
  function ensure(m){ if(playMode!==m){ clr(); cstep=0; playMode=m; } }
  function fStep(){ ensure('fwd'); if(cstep>=cellSteps.length) return false; apply(cellSteps[cstep],'cell-hl'); cstep++; return true; }
  function bStep(){ ensure('bwd'); if(cstep>=cellBackSteps.length) return false; apply(cellBackSteps[cstep],'cell-hl-b'); cstep++; return true; }
  function auto(fn){ clr(); cstep=0; playMode=null; timer=setInterval(()=>{ if(!fn()){ clearInterval(timer); timer=null; } }, 800); }

  document.getElementById(P.step).addEventListener('click', ()=>{ if(timer){clearInterval(timer);timer=null;} if(playMode==='fwd'&&cstep>=cellSteps.length){ reset(); } else { fStep(); } });
  document.getElementById(P.back).addEventListener('click', ()=>{ if(timer){clearInterval(timer);timer=null;} if(playMode==='bwd'&&cstep>=cellBackSteps.length){ reset(); } else { bStep(); } });
  document.getElementById(P.auto).addEventListener('click', ()=>auto(fStep));
  document.getElementById(P.backAuto).addEventListener('click', ()=>auto(bStep));
  document.getElementById(P.rst).addEventListener('click', reset);

  bindMode(P.mode||'m2o');
  return {setMode:bindMode};
}
{
  /* "5️⃣ Bütün Resim" içindeki sıkıştırılmış canlı diyagram — hep many-to-one */
  rnnCellInit({svg:'bpCellSvg',fbox:'bpCellFormula',info:'bpCellInfo',step:'bpCellStep',back:'bpCellBack',auto:'bpCellAuto',backAuto:'bpCellBackAuto',rst:'bpCellRst',pre:'bp_'});
  /* many-to-many Bütün Resim'indeki canlı diyagram */
  rnnCellInit({svg:'bqCellSvg',fbox:'bqCellFormula',info:'bqCellInfo',step:'bqCellStep',back:'bqCellBack',auto:'bqCellAuto',backAuto:'bqCellBackAuto',rst:'bqCellRst',pre:'bq_',mode:'m2mEq'});
  rnnCellInit({svg:'boCellSvg',fbox:'boCellFormula',info:'boCellInfo',step:'boCellStep',back:'boCellBack',auto:'boCellAuto',backAuto:'boCellBackAuto',rst:'boCellRst',pre:'bo_',mode:'o2m'});
  rnnCellInit({svg:'bdCellSvg',fbox:'bdCellFormula',info:'bdCellInfo',step:'bdCellStep',back:'bdCellBack',auto:'bdCellAuto',backAuto:'bdCellBackAuto',rst:'bdCellRst',pre:'bd_',mode:'dec'});
}

/* ---- Tek Hücre — bir RNN adımının içi (basit, tıklanabilir computational graph) ---- */
function scInit(P){
  const svg=document.getElementById(P.svg); if(!svg) return;
  const fbox=document.getElementById(P.fbox);
  const info=document.getElementById(P.info);
  let timer=null;

  function op(id,cx,cy,r,sym,fs){ return '<circle class="op" id="'+id+'" data-k="'+id+'" cx="'+cx+'" cy="'+cy+'" r="'+r+'"/><text class="op-lbl" x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" font-size="'+(fs||13)+'">'+sym+'</text>'; }
  function ar(x1,y1,x2,y2,dash){ return '<line class="rnn-edge" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#scar)"'+(dash?' stroke-dasharray="4,3"':'')+'/>'; }
  function wl(x,y,t,anc){ return '<text class="w-lbl" x="'+x+'" y="'+y+'" text-anchor="'+(anc||'middle')+'">'+t+'</text>'; }

  let s='<defs><marker id="scar" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7d8aab"/></marker></defs>';
  function pl(pts,arrow,dash){ return '<path class="rnn-edge" fill="none" d="M'+pts.map(q=>q.join(',')).join(' L')+'"'+(arrow?' marker-end="url(#scar)"':'')+(dash?' stroke-dasharray="4,3"':'')+'/>'; }
  s+='<rect x="90" y="50" width="320" height="220" rx="16" fill="rgba(58,122,254,0.07)" stroke="#2a4a7a" stroke-width="1.5"/>';

  /* ana hat (y=165): h₋₁ → ×Whh → + → tanh → h */
  s+='<rect class="op io-a" id="sc_io_a0" data-k="sc_io_a0" x="0" y="149" width="62" height="32" rx="7"/><text class="io-lbl" x="31" y="170" text-anchor="middle" font-size="12">h₋₁</text>';
  s+=pl([[62,165],[114,165]],true);
  s+=op('sc_maa',130,165,15,'×');
  s+=wl(130,140,'Whh');
  s+=pl([[145,165],[224,165]],true);
  s+=op('sc_adda',240,165,15,'+');
  s+=pl([[255,165],[301,165]],true);
  s+=op('sc_g1',320,165,17,'tanh',12);

  /* x aşağıdan: x → ×Wxh → dirsek → + */
  s+='<rect class="op io-x" id="sc_io_x" data-k="sc_io_x" x="155" y="278" width="50" height="26" rx="6"/><text class="io-lbl" x="180" y="296" text-anchor="middle" font-size="12">x</text>';
  s+=pl([[180,278],[180,242]],true);
  s+=op('sc_max',180,227,15,'×');
  s+=wl(158,231,'Wxh','end');
  s+=pl([[195,227],[240,227],[240,182]],true);

  /* bias yukarıdan + içine */
  s+=wl(240,112,'bh');
  s+=pl([[240,120],[240,148]],true);

  /* çıkış h: sağa (sonraki adıma) + dalı yukarı */
  s+=pl([[337,165],[370,165]]);
  s+='<circle cx="370" cy="165" r="3" fill="#7d8aab"/>';
  s+='<text x="352" y="156" fill="#7fe3a3" font-size="12" text-anchor="middle" font-weight="700">h</text>';
  s+=pl([[370,165],[500,165]],true,true);
  s+='<text x="436" y="156" fill="var(--muted)" font-size="10.5" text-anchor="middle">sonraki adıma →</text>';

  s+=pl([[370,162],[370,137]],true);
  s+=op('sc_mya',370,122,15,'×');
  s+=wl(348,126,'Why','end');
  s+=pl([[370,107],[370,87]],true);
  s+=op('sc_addy',370,72,15,'+');
  s+=wl(432,76,'by');
  s+=pl([[424,72],[385,72]],true);
  s+=pl([[370,57],[370,32]],true);
  s+='<rect class="op io-y" id="sc_io_y" data-k="sc_io_y" x="345" y="4" width="50" height="26" rx="6"/><text class="io-lbl" x="370" y="22" text-anchor="middle">ŷ</text>';
  svg.setAttribute('viewBox','0 0 520 308');
  svg.innerHTML=s;
  if(P.pre){
    svg.querySelectorAll('[id]').forEach(el=>{ el.id=P.pre+el.id; });
    svg.querySelectorAll('[marker-end]').forEach(el=>{ el.setAttribute('marker-end','url(#'+P.pre+'scar)'); });
  }

  const ci={
    'sc_io_a0':'<b>h₋₁</b> — önceki hafıza (geçmiş adımdan gelir, veya dizinin başıysa h₀=0).',
    'sc_maa':'<b>× çarpma:</b> W<sub>hh</sub> · h₋₁ — önceki hafızayı ağırlıkla çarp.',
    'sc_max':'<b>× çarpma:</b> W<sub>xh</sub> · x — bu adımın girdisini ağırlıkla çarp.',
    'sc_io_x':'<b>x</b> — bu adımın girdisi.',
    'sc_adda':'<b>+ toplama:</b> W<sub>hh</sub>·h₋₁ + W<sub>xh</sub>·x + b<sub>h</sub> = z<sub>h</sub> (gizli katmanın ham toplamı).',
    'sc_g1':'<b>tanh:</b> h = tanh(z<sub>h</sub>) — yeni hafıza. Hem çıktıya (yukarı) hem sonraki adıma (sağa) gider.',
    'sc_mya':'<b>× çarpma:</b> W<sub>hy</sub> · h.',
    'sc_addy':'<b>+ toplama:</b> W<sub>hy</sub>·h + b<sub>y</sub> = z<sub>y</sub> (çıktı katmanının ham toplamı).',
    'sc_io_y':'<b>ŷ</b> — modelin tahmini (ŷ=z<sub>y</sub>, regresyonda çıktı aktivasyonu özdeşlik).'
  };
  svg.querySelectorAll('[data-k]').forEach(el=>{
    el.addEventListener('click',()=>{ reset(); info.innerHTML=ci[el.dataset.k]||''; el.classList.add('cell-hl'); });
  });

  const fSteps=[
    {hl:['sc_maa','sc_io_a0'], f:'z<sub>h</sub> = <b>W<sub>hh</sub>·h₋₁</b>', i:`h₋₁'i (önceki hafızayı) W<sub>hh</sub> ağırlığıyla çarpıyoruz.`},
    {hl:['sc_max','sc_io_x'],  f:'z<sub>h</sub> = W<sub>hh</sub>·h₋₁ + <b>W<sub>xh</sub>·x</b>', i:`x'i (bu adımın girdisini) W<sub>xh</sub> ağırlığıyla çarpıyoruz.`},
    {hl:['sc_adda'],          f:'z<sub>h</sub> = W<sub>hh</sub>·h₋₁ + W<sub>xh</sub>·x + <b>b<sub>h</sub></b>', i:`İki çarpımı topluyoruz ve b<sub>h</sub> sapmasını ekliyoruz — işte z<sub>h</sub>, gizli katmanın ham toplamı.`},
    {hl:['sc_g1'],            f:'z<sub>h</sub> = W<sub>hh</sub>·h₋₁ + W<sub>xh</sub>·x + b<sub>h</sub> &nbsp;→&nbsp; h = tanh(z<sub>h</sub>) &nbsp;<b style="color:#3fb6b6">✓</b>', i:`z<sub>h</sub>'yi tanh'tan geçiriyoruz. Çıkan h, yeni hafızamız — hem çıktı üretmek için yukarı, hem (bir zincirin parçasıysa) sonraki adıma taşınmak için sağa gider.`},
    {hl:['sc_mya'],           f:'z<sub>y</sub> = <b>W<sub>hy</sub>·h</b>', i:`h'yi W<sub>hy</sub> ağırlığıyla çarpıyoruz.`},
    {hl:['sc_addy'],          f:'z<sub>y</sub> = W<sub>hy</sub>·h + <b>b<sub>y</sub></b>', i:`b<sub>y</sub>'yi ekliyoruz — işte z<sub>y</sub>, çıktı katmanının ham toplamı.`},
    {hl:['sc_io_y'],          f:'z<sub>y</sub> = W<sub>hy</sub>·h + b<sub>y</sub> &nbsp;→&nbsp; ŷ = z<sub>y</sub> &nbsp;<b style="color:#e06a6a">✓ Tamamlandı!</b>', i:`Regresyon olduğu için ŷ = z<sub>y</sub>, ekstra dönüşüm yok. İşte tek bir RNN hücresinin tam ileri yayılımı: z<sub>h</sub>=W<sub>xh</sub>x+W<sub>hh</sub>h₋₁+b<sub>h</sub>, h=tanh(z<sub>h</sub>), z<sub>y</sub>=W<sub>hy</sub>h+b<sub>y</sub>, ŷ=z<sub>y</sub>.`}
  ];
  function bfJoin(arr,idxBold){ return arr.map((t,i)=> i===idxBold?'<b style="color:#f0a032">'+t+'</b>':t).join('<br>'); }
  const gl=[
    `∂L/∂z<sub>y</sub> = (ŷ−y)`,
    `∂L/∂b<sub>y</sub> = ∂L/∂z<sub>y</sub>`,
    `∂L/∂W<sub>hy</sub> = ∂L/∂z<sub>y</sub>·h &nbsp;→&nbsp; ∂L/∂h = ∂L/∂z<sub>y</sub>·W<sub>hy</sub>`,
    `∂L/∂z<sub>h</sub> = ∂L/∂h × (1−h²)`,
    `∂L/∂b<sub>h</sub> = ∂L/∂z<sub>h</sub>`,
    `∂L/∂W<sub>hh</sub> = ∂L/∂z<sub>h</sub>·h₋₁ &nbsp;→&nbsp; ∂L/∂h₋₁ = ∂L/∂z<sub>h</sub>·W<sub>hh</sub> <i>(bir zincirin parçasıysa ÖNCEKİ adıma akar — Bölüm 2'de gerçek 3 adımda göreceğiz)</i>`,
    `∂L/∂W<sub>xh</sub> = ∂L/∂z<sub>h</sub>·x`
  ];
  const bSteps=[
    {hl:['sc_io_y'],  f:bfJoin(gl,0), i:ci['sc_io_y']+` Geri yayılım burada başlıyor: kaybın z<sub>y</sub>'ye olan türevi.`},
    {hl:['sc_addy'],  f:bfJoin(gl,1), i:`<b>+ geri:</b> gradyan kopyalanır → ∂L/∂b<sub>y</sub> = ∂L/∂z<sub>y</sub>.`},
    {hl:['sc_mya'],   f:bfJoin(gl,2), i:`<b>× geri:</b> ∂L/∂W<sub>hy</sub> = ∂L/∂z<sub>y</sub>·h; aynı sinyal h'ye de akar.`},
    {hl:['sc_g1'],    f:bfJoin(gl,3), i:`<b>tanh geri:</b> ∂L/∂z<sub>h</sub> = ∂L/∂h × (1−h²).`},
    {hl:['sc_adda'],  f:bfJoin(gl,4), i:`<b>+ geri:</b> kopyala → ∂L/∂b<sub>h</sub> = ∂L/∂z<sub>h</sub>.`},
    {hl:['sc_maa','sc_io_a0'], f:bfJoin(gl,5), i:`<b>× geri:</b> ∂L/∂W<sub>hh</sub> = ∂L/∂z<sub>h</sub>·h₋₁; aynı sinyal h₋₁'e de akar — bu hücre bir zincirin parçasıysa BPTT ile önceki adıma gider.`},
    {hl:['sc_max'],   f:bfJoin(gl,6)+`<br><b style="color:#46c46a">✓ Tamamlandı!</b>`, i:`<b>× geri:</b> ∂L/∂W<sub>xh</sub> = ∂L/∂z<sub>h</sub>·x. Tüm gradyanlar hazır!`}
  ];

  let cstep=0, playMode=null;
  /* Simülasyon örneğinde: İleri adımı canlı ileri hesabın satırını, Geri adımı ilgili Geri Adım kartını yakar */
  const FROW={sc_maa:'0',sc_max:'0',sc_adda:'0',sc_g1:'1',sc_mya:'2',sc_addy:'2',sc_io_y:'2 3'};
  const BCARD={sc_io_y:'gAdim1',sc_addy:'gAdim2',sc_mya:'gAdim2',sc_g1:'gAdim3',sc_adda:'gAdim4',sc_maa:'gAdim4',sc_max:'gAdim4'};
  function linkClr(){
    const fr=P.fwdRows&&document.getElementById(P.fwdRows); if(fr) delete fr.dataset.hl;
    if(P.cards) Object.values(BCARD).forEach(id=>{ const c=document.getElementById(id); if(c) c.classList.remove('active'); });
  }
  function link(st,cls){
    linkClr();
    if(cls==='cell-hl'){ const fr=P.fwdRows&&document.getElementById(P.fwdRows); if(fr&&FROW[st.hl[0]]) fr.dataset.hl=FROW[st.hl[0]]; }
    else if(P.cards){ const c=document.getElementById(BCARD[st.hl[0]]); if(c){ c.classList.add('active'); c.scrollIntoView({block:'nearest',behavior:'smooth'}); } }
  }
  function clr(){ linkClr(); if(timer){clearInterval(timer);timer=null;} svg.querySelectorAll('.cell-hl,.cell-hl-b').forEach(e=>e.classList.remove('cell-hl','cell-hl-b')); document.querySelectorAll('.eq-hl-f,.eq-hl-b').forEach(e=>e.classList.remove('eq-hl-f','eq-hl-b')); }
  function reset(){
    clr(); cstep=0; playMode=null;
    fbox.innerHTML=`<b style="color:#ffd24a">İleri ▶</b> ile z<sub>h</sub>→h→z<sub>y</sub>→ŷ kurulur; <b style="color:#f0a032">◀ BPTT</b> ile gradyanlar geriye akar.`;
    info.innerHTML='Bir düğüme tıkla → ne yaptığı burada görünür.';
  }
  function apply(st,cls){
    st.hl.forEach(id=>{ const el=svg.querySelector('[id="'+P.pre+id+'"]'); if(el) el.classList.add(cls); });
    fbox.innerHTML=st.f; info.innerHTML=st.i; link(st,cls);
    document.querySelectorAll('.eq-hl-f,.eq-hl-b').forEach(e=>e.classList.remove('eq-hl-f','eq-hl-b'));
    const eqs=(cls==='cell-hl'?FEQ:BEQ)[st.hl[0]];
    if(eqs && document.getElementById('tfzh')){
      eqs.forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.add(cls==='cell-hl'?'eq-hl-f':'eq-hl-b'); });
      const bh=document.getElementById('rnnBigPictureHead'), bb=document.getElementById('rnnBigPictureBody');
      if(bh) bh.classList.remove('closed'); if(bb) bb.classList.remove('closed');
    }
  }
  /* Bütün Resim (tek hücre) ağacı/akışı ile vurgu bağlantısı — adımın ilk düğümüne göre */
  const FEQ={sc_maa:['tfzh'],sc_max:['tfzh'],sc_adda:['tfzh'],sc_g1:['tfh'],sc_mya:['tfzy'],sc_addy:['tfzy'],sc_io_y:['tfyhat','tfL']};
  const BEQ={sc_io_y:['ttyhat','ttzy'],sc_addy:['ttby'],sc_mya:['ttWhy'],sc_g1:['tth','ttzh'],sc_adda:['ttbh'],sc_maa:['ttWhh','tthp'],sc_max:['ttWxh']};
  function ensure(m){ if(playMode!==m){ clr(); cstep=0; playMode=m; } }
  function fStep(){ ensure('fwd'); if(cstep>=fSteps.length) return false; apply(fSteps[cstep],'cell-hl'); cstep++; return true; }
  function bStep(){ ensure('bwd'); if(cstep>=bSteps.length) return false; apply(bSteps[cstep],'cell-hl-b'); cstep++; return true; }
  function auto(fn){ clr(); cstep=0; playMode=null; timer=setInterval(()=>{ if(!fn()){ clearInterval(timer); timer=null; } }, 800); }

  /* Bu tuşların bir kısmı arayüzden kaldırılabiliyor (ör. tek-hücre kutusunda
     yalnız "İleri ▶" ve "↺ Sıfırla" duruyor; geri yayılımı Geri Adım 2'deki
     eğitim döngüsü tuşları yürütüyor). Bu yüzden hepsi opsiyonel bağlanıyor —
     olmayan bir tuş sayfayı çökertmesin. */
  const scOn=(id,fn)=>{ const el=document.getElementById(id); if(el) el.addEventListener('click', fn); };
  scOn(P.step, ()=>{ if(timer){clearInterval(timer);timer=null;} if(playMode==='fwd'&&cstep>=fSteps.length){ reset(); } else { fStep(); } });
  scOn(P.back, ()=>{ if(timer){clearInterval(timer);timer=null;} if(playMode==='bwd'&&cstep>=bSteps.length){ reset(); } else { bStep(); } });
  scOn(P.auto, ()=>auto(fStep));
  scOn(P.backAuto, ()=>auto(bStep));
  scOn(P.rst, reset);

  reset();
}
scInit({svg:'scSvg',fbox:'scFormula',info:'scInfo',step:'scStep',back:'scBack',auto:'scAuto',backAuto:'scBackAuto',rst:'scRst',pre:'',fwdRows:'rc_fwd',cards:true});
scInit({svg:'bsCellSvg',fbox:'bsCellFormula',info:'bsCellInfo',step:'bsCellStep',back:'bsCellBack',auto:'bsCellAuto',backAuto:'bsCellBackAuto',rst:'bsCellRst',pre:'bs_'});

/* ---- Tek Hücre diyagramı sürükle-bırak ile boyutlandırılabilir ---- */
(function(){
  const root=document.documentElement;
  const rsR=document.getElementById('scResizerR');
  if(!rsR) return;
  let w=480;
  try{ const s=parseInt(localStorage.getItem('attn_scw')||'',10); if(s>=220&&s<=900) w=s; }catch(e){}
  root.style.setProperty('--scw', w+'px');
  function bind(handle, sign){
    let drag=false, sx=0, sw=0;
    handle.addEventListener('pointerdown', e=>{ drag=true; sx=e.clientX; sw=w; handle.classList.add('on'); handle.setPointerCapture(e.pointerId); e.preventDefault(); });
    handle.addEventListener('pointermove', e=>{
      if(!drag) return;
      w=Math.max(220, Math.min(900, sw+sign*(e.clientX-sx)));
      root.style.setProperty('--scw', w+'px');
    });
    handle.addEventListener('pointerup', ()=>{
      drag=false; handle.classList.remove('on');
      try{ localStorage.setItem('attn_scw', String(Math.round(w))); }catch(e){}
    });
  }
  bind(rsR, 1);
})();

/* ---- diyagram kartını aşağıdan sürükleyip uzatarak boşluğu kapat ---- */
(function(){
  const root=document.documentElement;
  const panel=document.getElementById('scDiagramPanel'), vres=document.getElementById('scVResizer');
  if(!panel||!vres) return;
  let h=0;
  try{ const s=parseInt(localStorage.getItem('attn_scdiagh')||'',10); if(s>=0&&s<=1600) h=s; }catch(e){}
  if(h>0) root.style.setProperty('--scdiagh', h+'px');
  let drag=false, sy=0, sh=0;
  vres.addEventListener('pointerdown', e=>{ drag=true; sy=e.clientY; sh=h||panel.getBoundingClientRect().height; vres.classList.add('on'); vres.setPointerCapture(e.pointerId); e.preventDefault(); });
  vres.addEventListener('pointermove', e=>{
    if(!drag) return;
    h=Math.max(0, Math.min(1600, sh+(e.clientY-sy)));
    root.style.setProperty('--scdiagh', h+'px');
  });
  vres.addEventListener('pointerup', ()=>{
    drag=false; vres.classList.remove('on');
    try{ localStorage.setItem('attn_scdiagh', String(Math.round(h))); }catch(e){}
  });
})();

/* ---- Kayıp Vadisi sütunu: sürükle-genişlet ----
   trCol1 (maliyet grafiği + kontroller) artık diyagram kutusunun altına
   taşındı, trCol2 (gradyan pusulası + 3B yüzey) ile aynı satırda değil —
   bu yüzden aralarındaki eski trResizer1 kaldırıldı, sadece trCol2'nin
   kendi genişliği (trResizer2) ayarlanabilir kaldı. */
(function(){
  const row=document.getElementById('trRow');
  const r2=document.getElementById('trResizer2');
  if(!row||!r2) return;
  let w2=460;
  try{ const s=parseInt(localStorage.getItem('attn_tr2w')||'',10); if(s>=160&&s<=600) w2=s; }catch(e){}
  row.style.setProperty('--tr2w', w2+'px');
  function bind(handle, getW, setW, storageKey, min, max){
    let drag=false, sx=0, sw=0;
    handle.addEventListener('pointerdown', e=>{ drag=true; sx=e.clientX; sw=getW(); handle.classList.add('on'); handle.setPointerCapture(e.pointerId); e.preventDefault(); });
    handle.addEventListener('pointermove', e=>{
      if(!drag) return;
      const w=Math.max(min, Math.min(max, sw+(e.clientX-sx)));
      setW(w);
    });
    handle.addEventListener('pointerup', ()=>{
      drag=false; handle.classList.remove('on');
      try{ localStorage.setItem(storageKey, String(Math.round(getW()))); }catch(e){}
    });
  }
  bind(r2, ()=>w2, w=>{ w2=w; row.style.setProperty('--tr2w', w2+'px'); }, 'attn_tr2w', 160, 600);
})();

/* ---- Geri Adım kartları ızgarası: sütun genişliğini sürükle-ayarla ----
   --stepsw artık :root'a yazılıyor, #gAdimSection'a değil — .steps grid'i
   (Geri Adım 2-5) artık #gAdimSection'ın DIŞINDA, .sc-right içine taşındı
   (Geri Adım 1 ile aynı sütunda görünsün diye); CSS custom property'ler
   sadece SOYAĞACI boyunca miras alınır, farklı bir dala taşınan .steps
   artık #gAdimSection'ın torunu değil — :root her yerden erişilebilir
   olduğu için bu sorunu ortadan kaldırıyor. */
(function(){
  const root=document.documentElement;
  const handle=document.getElementById('gAdimStepsResizer');
  if(!handle) return;
  let pct=50;
  try{ const s=parseFloat(localStorage.getItem('attn_stepsw')||''); if(s>=25&&s<=75) pct=s; }catch(e){}
  root.style.setProperty('--stepsw', pct+'%');
  let drag=false, sx=0, spct=50, sw=0;
  handle.addEventListener('pointerdown', e=>{
    drag=true; sx=e.clientX; spct=pct; sw=handle.parentElement.getBoundingClientRect().width;
    handle.classList.add('on'); handle.setPointerCapture(e.pointerId); e.preventDefault();
  });
  handle.addEventListener('pointermove', e=>{
    if(!drag||!sw) return;
    pct=Math.max(25, Math.min(75, spct+(e.clientX-sx)/sw*100));
    root.style.setProperty('--stepsw', pct+'%');
  });
  handle.addEventListener('pointerup', ()=>{
    drag=false; handle.classList.remove('on');
    try{ localStorage.setItem('attn_stepsw', String(pct.toFixed(1))); }catch(e){}
  });
})();

/* ---- interaktif tek-hücre RNN geri yayılım oynatıcısı ---- */
(function(){
  const $=id=>document.getElementById(id);
  if(!$('rc_fwd')) return;
  const F=(v,d=4)=>(isFinite(v)?v:0).toFixed(d);
  const sliders=['Wxh','Whh','b','Why','by','alpha'];
  let ruLastNums=null;

  function read(){
    const g=id=>parseFloat($('rc_'+id).value);
    const Wxh=g('Wxh'), Whh=g('Whh'), b=g('b'), Why=g('Why'), by=g('by'), alpha=g('alpha');
    const x=g('x'), hp=g('hp'), y=g('y');
    return { x, hp, y, Wxh, Whh, b, Why, by, alpha };
  }

  /* Genel: eğri + o anki noktada teğet çizen mini-grafik (tüm Geri Adım kartları bunu kullanır) */
  function plotCurveWithTangent(cv, o){
    if(!cv) return;
    const ctx=cv.getContext('2d');
    const W=cv.width, H=cv.height;
    const gx0=32, gx1=W-10, gy0=12, gy1=H-22;
    const lo=o.lo, hi=o.hi, Ymin=o.Ymin, Ymax=o.Ymax;
    const X=v=>gx0+(gx1-gx0)*(v-lo)/(hi-lo);
    const Y=v=>gy1-(gy1-gy0)*(v-Ymin)/(Ymax-Ymin);

    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='#1c2745'; ctx.lineWidth=1;
    for(let i=0;i<=4;i++){ const v=lo+(hi-lo)*i/4; ctx.beginPath(); ctx.moveTo(X(v),gy0); ctx.lineTo(X(v),gy1); ctx.stroke(); }
    ctx.strokeStyle='#556182'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(gx0,Y(Math.max(Ymin,0))); ctx.lineTo(gx1,Y(Math.max(Ymin,0))); ctx.stroke();

    // eğri
    ctx.strokeStyle='#3a7afe'; ctx.lineWidth=2.4;
    ctx.beginPath();
    for(let i=0;i<=100;i++){ const v=lo+(hi-lo)*i/100; const yy=o.curveFn(v); const px=X(v), py=Y(yy); i?ctx.lineTo(px,py):ctx.moveTo(px,py); }
    ctx.stroke();

    // opsiyonel işaret çizgisi (örn. hedef y)
    if(o.markX!=null){
      ctx.strokeStyle='#46c46a'; ctx.setLineDash([3,3]); ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.moveTo(X(o.markX),gy0); ctx.lineTo(X(o.markX),gy1); ctx.stroke(); ctx.setLineDash([]);
      if(o.markLabel){ ctx.fillStyle='#46c46a'; ctx.font='10px Segoe UI'; ctx.fillText(o.markLabel, X(o.markX)-3, gy0+10); }
    }

    // teğet: eğim = o.slope, (curV, curY) noktasından geçer
    const va=o.curV-(hi-lo)*0.22, vb=o.curV+(hi-lo)*0.22;
    const La=o.curY+o.slope*(va-o.curV), Lb=o.curY+o.slope*(vb-o.curV);
    ctx.strokeStyle='#ffd24a'; ctx.lineWidth=1.6; ctx.setLineDash([3,3]);
    ctx.beginPath(); ctx.moveTo(X(va),Y(Math.max(Ymin,Math.min(Ymax,La)))); ctx.lineTo(X(vb),Y(Math.max(Ymin,Math.min(Ymax,Lb)))); ctx.stroke(); ctx.setLineDash([]);

    // nokta
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(X(o.curV),Y(o.curY),5,0,7); ctx.fill();
    ctx.strokeStyle='#3a7afe'; ctx.lineWidth=2; ctx.stroke();

    ctx.font='10.5px Segoe UI';
    if(o.xLabel){ ctx.fillStyle='#95a2c2'; ctx.fillText(o.xLabel, gx1-o.xLabel.length*6-4, gy1-4); }
    if(o.yLabel){ ctx.fillStyle=o.yLabelColor||'#3a7afe'; ctx.fillText(o.yLabel, gx0+2, gy0+10); }
  }

  /* Geri Adım 1 — L(ŷ) eğrisi + teğet (eğim = ∂L/∂ŷ) */
  function drawStep1(y, yhat, L, slope){
    let lo=Math.min(y,yhat)-1.5, hi=Math.max(y,yhat)+1.5;
    if(hi-lo<3){ const mid=(hi+lo)/2; lo=mid-1.5; hi=mid+1.5; }
    const Ymax=Math.max(0.5*(lo-y)*(lo-y), 0.5*(hi-y)*(hi-y), 0.05)*1.15;
    plotCurveWithTangent($('rcStep1Canvas'), {
      lo, hi, curveFn:v=>0.5*(v-y)*(v-y), curV:yhat, curY:L, slope,
      Ymin:0, Ymax, markX:y, markLabel:'y', xLabel:'ŷ →', yLabel:'L(ŷ)'
    });
  }

  /* Geri Adım 2 — L(W_hy) eğrisi + teğet (eğim = ∂L/∂W_hy); h, b_y, y sabit tutulur */
  function drawStep2(p, h, dWhy){
    const cur=p.Why, lo=cur-1.5, hi=cur+1.5;
    const Lof=v=>{ const yh=v*h+p.by; return 0.5*(yh-p.y)*(yh-p.y); };
    const curY=Lof(cur);
    let Ymax=0.05; for(let i=0;i<=20;i++){ Ymax=Math.max(Ymax, Lof(lo+(hi-lo)*i/20)); }
    plotCurveWithTangent($('rcStep2Canvas'), {
      lo, hi, curveFn:Lof, curV:cur, curY, slope:dWhy,
      Ymin:0, Ymax:Ymax*1.15, xLabel:'W_hy →', yLabel:'L(W_hy)'
    });
  }

  /* Geri Adım 3 — h = tanh(z) eğrisi + teğet (eğim = 1−h²) */
  function drawStep3(z, h, slope){
    plotCurveWithTangent($('rcStep3Canvas'), {
      lo:-4, hi:4, curveFn:v=>Math.tanh(v), curV:z, curY:h, slope,
      Ymin:-1.15, Ymax:1.15, xLabel:'z →', yLabel:'h=tanh(z)', yLabelColor:'#46c46a'
    });
  }

  /* Geri Adım 4 — L(W_xh) eğrisi + teğet (eğim = ∂L/∂W_xh); x, h₋₁, diğer ağırlıklar sabit, tanh'tan geçtiği için tam ileri yayılım tekrar hesaplanır */
  function drawStep4(p, dWxh){
    const cur=p.Wxh, lo=cur-1.5, hi=cur+1.5;
    const Lof=v=>{ const zz=v*p.x+p.Whh*p.hp+p.b; const hh=Math.tanh(zz); const yh=p.Why*hh+p.by; return 0.5*(yh-p.y)*(yh-p.y); };
    const curY=Lof(cur);
    let Ymax=0.05; for(let i=0;i<=20;i++){ Ymax=Math.max(Ymax, Lof(lo+(hi-lo)*i/20)); }
    plotCurveWithTangent($('rcStep4Canvas'), {
      lo, hi, curveFn:Lof, curV:cur, curY, slope:dWxh,
      Ymin:0, Ymax:Ymax*1.15, xLabel:'W_xh →', yLabel:'L(W_xh)'
    });
  }

  /* Geri Adım 5 — zaman boyunca geriye giden katkılar (T-3..T), r=Whh(1-h²) ile üstel küçülüp/büyüyor */
  function drawStep5(r, gT){
    const cv=$('rcStep5Canvas'); if(!cv) return;
    const ctx=cv.getContext('2d');
    const W=cv.width, H=cv.height;
    const gx0=32, gx1=W-10, gy0=12, gy1=H-24;
    const vals=[3,2,1,0].map(k=>gT*Math.pow(r,k));
    const labels=['T-3','T-2','T-1','T'];
    const maxAbs=Math.max(...vals.map(Math.abs), 1e-6)*1.2;
    const Y=v=>gy0+(gy1-gy0)*(maxAbs-v)/(2*maxAbs);
    ctx.clearRect(0,0,W,H);
    const zeroY=Y(0);
    ctx.strokeStyle='#556182'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(gx0,zeroY); ctx.lineTo(gx1,zeroY); ctx.stroke();
    const bw=(gx1-gx0)/vals.length;
    vals.forEach((v,i)=>{
      const x=gx0+i*bw+bw*0.22, w=bw*0.56;
      const y1=Y(v), top=Math.min(zeroY,y1), h=Math.max(1,Math.abs(y1-zeroY));
      ctx.fillStyle = i===vals.length-1 ? '#f0a032' : 'rgba(58,122,254,'+(0.4+0.18*i)+')';
      ctx.fillRect(x, top, w, h);
      ctx.fillStyle='#95a2c2'; ctx.font='10px Segoe UI'; ctx.textAlign='center';
      ctx.fillText(labels[i], x+w/2, gy1+13);
    });
    ctx.textAlign='left';
  }

  /* many-to-many Geri Adım 5 — GERÇEK 3 adımın Whh katkısı (g_t·h_{t-1}), yaklaşık değil */
  function drawStep5M2m(vals){
    const cv=$('rcM2Step5Canvas'); if(!cv) return;
    const ctx=cv.getContext('2d');
    const W=cv.width, H=cv.height;
    const gx0=32, gx1=W-10, gy0=12, gy1=H-24;
    const labels=['t=1','t=2','t=3'];
    const maxAbs=Math.max(...vals.map(Math.abs), 1e-6)*1.2;
    const Y=v=>gy0+(gy1-gy0)*(maxAbs-v)/(2*maxAbs);
    ctx.clearRect(0,0,W,H);
    const zeroY=Y(0);
    ctx.strokeStyle='#556182'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(gx0,zeroY); ctx.lineTo(gx1,zeroY); ctx.stroke();
    const bw=(gx1-gx0)/vals.length;
    vals.forEach((v,i)=>{
      const x=gx0+i*bw+bw*0.22, w=bw*0.56;
      const y1=Y(v), top=Math.min(zeroY,y1), h=Math.max(1,Math.abs(y1-zeroY));
      ctx.fillStyle = i===vals.length-1 ? '#f0a032' : 'rgba(58,122,254,'+(0.4+0.18*i)+')';
      ctx.fillRect(x, top, w, h);
      ctx.fillStyle='#95a2c2'; ctx.font='10px Segoe UI'; ctx.textAlign='center';
      ctx.fillText(labels[i], x+w/2, gy1+13);
    });
    ctx.textAlign='left';
  }
  /* many-to-one Geri Adım 5 — GERÇEK 3 adımın Whh katkısı (g_t·h_{t-1}), yaklaşık değil */
  function drawStep5Mo(vals){
    const cv=$('moStep5Canvas'); if(!cv) return;
    const ctx=cv.getContext('2d');
    const W=cv.width, H=cv.height;
    const gx0=32, gx1=W-10, gy0=12, gy1=H-24;
    const labels=['t=1','t=2','t=3'];
    const maxAbs=Math.max(...vals.map(Math.abs), 1e-6)*1.2;
    const Y=v=>gy0+(gy1-gy0)*(maxAbs-v)/(2*maxAbs);
    ctx.clearRect(0,0,W,H);
    const zeroY=Y(0);
    ctx.strokeStyle='#556182'; ctx.lineWidth=1.2;
    ctx.beginPath(); ctx.moveTo(gx0,zeroY); ctx.lineTo(gx1,zeroY); ctx.stroke();
    const bw=(gx1-gx0)/vals.length;
    vals.forEach((v,i)=>{
      const x=gx0+i*bw+bw*0.22, w=bw*0.56;
      const y1=Y(v), top=Math.min(zeroY,y1), h=Math.max(1,Math.abs(y1-zeroY));
      ctx.fillStyle = i===vals.length-1 ? '#f0a032' : 'rgba(58,122,254,'+(0.4+0.18*i)+')';
      ctx.fillRect(x, top, w, h);
      ctx.fillStyle='#95a2c2'; ctx.font='10px Segoe UI'; ctx.textAlign='center';
      ctx.fillText(labels[i], x+w/2, gy1+13);
    });
    ctx.textAlign='left';
  }
  /* ---- Kayıp Vadisi: gradyan pusulası (radar) — gerçek |∂L/∂W| büyüklükleri ---- */
  const radarCv=$('gradRadarCanvas');
  function drawGradRadar(items){
    if(!radarCv) return;
    const ctx=radarCv.getContext('2d');
    const W=radarCv.width, H=radarCv.height;
    const cx=W/2, cy=H/2+4, R=Math.min(W,H)/2-38, n=items.length;
    const maxMag=Math.max(...items.map(g=>Math.abs(g.val)), 0.02);
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='#1c2745'; ctx.lineWidth=1;
    [0.25,0.5,0.75,1].forEach(f=>{
      ctx.beginPath();
      for(let i=0;i<=n;i++){ const a=-Math.PI/2+i*(2*Math.PI/n); const x=cx+Math.cos(a)*R*f, y=cy+Math.sin(a)*R*f; i?ctx.lineTo(x,y):ctx.moveTo(x,y); }
      ctx.stroke();
    });
    ctx.strokeStyle='#334063'; ctx.fillStyle='#95a2c2'; ctx.font='12px Segoe UI'; ctx.textAlign='center';
    items.forEach((g,i)=>{
      const a=-Math.PI/2+i*(2*Math.PI/n);
      const x=cx+Math.cos(a)*R, y=cy+Math.sin(a)*R;
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(x,y); ctx.stroke();
      const lx=cx+Math.cos(a)*(R+18), ly=cy+Math.sin(a)*(R+18);
      ctx.fillText(g.label, lx, ly+4);
    });
    ctx.beginPath();
    items.forEach((g,i)=>{ const a=-Math.PI/2+i*(2*Math.PI/n); const r=(Math.abs(g.val)/maxMag)*R; const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r; i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
    ctx.closePath();
    ctx.fillStyle='rgba(240,160,50,0.28)'; ctx.fill();
    ctx.strokeStyle='#f0a032'; ctx.lineWidth=2; ctx.stroke();
    items.forEach((g,i)=>{ const a=-Math.PI/2+i*(2*Math.PI/n); const r=(Math.abs(g.val)/maxMag)*R; const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x,y,3.5,0,7); ctx.fill(); });
  }

  /* ---- Kayıp Vadisi: gerçek 3B yüzey L(W_xh,W_hy) — three.js ---- */
  let loss3D=null;
  (function initLoss3D(){
    const el=document.getElementById('lossSurface3D');
    if(!el || typeof THREE==='undefined') return;
    const W=el.clientWidth||320, H=el.clientHeight||280;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(42, W/H, 0.1, 100);
    camera.position.set(3.1, 2.5, 3.1);
    camera.lookAt(0, 0.4, 0);
    const renderer=new THREE.WebGLRenderer({antialias:true, alpha:true});
    renderer.setSize(W,H); renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    el.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff,0.6));
    const dl=new THREE.DirectionalLight(0xffffff,0.75); dl.position.set(3,5,2); scene.add(dl);
    const SEG=22;
    const geo=new THREE.PlaneGeometry(4,4,SEG,SEG);
    geo.rotateX(-Math.PI/2);
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*3),3));
    const mat=new THREE.MeshPhongMaterial({vertexColors:true, side:THREE.DoubleSide, shininess:18});
    const mesh=new THREE.Mesh(geo, mat);
    scene.add(mesh);
    const marker=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,16), new THREE.MeshBasicMaterial({color:0xffffff}));
    scene.add(marker);
    loss3D={scene, camera, renderer, geo, marker, el};
    (function animate(){
      requestAnimationFrame(animate);
      if(!loss3D) return;
      loss3D.scene.rotation.y += 0.0025;
      loss3D.renderer.render(loss3D.scene, loss3D.camera);
    })();
  })();
  function updateLoss3D(p){
    if(!loss3D) return;
    const {geo, marker}=loss3D;
    const pos=geo.attributes.position, col=geo.attributes.color;
    const n=pos.count;
    const raw=new Float32Array(n);
    let Lmax=0.02;
    for(let i=0;i<n;i++){
      const wx=pos.getX(i), wy=pos.getZ(i);
      const zPre=wx*p.x + p.Whh*p.hp + p.b;
      const hh=Math.tanh(zPre);
      const yh=wy*hh + p.by;
      const Lv=0.5*(yh-p.y)*(yh-p.y);
      raw[i]=Lv; if(Lv>Lmax) Lmax=Lv;
    }
    const scale=1.8/Lmax;
    for(let i=0;i<n;i++){
      const t=raw[i]/Lmax;
      pos.setY(i, raw[i]*scale);
      const r=(0x3a+(0xf0-0x3a)*t)/255, g=(0x7a+(0xa0-0x7a)*t)/255, b=(0xfe+(0x32-0xfe)*t)/255;
      col.setXYZ(i, r, g, b);
    }
    pos.needsUpdate=true; col.needsUpdate=true;
    geo.computeVertexNormals();
    const curZPre=p.Wxh*p.x + p.Whh*p.hp + p.b;
    const curH=Math.tanh(curZPre);
    const curYhat=p.Why*curH + p.by;
    const curL=0.5*(curYhat-p.y)*(curYhat-p.y);
    marker.position.set(p.Wxh, curL*scale, p.Why);
  }

  function render(){
    const p=read();
    sliders.forEach(s=>{ const v=$('rc_'+s+'_v'); if(v) v.textContent=F(parseFloat($('rc_'+s).value),2); });
    // ileri yayılım
    const z=p.Wxh*p.x + p.Whh*p.hp + p.b;
    const h=Math.tanh(z);
    const yhat=p.Why*h + p.by;
    const L=0.5*(yhat-p.y)*(yhat-p.y);
    // geri yayılım
    const dyhat=yhat-p.y;
    const dWhy=dyhat*h, dby=dyhat;
    const dh=dyhat*p.Why;
    const dz=dh*(1-h*h);
    const dWxh=dz*p.x, dWhh=dz*p.hp, db=dz;

    const EQ=(f,sub,val)=>'<div class="rc-eq">'+f+(sub?' = <span class="sb">'+sub+'</span>':'')+' = <span class="rv">'+val+'</span></div>';

    $('rc_fwd').innerHTML =
      EQ('z<sub>h</sub> = W<sub>xh</sub>·x + W<sub>hh</sub>·h₋₁ + b<sub>h</sub>', '('+F(p.Wxh,2)+')('+F(p.x,2)+') + ('+F(p.Whh,2)+')('+F(p.hp,2)+') + '+F(p.b,2), F(z))
      + EQ('h = tanh(z<sub>h</sub>)', 'tanh('+F(z)+')', F(h))
      + EQ('ŷ = W<sub>hy</sub>·h + b<sub>y</sub>', '('+F(p.Why,2)+')('+F(h)+') + '+F(p.by,2), F(yhat))
      + EQ('L = ½(ŷ − y)²', '½('+F(yhat)+' − '+F(p.y,2)+')²', F(L));

    const setTxt=(id,v)=>{ const el=$(id); if(el) el.textContent=v; };

    /* ---- "5️⃣ Bütün Resim" — tek hücre: ileri yol + ağaç canlı değerleri + pop-up köprüleri ---- */
    if($('tfzh')){
      setTxt('tfx',F(p.x,2)); setTxt('tfhp',F(p.hp,2));
      setTxt('tfzhv',F(z)); setTxt('tfhv',F(h)); setTxt('tfzyv',F(yhat)); setTxt('tfyhatv',F(yhat)); setTxt('tfLv',F(L));
      setTxt('ttLv',F(L)); setTxt('ttyhatv',F(dyhat)); setTxt('ttzyv',F(dyhat));
      setTxt('ttWhyv',F(dWhy)); setTxt('ttbyv',F(dby)); setTxt('tthv',F(dh)); setTxt('ttzhv',F(dz));
      setTxt('ttWxhv',F(dWxh)); setTxt('ttWhhv',F(dWhh)); setTxt('ttbhv',F(db)); setTxt('tthpv',F(dz*p.Whh));
      const tEl=$('ttTotal');
      if(tEl) tEl.innerHTML='✅ <b>Gerçek gradyanlar</b> (tek zaman adımı — toplama yok):<br>'
        +'∂L/∂W<sub>xh</sub> = <b style="color:var(--accent)">'+F(dWxh)+'</b> · ∂L/∂W<sub>hh</sub> = <b style="color:var(--accent)">'+F(dWhh)+'</b> · ∂L/∂b<sub>h</sub> = <b style="color:var(--accent)">'+F(db)+'</b><br>'
        +'∂L/∂W<sub>hy</sub> = <b style="color:var(--accent)">'+F(dWhy)+'</b> · ∂L/∂b<sub>y</sub> = <b style="color:var(--accent)">'+F(dby)+'</b>';
      const zT=(ad,html)=>rnnZ('t_'+ad).forEach(e=>{ e.innerHTML=html; });
      const aT=(bas,satir)=>'<b>'+bas+'</b><div class="xp-hes">'+satir+'</div>';
      const NF='📐 Şu anki sayılarla nasıl hesaplanıyor?', NB='🔗 Peki gradyan buradan nasıl çıkıyor?';
      zT('zh', aT(NF,'z_h = W_xh·x + W_hh·h₋₁ + b_h\n    = ('+F(p.Wxh,2)+')('+F(p.x,2)+') + ('+F(p.Whh,2)+')('+F(p.hp,2)+') + '+F(p.b,2)+'\n    = '+F(p.Wxh*p.x)+' + '+F(p.Whh*p.hp)+' + '+F(p.b,2)+'\n    = '+F(z)));
      zT('tanh', aT(NF,'h = tanh(z_h) = tanh('+F(z)+') = '+F(h)));
      zT('zy', aT(NF,'z_y = W_hy·h + b_y\n    = ('+F(p.Why,2)+')('+F(h)+') + '+F(p.by,2)+'\n    = '+F(p.Why*h)+' + '+F(p.by,2)+'\n    = '+F(yhat)));
      zT('yhat', aT(NF,'ŷ = z_y = '+F(yhat)));
      zT('L', aT(NF,'L = ½(ŷ − y)²\n  = ½('+F(yhat)+' − '+F(p.y,2)+')²\n  = ½('+F(dyhat)+')²\n  = '+F(L)));
      zT('Lyhat', aT(NB,'∂L/∂ŷ = ŷ − y = '+F(yhat)+' − '+F(p.y,2)+' = '+F(dyhat)));
      zT('yhatzy', aT(NB,'∂L/∂z_y = ∂L/∂ŷ × 1 = '+F(dyhat)+'\nBu sinyal şimdi z_y\'den dallanacak.'));
      zT('zyWhy', aT(NB,'dW_hy = ∂L/∂z_y × h = '+F(dyhat)+' × '+F(h)+' = '+F(dWhy)+'\nTek zaman adımı: bu yaprak doğrudan gerçek gradyan.'));
      zT('zyby', aT(NB,'db_y = ∂L/∂z_y × 1 = '+F(dby)));
      zT('zyh', aT(NB,'∂L/∂h = ∂L/∂z_y × W_hy = '+F(dyhat)+' × '+F(p.Why,2)+' = '+F(dh)));
      zT('hzh', aT(NB,'∂L/∂z_h = ∂L/∂h × (1−h²) = '+F(dh)+' × (1−'+F(h*h)+') = '+F(dz)+'\nBu sinyal şimdi dallanıyor: üç gizli ağırlığa ve h₋₁\'e.'));
      zT('zhWxh', aT(NB,'dW_xh = ∂L/∂z_h × x = '+F(dz)+' × '+F(p.x,2)+' = '+F(dWxh)));
      zT('zhWhh', aT(NB,'dW_hh = ∂L/∂z_h × h₋₁ = '+F(dz)+' × '+F(p.hp,2)+' = '+F(dWhh)));
      zT('zhbh', aT(NB,'db_h = ∂L/∂z_h × 1 = '+F(db)));
      zT('zhhp', aT(NB,'∂L/∂h₋₁ = ∂L/∂z_h × W_hh = '+F(dz)+' × '+F(p.Whh,2)+' = '+F(dz*p.Whh)+'\nTek hücrede burada biter; zincirde bu sinyal önceki adıma akar (BPTT).'));
    }

    /* ---- "5️⃣ Bütün Resim" — one-to-many ve many-to-many (Tx≠Ty): aynı genel hesap, adım başına girdi/çıktı var-yok ---- */

    /* ================= XOR tarzı geri-yayılım köprüsü — TÜM RNN türleri için ortak =================
       Her geri-yayılım pop-up'ının sonunda: (📍) L'den bu halkaya kadar adım adım hangi sayılar
       üretildi + (🔗) bu halkanın yerel türevi × bir önceki halkadaki gradyan = bu halkanın gradyanı
       (yaprakta: adımların toplamı). cfg: {T,inp[],out[],single,K(name,t)->data-zincir anahtarı|null}
       st: {X,Y,H,Z,ZY,DY,LL,OWN,BP,HT,ZH,WXH,WHH,BH,WHY,BY} (1-indeksli diziler, H[0]=başlangıç hafıza) */
    /* Pop-up AÇIKKEN kaydırıcı sürüklenirse render() her input'ta çalışır; açık pop-up klonunu her seferinde yeniden
       yazıp typeset etmek MathJax kuyruğunu şişirir ve ham LaTeX görünür. Çözüm: klon, kullanıcı ~150ms durunca TEK SEFER
       güncellenir (o ana kadar eski, düzgün render edilmiş içerik görünür kalır). */
    const popPending=new Map(); let popTimer=null;
    function popQueue(el,html){
      popPending.set(el,html); clearTimeout(popTimer);
      popTimer=setTimeout(()=>{
        const els=[]; popPending.forEach((h,e)=>{ if(e.isConnected){ e.innerHTML=h; els.push(e); } }); popPending.clear();
        if(els.length && window.MathJax && MathJax.typesetPromise){ try{ MathJax.typesetClear&&MathJax.typesetClear(els); }catch(_){} MathJax.typesetPromise(els).catch(()=>{}); }
      },150);
    }
    function rnnState(cfg){
      const T=cfg.T, inp=cfg.inp, out=cfg.out;
      const X=[],Y=[],H=[cfg.H0||0],Z=[],ZY=[],DY=[],LL=[];
      for(let t=1;t<=T;t++){
        X[t]=inp[t-1]?cfg.X(t):0;
        Z[t]=p.Wxh*X[t]+p.Whh*H[t-1]+p.b; H[t]=Math.tanh(Z[t]);
        if(out[t-1]){ Y[t]=cfg.Y(t); ZY[t]=p.Why*H[t]+p.by; DY[t]=ZY[t]-Y[t]; LL[t]=0.5*DY[t]*DY[t]; }
      }
      const OWN=[],BP=[],HT=[],ZH=[],WXH=[],WHH=[],BH=[],WHY=[],BY=[];
      for(let t=T;t>=1;t--){
        OWN[t]=out[t-1]?DY[t]*p.Why:0; BP[t]=t<T?ZH[t+1]*p.Whh:0; HT[t]=OWN[t]+BP[t]; ZH[t]=HT[t]*(1-H[t]*H[t]);
        WXH[t]=inp[t-1]?ZH[t]*X[t]:0; WHH[t]=ZH[t]*H[t-1]; BH[t]=ZH[t];
        WHY[t]=out[t-1]?DY[t]*H[t]:0; BY[t]=out[t-1]?DY[t]:0;
      }
      return {X,Y,H,Z,ZY,DY,LL,OWN,BP,HT,ZH,WXH,WHH,BH,WHY,BY};
    }
    function rnnBridges(cfg, st){
      /* MathJax'li sürüm: her satır gerçek LaTeX (aligned), pop-up açılınca otomatik typeset edilir */
      const T=cfg.T, inp=cfg.inp, out=cfg.out, K=cfg.K, single=!!cfg.single;
      const {X,Y,H,ZY,DY,OWN,BP,HT,ZH,WXH,WHH,BH,WHY,BY}=st;
      const f=(v,d)=>F(v,d===undefined?4:d);
      const pn=(v,d)=>v<0?'('+f(v,d)+')':f(v,d);
      const R=String.raw;
      const sb=t=>single?'':'_{'+t+'}';          // alt indis
      const sp=t=>single?'':'^{('+t+')}';        // üst indis
      const H_=t=>R`h${sb(t)}`, ZH_=t=>R`z_h${sp(t)}`, ZY_=t=>R`z_y${sp(t)}`, YH_=t=>R`\hat y${sb(t)}`, Y_=t=>R`y${sb(t)}`;
      const HP_=t=>t===1?(single?R`h_{-1}`:R`h_{0}`):R`h_{${t-1}}`;
      const dl=t=>R`\delta${sb(t)}`;
      const frac=(num,den)=>R`\tfrac{\partial ${num}}{\partial ${den}}`;
      const dLd=x=>R`\tfrac{\partial L}{\partial ${x}}`;
      /* yol satırları: [sol taraf, sembolik, sayılarla, sonuç] */
      const rL1=t=>[dLd(YH_(t)), R`${YH_(t)}-${Y_(t)}`, R`${f(ZY[t])}-${pn(Y[t],2)}`, f(DY[t])];
      const rL2=t=>[dLd(ZY_(t)), R`${dLd(YH_(t))}\cdot 1`, R`${pn(DY[t])}\cdot 1`, f(DY[t])];
      const rOwn=t=>[R`${dLd(H_(t))}\Big|_{\text{kendi}}`, R`${dLd(ZY_(t))}\cdot W_{hy}`, R`${pn(DY[t])}\cdot ${pn(p.Why,2)}`, f(OWN[t])];
      const rBp=t=>[R`${dLd(H_(t))}\Big|_{\text{BPTT}}`, R`${dl(t+1)}\cdot W_{hh}`, R`${pn(ZH[t+1])}\cdot ${pn(p.Whh,2)}`, f(BP[t])];
      const rSum=t=>(out[t-1]&&t<T)?[dLd(H_(t)), R`\text{kendi}+\text{BPTT}`, R`${pn(OWN[t])}+${pn(BP[t])}`, f(HT[t])]
                    :[dLd(H_(t)), out[t-1]?R`\text{sadece kendi çıktısı}`:R`\text{sadece BPTT (kendi çıktısı yok)}`, R`${f(HT[t])}`, f(HT[t])];
      const rDelta=t=>[dl(t), R`${dLd(H_(t))}\,(1-${H_(t)}^2)`, R`${pn(HT[t])}\,(1-${f(H[t]*H[t])})`, f(ZH[t])];
      const row=r=>R`${r[0]} &= ${r[1]} = ${r[2]} = \mathbf{${r[3]}}`;
      const eqn=rows=>'<div class="eq rb-eq" style="text-align:left">\\( \\begin{aligned}'+rows.join(R` \\[4pt] `)+'\\end{aligned} \\)</div>';
      function pathH(t){
        let r=[];
        if(out[t-1]) r=r.concat([rL1(t),rL2(t),rOwn(t)]);
        if(t<T) r=r.concat(pathDelta(t+1),[rBp(t)]);
        if(out[t-1]&&t<T) r.push(rSum(t));
        return r;
      }
      function pathDelta(t){ return pathH(t).concat([rDelta(t)]); }
      const box=(path,localRows,title)=>(path.length?'<b>📍 L\'den bu halkaya kadar, adım adım:</b>'+eqn(path.map(row)):'')
        +'<b>🔗 '+(title||'Peki bu halkada ne oluyor?')+'</b>'+localRows;
      /* 🗣️ Canlı sözel anlatım: her halkanın "çarpım/toplam" sonucunu o anki sayılarla cümleye döker */
      const hS=t=>single?'h':'h<sub>'+t+'</sub>', hP=t=>single?'h<sub>−1</sub>':'h<sub>'+(t-1)+'</sub>';
      const Zt=t=>p.Wxh*X[t]+p.Whh*H[t-1]+p.b;
      const sgn=(g,w)=>g<0?'Gradyan <b>eksi</b> → '+w+' biraz büyütülürse kayıp azalır; güncelleme '+w+'\'ı <b>büyütür</b>.'
        :(g>0?'Gradyan <b>artı</b> → '+w+' büyütülürse kayıp artar; güncelleme '+w+'\'ı <b>küçültür</b>.':'Gradyan 0 → bu adım '+w+'\'ı hiç oynatmaz.');
      const shared=(n)=>(!single&&n>1)?' <i>(Bu yalnızca t=%t adımının katkısı; aynı ağırlığın diğer adımlardaki katkılarıyla toplanır.)</i>':'';
      const nIn=inp.filter(Boolean).length, nOut=out.filter(Boolean).length;
      function vs(name,t){
        const sl=1-H[t]*H[t];
        switch(name){
          case 'Lyhat': return 'Tahmin ('+f(ZY[t])+'), gerçek cevaptan ('+f(Y[t],2)+') '+(DY[t]>0?'büyük':'küçük')+'; fark ŷ−y = <b>'+f(DY[t])+'</b>. Geri yayılımın başlangıç sinyali bu: '+(DY[t]>0?'tahmini küçültmemiz':'tahmini büyütmemiz')+' gerekiyor.';
          case 'yhatzy': return 'Çıktı aktivasyonu özdeşlik (ŷ = z<sub>y</sub>) olduğu için sinyal z<sub>y</sub>\'ye aynen geçiyor: '+pn(DY[t])+' × 1 = <b>'+f(DY[t])+'</b>. Bu halkada ne büyüdü ne küçüldü.';
          case 'zyWhy': return 'z<sub>y</sub>\'ye gelen sinyal '+pn(DY[t])+'; W<sub>hy</sub>\'nin z<sub>y</sub>\'ye etkisi h = '+f(H[t])+' kadar. Çarpınca W<sub>hy</sub> gradyanı <b>'+f(WHY[t])+'</b>. '+sgn(WHY[t],'W<sub>hy</sub>')+shared(nOut).replace('%t',t);
          case 'zyby': return 'b<sub>y</sub> çıktıya doğrudan eklenir (etkisi 1), gradyanı z<sub>y</sub>\'ye gelen sinyalin kendisi: <b>'+f(BY[t])+'</b>. '+sgn(BY[t],'b<sub>y</sub>')+shared(nOut).replace('%t',t);
          case 'zyh': return 'z<sub>y</sub>\'ye gelen sinyal '+pn(DY[t])+'; '+hS(t)+'\'nin çıktıya etkisi W<sub>hy</sub> = '+f(p.Why,2)+'. Çarpım <b>'+f(OWN[t])+'</b> → hafızaya kendi çıktısından ulaşan hata.';
          case 'hsum':
            if(out[t-1]&&t<T) return hS(t)+' iki yoldan sinyal alıyor: kendi çıktısından <b>'+f(OWN[t])+'</b> ve gelecekten (BPTT) <b>'+f(BP[t])+'</b>. İkisi toplanır: <b>'+f(HT[t])+'</b>.';
            if(out[t-1]) return 'Son adım: gelecek yok, sinyal yalnızca kendi çıktısından geliyor: <b>'+f(OWN[t])+'</b>.';
            return 'Bu adımın kendi çıktısı yok; sinyal yalnızca gelecekten (BPTT) geliyor: <b>'+f(BP[t])+'</b>.';
          case 'hzh': return hS(t)+'\'ye ulaşan sinyal '+pn(HT[t])+'; tanh\'ın eğimi 1−h² = 1−'+f(H[t]*H[t])+' = '+f(sl)+' ile çarpılıyor → <b>'+f(ZH[t])+'</b>. Yani sinyalin yaklaşık <b>%'+Math.round(sl*100)+'</b>\'i geçiyor, kalanı tanh\'ta kayboluyor.'+(sl<0.2?' (h doymuş: sinyal neredeyse ölüyor.)':'')
            +'<br><b>Bu eğim nereden?</b> tanh eğrisinde şu an z<sub>h</sub> = <b>'+f(Zt(t))+'</b> noktasındasın; oradaki tanjantın eğimi '+f(sl)+'. Aktivasyon Fonksiyonları sayfasında Tanh\'ı seçip z\'yi '+f(Zt(t),2)+' civarına getirirsen sarı tanjantın eğimi aynı çıkar. Anlamı: z<sub>h</sub> çok az değişirse h onun '+f(sl)+' katı kadar değişir — hata sinyali ters yönde aynı oranla ölçeklenir. z=0\'da eğim 1 (en dik), uçlarda 0 (düz).';
          case 'zhWxh': return 'z<sub>h</sub>\'ye gelen sinyal '+pn(ZH[t])+'; W<sub>xh</sub> z<sub>h</sub>\'ye girdi x = '+f(X[t],2)+' kadar etki ediyor → gradyan '+pn(ZH[t])+' × '+pn(X[t],2)+' = <b>'+f(WXH[t])+'</b>. '+sgn(WXH[t],'W<sub>xh</sub>')+shared(nIn).replace('%t',t);
          case 'zhWhh': return 'z<sub>h</sub>\'ye gelen sinyal '+pn(ZH[t])+'; W<sub>hh</sub> z<sub>h</sub>\'ye önceki hafıza '+hP(t)+' = '+f(H[t-1],2)+' kadar etki ediyor → gradyan '+pn(ZH[t])+' × '+pn(H[t-1],2)+' = <b>'+f(WHH[t])+'</b>. '+((t===1&&!H[0])?'Önceki hafıza boş (h<sub>0</sub>=0) olduğu için bu adımdan W<sub>hh</sub>\'ye gradyan gelmez.':sgn(WHH[t],'W<sub>hh</sub>'))+shared(T).replace('%t',t);
          case 'zhbh': return 'b<sub>h</sub> z<sub>h</sub>\'ye doğrudan eklenir (etkisi 1), gradyanı gelen sinyalin kendisi: <b>'+f(BH[t])+'</b>. '+sgn(BH[t],'b<sub>h</sub>')+shared(T).replace('%t',t);
          case 'zhh':
            if(single) return 'Tek hücrede '+hP(1)+' dışarıdan verilen bir girdi: z<sub>h</sub> sinyali '+pn(ZH[1])+' × W<sub>hh</sub> '+f(p.Whh,2)+' = <b>'+f(ZH[1]*p.Whh)+'</b>. Zincirde bu sinyal bir önceki adıma akardı.';
            return 'z<sub>h</sub>\'ye gelen sinyal '+pn(ZH[t])+', W<sub>hh</sub> = '+f(p.Whh,2)+' ile çarpılıp bir önceki adımın '+hP(t)+'\'ine geçiyor → <b>'+f(BP[t-1])+'</b>. W<sub>hh</sub>·(1−h²) 1\'den küçükse sinyal her sıçramada küçülür (vanishing), büyükse büyür (exploding).';
        }
        return '';
      }
      /* ileri yol (📐) sözel cümleleri */
      function vf(name,t){
        const z=Zt(t), ll=out[t-1]?0.5*DY[t]*DY[t]:0;
        switch(name){
          case 'zh': { const parts=[]; if(inp[t-1]) parts.push('girdi katkısı W<sub>xh</sub>·x = '+f(p.Wxh*X[t])); parts.push('hafıza katkısı W<sub>hh</sub>·'+hP(t)+' = '+f(p.Whh*H[t-1])); parts.push('sapma '+f(p.b,2));
            return 'z<sub>h</sub> = '+parts.join(' + ')+' = <b>'+f(z)+'</b>. Hücre "şimdi ne görüyorum" ve "önceden ne hatırlıyorum" cevaplarını sapmayla topladı.'; }
          case 'tanh': return 'z<sub>h</sub> = '+f(z)+' tanh\'ten geçip −1 ile 1 arasına sıkıştı: '+hS(t)+' = <b>'+f(H[t])+'</b>.'+(Math.abs(H[t])>0.9?' h ±1\'e yakın (doymuş) — tanh\'ın eğimi küçük, geri sinyal burada zayıflar.':'');
          case 'zy': return 'Hafıza '+hS(t)+' = '+f(H[t])+', W<sub>hy</sub> = '+f(p.Why,2)+': çıktı katkısı '+f(p.Why*H[t])+' + b<sub>y</sub> ('+f(p.by,2)+') = <b>'+f(ZY[t])+'</b>.';
          case 'yhat': return 'Modelin tahmini ŷ = <b>'+f(ZY[t])+'</b>; gerçek cevap y = '+f(Y[t],2)+' → fark '+f(DY[t])+'.';
          case 'L': return 'Tahmin hatası ŷ−y = '+f(DY[t])+'; karesinin yarısı L = <b>'+f(ll)+'</b>. L ne kadar küçükse tahmin o kadar iyi.';
          case 'Ltot': { const ls=[]; for(let u=1;u<=T;u++) if(out[u-1]) ls.push(0.5*DY[u]*DY[u]); return 'Çıktılı adımların kayıpları toplanıyor: '+ls.map(v=>f(v)).join(' + ')+' = <b>'+f(ls.reduce((a,b)=>a+b,0))+'</b>.'; }
        }
        return '';
      }
      /* sözel cümle, kaynağın "🗣️ Sözel anlatım" sekmesindeki canlı yuvaya yazılır (lesson-rnn-soz.js yuvayı kurar);
         sekme kapalı/açık durumu dış kabukta durduğu için canlı güncelleme onu sıfırlamaz */
      const vsSet=(k,v)=>{ if(!k||!v) return; const h='<div class="xp-vs"><b>Şu anki sayılarla:</b> '+v+'</div>';
        rnnV(k).forEach(e=>{ if(e.closest('#xtPop')) popQueue(e,h); else e.innerHTML=h; }); };
      const put=(name,t,html)=>{ const k=K(name,t); if(!k) return; vsSet(k,vs(name,t)); rnnZ(k).forEach(e=>{
        if(e.closest('#xtPop')) popQueue(e,html); else e.innerHTML=html;
      }); };
      const appF=(name,t)=>{ if(!cfg.KF) return; vsSet(cfg.KF(name,t),vf(name,t)); };
      function sumBlock(ad,a,filter,cur){
        const ts=[]; for(let t=1;t<=T;t++) if(filter(t)) ts.push(t);
        if(ts.length<=1) return '<div class="xp-sat">Bu ağırlık <b>sadece bir adımda</b> kullanıldı → bu yaprak doğrudan <b>gerçek gradyan</b> = '+f(a[cur])+'</div>';
        const tot=ts.reduce((q,t)=>q+a[t],0);
        return '<div class="xp-sat">Aynı ağırlık <b>'+ts.length+' adımda</b> kullanıldı → katkıların hepsi <b>TOPLANIR</b>:</div>'
          +eqn([R`${ad} &= ${ts.map(t=>R`\underbrace{${pn(a[t])}}_{t=${t}${t===cur?R`\ \leftarrow\ \text{bu adım}`:''}}`).join('+')} \\ &= \mathbf{${f(tot)}}`]);
      }
      const anyIn=t=>inp[t-1], anyOut=t=>out[t-1], all=t=>true;
      const loc3=(lhsTex,locTex,locNum,prevTex,prevVal,resVal,resTex)=>eqn([
        R`${lhsTex} &= ${locTex} = ${f(locNum,locNum===1||locNum===0?0:4)}`,
        R`\text{önceki halka: } ${prevTex} &= ${f(prevVal)}`,
        R`\text{çarpım: } ${pn(prevVal)}\times ${pn(locNum,locNum===1||locNum===0?0:4)} &= \mathbf{${f(resVal)}} = ${resTex}`
      ]);
      for(let t=1;t<=T;t++){
        const d=ZH[t];
        if(out[t-1]){
          put('Lyhat',t,box([],eqn([row(rL1(t))])+'<div class="xp-sat">Geri yayılımın <b>başlangıç noktası</b> — önceki halka yok, sinyal buradan doğuyor.</div>'));
          put('yhatzy',t,box([rL1(t)],loc3(frac(YH_(t),ZY_(t)),R`1`,1,dLd(YH_(t)),DY[t],DY[t],dLd(ZY_(t)))));
          put('zyWhy',t,box([rL1(t),rL2(t)],loc3(frac(ZY_(t),'W_{hy}'),H_(t),H[t],dLd(ZY_(t)),DY[t],WHY[t],R`dW_{hy}${single?'':R`\big|_{t=${t}}`}`)+sumBlock('dW_{hy}',WHY,anyOut,t)));
          put('zyby',t,box([rL1(t),rL2(t)],loc3(frac(ZY_(t),'b_y'),R`1`,1,dLd(ZY_(t)),DY[t],BY[t],R`db_y${single?'':R`\big|_{t=${t}}`}`)+sumBlock('db_y',BY,anyOut,t)));
          put('zyh',t,box([rL1(t),rL2(t)],loc3(frac(ZY_(t),H_(t)),'W_{hy}',p.Why,dLd(ZY_(t)),DY[t],OWN[t],R`${dLd(H_(t))}\Big|_{\text{kendi}}`)+(t<T?'<div class="xp-sat">Bu, '+'h'+(single?'':t)+'\'nin toplam sinyalinin sadece bir parçası — diğer parçası gelecekten (BPTT) gelir, ana zincirdeki h kutusunda ikisi toplanır.</div>':'')));
        }
        { const two=out[t-1]&&t<T; const pth=pathH(t); const last=two?pth.pop():rSum(t);
          put('hsum',t,box(pth,eqn([row(last)])+'<div class="xp-sat">Bu toplam, bu adımın tanh\'ına giren sinyal.</div>','Bu kutuda sinyaller nasıl birleşiyor?')); }
        put('hzh',t,box(pathH(t),loc3(frac(H_(t),ZH_(t)),R`1-${H_(t)}^2`,1-H[t]*H[t],dLd(H_(t)),HT[t],d,dl(t))+'<div class="xp-sat">Artık bu adımın üç ağırlığına'+(t>1||single?' ve bir önceki hafızaya':'')+' inebiliriz.</div>'));
        const pd=pathDelta(t);
        if(inp[t-1]) put('zhWxh',t,box(pd,loc3(frac(ZH_(t),'W_{xh}'),R`x${sb(t)}`,X[t],dl(t),d,WXH[t],R`dW_{xh}${single?'':R`\big|_{t=${t}}`}`)+sumBlock('dW_{xh}',WXH,anyIn,t)));
        put('zhWhh',t,box(pd,loc3(frac(ZH_(t),'W_{hh}'),HP_(t),H[t-1],dl(t),d,WHH[t],R`dW_{hh}${single?'':R`\big|_{t=${t}}`}`)+(t===1&&!H[0]?'<div class="xp-sat">Başlangıç hafızası 0 olduğu için bu katkı 0 (unutma değil, sadece "önceki hafıza yok").</div>':'')+sumBlock('dW_{hh}',WHH,all,t)));
        put('zhbh',t,box(pd,loc3(frac(ZH_(t),'b_h'),R`1`,1,dl(t),d,BH[t],R`db_h${single?'':R`\big|_{t=${t}}`}`)+sumBlock('db_h',BH,all,t)));
        if(t>1) put('zhh',t,box(pd,loc3(frac(ZH_(t),H_(t-1)),'W_{hh}',p.Whh,dl(t),d,BP[t-1],R`${dLd(H_(t-1))}\Big|_{\text{BPTT}}`)+'<div class="xp-sat">Sinyal bir adım <b>GERİYE</b>, t='+(t-1)+'\'e sıçradı'+(out[t-2]?' ve orada h'+(single?'':(t-1))+'\'in kendi çıktısından gelenle toplanacak.':' — orada ekleneceği başka kaynak yok.')+'</div>','Zamanda geri sıçrama — sayılarla'));
        else if(single) put('zhh',1,box(pd,loc3(frac(ZH_(1),R`h_{-1}`),'W_{hh}',p.Whh,dl(1),d,d*p.Whh,dLd(R`h_{-1}`))+'<div class="xp-sat">Tek hücrede burada biter; hücre bir zincirin parçasıysa bu sinyal ÖNCEKİ adıma akar (BPTT).</div>'));
      }
      /* ileri yol sözel cümleleri (📐 köprülerinin altına) */
      for(let t=1;t<=T;t++){ appF('zh',t); appF('tanh',t); if(out[t-1]){ appF('zy',t); appF('yhat',t); appF('L',t); } }
      if(nOut>1) appF('Ltot','');
    }
    function seqFill(cfg){
      const pf=cfg.pf, T=cfg.T, inp=cfg.inp, out=cfg.out, SB='₀₁₂₃₄₅';
      if(!$(pf+'fzh1')) return;
      const X=[],Y=[],H=[0],Z=[],ZY=[],LL=[],DY=[];
      for(let t=1;t<=T;t++){
        X[t]=inp[t-1]?parseFloat($(pf+'_x'+t).value)||0:0;
        Z[t]=p.Wxh*X[t]+p.Whh*H[t-1]+p.b; H[t]=Math.tanh(Z[t]);
        if(out[t-1]){ Y[t]=parseFloat($(pf+'_y'+t).value)||0; ZY[t]=p.Why*H[t]+p.by; DY[t]=ZY[t]-Y[t]; LL[t]=0.5*DY[t]*DY[t]; }
      }
      const outs=[]; for(let t=1;t<=T;t++) if(out[t-1]) outs.push(t);
      const Ltot=outs.reduce((q,t)=>q+LL[t],0);
      const OWN=[],BP=[],HT=[],ZH=[],WXH=[],WHH=[],BH=[],WHY=[],BY=[];
      for(let t=T;t>=1;t--){
        OWN[t]=out[t-1]?DY[t]*p.Why:0; BP[t]=t<T?ZH[t+1]*p.Whh:0; HT[t]=OWN[t]+BP[t]; ZH[t]=HT[t]*(1-H[t]*H[t]);
        WXH[t]=inp[t-1]?ZH[t]*X[t]:0; WHH[t]=ZH[t]*H[t-1]; BH[t]=ZH[t];
        WHY[t]=out[t-1]?DY[t]*H[t]:0; BY[t]=out[t-1]?DY[t]:0;
      }
      const sum=a=>{let q=0;for(let t=1;t<=T;t++)q+=(a[t]||0);return q;};
      for(let t=1;t<=T;t++){
        setTxt(pf+'fh'+t+'v',F(H[t])); setTxt(pf+'fzh'+t+'v',F(Z[t])); if(t>1) setTxt(pf+'fhi'+t,F(H[t-1])); else setTxt(pf+'fh0',F(0,2));
        if(inp[t-1]) setTxt(pf+'fx'+t,F(X[t],2));
        setTxt(pf+'th'+t+'v',F(HT[t])); setTxt(pf+'tzh'+t+'v',F(ZH[t]));
        if(inp[t-1]) setTxt(pf+'tWxh'+t+'v',F(WXH[t]));
        setTxt(pf+'tWhh'+t+'v',F(WHH[t])); setTxt(pf+'tbh'+t+'v',F(BH[t]));
        if(out[t-1]){
          setTxt(pf+'fzy'+t+'v',F(ZY[t])); setTxt(pf+'fyhat'+t+'v',F(ZY[t])); setTxt(pf+'fL'+t+'v',F(LL[t])); setTxt(pf+'fL'+t+'b',F(LL[t]));
          setTxt(pf+'tyhat'+t+'v',F(DY[t])); setTxt(pf+'tzy'+t+'v',F(DY[t])); setTxt(pf+'tWhy'+t+'v',F(WHY[t])); setTxt(pf+'tby'+t+'v',F(BY[t]));
          if(t<T) setTxt(pf+'tlink'+t+'v',F(OWN[t]));
        }
        if(t<T) setTxt(pf+'tR'+(t+1)+t,F(p.Whh*(1-H[t]*H[t])));
      }
      setTxt(pf+'fLv',F(Ltot)); setTxt(pf+'tLv',F(Ltot));
      const tEl=$(pf+'tTotal');
      const line=(ad,a,filter)=>{ const ts=[]; for(let t=1;t<=T;t++) if(filter(t)) ts.push(F(a[t])); return '∂L/∂'+ad+' = '+ts.join(' + ')+' = <b style="color:var(--accent)">'+F(sum(a))+'</b>'; };
      if(tEl) tEl.innerHTML='✅ <b>Gerçek gradyanlar</b> (her ağırlığın adımlardaki katkılarının toplamı):<br>'
        +line('W<sub>xh</sub>',WXH,t=>inp[t-1])+'<br>'+line('W<sub>hh</sub>',WHH,t=>true)+'<br>'+line('b<sub>h</sub>',BH,t=>true)+'<br>'+line('W<sub>hy</sub>',WHY,t=>out[t-1])+'<br>'+line('b<sub>y</sub>',BY,t=>out[t-1]);
      const zM=(ad,html)=>rnnZ(pf+'_'+ad).forEach(e=>{ e.innerHTML=html; });
      const araM=(bas,satir)=>'<b>'+bas+'</b><div class="xp-hes">'+satir+'</div>';
      const NF='📐 Şu anki sayılarla nasıl hesaplanıyor?', NB='🔗 Peki gradyan buradan nasıl çıkıyor?';
      function uc(gradAd,a,t0,filter){
        const ts=[]; for(let t=1;t<=T;t++) if(filter(t)) ts.push(t);
        const rows=ts.map(t=>'  t='+t+': '+F(a[t])+(t===t0?'  ← bu adım':'')).join('\n');
        return '<b>'+NB+'</b> Bu, '+gradAd+'\'nin SADECE bu zaman adımındaki katkısı'+(ts.length>1?' — aynı ağırlık '+ts.length+' adımda kullanıldığı için hepsini TOPLAMAK gerekiyor:':' — bu ağırlık sadece bir adımda kullanıldığı için tek yaprak = gerçek gradyan:')
          +'<div class="xp-hes">'+gradAd+' = Σₜ (bu adımın katkısı)\n'+rows+'\n  toplam: '+ts.map(t=>(a[t]>=0?'+':'')+F(a[t])).join(' ')+' = <b>'+F(sum(a))+'</b> = '+gradAd+'</div>';
      }
      const anyOut=t=>out[t-1], anyIn=t=>inp[t-1], all=t=>true;
      for(let t=1;t<=T;t++){
        const sb=SB[t], ph='h'+SB[t-1];
        zM('zh'+t, araM(NF,'z_h⁽'+t+'⁾ = '+(inp[t-1]?'W_xh·x'+sb+' + ':'')+'W_hh·'+ph+' + b_h\n      = '+(inp[t-1]?'('+F(p.Wxh,2)+')('+F(X[t],2)+') + ':'')+'('+F(p.Whh,2)+')('+F(H[t-1],2)+') + '+F(p.b,2)+'\n      = '+(inp[t-1]?F(p.Wxh*X[t])+' + ':'')+F(p.Whh*H[t-1])+' + '+F(p.b,2)+'\n      = '+F(Z[t])+(inp[t-1]?'':'\n(bu adımda girdi yok)')));
        zM('tanh'+t, araM(NF,'h'+sb+' = tanh(z_h⁽'+t+'⁾) = tanh('+F(Z[t])+') = '+F(H[t])));
        zM('hzh'+t, araM(NB,'∂L/∂z_h⁽'+t+'⁾ = ∂L/∂h'+sb+' × (1−h'+sb+'²) = '+F(HT[t])+' × (1−'+F(H[t]*H[t])+') = '+F(ZH[t])+'\nBu sinyal şimdi dallanıyor: bu adımın gizli ağırlık katkıları'+(t>1?' + BPTT ile t='+(t-1)+'\'e.':'.')));
        if(inp[t-1]) zM('zhWxh'+t, uc('dW_xh',WXH,t,anyIn));
        zM('zhWhh'+t, uc('dW_hh',WHH,t,all)+(t===1?'<div style="color:var(--muted); font-size:10.5px; margin-top:4px">t=1\'in katkısı h₀=0 olduğu için her zaman 0.</div>':''));
        zM('zhbh'+t, uc('db_h',BH,t,all));
        if(t>1) zM('zhh'+t, araM(NB,'BPTT katkısı = ∂L/∂z_h⁽'+t+'⁾ × W_hh = '+F(ZH[t])+' × '+F(p.Whh,2)+' = '+F(BP[t-1])+'\nBu, h'+SB[t-1]+'\'e gelecekten ulaşan sinyal.'));
        if(out[t-1]){
          zM('zy'+t, araM(NF,'z_y⁽'+t+'⁾ = W_hy·h'+sb+' + b_y\n      = ('+F(p.Why,2)+')('+F(H[t])+') + '+F(p.by,2)+'\n      = '+F(p.Why*H[t])+' + '+F(p.by,2)+'\n      = '+F(ZY[t])));
          zM('yhat'+t, araM(NF,'ŷ'+sb+' = z_y⁽'+t+'⁾ = '+F(ZY[t])));
          zM('L'+t, araM(NF,'L'+sb+' = ½(ŷ'+sb+' − y'+sb+')²\n   = ½('+F(ZY[t])+' − '+F(Y[t],2)+')²\n   = ½('+F(DY[t])+')²\n   = '+F(LL[t])));
          zM('Lyhat'+t, araM(NB,'∂L/∂ŷ'+sb+' = ŷ'+sb+' − y'+sb+' = '+F(ZY[t])+' − '+F(Y[t],2)+' = '+F(DY[t])));
          zM('yhatzy'+t, araM(NB,'∂L/∂z_y⁽'+t+'⁾ = ∂L/∂ŷ'+sb+' × 1 = '+F(DY[t])+'\nBu sinyal şimdi z_y\'den dallanacak.'));
          zM('zyWhy'+t, uc('dW_hy',WHY,t,anyOut));
          zM('zyby'+t, uc('db_y',BY,t,anyOut));
          zM('zyh'+t, araM(NB,'∂L/∂h'+sb+' (kendi çıktısından) = ∂L/∂z_y⁽'+t+'⁾ × W_hy = '+F(DY[t])+' × '+F(p.Why,2)+' = '+F(OWN[t])+(t===T?'\nSon adım — gelecekten katkı yok.':'\nBu, h'+sb+'\'in toplam sinyalinin yarısı; diğer yarısı BPTT ile gelir.')));
        }
        if(t===T) zM('hsum'+t, araM(NB,'∂L/∂h'+sb+' = kendi çıktısı = '+F(OWN[t])+'\n(son adım: BPTT katkısı = 0)'));
        else if(out[t-1]) zM('hsum'+t, araM(NB,'∂L/∂h'+sb+' = kendi çıktısı + BPTT\n       = ('+F(DY[t])+')('+F(p.Why,2)+') + ('+F(ZH[t+1])+')('+F(p.Whh,2)+')\n       = '+F(OWN[t])+' + '+F(BP[t])+'\n       = '+F(HT[t])));
        else zM('hsum'+t, araM(NB,'∂L/∂h'+sb+' = BPTT = ∂L/∂z_h⁽'+(t+1)+'⁾·W_hh = ('+F(ZH[t+1])+')('+F(p.Whh,2)+') = '+F(BP[t])+'\n(bu adımın kendi çıktısı yok → kendi katkısı 0)'));
      }
      zM('Ltot', araM(NF,'L = '+outs.map(t=>'L'+SB[t]).join(' + ')+' = '+outs.map(t=>F(LL[t])).join(' + ')+' = '+F(Ltot)));
      rnnBridges({T:T,inp:inp,out:out,K:(n,t)=>pf+'_'+n+t,KF:(n,t)=>pf+'_'+n+t}, {X,Y,H,ZY,DY,OWN,BP,HT,ZH,WXH,WHH,BH,WHY,BY});
    }
    seqFill({pf:'o',T:3,inp:[1,0,0],out:[1,1,1]});
    seqFill({pf:'d',T:4,inp:[1,1,0,0],out:[0,0,1,1]});

    setTxt('rcS1sub', '('+F(yhat)+' − '+F(p.y,2)+')');
    setTxt('rcS1val', F(dyhat));
    setTxt('rcS2sub1', '('+F(dyhat)+')('+F(h)+')');
    setTxt('rcS2val1', F(dWhy));
    setTxt('rcS2val2', F(dby));
    setTxt('rcS3sub1', '('+F(dyhat)+')('+F(p.Why,2)+')');
    setTxt('rcS3val1', F(dh));
    setTxt('rcS3sub2', '('+F(dh)+')(1 − '+F(h*h)+')');
    setTxt('rcS3val2', F(dz));
    setTxt('rcS4sub1', '('+F(dz)+')('+F(p.x,2)+')');
    setTxt('rcS4val1', F(dWxh));
    setTxt('rcS4sub2', '('+F(dz)+')('+F(p.hp,2)+')');
    setTxt('rcS4val2', F(dWhh));
    setTxt('rcS4val3', F(db));

    const rDecay=p.Whh*(1-h*h);
    const sum5=dWhh*(1+rDecay+rDecay*rDecay+rDecay*rDecay*rDecay);
    setTxt('rcS5r', F(rDecay));
    setTxt('rcS5gT', F(dWhh));
    setTxt('rcS5sum', F(sum5));

    /* ---- many-to-many (Tx=Ty) Geri Adım 1-5: aynı x/h₋₁/y/ağırlıklar, ama Adım 3'te iki kaynak toplanıyor ---- */
    if($('rcM2S1sub') || ($('mfzh1') && $('rcM2_x1'))){   // Geri Adım kartları kalktı (#323): guard artık Bütün Resim'in kendi elemanlarına da bakar
      setTxt('rcM2S1sub', '('+F(yhat)+' − '+F(p.y,2)+')');
      setTxt('rcM2S1val', F(dyhat));
      setTxt('rcM2S2sub1', '('+F(dyhat)+')('+F(h)+')');
      setTxt('rcM2S2val1', F(dWhy));
      setTxt('rcM2S2val2', F(dby));

      const futzEl=$('rcM2_futz'), islastEl=$('rcM2_islast');
      const futz=futzEl?parseFloat(futzEl.value):0;
      const isLast=islastEl?islastEl.checked:false;
      if(futzEl) futzEl.disabled=isLast;
      const dhOwn=dh;
      const dhBptt=isLast?0:futz*p.Whh;
      const dhTot=dhOwn+dhBptt;
      const dzTot=dhTot*(1-h*h);

      setTxt('rcM2S3ownSub', '('+F(dyhat)+')('+F(p.Why,2)+')');
      setTxt('rcM2S3ownVal', F(dhOwn));
      setTxt('rcM2S3bpttSub', isLast?'0 (son adım)':'('+F(futz)+')('+F(p.Whh,2)+')');
      setTxt('rcM2S3bpttVal', F(dhBptt));
      setTxt('rcM2S3sumSub', F(dhOwn)+' + '+F(dhBptt));
      setTxt('rcM2S3sumVal', F(dhTot));
      setTxt('rcM2S3zhSub', '('+F(dhTot)+')(1 − '+F(h*h)+')');
      setTxt('rcM2S3zhVal', F(dzTot));

      const dWxhM2=dzTot*p.x, dWhhM2=dzTot*p.hp, dbM2=dzTot;
      setTxt('rcM2S4sub1', '('+F(dzTot)+')('+F(p.x,2)+')');
      setTxt('rcM2S4val1', F(dWxhM2));
      setTxt('rcM2S4sub2', '('+F(dzTot)+')('+F(p.hp,2)+')');
      setTxt('rcM2S4val2', F(dWhhM2));
      setTxt('rcM2S4val3', F(dbM2));

      /* Geri Adım 5: gerçek 3 adımlı ileri+geri, her adımda kendi+BPTT toplanarak */
      const gx1=parseFloat($('rcM2_x1').value), gx2=parseFloat($('rcM2_x2').value), gx3=parseFloat($('rcM2_x3').value);
      const gy1=parseFloat($('rcM2_y1').value), gy2=parseFloat($('rcM2_y2').value), gy3=parseFloat($('rcM2_y3').value);
      const gh0=0;
      const gz1=p.Wxh*gx1+p.Whh*gh0+p.b, gh1=Math.tanh(gz1);
      const gz2=p.Wxh*gx2+p.Whh*gh1+p.b, gh2=Math.tanh(gz2);
      const gz3=p.Wxh*gx3+p.Whh*gh2+p.b, gh3=Math.tanh(gz3);
      const gzy1=p.Why*gh1+p.by, gzy2=p.Why*gh2+p.by, gzy3=p.Why*gh3+p.by;
      const gyhat1=gzy1, gyhat2=gzy2, gyhat3=gzy3;
      const gL1=0.5*(gyhat1-gy1)*(gyhat1-gy1), gL2=0.5*(gyhat2-gy2)*(gyhat2-gy2), gL3=0.5*(gyhat3-gy3)*(gyhat3-gy3);
      const gLtot=gL1+gL2+gL3;

      setTxt('rcM2Fz1sub', '('+F(p.Wxh,2)+')('+F(gx1,2)+') + ('+F(p.Whh,2)+')('+F(gh0,2)+') + '+F(p.b,2)); setTxt('rcM2Fz1val', F(gz1));
      setTxt('rcM2Fh1sub', 'tanh('+F(gz1)+')'); setTxt('rcM2Fh1val', F(gh1));
      setTxt('rcM2Fzy1sub', '('+F(p.Why,2)+')('+F(gh1)+') + '+F(p.by,2)); setTxt('rcM2Fzy1val', F(gzy1));
      setTxt('rcM2FL1val', F(gL1));
      setTxt('rcM2Fz2sub', '('+F(p.Wxh,2)+')('+F(gx2,2)+') + ('+F(p.Whh,2)+')('+F(gh1)+') + '+F(p.b,2)); setTxt('rcM2Fz2val', F(gz2));
      setTxt('rcM2Fh2sub', 'tanh('+F(gz2)+')'); setTxt('rcM2Fh2val', F(gh2));
      setTxt('rcM2Fzy2sub', '('+F(p.Why,2)+')('+F(gh2)+') + '+F(p.by,2)); setTxt('rcM2Fzy2val', F(gzy2));
      setTxt('rcM2FL2val', F(gL2));
      setTxt('rcM2Fz3sub', '('+F(p.Wxh,2)+')('+F(gx3,2)+') + ('+F(p.Whh,2)+')('+F(gh2)+') + '+F(p.b,2)); setTxt('rcM2Fz3val', F(gz3));
      setTxt('rcM2Fh3sub', 'tanh('+F(gz3)+')'); setTxt('rcM2Fh3val', F(gh3));
      setTxt('rcM2Fzy3sub', '('+F(p.Why,2)+')('+F(gh3)+') + '+F(p.by,2)); setTxt('rcM2Fzy3val', F(gzy3));
      setTxt('rcM2FL3val', F(gL3));
      setTxt('rcM2FLtot', F(gL1)+' + '+F(gL2)+' + '+F(gL3)+' = '+F(gLtot));

      const gdyhat3=gyhat3-gy3, gOwn3=gdyhat3*p.Why, gZh3=gOwn3*(1-gh3*gh3), gWhh3=gZh3*gh2;
      const gdyhat2=gyhat2-gy2, gOwn2=gdyhat2*p.Why, gBptt2=gZh3*p.Whh, gH2=gOwn2+gBptt2, gZh2=gH2*(1-gh2*gh2), gWhh2=gZh2*gh1;
      const gdyhat1=gyhat1-gy1, gOwn1=gdyhat1*p.Why, gBptt1=gZh2*p.Whh, gH1=gOwn1+gBptt1, gZh1=gH1*(1-gh1*gh1), gWhh1=gZh1*gh0;

      setTxt('rcM2B3ownSub', '('+F(gdyhat3)+')('+F(p.Why,2)+')'); setTxt('rcM2B3ownVal', F(gOwn3));
      setTxt('rcM2B3zhSub', '('+F(gOwn3)+')(1 − '+F(gh3*gh3)+')'); setTxt('rcM2B3zhVal', F(gZh3));
      setTxt('rcM2B3WhhSub', '('+F(gZh3)+')('+F(gh2)+')'); setTxt('rcM2B3WhhVal', F(gWhh3));

      setTxt('rcM2B2ownSub', '('+F(gdyhat2)+')('+F(p.Why,2)+')'); setTxt('rcM2B2ownVal', F(gOwn2));
      setTxt('rcM2B2bpttSub', '('+F(gZh3)+')('+F(p.Whh,2)+')'); setTxt('rcM2B2bpttVal', F(gBptt2));
      setTxt('rcM2B2sumSub', F(gOwn2)+' + '+F(gBptt2)); setTxt('rcM2B2sumVal', F(gH2));
      setTxt('rcM2B2zhSub', '('+F(gH2)+')(1 − '+F(gh2*gh2)+')'); setTxt('rcM2B2zhVal', F(gZh2));
      setTxt('rcM2B2WhhSub', '('+F(gZh2)+')('+F(gh1)+')'); setTxt('rcM2B2WhhVal', F(gWhh2));

      setTxt('rcM2B1ownSub', '('+F(gdyhat1)+')('+F(p.Why,2)+')'); setTxt('rcM2B1ownVal', F(gOwn1));
      setTxt('rcM2B1bpttSub', '('+F(gZh2)+')('+F(p.Whh,2)+')'); setTxt('rcM2B1bpttVal', F(gBptt1));
      setTxt('rcM2B1sumSub', F(gOwn1)+' + '+F(gBptt1)); setTxt('rcM2B1sumVal', F(gH1));
      setTxt('rcM2B1zhSub', '('+F(gH1)+')(1 − '+F(gh1*gh1)+')'); setTxt('rcM2B1zhVal', F(gZh1));
      setTxt('rcM2B1WhhSub', '('+F(gZh1)+')('+F(gh0,2)+')'); setTxt('rcM2B1WhhVal', F(gWhh1));

      const gWxh1=gZh1*gx1, gWxh2=gZh2*gx2, gWxh3=gZh3*gx3;
      const gBh1=gZh1, gBh2=gZh2, gBh3=gZh3;
      const totWhhM2=gWhh1+gWhh2+gWhh3, totWxhM2=gWxh1+gWxh2+gWxh3, totBhM2=gBh1+gBh2+gBh3;
      const totEl=$('rcM2S5Total');
      if(totEl) totEl.innerHTML = '✅ <b>Gerçek toplam</b> (her adımın "kendi+BPTT" gradyanından gelen katkıların toplamı):<br>'
        + '∂L/∂W<sub>hh</sub> = g₁·h₀ + g₂·h₁ + g₃·h₂ = '+F(gWhh1)+' + '+F(gWhh2)+' + '+F(gWhh3)+' = <b style="color:var(--accent)">'+F(totWhhM2)+'</b><br>'
        + '∂L/∂W<sub>xh</sub> = g₁·x₁ + g₂·x₂ + g₃·x₃ = '+F(gWxh1)+' + '+F(gWxh2)+' + '+F(gWxh3)+' = <b style="color:var(--accent)">'+F(totWxhM2)+'</b><br>'
        + '∂L/∂b<sub>h</sub> = g₁ + g₂ + g₃ = '+F(gBh1)+' + '+F(gBh2)+' + '+F(gBh3)+' = <b style="color:var(--accent)">'+F(totBhM2)+'</b>';

      drawStep5M2m([gWhh1, gWhh2, gWhh3]);

      /* ---- "5️⃣ Bütün Resim" — many-to-many (Tx=Ty): ileri yol + ağaç canlı değerleri + pop-up köprüleri ----
         Aynı gx/gh/gz/g* değişkenleri (Geri Adım 5'in gerçek 3 adımı) yeniden kullanılıyor, yeni hesap yok;
         sadece yaprakların (her ağırlığın 3 zaman adımındaki katkısı) açık listesi çıkarılıyor. */
      {
        const X=[gx1,gx2,gx3], Y=[gy1,gy2,gy3], H=[gh0,gh1,gh2,gh3], Z=[gz1,gz2,gz3], ZY=[gzy1,gzy2,gzy3], LL=[gL1,gL2,gL3];
        const DY=[gdyhat1,gdyhat2,gdyhat3], OWN=[gOwn1,gOwn2,gOwn3], BP=[gBptt1,gBptt2,0], HT=[gH1,gH2,gOwn3], ZH=[gZh1,gZh2,gZh3];
        const WXH=ZH.map((g,i)=>g*X[i]), WHH=ZH.map((g,i)=>g*H[i]), BH=ZH.slice(), WHY=DY.map((d,i)=>d*H[i+1]), BY=DY.slice();
        const sm=a=>a.reduce((q,v)=>q+v,0);
        for(let t=1;t<=3;t++){
          const i=t-1;
          if(t===1) setTxt('mfh0',F(gh0,2));
          setTxt('mfx'+t,F(X[i],2)); setTxt('mfzh'+t+'v',F(Z[i])); setTxt('mfh'+t+'v',F(H[t]));
          if(t>1) setTxt('mfhi'+t,F(H[t-1]));
          setTxt('mfzy'+t+'v',F(ZY[i])); setTxt('mfyhat'+t+'v',F(ZY[i])); setTxt('mfL'+t+'v',F(LL[i])); setTxt('mfL'+t+'b',F(LL[i]));
          setTxt('mtyhat'+t+'v',F(DY[i])); setTxt('mtzy'+t+'v',F(DY[i]));
          setTxt('mtWhy'+t+'v',F(WHY[i])); setTxt('mtby'+t+'v',F(BY[i]));
          setTxt('mth'+t+'v',F(HT[i])); setTxt('mtzh'+t+'v',F(ZH[i]));
          setTxt('mtWxh'+t+'v',F(WXH[i])); setTxt('mtWhh'+t+'v',F(WHH[i])); setTxt('mtbh'+t+'v',F(BH[i]));
          if(t<3) setTxt('mtlink'+t+'v',F(OWN[i]));
        }
        setTxt('mfLv',F(gLtot)); setTxt('mtLv',F(gLtot));
        setTxt('mtR32',F(p.Whh*(1-gh2*gh2))); setTxt('mtR21',F(p.Whh*(1-gh1*gh1)));
        const tEl=$('mtTotal');
        if(tEl) tEl.innerHTML='✅ <b>Gerçek gradyanlar</b> (her ağırlığın üç adımdaki katkılarının toplamı):<br>'
          +'∂L/∂W<sub>xh</sub> = '+F(WXH[0])+' + '+F(WXH[1])+' + '+F(WXH[2])+' = <b style="color:var(--accent)">'+F(sm(WXH))+'</b><br>'
          +'∂L/∂W<sub>hh</sub> = '+F(WHH[0])+' + '+F(WHH[1])+' + '+F(WHH[2])+' = <b style="color:var(--accent)">'+F(sm(WHH))+'</b><br>'
          +'∂L/∂b<sub>h</sub> = '+F(BH[0])+' + '+F(BH[1])+' + '+F(BH[2])+' = <b style="color:var(--accent)">'+F(sm(BH))+'</b><br>'
          +'∂L/∂W<sub>hy</sub> = '+F(WHY[0])+' + '+F(WHY[1])+' + '+F(WHY[2])+' = <b style="color:var(--accent)">'+F(sm(WHY))+'</b><br>'
          +'∂L/∂b<sub>y</sub> = '+F(BY[0])+' + '+F(BY[1])+' + '+F(BY[2])+' = <b style="color:var(--accent)">'+F(sm(BY))+'</b>';

        const zM=(ad,html)=>rnnZ('m_'+ad).forEach(e=>{ e.innerHTML=html; });
        const araM=(bas,satir)=>'<b>'+bas+'</b><div class="xp-hes">'+satir+'</div>';
        const NF='📐 Şu anki sayılarla nasıl hesaplanıyor?', NB='🔗 Peki gradyan buradan nasıl çıkıyor?';
        const SB=['₁','₂','₃'];
        function uc(gradAd,vals,cur,total){
          const rows=vals.map((v,k)=>'  t='+(k+1)+': '+F(v)+(k===cur?'  ← bu adım':'')).join('\n');
          return '<b>'+NB+'</b> Bu, '+gradAd+'\'nin SADECE bu zaman adımındaki katkısı — aynı ağırlık 3 adımda kullanıldığı için üçünü TOPLAMAK gerekiyor:'
            +'<div class="xp-hes">'+gradAd+' = Σₜ (bu adımın katkısı)\n'+rows+'\n  toplam: '+vals.map(v=>(v>=0?'+':'')+F(v)).join(' ')+' = <b>'+F(total)+'</b> = '+gradAd+'</div>';
        }
        for(let t=1;t<=3;t++){
          const i=t-1, sb=SB[i], ph=t>1?'h'+SB[i-1]:'h₀';
          zM('zh'+t, araM(NF,'z_h⁽'+t+'⁾ = W_xh·x'+sb+' + W_hh·'+ph+' + b_h\n      = ('+F(p.Wxh,2)+')('+F(X[i],2)+') + ('+F(p.Whh,2)+')('+F(H[i],2)+') + '+F(p.b,2)+'\n      = '+F(p.Wxh*X[i])+' + '+F(p.Whh*H[i])+' + '+F(p.b,2)+'\n      = '+F(Z[i])));
          zM('tanh'+t, araM(NF,'h'+sb+' = tanh(z_h⁽'+t+'⁾) = tanh('+F(Z[i])+') = '+F(H[t])));
          zM('zy'+t, araM(NF,'z_y⁽'+t+'⁾ = W_hy·h'+sb+' + b_y\n      = ('+F(p.Why,2)+')('+F(H[t])+') + '+F(p.by,2)+'\n      = '+F(p.Why*H[t])+' + '+F(p.by,2)+'\n      = '+F(ZY[i])));
          zM('yhat'+t, araM(NF,'ŷ'+sb+' = z_y⁽'+t+'⁾ = '+F(ZY[i])));
          zM('L'+t, araM(NF,'L'+sb+' = ½(ŷ'+sb+' − y'+sb+')²\n   = ½('+F(ZY[i])+' − '+F(Y[i],2)+')²\n   = ½('+F(ZY[i]-Y[i])+')²\n   = '+F(LL[i])));
          zM('Lyhat'+t, araM(NB,'∂L/∂ŷ'+sb+' = ŷ'+sb+' − y'+sb+' = '+F(ZY[i])+' − '+F(Y[i],2)+' = '+F(DY[i])));
          zM('yhatzy'+t, araM(NB,'∂L/∂z_y⁽'+t+'⁾ = ∂L/∂ŷ'+sb+' × 1 = '+F(DY[i])+'\nBu sinyal şimdi z_y\'den dallanacak.'));
          zM('zyWhy'+t, uc('dW_hy',WHY,i,sm(WHY)).replace('Bu, dW_hy','Bu, ∂L/∂z_y⁽'+t+'⁾·h'+sb+' = ('+F(DY[i])+')('+F(H[t])+') = '+F(WHY[i])+' — dW_hy'));
          zM('zyby'+t, uc('db_y',BY,i,sm(BY)));
          if(t===3) zM('zyh3', araM(NB,'∂L/∂h₃ (kendi çıktısından) = ∂L/∂z_y⁽³⁾ × W_hy = '+F(DY[2])+' × '+F(p.Why,2)+' = '+F(OWN[2])+'\nt=3 son adım — gelecekten katkı yok, h₃\'ün toplam sinyali bu.'));
          else zM('zyh'+t, araM(NB,'∂L/∂h'+sb+' (kendi çıktısından) = ∂L/∂z_y⁽'+t+'⁾ × W_hy = '+F(DY[i])+' × '+F(p.Why,2)+' = '+F(OWN[i])+'\nBu, h'+sb+'\'in TOPLAM sinyalinin yarısı — diğer yarısı gelecekten (BPTT) gelir, ana zincirdeki h'+sb+' kutusunda toplanır.'));
          zM('hzh'+t, araM(NB,'∂L/∂z_h⁽'+t+'⁾ = ∂L/∂h'+sb+' × (1−h'+sb+'²) = '+F(HT[i])+' × (1−'+F(H[t]*H[t])+') = '+F(ZH[i])+'\nBu sinyal şimdi dallanıyor: bu adımın W_xh/W_hh/b_h katkıları'+(t>1?' + BPTT ile t='+(t-1)+'\'e.':'.')));
          zM('zhWxh'+t, uc('dW_xh',WXH,i,sm(WXH)));
          zM('zhWhh'+t, uc('dW_hh',WHH,i,sm(WHH))+(t===1?'<div style="color:var(--muted); font-size:10.5px; margin-top:4px">t=1\'in katkısı h₀=0 olduğu için her zaman 0.</div>':''));
          zM('zhbh'+t, uc('db_h',BH,i,sm(BH)));
          if(t>1) zM('zhh'+t, araM(NB,'BPTT katkısı = ∂L/∂z_h⁽'+t+'⁾ × W_hh = '+F(ZH[i])+' × '+F(p.Whh,2)+' = '+F(BP[i-1])+'\nBu, h'+SB[i-1]+'\'e gelecekten ulaşan sinyal — kendi çıktısından gelenle toplanacak.'));
        }
        zM('hsum3', araM(NB,'∂L/∂h₃ = kendi çıktısı = '+F(OWN[2])+'\n(t=3 son adım: BPTT katkısı = 0)'));
        zM('hsum2', araM(NB,'∂L/∂h₂ = kendi çıktısı + BPTT\n       = ∂L/∂z_y⁽²⁾·W_hy + ∂L/∂z_h⁽³⁾·W_hh\n       = ('+F(DY[1])+')('+F(p.Why,2)+') + ('+F(ZH[2])+')('+F(p.Whh,2)+')\n       = '+F(OWN[1])+' + '+F(BP[1])+'\n       = '+F(HT[1])));
        zM('hsum1', araM(NB,'∂L/∂h₁ = kendi çıktısı + BPTT\n       = ∂L/∂z_y⁽¹⁾·W_hy + ∂L/∂z_h⁽²⁾·W_hh\n       = ('+F(DY[0])+')('+F(p.Why,2)+') + ('+F(ZH[1])+')('+F(p.Whh,2)+')\n       = '+F(OWN[0])+' + '+F(BP[0])+'\n       = '+F(HT[0])));
        zM('Ltot', araM(NF,'L = L₁ + L₂ + L₃ = '+F(LL[0])+' + '+F(LL[1])+' + '+F(LL[2])+' = '+F(gLtot)));
      }
    }

    /* ---- ileri seviye: gerçek 3 zaman adımlı BPTT (unrolling) ---- */
    if($('rfzh1')){
      const rx1=parseFloat($('ru_x1').value), rx2=parseFloat($('ru_x2').value), rx3=parseFloat($('ru_x3').value), ry=parseFloat($('ru_y').value);
      const rh0=0;
      const rz1=p.Wxh*rx1 + p.Whh*rh0 + p.b; const rh1=Math.tanh(rz1);
      const rz2=p.Wxh*rx2 + p.Whh*rh1 + p.b; const rh2=Math.tanh(rz2);
      const rz3=p.Wxh*rx3 + p.Whh*rh2 + p.b; const rh3=Math.tanh(rz3);
      const ryhat=p.Why*rh3 + p.by;
      const rL=0.5*(ryhat-ry)*(ryhat-ry);

      /* "5️⃣ Bütün Resim" — ileri yol (.xf-*) akışının canlı değerleri */
      setTxt('rfx1', F(rx1,2)); setTxt('rfx2', F(rx2,2)); setTxt('rfx3', F(rx3,2));
      setTxt('rfzh1v', F(rz1)); setTxt('rfh1v', F(rh1));
      setTxt('rfzh2v', F(rz2)); setTxt('rfh2v', F(rh2));
      setTxt('rfzh3v', F(rz3)); setTxt('rfh3v', F(rh3));
      setTxt('rfzyv', F(ryhat)); setTxt('rfyhatv', F(ryhat)); setTxt('rfLv', F(rL));

      /* pop-up'ların sonundaki canlı köprü — bkz. aşağıdaki geri yayılım
         bloğundaki aynı yardımcıların tanımı/gerekçesi. İleri yol için
         "📐 Şu anki sayılarla nasıl hesaplanıyor?" başlığıyla, z_h/h/z_y/
         ŷ/L'nin HANGİ çarpımlardan oluştuğunu adım adım gösteriyor —
         kullanıcının "zy'nin üstüne geldiğimde zy hangi çarpımlarla
         oluştu yazsın" isteğiyle eklendi. */
      const zinF = (ad, html) => rnnZ('r_' + ad).forEach(e => { e.innerHTML = html; });
      const araF = (bas, satir) => '<b>📐 ' + bas + '</b><div class="xp-hes">' + satir + '</div>';
      zinF('zh1',  araF('Şu anki sayılarla nasıl hesaplanıyor?', 'z_h⁽¹⁾ = W_xh·x₁ + W_hh·h₀ + b_h\n      = (' + F(p.Wxh,2) + ')(' + F(rx1,2) + ') + (' + F(p.Whh,2) + ')(' + F(rh0,2) + ') + ' + F(p.b,2) + '\n      = ' + F(p.Wxh*rx1) + ' + ' + F(p.Whh*rh0) + ' + ' + F(p.b,2) + '\n      = ' + F(rz1)));
      zinF('tanh1', araF('Şu anki sayılarla nasıl hesaplanıyor?', 'h₁ = tanh(z_h⁽¹⁾) = tanh(' + F(rz1) + ') = ' + F(rh1)));
      zinF('zh2',  araF('Şu anki sayılarla nasıl hesaplanıyor?', 'z_h⁽²⁾ = W_xh·x₂ + W_hh·h₁ + b_h\n      = (' + F(p.Wxh,2) + ')(' + F(rx2,2) + ') + (' + F(p.Whh,2) + ')(' + F(rh1) + ') + ' + F(p.b,2) + '\n      = ' + F(p.Wxh*rx2) + ' + ' + F(p.Whh*rh1) + ' + ' + F(p.b,2) + '\n      = ' + F(rz2)));
      zinF('tanh2', araF('Şu anki sayılarla nasıl hesaplanıyor?', 'h₂ = tanh(z_h⁽²⁾) = tanh(' + F(rz2) + ') = ' + F(rh2)));
      zinF('zh3',  araF('Şu anki sayılarla nasıl hesaplanıyor?', 'z_h⁽³⁾ = W_xh·x₃ + W_hh·h₂ + b_h\n      = (' + F(p.Wxh,2) + ')(' + F(rx3,2) + ') + (' + F(p.Whh,2) + ')(' + F(rh2) + ') + ' + F(p.b,2) + '\n      = ' + F(p.Wxh*rx3) + ' + ' + F(p.Whh*rh2) + ' + ' + F(p.b,2) + '\n      = ' + F(rz3)));
      zinF('tanh3', araF('Şu anki sayılarla nasıl hesaplanıyor?', 'h₃ = tanh(z_h⁽³⁾) = tanh(' + F(rz3) + ') = ' + F(rh3) + '\nBu, dizinin TAMAMININ (x₁,x₂,x₃) özetlenmiş hâli — many-to-one\'da tek çıktıya giden değer.'));
      zinF('zy',   araF('Şu anki sayılarla nasıl hesaplanıyor?', 'z_y = W_hy·h₃ + b_y\n    = (' + F(p.Why,2) + ')(' + F(rh3) + ') + ' + F(p.by,2) + '\n    = ' + F(p.Why*rh3) + ' + ' + F(p.by,2) + '\n    = ' + F(ryhat) + '\nDikkat: x₁,x₂,x₃ burada DOĞRUDAN yok — çıktı sadece h₃ üzerinden, dolaylı olarak dizinin tamamını görüyor.'));
      zinF('yhat', araF('Şu anki sayılarla nasıl hesaplanıyor?', 'ŷ = z_y = ' + F(ryhat) + '\nRegresyon olduğu için ekstra bir dönüşüm yok (özdeşlik) — z_y zaten son sayı.'));
      zinF('L',    araF('Şu anki sayılarla nasıl hesaplanıyor?', 'L = ½(ŷ − y)²\n  = ½(' + F(ryhat) + ' − ' + F(ry,2) + ')²\n  = ½(' + F(ryhat-ry) + ')²\n  = ' + F(rL)));

      const rdyhat=ryhat-ry;
      const rdh3=rdyhat*p.Why, rdz3=rdh3*(1-rh3*rh3);
      const rdh2=rdz3*p.Whh,   rdz2=rdh2*(1-rh2*rh2);
      const rdh1=rdz2*p.Whh,   rdz1=rdh1*(1-rh1*rh1);

      const dWxh3=rdz3*rx3, dWhh3=rdz3*rh2, db3=rdz3;
      const dWxh2=rdz2*rx2, dWhh2=rdz2*rh1, db2=rdz2;
      const dWxh1=rdz1*rx1, dWhh1=rdz1*rh0, db1=rdz1;
      const ruDWhy=rdyhat*rh3, ruDby=rdyhat;

      /* "5️⃣ Bütün Resim" — geri yayılım ağacının (.xt-*) canlı değerleri */
      setTxt('rtLv', F(rL)); setTxt('rtyhatv', F(ryhat)); setTxt('rtzyv', F(rdyhat));
      setTxt('rtWhyv', F(ruDWhy)); setTxt('rtbyv', F(ruDby));
      setTxt('rth3v', F(rh3)); setTxt('rtzh3v', F(rdz3));
      setTxt('rtWxh3v', F(dWxh3)); setTxt('rtWhh3v', F(dWhh3)); setTxt('rtbh3v', F(db3));
      setTxt('rth2v', F(rh2)); setTxt('rtzh2v', F(rdz2));
      setTxt('rtWxh2v', F(dWxh2)); setTxt('rtWhh2v', F(dWhh2)); setTxt('rtbh2v', F(db2));
      setTxt('rth1v', F(rh1)); setTxt('rtzh1v', F(rdz1));
      setTxt('rtWxh1v', F(dWxh1)); setTxt('rtWhh1v', F(dWhh1)); setTxt('rtbh1v', F(db1));

      const totWxh=dWxh1+dWxh2+dWxh3, totWhh=dWhh1+dWhh2+dWhh3, totBh=db1+db2+db3;
      const rtTotalEl=$('rtTotal');
      if(rtTotalEl) rtTotalEl.innerHTML = '✅ <b>Gerçek toplam</b> (3 adımın gerçek katkılarının toplamı — yaklaşık değil):'
        + '<div style="margin-top:4px">∂L/∂W<sub>xh</sub> = '+F(dWxh1)+' + '+F(dWxh2)+' + '+F(dWxh3)+' = <b style="color:var(--accent)">'+F(totWxh)+'</b></div>'
        + '<div>∂L/∂W<sub>hh</sub> = '+F(dWhh1)+' + '+F(dWhh2)+' + '+F(dWhh3)+' = <b style="color:var(--accent)">'+F(totWhh)+'</b></div>'
        + '<div>∂L/∂b<sub>h</sub> = '+F(db1)+' + '+F(db2)+' + '+F(db3)+' = <b style="color:var(--accent)">'+F(totBh)+'</b></div>'
        + '<div style="margin-top:6px">∂L/∂W<sub>hy</sub> = <b style="color:var(--accent)">'+F(ruDWhy)+'</b> &nbsp;·&nbsp; ∂L/∂b<sub>y</sub> = <b style="color:var(--accent)">'+F(ruDby)+'</b> <span style="color:var(--muted); font-size:11.5px">(bunlar sadece t=3\'te oluştuğu için toplama girmiyor)</span></div>';

      const r32=rdz3!==0 ? rdz2/rdz3 : 0;
      const r21=rdz2!==0 ? rdz1/rdz2 : 0;
      setTxt('rtR32', F(r32));
      setTxt('rtR21', F(r21));

      /* ---- pop-up'ların sonundaki CANLI "peki gradyan buradan nasıl
         çıkıyor" köprüsü — XOR'daki zin()/ara()/yaprak() desenin RNN'e
         uyarlanmışı (XOR 4 noktanın ORTALAMASINI alır, RNN'de tek örnek
         var ama aynı ağırlık 3 zaman adımında kullanıldığı için 3
         katkının TOPLAMINI gösteriyoruz). Kullanıcının XOR'un ∂L/∂p
         pop-up'ını örnek gösterip "çok kısa anlatmışsın, böyle ayrıntılı
         olsun" demesiyle eklendi — atlanmamalı. */
      const zin = (ad, html) => rnnZ('r_' + ad).forEach(e => { e.innerHTML = html; });
      const ara = (bas, satir) => '<b>🔗 ' + bas + '</b><div class="xp-hes">' + satir + '</div>';
      function uclu(gradAd, vals, cur, sonuc){
        const rows = vals.map((v,i) => '  t=' + (i+1) + ': ' + F(v) + (i===cur ? '  ← bu adım' : '')).join('\n');
        const sum = vals.map(v => (v>=0?'+':'') + F(v)).join(' ');
        return '<b>🔗 Peki gradyan buradan nasıl çıkıyor?</b> Bu, ' + gradAd + '\'nin SADECE bu zaman adımındaki katkısı — aynı ağırlık 3 adımda kullanıldığı için üçünü TOPLAMAK gerekiyor:'
          + '<div class="xp-hes">' + gradAd + ' = Σₜ (bu adımın katkısı)\n' + rows + '\n'
          + '  toplam: ' + sum + ' = <b>' + F(sonuc) + '</b> = ' + gradAd + '</div>';
      }
      zin('Lyhat',  ara('Şu anki sayılarla', '∂L/∂ŷ = ŷ − y = ' + F(ryhat) + ' − ' + F(ry,2) + ' = ' + F(rdyhat)));
      zin('yhatzy', ara('Şu anki sayılarla', '∂L/∂z_y = ∂L/∂ŷ × 1 = ' + F(rdyhat) + '\nBu sinyal şimdi z_y\'den dallanacak.'));
      zin('zyWhy',  ara('Buradan gradyan', 'dW_hy = ∂L/∂z_y × h₃ = ' + F(rdyhat) + ' × ' + F(rh3) + ' = ' + F(ruDWhy) + '\nW_hy SADECE t=3\'te kullanıldığı için toplama gerek yok — tek yaprak = gerçek gradyan.'));
      zin('zyby',   ara('Buradan gradyan', 'db_y = ∂L/∂z_y × 1 = ' + F(ruDby) + '\nW_hy gibi SADECE t=3\'te var, tek yaprak yeterli.'));
      zin('zyh3',   ara('Şu anki sayılarla', '∂L/∂h₃ = ∂L/∂z_y × W_hy = ' + F(rdyhat) + ' × ' + F(p.Why,2) + ' = ' + F(rdh3)));
      zin('h3zh3',  ara('Şu anki sayılarla', '∂L/∂z_h⁽³⁾ = ∂L/∂h₃ × (1−h₃²) = ' + F(rdh3) + ' × (1−' + F(rh3*rh3) + ') = ' + F(rdz3) + '\nBu sinyal şimdi üçe dallanıyor: t=3\'ün W_xh/W_hh/b_h katkıları + BPTT ile t=2\'ye.'));
      zin('zh3Wxh', uclu('dW_xh', [dWxh1,dWxh2,dWxh3], 2, totWxh));
      zin('zh3Whh', uclu('dW_hh', [dWhh1,dWhh2,dWhh3], 2, totWhh));
      zin('zh3bh',  uclu('db_h',  [db1,db2,db3],       2, totBh));
      zin('zh3h2',  ara('Şu anki sayılarla', '∂L/∂h₂ = ∂L/∂z_h⁽³⁾ × W_hh = ' + F(rdz3) + ' × ' + F(p.Whh,2) + ' = ' + F(rdh2) + '\nİşte BPTT: sinyal bir adım geriye, t=2\'ye sıçradı.'));
      zin('h2zh2',  ara('Şu anki sayılarla', '∂L/∂z_h⁽²⁾ = ∂L/∂h₂ × (1−h₂²) = ' + F(rdh2) + ' × (1−' + F(rh2*rh2) + ') = ' + F(rdz2)));
      zin('zh2Wxh', uclu('dW_xh', [dWxh1,dWxh2,dWxh3], 1, totWxh));
      zin('zh2Whh', uclu('dW_hh', [dWhh1,dWhh2,dWhh3], 1, totWhh));
      zin('zh2bh',  uclu('db_h',  [db1,db2,db3],       1, totBh));
      zin('zh2h1',  ara('Şu anki sayılarla', '∂L/∂h₁ = ∂L/∂z_h⁽²⁾ × W_hh = ' + F(rdz2) + ' × ' + F(p.Whh,2) + ' = ' + F(rdh1)));
      zin('h1zh1',  ara('Şu anki sayılarla', '∂L/∂z_h⁽¹⁾ = ∂L/∂h₁ × (1−h₁²) = ' + F(rdh1) + ' × (1−' + F(rh1*rh1) + ') = ' + F(rdz1)));
      zin('zh1Wxh', uclu('dW_xh', [dWxh1,dWxh2,dWxh3], 0, totWxh));
      zin('zh1Whh', uclu('dW_hh', [dWhh1,dWhh2,dWhh3], 0, totWhh) + '<div style="color:var(--muted); font-size:10.5px; margin-top:4px">t=1\'in katkısı h₀=0 olduğu için her zaman 0 — dizinin başlangıcından öncesi yok.</div>');
      zin('zh1bh',  uclu('db_h',  [db1,db2,db3],       0, totBh));

      /* ---- Geri Adım 1-5 kartları (many-to-one standardı, Tek Hücre/many-to-many ile aynı kalıp) — yukarıdaki değerlerin aynısı, sadece yeniden gruplanmış ---- */
      setTxt('mo1sub', '('+F(ryhat)+' − '+F(ry,2)+')'); setTxt('mo1val', F(rdyhat));
      setTxt('mo2wsub', '('+F(rdyhat)+')('+F(rh3)+')'); setTxt('mo2wval', F(ruDWhy));
      setTxt('mo2bval', F(ruDby));
      setTxt('mo3t3sub', '[('+F(rdyhat)+')('+F(p.Why,2)+')](1 − '+F(rh3*rh3)+')'); setTxt('mo3t3val', F(rdz3));
      setTxt('mo3t2sub', '('+F(rdz3)+')('+F(p.Whh,2)+')(1 − '+F(rh2*rh2)+')'); setTxt('mo3t2val', F(rdz2));
      setTxt('mo3t1sub', '('+F(rdz2)+')('+F(p.Whh,2)+')(1 − '+F(rh1*rh1)+')'); setTxt('mo3t1val', F(rdz1));
      setTxt('mo4t3xval', F(dWxh3)); setTxt('mo4t3hval', F(dWhh3));
      setTxt('mo4t2xval', F(dWxh2)); setTxt('mo4t2hval', F(dWhh2));
      setTxt('mo4t1xval', F(dWxh1)); setTxt('mo4t1hval', F(dWhh1));

      /* Geri Adım 6 — vanishing gradient'in sayılarla dökümü: her adımda δ_{t-1}=δ_t·W_hh·(1−h²), ardından ağırlık gradyanlarına etkisi */
      if($('mo6Tbl1')){
        const pct=(v,ref)=>ref!==0?F(Math.abs(v)/Math.abs(ref)*100,1)+'%':'—';
        const f3=1-rh3*rh3, f2=1-rh2*rh2, f1=1-rh1*rh1;
        const r2=p.Whh*f2, r1=p.Whh*f1;
        const bar=(v,ref)=>'<span style="display:inline-block; height:8px; width:'+Math.max(1,Math.round(Math.min(1,Math.abs(ref)?Math.abs(v)/Math.abs(ref):0)*90))+'px; background:#f0a032; border-radius:2px; vertical-align:middle"></span>';
        $('mo6Tbl1').innerHTML=
          '<tr><th>adım</th><th>önceki sinyal</th><th>× W<sub>hh</sub></th><th>× (1−h²)</th><th>= δ</th><th>t=3\'ün yüzde kaçı?</th></tr>'
          +'<tr><td><b>t=3</b></td><td>∂L/∂h₃ = '+F(rdh3)+'</td><td>—</td><td>(1−'+F(rh3*rh3)+') = '+F(f3)+'</td><td><b>'+F(rdz3)+'</b></td><td>100% '+bar(rdz3,rdz3)+'</td></tr>'
          +'<tr><td><b>t=2</b></td><td>δ₃ = '+F(rdz3)+'</td><td>'+F(p.Whh,2)+'</td><td>(1−'+F(rh2*rh2)+') = '+F(f2)+'</td><td><b>'+F(rdz2)+'</b></td><td>'+pct(rdz2,rdz3)+' '+bar(rdz2,rdz3)+'</td></tr>'
          +'<tr class="mo6-hot"><td><b>t=1</b></td><td>δ₂ = '+F(rdz2)+'</td><td>'+F(p.Whh,2)+'</td><td>(1−'+F(rh1*rh1)+') = '+F(f1)+'</td><td><b>'+F(rdz1)+'</b></td><td>'+pct(rdz1,rdz3)+' '+bar(rdz1,rdz3)+'</td></tr>';
        $('mo6Tbl2').innerHTML=
          '<tr><th>adım</th><th>δ</th><th>dW<sub>xh</sub> = δ·x</th><th>dW<sub>hh</sub> = δ·h<sub>t−1</sub></th><th>db<sub>h</sub> = δ</th><th>|dW<sub>xh</sub>| t=3\'ün %\'si</th></tr>'
          +'<tr><td><b>t=3</b></td><td>'+F(rdz3)+'</td><td>('+F(rdz3)+')('+F(rx3,2)+') = <b>'+F(dWxh3)+'</b></td><td>('+F(rdz3)+')('+F(rh2)+') = <b>'+F(dWhh3)+'</b></td><td><b>'+F(db3)+'</b></td><td>100%</td></tr>'
          +'<tr><td><b>t=2</b></td><td>'+F(rdz2)+'</td><td>('+F(rdz2)+')('+F(rx2,2)+') = <b>'+F(dWxh2)+'</b></td><td>('+F(rdz2)+')('+F(rh1)+') = <b>'+F(dWhh2)+'</b></td><td><b>'+F(db2)+'</b></td><td>'+pct(dWxh2,dWxh3)+'</td></tr>'
          +'<tr class="mo6-hot"><td><b>t=1</b></td><td>'+F(rdz1)+'</td><td>('+F(rdz1)+')('+F(rx1,2)+') = <b>'+F(dWxh1)+'</b></td><td>('+F(rdz1)+')('+F(rh0,2)+') = <b>'+F(dWhh1)+'</b> <span style="color:var(--muted)">(h₀=0)</span></td><td><b>'+F(db1)+'</b></td><td>'+pct(dWxh1,dWxh3)+'</td></tr>';
        const rbar=Math.sqrt(Math.abs(r2*r1));
        const rows=[]; let cur=1; const ser=[100*1, 0, 0];
        const real=[100, Math.abs(rdz3)>0?Math.abs(rdz2/rdz3)*100:0, Math.abs(rdz3)>0?Math.abs(rdz1/rdz3)*100:0];
        const proj=[]; for(let k=0;k<10;k++) proj.push(k<3?real[k]:real[2]*Math.pow(rbar,k-2));
        let lines='ortalama çarpan  r̄ = √(|'+F(r2)+'|·|'+F(r1)+'|) = '+F(rbar)+'\n(her adımda sinyal bu kadar katına iniyor)\n\n';
        for(let k=0;k<10;k++) lines+=(k<3?'GERÇEK ':'tahmin ')+'— '+k+' adım geride'+(k<3?' (t='+(3-k)+')':'')+': sinyal = '+F(proj[k],4)+'%\n';
        $('mo6Proj').innerHTML='<div class="xp-hes" style="white-space:pre-wrap; font-family:Consolas,monospace; font-size:12px; line-height:1.6">'+lines+'</div>';
        /* grafik: 10 çubuk, ilk 3 gerçek */
        const cv=$('mo6Canvas');
        if(cv){
          const ctx=cv.getContext('2d'), W=cv.width, H=cv.height, gx0=26, gx1=W-8, gy0=10, gy1=H-26;
          ctx.clearRect(0,0,W,H);
          const bw=(gx1-gx0)/10;
          ctx.strokeStyle='#556182'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(gx0,gy1); ctx.lineTo(gx1,gy1); ctx.stroke();
          ctx.font='9px Segoe UI'; ctx.textAlign='center';
          for(let k=0;k<10;k++){
            const v=Math.min(100,proj[k]), h=Math.max(1,(gy1-gy0)*v/100), x=gx0+k*bw+bw*0.15, w=bw*0.7;
            ctx.fillStyle=k<3?'#f0a032':'rgba(58,122,254,.45)';
            ctx.fillRect(x,gy1-h,w,h);
            ctx.fillStyle='#95a2c2'; ctx.fillText(String(k),x+w/2,gy1+11);
          }
          ctx.fillStyle='#95a2c2'; ctx.textAlign='left'; ctx.fillText('100%',0,gy0+8); ctx.fillText('0',10,gy1);
          ctx.textAlign='left';
        }
        const lr=$('mo6Learn');
        if(lr){
          const rat=Math.abs(rdz3)>1e-12?Math.abs(rdz1/rdz3):0;      // t=1'e ulaşan sinyal / t=3'e ulaşan
          const head='💡 <b>Ne öğrendik (senin sayılarınla):</b> t=3\'e ulaşan sinyal <b>'+F(rdz3)+'</b>, t=1\'e ulaşan <b>'+F(rdz1)+'</b> — t=1, t=3\'ün <b>'+pct(rdz1,rdz3)+'</b>\'ini alıyor. ';
          const grads='x₁\'in W<sub>xh</sub> gradyanı '+F(dWxh1)+', x₃\'ün ki '+F(dWxh3)+'. ';
          const tail10=' Dizi 10 adım olsaydı (aynı çarpanla) t=1\'e '+F(proj[9],4)+'% ulaşırdı.';
          const hh0='(Not: t=1\'deki dW<sub>hh</sub>=0 başka bir sebepten — h₀=0 olduğu için, unutma değil.)';
          let body;
          if(rat<0.3){
            body='<b style="color:#e06a6a">Vanishing:</b> sinyal geriye giderken eridi. '+grads+'Ağ, <b>ilk girdinin sonucu nasıl etkilediğini</b> neredeyse hiç görmeden öğreniyor.'+tail10+' '+hh0+' W<sub>hh</sub> kaydırıcısını büyütmeyi dene: çarpan 1\'e yaklaşınca sinyal erimekten kurtulur.';
          } else if(rat>3){
            body='<b style="color:#e06a6a">Exploding:</b> sinyal geriye giderken <b>büyüdü</b> ('+F(rat,1)+' kat). '+grads+'Eski adımların gradyanı yeni adımlarınkinden çok büyük — güncellemeler sıçrar, öğrenme kararsızlaşır.'+tail10+' '+hh0+' W<sub>hh</sub>\'ı küçültmeyi dene.';
          } else {
            body='<b style="color:#46c46a">Dengeli (r ≈ 1):</b> sinyal ne eriyor ne patlıyor. '+grads+'Yani <b>ilk girdi, son girdi kadar öğrenmeye katkı yapıyor</b> — ağ uzak geçmişten de ders çıkarabiliyor.'+tail10+' '+hh0+' Bu denge nadir ve kırılgan: W<sub>hh</sub> küçülürse vanishing, büyürse exploding\'e kayar; LSTM/GRU bu dengeyi kapılarla garanti etmeye çalışır.';
          }
          const tiny=Math.abs(rdz3)<0.005?' <span style="color:var(--muted)">⚠ Ama sinyalin kendisi zaten çok küçük (|δ₃|='+F(rdz3)+'): ağ hedefi neredeyse tutturmuş ya da tanh doymuş olabilir — bu vanishing değil, öğrenecek bir şey kalmamış demek.</span>':'';
          lr.innerHTML=head+body+tiny;
        }
      }

      /* Geri Adım 5 kartı — many-to-many'nin Adım 5'i gibi kendi ileri geçiş özeti + geri zincir + grafik içeriyor */
      setTxt('mo5fZ1sub', '('+F(p.Wxh,2)+')('+F(rx1,2)+') + ('+F(p.Whh,2)+')('+F(rh0,2)+') + '+F(p.b,2)); setTxt('mo5fZ1val', F(rz1));
      setTxt('mo5fH1sub', 'tanh('+F(rz1)+')'); setTxt('mo5fH1val', F(rh1));
      setTxt('mo5fZ2sub', '('+F(p.Wxh,2)+')('+F(rx2,2)+') + ('+F(p.Whh,2)+')('+F(rh1)+') + '+F(p.b,2)); setTxt('mo5fZ2val', F(rz2));
      setTxt('mo5fH2sub', 'tanh('+F(rz2)+')'); setTxt('mo5fH2val', F(rh2));
      setTxt('mo5fZ3sub', '('+F(p.Wxh,2)+')('+F(rx3,2)+') + ('+F(p.Whh,2)+')('+F(rh2)+') + '+F(p.b,2)); setTxt('mo5fZ3val', F(rz3));
      setTxt('mo5fH3sub', 'tanh('+F(rz3)+')'); setTxt('mo5fH3val', F(rh3));
      setTxt('mo5fZysub', '('+F(p.Why,2)+')('+F(rh3)+') + '+F(p.by,2)); setTxt('mo5fZyval', F(ryhat));
      setTxt('mo5fYval', F(ryhat)); setTxt('mo5fLval', F(rL));

      setTxt('mo5bZ3sub', '[('+F(rdyhat)+')('+F(p.Why,2)+')](1 − '+F(rh3*rh3)+')'); setTxt('mo5bZ3val', F(rdz3));
      setTxt('mo5bWhh3sub', '('+F(rdz3)+')('+F(rh2)+')'); setTxt('mo5bWhh3val', F(dWhh3));
      setTxt('mo5bZ2sub', '('+F(rdz3)+')('+F(p.Whh,2)+')(1 − '+F(rh2*rh2)+')'); setTxt('mo5bZ2val', F(rdz2));
      setTxt('mo5bWhh2sub', '('+F(rdz2)+')('+F(rh1)+')'); setTxt('mo5bWhh2val', F(dWhh2));
      setTxt('mo5bZ1sub', '('+F(rdz2)+')('+F(p.Whh,2)+')(1 − '+F(rh1*rh1)+')'); setTxt('mo5bZ1val', F(rdz1));
      setTxt('mo5bWhh1sub', '('+F(rdz1)+')('+F(rh0,2)+')'); setTxt('mo5bWhh1val', F(dWhh1));
      drawStep5Mo([dWhh1, dWhh2, dWhh3]);

      const mo5El=$('mo5total');
      if(mo5El) mo5El.innerHTML = '✅ <b>Gerçek toplam</b> (3 adımın gerçek katkılarının toplamı — yaklaşık değil):'
        + '<div style="margin-top:4px">∂L/∂W<sub>xh</sub> = '+F(dWxh1)+' + '+F(dWxh2)+' + '+F(dWxh3)+' = <b style="color:var(--accent)">'+F(dWxh1+dWxh2+dWxh3)+'</b></div>'
        + '<div>∂L/∂W<sub>hh</sub> = '+F(dWhh1)+' + '+F(dWhh2)+' + '+F(dWhh3)+' = <b style="color:var(--accent)">'+F(dWhh1+dWhh2+dWhh3)+'</b></div>'
        + '<div>∂L/∂b<sub>h</sub> = '+F(db1)+' + '+F(db2)+' + '+F(db3)+' = <b style="color:var(--accent)">'+F(db1+db2+db3)+'</b></div>'
        + '<div style="margin-top:6px">∂L/∂W<sub>hy</sub> = <b style="color:var(--accent)">'+F(ruDWhy)+'</b> &nbsp;·&nbsp; ∂L/∂b<sub>y</sub> = <b style="color:var(--accent)">'+F(ruDby)+'</b> <span style="color:var(--muted); font-size:11.5px">(bunlar sadece t=3\'te oluştuğu için toplama girmiyor)</span></div>';

      ruLastNums={
        Wxh:p.Wxh, Whh:p.Whh, bh:p.b, Why:p.Why, by:p.by,
        x1:rx1, x2:rx2, x3:rx3, y:ry, h0:rh0, h1:rh1, h2:rh2, h3:rh3,
        yhat:ryhat, dyhat:rdyhat,
        dz3:rdz3, dz2:rdz2, dz1:rdz1,
        dWxh1, dWxh2, dWxh3, dWhh1, dWhh2, dWhh3, db1, db2, db3,
        totWxh, totWhh, totBh
      };
    }

    drawStep1(p.y, yhat, L, dyhat);
    drawStep2(p, h, dWhy);
    drawStep3(z, h, dz);
    drawStep4(p, dWxh);
    drawStep5(rDecay, dWhh);
    drawGradRadar([
      {label:'Wxh', val:dWxh}, {label:'Whh', val:dWhh}, {label:'bh', val:db},
      {label:'Why', val:dWhy}, {label:'by', val:dby}
    ]);
    updateLoss3D(p);

    const u=(w,g)=>F(w - p.alpha*g);
    if($('rc_upd')) $('rc_upd').innerHTML =
      EQ('W<sub>xh</sub> := W<sub>xh</sub> − α·∂L/∂W<sub>xh</sub>', F(p.Wxh,2)+' − ('+F(p.alpha,2)+')('+F(dWxh)+')', u(p.Wxh,dWxh))
      + EQ('W<sub>hh</sub> := W<sub>hh</sub> − α·∂L/∂W<sub>hh</sub>', F(p.Whh,2)+' − ('+F(p.alpha,2)+')('+F(dWhh)+')', u(p.Whh,dWhh))
      + EQ('b<sub>h</sub> := b<sub>h</sub> − α·∂L/∂b<sub>h</sub>', F(p.b,2)+' − ('+F(p.alpha,2)+')('+F(db)+')', u(p.b,db))
      + EQ('W<sub>hy</sub> := W<sub>hy</sub> − α·∂L/∂W<sub>hy</sub>', F(p.Why,2)+' − ('+F(p.alpha,2)+')('+F(dWhy)+')', u(p.Why,dWhy))
      + EQ('b<sub>y</sub> := b<sub>y</sub> − α·∂L/∂b<sub>y</sub>', F(p.by,2)+' − ('+F(p.alpha,2)+')('+F(dby)+')', u(p.by,dby));

    /* Geri Adım 5 — "gradyanı bulduk, sonra ne oluyor": her ağırlığın güncellenmiş değeri + güncelleme öncesi/sonrası kayıp */
    if($('rcS5Rows')){
      const nW={Wxh:p.Wxh-p.alpha*dWxh, Whh:p.Whh-p.alpha*dWhh, b:p.b-p.alpha*db, Why:p.Why-p.alpha*dWhy, by:p.by-p.alpha*dby};
      const row=(sym,old,g,nw)=>'<div class="rc-eq">'+sym+' := '+F(old,4)+' − ('+F(p.alpha,2)+')('+F(g)+') = <span class="rv">'+F(nw,4)+'</span> <span style="color:var(--muted); font-size:11.5px">('+(Math.abs(nw-old)<1e-9?'değişmedi':(nw>old?'↑ arttı ':'↓ azaldı ')+F(Math.abs(nw-old),4))+')</span></div>';
      $('rcS5Rows').innerHTML=
        row('W<sub>xh</sub>',p.Wxh,dWxh,nW.Wxh)+row('W<sub>hh</sub>',p.Whh,dWhh,nW.Whh)+row('b<sub>h</sub>',p.b,db,nW.b)
        +row('W<sub>hy</sub>',p.Why,dWhy,nW.Why)+row('b<sub>y</sub>',p.by,dby,nW.by);
      const nz=nW.Wxh*p.x+nW.Whh*p.hp+nW.b, nh=Math.tanh(nz), nyh=nW.Why*nh+nW.by, nL=0.5*(nyh-p.y)*(nyh-p.y);
      $('rcS5Loss').innerHTML='Yeni ağırlıklarla aynı girdiyi tekrar çalıştırırsak: ŷ = '+F(yhat)+' → <b>'+F(nyh)+'</b> , kayıp L = '+F(L)+' → <b style="color:'+(nL<=L?'#46c46a':'#e06a6a')+'">'+F(nL)+'</b> '+(nL<=L?'✓ azaldı':'⚠ arttı (α çok büyük olabilir)');
    }

    /* Tek Hücre / many-to-one / many-to-many (Tx=Ty): aynı XOR-tarzı köprü */
    if($('tfzh')){
      const cfgT={T:1,inp:[1],out:[1],single:true,H0:p.hp,X:()=>p.x,Y:()=>p.y,K:(n,t)=>n==='hsum'?null:'t_'+(n==='zhh'?'zhhp':n),KF:(n)=>'t_'+n};
      rnnBridges(cfgT, rnnState(cfgT));
    }
    if($('rfzh1')){
      const cfgR={T:3,inp:[1,1,1],out:[0,0,1],H0:0,X:t=>parseFloat($('ru_x'+t).value)||0,Y:()=>parseFloat($('ru_y').value)||0,
        K:(n,t)=>({Lyhat:'r_Lyhat',yhatzy:'r_yhatzy',zyWhy:'r_zyWhy',zyby:'r_zyby',zyh:'r_zyh3',
          hzh:'r_h'+t+'zh'+t, zhWxh:'r_zh'+t+'Wxh', zhWhh:'r_zh'+t+'Whh', zhbh:'r_zh'+t+'bh', zhh:'r_zh'+t+'h'+(t-1), hsum:'r_zh'+t+'h'+(t-1)+'_from'})[n],
        KF:(n,t)=>(n==='zy'||n==='yhat'||n==='L')?'r_'+n:'r_'+n+t};
      rnnBridges(cfgR, rnnState(cfgR));
    }
    if($('mfzh1') && $('rcM2_x1')){
      const cfgM={T:3,inp:[1,1,1],out:[1,1,1],H0:0,X:t=>parseFloat($('rcM2_x'+t).value)||0,Y:t=>parseFloat($('rcM2_y'+t).value)||0,K:(n,t)=>'m_'+n+t,KF:(n,t)=>'m_'+n+t};
      rnnBridges(cfgM, rnnState(cfgM));
    }

    return {L, dWxh, dWhh, db, dWhy, dby};
  }

  /* ---- türev ağacı: her ∂L/∂X teriminin L'ye kadar TÜM zincirini gösteren tıklanabilir ağaç ---- */
  function buildRuGraph(){
    const n=ruLastNums; if(!n) return null;
    const g={};
    const add=(id,tex,sub,val,kids)=>{ g[id]={tex, sub, val:F(val), kids:kids||[]}; };

    add('dLdyhat', '\\dfrac{\\partial L}{\\partial \\hat y}=(\\hat y-y)', '('+F(n.yhat)+'-'+F(n.y,2)+')', n.dyhat, []);
    add('dyhatdzy', '\\dfrac{\\partial \\hat y}{\\partial z_y}=1', '1', 1, []);
    add('dLdzy', '\\dfrac{\\partial L}{\\partial z_y}=\\dfrac{\\partial L}{\\partial \\hat y}\\times\\dfrac{\\partial \\hat y}{\\partial z_y}', F(n.dyhat)+'×1', n.dyhat, ['dLdyhat','dyhatdzy']);
    add('dzydh3', '\\dfrac{\\partial z_y}{\\partial h_3}=W_{hy}', F(n.Why,2), n.Why, []);
    add('dh3dzh3', '\\dfrac{\\partial h_3}{\\partial z_h^{(3)}}=(1-h_3^2)', '(1-'+F(n.h3*n.h3)+')', 1-n.h3*n.h3, []);
    add('dLdzh3', '\\dfrac{\\partial L}{\\partial z_h^{(3)}}=\\dfrac{\\partial L}{\\partial z_y}\\times\\dfrac{\\partial z_y}{\\partial h_3}\\times\\dfrac{\\partial h_3}{\\partial z_h^{(3)}}', F(n.dyhat)+'×'+F(n.Why,2)+'×(1-'+F(n.h3*n.h3)+')', n.dz3, ['dLdzy','dzydh3','dh3dzh3']);

    const mk=(t,tPrev,dzhCur,hPrev,xCur)=>{
      add('dzh'+t+'dWxh', '\\dfrac{\\partial z_h^{('+t+')}}{\\partial W_{xh}}=x_'+t, F(xCur,2), xCur, []);
      add('dLdWxh'+t, '\\dfrac{\\partial L}{\\partial W_{xh}}\\Big|_{t='+t+'}=\\dfrac{\\partial L}{\\partial z_h^{('+t+')}}\\times\\dfrac{\\partial z_h^{('+t+')}}{\\partial W_{xh}}', F(dzhCur)+'×'+F(xCur,2), dzhCur*xCur, ['dLdzh'+t,'dzh'+t+'dWxh']);
      add('dzh'+t+'dWhh', '\\dfrac{\\partial z_h^{('+t+')}}{\\partial W_{hh}}=h_{'+tPrev+'}', F(hPrev,2), hPrev, []);
      add('dLdWhh'+t, '\\dfrac{\\partial L}{\\partial W_{hh}}\\Big|_{t='+t+'}=\\dfrac{\\partial L}{\\partial z_h^{('+t+')}}\\times\\dfrac{\\partial z_h^{('+t+')}}{\\partial W_{hh}}', F(dzhCur)+'×'+F(hPrev,2), dzhCur*hPrev, ['dLdzh'+t,'dzh'+t+'dWhh']);
    };
    mk(3,2,n.dz3,n.h2,n.x3);
    mk(2,1,n.dz2,n.h1,n.x2);
    mk(1,0,n.dz1,n.h0,n.x1);

    add('dzh3dh2', '\\dfrac{\\partial z_h^{(3)}}{\\partial h_2}=W_{hh}', F(n.Whh,2), n.Whh, []);
    add('dLdh2', '\\dfrac{\\partial L}{\\partial h_2}=\\dfrac{\\partial L}{\\partial z_h^{(3)}}\\times\\dfrac{\\partial z_h^{(3)}}{\\partial h_2}', F(n.dz3)+'×'+F(n.Whh,2), n.dz3*n.Whh, ['dLdzh3','dzh3dh2']);
    add('dh2dzh2', '\\dfrac{\\partial h_2}{\\partial z_h^{(2)}}=(1-h_2^2)', '(1-'+F(n.h2*n.h2)+')', 1-n.h2*n.h2, []);
    add('dLdzh2', '\\dfrac{\\partial L}{\\partial z_h^{(2)}}=\\dfrac{\\partial L}{\\partial h_2}\\times\\dfrac{\\partial h_2}{\\partial z_h^{(2)}}', F(n.dz3*n.Whh)+'×(1-'+F(n.h2*n.h2)+')', n.dz2, ['dLdh2','dh2dzh2']);

    add('dzh2dh1', '\\dfrac{\\partial z_h^{(2)}}{\\partial h_1}=W_{hh}', F(n.Whh,2), n.Whh, []);
    add('dLdh1', '\\dfrac{\\partial L}{\\partial h_1}=\\dfrac{\\partial L}{\\partial z_h^{(2)}}\\times\\dfrac{\\partial z_h^{(2)}}{\\partial h_1}', F(n.dz2)+'×'+F(n.Whh,2), n.dz2*n.Whh, ['dLdzh2','dzh2dh1']);
    add('dh1dzh1', '\\dfrac{\\partial h_1}{\\partial z_h^{(1)}}=(1-h_1^2)', '(1-'+F(n.h1*n.h1)+')', 1-n.h1*n.h1, []);
    add('dLdzh1', '\\dfrac{\\partial L}{\\partial z_h^{(1)}}=\\dfrac{\\partial L}{\\partial h_1}\\times\\dfrac{\\partial h_1}{\\partial z_h^{(1)}}', F(n.dz2*n.Whh)+'×(1-'+F(n.h1*n.h1)+')', n.dz1, ['dLdh1','dh1dzh1']);

    add('dLdWxhTot', '\\dfrac{\\partial L}{\\partial W_{xh}}=\\displaystyle\\sum_{t=1}^{3}\\dfrac{\\partial L}{\\partial W_{xh}}\\Big|_t', F(n.dWxh1)+'+'+F(n.dWxh2)+'+'+F(n.dWxh3), n.totWxh, ['dLdWxh1','dLdWxh2','dLdWxh3']);
    add('dLdWhhTot', '\\dfrac{\\partial L}{\\partial W_{hh}}=\\displaystyle\\sum_{t=1}^{3}\\dfrac{\\partial L}{\\partial W_{hh}}\\Big|_t', F(n.dWhh1)+'+'+F(n.dWhh2)+'+'+F(n.dWhh3), n.totWhh, ['dLdWhh1','dLdWhh2','dLdWhh3']);
    add('dLdbhTot', '\\dfrac{\\partial L}{\\partial b_h}=\\displaystyle\\sum_{t=1}^{3}\\dfrac{\\partial L}{\\partial z_h^{(t)}}', F(n.dz1)+'+'+F(n.dz2)+'+'+F(n.dz3), n.totBh, ['dLdzh1','dLdzh2','dLdzh3']);

    return g;
  }

  function renderDtNode(id, g, depth){
    const node=g[id]; if(!node) return '';
    const hasKids=node.kids && node.kids.length;
    const arrow = hasKids ? '<span class="dt-arrow">▸</span>' : '<span class="dt-arrow dt-leaf">•</span>';
    const kidsHtml = hasKids ? '<div class="dt-kids">'+node.kids.map(k=>renderDtNode(k,g,depth+1)).join('')+'</div>' : '';
    return '<div class="dt-node'+(depth===0?' open':'')+'">'
      + '<div class="dt-node-head">'+arrow+'<span class="eq">\\( '+node.tex+' \\) = <span style="color:var(--muted)">'+node.sub+'</span> = <span class="v">'+node.val+'</span></span></div>'
      + kidsHtml
      + '</div>';
  }

  function typesetMath(el){
    if(window.MathJax && MathJax.typesetPromise){
      try{ MathJax.typesetClear && MathJax.typesetClear([el]); }catch(e){}
      MathJax.typesetPromise([el]).catch(()=>{});
    }
  }

  document.addEventListener('click', (e)=>{
    const btn=e.target.closest('.dt-btn');
    if(btn){
      const treeEl=btn.parentElement.nextElementSibling;
      if(!treeEl || !treeEl.classList.contains('dt-tree')) return;
      if(treeEl.classList.contains('open')){
        treeEl.classList.remove('open'); treeEl.innerHTML=''; btn.classList.remove('on');
        return;
      }
      const g=buildRuGraph();
      if(!g || !g[btn.dataset.dt]) return;
      treeEl.innerHTML=renderDtNode(btn.dataset.dt, g, 0);
      treeEl.classList.add('open'); btn.classList.add('on');
      typesetMath(treeEl);
      return;
    }
    const head=e.target.closest('.dt-node-head');
    if(head){
      const node=head.parentElement;
      if(node && node.classList.contains('dt-node') && node.querySelector(':scope > .dt-kids')){
        node.classList.toggle('open');
      }
    }
  });

  /* ---- eğitim döngüsü: geri yayılımla kendini düzeltip minimuma insin (lineer regresyondaki gibi) ---- */
  const rcCostCv=$('rc_costCanvas');
  let rcIter=0, rcCostHist=[], rcTimer=null;
  const DEFAULTS={Wxh:0.4, Whh:0.3, b:0.1, Why:0.8, by:0.2};

  function drawRcCost(){
    if(!rcCostCv) return;
    const ctx=rcCostCv.getContext('2d');
    const W=rcCostCv.width, H=rcCostCv.height, PAD=30;
    ctx.clearRect(0,0,W,H);
    const n=rcCostHist.length;
    const xmax=Math.max(10,n-1), ymax=Math.max(...rcCostHist,0.0001)*1.15;
    ctx.strokeStyle='#1c2745'; ctx.lineWidth=1; ctx.fillStyle='#7d8aab'; ctx.font='10px Segoe UI';
    for(let j=0;j<=4;j++){ const py=(H-18)-(H-18-8)*(j/4); ctx.globalAlpha=.3; ctx.beginPath(); ctx.moveTo(PAD,py); ctx.lineTo(W-8,py); ctx.stroke(); ctx.globalAlpha=1;
      ctx.fillText(F(ymax*j/4,2), 2, py+3); }
    ctx.fillStyle='#6b7794'; ctx.fillText('iterasyon →', W-62, H-4);
    if(n<2) return;
    const X=v=>PAD+(W-PAD-8)*(v/xmax), Y=v=>(H-18)-(H-18-8)*(v/ymax);
    ctx.strokeStyle='#46c46a'; ctx.lineWidth=2; ctx.beginPath();
    rcCostHist.forEach((c,i)=>{ const px=X(i),py=Y(c); i?ctx.lineTo(px,py):ctx.moveTo(px,py); }); ctx.stroke();
    ctx.fillStyle='#46c46a'; ctx.beginPath(); ctx.arc(X(n-1),Y(rcCostHist[n-1]),3.5,0,7); ctx.fill();
  }
  function rcUpdateUI(L){
    const ie=$('rc_iter'); if(ie) ie.textContent=rcIter;
    const ce=$('rc_curcost'); if(ce) ce.textContent=F(L,4);
    drawRcCost();
  }
  // ---- adım adım oynatma: Geri Adım 1→2→3→4 kartlarını sırayla vurgula (Lineer Regresyondaki Adım 0-4 gibi) ----
  let rcPhase=0;
  const RC_PHASE_STEPS=['gAdim1','gAdim2','gAdim3','gAdim4'];
  function rcHighlight(n){
    RC_PHASE_STEPS.forEach((id,i)=>{ const el=document.getElementById(id); if(el) el.classList.toggle('active', i===n); });
  }
  function rcClearHighlight(){ RC_PHASE_STEPS.forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.remove('active'); }); }
  function rcTrainCommit(){
    const {L, dWxh, dWhh, db, dWhy, dby}=render();
    const alpha=parseFloat($('rc_alpha').value);
    const set=(id,val)=>{ const el=$(id); if(el) el.value=Math.max(-2,Math.min(2, val)).toFixed(4); };
    set('rc_Wxh', parseFloat($('rc_Wxh').value)-alpha*dWxh);
    set('rc_Whh', parseFloat($('rc_Whh').value)-alpha*dWhh);
    set('rc_b',   parseFloat($('rc_b').value)-alpha*db);
    set('rc_Why', parseFloat($('rc_Why').value)-alpha*dWhy);
    set('rc_by',  parseFloat($('rc_by').value)-alpha*dby);
    rcIter++; rcCostHist.push(L); if(rcCostHist.length>300) rcCostHist.shift();
    const {L:newL}=render();
    rcUpdateUI(newL);
  }
  // ▶ / ⏩ : her basışta/tik'te SADECE bir sonraki Geri Adım kartını vurgula; 4. adımda ağırlıklar gerçekten güncellenir
  function rcPhaseTick(){
    rcHighlight(rcPhase);
    if(rcPhase===RC_PHASE_STEPS.length-1) rcTrainCommit();
    rcPhase=(rcPhase+1)%RC_PHASE_STEPS.length;
  }
  function rcTrainStop(){ if(rcTimer){clearInterval(rcTimer);rcTimer=null;} const fb=$('rc_fast'); if(fb) fb.classList.remove('on'); }
  // kaydırıcıyı elle oynatınca: eğitimi durdur, sayacı sıfırla, ama ağırlıkları OLDUĞU GİBİ bırak (yeni başlangıç noktası)
  function rcSyncManual(){
    rcTrainStop(); rcIter=0; rcPhase=0; rcClearHighlight();
    const {L}=render();
    rcCostHist=[L];
    rcUpdateUI(L);
  }
  // ↺ düğmesi: ağırlıkları varsayılana döndür, sayacı sıfırla
  function rcTrainReset(){
    rcTrainStop(); rcIter=0; rcPhase=0; rcCostHist=[]; rcClearHighlight();
    Object.keys(DEFAULTS).forEach(k=>{ const el=$('rc_'+k); if(el) el.value=DEFAULTS[k]; });
    const {L}=render();
    rcCostHist.push(L);
    rcUpdateUI(L);
  }
  sliders.map(s=>'rc_'+s).forEach(id=>{
    const el=$(id); if(el) el.addEventListener('input', rcSyncManual);
  });
  ['rc_x','rc_hp','rc_y'].forEach(id=>{
    const el=$(id); if(el) el.addEventListener('input', rcSyncManual);
  });
  ['ru_x1','ru_x2','ru_x3','ru_y'].forEach(id=>{
    const el=$(id); if(el) el.addEventListener('input', rcSyncManual);
  });
  ['rcM2_futz','rcM2_islast','rcM2_x1','rcM2_x2','rcM2_x3','rcM2_y1','rcM2_y2','rcM2_y3','o_x1','o_y1','o_y2','o_y3','d_x1','d_x2','d_y3','d_y4'].forEach(id=>{
    const el=$(id); if(el) el.addEventListener('input', render);
  });
  const rcPlayBtn=$('rc_play'), rcFastBtn=$('rc_fast'), rcStopBtn=$('rc_stop'), rcResetBtn=$('rc_reset');
  if(rcPlayBtn) rcPlayBtn.addEventListener('click', ()=>{ rcTrainStop(); rcTrainCommit(); });
  if(rcFastBtn) rcFastBtn.addEventListener('click', ()=>{
    if(rcTimer){ rcTrainStop(); return; }
    rcFastBtn.classList.add('on');
    rcTimer=setInterval(rcTrainCommit, 300);
  });
  if(rcStopBtn) rcStopBtn.addEventListener('click', ()=>{ rcTrainStop(); rcClearHighlight(); });
  if(rcResetBtn) rcResetBtn.addEventListener('click', rcTrainReset);

  { const {L}=render(); rcCostHist.push(L); rcUpdateUI(L); }
})();

/* ---- 6️⃣ Bütün Resim: RNN türü seçici (Tek Hücre / many-to-one / many-to-many Tx=Ty / one-to-many / Tx≠Ty) — sadece o türün bütün resmi gösterilir; Simülasyon yalnız Tek Hücre ---- */
(function(){
  const btns=document.querySelectorAll('.rnn-type-btn');
  if(!btns.length) return;
  const typeNote=document.getElementById('rnnTypeNote');
  // "5️⃣ Bütün Resim" (eski adıyla rnn-fc-left/.ru-acc-row) artık Simülasyon'dan
  // çıkarılıp kendi aşamasına taşındı — sadece many-to-one'da içerik var,
  // diğer mimarilerde kısa bir not gösteriliyor (bkz. index.html).
  const bigPictureM2o=document.getElementById('rnnBigPictureM2o');
  const bigPictureM2m=document.getElementById('rnnBigPictureM2m');
  const bigPictureTek=document.getElementById('rnnBigPictureTek');
  const bigPictureO2m=document.getElementById('rnnBigPictureO2m');
  const bigPictureDec=document.getElementById('rnnBigPictureDec');
  const typeNoteHtml={
    tek:'<b>Tek Hücre</b> — tek bir RNN hücresinin ileri yolu ve geri yolu. Hücrenin içini adım adım yukarıdaki Simülasyon\'da kuruyoruz; burada bütün resmi, pop-up\'larıyla birlikte görürsün.',
    m2o:'<b>many-to-one</b> — bir dizi girdi → tek çıktı. Çıktı (ŷ) sadece SON adımda var; öncekiler sadece hafızayı (h) sonraki adıma taşır. Örnek: duygu analizi (cümle sonunda tek bir sınıf).',
    o2m:'<b>one-to-many</b> — TEK girdi → bir dizi çıktı. Girdi sadece t=1\'de verilir, sonraki adımlarda girdi yoktur; hücre hafızasından devam eder ve her adımda bir çıktı üretir. Örnek: müzik üretimi, görsel altyazı.',
    dec:'<b>many-to-many (T<sub>x</sub>≠T<sub>y</sub>)</b> — önce girdi dizisini oku (çıktı yok), sonra çıktı dizisini üret (girdi yok): encoder-decoder. Örnek: makine çevirisi.',
    m2mEq:'<b>many-to-many (T<sub>x</sub>=T<sub>y</sub>)</b> — her girdiye karşılık, AYNI adımda kendi çıktısı var. Her h<sub>t</sub>, gradyanı hem kendi çıktısından hem gelecekten (BPTT) alır. Örnek: isim varlık tanıma / NER (cümledeki her kelimeyi etiketlemek).'
  };
  btns.forEach(b=>{
    b.addEventListener('click', ()=>{
      btns.forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      const rt=b.dataset.rt;
      if(typeNote) typeNote.innerHTML=typeNoteHtml[rt]||'';
      document.querySelectorAll('[data-rtin].rc-inblk').forEach(e=>{ e.style.display=(e.dataset.rtin===rt)?'':'none'; });
      if(bigPictureM2o) bigPictureM2o.style.display = (rt==='m2o') ? 'block' : 'none';
      if(bigPictureM2m) bigPictureM2m.style.display = (rt==='m2mEq') ? 'block' : 'none';
      if(bigPictureTek) bigPictureTek.style.display = (rt==='tek') ? 'block' : 'none';
      if(bigPictureO2m) bigPictureO2m.style.display = (rt==='o2m') ? 'block' : 'none';
      if(bigPictureDec) bigPictureDec.style.display = (rt==='dec') ? 'block' : 'none';
    });
  });
})();

/* ---- many-to-one Geri Yayılım kartı: Wxh/Whh'e göre filtrele ---- */
(function(){
  const btns=document.querySelectorAll('.rnn-w-btn');
  const card=document.getElementById('ruBwd');
  if(!btns.length||!card) return;
  btns.forEach(b=>{
    b.addEventListener('click', ()=>{
      btns.forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      card.classList.remove('wshow-all','wshow-wxh','wshow-whh');
      card.classList.add('wshow-'+b.dataset.w);
    });
  });
})();

/* ---- many-to-one: ▶ İzle — t=3→2→1 sırayla vurgula (gerçek eğitim döngüsü olmadan, hafif adım-adım hissi) ---- */
(function(){
  const btn=document.getElementById('ruWatchBtn');
  const steps=Array.from(document.querySelectorAll('.ru-tstep'));
  if(!btn||!steps.length) return;
  let i=-1;
  function highlight(){
    steps.forEach((el,idx)=>el.classList.toggle('active', idx===i));
    btn.classList.toggle('on', i>=0);
    btn.textContent = i>=0 ? ('▶ t='+steps[i].dataset.t) : '▶ İzle';
  }
  btn.addEventListener('click', ()=>{
    i=(i+1)%(steps.length+1);
    if(i===steps.length) i=-1;
    highlight();
  });
})();

/* ---- many-to-one: ▶ İzle — Geri Adım 1→5 kartlarını sırayla vurgula ---- */
(function(){
  const btn=document.getElementById('mo5WatchBtn');
  const ids=['moAdim1','moAdim2','moAdim3','moAdim4','moAdim5'];
  if(!btn) return;
  let i=-1;
  function highlight(){
    ids.forEach((id,idx)=>{ const el=document.getElementById(id); if(el) el.classList.toggle('active', idx===i); });
    btn.classList.toggle('on', i>=0);
    btn.textContent = i>=0 ? ('▶ Adım '+(i+1)) : '▶ İzle';
  }
  btn.addEventListener('click', ()=>{
    i=(i+1)%(ids.length+1);
    if(i===ids.length) i=-1;
    highlight();
  });
})();

/* ---- many-to-many: ▶ İzle — Geri Adım 1→5 kartlarını sırayla vurgula ---- */
(function(){
  const btn=document.getElementById('m2mWatchBtn');
  const ids=['gAdimM2m1','gAdimM2m2','gAdimM2m3','gAdimM2m4','gAdimM2m5'];
  if(!btn) return;
  let i=-1;
  function highlight(){
    ids.forEach((id,idx)=>{ const el=document.getElementById(id); if(el) el.classList.toggle('active', idx===i); });
    btn.classList.toggle('on', i>=0);
    btn.textContent = i>=0 ? ('▶ Adım '+(i+1)) : '▶ İzle';
  }
  btn.addEventListener('click', ()=>{
    i=(i+1)%(ids.length+1);
    if(i===ids.length) i=-1;
    highlight();
  });
})();


/* ---- aktivasyon fonksiyonları explorer ---- */
(function(){
  const cv=document.getElementById('actCanvas'); if(!cv) return;
  const ctx=cv.getContext('2d');
  const zEl=document.getElementById('actZ');
  const F=(v,d=4)=>(isFinite(v)?v:0).toFixed(d);
  // canlı okuma: "başlık + sembolik formül + yerine konmuş sayılar" (MathJax)
  const LV=(label,sym,num)=>'<div class="afx-lv-h">'+label+'</div>\\[ '+sym+' \\]\\[ '+num+' \\]';

  const fns={
    sigmoid:{
      name:'Sigmoid  σ(z)', color:'#3a7afe',
      f:z=>1/(1+Math.exp(-z)),
      df:z=>{const s=1/(1+Math.exp(-z)); return s*(1-s);},
      info:`<b>σ(z) = 1 / (1 + e<sup>−z</sup>)</b> &nbsp;·&nbsp; Türev: <b>σ′ = σ(1−σ)</b><br>
            Aralık (0, 1) — olasılık gibi okunur. Türevi <b>en fazla 0.25</b> (z=0'da). Derin bir ağda bu 0.25'ler üst üste çarpılınca gradyan hızla söner → <b>vanishing gradient</b>. Ayrıca çıktısı 0-merkezli değil (hep pozitif). Bugün çoğunlukla yalnızca <b>çıkış katmanında</b> (ikili olasılık) kullanılır.`,
      work:z=>{const s=1/(1+Math.exp(-z)), zz=F(z,2);
        return LV('değer','\\sigma(z)=\\frac{1}{1+e^{-z}}',
                  '\\sigma('+zz+')=\\frac{1}{1+'+F(Math.exp(-z))+'}='+F(s))
             + LV('türev — bu noktadaki eğim','\\sigma\'(z)=\\sigma\\,(1-\\sigma)',
                  '\\sigma\'('+zz+')='+F(s)+'\\times'+F(1-s)+'='+F(s*(1-s)));}
    },
    tanh:{
      name:'Tanh', color:'#46c46a',
      f:z=>Math.tanh(z),
      df:z=>1-Math.tanh(z)*Math.tanh(z),
      info:`<b>tanh(z) = (e<sup>z</sup>−e<sup>−z</sup>) / (e<sup>z</sup>+e<sup>−z</sup>)</b> &nbsp;·&nbsp; Türev: <b>1 − tanh²(z)</b><br>
            Aralık (−1, 1) ve <b>0-merkezli</b> (sigmoid'e göre avantaj). Türevi <b>en fazla 1</b> (z=0'da). RNN'de gizli durumun standart aktivasyonu — ama uçlarda (|z| büyük) türev yine 0'a yaklaşır, o yüzden uzun dizilerde vanishing devam eder. BPTT'deki <b>(1 − h²)</b> tam olarak budur.`,
      work:z=>{const t=Math.tanh(z), zz=F(z,2);
        return LV('değer','\\tanh(z)=\\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}',
                  '\\tanh('+zz+')=\\frac{'+F(Math.exp(z))+'-'+F(Math.exp(-z))+'}{'
                  +F(Math.exp(z))+'+'+F(Math.exp(-z))+'}='+F(t))
             + LV('türev — bu noktadaki eğim','\\tanh\'(z)=1-\\tanh^{2}(z)',
                  '\\tanh\'('+zz+')=1-'+F(t*t)+'='+F(1-t*t));}
    },
    relu:{
      name:'ReLU', color:'#f0a032',
      f:z=>Math.max(0,z),
      df:z=>z>0?1:0,
      info:`<b>ReLU(z) = max(0, z)</b> &nbsp;·&nbsp; Türev: <b>z &gt; 0 ise 1, değilse 0</b><br>
            Basit ve hesaplaması ucuz. Pozitif bölgede türev <b>tam 1</b> → gradyan sönmez; derin ağların favorisi. Riski: bir nöronun girdisi hep negatif kalırsa türev sürekli 0 olur ve nöron <b>"ölür"</b> (artık öğrenmez). Bunu Leaky ReLU hafifletir.`,
      work:z=>{const r=Math.max(0,z), zz=F(z,2), k=(z===0);
        return LV('değer','\\mathrm{ReLU}(z)=\\max(0,\\,z)',
                  '\\mathrm{ReLU}('+zz+')=\\max(0,\\,'+zz+')='+F(r))
             + LV(k?'türev — TAM KÖŞEDESİN':'türev — bu noktadaki eğim',
                  '\\mathrm{ReLU}\'(z)=\\begin{cases}1,&z>0\\\\0,&z<0\\end{cases}',
                  k ? '\\mathrm{ReLU}\'(0)=\\text{tanımsız}\\;\\;(\\text{soldan }0,\\;\\text{sağdan }1)'
                    : '\\mathrm{ReLU}\'('+zz+')='+(z>0?'1':'0'))
             + (k?'<div class="afx-note">🔎 Sol taraftan gelen eğim 0, sağdan gelen 1 — '
                  +'eşit olmadıkları için \\(z=0\\)\'da türev <b>yok</b>. Limit kutusundaki '
                  +'köşe tartışması tam olarak bu nokta.</div>':'');}
    },
    leaky:{
      name:'Leaky ReLU', color:'#e06a6a',
      f:z=>z>0?z:0.01*z,
      df:z=>z>0?1:0.01,
      info:`<b>Leaky ReLU(z) = (z &gt; 0) ? z : 0.01·z</b> &nbsp;·&nbsp; Türev: <b>(z &gt; 0) ? 1 : 0.01</b><br>
            ReLU'nun "ölü nöron" sorununu çözmek için negatif tarafa <b>küçük bir eğim</b> (0.01) verir. Böylece z &lt; 0'da bile minik de olsa gradyan akmaya devam eder, nöron tamamen susmaz.`,
      work:z=>{const r=z>0?z:0.01*z, zz=F(z,2), k=(z===0);
        return LV('değer','\\mathrm{Leaky}(z)=\\begin{cases}z,&z>0\\\\0.01\\,z,&z\\le 0\\end{cases}',
                  '\\mathrm{Leaky}('+zz+')='+(z>0?zz:('0.01\\times'+zz))+'='+F(r))
             + LV(k?'türev — TAM KÖŞEDESİN':'türev — bu noktadaki eğim',
                  '\\mathrm{Leaky}\'(z)=\\begin{cases}1,&z>0\\\\0.01,&z<0\\end{cases}',
                  k ? '\\mathrm{Leaky}\'(0)=\\text{tanımsız}\\;\\;(\\text{soldan }0.01,\\;\\text{sağdan }1)'
                    : '\\mathrm{Leaky}\'('+zz+')='+(z>0?'1':'0.01'))
             + (k?'<div class="afx-note">🔎 Negatif taraf artık 0 değil 0.01 — ama sağdaki 1 ile '
                  +'hâlâ eşit değil. Leaky ReLU <b>ölü nöronu</b> çözer, <b>köşeyi</b> çözmez.</div>':'');}
    }
  };
  let cur='sigmoid';

  const W=cv.width, H=cv.height;
  const gx0=36, gx1=W-12, gy0=12, gy1=H-22;
  const ZMIN=-6, ZMAX=6, YMIN=-1.4, YMAX=3.2;
  const X=z=>gx0+(gx1-gx0)*(z-ZMIN)/(ZMAX-ZMIN);
  const Y=v=>gy1-(gy1-gy0)*(v-YMIN)/(YMAX-YMIN);

  function curve(fn,which){
    ctx.beginPath();
    for(let i=0;i<=300;i++){ const z=ZMIN+(ZMAX-ZMIN)*i/300; const v=which==='f'?fn.f(z):fn.df(z); const px=X(z), py=Y(v); i?ctx.lineTo(px,py):ctx.moveTo(px,py); }
    ctx.stroke();
  }
  function draw(){
    const fn=fns[cur];
    ctx.clearRect(0,0,W,H);
    // ızgara
    ctx.strokeStyle='#1c2745'; ctx.lineWidth=1;
    for(let z=ZMIN; z<=ZMAX; z++){ ctx.beginPath(); ctx.moveTo(X(z),gy0); ctx.lineTo(X(z),gy1); ctx.stroke(); }
    for(let v=Math.ceil(YMIN); v<=YMAX; v++){ ctx.beginPath(); ctx.moveTo(gx0,Y(v)); ctx.lineTo(gx1,Y(v)); ctx.stroke(); }
    // eksenler
    ctx.strokeStyle='#556182'; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(gx0,Y(0)); ctx.lineTo(gx1,Y(0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(0),gy0); ctx.lineTo(X(0),gy1); ctx.stroke();
    // türev (kesik)
    ctx.setLineDash([5,4]); ctx.strokeStyle='#95a2c2'; ctx.lineWidth=1.6; curve(fn,'df'); ctx.setLineDash([]);
    // fonksiyon (düz)
    ctx.strokeStyle=fn.color; ctx.lineWidth=2.6; curve(fn,'f');
    // tanjant
    const z0=parseFloat(zEl.value), v0=fn.f(z0), sl=fn.df(z0);
    ctx.strokeStyle='#ffd24a'; ctx.lineWidth=1.6; ctx.setLineDash([3,3]);
    ctx.beginPath(); const za=z0-1.7, zb=z0+1.7;
    ctx.moveTo(X(za),Y(v0+sl*(za-z0))); ctx.lineTo(X(zb),Y(v0+sl*(zb-z0))); ctx.stroke(); ctx.setLineDash([]);
    // nokta
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(X(z0),Y(v0),5,0,7); ctx.fill();
    ctx.strokeStyle=fn.color; ctx.lineWidth=2; ctx.stroke();
    // efsane
    ctx.font='11px Segoe UI';
    ctx.fillStyle=fn.color; ctx.fillText('g(z)', gx1-92, gy0+12);
    ctx.fillStyle='#95a2c2'; ctx.fillText('g′(z) türev', gx1-92, gy0+28);
    ctx.fillStyle='#ffd24a'; ctx.fillText('tanjant: eğim = g′(z0) = '+F(sl,3), gx0+6, gy1-8);
  }
  // canlı okuma MathJax ile basiliyor; slider suruklenirken her "input"ta
  // typeset cagirmamak icin rAF ile birlestiriyoruz (bkz. #tzSigLive deseni).
  let tsQ=null;
  function typesetLive(el){
    if(tsQ) return;
    tsQ=requestAnimationFrame(()=>{
      tsQ=null;
      if(window.MathJax && MathJax.typesetPromise){
        try{ MathJax.typesetClear && MathJax.typesetClear([el]); }catch(e){}
        MathJax.typesetPromise([el]).catch(()=>{});
      }
    });
  }
  function update(){
    const fn=fns[cur];
    const work=document.getElementById('actWork');
    document.getElementById('actZv').textContent=F(parseFloat(zEl.value),1);
    document.getElementById('actName').textContent=fn.name;
    document.getElementById('actInfo').innerHTML=fn.info;
    work.innerHTML=fn.work(parseFloat(zEl.value));
    typesetLive(work);
    // secilen fonksiyonun turev+limit anlatimini goster, digerlerini gizle
    document.querySelectorAll('#model-aktivasyon .afx-src').forEach(el=>{
      el.style.display = (el.dataset.fn===cur) ? '' : 'none';
    });
    draw();
  }
  document.querySelectorAll('.act-sel').forEach(b=>{
    b.addEventListener('click',()=>{
      cur=b.dataset.fn;
      document.querySelectorAll('.act-sel').forEach(x=>{ x.style.background='var(--panel)'; x.style.color='var(--text)'; x.style.border='1px solid var(--line)'; });
      b.style.background='var(--blue)'; b.style.color='#fff'; b.style.border='none';
      update();
    });
  });
  zEl.addEventListener('input',update);
  update();
})();

/* ---- aktivasyon açıklama kutularını (.afx) yuvalarına klonla ----
   Türev + limit anlatımı TEK yerde yazılı: #model-aktivasyon içindeki
   .afx-src blokları. Yapı Taşları'ndaki (ytmod-6/7/8) .afx-mount yuvaları
   bunların birer kopyasını alır — içerik iki yerde ayrı ayrı yazılmaz,
   tek kaynaktan çoğalır. Klonlarda id yok (çift id riski yok) ve
   .afx-src sınıfı sökülür ki fonksiyon seçicinin göster/gizle mantığı
   sadece asıl blokları hedeflesin. */
(function(){
  function mount(){
    const targets=[];
    document.querySelectorAll('.afx-mount').forEach(m=>{
      if(m.dataset.mounted) return;
      const src=document.querySelector('.afx-src[data-fn="'+m.dataset.fn+'"]');
      if(!src) return;
      const c=src.cloneNode(true);
      c.classList.remove('afx-src');
      c.style.display='';
      m.appendChild(c);
      m.dataset.mounted='1';
      targets.push(m);
    });
    // Klon MathJax'ten ONCE alindiysa ham \[..\] tasir; sonra alindiysa
    // zaten islenmis SVG'yi tasir (global MJX cache'e id ile baglanir, calisir).
    // Ilk ihtimale karsi acikca typeset ediyoruz — ikincisinde zararsiz.
    if(targets.length && window.MathJax && MathJax.typesetPromise){
      MathJax.typesetPromise(targets).catch(()=>{});
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  // MathJax gec yuklenirse (async) bir kez daha dene
  if(window.MathJax && MathJax.startup && MathJax.startup.promise){
    MathJax.startup.promise.then(mount).catch(()=>{});
  }
})();

/* ---- sol panelden model seçimi ---- */
(function(){
  document.querySelectorAll('.navbtn').forEach(b=>{
    b.addEventListener('click', ()=>{
      document.querySelectorAll('.navbtn').forEach(x=>x.classList.remove('active'));
      document.querySelectorAll('.model').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      const el=document.getElementById('model-'+b.dataset.model);
      if(el) el.classList.add('active');
      if(!document.getElementById('ilk-ders-gorunumu')) window.scrollTo({top:0, behavior:'smooth'});
    });
  });
})();

/* ---- Bir dersin belirli aşamasına/bölümüne git (alt dersler, Yol Haritası, sol bar) ---- */
window.__goStage=function(tab, st, sel){
  const cur=document.querySelector('.model.active');
  if(!cur || cur.id!=='model-'+tab){ const t=document.querySelector('.navbtn[data-model="'+tab+'"]'); if(t) t.click(); }
  setTimeout(()=>{
    const m=document.getElementById('model-'+tab); if(!m) return;
    let el=sel? m.querySelector(sel) : null, cl=st? m.querySelector('.tpl-cl[data-stage="'+st+'"]') : null;
    if(el && !cl) cl=el.closest('.tpl-cl');
    if(cl){ const h=cl.querySelector(':scope > .tpl-head'); if(h && h.classList.contains('closed')) h.click(); }
    (el||cl||m).scrollIntoView({behavior:'smooth', block:'start'});
  },150);
};

/* ---- Stanford-tarzı bölüm alt-navigasyonu + scroll-spy ---- */
(function(){
  const sb=document.querySelector('.sidebar'); if(!sb) return;
  const nav=document.createElement('div'); nav.className='subnav';
  let heads=[], links=[];
  let lastModel=null, subnavOpen=true;
  function build(){
    const model=document.querySelector('.model.active'); if(!model) return;
    const tab=model.id.replace(/^model-/,'');
    const stages=[...model.querySelectorAll('.tpl-cl')].filter(c=>!c.parentElement.closest('.tpl-cl'));
    let hs;
    links=[]; nav.innerHTML='';
    if(stages.length){
      hs=stages;
      stages.forEach(c=>{
        const h=c.querySelector(':scope > .tpl-head'), sp=h&&h.querySelector('span');
        const a=document.createElement('a'); a.className='sn-stage';
        a.textContent=((sp||h||c).textContent).replace(/BOŞ — eklenebilir/,'').replace(/\s+/g,' ').trim(); a.title=a.textContent;
        a.addEventListener('click',()=>{ if(h&&h.classList.contains('closed')) h.click(); c.scrollIntoView({behavior:'smooth', block:'start'}); });
        nav.appendChild(a); links.push(a);
      });
    } else {
      hs=[...model.querySelectorAll('.sechead')];
      if(!hs.length) hs=[...model.querySelectorAll('.pts > h3')];
      hs.forEach((h,i)=>{
        if(!h.id) h.id='sh-'+model.id+'-'+i;
        const a=document.createElement('a');
        a.textContent=h.textContent.replace(/\s+/g,' ').trim();
        a.addEventListener('click',()=>{ h.scrollIntoView({behavior:'smooth', block:'start'}); });
        nav.appendChild(a); links.push(a);
      });
    }
    heads=hs;
    const api=window.__ttAPI, node=api && api.NODES.find(n=>n.tab===tab && n.alt && n.alt.length);
    sb.querySelectorAll('.navbtn.sb-altbtn').forEach(x=>x.classList.toggle('sb-altshow', x.dataset.model===tab || x.dataset.altparent===tab));
    const alts=node ? node.alt.filter(al=>!(al.tab && al.tab!==tab && sb.querySelector('.navbtn[data-model="'+al.tab+'"]'))) : [];   // kendi düğmesi olan alt ders zaten altta görünüyor
    if(alts.length){
      const lb=document.createElement('div'); lb.className='sn-altlbl'; lb.textContent='📎 Alt dersler'; nav.appendChild(lb);
      alts.forEach(al=>{
        const a=document.createElement('a'); a.className='sn-alt'; a.textContent=al.nm;
        a.addEventListener('click',()=>window.__goStage(al.tab||tab, al.st, al.sel));
        nav.appendChild(a);
      });
    }
    const btn=sb.querySelector('.navbtn.active');
    if(btn) btn.insertAdjacentElement('afterend', nav);
    nav.classList.toggle('show', hs.length>0 && subnavOpen);
    spy();
  }
  function spy(){
    if(!heads.length) return;
    const y=140;
    let cur=0;
    heads.forEach((h,i)=>{ if(h.getBoundingClientRect().top<=y) cur=i; });
    links.forEach((a,i)=>a.classList.toggle('cur', i===cur));
  }
  let lastSpy=0;
  window.addEventListener('scroll',()=>{ const n=Date.now(); if(n-lastSpy>80){ lastSpy=n; spy(); } });
  document.querySelectorAll('.navbtn').forEach(b=>b.addEventListener('click',()=>{
    const m=b.dataset.model;
    if(m===lastModel){ subnavOpen=!subnavOpen; } else { subnavOpen=true; lastModel=m; }
    setTimeout(build,40);
  }));
  build();
})();

/* ---- 3b1b-tarzı: türev = eğimin izi (animasyonlu) ---- */
(function(){
  const cv=document.getElementById('dTrace'); if(!cv) return;
  const ctx=cv.getContext('2d');
  const playB=document.getElementById('dPlay');
  const scrub=document.getElementById('dScrub');
  const read=document.getElementById('dRead');
  const Fm=(v,d=2)=>(isFinite(v)?v:0).toFixed(d);
  const funcs={
    par:{f:x=>x*x/4, df:x=>x/2, lbl:'f(x) = x²/4', dlbl:"f'(x) = x/2", yT:[-0.4,4.3], yB:[-2.3,2.3]},
    sig:{f:x=>1/(1+Math.exp(-x)), df:x=>{const s=1/(1+Math.exp(-x)); return s*(1-s);}, lbl:'σ(x)', dlbl:"σ'(x) = σ(1−σ)", yT:[-0.12,1.15], yB:[-0.04,0.3]},
    tanh:{f:x=>Math.tanh(x), df:x=>1-Math.tanh(x)*Math.tanh(x), lbl:'tanh(x)', dlbl:"tanh'(x) = 1−tanh²", yT:[-1.25,1.25], yB:[-0.12,1.15]}
  };
  let cur='par', X=-4, playing=true, last=null;
  const W=cv.width, H=cv.height, PL=46, PR=14;
  const T={y0:16,y1:238}, B={y0:272,y1:454};
  const XMIN=-4, XMAX=4;
  const px=x=>PL+(W-PL-PR)*(x-XMIN)/(XMAX-XMIN);
  const yPix=(v,yr,a)=>a.y1-(a.y1-a.y0)*(v-yr[0])/(yr[1]-yr[0]);

  function panel(a,yr){
    ctx.fillStyle='#0c1224'; ctx.fillRect(PL,a.y0,W-PL-PR,a.y1-a.y0);
    ctx.strokeStyle='#17203a'; ctx.lineWidth=1;
    for(let gx=XMIN; gx<=XMAX; gx++){ ctx.beginPath(); ctx.moveTo(px(gx),a.y0); ctx.lineTo(px(gx),a.y1); ctx.stroke(); }
    if(yr[0]<0 && yr[1]>0){ ctx.strokeStyle='#465273'; ctx.beginPath(); ctx.moveTo(PL,yPix(0,yr,a)); ctx.lineTo(W-PR,yPix(0,yr,a)); ctx.stroke(); }
    ctx.strokeStyle='#334063'; ctx.strokeRect(PL,a.y0,W-PL-PR,a.y1-a.y0);
  }
  function path(g,yr,a,col,w,xa,xb){
    if(xb<=xa) return;
    ctx.strokeStyle=col; ctx.lineWidth=w; ctx.beginPath();
    const N=220;
    for(let i=0;i<=N;i++){ const x=xa+(xb-xa)*i/N; const Y=yPix(g(x),yr,a); i?ctx.lineTo(px(x),Y):ctx.moveTo(px(x),Y); }
    ctx.stroke();
  }
  function dot(x,y,col,r){ ctx.fillStyle=col; ctx.beginPath(); ctx.arc(x,y,r||4.5,0,7); ctx.fill(); }

  function draw(){
    const fn=funcs[cur];
    ctx.clearRect(0,0,W,H);
    panel(T,fn.yT); panel(B,fn.yB);
    // f: soluk tam eğri + üstüne katedilen kısım parlak
    path(fn.f,fn.yT,T,'rgba(58,122,254,0.35)',2,XMIN,XMAX);
    path(fn.f,fn.yT,T,'#3a7afe',2.6,XMIN,X);
    // türev: sadece katedilen kısım (iz)
    path(fn.df,fn.yB,B,'#46c46a',2.6,XMIN,X);
    const y0=fn.f(X), m=fn.df(X);
    // panolar arası bağlantı
    ctx.setLineDash([3,4]); ctx.strokeStyle='#556182'; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(px(X),yPix(y0,fn.yT,T)); ctx.lineTo(px(X),yPix(m,fn.yB,B)); ctx.stroke();
    ctx.setLineDash([]);
    // tanjant
    const dx=0.9;
    ctx.strokeStyle='#ffd24a'; ctx.lineWidth=2.4;
    ctx.beginPath();
    ctx.moveTo(px(X-dx),yPix(y0-m*dx,fn.yT,T));
    ctx.lineTo(px(X+dx),yPix(y0+m*dx,fn.yT,T));
    ctx.stroke();
    // noktalar
    dot(px(X),yPix(y0,fn.yT,T),'#fff',5); ctx.strokeStyle='#3a7afe'; ctx.lineWidth=2; ctx.stroke();
    dot(px(X),yPix(m,fn.yB,B),'#46c46a',5);
    // etiketler
    ctx.font='12px Segoe UI';
    ctx.fillStyle='#3a7afe'; ctx.fillText(fn.lbl, PL+8, T.y0+16);
    ctx.fillStyle='#46c46a'; ctx.fillText(fn.dlbl+'   ← eğimin izi', PL+8, B.y0+16);
    ctx.fillStyle='#ffd24a'; ctx.fillText('tanjant eğimi = '+Fm(m,3), W-PR-150, T.y0+16);
    read.innerHTML='x = <b>'+Fm(X)+'</b> &nbsp;&nbsp; f(x) = <b style="color:#3a7afe">'+Fm(y0,3)+'</b> &nbsp;&nbsp; eğim f′(x) = <b style="color:#46c46a">'+Fm(m,3)+'</b>';
  }
  function frame(t){
    if(last===null) last=t;
    const dt=(t-last)/1000; last=t;
    if(playing){
      X+=Math.min(dt,0.1)*1.5; if(X>XMAX) X=XMIN;
      scrub.value=X; draw();
    }
    requestAnimationFrame(frame);
  }
  playB.addEventListener('click',()=>{
    playing=!playing;
    playB.textContent=playing?'⏸ Durdur':'▶ Oynat';
  });
  scrub.addEventListener('input',()=>{
    playing=false; playB.textContent='▶ Oynat';
    X=parseFloat(scrub.value); draw();
  });
  document.querySelectorAll('.dfn-sel').forEach(b=>{
    b.addEventListener('click',()=>{
      cur=b.dataset.f; X=XMIN; scrub.value=X;
      document.querySelectorAll('.dfn-sel').forEach(x=>{ x.style.background='var(--panel)'; x.style.color='var(--text)'; x.style.border='1px solid var(--line)'; });
      b.style.background='var(--blue)'; b.style.color='#fff'; b.style.border='none';
      draw();
    });
  });
  draw();
  requestAnimationFrame(frame);
})();

/* ---- Gerçek hayat kartları: tıkla → örnek işlem aç/kapat ---- */
(function(){
  const m=document.getElementById('model-matematik'); if(!m) return;
  m.querySelectorAll('.ex-card.has-example').forEach(card=>{
    card.addEventListener('click',()=>{ card.classList.toggle('open'); });
  });
})();

/* ---- Yapı Taşları: açılan her kategorinin sonuna "sonraki konu" şeridi ----
   HTML'e elle 6 blok eklemek yerine, kategori sırasından otomatik üretiliyor;
   kategoriler ileride yeniden sıralanırsa/eklenirse kendini günceller. */
(function(){
  const grid=document.querySelector('#model-matematik .cat-grid'); if(!grid) return;
  const cats=[...grid.querySelectorAll(':scope > .acc-category')];
  cats.forEach((cat,i)=>{
    const body=cat.querySelector(':scope > .acc-body'); if(!body) return;
    if(body.querySelector(':scope > .cat-next')) return;
    const strip=document.createElement('div');
    strip.className='cat-next';
    const next=cats[i+1];
    if(next){
      const t=next.querySelector('.cat-title');
      const nm=t ? t.textContent.replace('▸','').trim() : 'Sonraki konu';
      strip.style.setProperty('--cat-next-color', next.style.getPropertyValue('--cat-color')||'var(--accent)');
      const lbl=document.createElement('span');
      lbl.className='cn-label'; lbl.textContent='SONRAKİ KONU';
      const btn=document.createElement('button');
      btn.className='cn-link'; btn.textContent=nm+'  →';
      btn.addEventListener('click',()=>{
        cat.classList.remove('open');
        next.classList.add('open');
        const h=next.querySelector(':scope > .acc-head');
        if(h) h.scrollIntoView({behavior:'smooth', block:'start'});
      });
      strip.appendChild(lbl); strip.appendChild(btn);
    }else{
      const lbl=document.createElement('span');
      lbl.className='cn-label'; lbl.textContent='SON KONU';
      const done=document.createElement('span');
      done.className='cn-link'; done.style.cursor='default';
      done.textContent='🎉 Yapı Taşları bitti — Yol Haritası\'ndan işaretlemeyi unutma';
      strip.appendChild(lbl); strip.appendChild(done);
    }
    body.appendChild(strip);
  });
})();

/* ---- Khan-tarzı alıştırma: ipucu → çözüm + ilerleme ---- */
(function(){
  const m=document.getElementById('model-matematik'); if(!m) return;
  m.querySelectorAll('.acc').forEach(acc=>{
    const hint=acc.querySelector('.hint-body'), sol=acc.querySelector('.sol-body');
    if(!sol) return;
    const hb=acc.querySelector('.hintbtn'), sb=acc.querySelector('.solbtn');
    if(hb) hb.addEventListener('click',()=>{ hint.style.display = hint.style.display==='none' ? 'block' : 'none'; });
    if(sb) sb.addEventListener('click',()=>{
      sol.style.display='block'; sb.style.opacity='0.5';
      if(!acc.dataset.solved){
        acc.dataset.solved='1';
        const box=acc.closest('.pts'); if(!box) return;
        const chip=box.querySelector('.mprog'); if(!chip) return;
        const n=box.querySelectorAll('.acc[data-solved]').length;
        chip.textContent=n+'/'+chip.dataset.total+' çözüldü';
        if(n>=+chip.dataset.total){ chip.style.background='var(--green)'; chip.style.color='#0b2a12'; chip.style.borderColor='var(--green)'; chip.textContent='✓ '+chip.textContent; }
      }
    });
  });
})();

/* ---- Yol Haritası: tech tree (v3: yatay + aşamalar + Keşif Defteri) ---- */
(function(){
  const svg=document.getElementById('techSvg'); if(!svg) return;
  const info=document.getElementById('techInfo');
  const prog=document.getElementById('techProg');

  const NODES=[
    {id:'mat',  nm:'🧱 Yapı Taşları', tier:0, v:50, pre:[], tab:'matematik',
      d:'e sayısı, logaritma, türev, zincir/bölüm kuralı, kısmi türev, istatistik ve trigonometri. Her şeyin dişli yatağı — bütün çarklar buradan güç alır.',
      sci:'Kalkülüs: Newton & Leibniz (1670\'ler, birbirinden bağımsız). e sayısı: Jacob Bernoulli bileşik faiz limitinde buldu (1683); adını, notasyonunu ve teorisini Euler verdi (1727).',
      real:[['💰','Bileşik faiz & finans matematiği'],['🦠','Salgın/nüfus modelleri (üstel yayılım, R₀)'],['☢️','Radyoaktif tarihleme (karbon-14)'],['🚀','Fizik & mühendisliğin tamamı (değişim = türev)']],
      sub:['e sayısı ve üstel kurallar','Logaritma & doğal log (ln)','Türev: tanım + kuvvet kuralı','Zincir kuralı','Bölüm kuralı → σ(1−σ)','Kısmi türev & gradyan','İstatistik: ortalama/varyans/normal dağılım/çapraz entropi','Trigonometri: sin/cos, birim çember → Positional Encoding']},
    {id:'vek',  nm:'🧮 Vektör & Nokta Çarpım', tier:4, v:75, pre:['mat'], tab:'vektor',
      d:'Yön + büyüklük = vektör. Nokta çarpım = iki vektörün ne kadar aynı yöne baktığı — attention skorlarının tek satırlık sırrı.',
      sci:'Hamilton kuaterniyonları köprüde yürürken buldu ve formülü taşa kazıdı (1843). Grassmann vektör uzayını yazdı, kimse okumadı. Bugünkü sade "nokta çarpım" dili Gibbs\'in Yale ders notlarından (1880\'ler).',
      real:[['🧭','GPS & navigasyon (konum=vektör)'],['🎮','Oyun grafikleri: aydınlanma = nokta çarpım'],['🔍','Benzerlik araması: öneri, yüz tanıma'],['🎯','Attention skorları: QKᵀ']],
      sub:['Vektör: ok + sayı listesi','Nokta çarpım: cebir & geometri','Cosine benzerliği','Matris = vektör rafı → QKᵀ','Kendini test (4 soru)']},
    {id:'lin',  nm:'📈 Lineer Regresyon', tier:1, v:26, pre:['mat'], tab:'linreg',
      d:'Gradyan alçalma + maliyet + türevle öğrenme. "Öğrenmek = yokuş aşağı yürümek" fikrinin en yalın hali.',
      sci:'En küçük kareler: Legendre (1805) & Gauss (1809). Gauss, kaybolan Ceres asteroidinin yörüngesini bu yöntemle hesaplayıp gökbilimcilere yeniden buldurdu — yöntemin ilk büyük zaferi.',
      real:[['📊','İstatistik & ekonometri (tahmin)'],['🌡️','Trend analizi: iklim, satış, fiyat'],['🧭','Tüm ML\'in atası: model+maliyet+optimizasyon kalıbı']],
      sub:['Hipotez h(x)=Θ₀+Θ₁x','Maliyet fonksiyonu E','Kısmi türev ispatları (zincir + limit)','Güncelleme kuralı + α','Canlı simülasyonla oynadım','Kendini test (5 soru)']},
    {id:'akt',  nm:'📊 Aktivasyon Fonksiyonları', tier:1, v:74, pre:['mat'], tab:'aktivasyon',
      d:'Sigmoid/tanh/ReLU eğrileri ve türevleri. Geri yayılımda her çarktan geçen "kur" (yerel türev) burada belirlenir.',
      sci:'Sigmoid (lojistik eğri): Verhulst, nüfus büyümesi için (1838). tanh: hiperbolik fonksiyonlar, Lambert (1768). ReLU\'nun derin ağlardaki zaferi: Glorot & Bengio (2011).',
      real:[['🧠','Yapay nöronun "ateşleme" modeli'],['⚕️','Lojistik regresyon: tıpta risk tahmini'],['🛡️','Olasılık çıktısı: spam/dolandırıcılık tespiti']],
      sub:['Euler (e) hikâyesi → sigmoid','Sigmoid & türevi σ(1−σ)','tanh & türevi 1−tanh²','ReLU / Leaky + ölü nöron','Zincir kuralı canlı (dişli)','Kendini test (4 soru)']},
    {id:'xor',  nm:'🧩 XOR Problemi', tier:2, v:30, pre:['akt'], tab:'xor',
      d:'Tek bir doğrunun çözemediği en basit problem. Perceptron\'u durduran duvar — ve iki nöronun o duvarı nasıl aştığı. Lineer modelden sinir ağına geçişin tam kırılma noktası.',
      sci:'Rosenblatt\'ın Perceptron\'u (1958) manşet oldu; Minsky & Papert "Perceptrons" kitabında (1969) tek katmanın XOR\'u çözemeyeceğini kanıtlayınca alan 15 yıl dondu. Duvarı aşan fikir — çok katman + geri yayılım — 1986\'da geldi (Rumelhart, Hinton & Williams).',
      real:[['🚨','Dolandırıcılık tespiti: "ya A ya B ama ikisi birden değil" desenleri'],['⚕️','Tıpta etkileşimli risk (iki ilaç ayrı ayrı güvenli, birlikte değil)'],['🖼️','Görüntü tanıma: hiçbir sınıf düz çizgiyle ayrılmaz'],['🧬','Derin öğrenmenin var olma sebebi: doğrusal-olmayan sınırlar']],
      sub:['XOR nedir, neden tek çizgi yetmez','h₁=OR, h₂=AND ayrıştırması','y = h₁ VE (DEĞİL h₂) çözümü','Yeni uzayda lineer ayrılabilirlik','Elle 1 epoch: ileri → hata → gradyan → güncelle','Kendini test (5 soru)']},
    {id:'nn',   nm:'🧠 Neural Network', tier:2, v:62, pre:['lin','xor'], tab:'neural',
      d:'Tek nörondan çok katmanlı ağa: ağırlık matrisi W, ileri yayılım ve geri yayılımın genel hali — "ağırlıklar kendi kendine nasıl öğrenir?" sorusunun cevabı. RNN\'in üzerine kurulduğu temel katman.',
      sci:'Perceptron: Rosenblatt (1958) tek katmanla başladı, XOR duvarına çarpıp donduruldu (Minsky & Papert, 1969). Çok katmanlı ağları gerçekten eğitilebilir yapan geri yayılım: Rumelhart, Hinton & Williams (1986).',
      real:[['🖼️','Görüntü sınıflandırma (CNN\'lerin atası)'],['🏦','Kredi/risk skorlama modelleri'],['🎮','Oyun AI karar ağları']],
      sub:['Tek nöron → katman → W matrisi','İleri yayılım (seçili nokta, adım adım)','Geri yayılım: 4 adım','Güncelle + eğit: ağ XOR\'u kendi buluyor','Kendini test']},
    {id:'opt',  nm:'⚡ Optimizerlar', tier:3, v:4, pre:['nn'], tab:'opt',
      d:'Düz gradyan inişinden bugünün varsayılanına: mini-batch (SGD), momentum ve Adam. Aynı eğimle daha hızlı ve dengeli inmenin yolları — ve öğrenme hızı takvimi.',
      sci:'Gradyan inişi: Cauchy (1847). Stokastik yaklaşım: Robbins & Monro (1951). Momentum ("ağır top"): Polyak (1964). Adam: Kingma & Ba (2014). AdamW: Loshchilov & Hutter (2017).',
      real:[['🤖','LLM eğitimi: AdamW + ısınma + kosinüs takvimi'],['🖼️','Görüntü ağları: SGD + momentum'],['⚡','Mini-batch: GPU\'nun paralel gücü']],
      sub:['Mini-batch ve SGD','Momentum','Adam (m ve v)','Öğrenme hızı takvimi','Hız ↔ güvenilirlik (Örnek 1)']},
    {id:'ovf',  nm:'🎯 Aşırı Öğrenme', tier:3, v:7, pre:['opt'], tab:'ovf',
      d:'Ezber mi öğrenme mi? Eğitim / doğrulama / test ayrımı, eksik ↔ aşırı öğrenme ve çareleri: daha çok veri, ağırlık küçültme, dropout, erken durdurma.',
      sci:'Ockham\'ın usturası (14. yy). Tikhonov düzenlileştirme (1943), ridge regresyon: Hoerl & Kennard (1970). Dropout: Hinton ve öğrencileri (2012).',
      real:[['📝','Sınav ezberi ↔ gerçek anlama'],['🏥','Başka hastanede çöken model'],['🤖','Değerlendirme sızıntısı (contamination)']],
      sub:['Eğitim / doğrulama / test','U eğrisi: eksik ↔ aşırı','Ağırlık küçültme (λ)','Dropout','Erken durdurma (Örnek 1)']},
    {id:'rnn',  nm:'🔁 RNN + BPTT', tier:3, v:26, pre:['nn'], tab:'rnn',
      d:'Dizi + hafıza (gizli durum). Zincir kuralı zamana yayılır; gradyan geçmişe doğru akar.',
      sci:'Backprop: Rumelhart, Hinton & Williams (1986). Basit RNN: Elman (1990). "Ağa hafıza takma" fikrinin ilk çalışan hali.',
      real:[['🎙️','İlk konuşma tanıma sistemleri'],['✍️','El yazısı tanıma (posta/çek okuma)'],['🎵','Dizi üretimi: müzik, metin (erken dönem)']],
      sub:['Gizli durum hₜ (hafıza)','İleri yayılım + kayıp','BPTT domino (tek hücre)','Ağırlık paylaşımı → Σₜ','Kendini test (5 soru)'],
      alt:[{nm:'📉 Vanishing / Exploding', st:'x', d:'Gradyan zaman boyunca çarpıla çarpıla söner ya da patlar; r<sup>T</sup> sezgisi ve gradient clipping.'}]},
    {id:'tok',  nm:'✂️ Tokenizasyon (BPE)', tier:4, v:82, pre:['soft'], tab:'tok',
      d:'Metin modele nasıl girer? Karakter mi, kelime mi, alt-kelime mi? BPE: en sık yan yana iki parçayı birleştir, tekrarla. Sözlük boyu ↔ dizi uzunluğu, Türkçe ekler, bayt düzeyi.',
      sci:'Philip Gage: BPE sıkıştırma (1994). Sennrich, Haddow & Birch: BPE ile alt-kelime çeviri (2016). Schuster & Nakajima: WordPiece (2012). Kudo: SentencePiece / Unigram (2018). GPT-2: bayt düzeyi BPE (2019).',
      real:[['💰','Fiyat ve bağlam penceresi token sayılır'],['🇹🇷','Türkçe cümleler daha çok token tutar'],['🔢','Sayılar tuhaf parçalanır (12345 → 123|45)']],
      sub:['Karakter ↔ kelime ↔ alt-kelime','BPE: en sık çifti birleştir','Sözlük boyu ↔ dizi uzunluğu','Görmediği kelime: harflere/baytlara düş','Gerçek tokenizer\'lar (GPT-2, o200k)']},
    {id:'emb',  nm:'🔤 Kelime Temsili (Embedding)', tier:4, v:88, pre:['vek','soft'], tab:'embedding',
      d:'Kelime → vektör. Word2vec/GloVe: anlamın sayılara gömülmesi. Attention bu vektörlerin üzerinde çalışır.',
      sci:'Word2vec: Mikolov ve ekibi, Google (2013). "kral − erkek + kadın ≈ kraliçe" ile dünyayı şaşırttı: anlam, vektör aritmetiğine dönüştü.',
      real:[['🔍','Arama motorlarında anlamsal eşleme'],['🎬','Öneri sistemleri (film/ürün benzerliği)'],['🌐','Çok dilli anlam haritaları']],
      sub:['One-hot vs yoğun vektör','Word2vec fikri','Benzerlik (cosine)']},
    {id:'lstm', nm:'🚪 LSTM / GRU', tier:4, v:62, pre:['rnn'], tab:'lstm',
      d:'Kapılar + cell-state "otoyolu": gradyanın bozulmadan aktığı yol. Vanishing duvarının ilk büyük çözümü.',
      sci:'Hochreiter & Schmidhuber (1997). Vanishing\'i teşhis eden adam, çözümünü de yazdı: gradyanın bozulmadan aktığı cell-state otoyolu + kapılar.',
      real:[['🌍','Google Translate (2016, GNMT)'],['🗣️','Siri/Alexa dönemi konuşma tanıma'],['📱','Klavye tahmini & otomatik tamamlama']],
      sub:['Cell state otoyolu','Forget / input / output kapıları','GRU farkı','Neden gradyan korunur','Kendini test (5 soru)']},
    {id:'s2s',  nm:'🌉 Seq2Seq + Klasik Attention', tier:5, v:50, pre:['lstm','emb','soft'], tab:'seq2seq',
      d:'Encoder–decoder çeviri + Bahdanau attention: "çevirirken kaynağın neresine bakmalıyım?" — attention fikrinin doğduğu yer.',
      sci:'Seq2Seq: Sutskever, Vinyals & Le (2014). Klasik attention: Bahdanau, Cho & Bengio (2014) — "nereye bakmalıyım?" sorusuna öğrenilen cevap.',
      real:[['🔤','Nöral makine çevirisi devrimi'],['📝','Otomatik özetleme'],['💬','İlk nöral sohbet botları']],
      sub:['Encoder–decoder','Bilgi darboğazı sorunu','Bahdanau attention']},
    {id:'soft', nm:'🌡️ Softmax & Temperature', tier:3, v:10, pre:['nn'], tab:'softmax',
      d:'Skorları olasılığa çeviren formül — ve LLM\'lerin "yaratıcılık" düğmesi. Attention ağırlıklarının mutfağı.',
      sci:'Kök: Boltzmann dağılımı e^(−E/kT) (1868) — T gerçekten sıcaklık! "softmax" adını Bridle koydu (1989). Fizikten yapay zekâya 120 yıllık köprü.',
      real:[['🎲','LLM örneklemesi: her kelime bir zar atışı'],['🌡️','temperature API parametresi'],['🖼️','"%97 kedi" güven skorları'],['🎯','Attention dikkat yüzdeleri']],
      sub:['Neden exp? (skor→olasılık)','Softmax formülü','Temperature: keskin↔yaratıcı','√d ölçekleme ipucu','Kendini test (4 soru)'],
      alt:[{nm:'🎲 Üretim Stratejileri', tab:'gen', d:'Olasılıktan metne: açgözlü seçim, sıcaklık, top-k, top-p, beam search.'}]},
    {id:'att',  nm:'🎯 Self-Attention (Q/K/V)', tier:6, v:50, pre:['s2s','vek','soft'], tab:'attention',
      d:'softmax(QKᵀ/√d)·V — her kelime her kelimeye bakar, recurrence tamamen atılır. Makalenin kalbi.',
      sci:'Vaswani ve 7 arkadaşı, Google Brain/Research (2017). "Recurrence\'ı tamamen atalım, yalnız attention kalsın" cesareti — makalenin adı buradan.',
      real:[['⚡','Paralel eğitim: GPU\'ların tam gücü'],['🔗','Uzun menzilli bağlam yakalama'],['🧬','AlphaFold\'a giden temsil gücü']],
      sub:['Q, K, V nedir','Skor: QKᵀ/√d','Softmax ağırlıkları','Ağırlıklı toplam (çıktı)']},
    {id:'mha',  nm:'🧩 Multi-Head Attention', tier:6, v:52, pre:['att'], tab:'multihead',
      d:'Aynı anda farklı ilişki türlerini yakalayan paralel attention kafaları — ve recurrence yoksa sıra bilgisini taşıyan sinüs/kosinüs "imza" (Positional Encoding).',
      sci:'Aynı makale (2017): tek attention yerine 8 paralel "kafa" — her biri farklı ilişki türünü öğrenir (sözdizimi, anlam, eşleşme...). Sıra bilgisi de aynı makalede sinüs/kosinüs dalgalarıyla vektöre işlendi — recurrence olmadan "kim önce kim sonra" çözüldü.',
      real:[['🧩','Zengin dil temsili (BERT/GPT içi)'],['🔬','Yorumlanabilirlik: kafa analizi'],['📐','Sırayı koruyarak tam paralellik'],['🎼','Dalga-tabanlı konum kodlama']],
      sub:['Kafalara bölme','Farklı ilişki uzayları','Birleştirme (concat + W)','Neden konum bilgisi gerekli','Sinüs/kosinüs kodlama (Positional Encoding)']},
    {id:'blk',  nm:'🏗️ Transformer Bloğu', tier:6, v:54, pre:['mha'], tab:'transformer',
      d:'Residual + LayerNorm + FFN; encoder/decoder mimarisi. Bütün parçaların tek makinede birleşmesi.',
      sci:'Residual: He ve ekibi (2015, ResNet). LayerNorm: Ba, Kiros & Hinton (2016). Transformer bloğu bu parçaları tek makinede birleştirdi (2017).',
      real:[['🏗️','Yüzlerce katman derinlik mümkün'],['📦','Kopyala-yapıştır ölçeklenen mimari']],
      sub:['Residual bağlantı','LayerNorm','FFN katmanı','Encoder/decoder yığını']},
    {id:'paper',nm:'📜 Attention Is All You Need', tier:7, v:50, pre:['blk'], crown:true, tab:'paper',
      d:'2017, Vaswani vd. Önceki derslerin bütün parçaları bu 15 sayfalık makalede tek bir mimaride birleşti.',
      sci:'Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin (Google, 2017). 8 yazar, 15 sayfa — yapay zekânın son on yılını tek başına şekillendirdi.',
      real:[['📜','Modern yapay zekânın temel makalesi'],['🌍','Modern YZ çağının kurucu metni']],
      sub:['Bölüm bölüm okuma rehberi','Tablo 1: öz-dikkat ↔ RNN','Formül 3: ısınmalı öğrenme hızı','65 milyon ağırlığı kendin say','Makaleden sonra ne değişti?']},
    {id:'ft',   nm:'🎓 İnce Ayar & RLHF', tier:9, v:30, lane:'llm', pre:['llm'], tab:'ft',
      d:'Ön eğitimli model metni devam ettirir; asistan olması için ince ayar (SFT), parametre verimli ince ayar (LoRA) ve insan tercihiyle eğitim (RLHF / DPO) gerekir. Unutma ve uydurma da bu dersin konusu.',
      sci:'InstructGPT / RLHF: Ouyang ve arkadaşları (2022), Christiano ve arkadaşları (2017). LoRA: Hu ve arkadaşları (2021). DPO: Rafailov ve arkadaşları (2023).',
      real:[['💬','Temel model → sohbet modeli'],['🔌','LoRA adaptörleri: tek modele çok uzmanlık'],['👍','Beğen/beğenme düğmeleri = tercih verisi']],
      sub:['Ön eğitim: metni devam ettir','İnce ayar (SFT): yalnız cevap puanlanır','LoRA: W + A·B, temel donuk','Unutma ve uydurma','RLHF ve DPO'],
      alt:[{nm:'📏 Değerlendirme', tab:'ev', d:'İnce ayar işe yaradı mı? Benchmark, güven aralığı, sızıntı, pass@k.'}]},
    {id:'bg',   nm:'🔀 BERT ↔ GPT', tier:8, v:20, pre:['paper'], tab:'bg',
      d:'Aynı Transformer bloğundan üç aile: yalnız encoder (BERT, iki yönlü, maskeli dil modeli), yalnız decoder (GPT, nedensel, sıradaki token), encoder-decoder (T5). Hangisi anlamada, hangisi üretmede iyi?',
      sci:'BERT: Devlin ve arkadaşları (Google, 2018). GPT: Radford ve arkadaşları (OpenAI, 2018). T5: Raffel ve arkadaşları (Google, 2019).',
      real:[['🔍','Arama ve sınıflandırma: BERT ailesi'],['💬','Sohbet ve üretim: GPT ailesi'],['🌐','Çeviri ve özet: T5 / encoder-decoder']],
      sub:['Dikkat maskesi: iki yönlü ↔ nedensel','Maskeli dil modeli (%15)','Sıradaki token tahmini','Encoder-decoder ve çapraz dikkat','Neden decoder-only kazandı?']},
    {id:'rag',  nm:'📚 RAG', tier:10, v:10, lane:'llm', pre:['ft'], tab:'rag',
      d:'Bilgiyi modelin ağırlıklarına değil, soruyla birlikte istemine koy: belgeleri parçala, vektöre çevir, soruya en yakın parçaları getir, model onlara dayanarak cevaplasın.',
      sci:'RAG: Lewis ve arkadaşları (Facebook AI, 2020). Yoğun arama (DPR): Karpukhin ve arkadaşları (2020). TF-IDF: Spärck Jones (1972).',
      real:[['🏢','Şirket belgeleriyle cevap veren asistanlar'],['🔎','Kaynak göstererek cevaplayan arama'],['📅','Güncel bilgi: eğitimden sonraki olaylar']],
      sub:['Parçala → vektöre çevir → getir → isteme koy','TF-IDF ve kosinüs benzerliği','Türkçe ekler: 3\'lü harf grupları','Embedding modelleri ve anlam araması','k ve parça boyu ayarı']},
    {id:'agent',nm:'🛠️ Ajanlar & Harness', tier:10, v:30, lane:'llm', pre:['rag'], tab:'agent',
      d:'Model tek başına yalnız metin yazar. Harness onu bir döngüye koyar: model araç çağrısı yazar, harness çalıştırır, sonucu bağlama ekler, model devam eder. Araçlar, bağlam yönetimi, adım sınırı ve istem enjeksiyonu.',
      sci:'ReAct (düşün + eyle): Yao ve arkadaşları (2022). Toolformer: Schick ve arkadaşları (2023). İstem enjeksiyonu kavramı 2022\'de yaygınlaştı.',
      real:[['🔎','"Web\'de arıyor…" adımları'],['💻','Kod yazıp çalıştıran asistanlar'],['🛡️','Riskli adımda insan onayı']],
      sub:['Döngü: model → araç çağrısı → harness → sonuç','Sistem talimatı ve araç tanımları','Bağlam büyümesi ve yönetimi','Adım sınırı ve hata yönetimi','İstem enjeksiyonu ve en az yetki']},
    {id:'cnn',  nm:'🖼️ Görüntü & CNN', tier:3, v:8, pre:['ovf'], tab:'cnn',
      d:'Bir resim sayı ızgarasıdır. Konvolüsyon küçük bir filtreyi resmin üstünde kaydırıp desen arar; ağırlık paylaşımı, dolgu, havuzlama. Filtreler eğitimle bulunur.',
      sci:'Hubel & Wiesel: görme korteksi (1959–62). Fukushima: Neocognitron (1980). LeCun: LeNet (1989–98). Krizhevsky, Sutskever & Hinton: AlexNet (2012).',
      real:[['📱','Yüz tanıma, fotoğraf ayıklama'],['🏥','Tıbbi görüntüde bulgu arama'],['🚗','Sürüş destek kameraları']],
      sub:['Resim = piksel ızgarası (RGB kanalları)','Konvolüsyon: 9 çarpımın toplamı','Dolgu ve adım (padding, stride)','ReLU ve max-pool','Filtreler eğitimle öğrenilir']},
    {id:'vae',  nm:'🌀 Autoencoder & VAE', tier:9, v:70, lane:'img', pre:['cnn','paper'], tab:'vae',
      d:'Resmi birkaç sayıya sıkıştır, sonra geri aç. Autoencoder iyi sıkıştırır ama üretemez; VAE kodları düzenli bir bölgeye (N(0,1)) toplayarak rastgele koddan yeni resim üretir. Gizli uzay, KL, β dengesi.',
      sci:'Autoencoder: Hinton & Salakhutdinov (2006) ve öncesi. VAE: Kingma & Welling (2013), Rezende, Mohamed & Wierstra (2014). β-VAE: Higgins ve arkadaşları (2017).',
      real:[['🗜️','Sıkıştırma ve gürültü temizleme'],['🎨','Latent diffusion\'ın resim ↔ kod çevirmeni'],['🔍','Anormallik tespiti']],
      sub:['Encoder → kod → decoder','Gizli uzay (latent space)','Neden AE üretemez?','VAE: z = μ + σ·ε ve KL','β dengesi ve çöküş']},
    {id:'gan',  nm:'🥊 GAN', tier:10, v:70, lane:'img', pre:['vae'], tab:'gan',
      d:'İki ağ karşı karşıya: üretici sahte örnek üretir, ayırt edici gerçeği sahteden ayırmaya çalışır. Denge, mod çöküşü, kararsız eğitim; keskin ama zor eğitilen bir üretici.',
      sci:'GAN: Goodfellow ve arkadaşları (2014). DCGAN: Radford, Metz & Chintala (2015). StyleGAN: Karras ve arkadaşları (NVIDIA, 2018–2020).',
      real:[['🧑','Var olmayan insan yüzleri (StyleGAN)'],['🔍','Süper çözünürlük, resim tamamlama'],['⚠️','Deepfake ve tespit yarışı']],
      sub:['Üretici ↔ ayırt edici oyunu','Gradyan D\'nin içinden G\'ye','Denge: D her yere %50','Mod çöküşü','Kararsızlık ve tohum duyarlılığı']},
    {id:'dif',  nm:'🌫️ Diffusion', tier:10, v:90, lane:'img', pre:['gan'], tab:'dif',
      d:'Veriyi adım adım gürültüye boğ (ileri süreç), sonra bir ağa her adımda gürültüyü tahmin etmeyi öğret; saf gürültüden başlayıp gürültüyü azar azar temizleyerek yeni örnek üret. Kararlı eğitim, bütün modlar, yavaş üretim.',
      sci:'Sohl-Dickstein ve arkadaşları (2015). DDPM: Ho, Jain & Abbeel (2020). Skor tabanlı modeller: Song & Ermon (2019). DDIM: Song, Meng & Ermon (2020).',
      real:[['🎨','Metinden görüntü üreten modellerin çoğu'],['🎬','Video ve ses üretimi'],['🧬','Protein ve molekül tasarımı']],
      sub:['İleri süreç: x_t = √ᾱ·x₀ + √(1−ᾱ)·ε','Eğitim: eklenen gürültüyü tahmin et','Geri süreç: 50 adımda gürültüden veriye','GAN ile karşılaştırma: kararlılık ↔ hız','Hızlı örnekleme (DDIM)']},
    {id:'t2i',  nm:'🖋️ Metinden Görüntüye', tier:8, v:80, pre:['dif'], tab:'t2i',
      d:'Diffusion modeline istemi dinlemeyi öğretmek: metin kodlayıcısı (CLIP), koşul vektörü, çapraz dikkat, sınıflandırıcısız yönlendirme (CFG), gizli uzayda üretim (latent diffusion), DiT.',
      sci:'CLIP: Radford ve arkadaşları (OpenAI, 2021). Sınıflandırıcısız yönlendirme: Ho & Salimans (2021). Latent diffusion: Rombach ve arkadaşları (2022). DiT: Peebles & Xie (2023).',
      real:[['🎨','İstemden resim üreten araçlar'],['🎚️','"Guidance scale" ayarı'],['🔎','CLIP ile resim arama']],
      sub:['Metin kodlayıcısı → koşul vektörü','Çapraz dikkat ile koşullama','Sınıflandırıcısız yönlendirme: ε_boş + w·(ε_istem − ε_boş)','Latent diffusion (VAE + diffusion)','DiT: Transformer ile diffusion']},
    {id:'llm',  nm:'🤖 GPT ve Modern LLM\'ler', tier:8, v:50, pre:['paper'], tab:'gpt',
      d:'Decoder-only + "sonraki kelimeyi tahmin et" + ölçek = bugünkü sohbet modelleri. Ufuk çizgisi. Sayfada minik bir karakter modelinden (sıfırdan eğitilen minik GPT) başlayıp GPT-2 ve Llama mimarilerine uzanıyorsun; mimari karşılaştırması için 🧭 Transformer Haritası (Ekstra) dersindeki 3B mimari kartına bak.',
      sci:'GPT serisi: Radford & OpenAI (2018→). Ölçekleme yasaları: Kaplan vd. (2020). "Sonraki kelimeyi tahmin et"in ölçekle mucizeye dönüşmesi.',
      real:[['🤖','ChatGPT, Claude, Gemini'],['👨‍💻','Copilot: kod yazan YZ'],['🔬','Bilimsel keşif asistanları']],
      sub:['Decoder-only mimari','Next-token eğitimi','Ölçekleme fikri']}
  ];
  const byId={}; NODES.forEach(n=>byId[n.id]=n);
  const ERAS=[
    {t0:0,t1:1,nm:'📜 TEMELLER', newStyle:true, c:'46,134,255'},
    {t0:2,t1:3,nm:'⚙️ NÖRAL AĞLAR', newStyle:true, c:'156,77,255'},
    {t0:4,t1:5,nm:'🌉 DİZİ MODELLEME', newStyle:true, c:'229,71,155'},
    {t0:6,t1:6,nm:'🎯 TRANSFORMER', newStyle:true, c:'255,122,51'},
    {t0:7,t1:8,nm:'🚀 YAPAY ZEKÂ DEVRİMİ', newStyle:true, c:'255,201,60'},
    {t0:9,t1:10,nm:'🌱 DEVRİMİN İKİ KOLU', newStyle:true, c:'64,200,170', c2:'236,110,190', lanes:[['llm','💬 UYGULAMADA LLM'],['img','🎨 GÖRÜNTÜ ÜRETİMİ']]}
  ];
  // Madalyon tarzı yeni kart diline geçiş KADEMELİ — sadece newStyle:true
  // işaretli çağların düğümleri bu dili kullanır (bkz. CLAUDE.md). Önce
  // TEMELLER ÇAĞI canlıya alınıyor; kullanıcı onaylayınca sıradaki çağ
  // buraya (era.newStyle=true) eklenerek genelleştirilecek.
  function isNewStyle(n){
    const idx = ERAS.findIndex(e=>n.tier>=e.t0 && n.tier<=e.t1);
    return idx>=0 && !!ERAS[idx].newStyle;
  }

  const KD='attn_tt_done_v2', KS='attn_tt_sub_v1';
  let done, subs;
  try{ done=new Set(JSON.parse(localStorage.getItem(KD)||'[]')); }catch(e){ done=new Set(); }
  try{ subs=new Set(JSON.parse(localStorage.getItem(KS)||'[]')); }catch(e){ subs=new Set(); }
  function save(){ try{ localStorage.setItem(KD, JSON.stringify([...done])); localStorage.setItem(KS, JSON.stringify([...subs])); }catch(e){} }

  function subCount(n){ let k=0; n.sub.forEach((_,i)=>{ if(subs.has(n.id+':'+i)) k++; }); return k; }
  function stateOf(n){
    if(done.has(n.id)) return 'done';
    if(n.pre.every(p=>done.has(p))) return 'avail';
    return 'locked';
  }

  /* Yatay (masaüstü): tier→X, v→Y — çağlar soldan sağa sütun.
     Dikey (mobil, ≤BP_VERT): tier→Y, v→X — çağlar yukarıdan aşağı satır.
     İkisi de aynı X(n)/Y(n) arayüzünü sunduğu için kart çizim kodu, alt başlık
     metinleri vb. HİÇ değişmiyor — sadece layout() hangi eksenin ne anlama
     geldiğini yeniden tanımlıyor. render() her çağrıldığında güncel pencere
     genişliğine göre yeniden karar verir (resize/rotate anında tepki verir). */
  const BP_VERT=720;
  let TT_MODE='auto', TT_Z=0.925; const TT_Z0=0.925;
  const ttVert=()=> TT_MODE==='auto' ? window.innerWidth<=BP_VERT : TT_MODE==='v';
  let VERT=ttVert();
  // Yeni-stil (madalyon) kartlar eskisinden daha zengin içerik taşıdığı için
  // daha geniş/uzun — masaüstünde tam boy, dikey/mobil modda VERT slot
  // matematiği (mX=100 marjı, bkz. layout()) eski 184-birimlik kartlara göre
  // ayarlandığından kompakt bir boyuta küçülüyor (aksi halde kart canvas
  // dışına taşıp kırpılırdı).
  const NW=n=> isNewStyle(n) ? (VERT?210:236) : (n.crown?208:184);
  const NH=n=> isNewStyle(n) ? (VERT?104:112)+(n.alt&&n.alt.length?(VERT?14:10):0) : 78;   // alt dersli kartlarda 📎 satırı için ek yükseklik
  const ICR=19; // ikon dairesi yarıçapı
  let sel=null;
  let W,H,X,Y;
  let tierW=[]; // her tier'deki en geniş kartın genişliği (era-band kenar boşluğu için de kullanılıyor)
  function layout(){
    if(VERT){
      const mX=108, rowSp=172, topM=150, botM=90;
      // genişlik: en kalabalık satırdaki kartlar (210 birim + 24 boşluk) yan yana sığsın
      const _cnt={}; NODES.forEach(n=>{_cnt[n.tier]=(_cnt[n.tier]||0)+1});
      const maxK=Math.max(...Object.values(_cnt));
      const Wv=Math.max(680, 2*mX+(maxK-1)*234);
      const maxTier=Math.max(...NODES.map(n=>n.tier));
      // Yatay moddaki v-yüzdesini AYNEN kullanırsak dar mobil genişlikte 3 düğümlü
      // bir satırda kartlar üst üste biner (v'ler hesap edilirken 456px'lik dar bir
      // eksen değil, geniş yatay eksen düşünülmüştü). Bunun yerine: aynı çağdaki
      // (tier) düğümleri v'ye göre sırala (yatay moddaki okuma sırasını korumak için),
      // sonra sayılarına göre EŞİT ARALIKLI diz — kaç düğüm olursa olsun çakışma
      // garantili önlenir (1 düğüm→ortada, 2→uçlarda, 3→uç+orta+uç…).
      const byTier={};
      NODES.forEach(n=>{ (byTier[n.tier]=byTier[n.tier]||[]).push(n); });
      const slot=new Map();
      Object.values(byTier).forEach(arr=>{
        arr.sort((a,b)=>a.v-b.v);
        const k=arr.length;
        arr.forEach((n,i)=>slot.set(n.id, k===1?0.5:i/(k-1)));
      });
      W=Wv; H=topM+maxTier*rowSp+botM;
      X=n=>mX+(Wv-2*mX)*slot.get(n.id);
      Y=n=>topM+n.tier*rowSp;
    } else {
      // Tier X'leri artık SABİT 205 birim değil, o tier'deki EN GENİŞ kartın
      // gerçek genişliğine göre KÜMÜLATİF hesaplanıyor — newStyle kartlar
      // (300 birim) eski kartlardan (184-208) çok daha geniş olduğu için
      // sabit aralık iki komşu tier'i üst üste bindirirdi.
      const maxTier=Math.max(...NODES.map(n=>n.tier));
      const GAP=30; // tier'ler arası minimum boşluk (kablo dirseği + nefes payı)
      const MARGIN=40; // sol/sağ kenar boşluğu
      const tierX=[];
      tierW=[];
      for(let t=0;t<=maxTier;t++){
        const ns=NODES.filter(n=>n.tier===t);
        tierW[t]=ns.length?Math.max(...ns.map(NW)):184;
      }
      for(let t=0;t<=maxTier;t++){
        // İlk tier'in X'i kendi yarı-genişliği + kenar boşluğu kadar sağdan
        // başlar — sabit bir sayı (eski kod: 125) 300 birimlik yeni kartlarda
        // canvas'ın SOLUNA taşıp kırpılmaya yol açardı.
        tierX[t]= t===0 ? (tierW[0]/2+MARGIN) : tierX[t-1]+tierW[t-1]/2+GAP+tierW[t]/2;
      }
      { const cnt={}; NODES.forEach(n=>{cnt[n.tier]=(cnt[n.tier]||0)+1;}); const mx=Math.max(...Object.values(cnt));
        H=Math.max(560, mx*(112+10)+(mx-1)*18+150); }   // 4 kartlı sütun (iki kol) sığsın
      X=n=>tierX[n.tier];
      // Y ARTIK n.v'nin ham yüzdesi değil — v sadece aynı tier içindeki
      // SIRALAMA için (hangi düğüm üstte/altta görünsün) kullanılıyor.
      // Gerçek Y, o tier'deki düğümlerin GERÇEK yüksekliğine (NH) göre üst
      // üste binmeyecek şekilde eşit aralıklarla, tier'in dikey ortasına
      // (H/2) göre ortalanarak hesaplanıyor — sabit yüzde eski (78 birim)
      // kartlara göre ayarlıydı, yeni (150 birim) kartlarda aynı tier
      // içinde iki düğüm birbirine binerdi (örn. Vektör&Nokta / RNN).
      const byTierY={};
      NODES.forEach(n=>{ (byTierY[n.tier]=byTierY[n.tier]||[]).push(n); });
      const yPos=new Map();
      const VGAP=18;
      Object.values(byTierY).forEach(arr=>{
        arr.sort((a,b)=>a.v-b.v);
        const totalH=arr.reduce((s,n)=>s+NH(n),0)+VGAP*(arr.length-1);
        let cy=H/2-totalH/2;
        arr.forEach(n=>{ yPos.set(n.id, cy+NH(n)/2); cy+=NH(n)+VGAP; });
      });
      Y=n=>yPos.get(n.id);
      W=tierX[maxTier]+tierW[maxTier]/2+MARGIN+100;
    }
  }

  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

  const DEFS=
    '<defs>'
    +'<radialGradient id="tnGradDone" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#a8d896"/><stop offset="100%" stop-color="#4a8a3f"/></radialGradient>'
    +'<radialGradient id="tnGradAvail" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#ffe9a8"/><stop offset="100%" stop-color="#c9962f"/></radialGradient>'
    +'<radialGradient id="tnGradLocked" cx="35%" cy="30%" r="75%"><stop offset="0%" stop-color="#c9b98f"/><stop offset="100%" stop-color="#8a7550"/></radialGradient>'
    +'<pattern id="eaPp" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="6" cy="9" r=".9" fill="#5a3d14" fill-opacity=".16"/><circle cx="31" cy="4" r=".7" fill="#5a3d14" fill-opacity=".12"/><circle cx="19" cy="28" r="1" fill="#5a3d14" fill-opacity=".14"/><circle cx="40" cy="35" r=".8" fill="#5a3d14" fill-opacity=".15"/><circle cx="11" cy="41" r=".7" fill="#5a3d14" fill-opacity=".12"/><path d="M2 20 l5 -1 M26 15 l6 1 M33 24 l5 -2 M14 6 l4 1" stroke="#5a3d14" stroke-opacity=".12" stroke-width=".8"/></pattern>'
    +'<pattern id="eaOrn" width="64" height="28" patternUnits="userSpaceOnUse"><path d="M32 3 L43 14 L32 25 L21 14 Z M32 8 L38 14 L32 20 L26 14 Z M0 14 H21 M43 14 H64 M12 14 Q18 4 26 7 M52 14 Q46 4 38 7 M12 14 Q18 24 26 21 M52 14 Q46 24 38 21" fill="none" stroke="#5a3d14" stroke-opacity=".4" stroke-width="1.4"/><circle cx="32" cy="14" r="2" fill="#5a3d14" fill-opacity=".45"/></pattern>'
    +'</defs>';


  /* ---- Çağ arka planları (#551): her çağın bandında kendi tonu + konusunu anlatan soluk çizim ----
     Civ tarzı "çağa göre değişen arka plan" fikri; çizimler bize özgü (oyun görsellerinden kopya değil).
     Her sahne 400×300'lük kendi koordinatında çizilir, banda sığacak şekilde ölçeklenir.
     Kartlar üstte durur; çizim yalnız aralardan görünür (opacity düşük). */
  const ART=(function(){
    const N=v=>(+v).toFixed(1);
    const P=(d,c,st)=>'<path d="'+d+'" class="'+(c||'ea-s')+'"'+(st?' style="'+st+'"':'')+'/>';
    const C=(x,y,r,c)=>'<circle cx="'+N(x)+'" cy="'+N(y)+'" r="'+r+'" class="'+(c||'ea-s')+'"/>';
    const E=(x,y,rx,ry,rot,c)=>'<ellipse cx="'+N(x)+'" cy="'+N(y)+'" rx="'+rx+'" ry="'+ry+'" class="'+(c||'ea-s')+'"'+(rot?' transform="rotate('+rot+' '+N(x)+' '+N(y)+')"':'')+'/>';
    const R=(x,y,w,h,c,rx)=>'<rect x="'+N(x)+'" y="'+N(y)+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" class="'+(c||'ea-s')+'"/>';
    const T=(x,y,s,sz)=>'<text x="'+N(x)+'" y="'+N(y)+'" class="ea-t" style="font-size:'+(sz||14)+'px">'+s+'</text>';
    const cub=(a,b,c,d,t)=>{const u=1-t; return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0], u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];};
    let seed=11; const RND=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
    const gear=(x,y,r,n)=>{let d=''; for(let k=0;k<n*2;k++){const a=k*Math.PI/n, rr=(k%2)?r*0.8:r; d+=(k?'L':'M')+N(x+Math.cos(a)*rr)+' '+N(y+Math.sin(a)*rr);} return P(d+'Z')+C(x,y,r*0.28);};
    // Yaratılış'taki el: parmak ucu (196,126) civarında; mekanik=true ise eklem/bağlantı çizgileri eklenir
    const hand=(mech)=>{ let g='';
      g+=P('M0 205 C30 195 70 175 112 160','ea-b')+P('M0 166 C30 158 60 148 108 138','ea-b');
      g+=P('M108 138 C122 128 138 126 146 134 L150 160 C140 172 122 172 112 160')+P('M146 134 C165 128 182 124 196 123 C203 125 203 130 197 131 C184 136 166 142 150 146','ea-b');
      g+=P('M148 150 C160 150 172 153 178 158 C176 162 164 160 150 158')+P('M147 160 C158 162 167 166 171 171 C168 175 158 172 146 168')+P('M143 168 C151 171 157 176 158 182 C154 184 148 180 141 174')+P('M116 138 C122 124 134 118 144 121 C142 128 134 132 124 140');
      if(mech){ g+=P('M165 126 V141','ea-th')+P('M180 123 V135','ea-th')+C(150,140,3.5)+C(172,156,2.5)+C(166,168,2.5)+P('M20 190 H64 V172 H96','ea-th')+P('M30 176 H58 V158 H92','ea-th')+C(96,172,2.5,'ea-d')+C(92,158,2.5,'ea-d'); }
      return g; };
    const o={};
    // 📜 TEMELLER — «Evrenin dili»: dor sütunları, Vitruvius insanı (daire + kare), üçgen, pergel, Pisagor parşömeni
    o.t0=function(){ let g='';
      g+=R(8,18,384,12,'ea-s')+R(2,12,396,8,'ea-th');
      [6,368].forEach(x=>{ g+=R(x,30,26,236,'ea-s')+R(x-5,266,36,10,'ea-s')+R(x-5,24,36,8,'ea-s'); for(let k=1;k<5;k++) g+=P('M'+(x+k*5)+' 32 V264','ea-th'); });
      g+=C(200,160,100,'ea-b')+R(100,60,200,200,'ea-s')+C(200,160,52,'ea-th');
      g+=P('M200 60 L286.6 210 L113.4 210 Z','ea-th');
      g+=C(200,100,9,'ea-s')+P('M200 109 V176','ea-b')+P('M128 128 L272 128','ea-b')+P('M140 98 L200 120 L260 98','ea-s')+P('M200 176 L152 262','ea-b')+P('M200 176 L248 262','ea-b')+P('M200 176 L188 262 M200 176 L212 262','ea-s');
      g+=P('M70 62 L50 150 M70 62 L100 150','ea-b')+C(70,58,5)+P('M50 150 A28 28 0 0 0 100 150','ea-dash')+P('M60 100 H90','ea-th');
      g+=P('M306 210 q-9 0 -9 9 t9 9 H356 q9 0 9 -9 t-9 -9 Z')+P('M306 228 V244 q-9 0 -9 8 t9 8 H356 q9 0 9 -8 t-9 -8 V228','ea-s');
      g+=T(310,226,'a²+b²=c²',9)+P('M310 238 H352 M310 248 H340','ea-th');
      g+=P('M46 214 C56 214 58 186 66 186 C74 186 76 214 86 214','ea-s')+P('M40 214 H92','ea-th');
      g+=T(160,50,'GEOMETRIA',15)+T(178,292,'π · φ · e',14);
      return g; };
    // ⚙️ NÖRAL AĞLAR — «Yaşam ağacı»: Cajal nöronu gibi dallanan ağaç, kökler, yan nöronlar
    o.t1=function(){ let g='';
      const tree=(x,y,a,len,d)=>{ if(d===0||len<5){ g+=C(x,y,2.8,'ea-d'); return;} const x2=x+Math.cos(a)*len, y2=y+Math.sin(a)*len; g+=P('M'+N(x)+' '+N(y)+' L'+N(x2)+' '+N(y2),'ea-s','stroke-width:'+(d*0.85+0.7)); tree(x2,y2,a-0.46,len*0.76,d-1); tree(x2,y2,a+0.46,len*0.76,d-1); if(d>3) tree(x2,y2,a+0.04,len*0.62,d-2); };
      tree(200,262,-Math.PI/2,58,6);
      ['M200 262 C190 272 168 280 138 284','M200 262 C206 274 226 282 258 286','M200 262 C196 276 190 288 184 296','M200 262 C204 278 212 290 220 298'].forEach(d=>g+=P(d,'ea-s','stroke-width:2.2'));
      // sol/sağ piramidal nöronlar
      [[50,1],[350,-1]].forEach(a=>{ const x=a[0], s=a[1];
        g+=P('M'+x+' 214 l-13 24 h26 Z','ea-b')+P('M'+x+' 214 V150 M'+x+' 180 l'+(-26*s)+' -34 M'+x+' 180 l'+(24*s)+' -30 M'+x+' 150 l'+(-14*s)+' -36 M'+x+' 150 l'+(14*s)+' -40')+P('M'+x+' 238 V282')+C(x+10*s,282,3,'ea-d');
        for(let k=0;k<3;k++) g+=P('M'+(x-8)+' '+(238-k*3)+' l'+(-22*s)+' '+(12+k*5),'ea-th'); });
      g+=P('M72 200 l16 -10 l-6 14 l16 -12 l-8 16','ea-b')+P('M328 204 l-16 -10 l6 14 l-16 -12 l8 16','ea-b');
      g+=T(158,298,'σ(w·x + b)',14);
      return g; };
    // 🌉 DİZİ MODELLEME — «Zamanın nehri»: akan nehir üstünde sözcük kütükleri, kum saati, saat, hafıza sarmalı
    o.t2=function(){ let g='';
      const A=[[0,232],[70,187],[130,277],[210,232]], B=[[210,232],[290,187],[340,147],[400,192]];
      const bank=(dy)=>'M'+A[0][0]+' '+(A[0][1]+dy)+' C'+A[1][0]+' '+(A[1][1]+dy)+' '+A[2][0]+' '+(A[2][1]+dy)+' '+A[3][0]+' '+(A[3][1]+dy)+' C'+B[1][0]+' '+(B[1][1]+dy)+' '+B[2][0]+' '+(B[2][1]+dy)+' '+B[3][0]+' '+(B[3][1]+dy);
      g+=P(bank(-20),'ea-b')+P(bank(20),'ea-b')+P(bank(0),'ea-dash');
      [['kedi',A,.12],['uyudu',A,.42],['ve',A,.78],['…',B,.3],['sonra',B,.7]].forEach(q=>{ const p=cub(q[1][0],q[1][1],q[1][2],q[1][3],q[2]); g+=R(p[0]-22,p[1]-9,44,18,'ea-f',5)+T(p[0]-17,p[1]+4,q[0],10); });
      g+=P('M178 22 H222 C222 48 207 56 200 62 C207 68 222 76 222 102 H178 C178 76 193 68 200 62 C193 56 178 48 178 22 Z','ea-b')+P('M172 22 H228 M172 102 H228')+P('M200 62 V90','ea-th');
      for(let k=0;k<14;k++) g+=C(190+RND()*20,88+RND()*12,1.2,'ea-d');
      g+=C(60,76,30)+C(60,76,3,'ea-d'); for(let k=0;k<12;k++){const a=k*Math.PI/6; g+=P('M'+N(60+Math.cos(a)*26)+' '+N(76+Math.sin(a)*26)+' L'+N(60+Math.cos(a)*30)+' '+N(76+Math.sin(a)*30));} g+=P('M60 76 V56 M60 76 L74 82','ea-b');
      let sp='M340 80'; for(let k=0;k<70;k++){const a=k*0.33, r=2+k*0.52; sp+=' L'+N(340+Math.cos(a)*r)+' '+N(80+Math.sin(a)*r);} g+=P(sp,'ea-b');
      g+=gear(120,40,13,8)+T(132,296,'h(t) → h(t+1)',13);
      return g; };
    // 🎯 TRANSFORMER — «Dikkat mandalası»: gotik gül pencere, yivli kemer, sözcük sırası ve dikkat yayları
    o.t3=function(){ let g='';
      g+=P('M46 292 V150 C46 62 150 6 200 6 C250 6 354 62 354 150 V292','ea-b')+P('M64 292 V150 C64 74 156 26 200 26 C244 26 336 74 336 150 V292','ea-th');
      g+=C(200,126,66,'ea-b')+C(200,126,58)+C(200,126,24)+C(200,126,11,'ea-d');
      for(let k=0;k<8;k++){ const a=k*Math.PI/4, d=a*180/Math.PI; g+=E(200+Math.cos(a)*41,126+Math.sin(a)*41,22,11,d)+P('M'+N(200+Math.cos(a)*24)+' '+N(126+Math.sin(a)*24)+' L'+N(200+Math.cos(a)*58)+' '+N(126+Math.sin(a)*58),'ea-th')+C(200+Math.cos(a+Math.PI/8)*62,126+Math.sin(a+Math.PI/8)*62,4); }
      const xs=[0,1,2,3,4,5].map(i=>80+i*48);
      xs.forEach((x,i)=>{ g+=R(x-20,238,40,18,'ea-f',4)+T(x-14,251,['kedi','sütü','içti','çünkü','acıkmıştı','.'][i],i===4?7:9); });
      [[0,5,.9],[2,0,.7],[3,2,.55],[4,0,.8],[1,3,.4]].forEach(a=>{ const x1=xs[a[0]], x2=xs[a[1]], h=22+Math.abs(x1-x2)*0.14; g+=P('M'+x1+' 236 Q'+((x1+x2)/2)+' '+(236-h)+' '+x2+' 236','ea-s','stroke-width:'+(1+a[2]*3)); });
      g+=T(122,284,'softmax(QKᵀ/√d)·V',12);
      return g; };
    // 🚀 YAPAY ZEKÂ DEVRİMİ — «Yaratılış»: insan eli ile makine elinin kıvılcımı (Sistina), çevrede atom, DNA, kimya, gezegenler
    o.t4=function(){ let g='';
      g+=C(200,127,64,'ea-th')+C(200,127,92,'ea-dash');
      g+=hand(false)+'<g transform="translate(400 0) scale(-1 1)">'+hand(true)+'</g>';
      g+=C(200,127,3.6,'ea-d'); for(let k=0;k<8;k++){const a=k*Math.PI/4; g+=P('M'+N(200+Math.cos(a)*7)+' '+N(127+Math.sin(a)*7)+' L'+N(200+Math.cos(a)*17)+' '+N(127+Math.sin(a)*17),'ea-b');}
      [0,60,120].forEach(r=>g+=E(62,50,38,13,r)); g+=C(62,50,4,'ea-d');
      let h1='M340 14', h2='M340 14'; for(let k=0;k<=36;k++){const y=14+k*2.7, x=345+Math.sin(k*0.5)*16; h1+=' L'+N(x)+' '+N(y); h2+=' L'+N(690-x)+' '+N(y);} g+=P(h1,'ea-b')+P(h2,'ea-b'); for(let k=1;k<36;k+=3){const y=14+k*2.7, x=345+Math.sin(k*0.5)*16; g+=P('M'+N(x)+' '+N(y)+' H'+N(690-x),'ea-th');}
      g+=P('M42 236 V258 L22 292 H80 L60 258 V236')+P('M36 236 H66')+P('M30 274 H72','ea-th')+C(52,224,3)+C(60,214,2)+C(48,208,2.5);
      g+=C(334,254,15,'ea-b')+E(334,254,36,8,-18)+P('M268 270 L290 232 L312 270 Z')+C(290,254,5)+P('M270 270 l-8 12 M310 270 l8 12');
      [[120,24],[150,52],[262,28],[300,66],[36,128],[372,150],[140,262],[250,274]].forEach((p,i,a)=>{ g+=C(p[0],p[1],2,'ea-d'); if(i<a.length-1&&i%2===0) g+=P('M'+p[0]+' '+p[1]+' L'+a[i+1][0]+' '+a[i+1][1],'ea-th'); });
      return g; };
    // 💬 UYGULAMADA LLM — «Agora»: yuvarlak kemerli kolonad, açık kitap, yükselen konuşma balonları, divit, dişli, büyüteç
    o.llm=function(){ let g='';
      for(let k=0;k<4;k++){ const x=18+k*92; g+=P('M'+x+' 122 V70 A38 38 0 0 1 '+(x+76)+' 70 V122','ea-b')+P('M'+(x+8)+' 122 V74 A30 30 0 0 1 '+(x+68)+' 74 V122','ea-th'); }
      g+=R(10,122,380,8,'ea-s')+R(4,130,392,6,'ea-th');
      g+=P('M100 276 C140 258 180 258 200 272 C220 258 260 258 300 276 V218 C260 200 220 200 200 214 C180 200 140 200 100 218 Z','ea-b')+P('M200 214 V272');
      for(let k=0;k<4;k++){ g+=P('M114 '+(226+k*10)+' C140 '+(218+k*10)+' 170 '+(218+k*10)+' 192 '+(226+k*10),'ea-th')+P('M208 '+(226+k*10)+' C230 '+(218+k*10)+' 260 '+(218+k*10)+' 286 '+(226+k*10),'ea-th'); }
      [[142,176,'?'],[200,154,'!'],[262,178,'…']].forEach(b=>{ g+=R(b[0]-24,b[1]-13,48,26,'ea-s',8)+T(b[0]-5,b[1]+6,b[2],17)+P('M'+b[0]+' '+(b[1]+13)+' V'+(b[1]+30),'ea-dash'); });
      g+=P('M36 262 C42 232 62 204 92 176 C88 208 70 238 44 268 Z','ea-b')+P('M36 262 C52 226 70 196 92 176','ea-th')+R(26,266,24,18,'ea-s',3)+E(38,266,12,3,0);
      g+=gear(346,206,17,9)+C(334,262,17,'ea-b')+P('M346 274 L368 296','ea-b');
      return g; };
    // 🎨 GÖRÜNTÜ ÜRETİMİ — «Ressamın atölyesi»: şövale, yarısı gürültü yarısı manzara olan tuval, palet, fırçalar, duvar tabloları
    o.img=function(){ let g='';
      g+=P('M200 16 L126 292 M200 16 L274 292 M200 170 V290')+R(126,48,148,124,'ea-b',3)+R(134,56,132,108,'ea-th')+P('M120 180 H280 V190 H120 Z');
      for(let k=0;k<70;k++){ const x=136+RND()*58, y=58+RND()*104; g+=C(x,y,1.2,'ea-d'); }
      g+=P('M194 56 L186 80 L198 96 L188 120 L200 140 L192 164','ea-dash')+C(246,82,10)+P('M196 164 L222 116 L240 142 L254 124 L264 164','ea-b')+P('M198 150 C214 142 226 156 240 148 S256 150 264 146','ea-th');
      g+=E(66,236,50,32,-12)+C(40,230,6)+[[58,218],[78,214],[92,228],[88,246],[68,252]].map((p,i)=>C(p[0],p[1],5.5,i%2?'ea-f':'ea-d')).join('');
      g+=P('M296 294 L362 206','ea-b')+P('M362 206 l8 -10 l4 6 l-6 12 Z')+P('M312 296 L372 236','ea-b')+P('M372 236 l8 -8 l3 5 l-6 9 Z');
      g+=R(16,14,64,48,'ea-s')+P('M20 56 L40 32 L54 46 L64 36 L76 56','ea-th')+C(66,26,5)+R(318,12,66,56,'ea-s')+E(351,40,14,19,0)+P('M335 62 C340 52 362 52 367 62','ea-th');
      g+=T(34,292,'ex nihilo',13);
      return g; };
    return o;
  })();

  // Bir çizimi kutuya (x,y,w,h) sığdırıp çiz — Civ 6'daki gibi sönük, tek tonlu gravür çizgi (kartların önüne geçmez)
  function artBox(key,x,y,w,h,c,topAnchor){
    const sc=Math.min(w/400,h/300)*0.96, dw=400*sc, dh=300*sc, ox=x+(w-dw)/2, oy=topAnchor? y+2 : y+(h-dh)/2;   // topAnchor: ana özne kartların ÜSTÜNDE kalsın (kartlar bandın ortasında toplanıyor)
    return '<g class="era-art" style="--ea:'+c+'" transform="translate('+ox.toFixed(1)+','+oy.toFixed(1)+') scale('+sc.toFixed(3)+')">'+ART[key]()+'</g>';
  }
  // Kartların kapladığı dikdörtgenler (çizimi boş alana koymak için)
  function cardRects(e){
    return NODES.filter(n=>n.tier>=e.t0 && n.tier<=e.t1).map(n=>{const w=NW(n),h=NH(n); return [X(n)-w/2-14,Y(n)-h/2-14,w+28,h+28];});
  }
  function ovl(a,b){ const w=Math.min(a[0]+a[2],b[0]+b[2])-Math.max(a[0],b[0]), h=Math.min(a[1]+a[3],b[1]+b[3])-Math.max(a[1],b[1]); return (w>0&&h>0)?w*h:0; }
  // Bölgede (x,y,w,h) kartlara en az binen, olabildiğince büyük 4:3 kutu
  function freeSpot(x,y,w,h,rects){
    for(const fr of [1,.85,.72,.6,.5,.42,.35,.28]){
      const bw=Math.min(w*fr,h*fr*4/3), bh=bw*.75; if(bw<150) break;
      let best=null, bo=1e18;
      for(let yy=y; yy+bh<=y+h+0.5; yy+=Math.max(12,(h-bh)/14||12)) for(let xx=x; xx+bw<=x+w+0.5; xx+=Math.max(12,(w-bw)/14||12)){
        let o=0; rects.forEach(r=>o+=ovl([xx,yy,bw,bh],r)); if(o<bo){bo=o; best=[xx,yy,bw,bh];}
      }
      if(best && bo/(bw*bh)<0.1) return best;
    }
    return null;
  }
  // Bant zemini: çağ tonu + parşömen tanesi + yunan kıvrımlı friz + dikey çağ adı filigranı + sönük gravür çizim
  function eraArt(i,e,x,y,w,h){
    let g='<defs><linearGradient id="eaG'+i+'" x1="0" y1="0" x2="'+(VERT?1:0)+'" y2="'+(VERT?0:1)+'"><stop offset="0" stop-color="rgb('+e.c+')" stop-opacity=".1"/><stop offset=".5" stop-color="rgb('+e.c+')" stop-opacity=".02"/><stop offset="1" stop-color="rgb('+(e.c2||e.c)+')" stop-opacity=".09"/></linearGradient>'
      +'<radialGradient id="eaV'+i+'" cx="50%" cy="50%" r="78%"><stop offset=".55" stop-color="#3a2408" stop-opacity="0"/><stop offset="1" stop-color="#3a2408" stop-opacity=".42"/></radialGradient></defs>';
    g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="url(#eaG'+i+')" pointer-events="none"/>';
    g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="url(#eaPp)" pointer-events="none"/>';
    g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="url(#eaV'+i+')" pointer-events="none"/>';
    const top=VERT?40:50;   // her çağda tek, büyük arka plan çizimi — bandın ortasında, kartların arkasında
    if(e.lanes){
      if(VERT){ g+=artBox('llm',x+6,y+top,w/2-12,h-top-34,e.c)+artBox('img',x+w/2+6,y+top,w/2-12,h-top-34,e.c2); }
      else { g+=artBox('llm',x+40,y+top,w-80,h/2-top-10,e.c)+artBox('img',x+40,y+h/2+8,w-80,h/2-44,e.c2); }
    } else g+=artBox('t'+i,x+6,y+top,w-12,h-top-34,e.c,true);
    // süslü üst ve alt şerit (Civ 6'daki kabartma desen şeridi gibi); üstte başlık kurdelesi bunun üzerine biner
    const strip=(yy)=>'<rect x="'+(x+8)+'" y="'+yy+'" width="'+(w-16)+'" height="28" fill="rgba(90,61,20,.1)" pointer-events="none"/><rect x="'+(x+8)+'" y="'+yy+'" width="'+(w-16)+'" height="28" fill="url(#eaOrn)" pointer-events="none"/>'
      +'<line x1="'+(x+8)+'" y1="'+yy+'" x2="'+(x+w-8)+'" y2="'+yy+'" class="ea-rule"/><line x1="'+(x+8)+'" y1="'+(yy+28)+'" x2="'+(x+w-8)+'" y2="'+(yy+28)+'" class="ea-rule"/>';
    g+=strip(y+3)+strip(y+h-31);
    const nm=e.nm.replace(/^\S+\s/,'');
    if(!VERT){ const tx=e.lanes? x+w-26 : x+26;
      g+='<text class="ea-wm" transform="translate('+tx+','+(y+h/2)+') rotate(-90)" text-anchor="middle">'+nm+'</text>'; }
    else g+='<text class="ea-wm ea-wm-v" x="'+(x+w/2)+'" y="'+(y+h-40)+'" text-anchor="middle">'+nm+'</text>';
    return g;
  }

  // Madalyon tarzı yeni kart — gerçek HTML/CSS'i <foreignObject> ile SVG
  // koordinat sistemine gömer (viewBox ölçeklemesiyle otomatik büyür/küçülür,
  // ayrı bir mobil/masaüstü CSS'i gerekmez). Seçim "yılan" kenarlığı ve
  // justUnlocked patlaması PAYLAŞILAN #techSvg .tn.sel/.justUnlocked
  // rect.tn-card kurallarını aynen kullanabilsin diye foreignObject'in
  // ALTINA (birkaç birim içeri çekilmiş) "hayalet" bir <rect class="tn-card">
  // ekleniyor — boşta hiçbir şey görünmez (foreignObject üstünü kaplar),
  // sadece bu iki durumun kenarlık/parıltı efekti dışarı taşıp görünür.
  function newCardSvg(n, st, k, N, icon, label, x, y, w, h){
    const badge = st==='done' ? 'Bitti' : st==='avail' ? (k+' / '+N) : 'Kilitli';
    const checkBadge = st==='done' ? '<div class="ttc-check">✓</div>' : '';
    const compact = VERT;
    // İkon çevresindeki ilerleme halkası — alt-konu tamamlanma yüzdesi
    // (k/N). Kilitli düğümlerde alt-konu işaretlenemediği için k hep 0
    // (bkz. show(), checkbox'lar locked'ta disabled), halka doğal olarak
    // boş kalır; done'da recompute()/manuel "hepsini tamamladım" k=N
    // yaptığı için halka hep tam dolu çıkar.
    const pct = N ? Math.round(k/N*100) : 0;
    let body = '<div class="ttc-head">'
        +'<div class="ttc-icon-wrap" style="--pct:'+pct+'"><div class="ttc-ring"></div><div class="ttc-icon">'+icon+'</div>'+checkBadge+'</div>'
        +'<div class="ttc-title">'+esc(label)+'</div>'
        +'<div class="ttc-badge">'+esc(badge)+'</div>'
      +'</div>';
    if(!compact){
      const chipsHtml = n.real.map(r=>'<div class="ttc-chip">'+r[0]+'</div>').join('');
      body += '<div class="ttc-chips">'+chipsHtml+'</div>';
    }
    const dotsHtml = n.sub.map((_,i)=>{
      const on = subs.has(n.id+':'+i);
      return '<div class="ttc-mdot'+(on?' on':'')+'">'+(on?'✓':'·')+'</div>';
    }).join('');
    if(n.alt && n.alt.length){
      body += '<div class="ttc-alt">'+(compact
        ? '<span class="ttc-altl" data-alt="0">📎 '+(n.alt.length===1? esc(n.alt[0].nm.replace(/^\S+\s/,'')) : n.alt.length+' alt ders')+'</span>'
        : '<span class="ttc-altk">📎 içerir:</span>'+n.alt.map((a,i)=>'<span class="ttc-altl" data-alt="'+i+'">'+esc(a.nm.replace(/^\S+\s/,''))+'</span>').join(''))+'</div>';
    }
    body += '<div class="ttc-mastery"><div class="ttc-mnum">'+N+'</div><div class="ttc-mdots">'+dotsHtml+'</div></div>';
    // gi=0: hayalet rect foreignObject ile TAM aynı sınırları paylaşıyor —
    // SVG stroke'u path üzerinde ORTALANDIĞI için yarısı dışarı taşar, bu
    // yüzden .sel/.justUnlocked'ın kenarlık efekti foreignObject'in altında
    // kaybolmadan, kart kenarının hemen dışında görünür kalır.
    const gi=0;
    return '<g class="tn tn-'+st+(sel===n.id?' sel':'')+' tn-newstyle" data-id="'+n.id+'">'
      +'<rect class="tn-card" x="'+(x+gi)+'" y="'+(y+gi)+'" width="'+(w-2*gi)+'" height="'+(h-2*gi)+'" rx="11" pathLength="100"/>'
      +'<foreignObject x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'">'
        +'<div xmlns="http://www.w3.org/1999/xhtml" class="ttc-card ttc-'+st+'">'+body+'</div>'
      +'</foreignObject>'
    +'</g>';
  }

  function render(){
    VERT=ttVert();
    layout();
    const svgWrap=svg.parentElement;
    svg.classList.toggle('techSvg-vert', VERT);
    svg.classList.toggle('techSvg-all-new', ERAS.every(e=>e.newStyle));
    // W artık sabit değil (newStyle kartların gerçek genişliğine göre kümülatif
    // hesaplanıyor, bkz. layout()) — CSS'teki sabit min-width yerine gerçek
    // içerik genişliğini JS'ten uyguluyoruz (1 SVG birimi ≈ 1 CSS px).
    // boyut: yatayda gerçek genişlik × yakınlık, dikeyde kap genişliğinin yüzdesi × yakınlık
    if(VERT){ svg.style.minWidth=''; svg.style.maxWidth=TT_Z===1?'':'none'; svg.style.width=TT_Z===1?'':(100*TT_Z)+'%'; }
    else { svg.style.minWidth=(W*TT_Z)+'px'; svg.style.width=TT_Z===1?'':(W*TT_Z)+'px'; svg.style.maxWidth=TT_Z===1?'':'none'; }
    if(svgWrap) svgWrap.style.overflowX = (VERT&&TT_Z<=1) ? 'visible' : 'auto';
    ttToolSync();
    const hint=document.getElementById('ttHint');
    if(hint) hint.textContent = VERT ? '⬇️ aşağı kaydırarak aşamalarda ilerle' : '➡️ sağa kaydırarak aşamalarda ilerle';
    const dir=document.getElementById('ttDir');
    if(dir) dir.textContent = VERT ? 'yukarıdan aşağı aşamalar' : 'soldan sağa aşamalar';

    let s=DEFS;
    // çağ bantları + ayraç çizgileri + kurdele etiket
    ERAS.forEach((e,i)=>{
      const bandCls='era-band'+(i%2?' alt':'')+(e.newStyle?' era-band-new':'');
      const ribCls='era-ribbon'+(e.newStyle?' era-ribbon-new':'');
      const lblCls='era-lbl'+(e.newStyle?' era-lbl-new':'');
      if(VERT){
        // üst boşluk 96px: normal düğümler için fazlasıyla yeterli, AMA asıl amacı
        // "kraliyet" (crown) kartının (★ 2017 ★ etiketi) çağın ilk satırında
        // olduğunda ribbon/etiketle çakışmasını önlemek — o yüzden alttan büyük
        const y0=Y({tier:e.t0})-96, y1=Y({tier:e.t1})+58;
        s+='<rect class="'+bandCls+'" x="14" y="'+y0+'" width="'+(W-28)+'" height="'+(y1-y0)+'" rx="8"/>';
        if(e.c) s+=eraArt(i,e,14,y0,W-28,y1-y0);
        const lw=Math.max(150, e.nm.length*7.2);
        s+='<rect class="'+ribCls+'" x="'+(W/2-lw/2)+'" y="'+(y0+8)+'" width="'+lw+'" height="22" rx="11"/>';
        s+='<text class="'+lblCls+'" x="'+(W/2)+'" y="'+(y0+23)+'" text-anchor="middle" style="font-size:10.5px; letter-spacing:1.5px">'+e.nm+'</text>';
        if(e.lanes){   // iki kol: solda dil, sağda görüntü — ortada kesik ayraç
          s+='<line class="era-lane-sep" x1="'+(W/2)+'" y1="'+(y0+40)+'" x2="'+(W/2)+'" y2="'+(y1-8)+'"/>';
          s+='<text class="era-lane-lbl" x="'+(W*0.16)+'" y="'+(y0+23)+'" text-anchor="middle">'+e.lanes[0][1]+'</text>';
          s+='<text class="era-lane-lbl" x="'+(W*0.84)+'" y="'+(y0+23)+'" text-anchor="middle">'+e.lanes[1][1]+'</text>';
        }
      } else {
        const x0=X({tier:e.t0})-(tierW[e.t0]||184)/2-30, x1=X({tier:e.t1})+(tierW[e.t1]||184)/2+30;
        s+='<rect class="'+bandCls+'" x="'+x0+'" y="10" width="'+(x1-x0)+'" height="'+(H-20)+'" rx="8"/>';
        if(e.c) s+=eraArt(i,e,x0,10,x1-x0,H-20);
        const cx=(x0+x1)/2, lw=Math.max(180, e.nm.length*8.6);
        s+='<rect class="'+ribCls+'" x="'+(cx-lw/2)+'" y="16" width="'+lw+'" height="26" rx="13"/>';
        s+='<text class="'+lblCls+'" x="'+cx+'" y="34" text-anchor="middle">'+e.nm+'</text>';
        if(e.lanes){   // iki kol: üstte dil, altta görüntü — ortada kesik ayraç, solda dikey şerit adları
          s+='<line class="era-lane-sep" x1="'+(x0+10)+'" y1="'+(H/2)+'" x2="'+(x1-10)+'" y2="'+(H/2)+'"/>';
          s+='<text class="era-lane-lbl" transform="translate('+(x0+19)+','+(H*0.3)+') rotate(-90)" text-anchor="middle">'+e.lanes[0][1]+'</text>';
          s+='<text class="era-lane-lbl" transform="translate('+(x0+19)+','+(H*0.72)+') rotate(-90)" text-anchor="middle">'+e.lanes[1][1]+'</text>';
        }
      }
    });
    // "req" kümesi: seçili düğümü açmak için gereken TÜM zincir — sadece
    // doğrudan ön koşullar değil, onların da ön koşulları, onların da...
    // köke kadar geriye doğru (BFS/DFS ile .pre üzerinden). Seq2Seq'e
    // tıklarsan sadece LSTM/Kelime Temsili değil, LSTM'in gerektirdiği
    // Vanishing/Exploding, Kelime Temsili'nin gerektirdiği Vektör & Nokta
    // Çarpım da bu kümeye girer — "self-attention'a tıklayınca köke kadar
    // her şey yansın" isteği.
    const req=new Set();
    if(sel){
      const stack=[sel];
      while(stack.length){
        const id=stack.pop();
        if(req.has(id)) continue;
        req.add(id);
        const nd=byId[id];
        if(nd) nd.pre.forEach(p=>stack.push(p));
      }
    }
    // kenarlar (Dik dik hatlar) — yatayda sol/sağ kart kenarından, dikeyde üst/alt kart kenarından
    NODES.forEach(n=>{
      n.pre.forEach(p=>{
        const a=byId[p];
        let path;
        if(a.tier===n.tier){   // aynı sütunda üst üste (ör. Self-Attention → Multi-Head → Blok): yatayda dikey, dikeyde yatay kısa bağ
          path = VERT ? 'M'+(X(a)+NW(a)/2)+' '+Y(a)+' H'+(X(n)-NW(n)/2)
                      : 'M'+X(a)+' '+(Y(a)+NH(a)/2)+' V'+(Y(n)-NH(n)/2);
        } else if(VERT){
          const x1=X(a), y1=Y(a)+NH(a)/2, x2=X(n), y2=Y(n)-NH(n)/2, my=(y1+y2)/2;
          path='M'+x1+' '+y1+' V'+my+' H'+x2+' V'+y2;
        } else {
          const x1=X(a)+NW(a)/2, y1=Y(a), x2=X(n)-NW(n)/2, y2=Y(n), mx=(x1+x2)/2;
          path='M'+x1+' '+y1+' H'+mx+' V'+y2+' H'+x2;
        }
        // te-req: bu kablo, o an SEÇİLİ düğümü açmak için gereken zincirin bir
        // parçası (hedef n, req kümesindeyse kaynağı p de otomatik req'tedir,
        // çünkü kümeyi kurarken her düğümün ön koşullarını da ekledik) —
        // done/kilitli farketmez, "seni açmak için köke kadar bunlar lazım"
        // anlamında tıklanan düğüme özel yanıp sönüyor (bkz. style.css .te-req).
        // (pathLength YOK — kablolar gerçek piksel dasharray kullanıyor, ki
        // kısa/uzun kablolarda tire boyu hep aynı görünsün; bkz. style.css.)
        s+='<path class="'+(done.has(p)?'te-on':'te-off')+(req.has(n.id)?' te-req':'')+'" d="'+path+'"/>';
      });
    });
    // düğüm kartları — Kart tarzı: solda ikon dairesi, sağda başlık/durum/etiketler
    // (newStyle çağlarda yerini foreignObject'li madalyon kartına bırakıyor, bkz. newCardSvg)
    NODES.forEach(n=>{
      const st=stateOf(n);
      const k=subCount(n), N=n.sub.length;
      const w=NW(n), h=NH(n), x=X(n)-w/2, y=Y(n)-h/2;
      const sp=n.nm.indexOf(' ');
      const icon=sp>0?n.nm.slice(0,sp):n.nm, label=sp>0?n.nm.slice(sp+1):n.nm;
      if(n.crown) s+='<text x="'+X(n)+'" y="'+(y-12)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5a3d14" letter-spacing="1">★ 2017 ★</text>';
      if(isNewStyle(n)){
        s+=newCardSvg(n, st, k, N, icon, label, x, y, w, h);
        return;
      }
      let sub;
      if(st==='done') sub='✓ Tamamlandı';
      else if(st==='avail') sub='Sıradaki · '+k+'/'+N;
      else sub='Kilitli'+(k?' · '+k+'/'+N:'');
      const chips=n.real.map(r=>r[0]).join(' ');
      const icx=x+ICR+9, icy=Y(n), tx=icx+ICR+11;
      s+='<g class="tn tn-'+st+(sel===n.id?' sel':'')+'" data-id="'+n.id+'">'
        +'<rect class="tn-card" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" pathLength="100"/>'
        +'<circle class="tn-icon-bg" cx="'+icx+'" cy="'+icy+'" r="'+ICR+'"/>'
        +'<text class="tn-emoji" x="'+icx+'" y="'+(icy+6.5)+'" text-anchor="middle" font-size="19">'+icon+'</text>'
        +'<line class="tn-div" x1="'+(tx-6)+'" y1="'+(y+9)+'" x2="'+(tx-6)+'" y2="'+(y+h-9)+'"/>'
        +'<text x="'+tx+'" y="'+(Y(n)-11)+'" font-size="'+(n.crown?12:11)+'" font-weight="700">'+esc(label)+'</text>'
        +'<text class="tsub" x="'+tx+'" y="'+(Y(n)+7)+'">'+esc(sub)+'</text>'
        +'<text class="tchips" x="'+tx+'" y="'+(Y(n)+25)+'">'+chips+'</text>'
        +'</g>';
    });
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.innerHTML=s;
    svg.querySelectorAll('.tn').forEach(g=>{
      g.style.cursor='pointer';
      g.addEventListener('click',e=>{
        const al=e.target.closest && e.target.closest('.ttc-altl');
        if(al){ const n=byId[g.dataset.id], a=n.alt[+al.dataset.alt]; if(a){ e.stopPropagation(); window.__goStage(a.tab||n.tab, a.st, a.sel); return; } }
        show(g.dataset.id);
      });
    });
    const nd=NODES.filter(n=>stateOf(n)==='done').length;
    const totS=NODES.reduce((a,n)=>a+n.sub.length,0);
    const kS=NODES.reduce((a,n)=>a+subCount(n),0);
    const next=NODES.filter(n=>stateOf(n)==='avail').map(n=>n.nm).join(' · ');
    prog.innerHTML='⚙️ Tamamlanan ders: <b style="color:#46c46a">'+nd+'/'+NODES.length+'</b> &nbsp;·&nbsp; Alt başlık: <b style="color:#46c46a">'+kS+'/'+totS+'</b>'+(next?' &nbsp;·&nbsp; Sıradaki: <b style="color:var(--accent)">'+esc(next)+'</b>':'');
    var _av=new Set(NODES.filter(n=>stateOf(n)==='avail').map(n=>n.id));
    if(window.__ttPrevAv){ var _f=[..._av].filter(x=>!window.__ttPrevAv.has(x)); if(_f.length && window.__ttOnUnlock) window.__ttOnUnlock(_f); }
    window.__ttPrevAv=_av;
    // sidebar ilerleme omurgası da bu durumdan besleniyor (işaret/içe aktar → anında yansısın)
    if(window.__railSync) window.__railSync();
  }

  function recompute(n){
    if(n.sub.every((_,i)=>subs.has(n.id+':'+i))) done.add(n.id); else done.delete(n.id);
  }

  function show(id){
    sel=id; render();
    const n=byId[id], st=stateOf(n);
    const unlocks=NODES.filter(m=>m.pre.includes(id));
    const chips=n.pre.length
      ? n.pre.map(p=>'<span style="display:inline-block; margin:2px 4px 2px 0; padding:2px 9px; border-radius:10px; font-size:12px; border:1px solid '+(done.has(p)?'#46c46a; color:#46c46a':'#e06a6a; color:#e06a6a')+'">'+esc(byId[p].nm)+(done.has(p)?' ✓':' ✗')+'</span>').join('')
      : '<span style="color:var(--muted)">yok — ilk ders</span>';
    const ul=unlocks.length? unlocks.map(m=>esc(m.nm)).join(' · ') : '—';
    const dis=(st==='locked')?' disabled':'';
    const reals=n.real.map(r=>'<div style="margin:3px 0">'+r[0]+' '+esc(r[1])+'</div>').join('');
    const list=n.sub.map((t,i)=>{
      const c=subs.has(n.id+':'+i);
      return '<label style="display:flex; gap:8px; align-items:flex-start; margin:5px 0; font-size:13px; cursor:pointer">'
        +'<input type="checkbox" data-sub="'+n.id+':'+i+'"'+(c?' checked':'')+dis+' style="margin-top:2px; accent-color:#46c46a">'
        +'<span'+(c?' style="color:#46c46a"':'')+'>'+esc(t)+'</span></label>';
    }).join('');
    let btns='';
    if(n.tab) btns+='<button class="addbtn" data-go="'+n.tab+'"'+(n.gostage?' data-gostage="'+n.gostage+'"':'')+' style="background:var(--blue); color:#fff">'+(n.golabel||'Sayfada aç →')+'</button> ';
    if(n.alt) n.alt.forEach((a,i)=>{ btns+='<button class="addbtn" data-altgo="'+i+'" style="background:#24405f; color:#cfe7ff; border:1px solid #3d6a99">'+esc(a.nm)+' →</button> '; });
    btns+='<button class="addbtn" data-pedia="'+n.id+'" style="background:var(--accent); color:#101830">📖 Keşif Defteri&#39;da oku</button> ';
    if(st!=='locked') btns+='<button class="addbtn" data-tg="'+n.id+'" style="background:'+(done.has(n.id)?'var(--panel); color:var(--muted); border:1px solid var(--line)':'var(--green); color:#0b2a12')+'">'+(done.has(n.id)?'↩ Hepsini geri al':'✔ Hepsini tamamladım')+'</button>';
    info.innerHTML='<b style="font-size:16px">'+esc(n.nm)+'</b>'
      +' <span style="font-size:12px; color:var(--muted)">('+(st==='done'?'tamamlandı':st==='avail'?'sıradaki':'kilitli — önce gerekenleri aç')+')</span>'
      +'<div style="margin:8px 0; line-height:1.6">'+n.d+'</div>'
      +'<div style="font-size:12px; color:var(--accent); font-weight:700; margin:12px 0 4px">👤 KEŞİF — Keşif Defteri</div>'
      +'<div style="font-size:13px; line-height:1.6; color:#ccd5e8">'+n.sci+'</div>'
      +'<div style="font-size:12px; color:var(--accent); font-weight:700; margin:12px 0 4px">🌍 GERÇEK DÜNYADA NEYİ AÇTI</div>'
      +'<div style="font-size:13px; line-height:1.5; color:#ccd5e8">'+reals+'</div>'
      +'<div style="font-size:12px; color:var(--accent); font-weight:700; margin:12px 0 4px">⛓️ GEREKENLER</div>'
      +'<div style="font-size:13px">'+chips+'</div>'
      +'<div style="font-size:12px; color:var(--accent); font-weight:700; margin:12px 0 4px">📋 ALT BAŞLIKLAR '+(st==='locked'?'(kilit açılınca işaretlenebilir)':'— bitirdiğini işaretle')+'</div>'
      +list
      +'<div style="font-size:12px; color:var(--accent); font-weight:700; margin:12px 0 4px">🔓 BUNU AÇINCA AÇILIR</div>'
      +'<div style="font-size:13px; margin-bottom:10px">'+ul+'</div>'
      +btns;
    info.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
      const t=document.querySelector('.navbtn[data-model="'+b.dataset.go+'"]'); if(t) t.click();
      const gs=b.dataset.gostage;
      if(gs) setTimeout(()=>{ // düğüm dersin belirli bir aşamasına gidiyorsa (ör. Vanishing → RNN'in Ekstra bölümü): aşamayı aç ve kaydır
        const m=document.getElementById('model-'+b.dataset.go), cl=m&&m.querySelector('.tpl-cl[data-stage="'+gs+'"]');
        if(cl){const h=cl.querySelector('.tpl-head'); if(h&&h.classList.contains('closed')) h.click(); cl.scrollIntoView({behavior:'smooth',block:'start'});}
      },150);
    }));
    info.querySelectorAll('[data-altgo]').forEach(b=>b.addEventListener('click',()=>{ const a=n.alt[+b.dataset.altgo]; window.__goStage(a.tab||n.tab, a.st, a.sel); }));
    info.querySelectorAll('[data-pedia]').forEach(b=>b.addEventListener('click',()=>{
      const t=document.querySelector('.navbtn[data-model="pedia"]'); if(t) t.click();
      setTimeout(()=>{ const el=document.getElementById('pedia-'+b.dataset.pedia); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); },60);
    }));
    info.querySelectorAll('[data-sub]').forEach(cb=>cb.addEventListener('change',()=>{
      const key=cb.dataset.sub;
      if(cb.checked) subs.add(key); else subs.delete(key);
      recompute(n); save(); show(id);
    }));
    info.querySelectorAll('[data-tg]').forEach(b=>b.addEventListener('click',()=>{
      if(done.has(n.id)){ n.sub.forEach((_,i)=>subs.delete(n.id+':'+i)); done.delete(n.id); }
      else { n.sub.forEach((_,i)=>subs.add(n.id+':'+i)); done.add(n.id); }
      save(); show(n.id);
    }));
    if(window.__ttAfterShow) window.__ttAfterShow(n, st, info);
  }

  // ---- Madalyon tarzı hover tooltip'i ---------------------------------
  // Paylaşılan [data-pop] pop-up motoruyla (js/lesson-linreg.js) İSTEMEDEN
  // çakışmasın diye AYRI ve sadece HOVER'da çalışan küçük bir kopyası —
  // o motor click'te "pinle" davranışına geçiyor, bizim .tn click'i zaten
  // seç + alt paneli aç işine bakıyor; ikisi aynı elemanda olsaydı bir
  // tıklama hem seçerdi hem pop-up'ı pinlerdi (bkz. #ytInfoPanel'de aynı
  // gerekçeyle data-pop yerine data-info kullanılması, CLAUDE.md). Görsel
  // dili (.xt-pop/.xp-bas/.xp-sat) paylaşılan CSS'ten AYNEN alıyor, motoru
  // bağımsız.
  (function(){
    const tip=document.createElement('div');
    tip.className='xt-pop'; tip.id='ttHoverTip'; tip.hidden=true;
    document.body.appendChild(tip);
    let hideT=null;
    function place(el){
      const r=el.getBoundingClientRect(), g=8;
      const pw=tip.offsetWidth, ph=tip.offsetHeight;
      let x=r.left+r.width/2-pw/2;
      x=Math.max(g, Math.min(x, window.innerWidth-pw-g));
      let y=r.bottom+8;
      if(y+ph>window.innerHeight-g) y=r.top-ph-8;
      y=Math.max(g, Math.min(y, window.innerHeight-ph-g));
      tip.style.left=Math.round(x)+'px';
      tip.style.top=Math.round(y)+'px';
    }
    function content(id){
      const n=byId[id]; if(!n) return '';
      const st=stateOf(n);
      const lockLine = st==='done' ? '✅ Tamamlandı'
        : st==='avail' ? '🔓 Sıradaki · Alt başlık '+subCount(n)+'/'+n.sub.length
        : '🔒 Kilitli — önce gerekli: '+n.pre.map(p=>byId[p].nm).join(', ');
      return '<div class="xp-bas">'+esc(n.nm)+'</div>'
        +'<div class="xp-sat">'+n.d+'</div>'
        +(n.alt&&n.alt.length?'<div class="xp-sat" style="color:#9fd6ff; font-size:11.5px">📎 Alt ders: '+n.alt.map(a=>esc(a.nm)).join(' · ')+' — karttaki satıra tıkla</div>':'')
        +'<div class="xp-sat" style="color:var(--muted); font-size:11.5px">'+esc(lockLine)+'</div>';
    }
    svg.addEventListener('mouseover', e=>{
      const g=e.target.closest && e.target.closest('.tn[data-id]');
      if(!g) return;
      clearTimeout(hideT);
      tip.innerHTML=content(g.dataset.id);
      tip.style.left='-9999px'; tip.hidden=false;
      place(g);
    });
    svg.addEventListener('mouseout', e=>{
      const g=e.target.closest && e.target.closest('.tn[data-id]');
      if(!g) return;
      clearTimeout(hideT);
      hideT=setTimeout(()=>{ tip.hidden=true; }, 60);
    });
  })();

  render();
  // pencere yatay/dikey eşiği aşınca (döndürme, tarayıcı yeniden boyutlandırma) ağacı yeniden diz
  let _ttRt;
  window.addEventListener('resize', ()=>{
    clearTimeout(_ttRt);
    _ttRt=setTimeout(()=>{ if(ttVert()!==VERT) render(); }, 150);
  });

  // ---- araç çubuğu: tam ekran, yatay/dikey, büyüt/küçült ----
  function ttToolSync(){
    const q=id=>document.getElementById(id);
    if(!q('ttTools')) return;
    ['auto','h','v'].forEach(m=>{const b=q('ttM_'+m); if(b) b.classList.toggle('on',TT_MODE===m)});
    const z=q('ttZv'); if(z) z.textContent='%'+(Math.round(TT_Z*1000)/10);
    const f=q('ttFs'); if(f) f.textContent=document.body.classList.contains('tt-full')?'✕ Tam ekrandan çık':'⛶ Tam ekran';
  }
  (function(){
    const q=id=>document.getElementById(id);
    if(!q('ttTools')) return;
    ['auto','h','v'].forEach(m=>{const b=q('ttM_'+m); if(b) b.onclick=()=>{TT_MODE=m; render();}});
    const zoom=f=>{TT_Z=Math.max(0.4,Math.min(2.5,Math.round(TT_Z*f*1000)/1000)); render();};
    q('ttZm').onclick=()=>zoom(1/1.2); q('ttZp').onclick=()=>zoom(1.2); q('ttZv').onclick=()=>{TT_Z=TT_Z0; render();};
    const fs=on=>{document.body.classList.toggle('tt-full',on); render();};
    q('ttFs').onclick=()=>fs(!document.body.classList.contains('tt-full'));
    // görünüm: 🗺️ Dersler (varsayılan, her açılışta) ↔ 📜 Makaleler (iframe, ilk seçilişte yüklenir)
    const box=q('ttBox'), pap=q('ttPapers'), pf=q('ttPapF');
    const view=v=>{ const p=v==='pap'; box.classList.toggle('tt-pap',p); pap.hidden=!p;
      q('ttV_les').classList.toggle('on',!p); q('ttV_pap').classList.toggle('on',p);
      if(p && !pf.getAttribute('src')) pf.setAttribute('src', pf.dataset.src);
      if(!p) render(); };
    q('ttV_les').onclick=()=>view('les'); q('ttV_pap').onclick=()=>view('pap');
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.body.classList.contains('tt-full')) fs(false); });
    ttToolSync();
  })();
  window.__ttShow=show;
  window.__ttAPI={ NODES:NODES, stateOf:stateOf };
  window.__ttGet=function(){ return { done:[...done], subs:[...subs] }; };
  window.__ttImport=function(d,s){ done.clear(); (d||[]).forEach(x=>done.add(x)); subs.clear(); (s||[]).forEach(x=>subs.add(x)); save(); render(); };
})();

/* ---- Yapı Taşları: "Türev Kuralları" mini ilerleme ağacı (#matSvg) ----
   Ana Yol Haritası'yla AYNI GÖRSEL DİL (kart/kablo/kilit), TAMAMEN AYRI
   bir sistem — kendi localStorage anahtarı, kendi 4 düğümü. Ana tree'ye
   dokunmuyor, ondan hiçbir şey içe aktarmıyor (bilinçli kod tekrarı). */
(function(){
  const svg = document.getElementById('matSvg'); if(!svg) return;

  const MNODES = [
    {id:'t_turev',  pre:[]},
    {id:'t_zincir', pre:['t_turev']},
    {id:'t_ex',     pre:['t_zincir']},
    {id:'t_bolum',  pre:['t_zincir']},
  ];
  const byId = {}; MNODES.forEach(n => byId[n.id] = n);

  const MK = 'attn_mat_done_v1';
  let done;
  try{ done = new Set(JSON.parse(localStorage.getItem(MK) || '[]')); }catch(e){ done = new Set(); }
  function save(){ try{ localStorage.setItem(MK, JSON.stringify([...done])); }catch(e){} }

  function stateOf(n){
    if(done.has(n.id)) return 'done';
    if(n.pre.every(p => done.has(p))) return 'avail';
    return 'locked';
  }

  let sel = null;

  function render(){
    const req = new Set();
    if(sel){
      const stack = [sel];
      while(stack.length){
        const id = stack.pop();
        if(req.has(id)) continue;
        req.add(id);
        const nd = byId[id];
        if(nd) nd.pre.forEach(p => stack.push(p));
      }
    }
    svg.querySelectorAll('.mte').forEach(p => {
      const targetId = p.dataset.pop === 'kt_34' ? 't_zincir'
        : p.dataset.pop === 'kt_45' ? 't_ex'
        : p.dataset.pop === 'kt_46' ? 't_bolum' : null;
      const srcId = p.dataset.pop === 'kt_34' ? 't_turev' : 't_zincir';
      p.classList.toggle('te-on', done.has(srcId));
      p.classList.toggle('te-off', !done.has(srcId));
      p.classList.toggle('te-req', !!(targetId && req.has(targetId)));
    });
    svg.querySelectorAll('.mtn').forEach(g => {
      const n = byId[g.dataset.id]; if(!n) return;
      const st = stateOf(n);
      g.classList.remove('tn-done', 'tn-avail', 'tn-locked', 'sel');
      g.classList.add('tn-' + st);
      if(sel === n.id) g.classList.add('sel');
      const sub = g.querySelector('.mtsub');
      if(sub) sub.textContent = st === 'done' ? '✓ Tamamlandı' : st === 'avail' ? 'Sırada' : 'Önce öncekini bitir';
    });
    document.querySelectorAll('.mat-done-btn').forEach(btn => {
      const id = btn.dataset.matId;
      const isDone = done.has(id);
      btn.classList.toggle('done', isDone);
      btn.textContent = isDone ? '✓ Tamamladın' : '✓ Bu modülü tamamladım';
    });
  }

  svg.querySelectorAll('.mtn').forEach(g => {
    g.addEventListener('click', () => { sel = (sel === g.dataset.id) ? null : g.dataset.id; render(); });
  });

  document.querySelectorAll('#model-matematik .acc-module[data-mat-id]').forEach(mod => {
    const matchId = mod.dataset.matId;
    if(!byId[matchId]) return;   // guvenlik: bilmedigimiz bir id gelirse dokunma
    const body = mod.querySelector(':scope > .acc-body');
    if(!body || body.querySelector(':scope > .mat-done-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mat-done-btn';
    btn.dataset.matId = matchId;
    btn.textContent = '✓ Bu modülü tamamladım';
    btn.addEventListener('click', () => {
      if(done.has(matchId)) done.delete(matchId); else done.add(matchId);
      save(); render();
    });
    body.insertBefore(btn, body.firstChild);
  });

  render();
})();

/* ---- Yapı Taşları: EN ÜST "6 kategori" mini ilerleme ağacı ----
   #matSvg'den FARKLI olarak burası saf SVG değil: kartlar gerçek DOM
   elemanı (.yt-card), sadece bağlayıcı kablolar SVG (.yt-cables — JS her
   render'da kartların GERÇEK ekran konumuna göre yeniden çiziyor). Bunun
   nedeni: bir kategoriye tıklanınca modül listesinin GERÇEK DOM AKIŞINDA
   (reflow, kendi sütunundaki sonraki kartı iterek) açılabilmesi —
   floating/absolute değil, "gömülü", sitenin geri kalanıyla aynı fontu
   kullanıyor. Ana tree'ye ve matSvg'ye hâlâ dokunmuyor, kasıtlı ayrı
   sistem (kendi localStorage anahtarı, kendi düğümleri). */
(function(){
  const cols = document.querySelector('#ytTreeWrap .yt-cols'); if(!cols) return;
  const inner = document.querySelector('#ytTreeWrap .yt-tree-inner');
  const cablesSvg = document.querySelector('#ytTreeWrap .yt-cables');
  const infoPanel = document.getElementById('ytInfoPanel');
  const PLACEHOLDER_HTML = '<div class="yt-info-placeholder">🖱️ Bir kart ya da kabloya dokun — açıklaması burada görünür.</div>';

  const YNODES = [
    {id:'t_sayi',  pre:[]},
    {id:'t_turev', pre:['t_sayi']},
    {id:'t_akt',   pre:['t_turev']},
    {id:'t_ileri', pre:['t_turev']},
    {id:'t_ist',   pre:[]},
    {id:'t_trig',  pre:[]},
  ];
  const byId = {}; YNODES.forEach(n => byId[n.id] = n);

  const EDGES = [
    {pop:'yt_req_turev', from:'t_sayi',  to:'t_turev'},
    {pop:'yt_req_akt',   from:'t_turev', to:'t_akt'},
    {pop:'yt_req_ileri', from:'t_turev', to:'t_ileri'},
  ];

  // kategori -> modul listesi (en temel ders seviyesine kadar) — bir
  // kategori kartina tiklaninca hemen altina (kendi sutununda, gercek
  // DOM akisinda) bunu gosterir, satira tiklaninca asagidaki gercek
  // modul acordion'una scroll+ac.
  const CAT_LABEL = {
    t_sayi:'Sayı Sistemleri', t_turev:'Türev Kuralları', t_akt:'Aktivasyon Fonksiyonlarının Türevleri',
    t_ileri:'İleri Konular', t_ist:'İstatistik', t_trig:'Trigonometri',
  };
  const CAT_MODULES = {
    t_sayi: [
      {n:1, id:'ytmod-1', label:'Üstel Fonksiyon ve e Sayısı'},
      {n:2, id:'ytmod-2', label:'Logaritma ve ln'},
    ],
    t_turev: [
      {n:3, id:'ytmod-3', label:'Türev — anlık değişim hızı'},
      {n:4, id:'ytmod-4', label:'Zincir Kuralı ⭐'},
      {n:5, id:'ytmod-5', label:"eˣ'in Türevi"},
      {n:6, id:'ytmod-6', label:"Bölüm Kuralı → Sigmoid'in Türevi"},
    ],
    t_akt: [
      {n:7, id:'ytmod-7', label:'tanh ve Türevi'},
      {n:8, id:'ytmod-8', label:'ReLU ve Leaky ReLU'},
    ],
    t_ileri: [
      {n:9, id:'ytmod-9', label:'Kısmi Türev, Gradyan, Softmax'},
    ],
    t_ist: [
      {n:10, id:'ytmod-10', label:'Ortalama, Varyans, Standart Sapma'},
      {n:11, id:'ytmod-11', label:'Normal (Gauss) Dağılımı'},
      {n:12, id:'ytmod-12', label:'Olasılık ve Çapraz Entropi'},
      {n:15, id:'ytmod-15', label:'Değerlendirme Metrikleri'},
    ],
    t_trig: [
      {n:13, id:'ytmod-13', label:'Sin, Cos ve Birim Çember'},
      {n:14, id:'ytmod-14', label:'Pozisyonel Kodlamaya Köprü'},
    ],
  };

  // modul -> o modulun SAHNE/ornek bolumleri (bir dalin dali — kullanici
  // isteği: "herşeyin temsilini göstermek istiyorum"). İlk denemede
  // ✏️ Alıştırmalar soruları kullanılmıştı ama kullanıcı bunun yerine
  // modül içindeki .pts/<h3> sahne başlıklarını istedi (Sahne 1 - köprüden
  // top, "h→0" tanımı, Sahne 3 - en ucuz köprü, vb). Bir mod listesi
  // satirina tiklaninca (sahnesi varsa) sagina — ayni AGAC/KABLO gorsel
  // dilinde bir dal gibi — acilir; bir sahneye tiklaninca asagidaki gercek
  // .pts bolumune scroll+ac (openScene). Modul 5-9 ve 14'un ayri sahnesi
  // yok — onlara tiklamak dogrudan openModule'e duser.
  const MOD_SCENES = {
    "ytmod-1": [{n:1, id:"yts-1-1", label:"🔬 Kendin türet: kahveyi parçalara böl, e kendiliğinden çıksın"}, {n:2, id:"yts-1-2", label:"🎲 En çarpıcı örnek: %37 kuralı — e sana ne zaman \"dur\" diyeceğini söylüyor"}, {n:3, id:"yts-1-3", label:"📈 e'yi özel yapan şey: eğrinin eğimi, eğrinin kendisine eşit"}],
    "ytmod-2": [{n:1, id:"yts-2-1", label:"📳 En çarpıcı örnek: \"7.8 ile 6.8 arası sadece 1 fark\" yanılgısı"}, {n:2, id:"yts-2-2", label:"🎯 Neden −ln(p)? — kayıp fonksiyonunun içindeki logaritma"}],
    "ytmod-3": [{n:1, id:"yts-3-1", label:"🎯 Bir cümleyle: türev = o anki eğim = hızın kendisi"}, {n:2, id:"yts-3-2", label:"🌉 Sahne 1 — Köprüden bırakılan top"}, {n:3, id:"yts-3-3", label:"🍪 Sahne 2 — Kurabiye tezgahı"}, {n:4, id:"yts-3-4", label:"🔬 Türevin resmi tanımı — \"h → 0\" ne demek, elle küçült"}, {n:5, id:"yts-3-5", label:"🏗️ Sahne 3 — En ucuz köprü: türev = 0 nerede?"}, {n:6, id:"yts-3-6", label:"🧰 Pratik hesap kuralları (formal tanımdan çıkar; her seferinde limit almazsın)"}],
    "ytmod-4": [{n:1, id:"yts-4-1", label:"🎯 Bir cümleyle: zincir kuralı = yol üstündeki oranları çarp"}, {n:2, id:"yts-4-2", label:"🔗 Sahne 1 — Canlı örnek: y=(2x+1)³'ün teğeti"}, {n:3, id:"yts-4-3", label:"💱 Sahne 2 — Döviz zinciri: TL → EUR → USD → Altın"}, {n:4, id:"yts-4-4", label:"🌡️ Sahne 3 — Sigmoid'in türevi: dışın türevi × içinin türevi (canlı)"}, {n:5, id:"yts-4-5", label:"📝 Yazıya dökmek — kalıp örnekler"}],
    "ytmod-10": [{n:1, id:"yts-10-1", label:"🎯 En çarpıcı örnek: neden fark kareleniyor, mutlak değer değil?"}],
    "ytmod-11": [{n:1, id:"yts-11-1", label:"📐 En çarpıcı örnek: 68-95-99.7 kuralı"}],
    "ytmod-12": [{n:1, id:"yts-12-1", label:"🔁 En çarpıcı örnek: bu formülü zaten görmüştün"}],
    "ytmod-15": [{n:1, id:"yts-15-1", label:"🎯 En çarpıcı örnek: %99 doğrulukla sıfır hasta yakalamak"}, {n:2, id:"yts-15-2", label:"📖 Log-loss (çapraz entropi) formülü nasıl okunur?"}],
    "ytmod-13": [{n:1, id:"yts-13-1", label:"⚡ En çarpıcı örnek: 45° neden RMS'in sırrı"}, {n:2, id:"yts-13-2", label:"🔬 Birim çember + dalga — açıyı kendin döndür"}],
  };

  function openModule(modId){
    const mod = document.getElementById(modId); if(!mod) return;
    const cat = mod.closest('.acc-category');
    if(cat) cat.classList.add('open');
    mod.classList.add('open');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      mod.scrollIntoView({behavior:'smooth', block:'start'});
    }));
  }

  function openScene(sid){
    const sc = document.getElementById(sid); if(!sc) return;
    const mod = sc.closest('.acc-module');
    const cat = sc.closest('.acc-category');
    if(cat) cat.classList.add('open');
    if(mod) mod.classList.add('open');
    // "Sahne N" bloğu kendi de kapanır/açılırsa (varsayılan kapalı),
    // scroll'dan önce onu da aç — aksi halde gizli bir kutuya scroll eder.
    const sHead = sc.querySelector(':scope > .sahne-head');
    const sBody = sc.querySelector(':scope > .sahne-body');
    if(sHead) sHead.classList.remove('closed');
    if(sBody) sBody.classList.remove('closed');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      sc.scrollIntoView({behavior:'smooth', block:'start'});
    }));
  }

  function cardOf(id){ return cols.querySelector('.yt-card[data-id="' + id + '"]'); }

  // sag-ustteki #ytInfoPanel'i gosterir -- floating/absolute bir tooltip
  // DEGIL, kutunun kendi sag-ust bos alaninda sabit duran bir panel
  // (kullanici geri bildirimi: komsu kartlarin ustune binen yazi
  // istemiyordu). xt-src icerigini (ayni XOR/NN/matSvg pop-up'lari gibi)
  // aynen kullaniyor.
  function showInfo(key){
    if(!infoPanel) return;
    const src = document.getElementById('xtsrc-' + key);
    infoPanel.innerHTML = src ? src.innerHTML : PLACEHOLDER_HTML;
    if(window.MathJax && MathJax.typesetPromise && /\\[(\[]/.test(infoPanel.textContent)) MathJax.typesetPromise([infoPanel]).catch(()=>{});
  }

  // hangi MODUL'lerin kendi sahne dali acik (birden fazla olabilir) —
  // openSet'ten (kategori seviyesi) AYRI bir seviye, ayni "dalin dali"
  // mantigiyla.
  let openScSet = new Set();

  // her ACIK kategorinin kendi kartinin hemen ALTINA (ayni sutun icinde,
  // .yt-ml-inline sibling'i olarak) mod listesini ekler — DOM akisinda
  // gercek reflow. Birden fazla kategori ayni anda acik olabilir
  // ("hepsini goster" butonu). Bir modulun sahnesi varsa (MOD_SCENES) ve
  // openScSet'te acik ise, o modul satiri bir ".yt-ml-pair" flex
  // sarmalayicisina alinip YANINA (altina DEGIL — kullanici: "altına
  // değil sağına dal gibi") bir sahne kutusu (.yt-ml-scenebox) ekleniyor;
  // .yt-col/.yt-ml-inline genislikleri max-content oldugu icin bu buyume
  // GERCEK flex reflow ile komsu sutunlari saga iter, hicbir seyin
  // ustune binmez (ayni #ytInfoPanel'de ogrenilen ders).
  function renderModList(){
    cols.querySelectorAll('.yt-ml-inline').forEach(el => el.remove());
    openSet.forEach(id => {
      const mods = CAT_MODULES[id]; if(!mods) return;
      const card = cardOf(id); if(!card) return;
      const box = document.createElement('div');
      box.className = 'yt-ml-inline';
      box.innerHTML = '<div class="yt-ml-title">📂 ' + (CAT_LABEL[id] || id) + ' içindekiler</div>'
        + mods.map(m => '<div class="yt-ml-row" data-mod-id="' + m.id + '"><span class="yt-ml-n">' + m.n + '.</span><span>' + m.label + '</span></div>').join('');
      card.insertAdjacentElement('afterend', box);
      box.querySelectorAll('.yt-ml-row').forEach(row => {
        const modId = row.dataset.modId;
        const scenes = MOD_SCENES[modId];
        row.addEventListener('click', e => {
          e.stopPropagation();
          if(!scenes || !scenes.length){ openModule(modId); return; }
          if(openScSet.has(modId)) openScSet.delete(modId); else openScSet.add(modId);
          render();
        });
        if(scenes && scenes.length && openScSet.has(modId)){
          const pair = document.createElement('div');
          pair.className = 'yt-ml-pair';
          row.replaceWith(pair);
          pair.appendChild(row);
          const sceneBox = document.createElement('div');
          sceneBox.className = 'yt-ml-scenebox';
          sceneBox.innerHTML = '<div class="yt-ml-title">🎬 Sahneler</div>'
            + scenes.map(sc => '<div class="yt-ml-row yt-ml-scene" data-scene-id="' + sc.id + '">' + sc.label + '</div>').join('');
          pair.appendChild(sceneBox);
          sceneBox.querySelectorAll('.yt-ml-scene').forEach(srow => {
            srow.addEventListener('click', e => { e.stopPropagation(); openScene(srow.dataset.sceneId); });
          });
        }
      });
    });
  }

  // kablolari (.yt-cables) kartlarin O ANKI GERCEK ekran konumuna gore
  // yeniden cizer — bir sutunda mod listesi acilip kartlar kayinca (ya da
  // pencere resize olunca) cagrilir, statik koordinat TUTULMUYOR.
  function drawCables(){
    if(!cablesSvg || !inner) return;
    const innerRect = inner.getBoundingClientRect();
    function bend(x1, y1, x2, y2){
      const mx = (x1 + x2) / 2;
      return y1 === y2 ? ('M' + x1 + ' ' + y1 + ' H' + x2)
        : ('M' + x1 + ' ' + y1 + ' H' + mx + ' V' + y2 + ' H' + x2);
    }
    const mainPaths = EDGES.map(e => {
      const fromCard = cardOf(e.from), toCard = cardOf(e.to);
      if(!fromCard || !toCard) return '';
      const fr = fromCard.getBoundingClientRect(), tr = toCard.getBoundingClientRect();
      const d = bend(fr.right - innerRect.left, fr.top - innerRect.top + fr.height / 2,
                      tr.left - innerRect.left, tr.top - innerRect.top + tr.height / 2);
      return '<path class="te-off" data-info="' + e.pop + '" tabindex="0" role="button" aria-label="neden gerekli" d="' + d + '"/>';
    }).join('');
    // acik sahne dallarinin (.yt-ml-pair icindeki satir -> sahne kutusu)
    // baglanti kablolari -- kilit/durum tasimiyorlar, sadece gorsel
    // "dal" baglantisi (.yt-scwire).
    const scenePaths = Array.from(cols.querySelectorAll('.yt-ml-pair')).map(pair => {
      const row = pair.querySelector(':scope > .yt-ml-row');
      const scBox = pair.querySelector(':scope > .yt-ml-scenebox');
      if(!row || !scBox) return '';
      const rr = row.getBoundingClientRect(), sr = scBox.getBoundingClientRect();
      const d = bend(rr.right - innerRect.left, rr.top - innerRect.top + rr.height / 2,
                      sr.left - innerRect.left, sr.top - innerRect.top + sr.height / 2);
      return '<path class="yt-scwire" d="' + d + '"/>';
    }).join('');
    cablesSvg.innerHTML = mainPaths + scenePaths;
    // durum siniflarini (te-on/te-off/te-req) yeniden uygula (innerHTML sildi)
    applyCableStates();
  }

  function applyCableStates(){
    if(!cablesSvg) return;
    const req = new Set();
    if(highlightId){
      const stack = [highlightId];
      while(stack.length){
        const id = stack.pop();
        if(req.has(id)) continue;
        req.add(id);
        const nd = byId[id];
        if(nd) nd.pre.forEach(p => stack.push(p));
      }
    }
    cablesSvg.querySelectorAll('path').forEach(p => {
      const e = EDGES.find(x => x.pop === p.dataset.info); if(!e) return;
      p.classList.toggle('te-on', done.has(e.from));
      p.classList.toggle('te-off', !done.has(e.from));
      p.classList.toggle('te-req', req.has(e.to));
    });
  }

  // kablo hover/tiklama -> sag-ust panelde aciklama (event delegation,
  // cunku yollar drawCables()'ta her seferinde yeniden olusturuluyor)
  if(cablesSvg){
    cablesSvg.addEventListener('mouseover', e => {
      const p = e.target.closest && e.target.closest('path[data-info]');
      if(p) showInfo(p.dataset.info);
    });
    cablesSvg.addEventListener('click', e => {
      const p = e.target.closest && e.target.closest('path[data-info]');
      if(p) showInfo(p.dataset.info);
    });
  }
  window.addEventListener('resize', () => drawCables());

  const YK = 'attn_yt_done_v1';
  let done;
  try{ done = new Set(JSON.parse(localStorage.getItem(YK) || '[]')); }catch(e){ done = new Set(); }
  function save(){ try{ localStorage.setItem(YK, JSON.stringify([...done])); }catch(e){} }

  function stateOf(n){
    if(done.has(n.id)) return 'done';
    if(n.pre.every(p => done.has(p))) return 'avail';
    return 'locked';
  }

  // openSet: hangi kategorilerin mod listesi ACIK (birden fazla olabilir,
  // "hepsini goster" ile hepsi). highlightId: kablo onkosul-zincirini
  // vurgulamak icin TEK bir secim (sadece kart tiklamasiyla degisir,
  // toplu ac/kapa'dan etkilenmez).
  let openSet = new Set();
  let highlightId = null;

  function render(){
    cols.querySelectorAll('.yt-card').forEach(card => {
      const n = byId[card.dataset.id]; if(!n) return;
      const st = stateOf(n);
      card.classList.remove('tn-done', 'tn-avail', 'tn-locked', 'sel');
      card.classList.add('tn-' + st);
      if(highlightId === n.id) card.classList.add('sel');
      const sub = card.querySelector('.yt-card-sub');
      if(sub) sub.textContent = st === 'done' ? '✓ Tamamlandı' : st === 'avail' ? 'Sırada' : 'Önce öncekini bitir';
    });
    document.querySelectorAll('.yt-done-btn').forEach(btn => {
      const id = btn.dataset.ytId;
      const isDone = done.has(id);
      btn.classList.toggle('done', isDone);
      btn.textContent = isDone ? '✓ Tamamladın' : '✓ Bu kategoriyi tamamladım';
    });
    renderModList();
    // getBoundingClientRect() zaten senkron reflow tetikler, rAF'a gerek yok —
    // mod listesi eklenip/kaldirilip sutunlar DOM'da guncellendikten hemen
    // sonra kablolar dogru (guncel) konumla cizilir.
    drawCables();
  }

  cols.querySelectorAll('.yt-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      if(openSet.has(id)){ openSet.delete(id); highlightId = null; }
      else { openSet.add(id); highlightId = id; }
      showInfo(card.dataset.info);
      render();
    });
    card.addEventListener('mouseenter', () => showInfo(card.dataset.info));
  });

  const showAllBtn = document.getElementById('ytShowAll');
  const hideAllBtn = document.getElementById('ytHideAll');
  if(showAllBtn) showAllBtn.addEventListener('click', () => {
    openSet = new Set(YNODES.map(n => n.id));
    openScSet = new Set(Object.keys(MOD_SCENES));
    highlightId = null; render();
  });
  if(hideAllBtn) hideAllBtn.addEventListener('click', () => {
    openSet.clear(); openScSet.clear(); highlightId = null; render();
  });

  document.querySelectorAll('#model-matematik .acc-category[data-yt-id]').forEach(cat => {
    const matchId = cat.dataset.ytId;
    if(!byId[matchId]) return;   // guvenlik: bilmedigimiz bir id gelirse dokunma
    const body = cat.querySelector(':scope > .acc-body');
    if(!body || body.querySelector(':scope > .yt-done-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'yt-done-btn';
    btn.dataset.ytId = matchId;
    btn.textContent = '✓ Bu kategoriyi tamamladım';
    btn.addEventListener('click', () => {
      if(done.has(matchId)) done.delete(matchId); else done.add(matchId);
      save(); render();
    });
    body.insertBefore(btn, body.firstChild);
  });

  render();
})();

/* ---- sol panel: ilerleme omurgası — sidebar'ı teknoloji ağacının canlı yansımasına çevirir ----
   Her ders butonu, ağaçtaki karşılık gelen düğümün durumunu (araştırıldı/sıradaki/kilitli) ve
   alt başlık ilerlemesini gösterir. Tek doğruluk kaynağı ağacın kendi localStorage durumu;
   burada hiçbir ilerleme SAKLANMIYOR, sadece okunuyor (__ttAPI + __ttGet).
   render() içinden __railSync çağrıldığı için işaretleme/içe aktarma anında yansır. */
(function(){
  const sb=document.querySelector('.sidebar'); if(!sb) return;
  const btns=[...sb.querySelectorAll('.navbtn')];
  if(!btns.length) return;

  // üstteki ilerleme kapsülü (sürüm etiketinin altına)
  const cap=document.createElement('div');
  cap.className='sb-prog';
  cap.innerHTML='<div class="sb-prog-top"><span>⚡ İLERLEME</span><b id="sbProgN">0/0</b></div>'
    +'<div class="sb-prog-bar"><i id="sbProgBar"></i></div>'
    +'<div class="sb-prog-sub" id="sbProgSub">—</div>';
  const anchor=sb.querySelector('.sb-ver') || sb.querySelector('.sb-title');
  if(anchor) anchor.insertAdjacentElement('afterend', cap);
  const capN=cap.querySelector('#sbProgN'), capBar=cap.querySelector('#sbProgBar'), capSub=cap.querySelector('#sbProgSub');

  /* Sidebar sırası = teknoloji ağacının sırası. Ağaçtaki çağ (tier) ve o çağ içindeki
     dikey konuma (v) göre diziyoruz — yani ağacı soldan sağa, yukarıdan aşağı okuma sırası.
     Böylece HTML'deki sıra ağaçtan saparsa (ör. ağaca yeni düğüm eklenirse) panel
     kendini otomatik düzeltir; tek doğruluk kaynağı yine ağaç. */
  function applyTreeOrder(){
    const api=window.__ttAPI; if(!api) return;
    const HEAD={yol:-2, pedia:-1};              // ders değil, hep en üstte
    const head=[], lessons=[], extra=[];        // extra = ağaçta düğümü olmayan düğmeler (ör. 🧭 Transformer Haritası ekstra dersi) → sona
    const ALTP={}; api.NODES.forEach(n=>(n.alt||[]).forEach(a=>{ if(a.tab && a.tab!==n.tab) ALTP[a.tab]=n.tab; }));   // kendi sayfası olan alt ders → ana ders
    const altB=[];
    btns.forEach(b=>{
      const m=b.dataset.model;
      if(m in HEAD){ head.push([HEAD[m], b]); return; }
      if(ALTP[m]){ b.classList.add('sb-altbtn'); b.dataset.altparent=ALTP[m]; if(!b.querySelector('.sb-altk')) b.insertAdjacentHTML('beforeend','<small class="sb-altk">📎 Softmax\'ın alt dersi</small>'.replace('Softmax',(api.NODES.find(x=>x.tab===ALTP[m])||{nm:''}).nm.replace(/^\S+\s/,'').replace(/ &.*/,''))); altB.push(b); return; }
      const n=m ? api.NODES.find(x=>x.tab===m) : null;
      if(n) lessons.push([n.tier, n.v, b, n.lane==='img'?1:0]); else extra.push(b);
    });
    head.sort((a,b)=>a[0]-b[0]);
    // iki kollu çağda (aynı tier'ler) önce 💬 dil kolu, sonra 🎨 görüntü kolu gelsin
    lessons.sort((a,b)=> (a[0]>=9&&b[0]>=9? a[3]-b[3]:0) || a[0]-b[0] || a[1]-b[1]);
    const seq=[...head.map(x=>x[1]), ...lessons.map(x=>x[2])];
    altB.forEach(b=>{ const i=seq.findIndex(x=>x.dataset.model===b.dataset.altparent); if(i>=0) seq.splice(i+1,0,b); else extra.push(b); });
    extra.forEach(e=>seq.push(e));

    const parent=btns[0].parentNode, note=sb.querySelector('.sb-note');
    seq.forEach(b=>{ if(note) parent.insertBefore(b, note); else parent.appendChild(b); });

    /* Kenarlık rengi = dersin ağaçtaki ÇAĞI. Böylece renkler süs değil, bilgi:
       düğüm noktası "ne kadar ilerledim"i, kenarlık "hangi çağdayım"ı söylüyor.
       Renkleri anlamlı kılmak için çağ başlarına küçük birer ayraç etiketi giriyor. */
    /* Soğuktan sıcağa net ayrışan 5 renk (plazma tayfı: mavi→mor→pembe→turuncu→altın)
       — ağacın kendi çağ sırasıyla birebir aynı ilerleme, ama her biri bir öncekiyle
       karıştırılmayacak kadar uzak bir tonda (iki bitişik çağ da "soğuk" ya da ikisi
       de "sıcak" olsa bile ton farkı göze çarpsın diye). */
    const ERAC=[
      {t0:0,  t1:1,  c:'46,134,255',  nm:'📜 TEMELLER'},
      {t0:2,  t1:3,  c:'156,77,255',  nm:'⚙️ NÖRAL AĞLAR'},
      {t0:4,  t1:5,  c:'229,71,155',  nm:'🌉 DİZİ MODELLEME'},
      {t0:6,  t1:6,  c:'255,122,51',  nm:'🎯 TRANSFORMER'},
      {t0:7,  t1:8,  c:'255,201,60',  nm:'🚀 YAPAY ZEKÂ DEVRİMİ'},
      {t0:9,  t1:10, c:'64,200,170',  nm:'💬 UYGULAMADA LLM', lane:'llm'},
      {t0:9,  t1:10, c:'236,110,190', nm:'🎨 GÖRÜNTÜ ÜRETİMİ', lane:'img'}
    ];
    const META='90,120,216';
    sb.querySelectorAll('.sb-era,.sb-quiz,.sb-branch').forEach(e=>e.remove());
    btns.forEach(b=>b.classList.remove('sb-inlane'));
    let branchDone=false;
    let curEra=null;
    const eraLast=new Map(), eraLes=new Map();   // çağ → son ders düğmesi / ders anahtarları
    seq.forEach(b=>{
      const m=b.dataset.model;
      if(b.dataset.altparent){   // alt ders: ana dersin çağında, çağ testine dahil, etiket açmaz
        const pb=seq.find(x=>x.dataset.model===b.dataset.altparent); if(pb) b.style.setProperty('--era-c', pb.style.getPropertyValue('--era-c'));
        if(curEra){ eraLast.set(curEra,b); eraLes.get(curEra).push(m); }
        return;
      }
      const n=m ? api.NODES.find(x=>x.tab===m) : null;
      if(!n){ b.style.setProperty('--era-c', META); return; }   // ders değil (Yol Haritası/Keşif Defteri)
      const e=ERAC.find(x=>n.tier>=x.t0 && n.tier<=x.t1 && (!x.lane || x.lane===n.lane));
      if(!e) return;
      b.style.setProperty('--era-c', e.c);
      if(e.lane) b.classList.add('sb-inlane');   // devrimden sonraki iki kol: içeriden
      eraLast.set(e,b); if(!eraLes.has(e)) eraLes.set(e,[]); eraLes.get(e).push(m);
      if(e!==curEra){
        curEra=e;
        const lab=document.createElement('div');
        lab.className='sb-era'+(e.lane?' sb-era-lane':'');
        lab.innerHTML='<b></b>'; lab.querySelector('b').textContent=e.nm;
        lab.style.setProperty('--era-c', e.c);
        if(e.lane && !branchDone){   // iki kolun ortak üst başlığı (haritadaki «Devrimin iki kolu» çağı)
          branchDone=true;
          const br=document.createElement('div');
          br.className='sb-branch';
          br.innerHTML='<b>🌱 Devrimin iki kolu</b><span>Yapay zekâ devriminin devamı: Attention\'dan çıkan iki yol. Biri ötekinin önkoşulu değil — istediğin koldan başla.</span>';
          br.style.setProperty('--era-c','255,201,60');   // YZ Devrimi'nin rengi: kollar o çağın içinde
          parent.insertBefore(br, b);
        }
        parent.insertBefore(lab, b);
      }
    });
    // her çağın son dersinden sonra çağ testi kutusu, en sonda genel test (js/quiz.js açar)
    const mkQ=(key,title,lessons,n,c,cls)=>{
      const q=document.createElement('button');
      q.className='sb-quiz'+(cls?' '+cls:''); q.type='button';
      q.dataset.qkey=key; q.dataset.title=title; q.dataset.lessons=lessons.join(','); q.dataset.n=n;
      q.style.setProperty('--era-c', c);
      q.innerHTML='<span class="sbq-t"></span><span class="sbq-best"></span>';
      q.querySelector('.sbq-t').textContent=title;
      return q;
    };
    let lastQ=null; const allLes=[];
    ERAC.forEach((e,i)=>{
      const b=eraLast.get(e); if(!b) return;
      const ls=eraLes.get(e); allLes.push(...ls);
      const nm=e.nm.replace(/^(\S+)\s+/,'');
      const qn=Math.min(12,ls.length*10);
      const q=mkQ('era'+i,'🏁 '+(nm.charAt(0)+nm.slice(1).toLocaleLowerCase('tr')).replace(/\bllm\b/,'LLM')+' testi · '+qn+' soru',ls,qn,e.c);
      b.insertAdjacentElement('afterend',q); lastQ=q;
    });
    if(lastQ){
      const g=mkQ('genel','🏆 Genel test — bütün çağlar · 20 soru',allLes,20,'255,201,60','sbq-gen');
      lastQ.insertAdjacentElement('afterend',g);
    }
    if(window.__quizSbSync) window.__quizSbSync();
    // alt-navigasyon aktif butonun ardında kalmalı (yeniden dizince kopmasın)
    const sn=sb.querySelector('.subnav'), act=sb.querySelector('.navbtn.active');
    if(sn && act) act.insertAdjacentElement('afterend', sn);
    // güç hattı ilk/son düğümde yarım kalsın
    btns.forEach(b=>b.classList.remove('rail-first','rail-last'));
    seq[0].classList.add('rail-first');
    seq[seq.length-1].classList.add('rail-last');
  }
  applyTreeOrder();

  function sync(){
    const api=window.__ttAPI, get=window.__ttGet;
    if(!api || !get) return;
    const st=get();
    const subs=new Set(st.subs||[]);
    let doneN=0, kS=0, totS=0, nextNm='';

    btns.forEach(b=>{
      b.classList.remove('rail-done','rail-avail','rail-locked','rail-meta');
      const m=b.dataset.model;
      const node=m ? api.NODES.find(n=>n.tab===m) : null;
      if(!node){ b.classList.add('rail-meta'); b.style.setProperty('--prog','0%'); return; }
      const s=api.stateOf(node);
      const k=node.sub.reduce((a,_,i)=>a+(subs.has(node.id+':'+i)?1:0),0);
      const N=node.sub.length;
      b.classList.add('rail-'+s);
      b.style.setProperty('--prog', (N?Math.round(k/N*100):0)+'%');
      b.title=(s==='done'?'✓ Tamamlandı':s==='avail'?'⚡ Sıradaki':'🔒 Kilitli — önce gerekenleri aç')
        +' · alt başlık '+k+'/'+N;
    });

    api.NODES.forEach(n=>{
      totS+=n.sub.length;
      kS+=n.sub.reduce((a,_,i)=>a+(subs.has(n.id+':'+i)?1:0),0);
      const s=api.stateOf(n);
      if(s==='done') doneN++;
      else if(s==='avail' && !nextNm) nextNm=n.nm;
    });

    const T=api.NODES.length;
    capN.textContent=doneN+'/'+T;
    capBar.style.width=(T?Math.round(doneN/T*100):0)+'%';
    capSub.innerHTML=(nextNm?'⚡ Sıradaki: <b style="color:var(--accent)">'+nextNm+'</b>':'🎓 Tüm dersler tamamlandı')
      +'<br>alt başlık '+kS+'/'+totS;
  }

  window.__railSync=sync;
  sync();
})();

/* ---- kutu boya-eşitleyici ----
   HTML'de ~60 kutuda inline `border-left:3px solid X` var (her biri kendi konusunun
   rengini taşıyor). CSS bu inline rengi okuyamadığı için, kutunun çerçevesi ve hover
   parıltısı ile sol kenarı farklı renklerde kalırdı. Burada hesaplanmış sol-kenar
   rengini okuyup kutunun --bc değişkenine yazıyoruz → üç şey de aynı renge oturuyor.
   Sadece inline border-left'i OLAN kutulara dokunuyoruz; diğerleri CSS'teki tip
   rengini (leylak/mor/altın/turkuaz) korusun diye elleniyor değil. */
(function(){
  const boxes=document.querySelectorAll('.pts[style*="border-left"], .callout[style*="border-left"], .tip[style*="border-left"]');
  boxes.forEach(el=>{
    const m=getComputedStyle(el).borderLeftColor.match(/[\d.]+/g);
    if(m && m.length>=3) el.style.setProperty('--bc', m.slice(0,3).join(','));
  });
})();

/* ---- sol panel: sürüklenebilir genişlik ---- */
(function(){
  const rs=document.getElementById('sbResizer'); if(!rs) return;
  const root=document.documentElement;
  let w=215;
  try{ const s=parseInt(localStorage.getItem('attn_sbw')||'',10); if(s>=150&&s<=420) w=s; }catch(e){}
  root.style.setProperty('--sbw', w+'px');
  let drag=false, sx=0, sw=0;
  rs.addEventListener('pointerdown',e=>{ drag=true; sx=e.clientX; sw=w; rs.classList.add('on'); rs.setPointerCapture(e.pointerId); e.preventDefault(); });
  rs.addEventListener('pointermove',e=>{ if(!drag) return; w=Math.max(150, Math.min(420, sw+(e.clientX-sx))); root.style.setProperty('--sbw', w+'px'); });
  rs.addEventListener('pointerup',()=>{ drag=false; rs.classList.remove('on'); try{ localStorage.setItem('attn_sbw', String(w)); }catch(e){} });
})();

/* ---- panel scroll ile ekrandan çıkınca yüzer (açılıp kapanabilir + tamamen kapatılabilir) ---- */
function setupFloatingPanel(ids){
  const anchor=document.getElementById(ids.anchor);
  const panel=document.getElementById(ids.panel);
  const floatWrap=document.getElementById(ids.floatWrap);
  const floatBody=document.getElementById(ids.floatBody);
  const floatHead=document.getElementById(ids.floatHead);
  const floatToggle=document.getElementById(ids.floatToggle);
  const floatClose=document.getElementById(ids.floatClose);
  if(!anchor||!panel||!floatWrap||!floatBody||!floatHead) return;

  let floating=false, collapsed=false, closed=false;

  function setCollapsed(c){
    collapsed=c;
    floatWrap.classList.toggle('rc-float-collapsed', collapsed);
    if(floatToggle) floatToggle.textContent = collapsed ? '▸' : '▾';
  }
  if(ids.startCollapsed) setCollapsed(true);

  /* ---- sürükleme (başlık çubuğundan) ---- */
  const storageKey = ids.storageKey;
  let dragging=false, moved=false, sx=0, sy=0, sLeft=0, sTop=0;
  floatHead.addEventListener('pointerdown', (e)=>{
    if(e.target.closest('.rc-float-toggle,.rc-float-close')) return;
    dragging=true; moved=false;
    const rect=floatWrap.getBoundingClientRect();
    sLeft=rect.left; sTop=rect.top; sx=e.clientX; sy=e.clientY;
    floatHead.setPointerCapture(e.pointerId);
  });
  floatHead.addEventListener('pointermove', (e)=>{
    if(!dragging) return;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    if(Math.abs(dx)>3||Math.abs(dy)>3) moved=true;
    if(!moved) return;
    let nl=Math.max(4, Math.min(window.innerWidth-floatWrap.offsetWidth-4, sLeft+dx));
    let nt=Math.max(4, Math.min(window.innerHeight-32, sTop+dy));
    floatWrap.style.left=nl+'px'; floatWrap.style.top=nt+'px';
    floatWrap.style.right='auto'; floatWrap.style.bottom='auto';
  });
  function endDrag(){
    if(!dragging) return;
    dragging=false;
    if(moved && storageKey){
      try{ localStorage.setItem(storageKey, JSON.stringify({left:floatWrap.style.left, top:floatWrap.style.top})); }catch(e){}
    }
  }
  floatHead.addEventListener('pointerup', endDrag);
  floatHead.addEventListener('pointercancel', endDrag);
  floatHead.addEventListener('click', ()=>{
    if(moved){ moved=false; return; }
    setCollapsed(!collapsed);
  });
  if(storageKey){
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(saved && saved.left && saved.top){
        floatWrap.style.left=saved.left; floatWrap.style.top=saved.top; floatWrap.style.right='auto';
      }
    }catch(e){}
  }

  function unfloat(){
    floating=false;
    anchor.parentNode.insertBefore(panel, anchor.nextSibling);
    floatWrap.style.display='none';
  }
  if(floatClose) floatClose.addEventListener('click', (e)=>{
    e.stopPropagation();
    closed=true;
    if(floating) unfloat();
  });

  let ticking=false;
  function checkFloat(){
    ticking=false;
    if(document.getElementById('model-rnn') && !document.getElementById('model-rnn').classList.contains('active')) return;
    const top=anchor.getBoundingClientRect().top;
    if(top<0){
      if(closed) return;
      if(!floating){
        floating=true;
        floatBody.appendChild(panel);
        floatWrap.style.display='block';
        // ilk kez açılıyorsa ve sürüklenerek taşınmamışsa, referans panelin altına yerleştir (alt alta)
        if(ids.stackBelow && !floatWrap.style.left){
          const ref=document.getElementById(ids.stackBelow);
          if(ref && ref.style.display!=='none'){
            const r=ref.getBoundingClientRect();
            floatWrap.style.top=(r.bottom+10)+'px';
          }
        }
      }
    } else {
      closed=false;
      if(floating) unfloat();
    }
  }
  function onScroll(){ if(!ticking){ ticking=true; requestAnimationFrame(checkFloat); } }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  document.querySelectorAll('.navbtn').forEach(b=> b.addEventListener('click', ()=> setTimeout(checkFloat, 50)));
  checkFloat();
}
// Yüzen paneller şimdilik kapalı — hem sayfada tekrar/karmaşa yaratıyorlardı hem de detach/re-attach anında scroll zıplamasına yol açıyorlardı.
// setupFloatingPanel({anchor:'rcSliderAnchor', panel:'rcSliderPanel', floatWrap:'rcFloatWrap', floatBody:'rcFloatBody', floatHead:'rcFloatHead', floatToggle:'rcFloatToggle', floatClose:'rcFloatClose', storageKey:'attn_rcFloatSliderPos', startCollapsed:true});
// setupFloatingPanel({anchor:'rcDiagramAnchor', panel:'rcDiagramPanel', floatWrap:'rcDiagramFloatWrap', floatBody:'rcDiagramFloatBody', floatHead:'rcDiagramFloatHead', floatToggle:'rcDiagramFloatToggle', floatClose:'rcDiagramFloatClose', storageKey:'attn_rcFloatDiagramPos', stackBelow:'rcFloatWrap', startCollapsed:true});

/* ---- sol panel: aç/kapat ---- */
(function(){
  const tg=document.getElementById('sbToggle'); const sb=document.getElementById('sidebar'); if(!tg||!sb) return;
  let collapsed=false;
  try{ collapsed = localStorage.getItem('attn_sbcollapsed')==='1'; }catch(e){}
  function apply(){
    sb.classList.toggle('collapsed', collapsed);
    tg.textContent = collapsed ? '▶' : '◀';
    tg.title = collapsed ? 'Paneli aç' : 'Paneli kapat';
  }
  apply();
  tg.addEventListener('click', ()=>{
    collapsed = !collapsed;
    apply();
    try{ localStorage.setItem('attn_sbcollapsed', collapsed ? '1' : '0'); }catch(e){}
  });
})();

/* ---- Keşif Defteri gezinme ---- */
(function(){
  document.querySelectorAll('[data-ped-tree]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.pedTree;
    const t=document.querySelector('.navbtn[data-model="yol"]'); if(t) t.click();
    setTimeout(()=>{ if(window.__ttShow) window.__ttShow(id); const el=document.getElementById('techInfo'); if(el) el.scrollIntoView({behavior:'smooth', block:'center'}); },80);
  }));
  document.querySelectorAll('[data-ped-tab]').forEach(b=>b.addEventListener('click',()=>{
    const t=document.querySelector('.navbtn[data-model="'+b.dataset.pedTab+'"]'); if(t) t.click();
    const sc=b.dataset.pedScroll;
    if(sc){ setTimeout(()=>{ const el=document.getElementById(sc); if(el) el.scrollIntoView({behavior:'smooth', block:'start'}); },80); }
  }));
})();

/* ---- LSTM: Simülasyon hücre şeması (lstmPipe) — ağırlık/girdi kaydırıcılarından ---- */
(function(){
  const pipe=document.getElementById('lstmPipe'); if(!pipe) return;
  const $=id=>document.getElementById(id);
  const F=(v,d=3)=>(isFinite(v)?v:0).toFixed(d);
  const sig=z=>1/(1+Math.exp(-z));
  const wpx=v=>Math.max(1.5, 2+9*Math.min(2, Math.abs(v)));

  /* --- 1) vana paneli --- */
  function valve(x,y,val,label,col){
    return '<circle cx="'+x+'" cy="'+y+'" r="17" fill="#0d1426" stroke="'+col+'" stroke-width="2.5"/>'
      +'<circle cx="'+x+'" cy="'+y+'" r="'+(3+12*val)+'" fill="'+col+'" opacity="0.55"/>'
      +'<text x="'+x+'" y="'+(y-24)+'" text-anchor="middle" font-size="11" fill="'+col+'" font-weight="700">'+label+'='+F(val,2)+'</text>';
  }
  function seg(x1,y1,x2,y2,w,col){
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" opacity="0.85"/>';
  }
  function lbl(x,y,t,col,sz){
    return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(sz||11)+'" fill="'+(col||'#ccd5e8')+'">'+t+'</text>';
  }
  function drawPipe(){
    const rv=id=>parseFloat($(id).value);
    const x=rv('lv_x'), hp=rv('lv_hp'), cp=rv('lv_cp');
    const Wt={}, zz={};
    ['f','i','c','o'].forEach(g=>{ Wt[g]=[rv('lv_W'+g),rv('lv_U'+g),rv('lv_b'+g)]; zz[g]=Wt[g][0]*x+Wt[g][1]*hp+Wt[g][2];
      ['W','U','b'].forEach((p,k)=>{ $('lv_'+p+g+'_v').textContent=F(Wt[g][k],2); }); });
    ['x','hp','cp','y'].forEach(k=>{ const e=$('lv_'+k+'_v'); if(e&&$('lv_'+k)) e.textContent=F(rv('lv_'+k),2); });
    const f=sig(zz.f), i=sig(zz.i), o=sig(zz.o), ct=Math.tanh(zz.c);
    $('lv_f').value=f; $('lv_i').value=i; $('lv_o').value=o; $('lv_ct').value=ct;
    const c=f*cp+i*ct, h=o*Math.tanh(c);
    pipe.setAttribute('viewBox','0 0 760 390');
    if(!pipe.dataset.sized){ pipe.style.minWidth='0'; pipe.style.width='100%'; pipe.style.maxWidth='760px'; pipe.style.display='block'; pipe.style.margin='0 auto'; }
    pipe.innerHTML=window.lstmCellSvg('lp_',{f:f,i:i,o:o,cp:cp,ct:ct,fc:f*cp,ic:i*ct,c:c,tc:Math.tanh(c),h:h,Wt:Wt,zz:zz,x:x,hp:hp},window.__lstmPipeHL||[]);
    $('lv_work').innerHTML=
      'f = σ('+F(Wt.f[0],2)+'·'+F(x,2)+' + '+F(Wt.f[1],2)+'·'+F(hp,2)+' + '+F(Wt.f[2],2)+') = σ('+F(zz.f)+') = <b>'+F(f)+'</b>   i = <b>'+F(i)+'</b>   c̃ = <b>'+F(ct)+'</b>   o = <b>'+F(o)+'</b>\n'+
      'c = f·c₋₁ + i·c̃ = ('+F(f,2)+')('+F(cp,2)+') + ('+F(i,2)+')('+F(ct,2)+')   = <b>'+F(c)+'</b>\n'+
      'h = o·tanh(c)  = ('+F(o,2)+')·tanh('+F(c)+') = ('+F(o,2)+')('+F(Math.tanh(c))+')   = <b>'+F(h)+'</b>'+
      ($('lv_y')?'\nL = ½(h − y)² = ½('+F(h)+' − '+F(rv('lv_y'),2)+')² = <b>'+F(0.5*Math.pow(h-rv('lv_y'),2),4)+'</b>':'');
    const tv=(id,t)=>{const e=$(id); if(e) e.textContent=t;};
    tv('lvT_f',F(f,2)); tv('lvT_cp',F(cp,2)); tv('lvT_fc',F(f*cp,2)); tv('lvT_i',F(i,2)); tv('lvT_ip',Math.round(i*100));
    tv('lvT_ct',F(ct,2)); tv('lvT_ic',F(i*ct,2)); tv('lvT_o',F(o,2)); tv('lvT_c',F(c,2)); tv('lvT_h',F(h,3));
    if(window.__lstmStepRefresh) window.__lstmStepRefresh();
    if(window.__lstmSimRender) window.__lstmSimRender();
    if(window.__lstmBigRender) window.__lstmBigRender();
  }
  ['lv_x','lv_hp','lv_cp','lv_y'].filter(id=>$(id)).concat(['f','i','c','o'].reduce((r,g)=>r.concat(['lv_W'+g,'lv_U'+g,'lv_b'+g]),[])).forEach(id=>$(id).addEventListener('input',drawPipe));
  window.__lstmPipeRedraw=drawPipe;
  drawPipe();

  // (eski "tam hücre" oyuncağı kaldırıldı: aynı hesap artık Simülasyon'daki tek hücrede, js/lesson-lstm-sim.js)
})();

/* ---- vektör & nokta çarpım oyuncağı ---- */
(function(){
  const cv=document.getElementById('vecCanvas'); if(!cv) return;
  const ctx=cv.getContext('2d');
  const wk=document.getElementById('vecWork');
  const vd=document.getElementById('vecVerdict');
  const F=(v,d=2)=>(isFinite(v)?v:0).toFixed(d);
  const W=cv.width, H=cv.height, CX=W/2, CY=H/2, S=52; // 1 birim = 52px
  let a={x:2.2,y:1.0}, b={x:1.2,y:2.2}, drag=null;

  const px=v=>CX+v*S, py=v=>CY-v*S;
  const ux=p=>(p-CX)/S, uy=p=>(CY-p)/S;

  function arrow(v,col){
    const x=px(v.x), y=py(v.y);
    ctx.strokeStyle=col; ctx.fillStyle=col; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(CX,CY); ctx.lineTo(x,y); ctx.stroke();
    const ang=Math.atan2(y-CY,x-CX);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x-12*Math.cos(ang-0.42), y-12*Math.sin(ang-0.42));
    ctx.lineTo(x-12*Math.cos(ang+0.42), y-12*Math.sin(ang+0.42));
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x,y,7,0,7); ctx.fillStyle=col; ctx.globalAlpha=0.35; ctx.fill(); ctx.globalAlpha=1;
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    // ızgara
    ctx.strokeStyle='#17203a'; ctx.lineWidth=1;
    for(let i=-3;i<=3;i++){
      ctx.beginPath(); ctx.moveTo(px(i),0); ctx.lineTo(px(i),H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0,py(i)); ctx.lineTo(W,py(i)); ctx.stroke();
    }
    ctx.strokeStyle='#465273'; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(0,CY); ctx.lineTo(W,CY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(CX,0); ctx.lineTo(CX,H); ctx.stroke();
    const dot=a.x*b.x+a.y*b.y;
    const la=Math.hypot(a.x,a.y), lb=Math.hypot(b.x,b.y);
    const cos=dot/(la*lb||1);
    // izdüşüm: a'nın b üzerine gölgesi
    const t=dot/((lb*lb)||1);
    const fx=b.x*t, fy=b.y*t;
    ctx.setLineDash([4,4]); ctx.strokeStyle='#95a2c2'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(px(a.x),py(a.y)); ctx.lineTo(px(fx),py(fy)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle=cos>=0?'#46c46a':'#e06a6a'; ctx.lineWidth=5; ctx.globalAlpha=0.7;
    ctx.beginPath(); ctx.moveTo(CX,CY); ctx.lineTo(px(fx),py(fy)); ctx.stroke();
    ctx.globalAlpha=1;
    // açı yayı
    const a1=Math.atan2(-a.y,a.x), a2=Math.atan2(-b.y,b.x);
    ctx.strokeStyle='#ffd24a'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.arc(CX,CY,26,a1,a2, ((a2-a1+Math.PI*2)%(Math.PI*2))>Math.PI);
    ctx.stroke();
    arrow(a,'#3a7afe'); arrow(b,'#f0a032');
    ctx.font='bold 13px Segoe UI';
    ctx.fillStyle='#3a7afe'; ctx.fillText('a', px(a.x)+10, py(a.y)-8);
    ctx.fillStyle='#f0a032'; ctx.fillText('b', px(b.x)+10, py(b.y)-8);
    // panel
    const th=Math.acos(Math.max(-1,Math.min(1,cos)))*180/Math.PI;
    wk.innerHTML=
      'a = ('+F(a.x)+', '+F(a.y)+')    b = ('+F(b.x)+', '+F(b.y)+')\n'+
      '\n<b>Cebir:</b>\na·b = a<sub>x</sub>b<sub>x</sub> + a<sub>y</sub>b<sub>y</sub>\n    = ('+F(a.x)+')('+F(b.x)+') + ('+F(a.y)+')('+F(b.y)+')\n    = <b>'+F(dot)+'</b>\n'+
      '\n<b>Geometri:</b>\n|a| = '+F(la)+'   |b| = '+F(lb)+'   θ = '+F(th,1)+'°\n|a||b|cosθ = '+F(la)+' × '+F(lb)+' × '+F(cos,3)+' = <b>'+F(la*lb*cos)+'</b>  ✓ aynı!\n'+
      '\n<b>cosine benzerliği</b> = '+F(cos,3);
    let verdict, col;
    if(cos>0.7){ verdict='😍 Neredeyse aynı yöne bakıyorlar → <b>çok benzer</b>. Attention burada yüksek skor verirdi.'; col='#46c46a'; }
    else if(cos>0.25){ verdict='🙂 Yönler uyumlu → <b>benzer sayılır</b>.'; col='#46c46a'; }
    else if(cos>-0.25){ verdict='😐 Neredeyse dik → <b>alakasız</b>. Nokta çarpım ~0; gölge noktaya büzüldü.'; col='#95a2c2'; }
    else { verdict='🙃 Zıt yönler → <b>karşıt</b>. Nokta çarpım negatif; gölge geriye düştü.'; col='#e06a6a'; }
    vd.innerHTML='<span style="color:'+col+'">'+verdict+'</span>';
  }
  function pos(e){
    const r=cv.getBoundingClientRect();
    const sx=cv.width/r.width, sy=cv.height/r.height;
    const c=e.touches?e.touches[0]:e;
    return { x:(c.clientX-r.left)*sx, y:(c.clientY-r.top)*sy };
  }
  function near(p,v){ return Math.hypot(p.x-px(v.x), p.y-py(v.y))<20; }
  function down(e){ const p=pos(e); if(near(p,a)) drag=a; else if(near(p,b)) drag=b; if(drag) e.preventDefault(); }
  function move(e){
    if(!drag) return;
    const p=pos(e);
    drag.x=Math.max(-3.2,Math.min(3.2,ux(p.x)));
    drag.y=Math.max(-3.2,Math.min(3.2,uy(p.y)));
    draw(); e.preventDefault();
  }
  function up(){ drag=null; }
  cv.addEventListener('mousedown',down); cv.addEventListener('mousemove',move);
  window.addEventListener('mouseup',up);
  cv.addEventListener('touchstart',down,{passive:false}); cv.addEventListener('touchmove',move,{passive:false});
  cv.addEventListener('touchend',up);
  cv.style.cursor='grab';
  draw();
})();

/* ---- softmax & temperature oyuncağı ---- */
(function(){
  const bars=document.getElementById('smBars'); if(!bars) return;
  const $=id=>document.getElementById(id);
  const F=(v,d=3)=>(isFinite(v)?v:0).toFixed(d);
  const WORDS=[
    {w:'uyudu',  col:'#46c46a'},
    {w:'kaçtı',  col:'#3a7afe'},
    {w:'havladı',col:'#f0a032'},
    {w:'mor',    col:'#e06a6a'}
  ];
  function calc(){
    const T=parseFloat($('smT').value);
    const logits=WORDS.map((w,i)=>parseFloat($('smL'+i).value));
    const exps=logits.map(z=>Math.exp(z/T));
    const S=exps.reduce((a,b)=>a+b,0);
    const ps=exps.map(e=>e/S);
    return {T,logits,exps,S,ps};
  }
  function render(){
    const r=calc();
    $('smT_v').textContent=F(r.T,2);
    WORDS.forEach((w,i)=>{ $('smL'+i+'_v').textContent=F(r.logits[i],1); });
    bars.innerHTML=WORDS.map((w,i)=>
      '<div style="display:flex; align-items:center; gap:10px; margin:7px 0">'
      +'<span style="min-width:70px; text-align:right; font-size:13px">'+w.w+'</span>'
      +'<div style="flex:1; background:#0d1426; border-radius:6px; height:26px; overflow:hidden">'
      +'<div style="width:'+(r.ps[i]*100)+'%; height:100%; background:'+w.col+'; transition:width .25s; border-radius:6px"></div></div>'
      +'<b style="min-width:56px; font-size:13px; color:'+w.col+'">%'+(r.ps[i]*100).toFixed(1)+'</b></div>'
    ).join('');
    $('smWork').innerHTML=
      'T = '+F(r.T,2)+'  →  önce z/T, sonra e üzeri:\n'
      +WORDS.map((w,i)=>(w.w+'        ').slice(0,8)+' z = '+F(r.logits[i],1)+'   e^('+F(r.logits[i]/r.T,2)+') = '+F(r.exps[i])).join('\n')
      +'\ntoplam = '+F(r.S)+'\n'
      +WORDS.map((w,i)=>(w.w+'        ').slice(0,8)+' p = '+F(r.exps[i])+' / '+F(r.S)+' = <b>'+F(r.ps[i])+'</b>').join('\n')
      +'\nΣp = '+F(r.ps.reduce((a,b)=>a+b,0),3)+'   ✓ her zaman 1';
    let v;
    if(r.T<=0.35) v='🥶 <b>Düşük sıcaklık:</b> dağılım keskinleşti — model neredeyse hep en yüksek skoru seçer (greedy). Güvenli ama tekrarcı.';
    else if(r.T<=1.3) v='🙂 <b>Dengeli bölge:</b> güçlü aday öne çıkıyor ama alternatiflere de şans var. Sohbet modellerinin tipik ayarı.';
    else v='🥵 <b>Yüksek sıcaklık:</b> dağılım düzleşti — "mor" bile şans buluyor. Yaratıcı… ya da saçma. LLM "halüsinasyonlarının" bir kaynağı.';
    $('smVerdict').innerHTML=v;
    // sözel anlatım: en güçlü iki aday arasındaki fark → oran
    const ord=r.logits.map((z,i)=>i).sort((a,b)=>r.logits[b]-r.logits[a]),i0=ord[0],i1=ord[1];
    const tr=x=>F(x,2).replace('.',','),pc=x=>'%'+(x*100).toFixed(0);
    const dz=r.logits[i0]-r.logits[i1],dT=dz/r.T,ratio=Math.exp(dT);
    const dHalf=Math.exp(dz/(r.T/2)),dDouble=Math.exp(dz/(r.T*2));
    $('smSoz').innerHTML='«<b>'+WORDS[i0].w+'</b>» adayının puanı, «'+WORDS[i1].w+'» adayınınkinden <b>'+tr(dz)+'</b> fazla. T = '+tr(r.T)+'\'e bölünce fark <b>'+tr(dT)+'</b> olur; e üzeri bu farkı <b>'+tr(ratio)+' kata</b> çevirir. Yani «'+WORDS[i0].w+'», «'+WORDS[i1].w+'» adayından '+tr(ratio)+' kat daha olası ('+pc(r.ps[i0])+' / '+pc(r.ps[i1])+').'
      +'<br>Sıcaklığı yarıya indirsen aynı fark <b>'+tr(dHalf)+' kat</b>, iki katına çıkarsan <b>'+tr(dDouble)+' kat</b> olurdu: <b>T küçüldükçe güçlü aday daha da güçlenir</b>, T büyüdükçe adaylar birbirine yaklaşır.';
  }
  let hist=[];
  $('smSample').addEventListener('click',()=>{
    const r=calc();
    let u=Math.random(), k=WORDS.length-1;
    for(let i=0;i<r.ps.length;i++){ u-=r.ps[i]; if(u<=0){ k=i; break; } }
    hist.push(WORDS[k].w); if(hist.length>10) hist.shift();
    $('smHist').innerHTML='"Kedi mırıldanarak <b style="color:'+WORDS[k].col+'">'+WORDS[k].w+'</b>."  <span style="color:var(--muted)">son çekilişler: '+hist.join(', ')+'</span>';
  });
  ['smT','smL0','smL1','smL2','smL3'].forEach(id=>$(id).addEventListener('input',render));
  render();
})();

/* ---- embedding: 2D kelime uzayı oyuncağı ---- */
(function(){
  const cv=document.getElementById('embCanvas'); if(!cv) return;
  const ctx=cv.getContext('2d');
  const info=document.getElementById('embInfo');
  const F=(v,d=2)=>(isFinite(v)?v:0).toFixed(d);
  const START=[
    {w:'kral',    x:0.9,  y:-0.7, c:'#f0a032'},
    {w:'kraliçe', x:0.9,  y:0.7,  c:'#f0a032'},
    {w:'adam',    x:-0.6, y:-0.7, c:'#3a7afe'},
    {w:'kadın',   x:-0.6, y:0.7,  c:'#3a7afe'},
    {w:'taht',    x:1.2,  y:-0.1, c:'#f0a032'},
    {w:'elma',    x:-1.4, y:-1.6, c:'#46c46a'},
    {w:'armut',   x:-1.1, y:-1.9, c:'#46c46a'},
    {w:'köpek',   x:-1.9, y:1.3,  c:'#e06a6a'}
  ];
  let words=START.map(o=>({...o}));
  let sel=null, drag=null, ghost=null;
  const S=64, CX=cv.width/2, CY=cv.height/2;
  const px=x=>CX+x*S, py=y=>CY-y*S;
  const ux=p=>(p-CX)/S, uy=p=>(CY-p)/S;
  const cos=(a,b)=>{ const d=a.x*b.x+a.y*b.y; const la=Math.hypot(a.x,a.y), lb=Math.hypot(b.x,b.y); return d/((la*lb)||1); };

  function neighbors(t){
    return words.filter(w=>w!==t).map(w=>({w:w.w, s:cos(t,w)})).sort((a,b)=>b.s-a.s).slice(0,3);
  }
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.strokeStyle='#17203a'; ctx.lineWidth=1;
    for(let i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(px(i),0); ctx.lineTo(px(i),cv.height); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,py(i)); ctx.lineTo(cv.width,py(i)); ctx.stroke(); }
    ctx.strokeStyle='#465273'; ctx.beginPath(); ctx.moveTo(0,CY); ctx.lineTo(cv.width,CY); ctx.stroke(); ctx.beginPath(); ctx.moveTo(CX,0); ctx.lineTo(CX,cv.height); ctx.stroke();
    // seçili komşu bağları
    if(sel){
      neighbors(sel).forEach(n=>{
        const w=words.find(x=>x.w===n.w);
        ctx.strokeStyle='rgba(70,196,106,0.5)'; ctx.lineWidth=1.5;
        ctx.beginPath(); ctx.moveTo(px(sel.x),py(sel.y)); ctx.lineTo(px(w.x),py(w.y)); ctx.stroke();
      });
    }
    // analoji hayaleti
    if(ghost){
      ctx.strokeStyle='#ffd24a'; ctx.lineWidth=2; ctx.setLineDash([5,4]);
      ctx.beginPath(); ctx.moveTo(px(ghost.fx),py(ghost.fy)); ctx.lineTo(px(ghost.x),py(ghost.y)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle='#ffd24a'; ctx.beginPath(); ctx.arc(px(ghost.x),py(ghost.y),6,0,7); ctx.fill();
      ctx.font='italic 12px Segoe UI'; ctx.fillText('≈ kraliçe?', px(ghost.x)+9, py(ghost.y)+4);
    }
    words.forEach(w=>{
      const on=sel===w;
      ctx.fillStyle=w.c; ctx.beginPath(); ctx.arc(px(w.x),py(w.y),on?7:5,0,7); ctx.fill();
      if(on){ ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.stroke(); }
      ctx.fillStyle='#e9edf8'; ctx.font=(on?'bold ':'')+'12px Segoe UI';
      ctx.fillText(w.w, px(w.x)+8, py(w.y)-7);
    });
  }
  function showInfo(){
    if(!sel){ info.textContent='Bir kelimeye tıkla → en yakın komşuları burada.'; return; }
    const ns=neighbors(sel);
    info.innerHTML='<b style="color:'+sel.c+'">'+sel.w+'</b> = ('+F(sel.x)+', '+F(sel.y)+')\n\n<b>En yakın komşular (cosine):</b>\n'
      + ns.map((n,i)=>(i+1)+'. '+n.w+'   → '+F(n.s,3)).join('\n')
      + '\n\n<span style="color:var(--muted)">1\'e yakın = neredeyse aynı yön = çok benzer.</span>';
  }
  function pos(e){ const r=cv.getBoundingClientRect(); const c=e.touches?e.touches[0]:e; return {x:(c.clientX-r.left)*cv.width/r.width, y:(c.clientY-r.top)*cv.height/r.height}; }
  function hit(p){ return words.find(w=>Math.hypot(p.x-px(w.x),p.y-py(w.y))<15); }
  function down(e){ const p=pos(e); const w=hit(p); if(w){ drag=w; sel=w; ghost=null; showInfo(); draw(); e.preventDefault(); } }
  function move(e){ if(!drag) return; const p=pos(e); drag.x=Math.max(-3,Math.min(3,ux(p.x))); drag.y=Math.max(-2.6,Math.min(2.6,uy(p.y))); showInfo(); draw(); e.preventDefault(); }
  function up(){ drag=null; }
  cv.addEventListener('mousedown',down); cv.addEventListener('mousemove',move); window.addEventListener('mouseup',up);
  cv.addEventListener('touchstart',down,{passive:false}); cv.addEventListener('touchmove',move,{passive:false}); cv.addEventListener('touchend',up);
  cv.style.cursor='grab';

  document.getElementById('embAnalogy').addEventListener('click',()=>{
    const g=w=>words.find(x=>x.w===w);
    const kral=g('kral'), adam=g('adam'), kadin=g('kadın'), kralice=g('kraliçe');
    const rx=kral.x-adam.x+kadin.x, ry=kral.y-adam.y+kadin.y;
    ghost={x:rx, y:ry, fx:kral.x, fy:kral.y};
    sel=null;
    info.innerHTML='<b>kral − erkek(adam) + kadın</b>\n= ('+F(kral.x)+','+F(kral.y)+') − ('+F(adam.x)+','+F(adam.y)+') + ('+F(kadin.x)+','+F(kadin.y)+')\n= <b style="color:#ffd24a">('+F(rx)+', '+F(ry)+')</b>\n\nkraliçe gerçek konumu: ('+F(kralice.x)+', '+F(kralice.y)+')\n\n<span style="color:#46c46a">→ Sarı nokta kraliçeye çok yakın! Anlam aritmetiği çalışıyor. 🎯</span>';
    draw();
  });
  document.getElementById('embReset').addEventListener('click',()=>{ words=START.map(o=>({...o})); sel=null; ghost=null; showInfo(); draw(); });

  showInfo(); draw();
})();

/* ---- seq2seq: Bahdanau hizalama (alignment) haritası ---- */
(function(){
  const svg=document.getElementById('s2sSvg'); if(!svg) return;
  const wk=document.getElementById('s2sWork');
  const SENT=[
    { src:['I','love','cats'], tgt:['Ben','kedileri','seviyorum'],
      A:[[0.85,0.08,0.07],[0.05,0.10,0.85],[0.10,0.80,0.10]] },
    { src:['She','reads','books'], tgt:['O','kitap','okuyor'],
      A:[[0.88,0.05,0.07],[0.06,0.08,0.86],[0.08,0.84,0.08]] }
  ];
  let si=0, sel=0;
  function draw(){
    const S=SENT[si], nS=S.src.length, nT=S.tgt.length;
    const L=98, T=32, C=68;
    const W=L+nS*C+14, H=T+nT*C+16;
    let s='';
    for(let j=0;j<nS;j++) s+='<text class="at-col" x="'+(L+j*C+C/2)+'" y="'+(T-10)+'" text-anchor="middle">'+S.src[j]+'</text>';
    for(let i=0;i<nT;i++){
      const dim=(sel!==null && sel!==i);
      s+='<text class="at-row'+(sel===i?' cur':'')+'" data-row="'+i+'" x="'+(L-8)+'" y="'+(T+i*C+C/2+4)+'" text-anchor="end" opacity="'+(dim?0.4:1)+'">'+S.tgt[i]+'</text>';
      for(let j=0;j<nS;j++){
        const w=S.A[i][j];
        const op=dim?0.12:(0.12+0.82*w);
        s+='<rect x="'+(L+j*C)+'" y="'+(T+i*C)+'" width="'+(C-3)+'" height="'+(C-3)+'" rx="5" fill="#f0a032" opacity="'+op+'"/>';
        s+='<text class="at-cell" x="'+(L+j*C+(C-3)/2)+'" y="'+(T+i*C+(C-3)/2+4)+'" text-anchor="middle" opacity="'+(dim?0.4:1)+'">%'+Math.round(w*100)+'</text>';
      }
    }
    s+='<text class="at-axis" x="'+(L-8)+'" y="16" text-anchor="end">decoder ↓</text>';
    s+='<text class="at-axis" x="'+(L+nS*C+8)+'" y="'+(T-10)+'" text-anchor="start">← encoder</text>';
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.innerHTML=s;
    svg.querySelectorAll('[data-row]').forEach(t=>{ t.style.cursor='pointer'; t.addEventListener('click',()=>{ sel=(sel===+t.dataset.row)?null:+t.dataset.row; draw(); info(); }); });
  }
  function info(){
    const S=SENT[si];
    if(sel===null){ wk.innerHTML='<b>Nasıl okunur:</b> her <b>satır</b>, decoder\'ın o kelimeyi üretirken kaynak cümlenin neresine baktığını gösterir (toplam %100). Koyu turuncu = çok dikkat.\nSol taraftaki bir kelimeye <b>tıkla</b> → sadece onun hizalamasını izle.\n\n💡 Dikkat et: hizalama <b>köşegen (diagonal) değil</b> — Türkçe ve İngilizce kelime sırası farklı olduğu için decoder, ihtiyaç duyduğu kaynak kelimeye (sırası ne olursa olsun) doğrudan atlıyor. Klasik Seq2Seq\'te bu mümkün değildi — tek bir sabit context vektörü vardı.'; return; }
    const row=S.A[sel];
    const rank=S.src.map((t,j)=>({t,w:row[j]})).sort((a,b)=>b.w-a.w);
    wk.innerHTML='<b style="color:#f0a032">"'+S.tgt[sel]+'"</b> üretilirken dikkat kaynak cümlenin neresinde:\n'
      + rank.map(r=>'  '+(r.t+'      ').slice(0,9)+' %'+Math.round(r.w*100)+'  '+'█'.repeat(Math.round(r.w*20))).join('\n')
      + '\n\n→ En çok <b>"'+rank[0].t+'"</b>ya bakıyor — context vektörü c bu adım için <b>yeniden</b> hesaplanıyor (klasik Seq2Seq\'te tek, sabit c vardı).';
  }
  document.querySelectorAll('.s2sSent').forEach(b=>b.addEventListener('click',()=>{
    si=+b.dataset.s; sel=0;
    document.querySelectorAll('.s2sSent').forEach(x=>{ x.style.background='var(--panel)'; x.style.color='var(--text)'; x.style.border='1px solid var(--line)'; });
    b.style.background='var(--blue)'; b.style.color='#fff'; b.style.border='none';
    draw(); info();
  }));
  draw(); info();
})();

/* ---- transformer bloğu: residual ile/olmadan gradyan kıyası ---- */
(function(){
  const rng=document.getElementById('blkN'); if(!rng) return;
  const nv=document.getElementById('blkNv');
  const barNo=document.getElementById('blkBarNo'), valNo=document.getElementById('blkValNo');
  const barYes=document.getElementById('blkBarYes'), valYes=document.getElementById('blkValYes');
  const FACTOR=0.9; // sezgisel: her bloğun sinyali biraz zayıflattığı varsayımı
  function update(){
    const N=+rng.value;
    nv.textContent=N;
    const no=Math.pow(FACTOR,N);
    barNo.style.width=Math.max(no*100,0.5)+'%';
    valNo.textContent=no.toFixed(no<0.01?4:2);
    barYes.style.width='100%';
    valYes.textContent='1.00';
  }
  rng.addEventListener('input',update);
  update();
})();

/* ---- positional encoding: pozisyon × boyut ısı haritası ---- */
(function(){
  const svg=document.getElementById('posSvg'); if(!svg) return;
  const wk=document.getElementById('posWork');
  const D=12, NPOS=16; // d=12 boyut (6 frekans çifti), 16 pozisyon
  const NFREQ=D/2;
  const freq=[]; for(let i=0;i<NFREQ;i++) freq.push(1/Math.pow(10000, (2*i)/D));
  function val(p,dim){ const i=Math.floor(dim/2); const f=freq[i]; return (dim%2===0) ? Math.sin(p*f) : Math.cos(p*f); }
  let sel=6;
  function col(v){ return v>=0 ? '#f0a032' : '#3a7afe'; }
  function draw(){
    const RL=34, T=42, C=26, RH=22;
    const W=RL+D*C+10, H=T+NPOS*RH+8;
    let s='';
    for(let i=0;i<NFREQ;i++){
      s+='<text x="'+(RL+(2*i)*C+C)+'" y="16" text-anchor="middle" font-size="9" fill="#7d8aab">i='+i+'</text>';
      s+='<text x="'+(RL+2*i*C+C/2)+'" y="'+(T-6)+'" text-anchor="middle" font-size="8.5" fill="#5aa0e0">sin</text>';
      s+='<text x="'+(RL+(2*i+1)*C+C/2)+'" y="'+(T-6)+'" text-anchor="middle" font-size="8.5" fill="#f0a032">cos</text>';
    }
    for(let p=0;p<NPOS;p++){
      const dim=(sel!==null&&sel!==p);
      s+='<text data-row="'+p+'" x="'+(RL-8)+'" y="'+(T+p*RH+RH/2+4)+'" text-anchor="end" font-size="10" fill="'+(sel===p?'#ffd24a':'#7d8aab')+'" font-weight="'+(sel===p?'700':'400')+'">'+p+'</text>';
      for(let d=0;d<D;d++){
        const v=val(p,d), op=dim?0.12:(0.18+0.75*Math.abs(v));
        s+='<rect x="'+(RL+d*C)+'" y="'+(T+p*RH)+'" width="'+(C-2)+'" height="'+(RH-2)+'" rx="3" fill="'+col(v)+'" opacity="'+op.toFixed(2)+'"'+(sel===p?' stroke="#ffd24a" stroke-width="1"':'')+'/>';
      }
    }
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.innerHTML=s;
    svg.querySelectorAll('[data-row]').forEach(t=>{ t.style.cursor='pointer'; t.addEventListener('click',()=>{ sel=(sel===+t.dataset.row)?null:+t.dataset.row; draw(); info(); }); });
  }
  function info(){
    if(sel===null){ wk.innerHTML='<b>Bir pozisyon numarasına tıkla</b> (soldaki sütun) → o pozisyonun 12 boyutluk "parmak izini" gör. 🐢 i=0 sütunu (solda) her satırda hızla değişir, i=5 (sağda) neredeyse hiç değişmez.'; return; }
    const row=[]; for(let d=0;d<D;d++) row.push(val(sel,d).toFixed(2));
    const fast=val(sel,0).toFixed(2), slow=val(sel,D-2).toFixed(2);
    wk.innerHTML='<b style="color:#ffd24a">pos='+sel+'</b> satırının imzası:\n['+row.join(', ')+']\n\n'
      +'🐇 i=0 (hızlı dalga): sin='+fast+' — komşu satırlarla kıyasla ÇOK değişir.\n'
      +'🐢 i='+(NFREQ-1)+' (yavaş dalga): sin='+slow+' — komşu satırlarla neredeyse aynı.\n\n'
      +'→ Bu 12 sayı, kelimenin gerçek anlam vektörüne (embedding) EKLENİR — model artık hem "ne" hem "nerede" bilgisini tek vektörde taşır.';
  }
  draw(); info();
})();

/* ---- eğlence paketi: açılma animasyonu + Ön sezgi + Açılan kapılar + export/import ---- */
(function(){
  if(!document.getElementById('techWonders')) return;
  const F=v=>v;

  // Ön sezgi soruları (konuya başlamadan bilirsen ⚡)
  const BOOST={
    mat:{q:'e sayısının en meşhur özelliği: eˣ\'in türevi nedir?', a:'eˣ — kendi türevidir.'},
    vek:{q:'Birbirine dik iki vektörün nokta çarpımı kaçtır?', a:'0 (cos90°=0).'},
    lin:{q:'Gradyan alçalmada "öğrenmek" hangi yöne yürümektir?', a:'Türevin tersine — yokuş aşağı (hatanın azaldığı yön).'},
    akt:{q:'Sigmoid türevinin (σ(1−σ)) alabileceği en büyük değer?', a:'0.25 (z=0\'da).'},
    xor:{q:'XOR\'u ayırmak için en az kaç doğru gerekir?', a:'İki — tek doğru dört noktanın en fazla üçünü doğru ayırabilir.'},
    rnn:{q:'RNN\'i basit ağdan ayıran, diziyi işlemesini sağlayan şey?', a:'Hafıza — gizli durum hₜ.'},
    emb:{q:'"kral − erkek + kadın" vektör aritmetiği neye yaklaşır?', a:'kraliçe.'},
    van:{q:'Geriye akan gradyan çarpanı sürekli <1 ise uzun dizide ne olur?', a:'Söner → vanishing gradient.'},
    soft:{q:'Softmax çıktılarının toplamı her zaman kaçtır?', a:'1 (bir olasılık dağılımıdır).'},
    lstm:{q:'LSTM\'de gradyanı bozulmadan taşıyan "otoyol" neresi?', a:'Cell state (c) — kapılarla korunan hafıza hattı.'},
    s2s:{q:'Koca cümleyi tek vektöre sıkıştırmanın yarattığı sorun?', a:'Bilgi darboğazı (uzun cümlede kayıp).'},
    att:{q:'QKᵀ matrisinin bir hücresi neyi ölçer?', a:'İki kelimenin benzerliğini (nokta çarpım).'},
    mha:{q:'Multi-head, tek attention yerine ne yapar?', a:'Aynı anda birçok paralel "bakış" (kafa) çalıştırır.'},
    pos:{q:'Recurrence atılınca hangi bilgi eksik kalır, nasıl eklenir?', a:'Sıra bilgisi — sinüs/kosinüs positional encoding ile.'},
    blk:{q:'"x + F(x)" (girdiyi geçir, üstüne düzeltme ekle) fikrinin adı?', a:'Residual (artık) bağlantı.'},
    paper:{q:'"Attention Is All You Need" hangi yıl yayımlandı?', a:'2017.'},
    llm:{q:'GPT tarzı model temelde neyi tahmin ederek eğitilir?', a:'Sonraki kelimeyi (next-token).'}
  };
  const EK='attn_eureka';
  let eureka; try{ eureka=new Set(JSON.parse(localStorage.getItem(EK)||'[]')); }catch(e){ eureka=new Set(); }
  const saveEk=()=>{ try{ localStorage.setItem(EK, JSON.stringify([...eureka])); }catch(e){} };

  // --- toast + konfeti + unlock parlaması ---
  function toast(msg){
    const d=document.createElement('div'); d.className='tt-toast'; d.innerHTML=msg;
    document.body.appendChild(d); setTimeout(()=>d.remove(),3300);
  }
  function confetti(){
    const cols=['#f0a032','#46c46a','#3a7afe','#e06a6a','#ffd24a'];
    for(let i=0;i<18;i++){
      const c=document.createElement('div'); c.className='tt-confetti';
      c.style.left=(45+Math.random()*10)+'vw';
      c.style.background=cols[i%cols.length];
      c.style.animationDelay=(Math.random()*0.25)+'s';
      c.style.transform='translateX('+(Math.random()*200-100)+'px)';
      document.body.appendChild(c); setTimeout(()=>c.remove(),1900);
    }
  }
  window.__ttOnUnlock=function(ids){
    const names=ids.map(id=>{ const n=(window.__ttAPI.NODES).find(x=>x.id===id); return n?n.nm:id; });
    toast('🎉 <b>Yeni ders açıldı!</b><br>'+names.join(' · '));
    confetti();
    ids.forEach(id=>{ const g=document.querySelector('#techSvg .tn[data-id="'+id+'"]'); if(g){ g.classList.add('justUnlocked'); setTimeout(()=>g.classList.remove('justUnlocked'),2200); } });
  };

  // --- Eureka kutusu (düğüm panelinde) ---
  window.__ttAfterShow=function(n, st, info){
    renderWonders();
    const b=BOOST[n.id]; if(!b) return;
    const got=eureka.has(n.id);
    let h='<div style="margin-top:12px; border-top:1px dashed var(--line); padding-top:10px">'
      +'<div style="font-size:12px; color:#ffd24a; font-weight:700">⚡ ÖN SEZGİ — konuya başlamadan bil, rozet kap'+(got?' ✓ kazanıldı':'')+'</div>'
      +'<div style="font-size:13px; color:#ccd5e8; margin:6px 0">'+b.q+'</div>';
    if(!got){
      h+='<button class="addbtn" id="ekReveal" style="background:var(--panel); color:var(--accent); border:1px solid var(--accent); font-size:12px; padding:4px 10px">Cevabı gör</button>'
        +' <button class="addbtn" id="ekGot" style="background:#ffd24a; color:#101830; font-size:12px; padding:4px 10px">✅ Bildim → ⚡ kap</button>'
        +'<div id="ekAns" style="display:none; margin-top:8px; background:#1f2138; border-left:3px solid #ffd24a; padding:8px 12px; border-radius:4px; font-size:13px">'+b.a+'</div>';
    } else {
      h+='<div style="font-size:13px; color:#46c46a">⚡ Bu dersi önceden sezmiştin — cevap: '+b.a+'</div>';
    }
    h+='</div>';
    info.insertAdjacentHTML('beforeend', h);
    const rv=document.getElementById('ekReveal'), gt=document.getElementById('ekGot');
    if(rv) rv.addEventListener('click',()=>{ document.getElementById('ekAns').style.display='block'; });
    if(gt) gt.addEventListener('click',()=>{ eureka.add(n.id); saveEk(); toast('⚡ <b>Ön sezgi!</b> '+n.nm+' önceden sezildi.'); confetti(); window.__ttShow(n.id); });
  };

  // --- Açılan kapılar paneli ---
  function renderWonders(){
    const box=document.getElementById('techWonders'); if(!box) return;
    const NODES=window.__ttAPI.NODES, done=window.__ttGet().done;
    const built=NODES.filter(n=>done.includes(n.id)).length;
    let s='<div style="font-size:14px; margin-bottom:10px">🌍 Açılan kapı: <b style="color:#46c46a">'+built+'/'+NODES.length+'</b>'
      +' &nbsp;·&nbsp; ⚡ Ön sezgi: <b style="color:#ffd24a">'+eureka.size+'/'+Object.keys(BOOST).length+'</b></div>';
    s+='<div class="wond-grid">'+NODES.map(n=>{
      const on=done.includes(n.id), w=n.real&&n.real[0]?n.real[0]:['🔧',n.nm];
      return '<div class="wond'+(on?' built':'')+'" title="'+n.nm.replace(/"/g,'')+'">'+w[0]+' '+(on?w[1]:'<span style="color:var(--muted)">— kilitli —</span>')+'</div>';
    }).join('')+'</div>';
    box.innerHTML=s;
  }

  renderWonders();
})();

/* ---- multi-head: 3 kafa ısı haritası (ayrı WQ/WK) ---- */
(function(){
  const svg=document.getElementById('mhSvg'); if(!svg) return;
  const wk=document.getElementById('mhWork');
  const toks=['kedi','kuyruk','salladı','çünkü'];
  const emb=[[1.0,0.3],[0.6,0.9],[0.9,0.5],[-0.7,-0.4]];
  const HEADS=[
    {nm:'Kafa 1 · içerik',  col:'#3a7afe', WQ:[[1,0],[0,1]], WK:[[1,0],[0,1]]},
    {nm:'Kafa 2 · ilişki A', col:'#46c46a', WQ:[[1,0],[0,1]], WK:[[0.3,1.3],[-1.3,0.3]]},
    {nm:'Kafa 3 · ilişki B', col:'#f0a032', WQ:[[1,0],[0,1]], WK:[[2.2,0],[0.3,0.1]]}
  ];
  let sel=null;
  const n=toks.length;
  const mul=(W,e)=>[W[0][0]*e[0]+W[0][1]*e[1], W[1][0]*e[0]+W[1][1]*e[1]];
  function attn(h){
    const q=emb.map(e=>mul(h.WQ,e)), k=emb.map(e=>mul(h.WK,e));
    return q.map(qi=>{ const raw=k.map(kj=>(qi[0]*kj[0]+qi[1]*kj[1])/Math.SQRT2);
      const m=Math.max(...raw), ex=raw.map(v=>Math.exp(v-m)), t=ex.reduce((a,b)=>a+b,0); return ex.map(v=>v/t); });
  }
  const mats=HEADS.map(attn);

  function draw(){
    const RL=76, T=34, C=34, GAP=26, GW=n*C;
    const W=RL+HEADS.length*(GW+GAP), H=T+n*C+14;
    let s='';
    HEADS.forEach((h,g)=>{
      const gx=RL+g*(GW+GAP);
      s+='<text x="'+(gx+GW/2)+'" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="'+h.col+'">'+h.nm+'</text>';
      for(let j=0;j<n;j++) s+='<text x="'+(gx+j*C+C/2)+'" y="'+(T-4)+'" text-anchor="middle" font-size="9" fill="#7d8aab">'+toks[j].slice(0,3)+'</text>';
      for(let i=0;i<n;i++){
        const dim=(sel!==null&&sel!==i);
        for(let j=0;j<n;j++){
          const w=mats[g][i][j];
          const op=dim?0.1:(0.12+0.82*w);
          s+='<rect x="'+(gx+j*C)+'" y="'+(T+i*C)+'" width="'+(C-3)+'" height="'+(C-3)+'" rx="4" fill="'+h.col+'" opacity="'+op+'"'+(i===j?' stroke="#e9edf8" stroke-width="0.8"':'')+'/>';
          s+='<text x="'+(gx+j*C+(C-3)/2)+'" y="'+(T+i*C+(C-3)/2+4)+'" text-anchor="middle" font-size="10" font-weight="700" fill="#0a1420" opacity="'+(dim?0.35:1)+'">'+Math.round(w*100)+'</text>';
        }
      }
    });
    for(let i=0;i<n;i++){
      s+='<text class="mh-row" data-row="'+i+'" x="'+(RL-8)+'" y="'+(T+i*C+C/2+4)+'" text-anchor="end" font-size="12" fill="'+(sel===i?'#ffd24a':'#e9edf8')+'" font-weight="'+(sel===i?'700':'400')+'">'+toks[i]+'</text>';
    }
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.innerHTML=s;
    svg.querySelectorAll('[data-row]').forEach(t=>{ t.style.cursor='pointer'; t.addEventListener('click',()=>{ sel=(sel===+t.dataset.row)?null:+t.dataset.row; draw(); info(); }); });
  }
  function info(){
    if(sel===null){ wk.innerHTML='<b>Bir kelimeye tıkla</b> (soldaki etiket) → o kelimenin <b>3 kafada</b> nereye baktığını gör.\n💡 İpucu: <b>"salladı"</b>ya tıkla — üç kafada üç farklı yere bakıyor!'; return; }
    const lines=HEADS.map((h,g)=>{
      const best=mats[g][sel].map((w,j)=>({t:toks[j],w})).sort((a,b)=>b.w-a.w)[0];
      return '  '+(h.nm+'                ').slice(0,18)+' → <b>'+best.t+'</b> (%'+Math.round(best.w*100)+')';
    });
    let extra='';
    if(toks[sel]==='salladı') extra='\n\n🎯 <b>"salladı"</b> (eylem): Kafa 1 kendine, Kafa 2 <b>kuyruğa</b> (nesnesi!), Kafa 3 <b>kediye</b> (öznesi!) bakıyor. Bir eylem, üç ilişki — tek kafa bunu asla ayıramazdı.';
    wk.innerHTML='<b style="color:#ffd24a">"'+toks[sel]+'"</b> her kafada en çok nereye bakıyor:\n'+lines.join('\n')
      +extra+'\n\n→ Sonra <b>Concat + W_O</b> üçünü tek zengin temsile birleştirir.';
  }
  draw(); info();
})();

/* ---- Adres çubuğundan ders aç: index.html#ders=rnn (harita sayfalarından gelen bağlantılar) ---- */
(function(){
  function go(){ const m=location.hash.match(/^#ders=([\w-]+)/); if(!m) return;
    const b=document.querySelector('.navbtn[data-model="'+m[1]+'"]'); if(b){ b.click(); if(!document.getElementById('ilk-ders-gorunumu')) scrollTo(0,0); } }
  window.addEventListener('hashchange',go);
  /* ders-menu.js dersi baştan gösterir; betikler bitince gerçek seçime geç */
  document.addEventListener('DOMContentLoaded',()=>{ go(); document.getElementById('ilk-ders-gorunumu')?.remove(); },{once:true});
})();
