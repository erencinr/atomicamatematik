"""Ortak blokları index.html'den öteki sayfalara kopyalar.

index.html'de <!-- ORTAK:ad --> ... <!-- /ORTAK:ad --> arasında kalan her blok
(üst şerit, menü, seviye tespit sınavı, matematikatolye.com bandı, WhatsApp bandı, alt bilgi)
aynı işaretleri taşıyan bütün .html sayfalarında olduğu gibi yenilenir.
Menüyü ya da formu değiştirince yalnız index.html'i düzenleyip bunu çalıştırın:

    python3 ortak-esitle.py
"""
import pathlib
import re

KLASOR = pathlib.Path(__file__).parent
KALIP = re.compile(r'<!-- ORTAK:([a-z-]+) -->.*?<!-- /ORTAK:\1 -->', re.S)

kaynak = (KLASOR / 'index.html').read_text(encoding='utf-8')
bloklar = {m.group(1): m.group(0) for m in KALIP.finditer(kaynak)}

for sayfa in sorted(KLASOR.glob('*.html')):
    if sayfa.name == 'index.html':
        continue
    metin = sayfa.read_text(encoding='utf-8')
    bulunan = []
    def degistir(m):
        bulunan.append(m.group(1))
        return bloklar.get(m.group(1), m.group(0))
    yeni = KALIP.sub(degistir, metin)
    eksik = [ad for ad in bulunan if ad not in bloklar]
    if yeni != metin:
        sayfa.write_text(yeni, encoding='utf-8')
    print(f'{sayfa.name}: {", ".join(bulunan) or "ortak blok yok"}' + (f' (index.html\'de yok: {", ".join(eksik)})' if eksik else ''))
