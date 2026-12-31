#!/usr/bin/env python3
"""Günlük 'AI Gündem' e-posta bülteni.
blog/gundem/index.json'daki BUGÜNÜN haberlerinden önem puanına göre en fazla 20 tanesini seçer:
  - 'Bu sayıda' + 'Ana haberler' (ilk 6, ayrıntılı özetle) + 'Kısa haberler' (kalan, en fazla 14, tek paragraf)
ve SMTP ile gönderir. Gizli bilgiler YALNIZ ortam değişkeninden (depoda yok):
  MAIL_USER (gönderen adres, ör. Gmail), MAIL_PASS (uygulama şifresi), MAIL_TO (alıcı; boşsa MAIL_USER)
  MAIL_HOST / MAIL_PORT (varsayılan smtp.gmail.com / 465, SSL)
Kullanım:
  python3 tools/gundem-mail.py --onizleme dosya.html   # göndermeden HTML yaz
  python3 tools/gundem-mail.py [--tarih YYYY-MM-DD]    # gönder (MAIL_* yoksa atlar)
"""
import json, os, sys, re, html, datetime, smtplib, ssl
from email.message import EmailMessage
from email.utils import formataddr, formatdate

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('GUNDEM_SRC') or os.path.join(ROOT, 'blog', 'gundem', 'index.json')
HAM = os.path.join(os.path.dirname(SRC), 'x-ham.json')
SITE = 'https://erdemerzurumlu.dev/blog/#/gundem'
AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
MAX_TOPLAM, MAX_ANA = 20, 6

def tr_tarih(iso):
    d = datetime.date.fromisoformat(iso)
    return '%d %s %d' % (d.day, AYLAR[d.month - 1], d.year)

def sec(items):
    """Önem puanı (p) yüksek olan önce; ayrıntılı özeti olanlar eşitlikte öne; aynı kaynaktan en fazla 3."""
    s = sorted(items, key=lambda n: (-float(n.get('p') or 0), 0 if n.get('ozet') else 1))
    out, per = [], {}
    for n in s:
        k = n.get('source') or ''
        if per.get(k, 0) >= 3: continue
        per[k] = per.get(k, 0) + 1
        out.append(n)
        if len(out) >= MAX_TOPLAM: break
    return out

def kisa_kaynak(n):
    src = n.get('source') or ''
    if src.startswith('@'): return src
    m = re.match(r'https?://(?:www\.)?([^/]+)', n.get('url', ''))
    return (m.group(1) if m else src) or 'kaynak'

def govde(n):
    return (n.get('ozet') or n.get('note') or '').strip()

def kacirma(gun):
    """Bülten betiğinin seçtiği 'Bunu kaçırma' konuları; bugüne ait değilse boş."""
    try: k = json.load(open(os.path.join(os.path.dirname(SRC), 'kacirma.json'), encoding='utf-8'))
    except Exception: return []
    return k['konular'] if k.get('gun') == gun else []

def benzer(a, b):
    """Aynı olayı anlatan iki başlık mı? (haftalık bültende tekrar olmasın)"""
    k = lambda s: {w for w in re.findall(r'[\wçğıöşü.-]{3,}', s.lower())}
    x, y = k(a), k(b)
    return bool(x and y) and len(x & y) / min(len(x), len(y)) >= .5

