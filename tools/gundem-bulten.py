#!/usr/bin/env python3
"""Günlük 'Haber & gündem' bülteni.
Kaynaklardan öğe çeker -> Gemini ile süzer/özetler (kendi cümleleriyle) -> blog/gundem/index.json'a ekler.
Gizli anahtarlar yalnız ortam değişkeninden: APIFY_TOKEN (X için), GEMINI_API_KEY | GROQ_API_KEY | OPENROUTER_API_KEY (saglayici ayardan), SOCIALDATA_API_KEY (hiçbiri depoda YOK).
Kullanım: python3 tools/gundem-bulten.py [--dry-run] [--girdi dosya.json]
  --girdi : kaynak çekmek yerine hazır öğe listesi ([{"url","text","author"}]) kullan (test)
  GUNDEM_MOCK=1 : LLM yerine sahte yanıt (anahtarsız test)
"""
import json, os, sys, re, datetime, urllib.request, urllib.parse
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, 'tools', 'gundem-kaynaklar.json'), encoding='utf-8'))
OUT = os.path.join(ROOT, 'blog', 'gundem', 'index.json')
UA = {'User-Agent': 'gundem-bulten/1.0'}

ETIKETLER = ['model', 'araştırma', 'araç', 'güvenlik', 'açık-model', 'donanım', 'uygulama', 'ses-görüntü', 'bilim']

