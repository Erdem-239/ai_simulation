// Şifreli sayfanın içeriğini çözer / yeniden şifreler. Anahtar ve açık dosyalar ASLA depoya girmez (depo herkese açık).
//   KASA_KEY="ss dd sn +dd dd" node tools/kasa.js ac    /depo-disi/klasor     (kasayı klasöre çözer)
//   KASA_KEY="ss dd sn +dd dd" node tools/kasa.js kapat /depo-disi/klasor     (klasörü h26a829/kasa.json'a şifreler)
// "kapat", var olan kasayı açamayan bir koordinatı reddeder (yanlış anahtarla kilitlenmesin); bilerek değiştirmek için sona --yeni ekle.
//   KASA_KLASOR=baska-klasor ile aynı komutlar o klasörün kasasında çalışır.
//   KASA_DOSYA=arsiv.json ile aynı komutlar notların durduğu ayrı arşiv dosyasında çalışır.
const c=require('crypto'),fs=require('fs'),P=require('path');
const [is,kl,ek]=process.argv.slice(2),ad=process.env.KASA_DOSYA||'kasa.json',kasaK=(process.env.KASA_KLASOR||'h26a829').replace(/[^\w-]/g,''),yol=P.join(__dirname,'..',kasaK,P.basename(ad)),N=150000,z=ad!=='kasa.json',zl=require('zlib');
const dur=m=>{console.error(m);process.exit(1)};
const m=(process.env.KASA_KEY||'').replace(/[−–—]/g,'-').match(/[-+]?\d+/g)||[];
if(m.length!==5||!kl||!['ac','kapat'].includes(is))dur('Kullanım: KASA_KEY="ss dd sn +dd dd" node tools/kasa.js ac|kapat KLASOR [--yeni]');
const p=x=>String(Math.abs(+x)).padStart(2,'0'),key=[p(m[0]),p(m[1]),p(m[2]),(/^-/.test(m[3])?'-':'+')+p(m[3]),p(m[4])].join('|');
const kok=P.resolve(kl),depo=P.resolve(__dirname,'..');if(kok===depo||kok.startsWith(depo+P.sep))dur('Klasör deponun dışında olmalı.');
function coz(){const o=JSON.parse(fs.readFileSync(yol,'utf8')),k=c.pbkdf2Sync(key,Buffer.from(o.s,'base64'),o.n,32,'sha256'),b=Buffer.from(o.c,'base64'),d=c.createDecipheriv('aes-256-gcm',k,Buffer.from(o.iv,'base64'));
  d.setAuthTag(b.subarray(-16));const a=Buffer.concat([d.update(b.subarray(0,-16)),d.final()]);return JSON.parse((o.z?zl.gunzipSync(a):a).toString('utf8'))}
if(is==='ac'){let D;try{D=coz()}catch(e){dur('Bu koordinat kasayı açmıyor.')}
  for(const f in D){const h=P.resolve(kok,f);if(!h.startsWith(kok+P.sep))dur('Geçersiz yol: '+f);fs.mkdirSync(P.dirname(h),{recursive:true});fs.writeFileSync(h,Buffer.from(D[f],'base64'))}
  console.log(Object.keys(D).length+' dosya çözüldü → '+kok)}
else{if(fs.existsSync(yol)&&ek!=='--yeni')try{coz()}catch(e){dur('Bu koordinat var olan kasayı açmıyor; yazılmadı.')}
  const D={};(function gez(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=P.join(d,e.name);if(e.isDirectory())gez(f);else if(e.isFile())D[P.relative(kok,f).split(P.sep).join('/')]=fs.readFileSync(f).toString('base64')}})(kok);
  if(!z&&!D['index.html'])dur('Klasörde index.html yok.');
  const s=c.randomBytes(16),iv=c.randomBytes(12),k=c.pbkdf2Sync(key,s,N,32,'sha256'),e=c.createCipheriv('aes-256-gcm',k,iv),b=Buffer.concat([e.update(z?zl.gzipSync(JSON.stringify(D),{level:9}):Buffer.from(JSON.stringify(D),'utf8')),e.final(),e.getAuthTag()]);
  fs.writeFileSync(yol,JSON.stringify({v:1,...(z?{z:1}:{}),n:N,s:s.toString('base64'),iv:iv.toString('base64'),c:b.toString('base64')})+'\n');console.log(Object.keys(D).length+' dosya şifrelendi → '+kasaK+'/'+P.basename(ad)+' ('+Math.round(b.length/1024)+' KB)')}