def render(items, gun, secilen=(), hafta=None, kac=()):
    ana, kisa = items[:MAX_ANA], items[MAX_ANA:]
    e = html.escape
    baslik = 'Haftanın önemlileri — %s' % hafta if hafta else 'AI Gündem — %s' % tr_tarih(gun)
    ilk = kac[0]['baslik'] if kac else items[0]['title'] if items else (secilen[0].get('ozet') or '') if secilen else ''
    konu = '%s: %s' % (baslik, ilk[:70]) if ilk else baslik
    # --- düz metin
    t = [baslik, '=' * len(baslik), '']
    if kac:
        t += ['BUNU KAÇIRMA', '']
        for x in kac: t += [x['baslik'], x['neden'], x['kaynak'][0]['url'], '']
    t += ['Bu sayıda', '']
    t += ['- ' + n['title'] for n in ana]
    if kisa: t.append('ve %d kısa haber' % len(kisa))
    if secilen:
        t += ['', 'SENİN SEÇTİKLERİN', '']
        for o in secilen: t += ['%s: %s' % (o['author'], o.get('uzun') or o.get('ozet') or ''), o['url'], '']
    if ana: t += ['', 'ANA HABERLER', '']
    for n in ana: t += [n['title'], govde(n), '%s · %s' % (kisa_kaynak(n), n['url']), '']
    if kisa:
        t += ['KISA HABERLER', '']
        for n in kisa: t += ['%s. %s' % (n['title'], govde(n)), '%s · %s' % (kisa_kaynak(n), n['url']), '']
    t += ['Tüm haberler: ' + SITE, 'Özetler yapay zekâ ile yazılır; ayrıntı için kaynağa bakın.']
    # --- HTML (e-posta istemcileri için tablo + satır içi stil)
    css_p = 'margin:0 0 6px;font:400 15px/1.6 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#2a2f3a'
    h = ['<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
         '<title>%s</title></head><body style="margin:0;padding:0;background:#f2f4f8">' % e(baslik),
         '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f4f8"><tr><td align="center" style="padding:24px 12px">',
         '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:14px;border:1px solid #e3e7ef"><tr><td style="padding:28px 28px 8px">',
         '<div style="font:600 12px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#8a93a6">%s</div>' % ('Haftanın önemlileri' if hafta else 'AI Gündem'),
         '<h1 style="margin:10px 0 4px;font:700 26px/1.2 Georgia,\'Times New Roman\',serif;color:#14171f">%s</h1>' % e(hafta or tr_tarih(gun)),
         '<div style="font:400 14px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#6b7385">%s · %d haber%s</div>' % ('Haftanın öne çıkan yapay zekâ gelişmeleri' if hafta else 'Bugünün öne çıkan yapay zekâ gelişmeleri', len(items), ', %d seçtiğin tweet' % len(secilen) if secilen else ''),
         '</td></tr>' + ('<tr><td style="padding:18px 28px 0"><div style="background:#fff6e6;border:1px solid #f0c987;border-radius:10px;padding:16px 18px 6px"><div style="font:700 13px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4690e;margin-bottom:12px">Bunu kaçırma</div>'
             + ''.join('<h2 style="margin:0 0 4px;font:700 18px/1.3 Georgia,\'Times New Roman\',serif;color:#14171f">%s</h2><p style="%s">%s</p><div style="font:400 13px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;margin-bottom:14px">%s</div>'
                       % (e(x['baslik']), css_p, e(x['neden']), ' · '.join('<a href="%s" style="color:#2f5fd0;text-decoration:none">%s</a>' % (e(q['url']), e(q['ad'])) for q in x['kaynak'])) for x in kac) + '</div></td></tr>' if kac else '') + '<tr><td style="padding:18px 28px 4px">',
         '<div style="font:700 13px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4690e;margin-bottom:10px">Bu sayıda</div><ul style="margin:0;padding-left:20px">']
    for n in ana: h.append('<li style="margin:0 0 7px;font:500 15px/1.45 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1d2230">%s</li>' % e(n['title']))
    if kisa: h.append('<li style="margin:0;font:400 15px/1.45 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#6b7385">ve %d kısa haber</li>' % len(kisa))
    h.append('</ul></td></tr><tr><td style="padding:22px 28px 0"><div style="border-top:1px solid #e3e7ef"></div></td></tr>')
    if secilen:
        h.append('<tr><td style="padding:18px 28px 4px"><div style="font:700 13px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4690e">★ Senin seçtiklerin</div></td></tr>')
        for o in secilen:
            h.append('<tr><td style="padding:10px 28px 4px"><div style="border-left:3px solid #f0a032;padding:2px 0 2px 14px"><p style="%s"><b style="color:#14171f">%s</b> %s</p>'
                     '<a href="%s" style="font:400 13px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#2f5fd0;text-decoration:none">Tweete git →</a></div></td></tr>' % (css_p, e(o['author']), e(o.get('uzun') or o.get('ozet') or ''), e(o['url'])))
        h.append('<tr><td style="padding:20px 28px 0"><div style="border-top:1px solid #e3e7ef"></div></td></tr>')
    if ana: h.append('<tr><td style="padding:18px 28px 4px"><div style="font:700 13px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4690e">Ana haberler</div></td></tr>')
    for n in ana:
        h.append('<tr><td style="padding:12px 28px 6px"><h2 style="margin:0 0 6px;font:700 19px/1.3 Georgia,\'Times New Roman\',serif;color:#14171f">%s</h2><p style="%s">%s</p>'
                 '<div style="font:400 13px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#8a93a6">%s · <a href="%s" style="color:#2f5fd0;text-decoration:none">Kaynağa git →</a></div></td></tr>'
                 % (e(n['title']), css_p, e(govde(n)), e(kisa_kaynak(n)), e(n['url'])))
    if kisa:
        h.append('<tr><td style="padding:20px 28px 0"><div style="border-top:1px solid #e3e7ef"></div></td></tr>')
        h.append('<tr><td style="padding:18px 28px 4px"><div style="font:700 13px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b4690e">Kısa haberler</div></td></tr>')
        for n in kisa:
            h.append('<tr><td style="padding:10px 28px 4px"><p style="%s"><b style="color:#14171f">%s.</b> %s</p>'
                     '<div style="font:400 13px/1.5 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#8a93a6">%s · <a href="%s" style="color:#2f5fd0;text-decoration:none">Kaynağa git →</a></div></td></tr>'
                     % (css_p, e(n['title'].rstrip('.')), e(govde(n)), e(kisa_kaynak(n)), e(n['url'])))
    h.append('<tr><td style="padding:26px 28px 28px"><div style="border-top:1px solid #e3e7ef;padding-top:16px;font:400 12.5px/1.6 -apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#8a93a6">'
             'Tüm haberler ve takip ettiğim hesaplar: <a href="%s" style="color:#2f5fd0;text-decoration:none">erdemerzurumlu.dev</a><br>'
             'Özetler yapay zekâ ile yazılır; ayrıntı ve doğruluk için kaynağa bakın.</div></td></tr></table></td></tr></table></body></html>' % e(SITE))
    return konu, '\n'.join(t), '\n'.join(h)

