"""Her sayfaya simge ve paylaşım etiketlerini yazar; sitemap.xml ve robots.txt üretir.

Sayfanın <title> ve description etiketinden Open Graph (WhatsApp, Facebook,
LinkedIn önizlemesi) ve Twitter etiketlerini kurar. Etiketler
<!-- SEO --> ... <!-- /SEO --> arasında durur; her çalıştırmada yenilenir.
Başlık ya da açıklama değişince, yeni sayfa eklenince ya da site başka bir
adrese taşınınca ADRES'i güncelleyip bunu çalıştırın:

    python3 seo-uret.py
"""
import datetime
import pathlib
import re

# Sitenin yayındaki adresi (sonunda / olmalı). Alan adı değişince yalnız bunu değiştirin.
ADRES = 'https://www.erencinar.com/atomicamatematik/'
PAYLASIM_GORSELI = 'img/paylasim.jpg'  # 1200x630
KLASOR = pathlib.Path(__file__).parent
BLOK = re.compile(r'\n?<!-- SEO -->.*?<!-- /SEO -->', re.S)


def kac(metin):
    return metin.replace('&', '&amp;').replace('"', '&quot;')


sayfalar = sorted(KLASOR.glob('*.html'))
haritadakiler = []
for sayfa in sayfalar:
    metin = sayfa.read_text(encoding='utf-8')
    baslik = re.search(r'<title>(.*?)</title>', metin).group(1).replace(' (taslak)', '')
    aciklama = re.search(r'<meta name="description" content="([^"]*)"', metin).group(1)
    gizli = 'name="robots" content="noindex"' in metin
    adres = ADRES if sayfa.name == 'index.html' else ADRES + sayfa.name
    etiketler = [
        '<!-- SEO -->',
        '<link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">',
        '<link rel="icon" type="image/png" sizes="192x192" href="img/ikon-192.png">',
        '<link rel="apple-touch-icon" href="img/apple-touch-icon.png">',
        '<meta name="theme-color" content="#0f1757">',
    ]
    if not gizli:
        etiketler += [
            f'<link rel="canonical" href="{adres}">',
            '<meta property="og:type" content="website">',
            '<meta property="og:locale" content="tr_TR">',
            '<meta property="og:site_name" content="Atomica">',
            f'<meta property="og:title" content="{kac(baslik)}">',
            f'<meta property="og:description" content="{kac(aciklama)}">',
            f'<meta property="og:url" content="{adres}">',
            f'<meta property="og:image" content="{ADRES}{PAYLASIM_GORSELI}">',
            '<meta property="og:image:width" content="1200">',
            '<meta property="og:image:height" content="630">',
            '<meta property="og:image:alt" content="Öğretmen, çalışma kâğıdını çözen öğrencinin yanında oturuyor">',
            '<meta name="twitter:card" content="summary_large_image">',
        ]
        haritadakiler.append(adres)
    etiketler.append('<!-- /SEO -->')
    metin = BLOK.sub('', metin)
    metin = re.sub(r'(<meta name="description" content="[^"]*">(?:\n<meta name="robots"[^>]*>)?)',
                   lambda m: m.group(1) + '\n' + '\n'.join(etiketler), metin, count=1)
    sayfa.write_text(metin, encoding='utf-8')

bugun = datetime.date.today().isoformat()
harita = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
harita += [f'  <url><loc>{a}</loc><lastmod>{bugun}</lastmod></url>' for a in haritadakiler]
harita.append('</urlset>')
(KLASOR / 'sitemap.xml').write_text('\n'.join(harita) + '\n', encoding='utf-8')
(KLASOR / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {ADRES}sitemap.xml\n', encoding='utf-8')
print(f'{len(sayfalar)} sayfa, site haritasında {len(haritadakiler)} adres')