def get(url, headers=None, data=None, timeout=30):
    req = urllib.request.Request(url, data=data, headers={**UA, **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, url.split('?')[0], e.read()[:300].decode('utf-8', 'replace'), file=sys.stderr)
        raise

def rss_items(url):
    root = ET.fromstring(get(url))
    out = []
    for it in root.iter():
        tag = it.tag.split('}')[-1]
        if tag not in ('item', 'entry'):
            continue
        g = lambda n: next((c for c in it if c.tag.split('}')[-1] == n), None)
        link = g('link')
        href = (link.get('href') if link is not None and link.get('href') else (link.text if link is not None else '')) or ''
        title = (g('title').text if g('title') is not None else '') or ''
        desc = ''
        for n in ('description', 'summary', 'content'):
            if g(n) is not None and g(n).text:
                desc = re.sub(r'<[^>]+>', ' ', g(n).text)[:400]; break
        if href:
            out.append({'url': href.strip(), 'text': (title + ' — ' + desc).strip(), 'author': urllib.parse.urlparse(url).hostname})
    return out[:40]

AI_RE = re.compile(r'\b(ai|llm|gpt|claude|gemini|llama|qwen|deepseek|mistral|grok|openai|anthropic|deepmind|transformer|diffusion|model|neural|agent|rag|inference|fine-?tun|benchmark|moe|attention|robot|nvidia|gpu|tpu|open[- ]?source|weights)\b', re.I)

def hn_items():
    c = CFG.get('hacker_news', {})
    if not c.get('aktif'): return []
    from concurrent.futures import ThreadPoolExecutor
    ids = json.loads(get('https://hacker-news.firebaseio.com/v0/topstories.json'))[:c.get('tara', 80)]
    def one(i):
        try: return json.loads(get('https://hacker-news.firebaseio.com/v0/item/%d.json' % i, timeout=15))
        except Exception: return None
    with ThreadPoolExecutor(8) as ex: its = list(ex.map(one, ids))
    out = []
    for t in its:
        if not t or t.get('type') != 'story' or not t.get('title'): continue
        if t.get('score', 0) < c.get('min_puan', 100) or not AI_RE.search(t['title']): continue
        out.append({'url': t.get('url') or 'https://news.ycombinator.com/item?id=%d' % t['id'], 'text': t['title'],
                    'author': 'Hacker News', 'pop': '%d puan, %d yorum' % (t.get('score', 0), t.get('descendants', 0))})
    print('hacker news:', len(out), 'öğe', file=sys.stderr)
    return out

def hf_items():
    c = CFG.get('huggingface', {})
    if not c.get('aktif'): return []
    out = []
    try:
        for m in json.loads(get('https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=%d' % c.get('model', 15))):
            mid = m.get('id') or m.get('modelId')
            if mid: out.append({'url': 'https://huggingface.co/' + mid, 'text': 'Trend model: %s (%s)' % (mid, m.get('pipeline_tag') or 'model'),
                                'author': 'HF trend model', 'pop': '%s beğeni, %s indirme' % (m.get('likes', 0), m.get('downloads', 0))})
    except Exception as e: print('hf model hata', e, file=sys.stderr)
    try:
        for p in json.loads(get('https://huggingface.co/api/daily_papers?limit=%d' % c.get('makale', 15))):
            pp = p.get('paper') or p
            if pp.get('id') and pp.get('title'):
                out.append({'url': 'https://huggingface.co/papers/' + pp['id'], 'text': pp['title'] + ' — ' + (pp.get('summary') or '')[:300].replace('\n', ' '),
                            'author': 'HF günün makalesi', 'pop': '%s oy' % pp.get('upvotes', 0)})
    except Exception as e: print('hf makale hata', e, file=sys.stderr)
    print('huggingface trend:', len(out), 'öğe', file=sys.stderr)
    return out

def socialdata_items():
    s = CFG.get('socialdata', {})
    key = os.environ.get('SOCIALDATA_API_KEY')
    if not (s.get('aktif') and key):
        return []
    # NOT: uç nokta/parametre adları sağlayıcı belgesinden doğrulanmalı (ilk gerçek çalıştırmada kontrol et).
    q = urllib.parse.urlencode({'query': s['arama'], 'type': 'Latest'})
    d = json.loads(get('https://api.socialdata.tools/twitter/search?' + q, {'Authorization': 'Bearer ' + key, 'Accept': 'application/json'}))
    out = []
    for t in d.get('tweets', [])[: s.get('en_fazla', 200)]:
        u = t.get('user', {}).get('screen_name', '')
        out.append({'url': 'https://x.com/%s/status/%s' % (u, t.get('id_str')), 'text': t.get('full_text') or t.get('text') or '', 'author': '@' + u})
    return out

def apify_items():
    a = CFG.get('apify', {})
    tok = os.environ.get('APIFY_TOKEN')
    hs = [h.strip().lstrip('@') for h in a.get('hesaplar', []) if h.strip()]
    if not (a.get('aktif') and tok and hs):
        return []
    # NOT: aktör adı ve girdi alanları Apify'ın güncel belgesinden doğrulanmalı (ilk gerçek çalıştırmada günlüğe bak).
    since = (datetime.date.today() - datetime.timedelta(days=a.get('gun', 2))).isoformat()
    # Site sahibinin hesabı: yalnız yeniden gönderdikleri alınır, asıl sahibinin adıyla. Kullanıcı adı gizli ayarda durur; dosyaya ve günlüğe yazılmaz.
    ben = re.sub(r'\W', '', os.environ.get('X_HESABIM') or '')
    yg = ygb = 0
    actor = a.get('aktor', 'apidojo~tweet-scraper')
    if a.get('mod', 'hesap') == 'arama':
        terms = ['(%s) since:%s -filter:nativeretweets -filter:replies' % (' OR '.join('from:' + h for h in hs[i:i + 15]), since) for i in range(0, len(hs), 15)]
        if ben: terms.append('from:%s since:%s filter:nativeretweets' % (ben, since))
        inp = {'searchTerms': terms, 'maxItems': a.get('en_fazla', 150), 'sort': 'Latest'}
    else:
        inp = {'twitterHandles': hs, 'maxItems': a.get('en_fazla', 150), 'sort': 'Latest', 'start': since}
    body = json.dumps(inp).encode()
    d = json.loads(get('https://api.apify.com/v2/acts/%s/run-sync-get-dataset-items' % actor,
                       {'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'}, body, 240))
    if isinstance(d, list):
        print('apify: %d öğe; ilk öğe anahtarları: %s' % (len(d), sorted(d[0].keys())[:25] if d and isinstance(d[0], dict) else '-'), file=sys.stderr)
        if not ben and d and isinstance(d[0], dict) and not (d[0].get('text') or d[0].get('fullText')):
            print('apify ilk öğe (kısaltılmış):', json.dumps(d[0], ensure_ascii=False)[:400], file=sys.stderr)
    else:
        print('apify beklenmeyen yanıt:', json.dumps(d, ensure_ascii=False)[:400], file=sys.stderr)
    out = []
    for t in d if isinstance(d, list) else []:
        secili = False
        if ben and (t.get('author') or {}).get('userName', '').lower() == ben.lower():
            asil = next((t[k] for k in ('retweet', 'retweetedTweet', 'retweeted_tweet', 'retweetedStatus') if isinstance(t.get(k), dict)), None)
            dis = t.get('fullText') or t.get('text') or ''
            rt = re.match(r'RT @(\w+): ?(.*)', dis, re.S)
            if not asil: ygb += 1; continue
            zaman = t.get('createdAt', '')
            t = dict(asil); secili = True
            if not yg: print('yeniden gönderilen kaydın alanları: %s' % sorted(t.keys())[:40], file=sys.stderr)
            yg += 1
            # iç kayıt eksik gelebiliyor: yazar ve metin dıştaki "RT @ad: …" satırından, bağlantı kimlikten tamamlanır
            if not (t.get('author') or {}).get('userName'):
                ad = ((t.get('user') or {}).get('screen_name') or (t.get('user') or {}).get('userName') or (rt.group(1) if rt else ''))
                if ad: t['author'] = {'userName': ad}
            if not (t.get('text') or t.get('fullText')): t['text'] = t.get('full_text') or (rt.group(2) if rt else dis)
            if zaman: t['createdAt'] = zaman
        text = t.get('text') or t.get('fullText') or ''
        onc = {'pop': 'öncelikli', 'oncelik': 1} if secili else {}
        if len(re.sub(r'https?://\S+', '', text).strip()) < 60:  # yalnız bağlantı paylaşılmış: konu kartta yazar
            km = kart_metni(t)
            if km: text = (text + ' [Paylaştığı yazı: %s]' % km).strip()
        al = next((t[k] for k in ('quote', 'quotedTweet', 'quoted_tweet') if isinstance(t.get(k), dict)), None)
        if al and (al.get('text') or al.get('fullText')):  # alıntılanan tweet olmadan "efsane yazı" gibi yorumlar anlaşılmıyor
            text += ' [Alıntıladığı @%s: %s]' % ((al.get('author') or {}).get('userName', ''), al.get('text') or al.get('fullText'))
            alu = al.get('url') or al.get('twitterUrl') or ''; alk = (al.get('author') or {}).get('userName', '')
            if alu and alk.lower() != ben.lower():  # işaret edilen asıl yazı da ayrı aday olur
                out.append({'url': alu, 'text': al.get('text') or al.get('fullText'), 'author': '@' + alk if alk else 'X', 'likes': al.get('likeCount', 0), 'created': t.get('createdAt', ''), **onc})
        url = t.get('url') or t.get('twitterUrl') or ''
        au = (t.get('author') or {}).get('userName', '')
        kim = str(t.get('id') or t.get('id_str') or t.get('rest_id') or '')
        if not re.search(r'/status/\d+', url) and kim.isdigit(): url = 'https://x.com/%s/status/%s' % (au or 'i', kim)
        if secili and not (text and url): ygb += 1
        if text and url:
            out.append({'url': url, 'text': text, 'author': '@' + au if au else 'X', 'likes': t.get('likeCount', 0), 'created': t.get('createdAt', ''), **onc})
    out.sort(key=lambda o: -o.get('oncelik', 0))  # aynı tweet iki kez gelirse öncelikli olan kalsın
    if ben: print('yeniden gönderilen: %d alındı, %d çözülemedi' % (yg, ygb), file=sys.stderr)
    return out

def gemini(prompt):
    key = os.environ['GEMINI_API_KEY']
    url = 'https://generativelanguage.googleapis.com/v1beta/models/'+(os.environ.get('GEMINI_MODEL') or CFG.get('model') or 'gemini-2.5-flash-lite')+':generateContent?key=' + key
    body = json.dumps({'contents': [{'parts': [{'text': prompt}]}], 'generationConfig': {'responseMimeType': 'application/json', 'temperature': .3}}).encode()
    r = json.loads(get(url, {'Content-Type': 'application/json'}, body, 90))
    return json.loads(r['candidates'][0]['content']['parts'][0]['text'])

def openai_compat(prompt, base, key, model):
    def call(js):
        b = {'model': model, 'temperature': .3,
             'messages': [{'role': 'system', 'content': 'Yalnız geçerli JSON döndür.'}, {'role': 'user', 'content': prompt}]}
        if js: b['response_format'] = {'type': 'json_object'}
        if 'gpt-oss' in model:
            b['reasoning_effort'] = 'low'
        b['max_completion_tokens'] = 8000
        r = json.loads(get(base + '/chat/completions', {'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'}, json.dumps(b).encode(), 120))
        return r['choices'][0]['message'].get('content') or ''
    import time
    def retry(js):
        for k in range(4):
            try:
                return call(js)
            except urllib.error.HTTPError as e:
                if e.code != 429 or k == 3: raise
                w = 25 * (k + 1)
                print('429: %d sn bekleniyor' % w, file=sys.stderr); time.sleep(w)
    try:
        txt = retry(True)
    except urllib.error.HTTPError as e:
        if e.code != 400: raise
        print('JSON modu başarısız, serbest metinle yeniden deneniyor', file=sys.stderr)
        txt = retry(False)
    m = re.search(r'[\[{].*[\]}]', txt, re.S)
    if not m:
        raise ValueError('modelden boş/JSON olmayan yanıt: %r' % txt[:120])
    return json.loads(m.group(0))

def llm(prompt):
    sg = (os.environ.get('GUNDEM_SAGLAYICI') or CFG.get('saglayici') or 'gemini').lower()
    if sg == 'groq':
        base, key = 'https://api.groq.com/openai/v1', os.environ['GROQ_API_KEY']
        try:
            try:
                d = openai_compat(prompt, base, key, CFG.get('model_groq', 'llama-3.3-70b-versatile'))
            except ValueError as e:
                yedek = CFG.get('model_groq_yedek')
                if not yedek: raise
                print('boş yanıt, yedek modele geçiliyor:', yedek, file=sys.stderr)
                d = openai_compat(prompt, base, key, yedek)
        except urllib.error.HTTPError as e:
            if e.code != 404: raise
            ids = [m['id'] for m in json.loads(get(base + '/models', {'Authorization': 'Bearer ' + key})).get('data', [])]
            print('Groq model listesi:', ids, file=sys.stderr)
            bad = ('whisper', 'guard', 'tts', 'embed', 'orpheus', 'prompt-guard')
            ok = [i for i in ids if not any(b in i for b in bad)]
            pick = next((i for k in ('gpt-oss-120b', '70b', 'qwen', 'llama', 'gpt-oss') for i in ok if k in i and 'safeguard' not in i), ok[0] if ok else None)
            if not pick: raise
            print('Seçilen model:', pick, file=sys.stderr)
            d = openai_compat(prompt, base, key, pick)
    elif sg == 'openrouter':
        d = openai_compat(prompt, 'https://openrouter.ai/api/v1', os.environ['OPENROUTER_API_KEY'], CFG.get('model_openrouter', 'meta-llama/llama-3.3-70b-instruct:free'))
    else:
        d = gemini(prompt)
    if isinstance(d, dict):  # {"secilen":[...]} biçimini de kabul et
        d = next((v for v in d.values() if isinstance(v, list)), [])
    return d

def kod(i):
    a = 'abcdefghjkmnpqrstuvwxyz'
    return a[i // 23 % 23] + a[i % 23] + str(i * 7 % 10)

def uyusuyor(title, it):
    # başlıktaki özel adlar (Büyük harfle başlayan ya da rakam içeren sözcükler) adayın metninde/adresinde geçmeli
    hay = (it['text'] + ' ' + it['url']).lower()
    ws = re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşü0-9][\w.\-]{2,}", title)
    toks = [t.strip('.-:,') for k, t in enumerate(ws) if any(c.isdigit() for c in t) or (t[0].isupper() and k > 0) or (k == 0 and len(ws) == 1)]
    toks = [t for t in toks if len(t) >= 3]
    return any(t.lower() in hay for t in toks) if toks else True

def summarize(items, n):
    if os.environ.get('GUNDEM_MOCK'):
        return [{'i': kod(i), 'title': 'Örnek özet %d' % i, 'note': 'Sahte yanıt (test).', 'tags': ['test']} for i in range(min(n, len(items)))]
    lst = '\n'.join('[%s] (%s%s) %s' % (kod(i), it['author'], (', ' + it['pop']) if it.get('pop') else ((', beğeni ' + str(it['likes'])) if it.get('likes') else ''), it['text'][:220].replace('\n', ' ')) for i, it in enumerate(items))
    p = ('Ben yapay zekâ gündemini hızlıca öğrenmek istiyorum: şu an herkesin konuştuğu şeyler.\n'
         'ÖNCELİK: yeni çıkan modeller (sürüm/ağırlık yayını), yeni mimari ve teknikler, büyük şirket/laboratuvar duyuruları, '
         'önemli araştırma bulguları, açık kaynakta büyük gelişmeler. Beğeni/puan/yorum sayısı yüksekse daha önemlidir. "öncelikli" işaretli olanlar yapay zekâyla ilgiliyse mutlaka seçilsin.\n'
         'ELE: müşteri hikâyeleri, tanıtım/pazarlama, genel eğitim yazıları, küçük araç güncellemeleri, aynı olayın tekrarları.\n'
         'En fazla %d haber seç. Her biri için KENDİ CÜMLELERİNLE Türkçe kısa başlık (en fazla 90 karakter; model/ürün adını koru), '
         'tek cümlelik "neden önemli" notu, 1-3 etiket (YALNIZCA şu listeden: %s) ve 1-10 arası önem puanı ver. Metni kopyalama/alıntılama.\n'
         'Her haberin başındaki [kod] değerini AYNEN i alanına yaz (başlık o kodun metniyle uyuşmalı). Yanıt yalnız JSON nesnesi: {"secilen":[{"i":"kod","title":"...","note":"...","tags":["..."],"puan":8}]}\n\n%s') % (n, ', '.join(ETIKETLER), lst)
    return llm(p)

def norm_tags(tags):
    out = []
    for t in tags or []:
        t = str(t).strip().lower()
        if t in ETIKETLER and t not in out: out.append(t)
    return out[:3] or ['diğer']

HAM = os.path.join(os.path.dirname(OUT), 'x-ham.json')

def ozet_yaz(kayit, metin):
    """Özeti olmayan tweet'lere LLM ile tek cümlelik, KENDİ cümlelerimizle Türkçe özet yazar (tweet metni saklanmaz, yalnız özet)."""
    bekl = [u for u, o in kayit.items() if not o.get('ozet') and metin.get(u, '').strip()]
    bekl.sort(key=lambda u: (kayit[u].get('sec', 0), kayit[u]['created']), reverse=True)
    bekl = bekl[:CFG.get('ozet_max_gunluk', 150)]
    if not bekl: return
    if os.environ.get('GUNDEM_MOCK'):
        for u in bekl: kayit[u]['ozet'] = 'Örnek özet (test).'
        return
    yazildi = 0
    for b in range(0, len(bekl), 20):
        grup = bekl[b:b + 20]
        lst = '\n'.join('[%s] (%s) %s' % (kod(i), kayit[u]['author'], metin[u][:350].replace('\n', ' ')) for i, u in enumerate(grup))
        p = ('Aşağıdaki tweet\'lerin her biri için Türkçe, TEK cümlelik, en fazla 130 karakterlik KENDİ CÜMLELERİNLE bir özet yaz: tweet ne söylüyor / ne duyuruyor. '
             'Metni kopyalama ya da alıntılama; model/ürün adlarını koru. Tweet yalnızca bağlantı/emoji ise ne paylaştığını kısaca söyle. '
             'Her tweet\'in başındaki [kod] değerini AYNEN i alanına yaz. Yanıt yalnız JSON nesnesi: {"ozetler":[{"i":"kod","o":"..."}]}\n\n' + lst)
        try:
            d = llm(p)
        except Exception as e:
            print('özet grubu atlandı:', str(e)[:120], file=sys.stderr); continue
        kodlar = {kod(i): u for i, u in enumerate(grup)}
        for x in d if isinstance(d, list) else []:
            try:
                u = kodlar[str(x['i']).strip().lower()]; o = str(x['o']).strip()
            except Exception: continue
            if o: kayit[u]['ozet'] = o[:160]; yazildi += 1
    print('x-ham özet:', yazildi, '/', len(bekl), file=sys.stderr)

def kart_metni(t):
    """Tweet'e iliştirilmiş kartın/uzun yazının başlığı ve açıklaması (tweet metni yalnız bağlantı olduğunda konu buradan anlaşılır)."""
    out = []
    def gez(x, ad=''):
        if isinstance(x, dict):
            if isinstance(x.get('key'), str) and isinstance(x.get('value'), dict): gez(x['value'].get('string_value') or '', x['key']); return
            for k, v in x.items(): gez(v, k)
        elif isinstance(x, list):
            for v in x: gez(v, ad)
        elif isinstance(x, str) and re.search(r'title|description|preview_?text', ad, re.I) and len(x) > 12 and not x.startswith('http') and x not in out: out.append(x)
    gez(t.get('card')); gez(t.get('article'))
    return ' '.join(out)[:700]

def konu_grupla(A):
    """Aynı konuyu anlatan paylaşımları ortak, seyrek kelimelerine göre birleştirir; en çok konuşulan grup önce."""
    import math
    from collections import Counter
    dur = {'yapay', 'zekâ', 'zeka', 'model', 'modeli', 'modell', 'tweet', 'kullan', 'paylaş', 'olarak', 'yeni', 'için', 'büyük', 'küçük', 'açık', 'kaynak', 'daha', 'öneri', 'sunuyo', 'göster', 'belirt', 'yüksek', 'perfor', 'araştı', 'geliş', 'gelişt', 'veri', 'gibi', 'ajan', 'ajanla', 'iddia', 'ediyor', 'kadar', 'farklı', 'nasıl', 'üzerin', 'çalışa', 'çalışt', 'bir', 'ile'}
    kel = [{w[:6] for w in re.findall(r"[a-zçğıöşü0-9][a-zçğıöşü0-9.-]{3,}", a['m'].replace('İ', 'i').replace('I', 'ı').lower())} - dur for a in A]
    say = Counter(w for k in kel for w in k)
    kel = [{w for w in k if say[w] <= max(6, len(A) // 12)} for k in kel]
    agir = lambda w: math.log(len(A) / say[w])
    puan = lambda a: 2 * (a['sec'] or 0) + math.log10(a['b'] + 1)
    kalan, G = sorted(range(len(A)), key=lambda i: -puan(A[i])), []
    while kalan:
        c = kalan.pop(0); g = [c]
        for i in kalan[:]:
            o = kel[c] & kel[i]
            if len(o) >= 2 and sum(map(agir, o)) >= .3 * min(sum(map(agir, kel[c])), sum(map(agir, kel[i]))): g.append(i); kalan.remove(i)
        G.append([A[i] for i in g])
    skor = lambda g: 1.3 * min(len({a['k'].lower() for a in g}), 4) + 2 * any(a['sec'] for a in g) + math.log10(max(a['b'] for a in g) + 1)
    return sorted(G, key=lambda g: -skor(g))

def kacirma_yaz():
    """Son iki günün en çok konuşulan en fazla 3 konusunu kacirma.json'a yazar. Gruplama, hesap sayısı ve sıralama kodda; model yalnız önem puanı verir ve anlatır."""
    import math
    yol = os.path.join(os.path.dirname(OUT), 'kacirma.json')
    now = datetime.datetime.now(datetime.timezone.utc)
    sinir = (now - datetime.timedelta(hours=48)).strftime('%Y-%m-%dT%H:%M:%SZ')
    A = [{'url': o['url'], 'k': o['author'], 'm': o.get('uzun') or o['ozet'], 'sec': o.get('sec'), 'b': o.get('likes') or 0} for o in json.load(open(HAM, encoding='utf-8')) if o['created'] >= sinir and o.get('ozet')] if os.path.exists(HAM) else []
    A += [{'url': n['url'], 'k': n['source'], 'm': n['title'] + ': ' + (n.get('ozet') or n.get('note') or ''), 'sec': n.get('sec'), 'b': 100} for n in json.load(open(OUT, encoding='utf-8')) if n['date'] >= sinir[:10]]
    tek = {}
    for a in A:   # aynı paylaşım hem tweet hem haber listesinde olabilir: tek kayıtta birleştir
        e = tek.setdefault(a['url'], a)
        if e is not a: e.update(m=max(e['m'], a['m'], key=len), sec=e['sec'] or a['sec'], b=max(e['b'], a['b']))
    A = list(tek.values())
    if len(A) < 5: return
    G = konu_grupla(A)[:16]
    urls = lambda g: list({a['url']: a for a in g}.values())
    lst = '\n\n'.join('KONU %d:\n' % (i + 1) + '\n'.join('- %s: %s' % (a['k'], a['m'][:330].replace('\n', ' ')) for a in sorted(urls(g), key=lambda a: -len(a['m']))[:3]) for i, g in enumerate(G))
    d = llm('Aşağıda son iki günün en çok konuşulan yapay zekâ konuları var, önem sırasına yakın dizildi. HER konuya, yapay zekâyı merak eden ama uzman olmayan bir okur için 0-10 arası önem puanı ver. '
            '8-10: dünyayı, işleri ya da güvenliği etkileyen olay, büyük şirket haberi, tanınmış birinin geleceğe dair iddiası. 4-7: önemli araştırma ya da büyük model duyurusu. 0-3: ders listesi, tavsiye paylaşımı, şaka, küçük araç, dar teknik ayrıntı. '
            'baslik: en fazla 80 karakter, sade Türkçe, KİM ne yaptı ya da ne dedi açıkça yazsın. '
            'neden: 2 kısa cümle, en fazla 260 karakter: ne oldu, okur için neden önemli. Paylaşımda yazmayan sonuç ya da risk ekleme. İddiayı kimin söylediğini belirt, kesin bilgi gibi verme; metinde olmayanı UYDURMA. '
            'Yanıt yalnız JSON nesnesi: {"konular":[{"no":1,"puan":7,"baslik":"...","neden":"..."}]}\n\n' + lst)
    aday, g_ = [], set()
    for x in d if isinstance(d, list) else []:
        try: n = int(re.search(r'\d+', str(x['no'])).group()); g = G[n - 1]; b, w = str(x['baslik']).strip()[:110], str(x['neden']).strip()[:320]
        except Exception: continue
        if n < 1 or n in g_ or not (b and w): continue
        try: pn = float(x.get('puan', 0))
        except Exception: pn = 0
        if pn < 5: continue
        g_.add(n); u = urls(g); ad = {}
        for a in sorted(u, key=lambda a: (-(a['sec'] or 0), -a['b'])): ad.setdefault(a['k'].lower(), {'url': a['url'], 'ad': a['k']})
        aday.append({'_s': pn + 1.5 * min(len(ad) - 1, 3) + (1 if any(a['sec'] for a in g) else 0) + .5 * math.log10(max(a['b'] for a in g) + 1), 'baslik': b, 'neden': w, 'hesap': len(ad), **({'sec': 1} if any(a['sec'] for a in g) else {}), 'kaynak': list(ad.values())[:4]})
    ayri = []
    kok = lambda b: {w[:6] for w in re.findall(r'\w{4,}', b.lower())}
    for a in sorted(aday, key=lambda a: -a['_s']):   # iki gruba bölünmüş aynı konu bir kez girsin
        if not any(len(kok(a['baslik']) & kok(b['baslik'])) >= .5 * min(len(kok(a['baslik'])), len(kok(b['baslik']))) for b in ayri): ayri.append(a)
    aday = ayri
    print('kaçırma puanları:', [(round(a['_s'], 1), a['baslik'][:50]) for a in aday], file=sys.stderr)
    aday = [{k: v for k, v in a.items() if k != '_s'} for a in sorted(aday, key=lambda a: -a['_s'])[:3]]
    if not aday: print('kaçırma: konu çıkmadı, yanıt:', str(d)[:300], file=sys.stderr); return False
    gun = now.astimezone(datetime.timezone(datetime.timedelta(hours=3))).date().isoformat()
    json.dump({'gun': gun, 'konular': aday}, open(yol, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('kaçırma: %d konu' % len(aday), file=sys.stderr)
    return True

def baglanti_metni(t):
    """Tweet bir yazıya bağlantı veriyorsa o sayfanın metninden kısa bir parça döndürür (X içindeki yazılar okunamaz)."""
    for u in re.findall(r'https?://[^\s\]]+', t)[:3]:
        try:
            if 't.co/' in u: u = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'curl/8'}), timeout=12).geturl()
            m = sayfa_metni(u)
        except Exception: continue
        if len(m) > 150: return ' [Bağlantıdaki yazıdan: %s]' % m[:1200]
    return ''

def uzun_yaz(kayit, metin):
    """Öne çıkan tweet'lere mailde okunacak 2-3 cümlelik özet yazar (tweet metni saklanmaz)."""
    if os.environ.get('GUNDEM_MOCK'): return
    bekl = [u for u, o in kayit.items() if o.get('sec') and not o.get('uzun') and len(metin.get(u, '').strip()) > 60][:24]
    metin = {u: metin[u][:1800] + baglanti_metni(metin[u]) for u in bekl}
    for b in range(0, len(bekl), 8):
        grup = bekl[b:b + 8]
        lst = '\n'.join('[%s] (%s) %s' % (kod(i), kayit[u]['author'], metin[u].replace('\n', ' ')) for i, u in enumerate(grup))
        d = llm('Aşağıdaki her tweet için Türkçe, 2-3 cümlelik, en fazla 380 karakterlik bir özet yaz: ne anlatıyor, asıl iddia ya da haber ne, neden ilginç. '
                'Sade ve KENDİ CÜMLELERİNLE yaz, kopyalama. İddiayı kesin bilgi gibi verme, kimin söylediğini belirt. Metinde olmayan bilgiyi UYDURMA. '
                'Her tweet\'in başındaki [kod] değerini AYNEN i alanına yaz. Yanıt yalnız JSON nesnesi: {"ozetler":[{"i":"kod","o":"..."}]}\n\n' + lst)
        kodlar = {kod(i): u for i, u in enumerate(grup)}
        for x in d if isinstance(d, list) else []:
            try: u = kodlar[str(x['i']).strip().lower()]; o = str(x['o']).strip()
            except Exception: continue
            if o: kayit[u]['uzun'] = o[:460]

def ham_yaz(items):
    """Hesaplardan gelen HER tweet'in bağlantısını (metin YOK) x-ham.json'a yazar; sayfa tweet'i X'in kendi gömmesiyle gösterir."""
    now = datetime.datetime.now(datetime.timezone.utc)
    def zaman(it):
        c = it.get('created') or ''
        for f in ('%a %b %d %H:%M:%S %z %Y', '%Y-%m-%dT%H:%M:%S.%f%z', '%Y-%m-%dT%H:%M:%S%z'):
            try: return datetime.datetime.strptime(c, f).astimezone(datetime.timezone.utc)
            except Exception: pass
        return now
    kayit, metin = {}, {}
    if os.path.exists(HAM):
        try:
            for o in json.load(open(HAM, encoding='utf-8')): kayit[o['url']] = o
        except Exception: pass
    for it in items:
        u = it.get('url', '')
        if not re.search(r'(x|twitter)\.com/[^/]+/status/\d+', u): continue
        u = re.sub(r'\?.*$', '', u)
        eski = kayit.get(u, {})
        kayit[u] = {'url': u, 'author': it['author'], 'created': zaman(it).strftime('%Y-%m-%dT%H:%M:%SZ'), 'likes': it.get('likes', 0)}
        for k in ('ozet', 'uzun', 'sec', 'mail'):
            if eski.get(k): kayit[u][k] = eski[k]
        if it.get('oncelik'): kayit[u]['sec'] = 1
        metin[u] = it.get('text', '')
        if '[Paylaştığı yazı:' in metin[u] and re.match(r'Paylaşılan bağlantı', kayit[u].get('ozet', '')): kayit[u].pop('ozet')
    try: ozet_yaz(kayit, metin)
    except Exception as e: print('özet hata', e, file=sys.stderr)
    try: uzun_yaz(kayit, metin)
    except Exception as e: print('uzun özet hata', e, file=sys.stderr)
    sinir = (now - datetime.timedelta(days=CFG.get('ham_gun', 7))).strftime('%Y-%m-%dT%H:%M:%SZ')
    out = sorted((o for o in kayit.values() if o['created'] >= sinir), key=lambda o: o['created'], reverse=True)
    json.dump(out, open(HAM, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('x-ham:', len(out), 'tweet bağlantısı yazıldı', file=sys.stderr)

def ozet_haber(new, its):
    """Seçilen haberlere, kartta açılan 2-4 cümlelik Türkçe özet ('ozet') yazar; yalnız yeni haberler, kaynak metni kopyalanmaz."""
    if not new: return
    if os.environ.get('GUNDEM_MOCK'):
        for n in new: n['ozet'] = 'Örnek ayrıntılı özet (test).'
        return
    lst = '\n'.join('[%s] %s :: %s' % (kod(i), new[i]['title'], its[i]['text'][:900].replace('\n', ' ')) for i in range(len(new)))
    p = ('Aşağıdaki her haber için Türkçe, 2-4 cümlelik (en fazla 420 karakter) bir ÖZET yaz: ne oldu, kim yaptı, sayısal/teknik ayrıntı varsa ve neden önemli. '
         'KENDİ CÜMLELERİNLE yaz, kaynağı kopyalama/alıntılama; model/ürün adlarını koru. Kaynak metinde olmayan bilgiyi UYDURMA: metin kısaysa kısa özet yaz. '
         'Her haberin başındaki [kod] değerini AYNEN i alanına yaz. Yanıt yalnız JSON nesnesi: {"ozetler":[{"i":"kod","o":"..."}]}\n\n' + lst)
    d = llm(p)
    kodlar = {kod(i): i for i in range(len(new))}
    y = 0
    for x in d if isinstance(d, list) else []:
        try: i = kodlar[str(x['i']).strip().lower()]; o = str(x['o']).strip()
        except Exception: continue
        if o: new[i]['ozet'] = o[:520]; y += 1
    print('haber özeti:', y, '/', len(new), file=sys.stderr)

def sayfa_metni(url):
    """Kaynak sayfanın okunabilir metnini (meta açıklama + paragraflar, ~1500 karakter) döndürür; okunamazsa ''."""
    import html as _h
    if re.search(r'(x|twitter)\.com/', url): return ''
    try:
        raw = get(url, {'User-Agent': 'Mozilla/5.0 (compatible; gundem-bulten/1.0)', 'Accept-Language': 'en,tr;q=0.8'}, timeout=15)[:600000]
    except Exception:
        return ''
    parts = []
    for pat in (r'<meta[^>]+(?:property|name)=["\'](?:og:description|description)["\'][^>]+content=["\']([^"\']+)', r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:description|description)["\']'):
        m = re.search(pat, raw, re.I)
        if m: parts.append(m.group(1)); break
    body = re.sub(r'(?is)<(script|style|nav|header|footer|aside|form|noscript)\b.*?</\1>', ' ', raw)
    for p_ in re.findall(r'(?is)<p\b[^>]*>(.*?)</p>', body):
        t = re.sub(r'(?s)<[^>]+>', ' ', p_); t = re.sub(r'\s+', ' ', _h.unescape(t)).strip()
        if len(t) >= 60: parts.append(t)
        if sum(len(x) for x in parts) > 1800: break
    return re.sub(r'\s+', ' ', _h.unescape(' '.join(parts))).strip()[:1500]

def geri_doldur(allv):
    """Özeti olmayan ESKİ haberlere kaynak sayfayı okuyup ayrıntılı özet yazar (günlük sınırlı; okunamayanları işaretler)."""
    if os.environ.get('GUNDEM_MOCK'): return
    lim = CFG.get('ozet_eski_gunluk', 40)
    bekl = [n for n in allv if not n.get('ozet') and not n.get('oz_yok')][:lim]
    if not bekl: return
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(8) as ex: metinler = list(ex.map(lambda n: sayfa_metni(n['url']), bekl))
    uygun = []
    for n, t in zip(bekl, metinler):
        if len(t) >= 200: uygun.append((n, t))
        else: n['oz_yok'] = True
    print('geri doldurma: %d aday, %d sayfa okundu, %d okunamadı' % (len(bekl), len(uygun), len(bekl) - len(uygun)), file=sys.stderr)
    y = 0
    for b in range(0, len(uygun), 10):
        g = uygun[b:b + 10]
        lst = '\n'.join('[%s] %s :: %s' % (kod(i), n['title'], t) for i, (n, t) in enumerate(g))
        p = ('Aşağıdaki her haber için Türkçe, 2-4 cümlelik (en fazla 420 karakter) bir ÖZET yaz: ne oldu, kim yaptı, sayısal/teknik ayrıntı varsa ve neden önemli. '
             'KENDİ CÜMLELERİNLE yaz, kaynağı kopyalama/alıntılama; model/ürün adlarını koru. Yalnızca verilen kaynak metindeki bilgiyi kullan, UYDURMA; '
             'metin haberle ilgisizse ya da boşsa o haber için "o" alanını boş bırak. '
             'Her haberin başındaki [kod] değerini AYNEN i alanına yaz. Yanıt yalnız JSON nesnesi: {"ozetler":[{"i":"kod","o":"..."}]}\n\n' + lst)
        try: d = llm(p)
        except Exception as e:
            print('geri doldurma grubu atlandı:', str(e)[:120], file=sys.stderr); continue
        kodlar = {kod(i): i for i in range(len(g))}
        for x in d if isinstance(d, list) else []:
            try: i = kodlar[str(x['i']).strip().lower()]; o = str(x['o']).strip()
            except Exception: continue
            if o: g[i][0]['ozet'] = o[:520]; y += 1
            else: g[i][0]['oz_yok'] = True
    print('geri doldurma özeti:', y, '/', len(uygun), file=sys.stderr)

def kacirma_dene():
    import time
    for k in range(3):   # ücretsiz modelin dakikalık sınırı: önceki çağrıların üstünden bir dakika geçsin
        time.sleep(0 if os.environ.get('GUNDEM_MOCK') else 60)
        try:
            if kacirma_yaz() is not False: return
        except Exception as e: print('kaçırma hata', e, file=sys.stderr)

def main():
    if '--kacirma' in sys.argv: return kacirma_dene()
    dry = '--dry-run' in sys.argv
    if '--girdi' in sys.argv:
        items = json.load(open(sys.argv[sys.argv.index('--girdi') + 1], encoding='utf-8'))
    else:
        items = []
        for u in CFG.get('rss', []):
            try: items += rss_items(u)
            except Exception as e: print('RSS hata', u, e, file=sys.stderr)
        for fn in (hn_items, hf_items):
            try: items += fn()
            except Exception as e: print(fn.__name__, 'hata', e, file=sys.stderr)
        try: items += apify_items()
        except Exception as e: print('apify hata', e, file=sys.stderr)
        try: items += socialdata_items()
        except Exception as e: print('socialdata hata', e, file=sys.stderr)
    from collections import Counter
    if not dry and '--girdi' not in sys.argv:
        try: ham_yaz(items)
        except Exception as e: print('x-ham hata', e, file=sys.stderr)
    print('kaynaklara göre aday:', dict(Counter(it['author'] for it in items).most_common(30)))
    old = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else []
    seen = {o['url'] for o in old}
    items = [it for it in items if it['url'] not in seen]
    uniq = {}
    for it in items: uniq.setdefault(it['url'], it)
    items = list(uniq.values())
    by = {}
    for it in items: by.setdefault('Öncelikli' if it.get('oncelik') else it['author'] if it['author'].startswith('@') is False else 'X', []).append(it)
    cap = CFG.get('aday_kaynak_basina', 25)
    groups = [g[:cap] for g in by.values()]
    items = []
    for r in range(cap):
        for g in groups:
            if r < len(g): items.append(g[r])
    print('yeni aday:', len(items))
    if not items:
        return
    kodlar = {kod(i): i for i in range(len(items))}
    nmax = CFG.get('max_yeni_gunluk', 12)
    sel = summarize(items, int(nmax * 2))
    today = datetime.date.today().isoformat()
    new, new_it = [], []
    sel = sorted([x for x in sel if isinstance(x, dict)], key=lambda x: -float(x.get('puan', 0) or 0))
    byk = {}
    kcap = CFG.get('secim_kaynak_basina', 3)
    for s_ in sel:
        try: it = items[kodlar[str(s_['i']).strip().lower()]]
        except Exception: continue
        if not uyusuyor(str(s_.get('title', '')), it):
            print('uyuşmayan seçim atıldı:', str(s_.get('title', ''))[:60], '->', it['url'][:60], file=sys.stderr); continue
        s_['_it'] = it
        byk.setdefault('Öncelikli' if it.get('oncelik') else 'X' if it['author'].startswith('@') else it['author'], []).append(s_)
    order = sorted(byk, key=lambda k: -float(byk[k][0].get('puan', 0) or 0))
    for r in range(max(kcap, 6)):
        for k in order:
            if r >= (6 if k == 'Öncelikli' else kcap): continue
            if r < len(byk[k]) and len(new) < nmax:
                s_ = byk[k][r]; it = s_['_it']
                new.append({'date': today, 'title': str(s_['title'])[:120], 'note': str(s_.get('note', ''))[:240], 'url': it['url'],
                            'source': it['author'], 'tags': norm_tags(s_.get('tags')), 'p': round(float(s_.get('puan', 0) or 0), 1), **({'sec': 1} if it.get('oncelik') else {})})
                new_it.append(it)
    try: ozet_haber(new, new_it)
    except Exception as e: print('haber özeti hata', e, file=sys.stderr)
    print('eklenen:', len(new))
    allv = (new + old)[:300]
    if not dry:
        try: geri_doldur(allv)
        except Exception as e: print('geri doldurma hata', e, file=sys.stderr)
    if dry:
        print(json.dumps(new, ensure_ascii=False, indent=1)); return
    json.dump(allv, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

main()