def main():
    from zoneinfo import ZoneInfo
    bugun = datetime.datetime.now(ZoneInfo('Europe/Istanbul')).date()   # mailin üzerindeki tarih: Türkiye günü
    gun = bugun.isoformat()
    data = json.load(open(SRC, encoding='utf-8'))
    ham = json.load(open(HAM, encoding='utf-8')) if os.path.exists(HAM) else []
    hafta, adet = None, 25
    if '--hafta' in sys.argv:    # pazar bülteni: son 7 günün en önemlileri, 'gönderildi' işaretine bakmadan ve işaret koymadan
        bas = bugun - datetime.timedelta(days=7)
        a, b = tr_tarih(bas.isoformat()).split(), tr_tarih((bugun - datetime.timedelta(days=1)).isoformat()).split()
        hafta = ' '.join(a[:1 if a[1:] == b[1:] else 2 if a[2] == b[2] else 3]) + ' – ' + ' '.join(b)
        aday = []
        for n in sorted((n for n in data if (n.get('date') or '') >= bas.isoformat()), key=lambda n: -(float(n.get('p') or 0) + 2 * n.get('sec', 0))):
            if not any(benzer(n['title'], m['title']) for m in aday): aday.append(n)
        aday = aday[:15]; secham = [o for o in ham if o.get('sec') and o['created'][:10] >= bas.isoformat()]
    elif '--tarih' in sys.argv:   # elle/önizleme: o güne ait HEPSİ, 'gönderildi' işaretine bakmadan
        gun = sys.argv[sys.argv.index('--tarih') + 1]
        aday = [n for n in data if n.get('date') == gun]; secham = [o for o in ham if o.get('sec')]
    else:                        # normal: henüz maillenmemiş ve son 3 günün haberleri (geç/erken çalışma, gün sınırı ve çift mail sorunu olmasın)
        esik = (bugun - datetime.timedelta(days=3)).isoformat()
        aday = [n for n in data if not n.get('mail') and (n.get('date') or '') >= esik]
        secham = [o for o in ham if o.get('sec') and not o.get('mail')]
    secilen = [o for o in secham if o.get('uzun') or o.get('ozet')][:adet]   # yeniden gönderilenler: puana bakılmadan hepsi
    su = {o['url'] for o in secilen}
    items = aday if hafta else sec([n for n in aday if n['url'] not in su])
    if hafta: items = [n for n in items if n['url'] not in su]
    # Ana haberler: ayrıntılı özeti olanlar önce (puan sırasıyla), eksikse diğerleriyle tamamla; kalanlar kısa haber
    oz = [x for x in items if x.get('ozet')][:MAX_ANA]
    items = oz + [x for x in items if x not in oz][:max(0, MAX_ANA - len(oz))] + [x for x in items if x not in oz][max(0, MAX_ANA - len(oz)):]
    if not items and not secilen:
        print('mail: %s için haber yok, gönderilmedi' % gun); return
    konu, txt, htm = render(items, gun, secilen, hafta, [] if hafta else kacirma(gun))
    if '--onizleme' in sys.argv:
        out = sys.argv[sys.argv.index('--onizleme') + 1]
        open(out, 'w', encoding='utf-8').write(htm)
        print('önizleme yazıldı:', out, '|', len(items), 'haber | konu:', konu); return
    user, pw = (os.environ.get('MAIL_USER') or '').strip(), re.sub(r'\s+', '', os.environ.get('MAIL_PASS') or '')  # uygulama şifresi boşluklarla gösterilir
    if not (user and pw):
        print('mail: MAIL_USER/MAIL_PASS tanımlı değil, atlandı'); return
    to = (os.environ.get('MAIL_TO') or '').strip() or user
    msg = EmailMessage()
    msg['Subject'] = konu
    msg['From'] = formataddr(('AI Gündem', user))
    msg['To'] = to
    msg['Date'] = formatdate(localtime=False)
    msg.set_content(txt)
    msg.add_alternative(htm, subtype='html')
    host = os.environ.get('MAIL_HOST', 'smtp.gmail.com')
    port = int(os.environ.get('MAIL_PORT', '465'))
    ctx = ssl.create_default_context()
    yollar = [('SSL', 465, 'PLAIN'), ('SSL', 465, 'LOGIN'), ('STARTTLS', 587, 'PLAIN'), ('STARTTLS', 587, 'LOGIN')] if port == 465 else [('SSL' if port == 465 else 'STARTTLS', port, 'PLAIN'), ('SSL' if port == 465 else 'STARTTLS', port, 'LOGIN')]
    son = None
    for mod, pt, yontem in yollar:
        asama = 'bağlantı'
        try:
            if mod == 'SSL':
                srv = smtplib.SMTP_SSL(host, pt, context=ctx, timeout=30)
            else:
                srv = smtplib.SMTP(host, pt, timeout=30); asama = 'selamlaşma'; srv.ehlo(); asama = 'STARTTLS'; srv.starttls(context=ctx); srv.ehlo()
            with srv as s:
                asama = 'selamlaşma'; s.ehlo()
                ozellik = s.esmtp_features.get('auth', '(yok)')
                if yontem == 'LOGIN': s.esmtp_features['auth'] = 'LOGIN'
                asama = 'giriş (%s; sunucu der ki: %s)' % (yontem, str(ozellik)[:60])
                s.login(user, pw)
                asama = 'gönderim'
                s.send_message(msg)
            print('mail gönderildi (%s:%d %s/%s): %d haber, konu: %s' % (host, pt, mod, yontem, len(items), konu))
            if '--tarih' not in sys.argv and not hafta:   # aday listesinin tamamını 'gönderildi' say: taşan haberler sonraki maile sızmasın
                for n in aday: n['mail'] = True
                for o in secham: o['mail'] = 1
                if secham: json.dump(ham, open(HAM, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                json.dump(data, open(SRC, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                print('mail: %d kayıt gönderildi olarak işaretlendi' % len(aday))
            return
        except smtplib.SMTPAuthenticationError as e:
            print('mail HATA: kimlik doğrulama reddedildi (kod %s): %s' % (e.smtp_code, (e.smtp_error or b'').decode('utf-8', 'replace')[:300]), file=sys.stderr)
            print('  -> MAIL_USER doğru adres mi? MAIL_PASS 16 haneli UYGULAMA şifresi mi (normal şifre değil)? 2 adımlı doğrulama açık mı?', file=sys.stderr)
            sys.exit(1)
        except Exception as e:
            son = e
            print('mail: %s:%d %s/%s — "%s" aşamasında kesildi (%s: %s) [şifre 16 hane: %s, kullanıcı adında @ var: %s]' % (host, pt, mod, yontem, asama, type(e).__name__, str(e)[:120], 'evet' if len(pw) == 16 else 'HAYIR', 'evet' if '@' in user else 'HAYIR'), file=sys.stderr)
    print('mail HATA: hiçbir bağlantı yolu çalışmadı (%s)' % type(son).__name__, file=sys.stderr)
    sys.exit(1)

main()
